import type { ModelRef, OpenCodeClient, Project } from "@opencode/client"
import { createKeyed, type ServerRef } from "@opencode/plugin/gui"
import { batch, createEffect, createMemo, createSignal, mapArray, onCleanup, untrack, type Signal } from "solid-js"
import { createStore, reconcile } from "solid-js/store"
import type { SidebarContext } from "./gui"
import { watchShells } from "./shells"
import { samePosition, type Chat } from "./tree"

async function loadChats(client: OpenCodeClient, signal: AbortSignal, archived: boolean) {
  const chats: Chat[] = []
  let cursor: string | undefined
  do {
    const page = await client.session.list(
      { parentID: null, archived, order: "desc", limit: 500, cursor },
      { signal },
    )
    chats.push(...page.data)
    if (!page.data.length || page.cursor.next === cursor) break
    cursor = page.cursor.next ?? undefined
  } while (cursor)
  return chats
}

// Each view owns its subscriptions and aborts its reads on unmount. Registering
// the settings page alone never creates an archive index.
export function createSessionIndexes(ctx: SidebarContext, mode: "active" | "archive") {
  return createMemo(mapArray(
    () => ctx.servers.list().map((id) => ctx.servers.get(id)).filter((s): s is ServerRef => !!s),
    (server) => createSessionIndex(server, mode === "archive"),
  ))
}

function syncRequests(session: ServerRef["data"]["session"]) {
  // Hydrate existing requests once. A later snapshot could resurrect a reply
  // that the SDK already processed.
  const synced = new Set<string>()
  function sync(ids: readonly string[]) {
    for (const id of ids) {
      if (synced.has(id)) continue
      synced.add(id)
      void Promise.allSettled([session.permission.sync(id), session.form.sync(id), session.pending.sync(id)])
    }
  }
  sync(untrack(() => [...session.permission.sessions(), ...session.form.sessions()]))
  createEffect(() => sync(session.active()))
}

export function createSessionIndex(server: ServerRef, archived: boolean) {
  const [snapshotProjects, setProjects] = createSignal<Project[]>([])
  // The folder picker refreshes the host store even when no event was sent.
  const projects = createMemo(() => {
    const snapshot = snapshotProjects()
    const known = new Set(snapshot.map((project) => project.id))
    return [...snapshot, ...server.data.project.list().filter((project) => !known.has(project.id))]
  })
  const [sessions, setSessions] = createSignal<Chat[]>([])
  const [shells, setShells] = createSignal<string[]>([])
  const [loading, setLoading] = createSignal(true)
  const [failed, setFailed] = createSignal(false)
  const [attempt, retry] = createSignal(0)
  // The tree subscribes to placement changes; a rendered chat also reads
  // its own signal. Viewing or renaming a chat needn't re-sort every server.
  const items = new Map<string, Signal<Chat>>()
  // A token identifies the latest GET. A null entry marks a local write or
  // removal that the initial snapshot must not overwrite.
  const revisions = new Map<string, symbol | null>()
  let ready = false

  function publishSnapshot() {
    setSessions(untrack(() => Array.from(items.values(), ([read]) => read())))
  }

  function chat(id: string) {
    return items.get(id)?.[0]()
  }

  // The picker can change before the next prompt commits the model. Keep the
  // latest choice per session across tab switches, independent of tree order.
  const [selections, setSelections] = createStore<Record<string, ModelRef | undefined>>({})
  function selectModel(id: string, model: ModelRef) {
    setSelections(id, { id: model.id, providerID: model.providerID, variant: model.variant })
  }

  function put(id: string, next?: Chat) {
    if (ready) revisions.delete(id)
    else revisions.set(id, null)
    batch(() => {
      if (!next || next.parentID || (next.time.archived !== undefined) !== archived) {
        setSelections(id, undefined)
        if (items.delete(id)) publishSnapshot()
        return
      }
      const current = items.get(id)
      if (current) {
        const [read, write] = current
        const moved = !samePosition(read(), next)
        write(next)
        // The archive also indexes titles for search.
        if (!archived && !moved) return
      } else items.set(id, createSignal(next))
      publishSnapshot()
    })
  }

  function markViewed(id: string, viewed: number) {
    const current = chat(id)
    if (current) put(id, { ...current, time: { ...current.time, viewed } })
  }

  createKeyed(
    () => server.connected && { data: server.data, client: server.client, attempt: attempt() },
    ({ data, client }) => {
      const controller = new AbortController()
      const { signal } = controller
      onCleanup(() => controller.abort())
      ready = false
      revisions.clear()
      setSelections(reconcile({}))
      setLoading(true)
      setFailed(false)

      if (!archived) {
        syncRequests(data.session)
        watchShells(data, client, signal, setShells)
      }

      // The GUI's project.list() omits archived projects, but session.list()
      // still returns their chats. Keep the full project index, including
      // updates received while the initial snapshot is in flight.
      const byProject = new Map<string, Project>()
      onCleanup(data.on("project.updated", ({ data: project }) => {
        byProject.set(project.id, project)
        if (ready) setProjects([...byProject.values()])
      }))

      // Only fetch changed rows after the initial snapshot. A late GET must
      // never resurrect a deleted chat or overwrite a newer fork response.
      async function refresh(id: string) {
        const revision = Symbol()
        revisions.set(id, revision)
        // A single event batch can include both execution completion and idle.
        // Start only the last read, without delaying events in later batches.
        await Promise.resolve()
        if (signal.aborted || revision !== revisions.get(id)) return
        try {
          const chat = await client.session.get({ sessionID: id }, { signal })
          if (!signal.aborted && revision === revisions.get(id)) put(id, chat)
        } catch {
          if (!signal.aborted && revision === revisions.get(id)) setFailed(true)
        }
      }

      // Moving between indexes invalidates any in-flight read on the old side.
      onCleanup(data.on("session.archived", ({ data }) => archived ? void refresh(data.sessionID) : put(data.sessionID)))
      onCleanup(data.on("session.unarchived", ({ data }) => archived ? put(data.sessionID) : void refresh(data.sessionID)))
      onCleanup(data.on("session.deleted", ({ data }) => put(data.sessionID)))
      const tracked = (id: string) => items.has(id) || (revisions.has(id) ? !!revisions.get(id) : !ready)
      for (const type of ["session.moved", "session.renamed"] as const) {
        onCleanup(data.on(type, (event) => {
          const id = event.data.sessionID
          if (tracked(id)) void refresh(id)
        }))
      }
      if (!archived) {
        onCleanup(data.on("session.created", (event) => {
          if (!event.data.parentID) void refresh(event.data.sessionID)
        }))
        onCleanup(data.on("session.forked", (event) => void refresh(event.data.sessionID)))
        onCleanup(data.on("session.model.selected", ({ data: { sessionID, model } }) => {
          if (tracked(sessionID)) selectModel(sessionID, model)
        }))
        for (const type of [
          "session.viewed", "session.idle",
          // A background chat can finish without a separate session.idle.
          "session.execution.succeeded", "session.execution.failed", "session.execution.interrupted",
        ] as const) {
          onCleanup(data.on(type, (event) => {
            if (event.type === "session.execution.interrupted" && event.data.reason === "shutdown") return
            const id = event.data.sessionID
            if (tracked(id)) void refresh(id)
          }))
        }
      }

      void Promise.all([
        loadChats(client, signal, archived),
        client.project.list({ archived: true }, { signal }),
      ]).then(
        ([snapshot, metadata]) => {
          if (signal.aborted) return
          for (const project of metadata) if (!byProject.has(project.id)) byProject.set(project.id, project)
          for (const id of items.keys()) if (!revisions.has(id)) items.delete(id)
          for (const chat of snapshot) {
            if (chat.parentID || (chat.time.archived !== undefined) !== archived || revisions.has(chat.id)) continue
            items.set(chat.id, createSignal(chat))
          }
          ready = true
          for (const [id, revision] of revisions) if (!revision) revisions.delete(id)
          batch(() => {
            setProjects([...byProject.values()])
            publishSnapshot()
            setLoading(false)
          })
        },
        () => {
          if (signal.aborted) return
          setLoading(false)
          setFailed(true)
        },
      )
    },
  )

  return {
    server, projects, sessions, shells, chat, loading, failed, selections, selectModel,
    markViewed,
    forget: (id: string) => put(id),
    remember: (chat: Chat) => put(chat.id, chat),
    retry: () => retry((n) => n + 1),
  }
}

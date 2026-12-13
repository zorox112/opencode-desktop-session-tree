import type { ModelRef, OpenCodeClient, Project } from "@opencode/client"
import { createKeyed, type ServerRef } from "@opencode/plugin/gui"
import { batch, createEffect, createMemo, createSignal, onCleanup, untrack, type Signal } from "solid-js"
import { createStore, reconcile } from "solid-js/store"
import { samePosition, type Chat, type TreeChat } from "./tree"

async function loadChats(client: OpenCodeClient, signal: AbortSignal) {
  const chats: Chat[] = []
  let cursor: string | undefined
  do {
    const page = await client.session.list(
      { parentID: null, archived: false, order: "desc", limit: 500, cursor },
      { signal },
    )
    chats.push(...page.data)
    if (!page.data.length || page.cursor.next === cursor) break
    cursor = page.cursor.next ?? undefined
  } while (cursor)
  return chats
}

export function createSessionIndex(server: ServerRef) {
  const [snapshotProjects, setProjects] = createSignal<Project[]>([])
  // The folder picker refreshes the host store even when no event was sent.
  const projects = createMemo(() => {
    const snapshot = snapshotProjects()
    const known = new Set(snapshot.map((project) => project.id))
    return [...snapshot, ...server.data.project.list().filter((project) => !known.has(project.id))]
  })
  const [sessions, setSessions] = createSignal<TreeChat[]>([])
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

  function publishTree() {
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
      if (!next || next.parentID || next.time.archived !== undefined) {
        setSelections(id, undefined)
        if (items.delete(id)) publishTree()
        return
      }
      const current = items.get(id)
      if (current) {
        const [read, write] = current
        const moved = !samePosition(read(), next)
        write(next)
        if (!moved) return
      } else items.set(id, createSignal(next))
      publishTree()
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

      // Requests may predate this window or arrive while disconnected. Only
      // hydrate running sessions and cached requests; the SDK then tracks replies.
      // Do not re-read on a new permission/form event: a snapshot taken then
      // can arrive after the reply and put the dismissed request back.
      const { session } = data
      const cached = untrack(() => [...session.permission.sessions(), ...session.form.sessions()])
      const synced = new Set<string>()
      function syncRequests(ids: readonly string[]) {
        for (const id of ids) {
          if (synced.has(id)) continue
          synced.add(id)
          void Promise.allSettled([session.permission.sync(id), session.form.sync(id), session.pending.sync(id)])
        }
      }
      syncRequests(cached)
      createEffect(() => syncRequests(session.active()))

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

      onCleanup(data.on("session.created", (event) => {
        if (!event.data.parentID) void refresh(event.data.sessionID)
      }))
      for (const type of ["session.forked", "session.unarchived"] as const) {
        onCleanup(data.on(type, (event) => void refresh(event.data.sessionID)))
      }
      // Invalidate any in-flight read without fetching the archived record.
      for (const type of ["session.archived", "session.deleted"] as const) {
        onCleanup(data.on(type, (event) => put(event.data.sessionID)))
      }
      // Viewing or renaming an archived chat in Desktop must not fetch it.
      // Keep listening to new and restored chats while their first GET runs.
      const tracked = (id: string) => items.has(id) || (revisions.has(id) ? !!revisions.get(id) : !ready)
      onCleanup(data.on("session.model.selected", ({ data: { sessionID, model } }) => {
        if (tracked(sessionID)) selectModel(sessionID, model)
      }))
      for (const type of [
        "session.moved", "session.renamed", "session.viewed", "session.idle",
        // A background chat can finish without a separate session.idle.
        "session.execution.succeeded", "session.execution.failed", "session.execution.interrupted",
      ] as const) {
        onCleanup(data.on(type, (event) => {
          if (event.type === "session.execution.interrupted" && event.data.reason === "shutdown") return
          const id = event.data.sessionID
          if (tracked(id)) void refresh(id)
        }))
      }

      void Promise.all([
        loadChats(client, signal),
        client.project.list({ archived: true }, { signal }),
      ]).then(
        ([snapshot, metadata]) => {
          if (signal.aborted) return
          for (const project of metadata) if (!byProject.has(project.id)) byProject.set(project.id, project)
          for (const id of items.keys()) if (!revisions.has(id)) items.delete(id)
          for (const chat of snapshot) if (!revisions.has(chat.id)) items.set(chat.id, createSignal(chat))
          ready = true
          for (const [id, revision] of revisions) if (!revision) revisions.delete(id)
          batch(() => {
            setProjects([...byProject.values()])
            publishTree()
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
    server, projects, sessions, chat, loading, failed, selections, selectModel,
    markViewed,
    forget: (id: string) => put(id),
    remember: (chat: Chat) => put(chat.id, chat),
    retry: () => retry((n) => n + 1),
  }
}

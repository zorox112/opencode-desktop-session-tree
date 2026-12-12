import type { ModelRef, OpenCodeClient, Project } from "@opencode/client"
import { createKeyed, type ServerRef } from "@opencode/plugin/gui"
import { batch, createEffect, createMemo, createSignal, onCleanup, untrack } from "solid-js"
import { createStore, reconcile } from "solid-js/store"
import type { Chat } from "./tree"

async function loadChats(client: OpenCodeClient, signal: AbortSignal) {
  const chats: Chat[] = []
  let cursor: string | undefined
  do {
    const page = await client.session.list(
      // Omitting `archived` includes both active and archived conversations.
      { parentID: null, order: "desc", limit: 500, cursor },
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
  const [sessions, setSessions] = createSignal<Chat[]>([])
  const [loading, setLoading] = createSignal(true)
  const [failed, setFailed] = createSignal(false)
  const [attempt, retry] = createSignal(0)
  const items = new Map<string, Chat>()
  const revisions = new Map<string, number>()

  // The picker can change before the next prompt commits the model. Keep the
  // latest choice per session across tab switches, independent of tree order.
  const [selections, setSelections] = createStore<Record<string, ModelRef | undefined>>({})
  function selectModel(id: string, model: ModelRef) {
    setSelections(id, { id: model.id, providerID: model.providerID, variant: model.variant })
  }

  function change(id: string) {
    const next = (revisions.get(id) ?? 0) + 1
    revisions.set(id, next)
    return next
  }

  function put(id: string, chat?: Chat) {
    change(id)
    if (chat && !chat.parentID) items.set(id, chat)
    else {
      setSelections(id, undefined)
      if (!items.delete(id)) return
    }
    setSessions([...items.values()])
  }

  function updateTime(id: string, patch: Pick<Chat["time"], "viewed" | "archived">) {
    const chat = items.get(id)
    if (chat) put(id, { ...chat, time: { ...chat.time, ...patch } })
  }

  createKeyed(
    () => server.connected && { data: server.data, client: server.client, attempt: attempt() },
    ({ data, client }) => {
      const controller = new AbortController()
      const { signal } = controller
      onCleanup(() => controller.abort())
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
      createEffect(() => {
        for (const id of [...session.active(), ...cached]) {
          if (synced.has(id)) continue
          synced.add(id)
          void Promise.allSettled([session.permission.sync(id), session.form.sync(id), session.pending.sync(id)])
        }
      })

      // The GUI's project.list() omits archived projects, but session.list()
      // still returns their chats. Keep the full project index, including
      // updates received while the initial snapshot is in flight.
      const byProject = new Map<string, Project>()
      let ready = false
      onCleanup(data.on("project.updated", ({ data: project }) => {
        byProject.set(project.id, project)
        if (ready) setProjects([...byProject.values()])
      }))

      // Only fetch changed rows after the initial snapshot. A late GET must
      // never resurrect a deleted chat or overwrite a newer fork response.
      async function refresh(id: string) {
        const revision = change(id)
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
      for (const type of ["session.forked", "session.moved", "session.archived", "session.unarchived", "session.renamed", "session.viewed"] as const) {
        onCleanup(data.on(type, (event) => void refresh(event.data.sessionID)))
      }
      onCleanup(data.on("session.deleted", (event) => put(event.data.sessionID)))
      onCleanup(data.on("session.model.selected", ({ data: { sessionID, model } }) => {
        if (!ready || items.has(sessionID)) selectModel(sessionID, model)
      }))
      // A completed turn publishes its outcome on the durable execution events,
      // even when a background chat never receives a separate session.idle.
      for (const type of ["session.execution.succeeded", "session.execution.failed", "session.execution.interrupted", "session.idle"] as const) {
        onCleanup(data.on(type, (event) => {
          if (event.type === "session.execution.interrupted" && event.data.reason === "shutdown") return
          const id = event.data.sessionID
          if (!ready || items.has(id)) void refresh(id)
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
          for (const chat of snapshot) if (!revisions.has(chat.id)) items.set(chat.id, chat)
          ready = true
          batch(() => {
            setProjects([...byProject.values()])
            setSessions([...items.values()])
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
    server, projects, sessions, loading, failed, selections, selectModel,
    updateTime,
    forget: (id: string) => put(id),
    remember: (chat: Chat) => put(chat.id, chat),
    retry: () => retry((n) => n + 1),
  }
}

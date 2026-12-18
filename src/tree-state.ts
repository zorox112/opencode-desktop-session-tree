import { createKeyed, type ServerRef } from "@opencode/plugin/gui"
import { createEffect, createMemo, createSelector } from "solid-js"
import { createStore, reconcile, unwrap } from "solid-js/store"
import { createChatActions } from "./chat-actions"
import type { SidebarContext } from "./gui"
import { modelBadge } from "./model"
import { createProjectActions } from "./project-actions"
import { moveRow, projectOrder, sameOrder, type Placement } from "./row-order"
import { createSectionActions } from "./section-actions"
import { createSessionIndexes } from "./sessions"
import { familyStatus, resultStatus, type Badge } from "./status"
import { ancestors, buildTree, orderKey, partitionProjects, sessionKey, type Chat, type ChatRow } from "./tree"

function liveStatus(session: ServerRef["data"]["session"], id: string) {
  return familyStatus(id, session.family(id), (member) => {
    if (session.permission.list(member)?.length) return "approval"
    if (session.form.list(member)?.some(({ metadata }) =>
      metadata?.kind === "question" || metadata?.kind === "websearch.provider" || metadata?.kind === "mcp-elicitation"
    )) return "question"
    if (session.status(member) === "running" ||
      session.pending.list(member).some((item) => item.type !== "synthetic")) return "working"
  })
}

// Subscribe rows to their own membership, not to every change of the set.
function membership(keys: () => readonly string[]) {
  return createSelector(() => new Set(keys()), (key: string, set) => set.has(key))
}

export function createTreeState(ctx: SidebarContext) {
  const { view, marks, projectOrder: savedOrder, chatOrder } = ctx.stores
  const indexes = createSessionIndexes(ctx, "active")
  const byServer = createMemo(() => new Map(indexes().map((index) => [index.server.id, index])))
  const indexFor = (server: string) => byServer().get(server)
  const actions = createChatActions(ctx, indexFor)

  // Both lists live in one persisted store. A read receipt must not invalidate
  // the pin order (and thus the entire tree).
  const pins = createMemo(() => [...marks.value.pinned], [], { equals: sameOrder })
  const pinned = membership(pins)
  const manuallyUnread = membership(() => marks.value.unread)
  const collapsed = membership(() => view.value.collapsed)
  const tree = createMemo(() => buildTree(indexes().map(({ server, projects, sessions }) => ({
    server: server.id,
    projects: projects(),
    folders: server.builtin ? ctx.stores.folders.value : undefined,
    sessions: sessions(),
  })), pins(), chatOrder.value, ctx.stores.sections.value))
  const sectionActions = createSectionActions(ctx, () => tree().rows)
  // Walk only live shells up to their visible rows. A shell starting or
  // stopping should neither rebuild the tree nor invalidate every chat.
  const [shellCounts, setShellCounts] = createStore<Record<string, number>>({})
  createEffect(() => {
    const counts: Record<string, number> = {}
    for (const { server, shells } of indexes()) {
      if (!server.connected) continue
      for (const id of shells()) {
        const { rows } = tree()
        let key = sessionKey(server.id, server.data.session.root(id))
        for (const parent of ancestors(rows, key)) if (collapsed(parent)) key = parent
        counts[key] = (counts[key] ?? 0) + 1
      }
    }
    setShellCounts(reconcile(counts))
  })
  // Remember the initial order once, then only prepend genuinely new chats.
  // Keep absent IDs so archiving and undo don't discard a manual position.
  createEffect(() => {
    if (!chatOrder.ready()) return
    const { additions } = tree()
    if (!additions.size) return
    chatOrder.update((draft) => {
      for (const [key, ids] of additions) {
        const previous = draft[key] ?? []
        const known = new Set(previous)
        draft[key] = [...ids.filter((id) => !known.has(id)), ...previous]
      }
    })
  })
  const order = createMemo<string[]>((previous) => projectOrder(tree().projects, savedOrder.value, previous), [])
  // Keep the full order so Undo can put a folder back exactly where it was.
  const groups = createMemo(() => partitionProjects(order(), tree().rows, ctx.stores.hiddenProjects.value))
  const projects = createMemo(() => groups().visible, [], { equals: sameOrder })
  const projectActions = createProjectActions(ctx, () => groups().hidden)

  function move(source: string, target: Placement) {
    const row = tree().rows.get(source)
    if (!row) return
    const parent = row.parent
    if (!parent) {
      const next = moveRow(order(), source, target)
      if (next) savedOrder.set(next)
      return
    }
    if (row.section && tree().rows.get(target.key)?.parent !== parent) {
      return sectionActions.transfer(source, target.key, target.side)
    }
    if (!siblings(source).includes(target.key)) return
    const key = orderKey(tree().rows.get(parent)!)
    chatOrder.update((draft) => {
      const next = moveRow(draft[key] ?? [], source, target)
      if (next) draft[key] = next
    })
  }

  function siblings(source: string) {
    const { rows, lifted } = tree()
    const row = rows.get(source)
    if (!row) return []
    if (!row.parent) return projects()
    const parent = rows.get(row.parent)!
    const children = parent.section
      ? parent.children.filter((id) => rows.get(id)?.section === row.section)
      : parent.children
    if (!lifted.size) return children
    const first = lifted.has(source)
    return children.filter((id) => lifted.has(id) === first)
  }

  function toggle(key: string) {
    const next = new Set(view.value.collapsed)
    if (!next.delete(key)) next.add(key)
    view.set({ ...view.value, collapsed: [...next] })
  }

  // The tab can already be active before its session screen has mounted.
  const current = createMemo(() => ctx.sessions.current()?.key ?? ctx.tabs.list().find((tab) => tab.active)?.session?.key)
  const currentPath = createMemo(() => ancestors(tree().rows, current() ?? ""))
  const active = createSelector(current)
  const forking = createSelector(actions.pending)
  createKeyed(current, actions.clearUnread)

  createEffect(() => {
    const session = ctx.sessions.current()
    const picked = ctx.screen.current()?.composer.model()
    if (!session?.server.connected || !picked) return
    indexFor(session.server.id)?.selectModel(session.id, {
      id: picked.modelID, providerID: picked.providerID, variant: picked.variant,
    })
  })

  function chat(row: ChatRow) {
    return indexFor(row.server)!.chat(row.sessionID)!
  }

  function modelFor(server: string, chat: Chat) {
    const index = indexFor(server)
    const ref = index?.selections[chat.id] ?? chat.model
    if (!ref) return
    // Closed projects may only have an ID. Use the already loaded catalogs.
    const location = index?.server.connected ? index.server.data.location : undefined
    const { directory } = chat.location
    const models = location?.model.list({ directory }) ?? location?.model.list()
    const providers = location?.provider.list({ directory }) ?? location?.provider.list()
    return modelBadge(ref, unwrap(models), unwrap(providers))
  }

  function statusOf(row: ChatRow): Badge["status"] | undefined {
    const server = ctx.servers.get(row.server)
    if (server?.connected) {
      const live = liveStatus(server.data.session, row.sessionID)
      if (live) return live
    }
    if (forking(row.key)) return "forking"
    return resultStatus(chat(row), active(row.key), manuallyUnread(row.key))
  }

  return {
    indexes, tree, projects, siblings, move, toggle, collapsed, current, currentPath, active,
    pinned, manuallyUnread, chat, modelFor, statusOf, shellCounts, actions, projectActions, sectionActions,
  }
}

export type TreeState = ReturnType<typeof createTreeState>

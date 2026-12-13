import type { SessionInfo } from "@opencode/client"
import type { ServerRef } from "@opencode/plugin/gui"
import { createSignal } from "solid-js"
import { createStore } from "solid-js/store"
import type { SidebarContext } from "./gui"
import type { createSessionIndex } from "./sessions"
import { serverUnread } from "./status"
import type { Chat, ChatRow, ProjectRow } from "./tree"

export type ChatAction = "showInList" | "pin" | "unpin" | "markRead" | "markUnread"
  | "archive" | "delete" | "export" | "rename" | "fork"

// Capture the target when the menu opens. A subsequent re-sort or change
// of the active tab must not redirect an action or an undo to another chat.
type ChatRef = Pick<ChatRow, "key" | "server" | "sessionID">
export type ChatTarget = ChatRef & Pick<Chat, "time" | "title">

export function createChatActions(
  ctx: SidebarContext,
  indexFor: (server: string) => ReturnType<typeof createSessionIndex> | undefined,
) {
  const marks = ctx.stores.marks
  const [creating, setCreating] = createSignal<string>()
  const [pending, setPending] = createSignal<string>()
  const [exporting, setExporting] = createSignal<string>()
  const [archiving, setArchiving] = createStore<Record<string, boolean | undefined>>({})

  function clearUnread(key: string) {
    if (marks.value.unread.includes(key)) marks.update((draft) => {
      draft.unread = draft.unread.filter((id) => id !== key)
    })
  }

  function open(row: ChatRef) {
    clearUnread(row.key)
    ctx.tabs.open({ server: row.server, id: row.sessionID }, { focus: true })
  }

  function openCreated(server: ServerRef, chat: SessionInfo) {
    server.data.session.remember(chat)
    indexFor(server.id)?.remember(chat)
    ctx.tabs.open({ server: server.id, id: chat.id }, { focus: true })
  }

  async function createChat(project: ProjectRow) {
    const server = ctx.servers.get(project.server)
    if (!server?.connected || creating()) return
    setCreating(project.key)
    try {
      // Bind the new session to this directory before navigating to it.
      const chat = await server.client.session.create(
        { location: { directory: project.directory } },
        { signal: ctx.signal },
      )
      if (!ctx.signal.aborted) openCreated(server, chat)
    } catch (error) {
      if (!ctx.signal.aborted) ctx.toast.show({
        variant: "error", title: ctx.t("createFailed"),
        description: error instanceof Error ? error.message : String(error),
      })
    } finally {
      setCreating(undefined)
    }
  }

  function closeTab(key: string) {
    const tab = ctx.tabs.list().find((tab) => tab.session?.key === key)
    if (tab) ctx.tabs.close(tab.key)
  }

  async function run(action: ChatAction | "restore", row: ChatTarget) {
    const { key, sessionID } = row
    if (!sessionID || ctx.signal.aborted) return
    if (action === "archive" && archiving[key]) return
    const server = ctx.servers.get(row.server)
    if (!server?.connected) return
    const options = { signal: ctx.signal }
    try {
      switch (action) {
        case "showInList":
          open(row)
          ctx.stores.view.update((draft) => { draft.tree = false })
          return
        case "pin":
        case "unpin":
          marks.update((draft) => {
            draft.pinned = draft.pinned.filter((id) => id !== key)
            if (action === "pin") draft.pinned.unshift(key)
          })
          return
        case "markUnread":
          marks.update((draft) => {
            if (!draft.unread.includes(key)) draft.unread.push(key)
          })
          return
        case "markRead": {
          const idle = row.time.idle
          if (idle !== undefined && serverUnread(row)) {
            await server.client.session.view({ sessionID, idle }, options)
            indexFor(row.server)?.markViewed(sessionID, idle)
          }
          clearUnread(key)
          return
        }
        case "archive": {
          setArchiving(key, true)
          await server.client.session.update({ sessionID, archived: true }, options)
          if (ctx.signal.aborted) return
          indexFor(row.server)?.forget(sessionID)
          closeTab(key)
          ctx.toast.show({
            title: ctx.t("archived"), description: row.title || ctx.t("untitled"),
            actions: [{ label: ctx.t("undo"), run: () => void run("restore", row) }],
          })
          return
        }
        case "restore":
          // session.unarchived reloads the latest chat for both Undo and Inbox.
          await server.client.session.update({ sessionID, archived: false }, options)
          return
        case "delete": {
          const confirmed = await ctx.dialogs.confirm({
            title: ctx.t("deleteTitle"),
            description: ctx.t("deleteDescription", { name: row.title || ctx.t("untitled") }),
            confirm: ctx.t("deleteConfirm"), danger: true,
          })
          if (!confirmed || ctx.signal.aborted) return
          await server.client.session.remove({ sessionID }, options)
          if (ctx.signal.aborted) return
          indexFor(row.server)?.forget(sessionID)
          closeTab(key)
          marks.update((draft) => {
            draft.pinned = draft.pinned.filter((id) => id !== key)
            draft.unread = draft.unread.filter((id) => id !== key)
          })
          return
        }
        case "export": {
          setExporting(key)
          const data = await server.client.experimental.session.export({ sessionID }, options)
          if (ctx.signal.aborted) return
          const name = data.info.title?.replace(/[^\p{L}\p{N}_-]+/gu, "-").slice(0, 60).replace(/^-+|-+$/g, "")
          await ctx.system.save({ name: `${name || sessionID}.json`, content: JSON.stringify(data, null, 2) })
          return
        }
        case "rename": {
          const title = (await ctx.dialogs.prompt({
            title: ctx.t("rename"), value: row.title, submit: ctx.t("save"),
          }))?.trim()
          if (title && title !== row.title) await server.client.session.update({ sessionID, title }, options)
          return
        }
        case "fork": {
          setPending(key)
          // Omitting `before` copies the whole conversation, including its last turn.
          const fork = await server.client.session.fork({ sessionID }, options)
          if (!ctx.signal.aborted) openCreated(server, fork)
        }
      }
    } catch (error) {
      if (ctx.signal.aborted) return
      const message = error instanceof Error ? error.message : String(error)
      ctx.toast.show({
        variant: "error",
        title: ctx.t(action === "fork" ? "forkFailed" : action === "rename" ? "renameFailed" : "actionFailed"),
        description: message.includes("Cannot fork empty session") ? ctx.t("forkEmpty") : message,
      })
    } finally {
      if (action === "fork") setPending(undefined)
      if (action === "export") setExporting(undefined)
      if (action === "archive") setArchiving(key, undefined)
    }
  }

  return { creating, pending, exporting, archiving, createChat, open, clearUnread, run }
}

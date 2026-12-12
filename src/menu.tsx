import type { SessionInfo } from "@opencode/client"
import { createKeyed, type ServerRef } from "@opencode/plugin/gui"
import { createSignal, onCleanup, Show } from "solid-js"
import type { SidebarContext } from "./gui"
import type { createSessionIndex } from "./sessions"
import { serverUnread } from "./status"
import type { Row } from "./tree"

const icons = {
  fork: "fork", rename: "edit", export: "download",
  pin: "pin", unpin: "pin", markRead: "eye", markUnread: "outline-eye-slash",
  showInList: "bullet-list", close: "close", closeOthers: "sessions-stack", closeAfter: "arrow-down-to-line",
  archive: "archive", restore: "arrow-up", delete: "trash",
} as const
type Action = keyof typeof icons

export function createChatMenu(
  ctx: SidebarContext,
  openCreated: (server: ServerRef, chat: SessionInfo) => void,
  indexFor: (server: string) => ReturnType<typeof createSessionIndex> | undefined,
) {
  const ui = ctx.ui
  const marks = ctx.stores.marks
  const [selected, setSelected] = createSignal<Row>()
  const [pending, setPending] = createSignal<string>()
  const [exporting, setExporting] = createSignal<string>()
  const pinned = (key: string) => marks.value.pinned.includes(key)
  const manuallyUnread = (key: string) => marks.value.unread.includes(key)
  const unread = (row: Row) => manuallyUnread(row.key) || serverUnread(row)
  const tabIndex = () => ctx.tabs.list().findIndex((tab) => tab.session?.key === selected()?.key)
  let menu!: HTMLDivElement
  let trigger: HTMLElement | undefined

  function clearUnread(key: string) {
    if (marks.value.unread.includes(key)) marks.update((draft) => {
      draft.unread = draft.unread.filter((id) => id !== key)
    })
  }

  function close() {
    menu.hidePopover()
    trigger = undefined
    setSelected(undefined)
  }

  // On macOS contextmenu precedes pointerup. An "auto" popover would be
  // dismissed by that very same right click, before a menu item can be picked.
  createKeyed(selected, () => {
    const listeners = new AbortController()
    const options = { capture: true, signal: listeners.signal }
    const outside = (event: Event) => {
      // Let a second click on the trigger close the menu. Closing here would
      // cause that click to reopen it immediately.
      const path = event.composedPath()
      if (path.includes(menu) || (trigger && path.includes(trigger))) return
      close()
    }
    document.addEventListener("pointerdown", outside, options)
    document.addEventListener("focusin", outside, options)
    menu.parentElement?.addEventListener("scroll", close, { signal: listeners.signal })
    window.addEventListener("blur", close, { signal: listeners.signal })
    onCleanup(() => listeners.abort())
  })

  function show(event: MouseEvent, row: Row) {
    event.preventDefault()
    event.stopPropagation()
    const target = event.currentTarget as HTMLElement
    if (event.type === "click" && trigger === target) return close()
    trigger = event.type === "click" ? target : undefined
    const bounds = target.getBoundingClientRect()
    const mouse = event.type === "contextmenu" && (event.clientX || event.clientY)
    const x = mouse ? event.clientX : bounds.right
    const y = mouse ? event.clientY : bounds.bottom + 3
    setSelected(row)
    menu.showPopover()
    menu.style.left = `${Math.max(4, Math.min(x, innerWidth - menu.offsetWidth - 4))}px`
    menu.style.top = `${Math.max(4, Math.min(y, innerHeight - menu.offsetHeight - 4))}px`
    menu.querySelector<HTMLButtonElement>("button:enabled")?.focus({ preventScroll: true })
  }

  function closeTabs(key: string, action: "close" | "closeOthers" | "closeAfter") {
    // The tree is sorted by activity. Use the actual tab strip for tab actions.
    const tabs = [...ctx.tabs.list()]
    const index = tabs.findIndex((tab) => tab.session?.key === key)
    if (index < 0) return
    const targets = action === "close" ? [tabs[index]]
      : action === "closeAfter" ? tabs.slice(index + 1) : tabs.filter((_, i) => i !== index)
    for (const tab of targets) ctx.tabs.close(tab.key)
  }

  async function run(action: Action, row: Row) {
    if (!row.sessionID || ctx.signal.aborted) return
    const { key } = row
    const sessionID = row.sessionID
    const server = ctx.servers.get(row.server)
    if (!server?.connected) return
    const options = { signal: ctx.signal }
    try {
      if (action === "showInList") {
        clearUnread(key)
        ctx.tabs.open({ server: row.server, id: sessionID }, { focus: true })
        ctx.stores.view.update((draft) => { draft.tree = false })
        return
      }
      if (action === "close" || action === "closeOthers" || action === "closeAfter") {
        return closeTabs(key, action)
      }
      if (action === "pin" || action === "unpin") {
        marks.update((draft) => {
          draft.pinned = draft.pinned.filter((id) => id !== key)
          if (action === "pin") draft.pinned.unshift(key)
        })
        return
      }
      if (action === "markUnread") {
        marks.update((draft) => {
          if (!draft.unread.includes(key)) draft.unread.push(key)
        })
        return
      }
      if (action === "markRead") {
        const idle = row.time?.idle
        if (idle !== undefined && serverUnread(row)) {
          await server.client.session.view({ sessionID, idle }, options)
          indexFor(row.server)?.updateTime(sessionID, { viewed: idle })
        }
        clearUnread(key)
        return
      }
      if (action === "archive" || action === "restore") {
        const archived = action === "archive"
        await server.client.session.update({ sessionID, archived }, options)
        if (ctx.signal.aborted) return
        indexFor(row.server)?.updateTime(sessionID, { archived: archived ? Date.now() : undefined })
        if (archived) {
          closeTabs(key, "close")
          ctx.toast.show({
            title: ctx.t("archived"), description: row.title || ctx.t("untitled"),
            actions: [{ label: ctx.t("undo"), run: () => void run("restore", row) }],
          })
        }
        return
      }
      if (action === "delete") {
        const confirmed = await ctx.dialogs.confirm({
          title: ctx.t("deleteTitle"),
          description: ctx.t("deleteDescription", { name: row.title || ctx.t("untitled") }),
          confirm: ctx.t("deleteConfirm"), danger: true,
        })
        if (!confirmed || ctx.signal.aborted) return
        await server.client.session.remove({ sessionID }, options)
        if (ctx.signal.aborted) return
        indexFor(row.server)?.forget(sessionID)
        closeTabs(key, "close")
        marks.update((draft) => {
          draft.pinned = draft.pinned.filter((id) => id !== key)
          draft.unread = draft.unread.filter((id) => id !== key)
        })
        return
      }
      if (action === "export") {
        setExporting(key)
        const data = await server.client.experimental.session.export({ sessionID }, options)
        if (ctx.signal.aborted) return
        const name = data.info.title?.replace(/[^\p{L}\p{N}_-]+/gu, "-").slice(0, 60).replace(/^-+|-+$/g, "")
        await ctx.system.save({ name: `${name || sessionID}.json`, content: JSON.stringify(data, null, 2) })
        return
      }
      if (action === "rename") {
        const title = (await ctx.dialogs.prompt({
          title: ctx.t("rename"), value: row.title, submit: ctx.t("save"),
        }))?.trim()
        if (title && title !== row.title) {
          await server.client.session.update({ sessionID, title }, options)
        }
        return
      }
      setPending(key)
      // Omitting `before` copies the whole conversation, including its last turn.
      const fork = await server.client.session.fork({ sessionID }, options)
      if (ctx.signal.aborted) return
      openCreated(server, fork)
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
    }
  }

  function navigate(event: KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault()
      event.stopPropagation()
      const button = trigger
      close()
      button?.focus({ preventScroll: true })
      return
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return
    event.preventDefault()
    const items = [...menu.querySelectorAll<HTMLButtonElement>("button:enabled")]
    const index = items.findIndex((item) => item === document.activeElement)
    const step = event.key === "ArrowDown" ? 1 : -1
    const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : index + step
    items[(next + items.length) % items.length]?.focus()
  }

  function Item(props: { action: Action; disabled?: boolean; title?: string }) {
    const choose = () => {
      const row = selected()
      const action = props.action
      close()
      if (row) void run(action, row)
    }
    return (
      <button
        type="button" role="menuitem" disabled={props.disabled} title={props.title}
        classList={{ "ocft-danger": props.action === "delete" }}
        onClick={choose}
      >
        <ui.Icon name={icons[props.action]} />
        {ctx.t(props.action === "fork" && pending() ? "forking" : props.action)}
      </button>
    )
  }

  return {
    show, pending, selected, pinned, manuallyUnread, clearUnread,
    element: (
      <div
        ref={menu}
        class="ocft-menu"
        popover="manual"
        role="menu"
        aria-label={selected()?.title || ctx.t("untitled")}
        onKeyDown={navigate}
      >
        <Show when={selected()}>
          {(row) => (
            <>
              <Show when={row().time?.archived === undefined} fallback={<Item action="restore" />}>
                <Item action="fork" disabled={!!pending()} />
              </Show>
              <Item action="rename" />
              <Item action="export" disabled={!!exporting()} />
              <Show when={row().time?.archived === undefined}>
                <div role="separator" />
                <Item action={pinned(row().key) ? "unpin" : "pin"} />
                <Item action={unread(row()) ? "markRead" : "markUnread"} />
                <Item action="showInList" />
              </Show>
              <Show when={tabIndex() >= 0}>
                <div role="separator" />
                <Item action="close" />
                <Item action="closeOthers" disabled={ctx.tabs.list().length < 2} />
                <Item action="closeAfter" disabled={tabIndex() === ctx.tabs.list().length - 1} title={ctx.t("tabOrder")} />
              </Show>
              <div role="separator" />
              <Show when={row().time?.archived === undefined}>
                <Item action="archive" />
              </Show>
              <Item action="delete" />
            </>
          )}
        </Show>
      </div>
    ),
  }
}

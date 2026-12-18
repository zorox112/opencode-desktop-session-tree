import { createKeyed, type IconName } from "@opencode/plugin/gui"
import { createEffect, createSelector, createSignal, onCleanup, Show } from "solid-js"
import type { ChatAction, ChatTarget } from "./chat-actions"
import type { SidebarContext } from "./gui"
import { serverUnread } from "./status"
import type { ProjectRow, SectionRow } from "./tree"
import type { TreeState } from "./tree-state"

type Target = ChatTarget | ProjectRow | SectionRow
type Action = ChatAction | "hideProject" | "newChat" | "newSection" | "renameSection" | "removeSection"

const icons = {
  newChat: "plus", hideProject: "outline-eye-slash",
  newSection: "folder-add-left", renameSection: "edit", removeSection: "minus",
  fork: "fork", rename: "edit", export: "download",
  pin: "pin", unpin: "pin", markRead: "eye", markUnread: "outline-eye-slash",
  showInList: "bullet-list", archive: "archive", delete: "trash",
} satisfies Record<Action, IconName>

export function createRowMenu(ctx: SidebarContext, state: TreeState) {
  const ui = ctx.ui
  const { pending, creating, exporting, archiving, createChat, run } = state.actions
  const [selected, setSelected] = createSignal<Target>()
  const isSelected = createSelector(() => selected()?.key)
  const unread = (row: ChatTarget) => state.manuallyUnread(row.key) || serverUnread(row)
  let menu!: HTMLDivElement
  let trigger: HTMLElement | undefined

  function close() {
    menu.hidePopover()
    trigger = undefined
    setSelected(undefined)
  }

  createEffect(() => {
    const row = selected()
    if (row && !state.tree().rows.has(row.key)) close()
  })

  // On macOS contextmenu precedes pointerup. An "auto" popover would be
  // dismissed by that very same right click, before a menu item can be picked.
  createKeyed(selected, () => {
    const listeners = new AbortController()
    const options = { capture: true, signal: listeners.signal }
    const outside = (event: Event) => {
      // Let a second click on the trigger close the menu. Closing here would
      // cause that click to reopen it immediately.
      const path = event.composedPath()
      if (path.includes(menu) || (trigger?.ariaHasPopup === "menu" && path.includes(trigger))) return
      close()
    }
    document.addEventListener("pointerdown", outside, options)
    document.addEventListener("focusin", outside, options)
    menu.parentElement?.addEventListener("scroll", close, { signal: listeners.signal })
    window.addEventListener("blur", close, { signal: listeners.signal })
    onCleanup(() => listeners.abort())
  })

  function keydown(event: KeyboardEvent, target: () => Target) {
    if (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")) show(event, target())
  }

  function show(event: MouseEvent | KeyboardEvent, row: Target) {
    event.preventDefault()
    event.stopPropagation()
    const target = event.currentTarget as HTMLElement
    if (event.type === "click" && trigger === target) return close()
    trigger = event.type === "click" ? target : event.type === "keydown" ? event.target as HTMLElement : undefined
    const bounds = target.getBoundingClientRect()
    const mouse = event instanceof MouseEvent && event.type === "contextmenu" && (event.clientX || event.clientY)
    const x = mouse ? event.clientX : bounds.right
    const y = mouse ? event.clientY : bounds.bottom + 3
    setSelected(row)
    menu.showPopover()
    menu.style.left = `${Math.max(4, Math.min(x, innerWidth - menu.offsetWidth - 4))}px`
    menu.style.top = `${Math.max(4, Math.min(y, innerHeight - menu.offsetHeight - 4))}px`
    menu.querySelector<HTMLButtonElement>("button:enabled")?.focus({ preventScroll: true })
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

  function Item(props: { action: Action; disabled?: boolean; label?: "newSubsection" }) {
    const choose = () => {
      const row = selected()
      const action = props.action
      close()
      if (!row) return
      if (action === "newSection" || action === "renameSection") {
        if (row.sessionID === undefined) void state.sectionActions.edit(row, action === "renameSection")
      } else if (action === "removeSection") {
        if (row.sessionID === undefined && row.section) state.sectionActions.remove(row)
      } else if (action === "hideProject") {
        if (row.sessionID === undefined && !row.section) state.projectActions.hide(row)
      } else if (action === "newChat") {
        if (row.sessionID === undefined && !row.section) void createChat(row)
      } else if (row.sessionID !== undefined) void run(action, row)
    }
    const label = () => props.action === "newChat" ? "untitled"
      : props.action === "fork" && pending() ? "forking" : props.label ?? props.action
    return (
      <button
        type="button" role="menuitem" disabled={props.disabled}
        classList={{ "ocft-danger": props.action === "delete" }}
        onClick={choose}
      >
        <ui.Icon name={icons[props.action]} />
        {ctx.t(label())}
      </button>
    )
  }

  return {
    show, keydown, isSelected,
    element: (
      <div
        ref={menu}
        class="ocft-menu"
        popover="manual"
        role="menu"
        aria-label={selected()?.title || ctx.t("untitled")}
        onKeyDown={navigate}
      >
        <Show when={selected()} keyed>
          {(row) => row.sessionID === undefined ? row.section ? (
            <>
              <Item action="newSection" label="newSubsection" />
              <Item action="renameSection" />
              <Item action="removeSection" />
            </>
          ) : (
            <>
              <Item action="newChat" disabled={!ctx.servers.get(row.server)?.connected || !!creating()} />
              <Item action="newSection" />
              <div role="separator" />
              <Item action="hideProject" />
            </>
          ) : (
            <>
              <Item action="fork" disabled={!!pending()} />
              <Item action="rename" />
              <Item action="export" disabled={!!exporting()} />
              <div role="separator" />
              <Item action={state.pinned(row.key) ? "unpin" : "pin"} />
              <Item action={unread(row) ? "markRead" : "markUnread"} />
              <Item action="showInList" />
              <div role="separator" />
              <Item action="archive" disabled={archiving[row.key] || !ctx.servers.get(row.server)?.connected} />
              <Item action="delete" />
            </>
          )}
        </Show>
      </div>
    ),
  }
}

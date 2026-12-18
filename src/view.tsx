import { createKeyed } from "@opencode/plugin/gui"
import { createMemo, ErrorBoundary, For, Match, onCleanup, Show, Switch } from "solid-js"
import { ChatBadges } from "./chat-badges"
import type { SidebarContext } from "./gui"
import { createRowMenu } from "./menu"
import { createRowDrag } from "./row-drag"
import { branchBadge, type Badge } from "./status"
import { projectPathKey, type ChatRow, type ProjectRow, type SectionRow } from "./tree"
import type { TreeState } from "./tree-state"

type Indicator = Badge["status"] | "interrupted"

// Browse the visible rows without opening a tab until Enter is pressed.
function navigateTree(event: KeyboardEvent & { currentTarget: HTMLUListElement }) {
  if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey || event.defaultPrevented) return
  const primary = ".ocft-name"
  const item = (event.target as Element).closest("li")
  const button = item?.querySelector<HTMLButtonElement>(primary)
  if (!item || !button || !["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) return
  event.preventDefault()
  event.stopPropagation()
  if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>(primary)]
    buttons[buttons.indexOf(button) + (event.key === "ArrowUp" ? -1 : 1)]?.focus()
    return
  }
  const expand = event.key === "ArrowRight"
  const toggle = item.querySelector<HTMLButtonElement>(":scope > .ocft-row > .ocft-disclosure") ?? button
  if (toggle.ariaExpanded === String(!expand)) {
    toggle.click()
    button.focus({ preventScroll: true })
  } else {
    const destination = expand ? item.querySelector("ul") : item.parentElement?.closest("li")
    destination?.querySelector<HTMLButtonElement>(primary)?.focus()
  }
}

export function SessionTree(props: { ctx: SidebarContext; state: TreeState }) {
  const { ctx, state } = props
  const { ui } = ctx
  const view = ctx.stores.view
  const { indexes, tree, projects, current, currentPath, collapsed, toggle, statusOf } = state
  const { creating, createChat, archiving } = state.actions
  let pane!: HTMLDivElement
  const drag = createRowDrag(() => pane, state.siblings, state.move, state.sectionActions.transfer)
  const menu = createRowMenu(ctx, state)
  const extensions = createMemo(() => ctx.list(ChatBadges))

  function badgeTitle(badge: Badge) {
    return `${state.chat(badge.row).title?.trim() || ctx.t("untitled")} — ${ctx.t(`status.${badge.status}`)}`
  }

  function ShellMark(props: { id: string }) {
    const label = () => ctx.t("status.shells", { count: state.shellCounts[props.id] })
    return (
      <Show when={state.shellCounts[props.id]}>
        <span class="ocft-shell" role="img" aria-label={label()} title={label()}>
          <ui.Icon name="terminal" size="small" />
        </span>
      </Show>
    )
  }

  function StatusMark(props: { state: Indicator; quiet?: boolean; label: string }) {
    return (
      <span
        class="ocft-status" classList={{ "ocft-quiet": props.quiet }}
        data-status={props.state} role="img" aria-label={props.label} title={props.label}
      >
        <Switch fallback={<span class="ocft-status-dot" />}>
          <Match when={props.state === "working" || props.state === "forking"}><span class="ocft-spinner" /></Match>
          <Match when={props.state === "approval"}><ui.Icon name="shield" size="small" /></Match>
          <Match when={props.state === "question"}><ui.Icon name="comment" size="small" /></Match>
          <Match when={props.state === "failed"}><ui.Icon name="circle-exclamation" size="small" /></Match>
          <Match when={props.state === "interrupted"}><ui.Icon name="circle-ban-sign" size="small" /></Match>
          <Match when={props.quiet && props.state === "done"}><ui.Icon name="check" size="small" /></Match>
        </Switch>
      </span>
    )
  }

  // Reveal the path once on navigation, not on every refresh of the same chat.
  createKeyed(() => {
    const key = current()
    return key && tree().rows.has(key) && key
  }, () => {
    const path = currentPath()
    const remaining = view.value.collapsed.filter((id) => !path.has(id))
    if (remaining.length !== view.value.collapsed.length) view.set({ ...view.value, collapsed: remaining })
    const frame = requestAnimationFrame(() => {
      pane.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest" })
    })
    onCleanup(() => cancelAnimationFrame(frame))
  })

  function Project(props: { id: string }) {
    const row = () => tree().rows.get(props.id) as ProjectRow
    const server = () => ctx.servers.get(row().server)
    const expanded = () => !collapsed(props.id)
    const hasChats = () => row().children.length > 0
    const selected = () => menu.isSelected(props.id)
    const actions = () => ctx.t("projectActions", { name: row().title })
    const badge = createMemo(() => !expanded() && branchBadge(row(), tree().rows, true, statusOf))
    const createLabel = () => ctx.t("newIn", { name: row().title || row().directory })
    return (
      <li class="ocft-project" data-container={props.id} classList={{ "ocft-dragging": drag.isDragging(props.id) }}>
        <div
          class="ocft-row ocft-project-heading"
          classList={{
            "ocft-current-project": currentPath().has(props.id), "ocft-selected": selected(),
            "ocft-drop-target": drag.isDestination(props.id),
          }}
          data-project={projectPathKey(row().server, row().directory)}
          onContextMenu={(event) => menu.show(event, row())}
          onKeyDown={(event) => menu.keydown(event, row)}
        >
          <button
            type="button"
            class="ocft-name"
            title={row().directory}
            classList={{ "ocft-movable": projects().length > 1 }}
            aria-expanded={hasChats() ? expanded() : undefined}
            aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Shift+F10"
            onPointerDown={(event) => drag.start(event, props.id)}
            onKeyDown={(event) => drag.keydown(event, props.id)}
            onClick={(event) => {
              if (hasChats() && drag.clicked(event)) toggle(props.id)
            }}
          >
            <span class="ocft-chevron" aria-hidden="true">
              <Show when={hasChats()}>
                <ui.Icon name={expanded() ? "chevron-down" : "chevron-right"} size="small" />
              </Show>
            </span>
            <span class="ocft-grip" title={projects().length > 1 ? ctx.t("reorderProject") : undefined}>
              <ui.Icon name="folder" />
            </span>
            <span class="ocft-label" dir="auto">{row().title}</span>
            <Show when={indexes().length > 1}>
              <span class="ocft-server">{server()?.name}</span>
            </Show>
            <ShellMark id={props.id} />
            <Show when={badge()}>
              {(item) => <StatusMark state={item().status} label={badgeTitle(item())} />}
            </Show>
          </button>
          <button
            type="button"
            class="ocft-more"
            aria-haspopup="menu"
            aria-expanded={selected()}
            aria-label={actions()}
            title={actions()}
            onClick={(event) => menu.show(event, row())}
          >
            <ui.Icon name="outline-dots" />
          </button>
          <button
            type="button"
            class="ocft-add"
            title={createLabel()}
            aria-label={createLabel()}
            disabled={!server()?.connected || !!creating()}
            onClick={(event) => {
              if (event.detail <= 1) void createChat(row())
            }}
          >
            <Show when={creating() === props.id} fallback={<ui.Icon name="plus" />}>
              <span class="ocft-spinner" />
            </Show>
          </button>
        </div>
        <Show when={hasChats() && expanded()}>
          <GroupChildren ids={row().children} depth={0} />
        </Show>
      </li>
    )
  }

  function GroupChildren(props: { ids: string[]; depth: number }) {
    return (
      <ul class="ocft-children">
        <For each={props.ids}>{(id) => tree().rows.get(id)?.section
          ? <Section id={id} depth={props.depth} /> : <ChatBranch id={id} depth={props.depth} />}</For>
      </ul>
    )
  }

  function Section(props: { id: string; depth: number }) {
    const row = () => tree().rows.get(props.id) as SectionRow
    const expanded = () => !collapsed(props.id)
    const selected = () => menu.isSelected(props.id)
    const actions = () => ctx.t("sectionActions", { name: row().title })
    const badge = createMemo(() => !expanded() && branchBadge(row(), tree().rows, true, statusOf))
    return (
      <li class="ocft-section" data-section={props.id} data-container={props.id} style={{ "--ocft-depth": props.depth }}
        classList={{ "ocft-drop-target": drag.isDestination(props.id), "ocft-dragging": drag.isDragging(props.id) }}>
        <div class="ocft-row ocft-section-heading"
          classList={{ "ocft-selected": selected(), "ocft-active": !expanded() && currentPath().has(props.id) }}
          onContextMenu={(event) => menu.show(event, row())}
          onKeyDown={(event) => menu.keydown(event, row)}>
          <button type="button" class="ocft-name ocft-movable" aria-expanded={expanded()}
            aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Shift+F10"
            title={`${row().title}\n${ctx.t("sectionHint")}`}
            onPointerDown={(event) => drag.start(event, props.id)}
            onKeyDown={(event) => drag.keydown(event, props.id)}
            onClick={(event) => { if (drag.clicked(event)) toggle(props.id) }}>
            <span class="ocft-chevron" aria-hidden="true">
              <ui.Icon name={expanded() ? "chevron-down" : "chevron-right"} size="small" />
            </span>
            <span class="ocft-grip" title={ctx.t("reorderProject")}><ui.Icon name="sessions-stack" /></span>
            <span class="ocft-label" dir="auto">{row().title}</span>
            <span class="ocft-count">{row().count}</span>
            <ShellMark id={props.id} />
            <Show when={badge()}>
              {(item) => <StatusMark state={item().status} label={badgeTitle(item())} />}
            </Show>
          </button>
          <button type="button" class="ocft-more" aria-haspopup="menu" aria-expanded={selected()}
            aria-label={actions()} title={actions()} onClick={(event) => menu.show(event, row())}>
            <ui.Icon name="outline-dots" />
          </button>
        </div>
        <Show when={expanded()}>
          <Show when={row().children.length} fallback={<div class="ocft-empty-section">{ctx.t("emptySection")}</div>}>
            <GroupChildren ids={row().children} depth={props.depth + 1} />
          </Show>
        </Show>
      </li>
    )
  }

  function ChatBranch(props: { id: string; depth: number }) {
    const row = () => tree().rows.get(props.id) as ChatRow
    const chat = createMemo(() => state.chat(row()))
    // The server is part of the row key and cannot change during a re-sort.
    const serverID = row().server
    const server = () => ctx.servers.get(serverID)
    const active = () => state.active(props.id)
    const selected = () => menu.isSelected(props.id)
    const children = () => row().children
    const expanded = () => !collapsed(props.id)
    const title = createMemo(() => chat().title?.trim())
    const name = () => title() || ctx.t("untitled")
    const target = () => ({
      key: props.id, server: serverID, sessionID: chat().id, time: chat().time, title: title(),
    })
    const model = createMemo(() => state.modelFor(serverID, chat()))
    const modelIcon = () => {
      const family = model()?.family
      return family ? ctx.icons[family] : model() ? "models" : "comment"
    }
    const fork = createMemo(() => row().forkOf ? name().match(/^(.+) \(fork #(\d+)\)$/) : null)
    const badge = createMemo(() => branchBadge(row(), tree().rows, !expanded(), statusOf))
    const indicator = (): Indicator | undefined => {
      const { outcome } = chat()
      return badge()?.status ?? (outcome === "succeeded" ? "done" : outcome)
    }
    const statusLabel = () => {
      const item = badge()
      if (item && item.row.key !== props.id) return badgeTitle(item)
      const state = indicator()
      return state ? ctx.t(`status.${state}`) : ""
    }
    const disclosure = () => ctx.t(expanded() ? "collapse" : "expand", { name: name() })
    return (
      <li class="ocft-node" data-root={row().forkOf ? undefined : ""}
        classList={{ "ocft-dragging": drag.isDragging(props.id) }} style={{ "--ocft-depth": props.depth }}>
        <div
          class="ocft-row ocft-chat"
          classList={{
            "ocft-active": active() || (!expanded() && currentPath().has(props.id)),
            "ocft-selected": selected(),
          }}
          onContextMenu={(event) => menu.show(event, target())}
          onKeyDown={(event) => menu.keydown(event, target)}
        >
          <Show when={children().length > 0}>
            <button
              type="button"
              class="ocft-disclosure"
              aria-expanded={expanded()}
              aria-label={disclosure()}
              title={disclosure()}
              onClick={() => toggle(props.id)}
            >
              <ui.Icon name={expanded() ? "chevron-down" : "chevron-right"} size="small" />
            </button>
          </Show>
          <button
            type="button"
            class="ocft-name"
            title={[name(), model()?.label, statusLabel()].filter(Boolean).join("\n")}
            aria-description={model()?.label}
            aria-current={active() ? "page" : undefined}
            aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Shift+F10"
            onPointerDown={(event) => drag.start(event, props.id)}
            onKeyDown={(event) => drag.keydown(event, props.id)}
            onClick={(event) => {
              if (drag.clicked(event)) state.actions.open(row())
            }}
          >
            <span class="ocft-model" data-family={model()?.family}
              title={[model()?.label, ctx.t("reorderProject")].filter(Boolean).join("\n")} aria-hidden="true">
              <ui.Icon name={modelIcon()} size="small" />
              <Show when={model()?.fast}>
                <svg class="ocft-fast" viewBox="0 0 8 11">
                  <path d="M4.6 0H8L5.1 4.1H8L1.6 11l1.5-5H0Z" />
                </svg>
              </Show>
            </span>
            <span class="ocft-label" dir="auto">{fork()?.[1] ?? name()}</span>
            <Show when={fork()}>{(match) => <span class="ocft-count">#{match()[2]}</span>}</Show>
            <Show when={state.pinned(props.id)}>
              <span class="ocft-pin" role="img" aria-label={ctx.t("pinned")}><ui.Icon name="pin" size="small" /></span>
            </Show>
            <ShellMark id={props.id} />
            <Show when={indicator()}>
              {(state) => <StatusMark state={state()} quiet={!badge()} label={statusLabel()} />}
            </Show>
          </button>
          <Show when={extensions().length}>
            <span class="ocft-extras">
              <For each={extensions()}>{(extension) => (
                <ErrorBoundary fallback={null}>
                  <extension.Badge server={serverID} sessionID={chat().id} title={name()} />
                </ErrorBoundary>
              )}</For>
            </span>
          </Show>
          <button
            type="button"
            class="ocft-archive"
            aria-label={ctx.t("archiveChat", { name: name() })}
            title={ctx.t("archive")}
            disabled={!server()?.connected || archiving[props.id]}
            onClick={(event) => {
              if (event.detail <= 1) void state.actions.run("archive", target())
            }}
          >
            <ui.Icon name="archive" />
          </button>
        </div>
        <Show when={children().length > 0 && expanded()}>
          <ul class="ocft-children">
            <For each={children()}>{(id) => <ChatBranch id={id} depth={props.depth + 1} />}</For>
          </ul>
        </Show>
      </li>
    )
  }

  return (
    <div class="ocft-tree" ref={pane} classList={{ "ocft-reordering": !!drag.dragging() }}>
      <For each={indexes()}>
        {(index) => (
          <Show when={index.failed() && index.server.connected}>
            <button type="button" class="ocft-notice" onClick={index.retry}>
              {ctx.t("failed")} · {ctx.t("retry")}
            </button>
          </Show>
        )}
      </For>
      <Show when={!projects().length && !indexes().some((i) => i.failed())}>
        <div class="ocft-notice" role="status">
          {ctx.t(!indexes().some((i) => i.server.connected) ? "offline"
            : indexes().some((i) => i.server.connected && i.loading()) ? "loading" : "empty")}
        </div>
      </Show>
      <ul class="ocft-roots" aria-label={ctx.t("tree")} onKeyDown={(event) => {
        if (!drag.dragging()) navigateTree(event)
      }}>
        <For each={projects()}>{(id) => <Project id={id} />}</For>
      </ul>
      <Show when={drag.marker()}>
        {(marker) => (
          <div
            class="ocft-drop-line" aria-hidden="true"
            style={{ top: `${marker().top}px`, "inset-inline-start": `${marker().start}px` }} data-edge={marker().edge}
          />
        )}
      </Show>
      {menu.element}
    </div>
  )
}

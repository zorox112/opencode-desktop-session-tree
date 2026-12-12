import type { SessionInfo } from "@opencode/client"
import { createKeyed, type ServerRef } from "@opencode/plugin/gui"
import { createEffect, createMemo, createSignal, For, mapArray, Match, onCleanup, Show, Switch } from "solid-js"
import { unwrap } from "solid-js/store"
import type { SidebarContext } from "./gui"
import { createChatMenu } from "./menu"
import { modelBadge } from "./model"
import { createProjectDrag } from "./project-drag"
import { moveProject, projectOrder } from "./project-order"
import { createSessionIndex } from "./sessions"
import { branchBadge, liveStatus, resultStatus, type Badge } from "./status"
import { ancestors, buildTree, type Row } from "./tree"

type Indicator = Badge["status"] | "interrupted"

// Browse the visible rows without opening a tab until Enter is pressed.
function navigateTree(event: KeyboardEvent & { currentTarget: HTMLUListElement }) {
  if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey || event.defaultPrevented) return
  const primary = ".ocft-name:enabled, .ocft-archive-toggle"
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

export function SessionTree(props: { ctx: SidebarContext }) {
  const { ctx } = props
  const { ui } = ctx
  const view = ctx.stores.view
  const indexes = createMemo(mapArray(
    () => ctx.servers.list().map((id) => ctx.servers.get(id)).filter((s): s is ServerRef => !!s),
    createSessionIndex,
  ))
  const indexFor = (server: string) => indexes().find((index) => index.server.id === server)
  const tree = createMemo(() => buildTree(indexes().map(({ server, projects, sessions }) => ({
    server: server.id,
    projects: projects(),
    folders: server.builtin ? ctx.stores.folders.value : undefined,
    sessions: sessions(),
  })), ctx.stores.marks.value.pinned))
  const savedOrder = ctx.stores.projectOrder
  const order = createMemo<string[]>((previous) => projectOrder(tree().projects, savedOrder.value, previous), [])
  const projects = createMemo(() => order().filter((key) => tree().rows.has(key)))
  let pane!: HTMLDivElement
  const drag = createProjectDrag(() => pane, projects, (source, target) => {
    const next = moveProject(order(), source, target)
    if (next) savedOrder.set(next)
  })
  // The tab can already be active before its session screen has mounted.
  const current = createMemo(() => ctx.sessions.current()?.key ?? ctx.tabs.list().find((tab) => tab.active)?.session?.key)
  const currentPath = createMemo(() => ancestors(tree().rows, current() ?? ""))
  const collapsed = createMemo(() => new Set(view.value.collapsed))
  const [creating, setCreating] = createSignal<string>()
  const menu = createChatMenu(ctx, openCreated, indexFor)

  createEffect(() => {
    const session = ctx.sessions.current()
    const picked = ctx.screen.current()?.composer.model()
    if (!session?.server.connected || !picked) return
    indexFor(session.server.id)?.selectModel(session.id, {
      id: picked.modelID, providerID: picked.providerID, variant: picked.variant,
    })
  })

  function statusOf(row: Row): Badge["status"] | undefined {
    const server = ctx.servers.get(row.server)
    if (server?.connected) {
      const live = liveStatus(server.data.session, row.sessionID!)
      if (live) return live
    }
    if (menu.pending() === row.key) return "forking"
    return resultStatus(row, current() === row.key, menu.manuallyUnread(row.key))
  }

  function badgeTitle(badge: Badge) {
    return `${badge.row.title || ctx.t("untitled")} — ${ctx.t(`status.${badge.status}`)}`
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

  function toggle(key: string) {
    const next = new Set(collapsed())
    if (!next.delete(key)) next.add(key)
    view.set({ ...view.value, collapsed: [...next] })
  }

  function openCreated(server: ServerRef, chat: SessionInfo) {
    server.data.session.remember(chat)
    indexFor(server.id)?.remember(chat)
    ctx.tabs.open({ server: server.id, id: chat.id }, { focus: true })
  }

  async function createChat(project: Row) {
    const server = ctx.servers.get(project.server)
    if (!server?.connected || creating()) return
    setCreating(project.key)
    try {
      // A shell draft can inherit the last selected workspace. Bind the session
      // to the clicked project's directory before navigating to it.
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

  createKeyed(current, (key) => menu.clearUnread(key))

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
    const row = () => tree().rows.get(props.id)!
    const server = () => ctx.servers.get(row().server)
    const expanded = () => !collapsed().has(props.id)
    const archive = () => tree().archives.get(props.id) ?? []
    const [archiveOpen, setArchiveOpen] = createSignal(false)
    const hasChats = () => row().children.length > 0 || archive().length > 0
    const badge = createMemo(() => !expanded() && branchBadge(row(), tree().rows, true, statusOf))
    const createLabel = () => ctx.t("newIn", { name: row().title || row().directory })
    return (
      <li class="ocft-project" classList={{ "ocft-dragging": drag.dragging() === props.id }}>
        <div class="ocft-row ocft-project-heading" classList={{ "ocft-current-project": currentPath().has(props.id) }}>
          <button
            type="button"
            class="ocft-name"
            title={row().directory}
            classList={{ "ocft-movable": projects().length > 1 }}
            disabled={!hasChats() && projects().length < 2}
            aria-expanded={hasChats() ? expanded() : undefined}
            aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown"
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
            <Show when={badge()}>
              {(item) => <StatusMark state={item().status} label={badgeTitle(item())} />}
            </Show>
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
          <ul class="ocft-children">
            <For each={row().children}>{(id) => <ChatBranch id={id} depth={0} />}</For>
            <Show when={archive().length > 0}>
              <li class="ocft-archive">
                <button
                  type="button" class="ocft-archive-toggle"
                  aria-expanded={archiveOpen()}
                  onClick={() => setArchiveOpen((open) => !open)}
                >
                  <span class="ocft-chevron" aria-hidden="true">
                    <ui.Icon name={archiveOpen() ? "chevron-down" : "chevron-right"} size="small" />
                  </span>
                  <ui.Icon name="archive" size="small" />
                  <span class="ocft-label">{ctx.t("archiveFolder")}</span>
                  <span class="ocft-count">{archive().length}</span>
                </button>
                <Show when={archiveOpen()}>
                  <ul class="ocft-children">
                    <For each={archive()}>
                      {(chat) => <ChatBranch id={chat.key} depth={1} archived={chat} />}
                    </For>
                  </ul>
                </Show>
              </li>
            </Show>
          </ul>
        </Show>
      </li>
    )
  }

  function ChatBranch(props: { id: string; depth: number; archived?: Row }) {
    const row = () => props.archived ?? tree().rows.get(props.id)!
    const server = () => ctx.servers.get(row().server)
    const active = () => current() === props.id
    const selected = () => menu.selected()?.key === props.id
    const children = () => row().children
    const expanded = () => !collapsed().has(props.id)
    const name = () => row().title || ctx.t("untitled")
    const model = createMemo(() => {
      const { server: id, sessionID, directory, model: saved } = row()
      const index = indexFor(id)
      const ref = index?.selections[sessionID!] ?? saved
      if (!ref) return
      // Reuse Desktop's loaded catalog. Closed projects may only have the ID.
      const location = index?.server.connected ? index.server.data.location : undefined
      const models = location?.model.list({ directory }) ?? location?.model.list()
      const providers = location?.provider.list({ directory }) ?? location?.provider.list()
      return modelBadge(ref, unwrap(models), unwrap(providers))
    })
    const modelIcon = () => {
      const family = model()?.family
      return family ? ctx.icons[family] : model() ? "models" : "comment"
    }
    const fork = createMemo(() => props.depth && !props.archived ? name().match(/^(.+) \(fork #(\d+)\)$/) : null)
    const badge = createMemo(() => branchBadge(row(), tree().rows, !expanded(), statusOf))
    const indicator = (): Indicator | undefined => {
      const { outcome } = row()
      return badge()?.status ?? (outcome === "succeeded" ? "done" : outcome)
    }
    const statusLabel = () => {
      const item = badge()
      if (item && item.row.key !== props.id) return badgeTitle(item)
      const state = indicator()
      return state ? ctx.t(`status.${state}`) : ""
    }
    const actions = () => ctx.t("actions", { name: name() })
    const disclosure = () => ctx.t(expanded() ? "collapse" : "expand", { name: name() })
    return (
      <li class="ocft-node" style={{ "--ocft-depth": props.depth }}>
        <div
          class="ocft-row ocft-chat"
          classList={{
            "ocft-active": active() || (!expanded() && currentPath().has(props.id)),
            "ocft-selected": selected(),
          }}
          onContextMenu={(event) => menu.show(event, row())}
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
            onClick={() => {
              menu.clearUnread(props.id)
              ctx.tabs.open({ server: row().server, id: row().sessionID! }, { focus: true })
            }}
          >
            <span class="ocft-model" data-family={model()?.family} title={model()?.label} aria-hidden="true">
              <ui.Icon name={modelIcon()} size="small" />
              <Show when={model()?.fast}>
                <svg class="ocft-fast" viewBox="0 0 8 11">
                  <path d="M4.6 0H8L5.1 4.1H8L1.6 11l1.5-5H0Z" />
                </svg>
              </Show>
            </span>
            <span class="ocft-label" dir="auto">{fork()?.[1] ?? name()}</span>
            <Show when={fork()}>{(match) => <span class="ocft-count">#{match()[2]}</span>}</Show>
            <Show when={!props.archived && menu.pinned(props.id)}>
              <span class="ocft-pin" role="img" aria-label={ctx.t("pinned")}><ui.Icon name="pin" size="small" /></span>
            </Show>
            <Show when={indicator()}>
              {(state) => <StatusMark state={state()} quiet={!badge()} label={statusLabel()} />}
            </Show>
          </button>
          <button
            type="button"
            class="ocft-more"
            aria-haspopup="menu"
            aria-expanded={selected()}
            aria-label={actions()}
            title={actions()}
            disabled={!server()?.connected}
            onClick={(event) => menu.show(event, row())}
          >
            <ui.Icon name="outline-dots" />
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
            style={{ top: `${marker().top}px` }} data-edge={marker().edge}
          />
        )}
      </Show>
      {menu.element}
    </div>
  )
}

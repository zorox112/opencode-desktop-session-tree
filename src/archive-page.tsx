import { createMemo, createSignal, For, onCleanup, onMount, Show } from "solid-js"
import { createStore } from "solid-js/store"
import { buildArchive, filterArchive, groupArchive, periods, type ArchivedChat } from "./archive"
import { setArchived } from "./chat-actions"
import type { SidebarContext } from "./gui"
import { modelBadge } from "./model"
import { createSessionIndexes } from "./sessions"
import type { ProjectRow } from "./tree"

const pageSize = 50

export function ArchivePage(props: { ctx: SidebarContext }) {
  const { ctx } = props
  const { ui } = ctx
  const indexes = createSessionIndexes(ctx, "archive")
  const online = createMemo(() => indexes().filter((index) => index.server.connected))
  const loading = () => online().some((index) => index.loading())
  const archive = createMemo(() => buildArchive(online().map((index) => ({
    server: index.server.id, projects: index.projects(), sessions: index.sessions(),
  })), ctx.t("untitled")))
  const [query, setQuery] = createSignal("")
  const [project, setProject] = createSignal("")
  const [limit, setLimit] = createSignal(pageSize)
  const [pending, setPending] = createStore<Record<string, boolean | undefined>>({})
  const [now, setNow] = createSignal(new Date())
  let search!: HTMLInputElement

  function projectLabel(row: ProjectRow) {
    const server = ctx.servers.get(row.server)
    return server && !server.builtin ? `${row.title} · ${server.name}` : row.title
  }

  const options = createMemo(() => {
    const names = new Set<string>()
    const duplicates = new Set<string>()
    for (const item of archive().projects) {
      const name = projectLabel(item)
      if (names.has(name)) duplicates.add(name)
      names.add(name)
    }
    return [
      { value: "", label: ctx.t("allProjects") },
      ...archive().projects.map((item) => {
        const label = projectLabel(item)
        return { value: item.key, label: duplicates.has(label) ? `${label} · ${item.directory}` : label }
      }),
    ]
  })
  const selected = createMemo(() => options().some((item) => item.value === project()) ? project() : "")
  const matches = createMemo(() => filterArchive(archive().chats, query(), selected()))
  const groups = createMemo(() => groupArchive(matches().slice(0, limit()), now()))
  const formats = createMemo(() => {
    const locale = ctx.locale.locale()
    return {
      time: new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit" }),
      date: new Intl.DateTimeFormat(locale, { day: "numeric", month: "short" }),
      full: new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }),
    }
  })

  onMount(() => {
    function focusSearch(event: KeyboardEvent) {
      if (event.key !== "/" || event.ctrlKey || event.altKey || event.metaKey || event.defaultPrevented) return
      if (event.target instanceof Element && event.target.closest("input, textarea, [contenteditable], [role=listbox]")) return
      if (!search.getClientRects().length) return
      event.preventDefault()
      search.focus()
    }
    document.addEventListener("keydown", focusSearch)
    onCleanup(() => document.removeEventListener("keydown", focusSearch))
    function midnight() {
      const next = new Date()
      next.setHours(24, 0, 0, 0)
      return setTimeout(() => {
        setNow(new Date())
        timer = midnight()
      }, next.getTime() - Date.now())
    }
    let timer = midnight()
    onCleanup(() => clearTimeout(timer))
  })

  function filter(text: string, key: string) {
    setQuery(text)
    setProject(key)
    setLimit(pageSize)
  }

  async function restore(row: ArchivedChat) {
    if (pending[row.key]) return
    setPending(row.key, true)
    const server = row.project.server
    const sessionID = row.chat.id
    const restored = await setArchived(ctx, { server, sessionID, key: row.key, title: row.title }, false)
    // An event can arrive before the response, even followed by a new archive.
    const index = online().find((item) => item.server.id === server)
    if (restored && index?.chat(sessionID) === row.chat) index.forget(sessionID)
    setPending(row.key, undefined)
  }

  function Entry(props: { row: ArchivedChat; earlier: boolean }) {
    const { row } = props
    const { chat, project, title } = row
    const badge = chat.model && modelBadge(chat.model)
    const label = () => ctx.t("restoreChat", { name: title })
    const date = new Date(row.archived)
    return (
      <div class="ocft-archive-item">
        <button type="button" class="ocft-archive-open"
          title={[title, project.directory, badge?.label].filter(Boolean).join("\n")}
          onClick={() => ctx.tabs.open({ server: project.server, id: chat.id }, { focus: true })}>
          <span class="ocft-model" data-family={badge?.family} aria-hidden="true">
            <ui.Icon name={badge?.family ? ctx.icons[badge.family] : badge ? "models" : "comment"} />
          </span>
          <span class="ocft-archive-copy">
            <span class="ocft-label">{title}</span>
            <span class="ocft-archive-meta">
              <span class="ocft-label">{projectLabel(project)}</span>
              <Show when={chat.fork}><ui.Icon name="fork" size="small" /></Show>
            </span>
          </span>
        </button>
        <time dateTime={date.toISOString()} title={formats().full.format(date)}>
          {(props.earlier ? formats().date : formats().time).format(date)}
        </time>
        <button type="button" class="ocft-restore" aria-label={label()} title={label()}
          disabled={pending[row.key]} onClick={(event) => { if (event.detail <= 1) void restore(row) }}>
          <Show when={!pending[row.key]} fallback={<span class="ocft-spinner" />}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor"
              stroke-width="1.25" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
              <path d="M2.5 2.5h11v3h-11zM3.5 5.5v8h9v-8M8 11V7.5M6.25 9.25 8 7.5l1.75 1.75" />
            </svg>
          </Show>
          <span>{ctx.t("restore")}</span>
        </button>
      </div>
    )
  }

  return (
    <ui.SettingsLayout title={ctx.t("archiveTitle")} actions={
      <Show when={online().length && !loading()}><span class="ocft-archive-count">{matches().length}</span></Show>
    }>
      <div class="ocft-archive-page">
        <div class="ocft-archive-tools">
          <div class="ocft-archive-search">
            <ui.Icon name="magnifying-glass" />
            <input ref={search} type="text" value={query()} aria-label={ctx.t("archiveSearch")}
              placeholder={ctx.t("archiveSearch")} aria-keyshortcuts="/" autocomplete="off" spellcheck={false}
              onInput={(event) => filter(event.currentTarget.value, selected())}
              onKeyDown={(event) => {
                if (event.key !== "Escape" || !query()) return
                event.stopPropagation()
                filter("", selected())
              }} />
            <Show when={query()} fallback={<kbd>/</kbd>}>
              <button type="button" aria-label={ctx.t("clearFilters")} onClick={() => {
                filter("", selected())
                search.focus()
              }}><ui.Icon name="close" size="small" /></button>
            </Show>
          </div>
          <ui.Select class="ocft-archive-select" label={ctx.t("allProjects")} options={options()}
            value={selected()} onChange={(value) => filter(query(), value)} />
        </div>
        <For each={online()}>{(index) => (
          <Show when={index.failed()}>
            <div class="ocft-archive-message" role="alert">
              {index.server.name} · {ctx.t("failed")}
              <ui.Button onClick={index.retry}>{ctx.t("retry")}</ui.Button>
            </div>
          </Show>
        )}</For>
        <Show when={!online().length || loading()}>
          <div class="ocft-archive-message" role="status">{ctx.t(online().length ? "loading" : "offline")}</div>
        </Show>
        <Show when={online().length && !loading() && !matches().length && !online().some((i) => i.failed())}>
          <div class="ocft-archive-message" role="status">
            <Show when={query() || selected()} fallback={ctx.t("archiveEmpty")}>
              {ctx.t("noMatches")}
              <ui.Button onClick={() => filter("", "")}>{ctx.t("clearFilters")}</ui.Button>
            </Show>
          </div>
        </Show>
        <For each={periods}>{(period) => (
          <Show when={groups()[period].length}>
            <ui.SettingsSection title={ctx.t(period)}>
              <For each={groups()[period]}>{(row) => <Entry row={row} earlier={period === "earlier"} />}</For>
            </ui.SettingsSection>
          </Show>
        )}</For>
        <Show when={matches().length > limit()}>
          <ui.Button onClick={() => setLimit((value) => value + pageSize)}>{ctx.t("showMore")}</ui.Button>
        </Show>
      </div>
    </ui.SettingsLayout>
  )
}

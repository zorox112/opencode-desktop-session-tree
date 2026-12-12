import { Plugin, Store, Style, type SetupContext } from "@opencode/plugin/gui"
import { Schema } from "effect"
import { createSignal, ErrorBoundary, Show } from "solid-js"
import { modelIcons } from "./model-icons"
import { mountSidebar } from "./sidebar"
import { SessionTree } from "./view"
import css from "./sidebar.css?raw"

const definition = Plugin.define({
  icons: modelIcons,
  stores: {
    folders: Store.global(Schema.Array(Schema.String), []),
    projectOrder: Store.global(Schema.Array(Schema.String), []),
    marks: Store.global(
      Schema.Struct({ pinned: Schema.Array(Schema.String), unread: Schema.Array(Schema.String) }),
      { pinned: [], unread: [] },
    ),
    view: Store.global(
      Schema.Struct({ tree: Schema.Boolean, collapsed: Schema.Array(Schema.String) }),
      { tree: true, collapsed: [] },
    ),
  },
  i18n: {
    en: {
      view: "Session view",
      list: "List",
      tree: "Tree",
      sessions: "Chats",
      newIn: "New chat in {{name}}",
      addProject: "Add project",
      reorderProject: "Drag to reorder · Alt + ↑ / ↓",
      untitled: "New chat",
      createFailed: "Couldn’t create chat",
      projectFailed: "Couldn’t add project",
      loading: "Loading chats…",
      empty: "No chats yet",
      offline: "Waiting for a connection…",
      failed: "Couldn’t load chats",
      retry: "Retry",
      expand: "Expand: {{name}}",
      collapse: "Collapse: {{name}}",
      actions: "Chat actions: {{name}}",
      fork: "Create fork",
      forking: "Creating fork…",
      forkFailed: "Couldn’t create fork",
      forkEmpty: "Send a message before forking this chat.",
      rename: "Rename",
      renameFailed: "Couldn’t rename chat",
      save: "Save",
      pin: "Pin in project",
      unpin: "Unpin",
      pinned: "Pinned",
      "status.unread": "Unread",
      "status.working": "Working",
      "status.forking": "Creating fork",
      "status.approval": "Waiting for permission",
      "status.question": "Waiting for your answer",
      "status.done": "Done",
      "status.failed": "Failed",
      "status.interrupted": "Interrupted",
      markRead: "Mark as read",
      markUnread: "Mark as unread",
      export: "Export…",
      archive: "Archive",
      archived: "Chat archived",
      archiveFolder: "Archive",
      restore: "Restore",
      undo: "Undo",
      showInList: "Open in list",
      close: "Close tab",
      closeOthers: "Close other tabs",
      closeAfter: "Close following tabs",
      tabOrder: "Uses the tab order in the OpenCode list",
      delete: "Delete…",
      deleteTitle: "Delete chat?",
      deleteDescription: "“{{name}}” and its message history will be permanently deleted.",
      deleteConfirm: "Delete",
      actionFailed: "Couldn’t complete chat action",
    },
    ru: {
      view: "Отображение чатов",
      list: "Список",
      tree: "Дерево",
      sessions: "Чаты",
      newIn: "Новый чат в проекте «{{name}}»",
      addProject: "Добавить проект",
      reorderProject: "Перетащите для перемещения · Alt + ↑ / ↓",
      untitled: "Новый чат",
      createFailed: "Не удалось создать чат",
      projectFailed: "Не удалось добавить проект",
      loading: "Загрузка чатов…",
      empty: "Пока нет чатов",
      offline: "Ожидание подключения…",
      failed: "Не удалось загрузить чаты",
      retry: "Повторить",
      expand: "Развернуть: {{name}}",
      collapse: "Свернуть: {{name}}",
      actions: "Действия с чатом: {{name}}",
      fork: "Создать форк",
      forking: "Создаём форк…",
      forkFailed: "Не удалось создать форк",
      forkEmpty: "Сначала отправьте сообщение в этом чате.",
      rename: "Переименовать",
      renameFailed: "Не удалось переименовать чат",
      save: "Сохранить",
      pin: "Закрепить в проекте",
      unpin: "Открепить",
      pinned: "Закреплён",
      "status.unread": "Не прочитано",
      "status.working": "Работает",
      "status.forking": "Создаём форк",
      "status.approval": "Нужно разрешение",
      "status.question": "Ждёт ответа",
      "status.done": "Готово",
      "status.failed": "Ошибка",
      "status.interrupted": "Остановлено",
      markRead: "Отметить прочитанным",
      markUnread: "Отметить непрочитанным",
      export: "Экспортировать…",
      archive: "В архив",
      archived: "Чат в архиве",
      archiveFolder: "Архив",
      restore: "Восстановить",
      undo: "Отменить",
      showInList: "Открыть в списке",
      close: "Закрыть вкладку",
      closeOthers: "Закрыть другие вкладки",
      closeAfter: "Закрыть следующие вкладки",
      tabOrder: "По порядку вкладок в списке OpenCode",
      delete: "Удалить…",
      deleteTitle: "Удалить чат?",
      deleteDescription: "Чат «{{name}}» и его история сообщений будут удалены безвозвратно.",
      deleteConfirm: "Удалить",
      actionFailed: "Не удалось выполнить действие с чатом",
    },
  },
})

export type SidebarContext = SetupContext<typeof definition>

export default Plugin.define({
  ...definition,
  setup(ctx) {
    ctx.add(Style, css)
    const view = ctx.stores.view
    const ui = ctx.ui
    const [picking, setPicking] = createSignal(false)
    const local = () => ctx.servers.get("sidecar")

    async function addProject(button: HTMLButtonElement) {
      const server = local()
      if (!ctx.desktop || !server?.connected || picking()) return
      setPicking(true)
      try {
        const [directory] = await ctx.desktop.pick({ directory: true, title: ctx.t("addProject") })
        if (!directory || ctx.signal.aborted) return
        // Resolving a directory registers it without opening an unrelated draft.
        const { project } = await server.client.location.get({ location: { directory } }, { signal: ctx.signal })
        if (ctx.signal.aborted) return
        const root = project.id === "global" ? project.directory : project.canonical
        if (project.id === "global") {
          ctx.stores.folders.update((folders) => {
            if (!folders.includes(root)) folders.push(root)
          })
        }
        server.data.project.invalidate()
        await server.data.project.sync()
        requestAnimationFrame(() => {
          const names = button.closest(".ocft-host")?.querySelectorAll<HTMLButtonElement>(".ocft-project-heading .ocft-name")
          if (names) [...names].find((item) => item.title === root)?.scrollIntoView({ block: "nearest" })
        })
      } catch (error) {
        if (!ctx.signal.aborted) ctx.toast.show({
          variant: "error", title: ctx.t("projectFailed"),
          description: error instanceof Error ? error.message : String(error),
        })
      } finally {
        setPicking(false)
      }
    }

    mountSidebar(() => (
      <>
        <div class="ocft-toolbar">
          <Show when={view.value.tree} fallback={<span class="ocft-heading">{ctx.t("sessions")}</span>}>
            <button
              class="ocft-add-project"
              type="button"
              disabled={!ctx.desktop || !local()?.connected || picking()}
              title={ctx.t("addProject")}
              onClick={(event) => void addProject(event.currentTarget)}
            >
              <ui.Icon name="folder-add-left" />
              <span class="ocft-label">{ctx.t("addProject")}</span>
            </button>
          </Show>
          <div class="ocft-switch" role="group" aria-label={ctx.t("view")}>
            <button
              type="button"
              aria-pressed={!view.value.tree}
              title={ctx.t("list")}
              aria-label={ctx.t("list")}
              onClick={() => view.set({ ...view.value, tree: false })}
            >
              <ui.Icon name="bullet-list" />
            </button>
            <button
              type="button"
              aria-pressed={view.value.tree}
              title={ctx.t("tree")}
              aria-label={ctx.t("tree")}
              onClick={() => view.set({ ...view.value, tree: true })}
            >
              <ui.Icon name="filetree" />
            </button>
          </div>
        </div>
        <Show when={view.value.tree}>
          <ErrorBoundary fallback={(error, reset) => {
            console.error(ctx.id, error)
            return <button class="ocft-notice" onClick={reset}>{ctx.t("failed")} · {ctx.t("retry")}</button>
          }}>
            <SessionTree ctx={ctx} />
          </ErrorBoundary>
        </Show>
      </>
    ))
  },
})

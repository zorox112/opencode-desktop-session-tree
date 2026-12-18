import { Plugin, SettingsPage, Store, Style, type SetupContext } from "@opencode/plugin/gui"
import { Schema } from "effect"
import { ErrorBoundary, Show } from "solid-js"
import { ArchivePage } from "./archive-page"
import archiveCss from "./archive.css?raw"
import { modelIcons } from "./model-icons"
import { mountSidebar } from "./sidebar"
import { createTreeState, type TreeState } from "./tree-state"
import { SessionTree } from "./view"
import css from "./sidebar.css?raw"

const definition = Plugin.define({
  icons: modelIcons,
  stores: {
    folders: Store.global(Schema.Array(Schema.String), []),
    hiddenProjects: Store.global(Schema.Array(Schema.String), []),
    projectOrder: Store.global(Schema.Array(Schema.String), []),
    chatOrder: Store.global(Schema.Record(Schema.String, Schema.Array(Schema.String)), {}),
    sections: Store.global(Schema.Record(Schema.String, Schema.Array(Schema.Struct({
      key: Schema.String, title: Schema.String, parent: Schema.optionalKey(Schema.String), chats: Schema.Array(Schema.String),
    }))), {}),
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
      pickFolder: "Choose folder…",
      hiddenProjects: "Hidden projects",
      projectActions: "Project actions: {{name}}",
      newSection: "Create section",
      newSubsection: "Create subsection",
      sectionName: "Section name",
      sectionActions: "Section actions: {{name}}",
      renameSection: "Rename section",
      removeSection: "Remove section",
      emptySection: "Drag a chat or section here",
      sectionHint: "Drag up or down to reorder. Drag right over another section to nest. Drop on the project to return to the top level.",
      hideProject: "Remove from sidebar",
      projectHidden: "Project removed from sidebar",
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
      "status.shells": "Running shells: {{count}}",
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
      archiveChat: "Archive: {{name}}",
      archived: "Chat archived",
      archiveTitle: "Archived chats",
      archiveSearch: "Search archived chats",
      allProjects: "All projects",
      today: "Today",
      yesterday: "Yesterday",
      earlier: "Earlier",
      restore: "Restore",
      restoreChat: "Restore: {{name}}",
      restored: "Chat restored",
      archiveEmpty: "No archived chats",
      noMatches: "No matching chats",
      clearFilters: "Clear filters",
      showMore: "Show more",
      undo: "Undo",
      showInList: "Open in list",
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
      pickFolder: "Выбрать папку…",
      hiddenProjects: "Скрытые проекты",
      projectActions: "Действия с проектом «{{name}}»",
      newSection: "Создать секцию",
      newSubsection: "Создать подсекцию",
      sectionName: "Название секции",
      sectionActions: "Действия с секцией «{{name}}»",
      renameSection: "Переименовать секцию",
      removeSection: "Убрать секцию",
      emptySection: "Перетащите чат или секцию",
      sectionHint: "Тяните вверх или вниз, чтобы изменить порядок. Для вложения сдвиньте вправо над другой секцией. На заголовок проекта — чтобы вернуть на верхний уровень.",
      hideProject: "Убрать из панели",
      projectHidden: "Проект убран из панели",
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
      "status.shells": "Активных оболочек: {{count}}",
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
      archiveChat: "В архив: {{name}}",
      archived: "Чат в архиве",
      archiveTitle: "Архив чатов",
      archiveSearch: "Поиск по архиву",
      allProjects: "Все проекты",
      today: "Сегодня",
      yesterday: "Вчера",
      earlier: "Ранее",
      restore: "Восстановить",
      restoreChat: "Восстановить: {{name}}",
      restored: "Чат восстановлен",
      archiveEmpty: "Архив пуст",
      noMatches: "Чаты не найдены",
      clearFilters: "Сбросить фильтры",
      showMore: "Показать ещё",
      undo: "Отменить",
      showInList: "Открыть в списке",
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
    ctx.add(Style, css + "\n" + archiveCss)
    ctx.add(SettingsPage, {
      id: "session-tree-archive",
      icon: "archive",
      get title() { return ctx.t("archiveTitle") },
      get entries() {
        return [{ id: "session-tree-archive", title: ctx.t("archiveTitle"), keywords: ctx.t("restore") }]
      },
      render: () => <ArchivePage ctx={ctx} />,
    })
    const view = ctx.stores.view
    const ui = ctx.ui

    function Toolbar(props: { state?: TreeState }) {
      async function addProject(button: HTMLButtonElement) {
        const key = await props.state?.projectActions.add()
        if (!key) return
        requestAnimationFrame(() => {
          const names = button.closest(".ocft-host")?.querySelectorAll<HTMLElement>(".ocft-project-heading")
          if (names) [...names].find((item) => item.dataset.project === key)?.scrollIntoView({ block: "nearest" })
        })
      }

      return (
        <div class="ocft-toolbar">
          <Show when={props.state} fallback={<span class="ocft-heading">{ctx.t("sessions")}</span>}>
            <button
              class="ocft-add-project"
              type="button"
              disabled={!props.state?.projectActions.canAdd()}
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
      )
    }

    function Tree() {
      const state = createTreeState(ctx)
      return <>
        <Toolbar state={state} />
        <SessionTree ctx={ctx} state={state} />
      </>
    }

    mountSidebar(() => (
      <Show when={view.value.tree} fallback={<Toolbar />}>
        <ErrorBoundary fallback={(error, reset) => {
          console.error(ctx.id, error)
          return <>
            <Toolbar />
            <button class="ocft-notice" onClick={reset}>{ctx.t("failed")} · {ctx.t("retry")}</button>
          </>
        }}>
          <Tree />
        </ErrorBoundary>
      </Show>
    ))
  },
})

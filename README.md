# OpenCode Desktop Session Tree

A sidebar plugin for **OpenCode Desktop**. Group chats by project, follow nested session forks, and see which model is running or waiting for you. Switch back to the native list at any time.

<img src="https://raw.githubusercontent.com/zorox112/opencode-desktop-session-tree/main/docs/sidebar-light.png" alt="Project tree with nested forks, model icons and live statuses in light mode" width="306"> <img src="https://raw.githubusercontent.com/zorox112/opencode-desktop-session-tree/main/docs/sidebar-dark.png" alt="The same sidebar in dark mode" width="306">

## Install on macOS

Tested with OpenCode Desktop **2.4.2**. Run once in Terminal on each Mac:

```sh
/Applications/OpenCode.app/Contents/Resources/opencode-cli plugin add 'github:zorox112/opencode-desktop-session-tree#stable'
```

Choose **Settings → General → Interface layout → Side tabs**. Use **+** on a project to create a chat, right-click a chat to fork it, and drag a project to reorder it. Hover over a model icon for its full name. The **List / Tree** switch is at the top of the sidebar.

Keep `#stable` in the command. OpenCode [checks the branch on startup and every 24 hours](https://opencode.ai/docs/plugins#manage). The branch contains the prebuilt plugin; you don't need Node.js or a GitHub account. Sessions and project preferences stay on each Mac.

To update immediately, use **Settings → Extensions → Plugins** or run:

```sh
/Applications/OpenCode.app/Contents/Resources/opencode-cli plugin update 'github:zorox112/opencode-desktop-session-tree#stable'
```

To uninstall, replace `update` with `remove`. To pin a specific [release](https://github.com/zorox112/opencode-desktop-session-tree/releases), replace `#stable` in the global `plugins` entry with its exact tag, for example `#v0.1.1`.

## Установка и обновления

Выполните команду `plugin add` выше один раз на каждом Mac. В OpenCode Desktop выберите **Настройки → Основные → Макет интерфейса → Вкладки сбоку**. Вверху панели появится переключатель **Список / Дерево**.

OpenCode проверяет обновления `#stable` при запуске и затем раз в сутки. Чтобы получить новую версию сразу, используйте `plugin update` выше. Проекты, история чатов и настройки дерева остаются локальными.

Если плагин уже установлен из ZIP, перед переходом на `#stable` перенесите папку `~/.config/opencode/plugins/opencode-desktop-projects-sidebar` за пределы `plugins`. При установке из исходников вместо этого замените путь в глобальном `plugins` на `github:zorox112/opencode-desktop-session-tree#stable`. В настройках плагин сохраняет идентификатор `opencode-desktop-projects-sidebar`.

<details>
<summary>Установка из ZIP без автообновлений</summary>

Скачайте `opencode-desktop-projects-sidebar.zip` из [Releases](https://github.com/zorox112/opencode-desktop-session-tree/releases/latest) в «Загрузки». Выполните в Терминале:

```sh
ditto -x -k ~/Downloads/opencode-desktop-projects-sidebar.zip ~/.config/opencode/plugins/
```

OpenCode [находит плагины в этой папке автоматически](https://opencode.ai/docs/plugins#discover). Для обновления распакуйте новый архив той же командой. Для удаления уберите папку `~/.config/opencode/plugins/opencode-desktop-projects-sidebar`. Если на этом Mac уже подключена версия из исходников, используйте только один способ установки.

</details>

## Как пользоваться

- Две иконки вверху переключают **Список / Дерево**. По умолчанию открывается дерево.
- **Добавить проект** открывает выбор локальной папки. Проект появляется в дереве без автоматического создания чата. Git-папки без первого коммита OpenCode может записать под общим идентификатором `global`. Дерево запоминает такие папки по пути и показывает их отдельно.
- Наведите курсор на проект и нажмите **+** справа. У текущего проекта кнопка видна постоянно. Плагин сразу создаст и откроет **Новый чат** в папке этого проекта. Чат виден в дереве и сохраняется ещё до отправки первого сообщения.
- Нажмите на название проекта, чтобы свернуть или раскрыть его. Заголовок остаётся сверху, пока вы прокручиваете чаты проекта. Название чата открывает его, а стрелка слева раскрывает или сворачивает форки. Выбранный режим и свёрнутые ветки сохраняются.
- Значок перед названием чата показывает семейство модели, молния — ускоренный режим Fast. Наведите курсор на значок, чтобы увидеть модель, провайдера и выбранный вариант. У каждого форка свой значок. Если модель ещё не выбрана, отображается контур чата.
- Перетащите проект за папку или название. Линия между проектами показывает место вставки. Чаты остаются раскрытыми, порядок меняется только при отпускании кнопки мыши. Для прокрутки задержите курсор у края панели. **Esc** или отпускание за пределами дерева отменяет перенос. Порядок сохраняется в режиме дерева, новые проекты появляются сверху.
- С клавиатуры: **↑ / ↓** перемещают фокус по строкам, **← / →** сворачивают и раскрывают ветки или переводят фокус к родителю и первому дочернему элементу. **Enter** открывает чат. На заголовке проекта **Alt + ↑ / ↓** (на Mac — **⌥ + ↑ / ↓**) меняет его место в списке.
- Правый клик по чату или кнопка **…** → **Создать форк**. OpenCode скопирует историю до последнего сообщения, раскроет путь к форку и откроет его в активной вкладке. Для форка нужен хотя бы один ход в исходном чате.
- **В архив** архивирует чат в самом OpenCode. Раздел **Архив** внизу проекта показывает чаты из штатного архива (**Входящие → Архив**). Вернуть чат можно кнопкой **Отменить** в уведомлении или через **Архив → … → Восстановить**. Форки остаются доступны. После восстановления они снова появятся под родительским чатом.
- **Переименовать**, **Экспортировать…** (JSON) и **Удалить…** работают с выбранным чатом. Удаление необратимо и требует подтверждения.
- **Закрепить в проекте** поднимает ветку вместе с её родителями. Для непрочитанных чатов отображается точка. Закрепления и ручные отметки «непрочитано» хранятся отдельно для дерева. Прочтение новых ответов синхронизируется с OpenCode.
- Статусы выровнены по правому краю: кольцо — работа, щит — нужно разрешение, облачко — нужен ответ, синяя точка — новый ответ, красный восклицательный знак — ошибка. При наведении или фокусе с клавиатуры видны **…** и результат уже прочитанного чата. Запросы субагентов видны у основного чата. Свёрнутые ветки и проекты показывают самый важный статус внутри.
- У открытых чатов есть действия для закрытия вкладок. Их порядок берётся из штатного списка вкладок. **Открыть в списке** переключает на интерфейс OpenCode с выбранным чатом и даёт доступ к дополнительным командам текущего режима, например к группам вкладок.

Дерево использует `fork.sessionID` из API, поэтому уже созданные форки с сохранённой связью появятся автоматически. Самые активные ветки поднимаются вместе с родителями внутри своего проекта. Пока дерево открыто, порядок существующих проектов сохраняется. Архивные проекты и сессии субагентов скрыты. Если у одной папки на сервере несколько активных идентификаторов проекта, их чаты собраны вместе. Если родитель недоступен или перемещён в другой проект, его форк остаётся видимым на верхнем уровне своего проекта.

## Подключение из исходников

Используйте Node.js 22.19+ и npm. Версия для `nvm use` указана в `.nvmrc`.

```sh
npm ci
npm run build
```

Добавьте **абсолютный путь к папке проекта** в `plugins` глобального `~/.config/opencode/opencode.jsonc` или `opencode.json`. Если файл уже есть, добавьте только элемент массива.

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["/absolute/path/opencode-desktop-session-tree"]
}
```

OpenCode подхватывает изменения автоматически. Проверьте плагин в **Settings → Extensions → Plugins** на встроенном сервере Desktop. Там же его можно отключить. Для полного удаления уберите путь из `plugins`.

## Разработка

```sh
npm run dev        # Пересобирать dist/gui-experimental.cjs при изменениях
npm run zip        # Собрать плагин и ZIP для переноса на другой Mac
npm run typecheck
npm test
```

[GUI SDK](https://opencode.ai/docs/build/plugins/gui/) пока не предоставляет отдельный слот для левого списка. `src/sidebar.ts` находит его в разметке Desktop, а `src/sidebar.css` скрывает штатные строки только при отображении дерева. Если после обновления разметка изменилась, останется штатный список. Файлы приложения для установки плагина менять не требуется.

## Выпуск новой версии

1. Отправьте изменения в `main` или влейте pull request. В pull request запускаются только проверки.
2. [GitHub Actions](https://github.com/zorox112/opencode-desktop-session-tree/actions/workflows/release.yml) устанавливает зависимости из `package-lock.json`, проверяет типы, запускает тесты, собирает архив и проверяет точку входа. При ошибке `stable` остаётся на предыдущей версии.
3. Из проверенного архива публикуются ветка `stable`, тег `v<major>.<minor>.<номер запуска>` и GitHub Release с ZIP. Первые два числа берутся из `package.json`. При повторном запуске той же сборки номер не меняется.

Для общего отката отмените проблемный коммит через `git revert` и отправьте результат в `main`. Пользователи получат исправление как очередную версию. Вручную редактировать `stable` не нужно.

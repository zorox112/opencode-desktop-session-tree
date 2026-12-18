<div align="center">

# OpenCode Desktop Session Tree

[![Latest release](https://img.shields.io/github/v/release/zorox112/opencode-desktop-session-tree?logo=github&labelColor=24292f&color=5468e7)](https://github.com/zorox112/opencode-desktop-session-tree/releases/latest)
[![CI on main](https://img.shields.io/github/actions/workflow/status/zorox112/opencode-desktop-session-tree/release.yml?branch=main&label=CI&logo=githubactions&logoColor=white&labelColor=24292f)](https://github.com/zorox112/opencode-desktop-session-tree/actions/workflows/release.yml)
[![Tested with OpenCode Desktop 2.4.2](https://img.shields.io/badge/OpenCode_Desktop-2.4.2-7c5ac2?logo=opencode&logoColor=white&labelColor=24292f)](https://opencode.ai/download)
[![Install on macOS](https://img.shields.io/badge/macOS-24292f?logo=apple&logoColor=white)](#install-on-macos)

A sidebar plugin that groups chats by project and shows nested forks.<br>
See which model each chat uses and which chats need your attention.

**English** · [Русский](README.ru.md) &nbsp; | &nbsp; [Install](#install-on-macos) · [Usage](#using-the-tree) · [Updates](#updates-and-removal) · [Development](#development)

<img src="https://raw.githubusercontent.com/zorox112/opencode-desktop-session-tree/main/docs/sidebar-light.png" alt="Light theme: a project with nested chat forks, model icons and live status indicators" width="306">
<img src="https://raw.githubusercontent.com/zorox112/opencode-desktop-session-tree/main/docs/sidebar-dark.png" alt="Dark theme: the same project and forks" width="306">

</div>

## Install on macOS

Tested with **OpenCode Desktop 2.4.2**. The `stable` branch contains the prebuilt plugin. You don't need Node.js or a GitHub account.

<details>
<summary>Already using a ZIP or a local build?</summary>

- **ZIP:** Move `~/.config/opencode/plugins/opencode-desktop-projects-sidebar` out of the `plugins` directory, then run the install command below.
- **Local build:** Replace the local path in the global `plugins` array with `github:zorox112/opencode-desktop-session-tree#stable` instead of running `plugin add` again.

Both installations use the same plugin ID, `opencode-desktop-projects-sidebar`, so your tree preferences carry over.

</details>

Run once in Terminal on each Mac:

```sh
/Applications/OpenCode.app/Contents/Resources/opencode-cli plugin add 'github:zorox112/opencode-desktop-session-tree#stable'
```

Choose **Settings → General → Interface layout → Side tabs**. The sidebar opens in **Tree** view. Use the **List / Tree** switch at the top to return to OpenCode's native list at any time.

## Using the tree

| Action | How |
| --- | --- |
| Add a project | Click **Add project** and pick a local folder. If you have hidden projects, click **Choose folder…** first. This won't start a chat. |
| Hide a project | Right-click the project or click **…** → **Remove from sidebar**. Your files, chats and open tabs stay intact. Click **Undo** or pick the project under **Add project → Hidden projects** to bring it back. |
| Start a chat | Hover over a project and click **+**. The new chat opens in that folder and is saved before your first message. **+** is always visible on the current project. |
| Create a fork | Right-click a chat or fork with at least one message, then choose **Create fork**. OpenCode copies the full conversation and opens the new branch. |
| Browse branches | Click a project name or the arrow beside a chat to collapse or expand it. Click the chat title to open it. The tree remembers collapsed branches and your last view. |
| Reorder projects | Drag a folder icon or project name. The line marks where the project will land. Hold near an edge to scroll. Press **Esc** or drop outside the tree to cancel. |
| Reorder chats | Drag a chat by its title or model icon within the project. Its forks move with it. Reorder forks under the same parent. Pinned branches stay above unpinned ones. |
| Create a section | Choose **… → Create section** on a project or **… → Create subsection** on a section. Enter a name. The section starts empty. |
| Move a section | Drag its title up or down. At the project level, sections can sit between chats. Inside a section, subsections come before chats. To nest, drag right over another section until it highlights. Drop on the project heading to return to the top level. Chats and subsections move with it. |
| Move a conversation | Drop a root chat on the center of a section heading to move the whole branch inside. At the project level, use the top or bottom edge of a sibling heading to place a chat beside it. Forks cannot be detached. Drop on the project heading to move the branch back. |
| Manage a section | Click its name to collapse it. Use **…** to rename or remove it. Removing a section moves its chats and subsections up one level. |
| Pin a branch | Choose **Pin in project** to move a chat and its parents to the top of the project. |
| Archive a chat | Hover over the chat and click the archive icon, or right-click and choose **Archive**. Only this chat leaves the tree. Its active forks stay visible. |
| Restore a chat | Click **Undo** in the notification, or go to **Settings → Archived chats** and click **Restore**. |

Right-click a chat to rename it, export it as JSON, mark it as read or unread, or permanently delete it after confirmation. Pins and manual unread marks apply only to the tree. OpenCode tracks which replies you've read.

Choose **Open in list** to select the same chat in OpenCode's native sidebar, where you can close tabs and manage tab groups.

**Settings → Archived chats** loads the OpenCode archive when you open the page. Chats are grouped by archive date. Search by title or project (`/` focuses search), filter by project, or click a title to read the chat without restoring it. **Restore** returns it to its project. You can undo the restoration from the notification. The tree only loads active chats.

### Models and live status

The icon on the **left** shows the model family for that chat or fork. A lightning bolt means **Fast** mode. Hover over the icon for the model name, provider and variant. A chat outline means no model has been selected yet.

| On the right | Meaning |
| --- | --- |
| Spinning ring | Working or creating a fork |
| Terminal `>_` | A shell is running. Hover for the count. Collapsed branches, sections and projects include shells in hidden chats. |
| Shield | Waiting for permission |
| Speech bubble | Waiting for your answer |
| Blue dot | New reply or manually marked unread |
| Red exclamation mark | Failed |

Hover over a chat or focus it with the keyboard to see the archive button and the outcome of a chat you've already read. Subagent requests appear on the main chat. Collapsed projects and branches show the highest-priority status inside them.

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| <kbd>↑</kbd> / <kbd>↓</kbd> | Move between visible rows without opening a chat |
| <kbd>←</kbd> / <kbd>→</kbd> | Collapse or expand a branch, or move to the parent or first child |
| <kbd>Enter</kbd> | Open the focused chat |
| <kbd>Shift</kbd> + <kbd>F10</kbd> | Open the menu for the focused project or chat |
| <kbd>⌥</kbd> + <kbd>↑</kbd> / <kbd>↓</kbd> | Move the focused project, section, chat or fork up or down (Option / Alt) |

<details>
<summary>How the tree groups and sorts chats</summary>

- Project headings stay visible as you scroll through their chats. Dragging leaves branches open and changes the order only when you drop. The tree saves your project order and adds new projects at the top.
- The tree remembers your order across restarts. New chats and forks appear first at their level, below pinned branches. Messages and activity never move them.
- Existing forks appear automatically when OpenCode provides `fork.sessionID`. If the parent is archived, missing or in another project, the fork stays visible at the project root. Restoring the parent puts its forks back underneath it.
- The tree hides archived projects and subagent sessions. It combines active project IDs for the same folder on the same server. Git repositories without a first commit can share OpenCode's `global` ID, so the tree tracks those folders separately by path.

</details>

## Updates and removal

Keep `#stable` for [automatic updates](https://opencode.ai/docs/plugins#manage). OpenCode checks the branch on startup and every 24 hours. Installing the plugin on another Mac doesn't transfer your chats or tree preferences.

To update immediately, use **Settings → Extensions → Plugins** or run:

```sh
/Applications/OpenCode.app/Contents/Resources/opencode-cli plugin update 'github:zorox112/opencode-desktop-session-tree#stable'
```

- **Pin a [release](https://github.com/zorox112/opencode-desktop-session-tree/releases):** In the global `plugins` array, replace `#stable` with an exact tag such as `#v0.1.1`.
- **Disable:** Turn off `opencode-desktop-projects-sidebar` under **Settings → Extensions → Plugins** on the built-in Desktop server.
- **Uninstall:** Replace `update` with `remove` in the command above.

<details>
<summary>Install from a ZIP without automatic updates</summary>

Use only one installation method at a time. Download `opencode-desktop-projects-sidebar.zip` from the [latest release](https://github.com/zorox112/opencode-desktop-session-tree/releases/latest) to Downloads, then run:

```sh
ditto -x -k ~/Downloads/opencode-desktop-projects-sidebar.zip ~/.config/opencode/plugins/
```

OpenCode [discovers the plugin automatically](https://opencode.ai/docs/plugins#discover). To update, extract a newer ZIP with the same command. To uninstall, remove `~/.config/opencode/plugins/opencode-desktop-projects-sidebar`.

</details>

## Development

### Run from source

Use Node.js 22.19+ and npm. Run `nvm use` to select the version in `.nvmrc`. The unit tests use Node's built-in test runner, so you can run `npm test` before installing dependencies.

```sh
npm ci
npm run build
```

Add the **absolute path to your checkout** to `plugins` in `~/.config/opencode/opencode.jsonc` or `opencode.json`. If you already have a `#stable` entry, replace it with the path. Keep your other plugins.

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["/absolute/path/opencode-desktop-session-tree"]
}
```

OpenCode reloads local builds automatically. Remove the path from `plugins` to uninstall the local build.

```sh
npm run dev        # Rebuild dist/gui-experimental.cjs on changes
npm run zip        # Build the plugin and package it as a ZIP
npm run typecheck
npm test
```

The experimental [GUI SDK](https://opencode.ai/docs/build/plugins/gui/) has no slot for the left sidebar. `src/sidebar.ts` locates the vertical tab list in Desktop's DOM. `src/sidebar.css` hides the native rows only in tree view. If the plugin can't find the list after a Desktop update, the native list stays visible.

### Releases

1. Push to `main` or merge a pull request. Pull requests run checks only.
2. [GitHub Actions](https://github.com/zorox112/opencode-desktop-session-tree/actions/workflows/release.yml) installs locked dependencies, checks types, runs tests, builds the ZIP and validates the packaged entry point. If a check fails, `stable` stays on the previous version.
3. The workflow publishes the tested package to `stable`, tags it `v<major>.<minor>.<run number>` and attaches the ZIP to a GitHub Release. The first two numbers come from `package.json`. Retrying the same run keeps its version.

To roll back, use `git revert` on the offending commit and push to `main`. The workflow ships the revert as a new version. There's no need to edit `stable` by hand.

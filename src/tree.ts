import type { Project, SessionInfo } from "@opencode/client"

export type Chat = Pick<SessionInfo, "id" | "title" | "location" | "projectID" | "parentID" | "time" | "fork" | "outcome" | "model">
export type ProjectInfo = Pick<Project, "id" | "canonical" | "name" | "time">

// The snapshot can outlive a title/model change or read receipt. Keep those
// fields off the tree's input type; read them from the live chat instead.
export type TreeChat = Pick<Chat, "id" | "location" | "projectID" | "parentID" | "fork"> & {
  time: Pick<Chat["time"], "updated" | "archived">
}

export function samePosition(a: Chat, b: Chat) {
  return a.id === b.id && a.parentID === b.parentID
    && a.projectID === b.projectID && a.location.directory === b.location.directory
    && a.fork?.sessionID === b.fork?.sessionID && a.time.updated === b.time.updated
    && a.time.archived === b.time.archived
}

interface Source {
  server: string
  projects: readonly ProjectInfo[]
  folders?: readonly string[]
  sessions: readonly TreeChat[]
}

interface TreeNode {
  key: string
  server: string
  directory: string
  parent?: string
  children: string[]
  count: number
}

export type ChatRow = TreeNode & { sessionID: string; title?: never }
export type ProjectRow = TreeNode & { title: string; sessionID?: never }
export type Row = ProjectRow | ChatRow

export function sessionKey(server: string, id: string) {
  return `${server}\n${id}`
}

function folderName(path: string) {
  return path.split(/[/\\]/).filter(Boolean).at(-1) || path
}

function directoryKey(directory: string) {
  const path = /^(?:[a-z]:[\\/]|\\\\)/i.test(directory) ? directory.replaceAll("\\", "/") : directory
  return path.replace(/\/+$/, "") || "/"
}

// Unlike the row key used for sorting, visibility follows the folder even
// when initializing Git changes its ID, or several folders share "global".
export function projectPathKey(server: string, directory: string) {
  return `${server}\n${directoryKey(directory)}`
}

export function partitionProjects(order: readonly string[], rows: ReadonlyMap<string, Row>, hiddenKeys: readonly string[]) {
  const keys = new Set(hiddenKeys)
  const visible: string[] = []
  const hidden: ProjectRow[] = []
  for (const id of order) {
    const row = rows.get(id)
    if (!row || row.sessionID !== undefined) continue
    if (keys.size && keys.has(projectPathKey(row.server, row.directory))) hidden.push(row)
    else visible.push(id)
  }
  return { visible, hidden }
}

// A folder can acquire a new project ID after Git is initialized. Resolve
// aliases within a server, preferring a real repository over "global".
export function indexProjects(server: string, metadata: readonly ProjectInfo[], rows = new Map<string, Row>()) {
  const byID = new Map<string, ProjectInfo>()
  const byDirectory = new Map<string, ProjectInfo>()
  const archivedPaths = new Set<string>()
  for (const project of metadata) {
    byID.set(project.id, project)
    if (!project.canonical) continue
    const path = directoryKey(project.canonical)
    if (project.time.archived !== undefined) {
      archivedPaths.add(path)
      continue
    }
    const current = byDirectory.get(path)
    if (!current || (project.id !== "global" && (current.id === "global" || project.time.active > current.time.active))) {
      byDirectory.set(path, project)
    }
  }
  const groups = new Map<string, ProjectRow>()

  function groupFor(id: string, directory: string, knownPath?: string) {
    const original = id === "global" ? undefined : byID.get(id)
    const path = knownPath ?? directoryKey(original?.canonical || directory)
    const project = byDirectory.get(path) ?? original
    const projectID = project?.id ?? id
    const key = `project\n${server}\n${projectID === "global" ? path : projectID}`
    const existing = rows.get(key)
    if (existing && existing.sessionID === undefined) return existing
    const root = project?.canonical || directory
    const group: ProjectRow = {
      key, server, directory: root, title: project?.name?.trim() || folderName(root),
      children: [], count: 0,
    }
    rows.set(key, group)
    return group
  }

  function projectFor(chat: TreeChat) {
    const id = chat.projectID
    const directory = chat.location.directory
    if (id === "global") {
      const path = directoryKey(directory)
      if (archivedPaths.has(path) && !byDirectory.has(path)) return
      return groupFor(id, directory, path)
    }
    const cached = groups.get(id)
    if (cached) return cached
    const project = byID.get(id)
    if (project?.time.archived !== undefined) return
    const group = groupFor(id, directory)
    // Without a canonical root the same ID can resolve to different paths.
    if (project?.canonical) groups.set(id, group)
    return group
  }

  return { byDirectory, archivedPaths, groupFor, projectFor }
}

interface Branch {
  row: ChatRow
  group: ProjectRow
  updated: number
  pin: number
  forkOf?: string
  visitedFrom?: string
}

// Attaching the most important leaf first lifts its entire path. An already
// attached parent ends the walk; revisiting this walk breaks a malformed cycle.
function attachBranches(chats: Map<string, Branch>) {
  const recent = [...chats.values()].sort((a, b) =>
    a.pin - b.pin || b.updated - a.updated || a.row.key.localeCompare(b.row.key))
  for (const start of recent) {
    let node = start
    while (!node.row.parent) {
      const { group, row, forkOf } = node
      node.visitedFrom = start.row.key
      const parent = forkOf ? chats.get(forkOf) : undefined
      if (!parent || parent.group !== group || parent.visitedFrom === start.row.key) {
        group.children.push(row.key)
        row.parent = group.key
        break
      }
      parent.row.children.push(row.key)
      row.parent = parent.row.key
      node = parent
    }
  }
}

export function buildTree(sources: readonly Source[], pinned: readonly string[] = []) {
  const rows = new Map<string, Row>()
  const pins = new Map(pinned.map((key, index) => [key, index]))
  const chats = new Map<string, Branch>()
  const projectActivity = new Map<string, number>()

  for (const { server, sessions, projects: metadata, folders = [] } of sources) {
    const { byDirectory, archivedPaths, groupFor, projectFor } = indexProjects(server, metadata, rows)

    for (const chat of sessions) {
      // parentID denotes an agent task. Only fork.sessionID is a conversation branch.
      if (chat.parentID || chat.time.archived !== undefined) continue
      const key = sessionKey(server, chat.id)
      if (chats.has(key)) continue
      const group = projectFor(chat)
      if (!group) continue
      const row: ChatRow = {
        key, server, directory: chat.location.directory, sessionID: chat.id, children: [], count: 0,
      }
      projectActivity.set(group.key, Math.max(projectActivity.get(group.key) ?? 0, chat.time.updated))
      group.count++
      rows.set(key, row)
      chats.set(key, {
        row, group, updated: chat.time.updated, pin: pins.get(key) ?? pins.size,
        forkOf: chat.fork && sessionKey(server, chat.fork.sessionID),
      })
    }

    // Adding a directory registers a project even before it has any sessions.
    for (const project of byDirectory.values()) {
      const group = groupFor(project.id, project.canonical)
      if (!projectActivity.has(group.key)) projectActivity.set(group.key, project.time.active)
    }
    // Repositories without a first commit all share one server record ("global").
    // Keep every explicitly picked folder visible even before its first chat.
    for (const directory of folders) {
      const path = directoryKey(directory)
      if (byDirectory.has(path) || archivedPaths.has(path)) continue
      const group = groupFor("global", directory, path)
      if (!projectActivity.has(group.key)) projectActivity.set(group.key, 0)
    }
  }

  attachBranches(chats)
  const projects = [...projectActivity].sort((a, b) => b[1] - a[1]).map(([key]) => key)
  return { projects, rows }
}

export function ancestors(rows: ReadonlyMap<string, Row>, key: string) {
  const keys = new Set<string>()
  let parent = rows.get(key)?.parent
  while (parent) {
    keys.add(parent)
    parent = rows.get(parent)?.parent
  }
  return keys
}

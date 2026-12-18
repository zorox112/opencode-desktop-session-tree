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
    && a.fork?.sessionID === b.fork?.sessionID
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

export type ChatRow = TreeNode & { sessionID: string; title?: never; forkOf?: string; section?: never }
export type ProjectRow = TreeNode & { title: string; sessionID?: never; section?: never }
export type SectionRow = TreeNode & { title: string; sessionID?: never; section: true; parent: string }
export type Row = ProjectRow | SectionRow | ChatRow
export type Sections = Readonly<Record<string, readonly {
  key: string
  title: string
  parent?: string
  chats: readonly string[]
}[]>>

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
    if (!row || row.sessionID !== undefined || row.section) continue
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
    if (existing && existing.sessionID === undefined && !existing.section) return existing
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
  visitedFrom?: string
}

// First encounter gives new branches their initial position. An already
// attached parent ends the walk; revisiting this walk breaks a malformed cycle.
function attachBranches(chats: Map<string, Branch>) {
  for (const start of chats.values()) {
    let node = start
    while (!node.row.parent) {
      const { group, row } = node
      node.visitedFrom = start.row.key
      const parent = row.forkOf ? chats.get(row.forkOf) : undefined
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

export type ChatOrder = Readonly<Record<string, readonly string[]>>

// A project can change its Git ID. A fork, on the other hand, belongs to a
// particular parent chat regardless of which folder the parent moves to.
export function orderKey(parent: Row) {
  return parent.sessionID === undefined ? `folder\n${projectPathKey(parent.server, parent.directory)}` : parent.key
}

function orderBranches(rows: Map<string, Row>, saved: ChatOrder, pinned: readonly string[]) {
  const lifted = new Set<string>()
  for (const id of pinned) {
    let row = rows.get(id)
    while (row?.parent && !row.section && !lifted.has(row.key)) {
      lifted.add(row.key)
      row = rows.get(row.parent)
    }
  }

  const additions = new Map<string, string[]>()
  for (const parent of rows.values()) {
    if (parent.section || !parent.children.length) continue
    const key = orderKey(parent)
    const previous = saved[key]
    if (!previous) additions.set(key, parent.children)
    else {
      const fresh = new Set(parent.children)
      const known = previous.filter((id) => fresh.delete(id))
      if (fresh.size) additions.set(key, [...fresh])
      parent.children = fresh.size ? [...fresh, ...known] : known
    }
    // Pinning is a temporary overlay, not an edit to the underlying order.
    if (lifted.size && parent.children.length > 1) {
      const first = parent.children.filter((id) => lifted.has(id))
      if (first.length) parent.children = first.concat(parent.children.filter((id) => !lifted.has(id)))
    }
  }
  return { lifted, additions }
}

// Keep section headings and root chats in a single folder order. Older orders
// have no headings, so their existing sections start above the known chats.
function attachSections(rows: Map<string, Row>, projects: string[], sections: Sections) {
  const grouped: ProjectRow[] = []
  for (const id of projects) {
    const project = rows.get(id) as ProjectRow
    const entries = sections[projectPathKey(project.server, project.directory)]
    if (!entries?.length) continue
    const owners = new Map<string, SectionRow>()
    const groups = new Map<string, SectionRow>()
    for (const entry of entries) {
      if (rows.has(entry.key)) continue
      const section: SectionRow = {
        key: entry.key, title: entry.title, section: true, parent: entry.parent ?? id, server: project.server,
        directory: project.directory, children: [], count: 0,
      }
      rows.set(entry.key, section)
      groups.set(entry.key, section)
      for (const root of entry.chats) owners.set(root, section)
    }
    for (const key of project.children) {
      const root = rows.get(key) as ChatRow
      // Active children of an archived root can temporarily appear at this level.
      const owner = owners.get(root.forkOf ?? key)
      if (owner) {
        root.parent = owner.key
        owner.count++
      }
    }
    // Resolve each path once. A missing or cyclic link must not hide a branch
    // or let ancestor walks leave this project.
    const resolved = new Set<SectionRow>()
    for (const group of groups.values()) {
      if (resolved.has(group)) continue
      const path = new Set<SectionRow>()
      let current = group
      while (!resolved.has(current)) {
        path.add(current)
        const parent = groups.get(current.parent)
        if (!parent || path.has(parent)) {
          current.parent = id
          break
        }
        current = parent
      }
      // Record parents first, then roll up conversation counts from the leaves.
      for (const section of [...path].reverse()) resolved.add(section)
    }
    for (const group of [...resolved].reverse()) {
      const parent = groups.get(group.parent)
      if (parent) parent.count += group.count
    }
    project.children = [...groups.keys(), ...project.children]
    grouped.push(project)
  }
  return grouped
}

// Only whole conversations may cross section boundaries, within one project.
export function sectionTransfer(rows: ReadonlyMap<string, Row>, source: string, destination: string) {
  const chat = rows.get(source)
  const target = rows.get(destination)
  if (!chat?.sessionID || chat.forkOf || !chat.parent || !target || target.sessionID !== undefined) return
  const parent = rows.get(chat.parent)
  if (!parent || parent.sessionID !== undefined || parent.key === destination) return
  if (parent.server !== target.server || parent.directory !== target.directory) return
  return { project: projectPathKey(target.server, target.directory), section: target.section ? target.key : undefined }
}

export function buildTree(
  sources: readonly Source[], pinned: readonly string[] = [], saved: ChatOrder = {}, sections: Sections = {},
) {
  const rows = new Map<string, Row>()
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
        forkOf: chat.fork && sessionKey(server, chat.fork.sessionID),
      }
      projectActivity.set(group.key, Math.max(projectActivity.get(group.key) ?? 0, chat.time.updated))
      group.count++
      rows.set(key, row)
      chats.set(key, { row, group })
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
  const grouped = attachSections(rows, projects, sections)
  const order = orderBranches(rows, saved, pinned)
  // Only the project level mixes headings with chats. Within sections keep
  // two independently ordered groups: subsections first, then conversations.
  for (const project of grouped) {
    const ordered = project.children
    project.children = []
    for (const key of ordered) {
      const row = rows.get(key)!
      if (row.parent === project.key) project.children.push(key)
      else if (row.section) rows.get(row.parent)!.children.push(key)
    }
    for (const key of ordered) {
      const row = rows.get(key)!
      if (!row.section && row.parent !== project.key) rows.get(row.parent!)!.children.push(key)
    }
  }
  return { projects, rows, ...order }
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

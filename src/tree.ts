import type { Project, SessionInfo } from "@opencode/client"

export type Chat = Pick<SessionInfo, "id" | "title" | "location" | "projectID" | "parentID" | "time" | "fork" | "outcome" | "model">
type ProjectInfo = Pick<Project, "id" | "canonical" | "name" | "time">

interface Source {
  server: string
  projects: readonly ProjectInfo[]
  folders?: readonly string[]
  sessions: readonly Chat[]
}

export interface Row {
  key: string
  server: string
  directory: string
  title?: string
  sessionID?: string
  model?: Chat["model"]
  time?: Chat["time"]
  outcome?: Chat["outcome"]
  parent?: string
  children: string[]
  count: number
}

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

export function buildTree(sources: readonly Source[], pinned: readonly string[] = []) {
  const rows = new Map<string, Row>()
  const archives = new Map<string, Row[]>()
  const pins = new Map(pinned.map((key, index) => [key, index]))
  const chats = new Map<string, { row: Row; group: Row; updated: number; forkOf?: string }>()
  const projectActivity = new Map<string, number>()

  for (const { server, sessions, projects: metadata, folders = [] } of sources) {
    const byID = new Map(metadata.map((project) => [project.id, project]))
    // A folder may acquire another project ID after Git is initialized.
    // Match by path within a server, never by the display name.
    const byDirectory = new Map<string, ProjectInfo>()
    const archivedPaths = new Set<string>()
    for (const project of metadata) {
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

    function groupFor(id: string, directory: string) {
      const original = id === "global" ? undefined : byID.get(id)
      const path = directoryKey(original?.canonical || directory)
      const project = byDirectory.get(path) ?? original
      const projectID = project?.id ?? id
      const key = `project\n${server}\n${projectID === "global" ? path : projectID}`
      const existing = rows.get(key)
      if (existing) return existing
      const root = project?.canonical || directory
      const group: Row = {
        key, server, directory: root, title: project?.name?.trim() || folderName(root),
        children: [], count: 0,
      }
      rows.set(key, group)
      return group
    }

    for (const chat of sessions) {
      // parentID denotes an agent task. Only fork.sessionID is a conversation branch.
      if (chat.parentID) continue
      const directory = chat.location.directory
      if (chat.projectID === "global") {
        const path = directoryKey(directory)
        if (archivedPaths.has(path) && !byDirectory.has(path)) continue
      } else if (byID.get(chat.projectID)?.time.archived !== undefined) continue
      const key = sessionKey(server, chat.id)
      if (chats.has(key)) continue
      const group = groupFor(chat.projectID, directory)
      const row: Row = {
        key, server, directory, title: chat.title?.trim(), sessionID: chat.id,
        time: chat.time, outcome: chat.outcome, model: chat.model, children: [], count: 0,
      }
      if (chat.time.archived !== undefined) {
        const archive = archives.get(group.key) ?? []
        archive.push(row)
        archives.set(group.key, archive)
        if (!projectActivity.has(group.key)) projectActivity.set(group.key, 0)
        continue
      }
      projectActivity.set(group.key, Math.max(projectActivity.get(group.key) ?? 0, chat.time.updated))
      group.count++
      rows.set(key, row)
      chats.set(key, {
        row, group, updated: chat.time.updated,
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
      const group = groupFor("global", directory)
      if (!projectActivity.has(group.key)) projectActivity.set(group.key, 0)
    }
  }

  for (const archive of archives.values()) {
    archive.sort((a, b) => (b.time?.archived ?? 0) - (a.time?.archived ?? 0))
  }
  // A pin or a recent fork lifts its whole path without detaching it.
  const recent = [...chats.values()].sort((a, b) =>
    (pins.get(a.row.key) ?? pins.size) - (pins.get(b.row.key) ?? pins.size)
    || b.updated - a.updated || a.row.key.localeCompare(b.row.key))
  for (const chat of recent) {
    let node = chat
    const path = new Set<string>()
    while (!node.row.parent) {
      const { group, row, forkOf } = node
      path.add(row.key)
      const parent = forkOf ? chats.get(forkOf) : undefined
      if (!parent || parent.group !== group || path.has(parent.row.key)) {
        group.children.push(row.key)
        row.parent = group.key
        break
      }
      parent.row.children.push(row.key)
      row.parent = parent.row.key
      node = parent
    }
  }
  const projects = [...projectActivity].sort((a, b) => b[1] - a[1]).map(([key]) => key)
  return { projects, rows, archives }
}

export function ancestors(rows: Map<string, Row>, key: string) {
  const keys = new Set<string>()
  let parent = rows.get(key)?.parent
  while (parent) {
    keys.add(parent)
    parent = rows.get(parent)?.parent
  }
  return keys
}

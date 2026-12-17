import { indexProjects, sessionKey, type Chat, type ProjectInfo, type ProjectRow } from "./tree.ts"

type Source = {
  server: string
  projects: readonly ProjectInfo[]
  sessions: readonly Chat[]
}

export interface ArchivedChat {
  key: string
  chat: Chat
  title: string
  project: ProjectRow
  archived: number
  search: string
}

export function buildArchive(sources: readonly Source[], untitled: string) {
  const projects = new Map<string, ProjectRow>()
  const chats = new Map<string, ArchivedChat>()
  for (const source of sources) {
    const { projectFor } = indexProjects(source.server, source.projects)
    for (const chat of source.sessions) {
      const archived = chat.time.archived
      if (archived === undefined || chat.parentID) continue
      const key = sessionKey(source.server, chat.id)
      if (chats.has(key)) continue
      const project = projectFor(chat)
      if (!project) continue
      projects.set(project.key, project)
      const title = chat.title?.trim() || untitled
      chats.set(key, { key, chat, title, project, archived, search: `${title}\n${project.title}`.toLowerCase() })
    }
  }
  return {
    projects: [...projects.values()].sort((a, b) => a.title.localeCompare(b.title)),
    chats: [...chats.values()].sort((a, b) => b.archived - a.archived || a.key.localeCompare(b.key)),
  }
}

export function filterArchive(chats: ArchivedChat[], query: string, project: string) {
  const needle = query.trim().toLowerCase()
  if (!needle && !project) return chats
  return chats.filter((row) => (!project || row.project.key === project) && row.search.includes(needle))
}

export const periods = ["today", "yesterday", "earlier"] as const

export function groupArchive(chats: readonly ArchivedChat[], now: Date) {
  // Local calendar boundaries also handle 23- and 25-hour days.
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)
  const groups: Record<typeof periods[number], ArchivedChat[]> = { today: [], yesterday: [], earlier: [] }
  for (const row of chats) {
    groups[row.archived >= +today ? "today" : row.archived >= +yesterday ? "yesterday" : "earlier"].push(row)
  }
  return groups
}

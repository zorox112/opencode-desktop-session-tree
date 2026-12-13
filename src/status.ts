import type { Chat, ChatRow, Row } from "./tree"

// Keep only actionable states visible. An already viewed outcome is still
// available on hover, but should not draw attention to a collapsed branch.
const priority = { unread: 1, done: 1, working: 2, forking: 2, failed: 3, question: 4, approval: 5 }
type Status = keyof typeof priority
type LiveStatus = "approval" | "question" | "working"
export type Badge = { row: ChatRow; status: Status }

export function serverUnread({ time }: Pick<Chat, "time">) {
  return time.idle !== undefined && (time.viewed === undefined || time.idle > time.viewed)
}

// The SDK's family lists subagents and may include the chat itself.
export function familyStatus(id: string, family: readonly string[], read: (id: string) => LiveStatus | undefined) {
  let best = read(id)
  for (const member of family) {
    if (best === "approval") break
    if (member === id) continue
    const status = read(member)
    if (status && (!best || priority[status] > priority[best])) best = status
  }
  return best
}

export function resultStatus(chat: Pick<Chat, "time" | "outcome">, active: boolean, manual: boolean): Status | undefined {
  if (chat.time.archived !== undefined) return
  if (manual) return "unread"
  if (active || !serverUnread(chat)) return
  if (chat.outcome === "failed") return "failed"
  return chat.outcome === "succeeded" ? "done" : "unread"
}

export function branchBadge(
  row: Row, rows: ReadonlyMap<string, Row>, collapsed: boolean, read: (chat: ChatRow) => Status | undefined,
): Badge | undefined {
  if (!collapsed || !row.children.length) {
    if (!row.sessionID) return
    const status = read(row)
    return status ? { row, status } : undefined
  }
  // Breadth first preserves the nearest chat on ties, including the first
  // approval. Nothing beyond it can affect the badge.
  let best: Badge | undefined
  const queue = [row]
  for (const item of queue) {
    if (item.sessionID) {
      const status = read(item)
      if (status === "approval") return { row: item, status }
      if (status && (!best || priority[status] > priority[best.status])) best = { row: item, status }
    }
    for (const id of item.children) queue.push(rows.get(id)!)
  }
  return best
}

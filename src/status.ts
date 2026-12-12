import type { ServerRef } from "@opencode/plugin/gui"
import type { Row } from "./tree"

// Keep only actionable states visible. An already viewed outcome is still
// available on hover, but should not draw attention to a collapsed branch.
const priority = { unread: 1, done: 1, working: 2, forking: 2, failed: 3, question: 4, approval: 5 }
type Status = keyof typeof priority
export type Badge = { row: Row; status: Status }

export function serverUnread(row: Row) {
  const time = row.time
  return time?.idle !== undefined && (time.viewed === undefined || time.idle > time.viewed)
}

// Desktop counts requests and pending work in subagents too. The SDK's
// family() follows parentID, so independent conversation forks stay separate.
export function liveStatus(session: ServerRef["data"]["session"], id: string): Status | undefined {
  let status: Status | undefined
  for (const member of new Set([id, ...session.family(id)])) {
    if (session.permission.list(member)?.length) return "approval"
    if (session.form.list(member)?.some(({ metadata }) =>
      metadata?.kind === "question" || metadata?.kind === "websearch.provider" || metadata?.kind === "mcp-elicitation"
    )) status = "question"
    if (!status && (session.status(member) === "running" ||
      session.pending.list(member).some((item) => item.type !== "synthetic"))) status = "working"
  }
  return status
}

export function resultStatus(row: Row, active: boolean, manual: boolean): Status | undefined {
  if (row.time?.archived !== undefined) return
  if (manual) return "unread"
  if (active || !serverUnread(row)) return
  if (row.outcome === "failed") return "failed"
  return row.outcome === "succeeded" ? "done" : "unread"
}

export function branchBadge(
  row: Row, rows: ReadonlyMap<string, Row>, collapsed: boolean, read: (chat: Row) => Status | undefined,
): Badge | undefined {
  let best: Badge | undefined
  const queue = [row]
  for (const item of queue) {
    const status = item.sessionID && read(item)
    if (status && (!best || priority[status] > priority[best.status])) best = { row: item, status }
    if (collapsed) for (const id of item.children) queue.push(rows.get(id)!)
  }
  return best
}

import assert from "node:assert/strict"
import test from "node:test"
import { branchBadge, resultStatus, serverUnread } from "../src/status"
import { buildTree, sessionKey, type Chat } from "../src/tree"

function chat(id: string, parent?: string): Chat {
  return {
    id, projectID: "project", location: { directory: "/project" },
    time: { created: 1, updated: 5, idle: 5, viewed: 3 },
    outcome: "succeeded",
    fork: parent ? { sessionID: parent, boundary: { type: "through", messageID: "last" } } : undefined,
  }
}

test("unseen results distinguish an error from a completed answer and clear when viewed", () => {
  const { rows } = buildTree([{ server: "s", projects: [], sessions: [
    chat("done"), { ...chat("error"), outcome: "failed" },
  ] }])
  const done = rows.get(sessionKey("s", "done"))!
  const failed = rows.get(sessionKey("s", "error"))!
  assert.equal(resultStatus(done, false, false), "done")
  assert.equal(resultStatus(failed, false, false), "failed")
  assert.equal(resultStatus(done, true, false), undefined)
  failed.time!.viewed = failed.time!.idle
  assert.equal(serverUnread(failed), false)
  assert.equal(resultStatus(failed, false, false), undefined)
  assert.equal(resultStatus(failed, false, true), "unread")
  failed.time!.archived = 7
  assert.equal(resultStatus(failed, false, true), undefined)
})

test("only collapsed branches summarize hidden work and prioritize requests over spinners", () => {
  const { rows, projects } = buildTree([{ server: "s", projects: [], sessions: [
    chat("root"), chat("fork", "root"), chat("nested", "fork"), { ...chat("error"), outcome: "failed" },
  ] }])
  const project = rows.get(projects[0])!
  const root = rows.get(sessionKey("s", "root"))!
  const states = { root: "working", fork: "question", nested: "approval", error: "failed" } as const
  const read = (row: typeof root) => states[row.sessionID as keyof typeof states]
  assert.equal(branchBadge(root, rows, false, read)?.status, "working")
  assert.equal(branchBadge(root, rows, true, read)?.row.sessionID, "nested")
  assert.equal(branchBadge(project, rows, true, read)?.status, "approval")
  assert.equal(branchBadge(project, rows, false, read), undefined)
})

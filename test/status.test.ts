import assert from "node:assert/strict"
import test from "node:test"
import { branchBadge, familyStatus, resultStatus, serverUnread, type Badge } from "../src/status.ts"
import { buildTree } from "../src/tree.ts"
import { chat, key, source } from "./fixtures.ts"

test("unseen results distinguish an error from a completed answer and clear when viewed", () => {
  const time = { created: 1, updated: 5, idle: 5, viewed: 3 }
  const failed = { time, outcome: "failed" } as const
  assert.equal(resultStatus({ time, outcome: "succeeded" }, false, false), "done")
  assert.equal(resultStatus(failed, false, false), "failed")
  assert.equal(resultStatus({ time, outcome: "interrupted" }, false, false), "unread")
  assert.equal(resultStatus(failed, true, false), undefined)
  time.viewed = time.idle
  assert.equal(serverUnread(failed), false)
  assert.equal(resultStatus(failed, false, false), undefined)
  assert.equal(resultStatus(failed, false, true), "unread")
  assert.equal(resultStatus({ time: { ...time, archived: 7 } }, false, true), undefined)
})

test("a subagent's request takes precedence over the chat's own work", () => {
  const read = (id: string) => id === "root" ? "working" : id === "a" ? "question" : "approval"
  assert.equal(familyStatus("root", [], read), "working")
  assert.equal(familyStatus("root", ["root", "a"], read), "question")
  assert.equal(familyStatus("root", ["a", "b"], read), "approval")
})

test("only collapsed branches summarize hidden work and prioritize requests over spinners", () => {
  const { rows, projects } = buildTree([source([
    chat("root", 1), chat("fork", 2, "root"), chat("nested", 3, "fork"), chat("error", 4),
  ])])
  const project = rows.get(projects[0])!
  const root = rows.get(key("root"))!
  const states = new Map<string, Badge["status"]>([
    ["root", "working"], ["fork", "question"], ["nested", "approval"], ["error", "failed"],
  ])
  const read = (row: Badge["row"]) => states.get(row.sessionID)
  assert.equal(branchBadge(root, rows, false, read)?.status, "working")
  assert.equal(branchBadge(root, rows, true, read)?.row.sessionID, "nested")
  assert.equal(branchBadge(project, rows, true, read)?.status, "approval")
  assert.equal(branchBadge(project, rows, false, read), undefined)
  states.set("fork", "approval")
  assert.equal(branchBadge(project, rows, true, read)?.row.key, key("fork"))
})

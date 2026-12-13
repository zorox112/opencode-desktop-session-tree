import assert from "node:assert/strict"
import test from "node:test"
import { moveProject, projectOrder, projectSlot } from "../src/project-order.ts"

test("manual order survives activity changes, remounts and adding a project", () => {
  const first = projectOrder(["a", "b", "c"], [], [])
  assert.deepEqual(projectOrder(["c", "a", "b"], [], first), first)
  const saved = moveProject(first, "a", { key: "b", side: "after" })!
  assert.deepEqual(saved, ["b", "a", "c"])
  const mounted = projectOrder(["c", "a", "b"], saved, [])
  assert.deepEqual(mounted, saved)
  const added = projectOrder(["c", "d", "b", "a"], saved, mounted)
  assert.deepEqual(added, ["d", "b", "a", "c"])
  assert.deepEqual(moveProject(added, "c", { key: "d", side: "before" }), ["c", "d", "b", "a"])
})

test("moving a project while a server is offline retains that server's order when it returns", () => {
  const saved = ["local/a", "remote/a", "remote/b", "local/b"]
  const partial = projectOrder(["local/a", "local/b"], saved, [])
  const next = moveProject(partial, "local/b", { key: "local/a", side: "before" })!
  assert.deepEqual(projectOrder([...saved].reverse(), next, partial), ["local/b", "local/a", "remote/a", "remote/b"])
  assert.equal(moveProject(next, "local/a", { key: "local/b", side: "after" }), undefined)
  assert.equal(moveProject(next, "local/a", { key: "missing", side: "before" }), undefined)
})

test("expanded projects and all of their chats form a single drop target", () => {
  const centers = [16, 52, 284, 420]
  assert.equal(projectSlot(centers, 52, 0), 1)
  assert.equal(projectSlot(centers, 250, 0), 1)
  assert.equal(projectSlot(centers, 250, 1), 1) // still inside the source
  assert.equal(projectSlot(centers, 284, 0), 2)
  assert.equal(projectSlot(centers, 284, 3), 2)
  assert.equal(projectSlot(centers, 52, 3), 1)
  assert.equal(projectSlot(centers, 0, 3), 0)
  assert.equal(projectSlot(centers, 600, 0), 3)
})

test("a sticky header and small pointer reversals keep the insertion gap stable", () => {
  const centers = [-120, 16, 180, 216]
  let slot = 3
  const sequence = [30, 16, 20, 19, 25].map((y) => {
    slot = projectSlot(centers, y, 3, slot)
    return slot
  })
  assert.deepEqual(sequence, [2, 1, 1, 1, 2])
})

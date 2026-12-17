import assert from "node:assert/strict"
import test from "node:test"
import { ancestors, buildTree, orderKey, projectPathKey, sectionTransfer, type Sections } from "../src/tree.ts"
import { chat, key, source } from "./fixtures.ts"

const folder = projectPathKey("local", "/dev/app")
const sections: Sections = {
  [folder]: [
    { key: "empty", title: "Empty", chats: [] },
    { key: "work", title: "Work", chats: [key("root")] },
  ],
}

test("empty sections persist without chats and only apply to the same folder and server", () => {
  const { rows, projects } = buildTree([source([]), source([], "remote")], [], {}, sections)
  assert.deepEqual(rows.get(projects[0])?.children, ["empty", "work"])
  assert.deepEqual(rows.get(projects[1])?.children, [])
  assert.deepEqual(rows.get("empty")?.children, [])
  assert.equal(rows.get(projects[0])?.count, 0)
})

test("only a root can transfer within its own project, and the entire fork chain follows it", () => {
  const data = source([chat("nested", 4, "fork"), chat("fork", 3, "root"), chat("root", 2), chat("free", 1)])
  const { rows, projects } = buildTree([data, source([], "remote")], [], {}, sections)
  const project = projects[0]
  assert.deepEqual(rows.get(project)?.children, ["empty", "work", key("free")])
  assert.deepEqual(rows.get("work")?.children, [key("root")])
  assert.deepEqual([...ancestors(rows, key("nested"))], [key("fork"), key("root"), "work", project])
  assert.deepEqual(sectionTransfer(rows, key("free"), "work"), { project: folder, section: "work" })
  assert.deepEqual(sectionTransfer(rows, key("root"), "empty"), { project: folder, section: "empty" })
  assert.deepEqual(sectionTransfer(rows, key("root"), project), { project: folder, section: undefined })
  for (const invalid of [key("fork"), key("nested"), "work", project]) {
    assert.equal(sectionTransfer(rows, invalid, "empty"), undefined)
  }
  for (const invalid of [projects[1], key("free"), "work", "gone"]) {
    assert.equal(sectionTransfer(rows, key("root"), invalid), undefined)
  }
})

test("section membership survives archiving and restoring a parent without making its fork movable", () => {
  const root = chat("root", 8)
  const data = source([chat("free", 12), root, chat("fork", 7, "root")])
  const saved = Object.fromEntries(buildTree([data]).additions)
  root.time.archived = 10
  const archived = buildTree([data], [], saved, sections)
  assert.deepEqual(archived.rows.get("work")?.children, [key("fork")])
  assert.equal(sectionTransfer(archived.rows, key("fork"), "empty"), undefined)
  delete root.time.archived
  const restored = buildTree([data], [], saved, sections)
  assert.deepEqual(restored.rows.get("work")?.children, [key("root")])
  assert.deepEqual(restored.rows.get(key("root"))?.children, [key("fork")])
  assert.equal(restored.additions.size, 0)
  const project = restored.projects[0]
  assert.equal(orderKey(restored.rows.get("work")!), orderKey(restored.rows.get(project)!))
  assert.deepEqual(buildTree([data], [], saved).rows.get(project)?.children, [key("free"), key("root")])
})

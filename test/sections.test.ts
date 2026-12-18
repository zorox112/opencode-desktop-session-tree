import assert from "node:assert/strict"
import test from "node:test"
import { ancestors, buildTree, orderKey, projectPathKey, sectionTransfer, type Sections } from "../src/tree.ts"
import { chat, key, source } from "./fixtures.ts"
import { removeSection, sectionDestination } from "../src/section-order.ts"
import { moveRow } from "../src/row-order.ts"

const folder = projectPathKey("local", "/dev/app")
const sections: Sections = {
  [folder]: [
    { key: "empty", title: "Empty", chats: [] },
    { key: "work", title: "Work", chats: [key("root")] },
  ],
}

test("sections and chats share one manual order across reloads, pinning and new activity", () => {
  const data = source([chat("a", 5), chat("b", 4), chat("root", 3), chat("fork", 2, "root")])
  const initial = buildTree([data])
  const project = initial.projects[0]
  const folderKey = orderKey(initial.rows.get(project)!)
  const saved = Object.fromEntries(initial.additions)
  const migrated = buildTree([data], [], saved, sections)
  assert.deepEqual(migrated.additions.get(folderKey), ["empty", "work"])
  saved[folderKey] = [...migrated.additions.get(folderKey)!, ...saved[folderKey]]
  const load = (pins: string[] = []) => buildTree([data], pins, saved, sections)
  saved[folderKey] = moveRow(saved[folderKey], "work", { key: "empty", side: "before" })!
  assert.deepEqual(load().rows.get(project)?.children, ["work", "empty", key("a"), key("b")])
  saved[folderKey] = moveRow(saved[folderKey], "work", { key: key("a"), side: "after" })!
  saved[folderKey] = moveRow(saved[folderKey], key("a"), { key: "empty", side: "before" })!
  const mixed = [key("a"), "empty", "work", key("b")]
  data.sessions.reverse()
  const restored = load()
  assert.equal(restored.additions.size, 0)
  assert.deepEqual(restored.rows.get(project)?.children, mixed)
  assert.deepEqual(restored.rows.get("work")?.children, [key("root")])
  assert.deepEqual(restored.rows.get(key("root"))?.children, [key("fork")])
  assert.deepEqual(load([key("b")]).rows.get(project)?.children, [key("b"), ...mixed.slice(0, -1)])
  assert.deepEqual(load().rows.get(project)?.children, mixed)
  data.sessions.push(chat("new", 10))
  assert.deepEqual(load().rows.get(project)?.children, [key("new"), ...mixed])
})

test("nested sections move whole branches and stay above chats inside their parent", () => {
  const data = source([chat("root", 3), chat("fork", 4, "root"), chat("free", 1)])
  const nested = [
    { ...sections[folder][0], parent: "later" },
    { ...sections[folder][1], parent: "empty" },
    { key: "later", title: "Later", chats: [] },
  ]
  const initial = buildTree([data], [], {}, { [folder]: nested })
  const saved = Object.fromEntries(initial.additions)
  const project = initial.projects[0]
  const load = (entries: Sections[string]) => buildTree([data], [key("fork")], saved, { [folder]: entries })
  const { rows, additions } = load(JSON.parse(JSON.stringify(nested)))
  assert.equal(additions.size, 0)
  assert.deepEqual([...ancestors(rows, key("fork"))], [key("root"), "work", "empty", "later", project])
  assert.equal(rows.get("later")?.count, 1)
  assert.deepEqual(sectionTransfer(rows, key("free"), "work"), { project: folder, section: "work" })
  assert.deepEqual(sectionTransfer(rows, key("root"), project), { project: folder, section: undefined })
  assert.equal(sectionTransfer(rows, key("fork"), "later"), undefined)
  assert.equal(sectionDestination(nested, "later", "work"), undefined)
  assert.equal(sectionDestination(nested, "later", "work", "after"), undefined)
  assert.equal(sectionDestination(nested, "later", "later"), undefined)
  assert.equal(sectionDestination(nested, "work", "missing"), undefined)
  const alongside = sectionDestination(nested, "work", "empty", "after")!
  assert.equal(alongside.parent, "later")
  const group = { ...nested[2], chats: [key("free")] }
  const moved = [nested[0], { ...nested[1], ...alongside }, group]
  const folderKey = orderKey(rows.get(project)!)
  saved[folderKey] = moveRow(saved[folderKey], key("free"), { key: "work", side: "before" })!
  assert.deepEqual(load(moved).rows.get("later")?.children, ["empty", "work", key("free")])
  saved[folderKey] = moveRow(saved[folderKey], "work", { key: "empty", side: "before" })!
  assert.deepEqual(load(moved).rows.get("later")?.children, ["work", "empty", key("free")])
  const restored = load([nested[0], { ...nested[1], ...sectionDestination(moved, "work")! }, nested[2]])
  assert.deepEqual(restored.rows.get(project)?.children, ["work", key("free"), "later"])
  assert.equal(restored.rows.get("later")?.count, 0)
})

test("removing a nested section lifts its chats and subsections one level in place", () => {
  const data = source([chat("root", 1), chat("fork", 2, "root"), chat("free", 3)])
  const entries = [
    { key: "child", parent: "work", title: "Child", chats: [key("free")] },
    { key: "first", parent: "outer", title: "First", chats: [] },
    { key: "work", parent: "outer", title: "Work", chats: [key("root")] },
    { key: "last", parent: "outer", title: "Last", chats: [] },
    { key: "outer", title: "Outer", chats: [] },
  ]
  const remaining = removeSection(entries, "work")!
  const { rows } = buildTree([data], [], {}, { [folder]: remaining })
  assert.deepEqual(rows.get("outer")?.children, ["first", "child", "last", key("root")])
  assert.equal(rows.get("outer")?.count, 2)
  assert.equal(rows.get(key("fork"))?.parent, key("root"))
  const flat = buildTree([data], [], {}, { [folder]: removeSection(remaining, "outer")! })
  assert.deepEqual(flat.rows.get(flat.projects[0])?.children, ["first", "child", "last", key("root")])
  assert.deepEqual(flat.rows.get("child")?.children, [key("free")])
})

test("missing or cyclic section parents cannot hide a chat or create a loop", () => {
  const entries = [
    { key: "a", parent: "b", title: "A", chats: [key("root")] },
    { key: "b", parent: "a", title: "B", chats: [] },
    { key: "c", parent: "gone", title: "C", chats: [] },
  ]
  const { rows, projects } = buildTree([source([chat("root", 1)])], [], {}, { [folder]: entries })
  assert.equal(rows.get("c")?.parent, projects[0])
  assert.deepEqual(rows.get(projects[0])?.children, ["b", "c"])
  assert.deepEqual([...ancestors(rows, key("root"))], ["a", "b", projects[0]])
})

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
  const saved = Object.fromEntries(buildTree([data], [], {}, sections).additions)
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

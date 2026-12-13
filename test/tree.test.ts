import assert from "node:assert/strict"
import test from "node:test"
import { ancestors, buildTree, partitionProjects, projectPathKey, samePosition, sessionKey, type Chat } from "../src/tree.ts"
import { chat, key, source } from "./fixtures.ts"

test("chat details can refresh in place, but moves, forks, archives and activity change placement", () => {
  const before = chat("one", 4, "root")
  assert(samePosition(before, {
    ...before, title: "Renamed", model: { id: "m", providerID: "p" }, outcome: "succeeded",
    time: { ...before.time, viewed: 4, idle: 4 },
  }))
  assert(!samePosition(before, { ...before, projectID: "other" }))
  assert(!samePosition(before, { ...before, location: { directory: "/new" } }))
  assert(!samePosition(before, chat("one", 4, "other")))
  assert(!samePosition(before, chat("one", 5, "root")))
  assert(!samePosition(before, { ...before, time: { ...before.time, archived: 5 } }))
})

test("empty Git folders sharing the global ID appear before the first chat and stay separate", () => {
  const metadata = { ...source([]).projects[0], id: "global", canonical: "/dev/city", name: "" }
  const input = { server: "local", projects: [metadata], sessions: [] as Chat[], folders: ["/dev/city", "/dev/game"] }
  const before = buildTree([input])
  assert.deepEqual(before.projects.map((id) => before.rows.get(id)?.title), ["city", "game"])
  input.sessions.push({ ...chat("game-chat", 12, undefined, "global"), location: { directory: "/dev/game" } })
  const after = buildTree([input])
  assert.equal(after.projects.length, 2)
  assert.deepEqual(after.rows.get(before.projects[0])?.children, [])
  assert.deepEqual(after.rows.get(before.projects[1])?.children, [key("game-chat")])
  assert.equal(after.rows.get(before.projects[1])?.directory, "/dev/game")
})

test("a newly added project is visible before sending and keeps its identity after the first message", () => {
  const project = source([chat("docs", 2, undefined, "docs")])
  project.projects[0].time.active = 3
  const empty = buildTree([project])
  const first = empty.projects[0]
  assert.equal(empty.rows.get(first)?.directory, "/dev/app")
  assert.equal(empty.rows.get(first)?.count, 0)
  const message = chat("new", 4)
  message.location.directory = "/dev/app/subfolder"
  project.sessions.push(message)
  const populated = buildTree([project])
  assert.deepEqual(populated.projects, empty.projects)
  assert.deepEqual(populated.rows.get(first)?.children, [key("new")])
  assert.equal(populated.rows.get(first)?.directory, "/dev/app")
})

test("an unarchived chat cannot resurrect its archived project", () => {
  const active = source([chat("old", 9, undefined, "old"), chat("current", 2)])
  const archived = {
    id: "old", canonical: "/dev/old", name: "Desktop",
    time: { active: 9, created: 1, updated: 9, archived: 10 },
  }
  const tree = buildTree([{ ...active, projects: [...active.projects, archived] }])
  assert.equal(tree.projects.length, 1)
  assert.equal(tree.rows.has(key("old")), false)
  assert.deepEqual(tree.rows.get(tree.projects[0])?.children, [key("current")])
  assert.equal(buildTree([{ ...active, sessions: [], projects: [archived] }]).projects.length, 0)
})

test("one folder with two active IDs keeps both chats, but equal names at other paths stay separate", () => {
  const data = source([chat("root", 1), chat("fork", 4, "root", "git"), chat("separate", 2, undefined, "other")])
  const original = data.projects[0]
  data.projects.push(
    { ...original, id: "git", canonical: "/dev/app/", name: "Current", time: { ...original.time, active: 3 } },
    { ...original, id: "other", canonical: "/archive/app", name: "Current" },
  )
  const { rows, projects } = buildTree([data])
  assert.equal(projects.length, 2)
  assert.equal(rows.get(projects[0])?.title, "Current")
  assert.equal(rows.get(projects[0])?.count, 2)
  assert.deepEqual(rows.get(key("root"))?.children, [key("fork")])
  assert.deepEqual(rows.get(projects[1])?.children, [key("separate")])
})

test("visibility follows a folder across Git IDs, but not to another server or another global folder", () => {
  const local = { ...source([]), folders: ["/dev/app", "/dev/game", "/dev/city"] }
  const hidden = [projectPathKey("local", "/dev/app/"), projectPathKey("local", "/dev/game")]
  const remote = source([chat("remote", 4)], "remote")
  const empty = buildTree([{ ...local, projects: [] }, remote])
  assert.deepEqual(partitionProjects(empty.projects, empty.rows, hidden).hidden.map((p) => p.title), ["app", "game"])

  const root = chat("root", 5)
  root.location.directory = "/dev/app/sub"
  const tree = buildTree([{ ...local, sessions: [root] }, remote])
  const order = [...tree.projects].reverse()
  const groups = partitionProjects(order, tree.rows, hidden)
  assert.deepEqual(groups.visible.map((id) => tree.rows.get(id)?.title), ["city", "Desktop"])
  assert.equal(tree.rows.get(groups.visible[1])?.server, "remote")
  assert.deepEqual(groups.hidden.map((p) => p.directory), ["/dev/game", "/dev/app"])
  assert.deepEqual(partitionProjects(order, tree.rows, []).visible, order)
  assert.deepEqual(groups.hidden[1].children, [key("root")])
})

test("a recent nested fork lifts its whole thread and project above newer roots", () => {
  const { rows, projects } = buildTree([source([
    chat("nested", 10, "branch"),
    chat("other project", 9, undefined, "docs"),
    chat("another root", 8),
    chat("sibling", 7, "root"),
    chat("branch", 2, "root"),
    chat("root", 1),
  ])])
  assert.deepEqual(projects.map((id) => rows.get(id)?.title), ["Desktop", "docs"])
  assert.deepEqual(rows.get(projects[0])?.children, [key("root"), key("another root")])
  assert.deepEqual(rows.get(key("root"))?.children, [key("branch"), key("sibling")])
  assert.deepEqual([...ancestors(rows, key("nested"))], [key("branch"), key("root"), projects[0]])
})

test("archiving the parent keeps its forks reachable; agent sessions and duplicates stay out", () => {
  const root = chat("root", 1)
  root.time.archived = 5
  const fork = chat("fork", 3, "root")
  const data = source([root, { ...chat("agent", 9), parentID: "fork" }, fork, fork])
  const { rows, projects } = buildTree([data])
  assert.equal(rows.size, 2)
  assert.deepEqual(rows.get(projects[0])?.children, [key("fork")])
  assert.equal(rows.get(projects[0])?.count, 1)
  assert(!rows.has(key("root")))
  delete root.time.archived
  const restored = buildTree([data])
  assert.deepEqual(restored.rows.get(projects[0])?.children, [key("root")])
  assert.deepEqual(restored.rows.get(key("root"))?.children, [key("fork")])
})

test("archived chats cannot add folders or change project activity; registered empty projects remain", () => {
  const first = chat("first", 20)
  const second = chat("second", 10, undefined, "missing")
  const hidden = chat("hidden", 30, undefined, "global")
  first.time.archived = 21
  second.time.archived = 22
  hidden.time.archived = 31
  const data = source([first, second, hidden, chat("current", 2, undefined, "other")])
  const archived = {
    ...data.projects[0], id: "global", canonical: hidden.location.directory,
    time: { ...data.projects[0].time, archived: 32 },
  }
  const result = buildTree([{ ...data, projects: [...data.projects, archived], folders: [hidden.location.directory] }])
  assert.deepEqual(result.projects.map((id) => result.rows.get(id)?.title), ["other", "Desktop"])
  assert.equal(result.rows.get(result.projects[1])?.count, 0)
  assert.equal(result.rows.size, 3)
})

test("pinning a nested fork raises its ancestors only within its own project", () => {
  const data = source([
    chat("root", 1), chat("other", 8), chat("sibling", 7, "root"),
    chat("branch", 2, "root"), chat("nested", 3, "branch"), chat("recent", 9, undefined, "docs"),
  ])
  const { projects, rows } = buildTree([data], [key("nested")])
  assert.equal(rows.get(projects[0])?.title, "docs")
  assert.deepEqual(rows.get(projects[1])?.children, [key("root"), key("other")])
  assert.deepEqual(rows.get(key("root"))?.children, [key("branch"), key("sibling")])
  assert.deepEqual(rows.get(key("branch"))?.children, [key("nested")])
  assert.deepEqual(buildTree([data]).rows.get(projects[1])?.children, [key("other"), key("root")])
})

test("servers, projects and non-repository directories isolate unrelated conversations", () => {
  const { rows, projects } = buildTree([
    source([
      chat("a", 9), chat("b", 7, "a", "moved"),
      { ...chat("home", 4, undefined, "global"), location: { directory: "/one" } },
      { ...chat("work", 2, undefined, "global"), location: { directory: "C:\\two" } },
    ]),
    source([chat("a", 8), chat("b", 6, "a")], "remote"),
  ])
  assert.equal(projects.length, 5)
  assert.deepEqual(rows.get(key("a"))?.children, [])
  assert.deepEqual(rows.get(sessionKey("remote", "a"))?.children, [sessionKey("remote", "b")])
  assert.deepEqual(projects.slice(-2).map((id) => rows.get(id)?.title), ["one", "two"])
})

test("inconsistent fork references never produce cycles or hide chats", () => {
  const { rows, projects } = buildTree([source([chat("a", 3, "b"), chat("b", 2, "a"), chat("c", 1, "c")])])
  const visited = new Set<string>()
  function walk(id: string) {
    assert(!visited.has(id))
    visited.add(id)
    rows.get(id)!.children.forEach(walk)
  }
  projects.forEach(walk)
  assert.equal(visited.size, 4)
})

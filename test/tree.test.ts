import assert from "node:assert/strict"
import test from "node:test"
import { ancestors, buildTree, sessionKey, type Chat } from "../src/tree"

function chat(id: string, updated: number, forkOf?: string, projectID = "app"): Chat {
  return {
    id, projectID, location: { directory: `/dev/${projectID}` }, time: { created: 1, updated },
    fork: forkOf ? { sessionID: forkOf, boundary: { type: "through", messageID: "last" } } : undefined,
  }
}

function source(sessions: Chat[], server = "local") {
  const project = { id: "app", canonical: "/dev/app", name: "Desktop", time: { active: 1, created: 1, updated: 1 } }
  return { server, sessions, projects: [project] }
}

const key = (id: string) => sessionKey("local", id)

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
  const { rows, projects, archives } = buildTree([data])
  assert.equal(rows.size, 2)
  assert.deepEqual(rows.get(projects[0])?.children, [key("fork")])
  assert.equal(rows.get(projects[0])?.count, 1)
  assert.deepEqual(archives.get(projects[0])?.map((row) => row.key), [key("root")])
  delete root.time.archived
  const restored = buildTree([data])
  assert.equal(restored.archives.size, 0)
  assert.deepEqual(restored.rows.get(projects[0])?.children, [key("root")])
  assert.deepEqual(restored.rows.get(key("root"))?.children, [key("fork")])
})

test("archive-only projects keep a separate, newest-first archive, excluding archived folders", () => {
  const first = chat("first", 20)
  const second = chat("second", 10)
  const hidden = chat("hidden", 30, undefined, "global")
  first.time.archived = 21
  second.time.archived = 22
  hidden.time.archived = 31
  const data = source([first, second, hidden])
  const archived = {
    ...data.projects[0], id: "global", canonical: hidden.location.directory,
    time: { ...data.projects[0].time, archived: 32 },
  }
  const result = buildTree([{ ...data, projects: [...data.projects, archived], folders: [hidden.location.directory] }])
  assert.equal(result.projects.length, 1)
  assert.equal(result.rows.get(result.projects[0])?.count, 0)
  assert.deepEqual(result.archives.get(result.projects[0])?.map((row) => row.key), [key("second"), key("first")])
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

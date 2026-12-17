import assert from "node:assert/strict"
import test from "node:test"
import { buildArchive, filterArchive, groupArchive } from "../src/archive.ts"
import { chat, source } from "./fixtures.ts"

function archived(id: string, date: number, project = "app") {
  const item = chat(id, 1, undefined, project)
  item.time.archived = date
  return item
}

test("archive excludes active chats, agents and archived projects but keeps forks and distinct servers", () => {
  const fork = archived("fork", 7)
  fork.fork = chat("fork", 1, "root").fork
  const local = source([chat("root", 1), fork, fork, { ...archived("agent", 9), parentID: "root" },
    archived("obsolete", 8, "old"), { ...archived("global", 8, "global"), location: { directory: "/dev/old" } }])
  const old = { id: "old", name: "Old", canonical: "/dev/old", time: { active: 1, created: 1, updated: 1, archived: 2 } }
  const archive = buildArchive([
    { ...local, projects: [...local.projects, old] },
    source([archived("fork", 10)], "remote"),
  ], "New chat")
  assert.deepEqual(archive.chats.map((item) => item.key), ["remote\nfork", "local\nfork"])
  assert.equal(archive.projects.length, 2)
  const project = archive.chats[1].project.key
  assert.equal(filterArchive(archive.chats, " new CHAT ", project)[0].chat.fork?.sessionID, "root")
  assert.equal(filterArchive(archive.chats, "desktop", project).length, 1)
})

test("archive search covers all pages and uses the same canonical folders as the tree", () => {
  const sessions = Array.from({ length: 55 }, (_, i) => archived(String(i), 100 + i))
  const named = { ...archived("first", 2, "repo"), title: "Возврат платежа" }
  const data = source([...sessions, named, archived("other", 1, "global")])
  data.projects.push({ ...data.projects[0], id: "repo", name: "Касса", canonical: "/dev/app/",
    time: { created: 1, updated: 2, active: 2 } })
  const archive = buildArchive([data], "Новый чат")
  assert.equal(archive.projects.length, 2)
  const project = archive.chats[0].project.key
  assert.equal(filterArchive(archive.chats, "КАССА", project).length, 56)
  assert.deepEqual(filterArchive(archive.chats, "возврат", project).map((row) => row.chat.id), ["first"])
})

test("date sections follow local midnights and archive time rather than last activity", () => {
  const now = new Date(2026, 0, 1, 9)
  const today = +new Date(2026, 0, 1)
  const yesterday = +new Date(2025, 11, 31)
  const old = archived("old", yesterday - 1)
  old.time.updated = +now
  const { chats } = buildArchive([source([old, archived("last", today - 1), archived("midnight", today),
    archived("early", yesterday)])], "New chat")
  const groups = groupArchive(chats, now)
  assert.deepEqual(groups.today.map((item) => item.chat.id), ["midnight"])
  assert.deepEqual(groups.yesterday.map((item) => item.chat.id), ["last", "early"])
  assert.deepEqual(groups.earlier.map((item) => item.chat.id), ["old"])
})

import { sessionKey, type Chat } from "../src/tree.ts"

export const key = (id: string) => sessionKey("local", id)

export function chat(id: string, updated: number, forkOf?: string, projectID = "app"): Chat {
  return {
    id, projectID, location: { directory: `/dev/${projectID}` }, time: { created: 1, updated },
    fork: forkOf ? { sessionID: forkOf, boundary: { type: "through", messageID: "last" } } : undefined,
  }
}

export function source(sessions: Chat[], server = "local") {
  const project = { id: "app", canonical: "/dev/app", name: "Desktop", time: { active: 1, created: 1, updated: 1 } }
  return { server, sessions, projects: [project] }
}

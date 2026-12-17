import type { OpenCodeClient, ShellInfo } from "@opencode/client"
import type { ServerRef } from "@opencode/plugin/gui"
import { onCleanup } from "solid-js"

// Shells are scoped to a server and a location, not to the currently open tab.
// Keep only ownership, never the command line or its output.
export function watchShells(
  data: ServerRef["data"], client: OpenCodeClient, signal: AbortSignal, publish: (sessions: string[]) => void,
) {
  const running = new Map<string, { session: string; directory?: string }>()
  const emit = () => publish(Array.from(running.values(), (owner) => owner.session))
  // Don't let a late list response undo a newer exit or location shutdown.
  let initial: { changed: Set<string>; closed: Set<string> } | undefined = { changed: new Set(), closed: new Set() }

  function add(shell: Pick<ShellInfo, "id" | "status" | "metadata">, directory?: string) {
    const session = shell.metadata.sessionID
    if (shell.status !== "running" || typeof session !== "string" || !session) return
    running.set(shell.id, { session, directory })
  }

  onCleanup(data.on("shell.created", ({ data, location }) => {
    initial?.changed.add(data.info.id)
    add(data.info, location?.directory)
    emit()
  }))
  for (const type of ["shell.exited", "shell.deleted"] as const) {
    onCleanup(data.on(type, ({ data }) => {
      initial?.changed.add(data.id)
      if (running.delete(data.id)) emit()
    }))
  }
  onCleanup(data.on("location.shutdown", ({ location }) => {
    if (!location) return
    initial?.closed.add(location.directory)
    for (const [id, owner] of running) if (owner.directory === location.directory) running.delete(id)
    emit()
  }))

  async function load() {
    // Only query resident locations. Listing shells in every historical project
    // would initialize idle workspaces just by opening the sidebar.
    const locations = await client.debug.location.list({ signal })
    await Promise.allSettled(locations.map(async (location) => {
      if (signal.aborted || initial?.closed.has(location.directory)) return
      const list = await client.shell.list({ location }, { signal })
      if (signal.aborted || initial?.closed.has(location.directory)) return
      for (const shell of list.data) {
        if (!initial?.changed.has(shell.id)) add(shell, location.directory)
      }
      if (list.data.length) emit()
    }))
  }
  // Live events still work on servers without location discovery.
  void load().catch(() => {}).finally(() => { initial = undefined })
  onCleanup(() => publish([]))
}

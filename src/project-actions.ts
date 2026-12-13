import { createSignal } from "solid-js"
import type { SidebarContext } from "./gui"
import { projectPathKey, type ProjectRow } from "./tree"

export function createProjectActions(ctx: SidebarContext, hidden: () => readonly ProjectRow[]) {
  const { folders, hiddenProjects } = ctx.stores
  const [picking, setPicking] = createSignal(false)
  const local = () => ctx.servers.get("sidecar")
  const canPick = () => !!ctx.desktop && !!local()?.connected

  function reveal(key: string) {
    if (hiddenProjects.value.includes(key)) hiddenProjects.set(hiddenProjects.value.filter((id) => id !== key))
    return key
  }

  function hide(project: ProjectRow) {
    const key = projectPathKey(project.server, project.directory)
    if (hiddenProjects.value.includes(key)) return
    hiddenProjects.update((keys) => { keys.push(key) })
    ctx.toast.show({
      title: ctx.t("projectHidden"), description: project.title,
      actions: [{ label: ctx.t("undo"), run: () => reveal(key) }],
    })
  }

  async function add() {
    if (picking()) return
    setPicking(true)
    try {
      // The desktop folder picker only works locally. Offer hidden projects
      // from all servers by their current names, including remote folders.
      const projects = hidden()
      if (projects.length) {
        const choice = await ctx.dialogs.select({
          title: ctx.t("addProject"),
          options: [
            ...(canPick() ? [{ title: ctx.t("pickFolder"), value: "pick" }] : []),
            ...projects.map(({ server, directory, title }) => ({
              title, value: projectPathKey(server, directory), group: ctx.t("hiddenProjects"),
              description: server === "sidecar" ? directory : `${ctx.servers.get(server)?.name ?? server} · ${directory}`,
            })),
          ],
        })
        if (!choice || ctx.signal.aborted) return
        if (choice !== "pick") return reveal(choice)
      }

      const server = local()
      if (!ctx.desktop || !server?.connected) return
      const [directory] = await ctx.desktop.pick({ directory: true, title: ctx.t("addProject") })
      if (!directory || ctx.signal.aborted) return
      // Resolving a directory registers it without opening an unrelated draft.
      const { project } = await server.client.location.get({ location: { directory } }, { signal: ctx.signal })
      if (ctx.signal.aborted) return
      const root = project.id === "global" ? project.directory : project.canonical
      if (project.id === "global" && !folders.value.includes(root)) {
        folders.update((paths) => { paths.push(root) })
      }
      server.data.project.invalidate()
      await server.data.project.sync()
      if (!ctx.signal.aborted) return reveal(projectPathKey(server.id, root))
    } catch (error) {
      if (!ctx.signal.aborted) ctx.toast.show({
        variant: "error", title: ctx.t("projectFailed"),
        description: error instanceof Error ? error.message : String(error),
      })
    } finally {
      setPicking(false)
    }
  }

  return { add, hide, canAdd: () => !picking() && (canPick() || hidden().length > 0) }
}

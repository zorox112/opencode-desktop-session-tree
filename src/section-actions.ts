import { batch } from "solid-js"
import type { SidebarContext } from "./gui"
import { projectPathKey, sectionTransfer, type ProjectRow, type Row, type SectionRow } from "./tree"

export function createSectionActions(ctx: SidebarContext, rows: () => ReadonlyMap<string, Row>) {
  const { sections, view } = ctx.stores

  function expand(key: string) {
    if (view.value.collapsed.includes(key)) view.update((draft) => {
      draft.collapsed = draft.collapsed.filter((id) => id !== key)
    })
  }

  async function edit(row: ProjectRow | SectionRow) {
    const title = (await ctx.dialogs.prompt({
      title: ctx.t(row.section ? "renameSection" : "newSection"),
      placeholder: ctx.t("sectionName"),
      value: row.section ? row.title : "",
      submit: ctx.t(row.section ? "save" : "newSection"),
    }))?.trim()
    if (!title || ctx.signal.aborted || !rows().has(row.key)) return
    const project = projectPathKey(row.server, row.directory)
    if (row.section) {
      sections.update((draft) => {
        const section = draft[project]?.find((item) => item.key === row.key)
        if (section) section.title = title
      })
      return
    }
    const key = `section-${crypto.randomUUID()}`
    batch(() => {
      sections.update((draft) => {
        draft[project] ??= []
        draft[project].unshift({ key, title, chats: [] })
      })
      expand(row.key)
    })
    requestAnimationFrame(() => {
      document.querySelector(`[data-section="${key}"]`)?.scrollIntoView({ block: "nearest" })
    })
  }

  function remove(row: SectionRow) {
    const project = projectPathKey(row.server, row.directory)
    sections.update((draft) => {
      const remaining = draft[project]?.filter((item) => item.key !== row.key)
      if (remaining?.length) draft[project] = remaining
      else delete draft[project]
    })
    expand(row.key)
  }

  function transfer(source: string, destination: string) {
    const change = sectionTransfer(rows(), source, destination)
    if (!change) return
    batch(() => {
      sections.update((draft) => {
        const groups = draft[change.project]
        if (!groups || (change.section && !groups.some((item) => item.key === change.section))) return
        for (const item of groups) {
          if (item.chats.includes(source)) item.chats = item.chats.filter((id) => id !== source)
          if (item.key === change.section) item.chats.push(source)
        }
      })
      expand(destination)
    })
  }

  return { edit, remove, transfer }
}

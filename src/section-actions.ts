import { batch } from "solid-js"
import type { SidebarContext } from "./gui"
import { moveRow, type Placement } from "./row-order"
import { removeSection, sectionDestination } from "./section-order"
import { orderKey, projectPathKey, sectionTransfer, type ProjectRow, type Row, type SectionRow } from "./tree"

export function createSectionActions(ctx: SidebarContext, rows: () => ReadonlyMap<string, Row>) {
  const { sections, chatOrder, view } = ctx.stores

  function expand(key: string) {
    if (view.value.collapsed.includes(key)) view.update((draft) => {
      draft.collapsed = draft.collapsed.filter((id) => id !== key)
    })
  }

  async function edit(row: ProjectRow | SectionRow, rename: boolean) {
    const action = rename ? "renameSection" : row.section ? "newSubsection" : "newSection"
    const title = (await ctx.dialogs.prompt({
      title: ctx.t(action),
      placeholder: ctx.t("sectionName"),
      value: rename ? row.title : "",
      submit: ctx.t(rename ? "save" : action),
    }))?.trim()
    if (!title || ctx.signal.aborted || !rows().has(row.key)) return
    const project = projectPathKey(row.server, row.directory)
    if (rename) {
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
        draft[project].unshift({ key, title, chats: [], ...(row.section && { parent: row.key }) })
      })
      expand(row.key)
    })
    requestAnimationFrame(() => {
      document.querySelector(`[data-section="${key}"]`)?.scrollIntoView({ block: "nearest" })
    })
  }

  function remove(row: SectionRow) {
    const project = projectPathKey(row.server, row.directory)
    const key = orderKey(row)
    const promoted = row.children.filter(id => rows().get(id)?.section)
    const children = new Set(promoted)
    batch(() => {
      sections.update((draft) => {
        const remaining = removeSection(draft[project] ?? [], row.key)
        if (!remaining) return
        if (remaining.length) draft[project] = remaining
        else delete draft[project]
      })
      chatOrder.update((draft) => {
        const order = draft[key]
        if (!order?.includes(row.key)) return
        draft[key] = order.flatMap(id => id === row.key ? promoted : children.has(id) ? [] : [id])
      })
      expand(row.key)
    })
  }

  function transfer(source: string, destination: string, side?: Placement["side"]) {
    const item = rows().get(source)
    if (item?.section) {
      const target = rows().get(destination)
      if (!target || target.sessionID !== undefined || target.server !== item.server || target.directory !== item.directory) return
      const project = projectPathKey(item.server, item.directory)
      const key = orderKey(item)
      const next = sectionDestination(sections.value[project] ?? [], source, target.section ? target.key : undefined, side)
      if (!next) return
      batch(() => {
        sections.update((draft) => {
          const entry = draft[project].find(entry => entry.key === source)!
          if (next.parent) entry.parent = next.parent
          else delete entry.parent
        })
        chatOrder.update((draft) => {
          const order = draft[key] ?? []
          if (!side) draft[key] = [source, ...order.filter(id => id !== source)]
          else draft[key] = moveRow(order, source, { key: destination, side }) ?? order
        })
        if (!side) expand(destination)
      })
      return
    }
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

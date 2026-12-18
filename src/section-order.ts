import type { Placement } from "./row-order"

type Entry = { key: string; parent?: string; chats: readonly string[] }

function withParent<T extends Entry>(entry: T, parent?: string) {
  const result = { ...entry }
  if (parent) result.parent = parent
  else delete result.parent
  return result
}

// Only the moved section changes parent. The shared folder order determines
// its position relative to chats and other sections.
export function sectionDestination(
  entries: readonly Entry[], source: string, target?: string, side?: Placement["side"],
) {
  const byKey = new Map(entries.map(entry => [entry.key, entry]))
  const item = byKey.get(source)
  const anchor = target ? byKey.get(target) : undefined
  if (!item || source === target || (!anchor && (target !== undefined || side))) return
  const parent = side && anchor ? anchor.parent : target
  if (!side && item.parent === parent) return
  const seen = new Set([source])
  for (let key = parent; key; key = byKey.get(key)?.parent) {
    if (seen.has(key)) return
    seen.add(key)
  }
  return { parent }
}

// Replace the removed heading with its direct children. Keep deeper links
// intact and return its own conversations to the surrounding section.
export function removeSection<T extends Entry>(entries: readonly T[], key: string) {
  const item = entries.find(entry => entry.key === key)
  if (!item) return
  const children = entries.filter(entry => entry.parent === key).map(entry => withParent(entry, item.parent))
  const next: T[] = []
  for (const entry of entries) {
    if (entry.key === key) {
      for (const child of children) next.push(child)
    }
    else if (entry.key === item.parent) next.push({ ...entry, chats: [...entry.chats, ...item.chats] })
    else if (entry.parent !== key) next.push(entry)
  }
  return next
}

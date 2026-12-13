export function sameOrder(a: readonly string[], b: readonly string[]) {
  return a === b || (a.length === b.length && a.every((key, i) => key === b[i]))
}

// New projects go first. Keep saved keys for temporarily unavailable servers
// in the order, but only render keys that exist in the current tree.
export function projectOrder(available: readonly string[], saved: readonly string[], previous: readonly string[]) {
  const manual = new Set(saved)
  const known = new Set(previous)
  const visible = new Set(available)
  return [
    ...available.filter((key) => !known.has(key) && !manual.has(key)),
    ...previous.filter((key) => visible.has(key) && !manual.has(key)),
    ...manual,
  ]
}

export type Placement = { key: string; side: "before" | "after" }

// Only crossing a project heading changes the destination. All of its chats
// and forks share the gap below it, regardless of the expanded subtree height.
export function projectSlot(centers: readonly number[], y: number, from: number, previous = from) {
  let slot = 0
  for (let i = 0; i < centers.length; i++) {
    if (i === from) continue
    // At the center of another heading, move past it in the drag direction.
    // Give the current gap a few pixels of tolerance for small hand movements.
    const threshold = centers[i] + (i < from ? 4 : -4) + (slot < previous ? -2 : 2)
    if (y < threshold) break
    slot++
  }
  return slot
}

export function moveProject(order: readonly string[], source: string, target: Placement) {
  if (source === target.key || !order.includes(source)) return
  const next = order.filter((key) => key !== source)
  const anchor = next.indexOf(target.key)
  if (anchor < 0) return
  const index = target.side === "before" ? anchor : anchor + 1
  if (order[index] === source) return
  next.splice(index, 0, source)
  return next
}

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

// Only crossing a sibling's heading changes the destination. Its descendants
// share the gap below it, regardless of the expanded subtree height.
export function rowSlot(count: number, center: (i: number) => number, y: number, from: number, previous = from) {
  // Binary search the siblings excluding the source. This keeps layout reads
  // per frame logarithmic even in projects with thousands of chats.
  let low = 0
  let high = count - 1
  while (low < high) {
    const slot = (low + high) >>> 1
    const i = slot < from ? slot : slot + 1
    // At the center of another heading, move past it in the drag direction.
    // Give the current gap a few pixels of tolerance for small hand movements.
    const threshold = center(i) + (i < from ? 4 : -4) + (slot < previous ? -2 : 2)
    if (y < threshold) high = slot
    else low = slot + 1
  }
  return low
}

export function moveRow(order: readonly string[], source: string, target: Placement) {
  if (source === target.key || !order.includes(source)) return
  const next = order.filter((key) => key !== source)
  const anchor = next.indexOf(target.key)
  if (anchor < 0) return
  const index = target.side === "before" ? anchor : anchor + 1
  if (order[index] === source) return
  next.splice(index, 0, source)
  return next
}

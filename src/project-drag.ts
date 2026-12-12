import { createEffect, createSignal, onCleanup } from "solid-js"
import { projectSlot, type Placement } from "./project-order"

type Marker = { top: number; edge?: "top" | "bottom" }

export function createProjectDrag(
  pane: () => HTMLElement,
  projects: () => readonly string[],
  move: (source: string, target: Placement) => void,
) {
  const [drag, setDrag] = createSignal<{ keys: readonly string[]; source: string }>()
  const [marker, setMarker] = createSignal<Marker>()
  let cancel: (() => void) | undefined
  let suppressClick = false
  onCleanup(() => cancel?.())

  // Don't commit a drop against a different list after a server reconnect.
  function unchanged(keys: readonly string[]) {
    const visible = projects()
    return keys.length === visible.length && keys.every((key, i) => key === visible[i])
  }
  createEffect(() => {
    const active = drag()
    if (active && !unchanged(active.keys)) cancel?.()
  })

  function start(event: PointerEvent, source: string) {
    if (event.button !== 0 || !event.isPrimary || event.ctrlKey) return
    cancel?.()
    suppressClick = false
    const keys = projects()
    const from = keys.indexOf(source)
    if (keys.length < 2 || from < 0 || (event.target as Element).closest(".ocft-chevron")) return
    const handle = event.currentTarget as HTMLButtonElement
    const list = pane()
    const groups = [...list.querySelectorAll<HTMLElement>(".ocft-roots > .ocft-project")]
    const headings = groups.map((group) => group.firstElementChild!)
    const { pointerId, clientY } = event
    const listeners = new AbortController()
    const options = { signal: listeners.signal, capture: true }
    let pointer = event
    let frame = 0
    let lastFrame = 0
    let edgeSince = 0
    let edgeDirection = 0
    const initialScroll = list.scrollTop
    let to = from

    function schedule() {
      if (drag() && !frame) frame = requestAnimationFrame(paint)
    }

    // Wait for a deliberate hold at the edge, so aiming at a partially
    // visible heading doesn't immediately scroll it out from under the pointer.
    function scrollAtEdge(bounds: DOMRect, y: number, time: number) {
      const edge = Math.min(30, bounds.height / 4)
      const depth = Math.max(0, y - bounds.bottom + edge) - Math.max(0, bounds.top + edge - y)
      const distance = y - clientY + list.scrollTop - initialScroll
      const direction = depth * distance > 0 ? Math.sign(depth) : 0
      if (direction !== edgeDirection) {
        edgeDirection = direction
        edgeSince = time
      }
      const elapsed = Math.min(32, time - lastFrame)
      lastFrame = time
      if (!direction) return
      if (time - edgeSince < 160) return schedule()
      const before = list.scrollTop
      list.scrollTop += direction * (depth / edge) ** 2 * elapsed * 0.36
      if (before !== list.scrollTop) schedule()
    }

    function paint(time?: number) {
      frame = 0
      const bounds = list.getBoundingClientRect()
      const { clientX: x, clientY: y } = pointer
      const inside = x >= bounds.left && x <= bounds.right && y >= bounds.top && y <= bounds.bottom
      if (!inside) {
        edgeDirection = 0
        to = from
        setMarker(undefined)
        return
      }
      if (time !== undefined) scrollAtEdge(bounds, y, time)

      // Sticky headings are the hit targets; the full project bounds give
      // the actual gap. Neither the source nor the other groups move here.
      const centers = headings.map((heading) => {
        const rect = heading.getBoundingClientRect()
        return (rect.top + rect.bottom) / 2
      })
      to = projectSlot(centers, y, from, to)
      if (to === from) {
        setMarker(undefined)
        return
      }
      const gap = to < from ? to : to + 1
      const above = groups[gap - 1]?.getBoundingClientRect().bottom
      const below = groups[gap]?.getBoundingClientRect().top
      const line = above === undefined ? below : below === undefined ? above : (above + below) / 2
      // A project can be taller than the viewport. Keep the indicator
      // visible at the edge without extending the scrollable area.
      const offset = Math.max(4, Math.min(line - bounds.top, bounds.height - 4))
      const top = Math.round(list.scrollTop + offset)
      const edge = line < bounds.top ? "top" : line > bounds.bottom ? "bottom" : undefined
      if (marker()?.top !== top || marker()?.edge !== edge) setMarker({ top, edge })
    }

    function finish(commit = false) {
      listeners.abort()
      cancelAnimationFrame(frame)
      if (handle.hasPointerCapture(pointerId)) handle.releasePointerCapture(pointerId)
      cancel = undefined
      setMarker(undefined)
      try {
        if (!commit || to === from || !unchanged(keys)) return
        // Keep scroll anchoring off through the DOM move. Otherwise Chromium
        // compensates for removing the source above the viewport on release.
        const scroll = list.scrollTop
        move(source, { key: keys[to], side: to < from ? "before" : "after" })
        list.scrollTop = scroll
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
          handle.animate([{ background: "var(--ocft-selected)" }, { background: "transparent" }], 450)
        }
      } finally {
        setDrag(undefined)
      }
    }

    cancel = () => finish()
    handle.setPointerCapture(pointerId)
    window.addEventListener("pointermove", (next) => {
      if (next.pointerId !== pointerId) return
      if (!suppressClick) {
        if (Math.abs(next.clientY - clientY) < 6) return
        suppressClick = true
        if (!unchanged(keys)) return finish()
        setDrag({ keys, source })
      }
      pointer = next
      schedule()
    }, options)
    window.addEventListener("pointerup", (next) => {
      if (next.pointerId !== pointerId) return
      cancelAnimationFrame(frame)
      pointer = next
      if (drag()) paint()
      finish(true)
    }, options)
    window.addEventListener("keydown", (key) => {
      if (key.key !== "Escape") return
      key.preventDefault()
      key.stopPropagation()
      suppressClick = true
      finish()
    }, options)
    window.addEventListener("blur", cancel, { signal: listeners.signal })
    for (const type of ["pointercancel", "lostpointercapture"] as const) {
      window.addEventListener(type, (next) => {
        if (next.pointerId === pointerId) finish()
      }, options)
    }
    list.addEventListener("scroll", schedule, options)
  }

  function keydown(event: KeyboardEvent, key: string) {
    if (!event.altKey || event.metaKey || event.ctrlKey || cancel) return
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return
    event.preventDefault()
    event.stopPropagation()
    const up = event.key === "ArrowUp"
    const neighbor = projects()[projects().indexOf(key) + (up ? -1 : 1)]
    if (!neighbor) return
    const handle = event.currentTarget as HTMLButtonElement
    move(key, { key: neighbor, side: up ? "before" : "after" })
    handle.focus({ preventScroll: true })
    handle.scrollIntoView({ block: "nearest" })
  }

  return {
    dragging: () => drag()?.source,
    marker, start, keydown,
    // Chromium dispatches a click on the captured button even after a drop.
    clicked: (event: MouseEvent) => !suppressClick || event.detail === 0,
  }
}

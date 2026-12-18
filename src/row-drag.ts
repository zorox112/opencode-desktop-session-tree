import { createEffect, createSelector, createSignal, onCleanup } from "solid-js"
import { rowSlot, sameOrder, type Placement } from "./row-order"

type Marker = { top: number; start: number; edge?: "top" | "bottom" }

export function createRowDrag(
  pane: () => HTMLElement,
  siblings: (source: string) => readonly string[],
  move: (source: string, target: Placement) => void,
  transfer: (source: string, destination: string) => void,
) {
  const [drag, setDrag] = createSignal<{ keys: readonly string[]; source: string }>()
  const [marker, setMarker] = createSignal<Marker>()
  const [destination, setDestination] = createSignal<string>()
  let cancel: (() => void) | undefined
  let suppressClick = false
  onCleanup(() => cancel?.())

  // Don't commit a drop against a different list after a server reconnect.
  createEffect(() => {
    const active = drag()
    if (active && !sameOrder(active.keys, siblings(active.source))) cancel?.()
  })

  function start(event: PointerEvent, source: string) {
    if (event.button !== 0 || !event.isPrimary || event.ctrlKey) return
    cancel?.()
    suppressClick = false
    if ((event.target as Element).closest(".ocft-chevron")) return
    const handle = event.currentTarget as HTMLButtonElement
    const item = handle.closest("li")!
    const container = item.parentElement!
    const chat = item.classList.contains("ocft-node")
    const section = item.hasAttribute("data-section")
    if (!chat && !section && container.childElementCount < 2) return
    const project = section || item.hasAttribute("data-root") ? item.closest(".ocft-project") : null
    const origin = project && container.closest<HTMLElement>("[data-container]")
    const list = pane()
    const { pointerId, clientY } = event
    const listeners = new AbortController()
    const options = { signal: listeners.signal, capture: true }
    let pointer = event
    let frame = 0
    let lastFrame = 0
    let edgeSince = 0
    let edgeDirection = 0
    const initialScroll = list.scrollTop
    let from = -1
    let to = -1
    let placement: Placement | undefined
    let keys: readonly string[] = []
    let groups: Element[] = []
    let start = 8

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

    function drawLine(bounds: DOMRect, line: number, start: number) {
      // Keep the indicator inside the viewport even for a tall expanded subtree.
      const topLimit = chat || section ? list.querySelector(".ocft-project-heading")!.clientHeight + 2 : 4
      const offset = Math.max(topLimit, Math.min(line - bounds.top, bounds.height - 4))
      const top = Math.round(list.scrollTop + offset)
      const edge = line < bounds.top ? "top" : line > bounds.bottom ? "bottom" : undefined
      if (marker()?.top !== top || marker()?.edge !== edge || marker()?.start !== start) setMarker({ top, start, edge })
    }

    function headingEdge(target: HTMLElement, y: number) {
      const rect = target.firstElementChild!.getBoundingClientRect()
      if (y < rect.top || y > rect.bottom) return
      if (y <= rect.top + rect.height / 4) return "before"
      if (y >= rect.bottom - rect.height / 4) return "after"
    }

    function paint(time?: number) {
      frame = 0
      placement = undefined
      const bounds = list.getBoundingClientRect()
      const { clientX: x, clientY: y } = pointer
      const inside = x >= bounds.left && x <= bounds.right && y >= bounds.top && y <= bounds.bottom
      // Pointer capture keeps event.target on the handle. Hit-test the actual
      // section, including its empty state, collapsed heading and descendants.
      const target = inside && origin ? document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-container]") : null
      if (target && target !== origin && target.closest(".ocft-project") === project && !item.contains(target)) {
        // Vertical section drags stay on their level even over an expanded
        // sibling's descendants. Moving right explicitly opts into nesting.
        const local = container.contains(target)
        const edge = target.hasAttribute("data-section") ? headingEdge(target, y) : undefined
        if (section && !local && edge) {
          if (time !== undefined) scrollAtEdge(bounds, y, time)
          setDestination(undefined)
          placement = { key: target.dataset.section!, side: edge }
          const indent = parseFloat(getComputedStyle(target.firstElementChild!.firstElementChild!).paddingInlineStart)
          const rect = target.getBoundingClientRect()
          drawLine(bounds, edge === "before" ? rect.top : rect.bottom, indent)
          return
        }
        // Chats still drop into a section by its center; its edges let the
        // chat cross the heading without changing its parent.
        const nest = section ? x - event.clientX >= 24
          : !(edge && origin === project && target.parentElement === container)
        if (!local || nest) {
          if (time !== undefined) scrollAtEdge(bounds, y, time)
          to = from
          setMarker(undefined)
          setDestination(target.dataset.container)
          return
        }
      }
      setDestination(undefined)
      if (!inside || ((chat || section) && (y < groups[0].getBoundingClientRect().top - 4
        || y > groups[groups.length - 1].getBoundingClientRect().bottom + 4))) {
        edgeDirection = 0
        to = from
        setMarker(undefined)
        return
      }
      if (time !== undefined) scrollAtEdge(bounds, y, time)

      // Hit-test headings, but draw the gap after the entire subtree.
      to = rowSlot(groups.length, (index) => {
        const rect = groups[index].firstElementChild!.getBoundingClientRect()
        return (rect.top + rect.bottom) / 2
      }, y, from, to)
      if (to === from) {
        setMarker(undefined)
        return
      }
      const gap = to < from ? to : to + 1
      placement = { key: keys[to], side: to < from ? "before" : "after" }
      const above = groups[gap - 1]?.getBoundingClientRect().bottom
      const below = groups[gap]?.getBoundingClientRect().top
      const line = above === undefined ? below : below === undefined ? above : (above + below) / 2
      drawLine(bounds, line, start)
    }

    function finish(commit = false) {
      listeners.abort()
      cancelAnimationFrame(frame)
      if (handle.hasPointerCapture(pointerId)) handle.releasePointerCapture(pointerId)
      cancel = undefined
      setMarker(undefined)
      const into = destination()
      setDestination(undefined)
      try {
        if (!commit || (!into && !placement) || !handle.isConnected || !sameOrder(keys, siblings(source))) return
        // Keep scroll anchoring off through the DOM move. Otherwise Chromium
        // compensates for removing the source above the viewport on release.
        const scroll = list.scrollTop
        if (into) transfer(source, into)
        else if (placement) move(source, placement)
        list.scrollTop = scroll
        if (handle.isConnected && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
        // Avoid scanning the DOM on ordinary clicks. The reorderable group
        // is contiguous, but can exclude pinned siblings at the same level.
        keys = siblings(source)
        from = to = keys.indexOf(source)
        if (from < 0 || (keys.length < 2 && !origin) || !handle.isConnected) return finish()
        const children = Array.from(container.children)
        const offset = children.indexOf(item) - from
        if (offset < 0 || offset + keys.length > children.length) return finish()
        groups = children.slice(offset, offset + keys.length)
        if (chat || section) start = parseFloat(getComputedStyle(handle).paddingInlineStart)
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
    const keys = siblings(key)
    const neighbor = keys[keys.indexOf(key) + (up ? -1 : 1)]
    if (!neighbor) return
    const handle = event.currentTarget as HTMLButtonElement
    move(key, { key: neighbor, side: up ? "before" : "after" })
    handle.focus({ preventScroll: true })
    handle.scrollIntoView({ block: "nearest" })
  }

  return {
    dragging: () => drag()?.source,
    isDragging: createSelector(() => drag()?.source),
    isDestination: createSelector(destination),
    marker, start, keydown,
    // Chromium dispatches a click on the captured button even after a drop.
    clicked: (event: MouseEvent) => !suppressClick || event.detail === 0,
  }
}

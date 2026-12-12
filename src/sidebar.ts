import { createKeyed } from "@opencode/plugin/gui"
import { createSignal, onCleanup, type JSX } from "solid-js"
import { insert } from "solid-js/web"

// Desktop 2.4.2 has no left-sidebar slot. Keep all knowledge of the
// vertical tab strip here; never detach or rebuild the host's own list.
function findList() {
  const sidebar = document.getElementById("vertical-tabs-sidebar")
  return sidebar?.querySelector<HTMLElement>(
    ".flex.size-full.min-h-0.flex-col > .flex.min-h-0.flex-1.flex-col.gap-1",
  )
}

export function mountSidebar(view: () => JSX.Element) {
  const [list, setList] = createSignal(findList())
  let host: HTMLElement | undefined
  createKeyed(list, (target) => {
    const mount = document.createElement("div")
    mount.className = "ocft-host"
    host = mount
    target.before(mount)
    onCleanup(() => {
      host = undefined
      mount.remove()
    })
    insert(mount, view())
  })

  // Desktop replaces the entire portal when changing the tab orientation.
  const observer = new MutationObserver(() => {
    const target = list()
    if (target?.isConnected) {
      if (host && host.nextElementSibling !== target) target.before(host)
      return
    }
    setList(findList())
  })
  observer.observe(document.body, { childList: true, subtree: true })
  onCleanup(() => observer.disconnect())
}

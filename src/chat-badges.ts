import { Registry } from "@opencode/plugin/gui"
import type { Component } from "solid-js"

// Optional cross-plugin extension. The token is identified by its stable ID;
// providers need no runtime import from the tree.
export type ChatBadgeProps = { server: string; sessionID: string; title: string }
export const ChatBadges = Registry.define<{ Badge: Component<ChatBadgeProps> }>(
  "opencode-desktop-projects-sidebar.chat-badges.v1",
)

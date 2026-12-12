import type { ModelInfo, ModelRef, ProviderInfo } from "@opencode/client"
import type { modelIcons } from "./model-icons"

// A gateway (e.g. Vercel or OpenCode) can serve many unrelated families.
// Match the model itself, ignoring any routing prefix.
function familyOf(value: string): keyof typeof modelIcons | undefined {
  const name = value.slice(value.lastIndexOf("/") + 1).toLowerCase().replaceAll("_", "-")
  if (/\bcodex\b/.test(name)) return "codex"
  if (/\b(?:gpt|chatgpt|o[134])\b/.test(name)) return "openai"
  if (/\bclaude\b/.test(name)) return "claude"
  if (/\bgemini\b/.test(name)) return "gemini"
  if (/\bgemma\d*\b/.test(name)) return "gemma"
  if (/\bdeepseek\b/.test(name)) return "deepseek"
  if (/\bgrok\b/.test(name)) return "grok"
  if (/\bqwen\d*\b/.test(name)) return "qwen"
  if (/\bkimi\b/.test(name)) return "kimi"
  if (/\bllama\d*\b/.test(name)) return "meta"
  if (/\bminimax\b/.test(name)) return "minimax"
  if (/\b(?:mistral|codestral|devstral|mixtral)\b/.test(name)) return "mistral"
  if (/\bglm\b/.test(name)) return "zai"
}

type Model = Pick<ModelInfo, "providerID" | "id" | "modelID" | "family" | "name" | "experimental">
type Provider = Pick<ProviderInfo, "id" | "name">

// The SDK replaces whole catalogs on sync. Share the lookup across rows
// without keeping a project's old catalog alive.
const catalogs = new WeakMap<readonly Model[], Map<string, Model>>()

function lookup(ref: ModelRef, models: readonly Model[]) {
  let index = catalogs.get(models)
  if (!index) {
    index = new Map(models.map((model) => [`${model.providerID}\n${model.id}`, model]))
    catalogs.set(models, index)
  }
  return index.get(`${ref.providerID}\n${ref.id}`)
}

export function modelBadge(ref: ModelRef, models?: readonly Model[], providers?: readonly Provider[]) {
  const entry = models && lookup(ref, models)
  const provider = providers?.find((item) => item.id === ref.providerID)?.name || ref.providerID
  const name = entry?.name || ref.id
  const family = familyOf(ref.id) ?? (entry && (familyOf(entry.modelID) ?? familyOf(entry.family ?? "") ?? familyOf(name)))
  const fast = entry?.experimental?.speed?.faster ?? /(?:^|[-_.])fast(?:$|[-_.:])/i.test(ref.id.split("/").at(-1)!)
  const label = [name, fast && !/\bfast\b/i.test(name) && "Fast", provider, ref.variant].filter(Boolean).join(" · ")
  return { family, fast, label }
}

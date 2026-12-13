import assert from "node:assert/strict"
import test from "node:test"
import { modelBadge } from "../src/model.ts"

test("a routed model keeps its own mark and shows the actual gateway and variant", () => {
  const ref = { id: "google/gemini-4-neon", providerID: "vercel", variant: "high" }
  const models = [
    { ...ref, providerID: "other", name: "Other deployment", modelID: "custom" },
    { ...ref, name: "Gemini 4 Neon", modelID: "gemini-4-neon" },
  ]
  const providers = [{ id: "vercel", name: "Vercel AI Gateway" }]
  assert.deepEqual(modelBadge(ref, models, providers), {
    family: "gemini", fast: false, label: "Gemini 4 Neon · Vercel AI Gateway · high",
  })
  const deepseek = modelBadge({ providerID: "opencode", id: "deepseek-v4.1-flash-free" })
  assert.equal(deepseek.family, "deepseek")
  assert.equal(deepseek.fast, false)
})

test("standard and Fast share the same family, even with no loaded catalog", () => {
  const ref = { id: "gpt-6.3-astra", providerID: "openai", variant: "max" }
  const fast = modelBadge({ ...ref, id: `${ref.id}-fast` })
  assert.equal(modelBadge(ref).fast, false)
  assert.equal(fast.family, "openai")
  assert.equal(fast.fast, true)
  assert.equal(fast.label, "gpt-6.3-astra-fast · openai · max")
})

test("local aliases use catalog metadata; an unknown model never borrows a gateway's brand", () => {
  const ref = { providerID: "openai", id: "local/coder" }
  assert.equal(modelBadge(ref).family, undefined)
  const catalog = [{
    ...ref, modelID: "anthropic.claude-sonnet-4-5", name: "Internal coder",
    experimental: { speed: { base: "standard", id: "priority", faster: true } },
  }]
  assert.deepEqual(modelBadge(ref, catalog), {
    family: "claude", fast: true, label: "Internal coder · Fast · openai",
  })
})

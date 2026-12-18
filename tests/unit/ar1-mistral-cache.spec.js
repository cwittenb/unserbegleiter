// AR-1 · S1 · Prompt-Caching auf dem Mistral-Weg (GLM, Large 4, Small 4).
import { describe, it, expect } from "vitest";
import { mistral } from "../../core/llm/providers/mistral.js";
import { openai } from "../../core/llm/providers/openai.js";
import { cacheSchluessel, usageAus } from "../../core/llm/providers/openai-kompatibel.js";

const cfg = (extra = {}) => ({ apiKey: "k", maxTokens: 100, models: { mistral: "zai-glm-5-3", openai: "gpt-x" }, ...extra });
const msgs = [{ role: "user", content: "Hallo" }];

describe("AR-1 · S1 · prompt_cache_key", () => {
  it("Mistral mit cache: Schlüssel aus dem Kern, gleich über alle Züge eines Gesprächs", () => {
    const a = mistral.body(cfg({ cache: true }), ["KERN", "MODUL 1"], msgs);
    const b = mistral.body(cfg({ cache: true }), ["KERN", "MODUL 2"], [...msgs, { role: "assistant", content: "x" }, { role: "user", content: "y" }]);
    expect(a.prompt_cache_key).toMatch(/^rz-[0-9a-f]{16}$/);
    expect(b.prompt_cache_key).toBe(a.prompt_cache_key);
  });

  it("anderer Kern → anderer Schlüssel; Klartext steht nicht im Schlüssel", () => {
    expect(cacheSchluessel(["Anna und Bernd"])).not.toBe(cacheSchluessel(["Anna und Carla"]));
    expect(cacheSchluessel(["Anna und Bernd"])).not.toMatch(/Anna|Bernd/);
    expect(cacheSchluessel("NUR TEXT")).toBe(cacheSchluessel(["NUR TEXT", "Modul"]));
  });

  it("ohne cfg.cache kein Schlüssel; OpenAI bekommt nie einen", () => {
    expect(mistral.body(cfg(), "S", msgs).prompt_cache_key).toBeUndefined();
    expect(openai.body(cfg({ cache: true }), "S", msgs).prompt_cache_key).toBeUndefined();
  });

  it("Streaming und Strukturausgabe tragen den Schlüssel mit", () => {
    expect(mistral.streamBody(cfg({ cache: true }), "S", msgs).prompt_cache_key).toBeTruthy();
    const st = { name: "x", schema: { type: "object" } };
    expect(mistral.structuredBody(cfg({ cache: true }), "S", msgs, st).prompt_cache_key).toBeTruthy();
  });
});

describe("AR-1 · S1 · usage mit gecachten Token", () => {
  it("cached_tokens → cacheRead, in zählt nur Ungecachtes (wie Anthropic)", () => {
    expect(usageAus({ prompt_tokens: 1000, completion_tokens: 50, prompt_tokens_details: { cached_tokens: 896 } }))
      .toEqual({ in: 104, out: 50, cacheRead: 896, cacheWrite: null });
  });

  it("ohne Angabe bleibt cacheRead null und in wie gemeldet", () => {
    expect(usageAus({ prompt_tokens: 1000, completion_tokens: 50 })).toEqual({ in: 1000, out: 50, cacheRead: null, cacheWrite: null });
  });

  it("parse liest usage mit Cache", () => {
    const r = mistral.parse({
      choices: [{ message: { content: "Hallo" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 640, completion_tokens: 5, prompt_tokens_details: { cached_tokens: 576 } },
    });
    expect(r.usage).toEqual({ in: 64, out: 5, cacheRead: 576, cacheWrite: null });
  });

  it("streamParse liest usage mit Cache aus dem Schlusshäppchen", async () => {
    const ereignisse = [
      { choices: [{ delta: { content: "Hal" } }] },
      { choices: [{ delta: { content: "lo" }, finish_reason: "stop" }], usage: { prompt_tokens: 640, completion_tokens: 2, prompt_tokens_details: { cached_tokens: 512 } } },
    ];
    const text = ereignisse.map(e => "data: " + JSON.stringify(e) + "\n\n").join("") + "data: [DONE]\n\n";
    const resp = new Response(text);
    const r = await mistral.streamParse(resp, () => {});
    expect(r.text).toBe("Hallo");
    expect(r.usage).toEqual({ in: 128, out: 2, cacheRead: 512, cacheWrite: null });
  });
});

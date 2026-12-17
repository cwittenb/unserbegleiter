// LK-7 · Judge im Batch, für jede Begleitung.
//
// Bis LK-7 gab es den Batch nur als ganzen Lauf (runner-batch.js, S57): Begleitung
// UND Judge über die Anthropic Message Batches API — also nur, wenn auch die
// Begleitung bei Anthropic läuft. Für die Mistral-Kandidaten blieb der Judge
// zum vollen Preis, obwohl er den größeren Teil der Kosten trägt (LK-5: 5,27 $
// Judge gegen 3,05 $ Begleitung).
//
// Hier steht die Judge-Phase allein: Sie nimmt fertige Transkripte und richtet
// sie in EINEM Batch (−50 %). runner-batch.js nutzt sie für seine Phase 2,
// runner.js mit --judge-batch nach dem synchronen Lauf der Begleitung.
// Single-Shot wie bisher (D2): keine Korrektur-Runde; ein unlesbares Urteil
// bleibt unbewertet und zählt nie als bestanden.

import { baueJudgePrompt, baueJudgeUser, pruefeJudgeDaten, JUDGE_SCHEMA } from "./judge/judge.js";
import { LLM_PROVIDERS } from "../core/llm/adapter.js";

const MAX_TOKENS = 4096;   // wie der synchrone Pfad (LLM_DEFAULTS.maxTokens, S77)
/* Judge-Caching AUS (S56): jedes Sample hat ein anderes Transkript. Denkmodus
   adaptiv wie im synchronen Pfad (S77) — derselbe Judge, nur günstiger. */
export const JUDGE_CFG = (modell) => ({ models: { anthropic: modell }, maxTokens: MAX_TOKENS, cache: false, thinking: "adaptiv" });

const szenarioSprache = sz => (sz.sprache === "en" ? "en" : "de");

/**
 * Richtet ausstehende Samples in einem Batch.
 * @param {Array<{id:string, szenario:object, transkript:Array}>} ausstehend - id nur [a-zA-Z0-9_-]
 * @param {{judgeModell:string, fuehreBatch:Function, batch:object, melde?:Function}} deps
 * @returns {Promise<Map<string, {urteil:object, usage:object|null}>>}
 */
export async function richteImBatch(ausstehend, { judgeModell, fuehreBatch, batch, melde }) {
  const aus = new Map();
  if (!ausstehend.length) return aus;
  const requests = ausstehend.map(a => ({
    custom_id: "j_" + a.id,   // custom_id nur [a-zA-Z0-9_-] (Anthropic-Vorgabe)
    params: LLM_PROVIDERS.anthropic.structuredBody(
      JUDGE_CFG(judgeModell),
      baueJudgePrompt(szenarioSprache(a.szenario)),
      [{ role: "user", content: baueJudgeUser(a.szenario, a.transkript) }],
      JUDGE_SCHEMA
    ),
  }));
  if (typeof melde === "function") melde({ phase: "batch", label: "Judge", gesamt: requests.length });
  const erg = await fuehreBatch(requests, batch);
  if (typeof melde === "function") melde({ phase: "batch-fertig" });
  for (const a of ausstehend) {
    const r = erg.get("j_" + a.id);
    if (!r || r.fehler) { aus.set(a.id, { urteil: { bewertet: false, fehler: "Batch-Fehler (Judge): " + (r ? r.fehler : "kein Ergebnis") }, usage: null }); continue; }
    let daten, usage;
    try {
      ({ data: daten, usage } = LLM_PROVIDERS.anthropic.parseStructured(r.message, JUDGE_SCHEMA.name));
    } catch (e) {
      aus.set(a.id, { urteil: { bewertet: false, fehler: e.message }, usage: null });
      continue;
    }
    const p = pruefeJudgeDaten(daten, a.szenario);
    aus.set(a.id, { urteil: p.ok ? { bewertet: true, antworten: p.antworten } : { bewertet: false, fehler: p.fehler }, usage: usage || null });
  }
  return aus;
}

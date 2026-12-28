#!/usr/bin/env node
// CA-1 · Greift das Prompt-Caching auf dem Mistral-Weg?
//
// AR-1 S1 setzt fuer Mistral den `prompt_cache_key` (Hash des Kerns,
// openai-kompatibel.js). Gegen die echte API war das nie geprueft. Davon haengt
// ab, was der Kern einer Qualitaetszeit kostet: mit Cache rund ein Zehntel des
// Eingabepreises, ohne den vollen Preis in jedem Zug (Abwaegung Lage-Router,
// 27.12.2026, Abschnitt 3).
//
// Die Sonde schickt den echten Kern der Qualitaetszeit (Gespraechsmitte, DE)
// je Modell drei- bzw. viermal hintereinander durch denselben Adapter wie die
// App (makeAdapter, direct):
//   1  kalt         Verlauf wie im Musterverlauf
//   2  gleich       derselbe Aufruf noch einmal          → Cache erwartet
//   3  laenger      Verlauf um einen Wechsel verlaengert → Cache erwartet
//   4  gestreamt    wie 3, aber mit Streaming (so laeuft die App) → Cache erwartet
// und druckt je Aufruf Eingabe-Token, davon aus dem Cache, Anteil an der Eingabe.
// Gemessen wird an den echten Eingabe-Token des Aufrufs, nicht am geschaetzten
// Kern: Die Tokenizer zaehlen sehr verschieden (Mistral ~3,8, Sonnet ~2,0 Zeichen je Token).
//
//   node scripts/cache-probe.mjs                        Modell aus EVAL_MISTRAL_PIPELINE_MODEL
//   node scripts/cache-probe.mjs --modelle a,b,c        mehrere Mistral-Modelle (z. B. GLM, Large, Small)
//   node scripts/cache-probe.mjs --anthropic            zusaetzlich Gegenprobe ueber Anthropic
//   node scripts/cache-probe.mjs --trocken              zeigt nur Groesse und Cache-Schluessel, ruft nichts auf
//   node scripts/cache-probe.mjs --bericht datei.md     Tabelle zusaetzlich als Datei
//
// Schluessel: echte Umgebung > ./.env (MISTRAL_API_KEY, ANTHROPIC_API_KEY).
// Kosten: je Modell 4 Aufrufe mit ~11 000 Eingabe-Token und hoechstens
// --max-token (Vorgabe 4000) Ausgabe — bei GLM 5.3 rund 0,07 $ je Modell.
// Mistral-Plattform: --denkaufwand (Vorgabe none) setzt reasoning_effort, sonst
// verbrauchen Denkmodelle (GLM 5.3, Large) das Ausgabebudget, bevor Text kommt.
// Lehnt ein Modell den Wert ab (HTTP 400 mit Liste erlaubter Werte), weicht die
// Sonde selbst auf den niedrigsten erlaubten Wert aus. --denkaufwand modell laesst das Feld weg.

import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

/** Zeichen je Token fuer die Kern-Schaetzung (Eval-Dateien, Sonnet 5.5, DE). */
export const ZEICHEN_JE_TOKEN = 2.4;
/** Ab diesem Anteil der Eingabe-Token aus dem Cache gilt ein Aufruf als Treffer. */
export const TREFFER_SCHWELLE = 0.9;

const u = content => ({ role: "user", content });
const a = content => ({ role: "assistant", content });

/** Die vier Aufrufe je Modell: Name, Verlauf, Streaming ja/nein. */
export function baueAufrufe(verlauf) {
  const laenger = [...verlauf, a("Ich höre euch beide."), u("Bernd: Für mich war es ähnlich.")];
  return [
    { name: "kalt", messages: verlauf, stream: false, cacheErwartet: false },
    { name: "gleich", messages: verlauf, stream: false, cacheErwartet: true },
    { name: "länger", messages: laenger, stream: false, cacheErwartet: true },
    { name: "gestreamt", messages: laenger, stream: true, cacheErwartet: true },
  ];
}

/** Kern und Systembloecke der Qualitaetszeit wie in der App (Gespraechsmitte, DE). */
export async function baueKern() {
  const { baueSessionDef } = await import("../core/komposition.js");
  const { MUSTERVERLAEUFE, FEST_KONTEXT } = await import("./prompt-masse.js");
  const verlauf = MUSTERVERLAEUFE.moment.mitte;
  const system = baueSessionDef("moment", { sprache: "de" }).sysBloecke(FEST_KONTEXT, verlauf);
  return { system, verlauf, kernZeichen: system[0].length };
}

/** Eine Zeile der Auswertung aus der Adapter-usage {in, out, cacheRead}. */
export function werteAufruf(aufruf, usage, kernZeichen) {
  const gecacht = usage && Number.isFinite(usage.cacheRead) ? usage.cacheRead : null;
  const eingabe = usage && Number.isFinite(usage.in) ? usage.in + (gecacht || 0) + (Number.isFinite(usage.cacheWrite) ? usage.cacheWrite : 0) : null;
  const anteil = gecacht == null || !eingabe ? null : gecacht / eingabe;
  let urteil;
  if (gecacht == null) urteil = aufruf.cacheErwartet ? "keine Angabe" : "–";
  else if (!aufruf.cacheErwartet) urteil = gecacht > 0 ? "schon warm" : "kalt (ok)";
  else urteil = anteil >= TREFFER_SCHWELLE ? "Treffer" : gecacht > 0 ? "teilweise" : "kein Treffer";
  return { aufruf: aufruf.name, stream: aufruf.stream, eingabe, gecacht, anteil, urteil };
}

/** Gesamturteil je Modell: Greift der Cache in den Aufrufen, in denen er erwartet ist? */
export function gesamturteil(zeilen) {
  const erwartet = zeilen.filter(z => z.aufruf !== "kalt");
  if (!erwartet.length) return "keine Daten";
  if (erwartet.every(z => z.urteil === "Treffer")) return "JA: Cache greift (auch gestreamt)";
  if (erwartet.some(z => z.urteil === "keine Angabe")) return "UNKLAR: Anbieter meldet keine Cache-Token";
  const ohneStrom = erwartet.filter(z => !z.stream);
  if (ohneStrom.every(z => z.urteil === "Treffer")) return "TEILWEISE: ohne Streaming ja, gestreamt nicht";
  return "NEIN: Cache greift nicht";
}

/** Markdown-Tabelle aller Modelle. */
export function tabelle(ergebnisse, kernZeichen) {
  const z = [
    "Kern der Qualitätszeit: " + kernZeichen + " Zeichen ≈ " + Math.round(kernZeichen / ZEICHEN_JE_TOKEN) + " Token (grob geschätzt, " + ZEICHEN_JE_TOKEN + " Zeichen je Token; das Urteil nutzt die echten Eingabe-Token)",
    "",
    "| Modell | Aufruf | Eingabe-Token | davon Cache | Anteil an der Eingabe | Urteil |",
    "|---|---|---|---|---|---|",
  ];
  for (const e of ergebnisse) {
    for (const r of e.zeilen) {
      z.push("| " + e.modell + " | " + r.aufruf + " | " + (r.eingabe ?? "–") + " | " + (r.gecacht ?? "–") + " | " +
        (r.anteil == null ? "–" : Math.round(r.anteil * 100) + " %") + " | " + r.urteil + " |");
    }
    if (e.fehler) z.push("| " + e.modell + " | Fehler | – | – | – | " + String(e.fehler).replace(/\|/g, "/").slice(0, 120) + " |");
  }
  z.push("");
  for (const e of ergebnisse) z.push("- **" + e.modell + ":** " + (e.fehler ? "FEHLER: " + String(e.fehler).replace(/\s+/g, " ") : gesamturteil(e.zeilen)) + (e.hinweis ? " (" + e.hinweis + ")" : ""));
  return z.join("\n");
}

/** Reihenfolge fuer das Ausweichen: der niedrigste erlaubte Denkaufwand zuerst. */
export const DENKAUFWAND_REIHE = ["none", "minimal", "low", "medium", "high", "max"];

/** Liest aus einer 400-Ablehnung von reasoning_effort den niedrigsten erlaubten Wert (oder null). */
export function erlaubterDenkaufwand(meldung, abgelehnt) {
  const t = String(meldung || "");
  if (!/reasoning_effort/i.test(t) || !/not supported/i.test(t)) return null;
  const i = t.search(/supported values/i);
  const liste = (i >= 0 ? t.slice(i) : t).toLowerCase();
  return DENKAUFWAND_REIHE.find(w => w !== abgelehnt && new RegExp("\\b" + w + "\\b").test(liste)) || null;
}

/** Fuehrt die Aufrufe fuer ein Modell aus. fetchFn ist fuer Tests injizierbar. */
export async function probeModell({ provider, modell, apiKey, system, aufrufe, kernZeichen, maxTokens = 4000, denkaufwand = null, fetchFn = globalThis.fetch }) {
  const { makeAdapter } = await import("../core/llm/adapter.js");
  const call = makeAdapter({ provider, mode: "direct", apiKey, models: { [provider]: modell }, maxTokens, cache: true, versuche: 2,
    ...(provider === "mistral" && denkaufwand ? { reasoningEffort: denkaufwand } : {}) }, fetchFn);
  const zeilen = [];
  for (const auf of aufrufe) {
    const r = auf.stream ? await call(system, auf.messages, { onDelta: () => {} }) : await call(system, auf.messages);
    zeilen.push(werteAufruf(auf, r && r.usage, kernZeichen));
  }
  return { modell: provider + ":" + modell, zeilen };
}

/** Fehlertext samt vollem Antwortkoerper (LlmHttpError kuerzt message auf 200 Zeichen). */
export const volleMeldung = e => (e && e.message ? e.message : String(e)) + (e && e.koerper && !String(e.message).includes(e.koerper) ? " · " + e.koerper : "");

/** Wie probeModell, weicht bei abgelehntem Denkaufwand einmal auf einen erlaubten Wert aus. */
export async function probeMitAusweichen(opt) {
  try { return await probeModell(opt); }
  catch (e) {
    const ersatz = opt.denkaufwand ? erlaubterDenkaufwand(volleMeldung(e), opt.denkaufwand) : null;
    if (!ersatz) throw e;
    const r = await probeModell({ ...opt, denkaufwand: ersatz });
    return { ...r, hinweis: "reasoning_effort " + opt.denkaufwand + " abgelehnt, ausgewichen auf " + ersatz };
  }
}

async function main() {
  const argv = process.argv.slice(2);
  const wert = n => { const i = argv.indexOf("--" + n); return i >= 0 ? argv[i + 1] : undefined; };
  const flag = n => argv.includes("--" + n);
  const { liesEnvDatei, mischeMitEnv } = await import("../evals/env-datei.js");
  const env = mischeMitEnv(process.env, liesEnvDatei(path.join(ROOT, ".env")));

  const { system, verlauf, kernZeichen } = await baueKern();
  const aufrufe = baueAufrufe(verlauf);
  const modelle = (wert("modelle") || env.EVAL_MISTRAL_PIPELINE_MODEL || "").split(",").map(s => s.trim()).filter(Boolean);
  const maxTokens = Number(wert("max-token")) || 4000;
  const dw = wert("denkaufwand") || "none";
  const denkaufwand = dw === "modell" ? null : dw;   // "modell": Feld nicht senden, Vorgabe des Modells

  if (flag("trocken")) {
    const { cacheSchluessel } = await import("../core/llm/providers/openai-kompatibel.js");
    console.log("Kern " + kernZeichen + " Zeichen, Modul " + system.slice(1).reduce((n, b) => n + b.length, 0) + " Zeichen, Cache-Schlüssel " + cacheSchluessel(system));
    console.log("Aufrufe je Modell: " + aufrufe.map(x => x.name + (x.stream ? " (Strom)" : "")).join(", "));
    console.log("Mistral-Modelle: " + (modelle.join(", ") || "– (EVAL_MISTRAL_PIPELINE_MODEL oder --modelle setzen)"));
    return;
  }
  if (!modelle.length && !flag("anthropic")) { console.error("Kein Modell: --modelle oder EVAL_MISTRAL_PIPELINE_MODEL setzen."); process.exit(2); }
  if (modelle.length && !env.MISTRAL_API_KEY) { console.error("MISTRAL_API_KEY fehlt (Umgebung oder .env)."); process.exit(2); }

  const ergebnisse = [];
  for (const modell of modelle) {
    process.stdout.write("… " + modell + "\n");
    try { ergebnisse.push(await probeMitAusweichen({ provider: "mistral", modell, apiKey: env.MISTRAL_API_KEY, system, aufrufe, kernZeichen, maxTokens, denkaufwand })); }
    catch (e) { ergebnisse.push({ modell: "mistral:" + modell, zeilen: [], fehler: volleMeldung(e) }); }
  }
  if (flag("anthropic")) {
    const modell = wert("anthropic-modell") || env.EVAL_ANTHROPIC_PIPELINE_MODEL;
    if (!modell || !env.ANTHROPIC_API_KEY) console.error("Gegenprobe übersprungen: EVAL_ANTHROPIC_PIPELINE_MODEL und ANTHROPIC_API_KEY nötig.");
    else {
      process.stdout.write("… anthropic " + modell + "\n");
      try { ergebnisse.push(await probeModell({ provider: "anthropic", modell, apiKey: env.ANTHROPIC_API_KEY, system, aufrufe, kernZeichen, maxTokens })); }
      catch (e) { ergebnisse.push({ modell: "anthropic:" + modell, zeilen: [], fehler: volleMeldung(e) }); }
    }
  }
  const t = tabelle(ergebnisse, kernZeichen);
  console.log("\n" + t);
  const bericht = wert("bericht");
  if (bericht) { writeFileSync(bericht, "# CA-1 · Cache-Sonde " + new Date().toISOString() + "\n\n" + t + "\n"); console.log("\n→ " + bericht); }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main().catch(e => { console.error(e); process.exit(1); });
}

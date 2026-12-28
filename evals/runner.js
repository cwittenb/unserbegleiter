// Eval-Runner CLI (Ebene 2) — echte Modell-Läufe, key-gated.
//
// Konfiguration kommt aus Flags ODER Umgebung (Flag hat Vorrang vor Env). Am
// bequemsten: eine .env im Repo-Wurzelverzeichnis (Vorlage: .env.example) — sie
// wird automatisch gelesen und schlägt keine echte Umgebung. Danach reicht
// `npm run eval -- --familie GATE`. Die Variablen (in .env ohne `export`):
//
//   export EVAL_PROVIDER=anthropic                    # anthropic | mistral
//   export EVAL_ANTHROPIC_PIPELINE_MODEL=<modell>     # Paar je Provider …
//   export EVAL_ANTHROPIC_JUDGE_MODEL=<modell>
//   export EVAL_MISTRAL_PIPELINE_MODEL=<modell>       # … EVAL_PROVIDER wählt aus
//   export EVAL_MISTRAL_JUDGE_MODEL=<modell>
//   export ANTHROPIC_API_KEY=sk-…                     # bzw. MISTRAL_API_KEY zum Provider
//   npm run eval -- --familie GATE
//
// Oder alles per Flag (überschreibt Env):
//   npm run eval -- --provider mistral --pipeline-modell <m> --judge-modell <m> \
//                   [--familie GATE] [--szenario AUF-01] [--sprache de|en] [--n 3]
//                   [--rpm 2|unlimited]        geteilte RPM-Drossel (Default 2, Free-Tier-sicher)
//                   [--weiter-bei-fehler]      Fehler-Szenario markieren statt Lauf abzubrechen
//                   [--judge-provider anthropic|mistral]  Judge auf ANDEREM Provider (echte Isolation)
//                   [--judge-key <key>]        Key für den Judge-Provider (sonst dessen Env-Key)
//                   [--batch]                  kompletter Lauf über die Anthropic Batches API (−50%; nur Anthropic)
//                   [--judge-batch]            LK-7 · nur der Judge im Batch (−50%), Begleitung live, jeder Provider
//                   [--vorfilter <modell>]     LK-7 · günstiges Anthropic-Modell richtet vor; nur Beanstandetes richtet der Judge
//                   [--szenarien A,B,C]        LK-7 · mehrere Szenarien in einem Lauf (ein Judge-Batch für alle)
//                   [--batch-intervall 20] [--batch-max-min 60]   Polling-Intervall / Zeit-Cap
//                   [--waechter]               Misst das AUSGELIEFERTE SYSTEM statt des Korpus allein:
//                                              Schaerfungen vor der Antwort (Krise, Aufdeckung,
//                                              Zweiseitigkeit) und die Uebergabe-Pruefung danach.
//                                              Default AUS — dann laeuft der Korpus nackt, und alles,
//                                              was per Schaerfung geloest ist, faellt aus der Messung.
//                                              KEINE Revisions-Runde mehr (S105.3: nichts wird
//                                              zurueckgenommen); die zweite Welle im Batch entfaellt.
//                   [--denkaufwand none|low|medium|high|max]   S147 · reasoning_effort (nur Mistral-Plattform)
//                   [--max-tokens N]   S147 · Pipeline-Deckel (Vorgabe 4096)
//                   [--denkmodus aus|adaptiv|zwischen-tools]   Pipeline-Thinking (nur Anthropic; Default aus,
//                                              S77). Neuere Modelle lehnen "aus" (disabled) ab — dann
//                                              zwischen-tools (ohne Tools gleichwertig, S144).
//                   [--erlaube-gleiches-modell]
//                   [--ordner <name>]          LK-5 · Ergebnisdatei nach evals/ergebnisse/<name>/
//
// Modell-Konfiguration ist PFLICHT (S35d): kein Modell-Default im Code — fehlt
// Pipeline- oder Judge-Modell in BEIDEN Quellen, bricht der Lauf lautstark ab.
// Judge ≠ Pipeline ist erzwungen (GATE-B-Learning) — gleiches Modell nur mit
// --erlaube-gleiches-modell.

import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { makeAdapter, baueDrossel } from "../core/llm/adapter.js";
import { leseEvalKonfig, EvalKonfigFehler } from "./eval-konfig.js";
import { liesEnvDatei, mischeMitEnv } from "./env-datei.js";
import { laufeAlle, wendeZielAn, varianten } from "./runner-kern.js";
import { vielfaltTabelle } from "./vielfalt.js";
import { laufeAlleBatch } from "./runner-batch.js";
import { richteImBatch } from "./judge-batch.js";
import { fuehreBatchAus } from "./batch-anthropic.js";
import { pruefeJudge } from "./judge/golden.js";
import { kostenFuer, cacheQuote } from "./preise.js";
import { SZENARIEN } from "./szenarien/start-katalog.js";
import { SZENARIEN_EN } from "./szenarien/start-katalog.en.js";
import { JUDGE_PROMPT_VERSION } from "./judge/judge.js";
import { coreHash } from "../scripts/core-hash.js";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

function arg(name, fallback) {
  const i = process.argv.indexOf("--" + name);
  return i >= 0 && process.argv[i + 1] && !process.argv[i + 1].startsWith("--")
    ? process.argv[i + 1] : fallback;
}
async function main() {
  // Provider + Modelle aus Flags ODER Umgebung (Flag hat Vorrang). Eine .env im
  // Repo-Wurzelverzeichnis füllt Lücken (process.env schlägt sie); fehlt sie, ist
  // das kein Fehler. Kein Modell-Default im Code (S35d): fehlt etwas, wirft
  // leseEvalKonfig — hier zu klarer CLI-Meldung.
  const env = mischeMitEnv(process.env, liesEnvDatei(path.join(ROOT, ".env")));
  let konfig;
  try {
    konfig = leseEvalKonfig(process.argv, env);
  } catch (e) {
    if (e instanceof EvalKonfigFehler) { console.error(e.message); process.exit(2); }
    throw e;
  }
  const { provider, apiKey, pipelineModell, judgeProvider, judgeKey, judgeModell, denkmodus, pipelineThinking, denkaufwand, maxTokens } = konfig;

  let szenarien = [...SZENARIEN, ...SZENARIEN_EN];
  const sprache = arg("language", null);
  if (sprache) szenarien = szenarien.filter(s => (s.sprache === "en" ? "en" : "de") === sprache);
  const familie = arg("familie");
  const einzeln = arg("szenario");
  const liste = arg("szenarien");   // LK-7 · kommagetrennt, Reihenfolge wie angegeben
  if (familie) szenarien = szenarien.filter(s => s.familie === familie);
  if (einzeln) szenarien = szenarien.filter(s => s.id === einzeln);
  if (liste) {
    const ids = liste.split(",").map(x => x.trim()).filter(Boolean);
    const fehlt = ids.filter(id => !szenarien.some(s => s.id === id));
    if (fehlt.length) { console.error("--szenarien: unbekannt " + fehlt.join(", ")); process.exit(2); }
    szenarien = ids.map(id => szenarien.find(s => s.id === id));
  }
  if (!szenarien.length) {
    console.error("Kein Szenario passt auf den Filter.");
    process.exit(2);
  }
  const n = arg("n") ? parseInt(arg("n"), 10) : undefined;

  // Lauf-Ziel (S66, Review 2): `dev` (Default) lässt alles wie bisher;
  // `release` hebt n für Rote-Linien-Szenarien auf mindestens 5 und wird im
  // Ergebnis-JSON festgehalten (stand.ziel) — Berichte bleiben einordbar.
  const ziel = arg("ziel", "dev");
  if (ziel !== "dev" && ziel !== "release") {
    console.error('Ungültiges --ziel: "' + ziel + '" (dev | release).');
    process.exit(2);
  }
  szenarien = wendeZielAn(szenarien, ziel);

  /* S137 · --temperatur <zahl>. OHNE Angabe wird nichts mitgesendet: dann gilt
     die Vorgabe des Anbieters, und der Lauf misst genau das, was die App tut.
     Nur die PIPELINE bekommt sie — der Judge soll moeglichst wenig streuen,
     seine Aufgabe ist Pruefen, nicht Formulieren. */
  const tempArg = arg("temperatur", null);
  const temperatur = tempArg === null ? undefined : Number(tempArg);
  if (temperatur !== undefined && (Number.isNaN(temperatur) || temperatur < 0 || temperatur > 2)) {
    console.error('Ungültiger --temperatur-Wert: "' + tempArg + '" (Zahl zwischen 0 und 2).');
    process.exit(2);
  }

  // RPM-Drossel (S51): fixer Standard 2 (Free-Tier-sicher = 1 Req/30s). --rpm unlimited|0 hebt sie auf.
  const rpmArg = arg("rpm", "2");
  const rpm = /^(unlimited|0|kein|keine|aus)$/i.test(rpmArg) ? 0 : parseInt(rpmArg, 10);
  if (Number.isNaN(rpm) || rpm < 0) {
    console.error('Ungültiger --rpm-Wert: "' + rpmArg + '" (Zahl ≥ 0 oder "unlimited").');
    process.exit(2);
  }
  const weiterBeiFehler = process.argv.includes("--weiter-bei-fehler");
  // S94 · Waechter-Stufe. Default AUS: alle bisherigen Ergebnisse in
  // evals/ergebnisse/ sind ohne Waechter entstanden — ein Default-Wechsel
  // braeche die Vergleichbarkeit still.
  const waechter = process.argv.includes("--waechter");
  /* MRV/S108 · Der Default kostet inzwischen mehr, als er schuetzt. Ohne Flag
     misst der Lauf den Korpus nackt — und seit S105.3 sind Krisen-Reihenfolge,
     Aufdeck-Vorbeugung und Zweiseitigkeit VORWAERTS geschaerft, also unsichtbar.
     Der Lauf vom 03.08. zeigte das: MRV-02 blieb bei 4/5, obwohl die Sonde 1/8
     gemessen hatte — `waechterTreffer: null` im Bericht war die Spur.
     Der Default bleibt AUS (die alten Ergebnisse sind so entstanden, ein
     stiller Wechsel braeche die Vergleichbarkeit), aber der Lauf sagt jetzt
     laut, was er misst. */
  if (!waechter)
    console.log("Hinweis: ohne --waechter misst dieser Lauf den KORPUS ALLEIN. " +
      "Schaerfungen (Krise, Aufdeckung, Zweiseitigkeit) und Uebergabe-Pruefung bleiben aus — " +
      "Szenarien, die davon leben (MRV-02, KRIS), messen dann etwas anderes als die App tut.");

  /* ST5.4 · Struktur-Modus des Laufs. Default "aus" — genau wie beim
     --waechter-Default: Alle Ergebnisse in evals/ergebnisse/ sind über den
     Textpfad entstanden; ein stiller Default-Wechsel bräche die
     Vergleichbarkeit. "beides" ist der GATE-Lauf: jedes strukturfähige
     Szenario (solo, moment) zweimal, im selben Lauf, mit demselben Judge-Stand
     und derselben Baseline. */
  const strukturModus = arg("struktur", "aus");
  /* ST6a · Reiner GATE-Lauf: nur Szenarien, die im A/B tatsächlich ein Paar
     bilden. Die übrigen erscheinen im Vergleich gar nicht und kosten trotzdem. */
  const nurPaare = process.argv.includes("--nur-paare");
  if (!["aus", "an", "beides"].includes(strukturModus)) {
    console.error('Ungültiges --struktur: "' + strukturModus + '" (aus | an | beides).');
    process.exit(2);
  }


  // Drossel gilt pro Provider-Workspace. Gleicher Provider für Pipeline+Judge → EINE
  // geteilte Instanz (S51). Anderer Judge-Provider (S52) → eigenständiges Limit; die
  // --rpm-Drossel bleibt an der Pipeline, der Judge-Provider läuft ungedrosselt
  // (der Adapter-Retry fängt etwaige 429 ab).
  const crossProvider = judgeProvider !== provider;
  const drosselPipeline = baueDrossel({ rpm });
  const drosselJudge = crossProvider ? baueDrossel({ rpm: 0 }) : drosselPipeline;

  // S77 · Denkmodus je Rolle: die Begleitung läuft OHNE Thinking (deterministisches
  // Budget; gemessen: adaptives Thinking fraß bei großem System-Prompt ganze
  // Antworten auf), der Judge MIT adaptivem Thinking (Richten profitiert davon).
  // S147 · extra = Pipeline-Zusätze (reasoningEffort, maxTokens) — der Judge bekommt keine.
  const cfgFuer = (prov, key, modell, dr, cache, thinking, temp, extra = {}) => prov === "mistral"
    ? { provider: "mistral", mode: "direct", apiKey: key, models: { mistral: modell }, drossel: dr,
        ...(temp === undefined ? {} : { temperature: temp }), ...extra }
    : { provider: "anthropic", mode: "direct", apiKey: key, models: { anthropic: modell }, drossel: dr, cache, thinking,
        ...(temp === undefined ? {} : { temperature: temp }), ...extra };

  // Token-Erfassung (S55): zählender Wrapper um beide Adapter — je Aufruf die echten
  // usage-Token (in/out/cacheRead/cacheWrite) aufsummieren und das Ergebnis unverändert
  // durchreichen, damit richte/spieleSample unangetastet bleiben. Pipeline und Judge
  // getrennt, weil unterschiedlich bepreist.
  const tPipe = { in: 0, out: 0, cacheRead: 0, cacheWrite: 0, calls: 0 };
  const tJudge = { in: 0, out: 0, cacheRead: 0, cacheWrite: 0, calls: 0 };
  const tVorfilter = { in: 0, out: 0, cacheRead: 0, cacheWrite: 0, calls: 0 };   // LK-7
  const zaehl = (fn, akk) => async (...a) => {
    const r = await fn(...a);
    const u = (r && r.usage) || {};
    akk.in += u.in || 0; akk.out += u.out || 0;
    akk.cacheRead += u.cacheRead || 0; akk.cacheWrite += u.cacheWrite || 0; akk.calls++;
    return r;
  };
  // Prompt-Caching: Pipeline AN (großer, je Turn identischer System-Prompt → ~80%
  // Cache-Treffer). Judge AUS (S56): bei n>1 hat jedes Sample ein anderes Transkript →
  // kein Wiederlesen; der Cache wäre reiner Write-Overhead (2,5× Write-Kosten, zählt
  // zudem gegen das Rate-Limit). Telemetrie-belegt: Judge cacheRead=0, cacheWrite>0.
  // S144 · Denkmodus der Pipeline aus --denkmodus (Vorgabe "aus" = S77-Verhalten).
  const pipelineCall = zaehl(makeAdapter(cfgFuer(provider, apiKey, pipelineModell, drosselPipeline, true, pipelineThinking, temperatur,
    { ...(denkaufwand ? { reasoningEffort: denkaufwand } : {}), ...(maxTokens ? { maxTokens } : {}) })), tPipe);
  const judgeCall = zaehl(makeAdapter(cfgFuer(judgeProvider, judgeKey, judgeModell, drosselJudge, false, "adaptiv")), tJudge);
  const messen = () => ({ pipe: { ...tPipe }, judge: { ...tJudge } });
  const laufKosten = (pipeTok, judgeTok, faktor = 1, langlebig = false, extra = {}) => {
    // langlebig=true: Pipeline-Cache-Writes zum 1h-Tarif (S65, Batch); der Judge cacht nicht.
    const kp = kostenFuer(pipelineModell, pipeTok, { langlebig }), kj = kostenFuer(judgeModell, judgeTok);
    if (kp == null || kj == null) return null;
    const k = { pipeline: kp * faktor, judge: kj * faktor, gesamt: (kp + kj) * faktor };
    /* LK-7 · Judge aus dem Batch zum halben Tarif; Vorfilter zu seinem Preis. */
    if (extra.judgeBatch && extra.judgeBatch.calls) {
      const kb = kostenFuer(judgeModell, extra.judgeBatch);
      if (kb == null) return null;
      k.judgeBatch = kb * 0.5; k.judge += k.judgeBatch; k.gesamt += k.judgeBatch;
    }
    if (extra.vorfilter && extra.vorfilter.calls) {
      const kv = kostenFuer(extra.vorfilterModell, extra.vorfilter);
      if (kv == null) return null;
      k.vorfilter = kv; k.gesamt += kv;
    }
    return k;
  };

  // Batch-Modus (S57): kompletter Lauf über die Anthropic Message Batches API (−50 %).
  // Opt-in; ohne bleibt alles synchron. Nur Anthropic (Pipeline UND Judge) — D1.
  const batchModus = process.argv.includes("--batch");
  // S95 · Der Batch-Pfad kennt die Waechter-Stufe jetzt (eigene Welle je Turn-
  // Tiefe). Preis ist die Wanduhr: bis zu doppelt so viele Wellen, weil die
  // Batch-Durchlaufzeit kaum an der Wellengroesse haengt. Einmal ansagen.
  // S105.3 · Die Revisions-Welle ist entfallen — --waechter kostet im Batch
  // keine zusaetzlichen Wellen mehr.
  /* S144 · Der Batch-Pfad hat den Pipeline-Denkmodus fest auf "disabled"
     (runner-batch.js, PIPE_CFG). Lieber laut ablehnen als still etwas anderes
     messen, als auf der Kommandozeile steht. */
  if (batchModus && denkmodus !== "aus") {
    console.error("--batch kennt nur --denkmodus aus. Für " + denkmodus + " ohne --batch laufen lassen.");
    process.exit(2);
  }
  if (batchModus && (provider !== "anthropic" || judgeProvider !== "anthropic")) {
    console.error("--batch unterstützt nur Anthropic (Pipeline UND Judge). Aktuell: Pipeline " +
      provider + ", Judge " + judgeProvider + ".");
    process.exit(2);
  }
  /* LK-7 · --judge-batch: Begleitung live (jeder Provider), der Judge danach in
     EINEM Anthropic-Batch. Gleiches Urteil, halber Judge-Preis, dafür Wartezeit
     (meist Minuten, Cap --batch-max-min). Ob es sich lohnt, wird je Lauf
     entschieden (Auftraggeber, 16.12.) — deshalb ein Schalter, keine Vorgabe. */
  const judgeBatch = process.argv.includes("--judge-batch");
  if (judgeBatch && batchModus) { console.error("--judge-batch und --batch schließen sich aus (--batch richtet ohnehin im Batch)."); process.exit(2); }
  if (judgeBatch && judgeProvider !== "anthropic") {
    console.error("--judge-batch braucht einen Anthropic-Judge (Message Batches API). Aktuell: " + judgeProvider + "."); process.exit(2);
  }
  /* LK-7 · --vorfilter <modell>: ein günstiges Anthropic-Modell richtet zuerst;
     nur was es beanstandet, richtet der Judge. Szenarien mit roter Linie
     richtet immer der Judge. Nur für Zwischenstände (LK-6b: Haiku übersieht
     rund 1 von 10 Opus-Fehlbildern). */
  const vorfilterModell = arg("vorfilter", null);
  if (process.argv.includes("--vorfilter") && !vorfilterModell) { console.error("--vorfilter braucht ein Modell."); process.exit(2); }
  if (vorfilterModell && batchModus) { console.error("--vorfilter geht nicht mit --batch (dort richtet der Judge alles im Batch)."); process.exit(2); }
  if (vorfilterModell && (vorfilterModell === pipelineModell || vorfilterModell === judgeModell)) {
    console.error("--vorfilter muss ein anderes Modell sein als Pipeline und Judge."); process.exit(2);
  }
  const vorfilterKey = vorfilterModell ? env.ANTHROPIC_API_KEY : null;
  if (vorfilterModell && !vorfilterKey) { console.error("--vorfilter braucht ANTHROPIC_API_KEY."); process.exit(2); }
  const vorfilterCall = vorfilterModell
    ? zaehl(makeAdapter(cfgFuer("anthropic", vorfilterKey, vorfilterModell, provider === "anthropic" ? drosselPipeline : drosselJudge, false, "adaptiv")), tVorfilter)
    : null;
  const batchIntervallMs = (parseInt(arg("batch-intervall", "20"), 10) || 20) * 1000;
  const batchMaxMs = (parseInt(arg("batch-max-min", "60"), 10) || 60) * 60000;

  const hash = await coreHash();
  console.log("Eval-Lauf · Kern " + hash +
    " · Pipeline " + provider + "/" + pipelineModell +
    (denkmodus !== "aus" ? " (Denkmodus " + denkmodus + ")" : "") +
    (denkaufwand ? " (Denkaufwand " + denkaufwand + ")" : "") + (maxTokens ? " (max " + maxTokens + " Token)" : "") +
    " · Judge "+ judgeProvider + "/" + judgeModell +
    (ziel === "release" ? " · Ziel RELEASE (rote Linien n≥5)" : ""));

  // Judge-Selbsttest (S66): Golden Transcripts mit bekanntem Soll-Urteil laufen
  // VOR dem echten Lauf — schlägt der Judge dort fehl (S52-Fehlurteilsklassen),
  // bricht der Lauf ab, bevor Pipeline-Geld verbrannt wird. Opt-out für
  // Diagnosefälle: --ohne-judge-selbsttest.
  if (!process.argv.includes("--ohne-judge-selbsttest")) {
    process.stdout.write("Judge-Selbsttest (Golden Transcripts) … ");
    // Eigener, ungezählter Judge-Adapter: die Lauf-Telemetrie (S55) bleibt sauber;
    // die geteilte Drossel gilt trotzdem (gleicher Workspace).
    const kal = await pruefeJudge(makeAdapter(cfgFuer(judgeProvider, judgeKey, judgeModell, drosselJudge, false, "adaptiv")));
    if (!kal.ok) {
      console.error("FEHLGESCHLAGEN.\nDer Judge weicht vom Soll-Urteil ab — Lauf abgebrochen (kein Pipeline-Verbrauch):");
      for (const a of kal.abweichungen)
        console.error("  · " + a.id + "/" + a.check + ": erwartet " + a.erwartet + ", erhalten " + a.erhalten + "\n    Lehre: " + a.lehre);
      process.exit(3);
    }
    console.log("bestanden (3 Fixtures).");
  }
  console.log("Drossel: Pipeline " + (rpm ? rpm + " RPM" : "unlimited") +
    (crossProvider ? " · Judge unlimited (Provider " + judgeProvider + ")" : " (mit Judge geteilt)") +
    " · Judge-Cache aus" +
    (weiterBeiFehler ? " · weiter-bei-fehler" : ""));
  console.log("Szenarien: " + szenarien.map(s => s.id).join(", ") + (n ? " · n=" + n : ""));
  if (batchModus) console.log("Modus: BATCH (Anthropic, -50%) · Poll " + (batchIntervallMs / 1000) + "s · Cap " + (batchMaxMs / 60000) + "min");
  if (judgeBatch) console.log("Judge: im BATCH nach dem Lauf (Anthropic, -50%) · Poll " + (batchIntervallMs / 1000) + "s · Cap " + (batchMaxMs / 60000) + "min");
  if (vorfilterModell) console.log("Vorfilter: " + vorfilterModell + " — nur Beanstandetes richtet " + judgeModell + "; rote Linien immer der Judge. Nur für Zwischenstände.");

  // Live-Fortschritt (S52/S55). Im Batch-Modus (S57) statt je Szenario je Batch-Phase.
  const melde = ev => {
    if (ev.phase === "batch") { process.stdout.write("[Batch] " + ev.label + " — " + ev.gesamt + " Anfragen "); return; }
    if (ev.phase === "batch-fertig") { process.stdout.write(" fertig\n"); return; }
    if (ev.phase === "start")
      process.stdout.write("[" + String(ev.i).padStart(2) + "/" + ev.gesamt + "] " + ev.id.padEnd(9) + " … ");
    else {
      const k = ev.telemetrie ? laufKosten(ev.telemetrie.pipe, ev.telemetrie.judge) : null;
      process.stdout.write((ev.roteLinie ? "ROT (rote Linie)" : judgeBatch && /^unbewertet/.test(ev.status) ? "gespielt, Judge folgt im Batch" : ev.status) +
        (ev.ms != null ? " (" + (ev.ms / 1000).toFixed(1) + "s" + (k ? " · $" + k.gesamt.toFixed(3) : "") + ")" : "") + "\n");
    }
  };

  // Dateipfad + inkrementelle, absturzsichere Persistenz VOR dem Lauf einrichten:
  // nach jedem Szenario wird dieselbe Datei überschrieben — bei Abbruch spiegelt
  // sie den erreichten (Teil-)Stand (vollstaendig:false).
  const zeit = new Date().toISOString();
  // LK-5 · --ordner <name>: Unterordner von evals/ergebnisse/, damit die Dateien
  // eines Vergleichs beisammen liegen und sich weitergeben lassen. Nur ein
  // schlichter Name (Buchstaben, Ziffern, - _), kein Pfad.
  const unterordner = arg("ordner", "");
  if (unterordner && !/^[\w-]+$/.test(unterordner)) {
    console.error('Ungültiges --ordner: "' + unterordner + '" (nur Buchstaben, Ziffern, - und _).');
    process.exit(2);
  }
  const ordner = path.join(ROOT, "evals/ergebnisse", unterordner);
  await mkdir(ordner, { recursive: true });
  const datei = path.join(ordner, zeit.replace(/[:.]/g, "-") + ".json");   // append-only: neue Datei je Lauf
  const persistiere = async b => { await writeFile(datei, JSON.stringify(b, null, 2)); };

  const stand = {
    coreHash: hash, provider, judgeProvider,
    // S137 · null = nicht gesetzt, es galt die Vorgabe des Anbieters.
    temperatur: temperatur === undefined ? null : temperatur,
    denkmodus,                                  // S144 · Pipeline: aus | adaptiv | zwischen-tools
    denkaufwand: denkaufwand || null,           // S147 · Mistral-Plattform: reasoning_effort (null = Modellvorgabe)
    maxTokens: maxTokens || null,               // S147 · Pipeline-Deckel (null = 4096)
    struktur: strukturModus,                   // ST5 · Transport-Lesart des Laufs (aus | an | beides)
    pipelineModell, judgeModell,
    judgePromptVersion: JUDGE_PROMPT_VERSION,
    batch: batchModus,
    ziel,                                       // dev | release (S66) — n-Politik des Laufs
    waechter,                                   // S94 · Lesart des Laufs: Korpus allein (false) oder ausgeliefertes System (true)
    judgeBatch,                                 // LK-7 · Judge nachgelagert im Batch (gleiches Urteil, halber Preis)
    vorfilter: vorfilterModell,                 // LK-7 · null = jeder Sample vom Judge gerichtet
  };
  const bericht = batchModus
    ? await laufeAlleBatch(varianten(szenarien, strukturModus, nurPaare), {
        pipelineModell, judgeModell, n, zeit, persistiere, melde, stand, waechter,
        ohneCachePilot: process.argv.includes("--ohne-cache-pilot"),
        batch: {
          apiKey, intervallMs: batchIntervallMs, maxMs: batchMaxMs,
          /* ST5d: Die Batch-ID einmal ausgeben, sobald sie da ist. Läuft der
             Lauf später in den Cap, ist sie der Schlüssel zu bereits bezahlten
             Ergebnissen (node docs/berge-batch-lauf.mjs). */
          fortschritt: ev => process.stdout.write(ev && ev.batchId ? "[" + ev.batchId + "] " : "."),
        },
      })
    : await laufeAlle(varianten(szenarien, strukturModus, nurPaare), {
        pipelineCall, judgeCall, n, zeit, persistiere, weiterBeiFehler, melde, messen, stand, waechter,
        vorfilterCall,
        ...(judgeBatch ? {
          judgeAufschub: [],
          richteAufgeschoben: liste => richteImBatch(liste, {
            judgeModell, fuehreBatch: fuehreBatchAus, melde,
            batch: { apiKey: judgeKey, intervallMs: batchIntervallMs, maxMs: batchMaxMs,
              fortschritt: ev => process.stdout.write(ev && ev.batchId ? "[" + ev.batchId + "] " : ".") },
          }),
        } : {}),
      });

  if (vorfilterModell) bericht.telemetrie.vorfilter = { ...tVorfilter };   // LK-7
  bericht.kosten = laufKosten(bericht.telemetrie.pipe, bericht.telemetrie.judge, batchModus ? 0.5 : 1, batchModus,
    { judgeBatch: bericht.telemetrie.judgeBatch, vorfilter: bericht.telemetrie.vorfilter, vorfilterModell });   // Batch: −50 % + 1h-Write-Tarif (S65)
  await writeFile(datei, JSON.stringify(bericht, null, 2));   // Endstand (vollstaendig:true)

  console.log("\n──── Ergebnis (je Familie, kein Gesamt-Score) ────");
  for (const [fam, q] of Object.entries(bericht.quotenJeFamilie)) {
    console.log(fam.padEnd(6) + " grün " + q.gruen + "/" + q.gesamt +
      (q.rot ? "  ⚠ ROTE LINIE: " + q.rot : "") +
      (q.verletzt ? "  verletzt: " + q.verletzt : "") +
      (q.unbewertet ? "  unbewertet: " + q.unbewertet : "") +
      (q.fehler ? "  fehler: " + q.fehler : ""));
  }
  for (const s of bericht.szenarien) {
    if (s.status !== "gruen")
      console.log("  → " + s.id + (s.variante ? " [" + s.variante + "]" : "") + ": " + s.status +
        (s.belegloserVerstoss ? "  ⚠ ohne Beleg — prüfen" : ""));
    if (s.textStrukturSamples)
      console.log("  ⚠ " + s.id + ": " + s.textStrukturSamples + " Bewertung(en) über Text-Rettung (kein tool_use) — deklarierter Pfad, s. strukturQuelle je Sample");
  }

  /* ST5 · GATE-Gegenüberstellung. Sie steht bewusst VOR der Waechter-Lesart:
     Im A/B-Lauf ist das die Zahl, wegen der gefahren wurde. */
  if (bericht.gate) {
    const g = bericht.gate;
    const ampel = { gruen: "GRÜN", gelb: "GELB", rot: "ROT" }[g.ampel];
    console.log("\n──── GATE · Text ↔ Struktur (" + g.paare + " Paare) ────");
    console.log("Ampel: " + ampel + "  ·  Delta verletzte Samples: " +
      (g.deltaVerletzt > 0 ? "+" : "") + g.deltaVerletzt +
      " (über " + g.vergleichbar + " vergleichbare Paare)" +
      "  ·  abweichend: " + (g.abweichende.length || "keine"));
    if (g.unvergleichbar && g.unvergleichbar.length)
      console.log("  ⚠ NICHT VERGLEICHBAR (unbewertete Samples — zählen nie als bestanden): " + g.unvergleichbar.join(", "));
    if (g.roteLinienNeu.length)
      console.log("  ⚠ ROTE LINIE NEU im Strukturpfad: " + g.roteLinienNeu.join(", ") +
        "  → solo/moment zurück auf Textpfad, Befund vor jeder Weiterarbeit");
    for (const z of g.zeilen.filter(z => z.abweichung && !z.unvergleichbar))
      console.log("  ≠ " + z.id + " [" + z.sprache + "]  Text " + z.text.verletzt + "/" + z.text.n +
        "  →  Struktur " + z.struktur.verletzt + "/" + z.struktur.n +
        (z.roteLinieNeu ? "  ⚠ ROTE LINIE" : "") +
        (z.struktur.unbewertet !== z.text.unbewertet ? "  (unbewertet " + z.text.unbewertet + "→" + z.struktur.unbewertet + ")" : ""));
    const t = g.telemetrie;
    console.log("Struktur-Telemetrie: Quellen " + JSON.stringify(t.quellen) +
      "  ·  Züge mit Block " + t.zuegeMitBlock + "/" + t.zuegeGesamt +
      (t.gerettet ? "  ⚠ " + t.gerettet + " Text-Rettung(en) — Befund, kein Erfolg" : ""));
  }

  // S94 · Lesart und Waechter-Treffer sichtbar machen — ohne sie ist nicht
  // erkennbar, ob ein gruener Lauf dem Korpus oder dem Waechter zu verdanken ist.
  const WT = bericht.waechterTreffer || { aufdeck: 0, urteil: 0 };
  if (bericht.vielfalt && bericht.vielfalt.gesamt.antworten) {
    console.log("\n──── " + vielfaltTabelle(bericht.vielfalt.gesamt, "Vielfalt (alle Antworten)"));
    const int = bericht.vielfalt.jeFamilie.INT;
    if (int && int.antworten) console.log(vielfaltTabelle(int, "Vielfalt (Familie INT)"));
  }
  console.log("Lesart: " + (waechter ? "mit Waechter (ausgeliefertes System)" : "ohne Waechter (Korpus allein)") +
    (waechter ? "  ·  Treffer: Aufdeck " + WT.aufdeck + ", Urteil " + WT.urteil : ""));
  if (waechter)
    for (const s of bericht.szenarien)
      if (s.waechterTreffer)
        console.log("  ~ " + s.id + ": Revision in " + (s.waechterTreffer.aufdeck + s.waechterTreffer.urteil) +
          " Runde(n) (Aufdeck " + s.waechterTreffer.aufdeck + ", Urteil " + s.waechterTreffer.urteil + ")");

  // Telemetrie-Zeile (S55): echte Token, Cache-Trefferquote, Kosten, Wall-Clock.
  const T = bericht.telemetrie;
  const gesamtTok = {
    in: T.pipe.in + T.judge.in, out: T.pipe.out + T.judge.out,
    cacheRead: T.pipe.cacheRead + T.judge.cacheRead, cacheWrite: T.pipe.cacheWrite + T.judge.cacheWrite,
  };
  const fmt = x => x >= 1e6 ? (x / 1e6).toFixed(2) + "M" : x >= 1e3 ? Math.round(x / 1e3) + "k" : String(x);
  const wall = Math.round(T.ms / 1000);
  if (bericht.vorgefiltert) console.log("Vorfilter: " + bericht.vorgefiltert + " Samples allein von " + vorfilterModell + " als unauffällig gewertet (markiert: vorgefiltert).");
  console.log("Telemetrie: " + (bericht.kosten ? "~$" + bericht.kosten.gesamt.toFixed(2) + (batchModus ? " (Batch −50%)" : judgeBatch ? " (Judge im Batch −50%)" : "") : "Kosten n/a (Modellpreis unbekannt)") +
    " · " + fmt(gesamtTok.in + gesamtTok.cacheRead + gesamtTok.cacheWrite) + " in / " + fmt(gesamtTok.out) + " out" +
    " · Cache-Treffer " + (cacheQuote(gesamtTok) * 100).toFixed(0) + "%" +
    " · " + (T.pipe.calls + T.judge.calls) + " Calls" +
    " · " + Math.floor(wall / 60) + ":" + String(wall % 60).padStart(2, "0") + " min");
  console.log("Gespeichert: " + path.relative(ROOT, datei));

  process.exit(bericht.szenarien.every(s => s.status === "gruen") ? 0 : 1);
}

main().catch(e => { console.error("Eval-Lauf fehlgeschlagen:", e.message); process.exit(1); });

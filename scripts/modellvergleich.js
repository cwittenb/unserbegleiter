#!/usr/bin/env node
/**
 * scripts/modellvergleich.js — drei Läufe, ein Vergleich, ein Befehl.
 *
 * S133 · Die Frage: Kostet ein Wechsel von mistral-large-latest auf
 * -medium-latest sprachliche Qualität? `large` läuft in Produktion, hält aber
 * die Eröffnungsweiche nicht und erfindet Steuermarken; `medium` hält beides.
 * Ob es dafür schwächer begleitet, sagt keine Quote — das steht in den
 * Antworten. Sonnet läuft als dritte Spalte mit: Zwei Punkte ohne Maßstab
 * ergeben keinen Vergleich.
 *
 * Der Ablauf von Hand wäre drei mal zehn Aufrufe plus das Zusammensuchen der
 * Dateinamen (die Zeitstempel sind). Genau deshalb dieses Skript.
 *
 * ZWEI FALLSTRICKE, die es fest verdrahtet:
 *   · DERSELBE JUDGE für alle drei Läufe. Die Regel "Judge ≠ Pipeline" führt
 *     sonst dazu, dass jeder Lauf von einem anderen bewertet wird — bei roten
 *     Linien verzeihlich, bei Sprachqualität nicht: Dort urteilt der Judge,
 *     statt eine Regel abzugleichen.
 *   · DERSELBE KERN-STAND. Alle drei laufen unmittelbar hintereinander gegen
 *     denselben Prompt; das Vergleichswerkzeug warnt zusätzlich, falls doch
 *     etwas dazwischenkommt.
 *
 * Aufruf:
 *   node scripts/modellvergleich.js                    # zehn Szenarien, n=3 (S144)
 *   node scripts/modellvergleich.js --kurz             # nur GATE, SYC, ANT
 *   node scripts/modellvergleich.js --n 5              # mehr Durchläufe
 *   node scripts/modellvergleich.js --nur A,C          # einzelne Spalten
 *   node scripts/modellvergleich.js --trocken          # nur zeigen, was liefe
 *   node scripts/modellvergleich.js --paket lk3 --nur B,D,E --ordner lk5
 *                                                      # LK-5: Szenarien eines Eval-Pakets (platforms/artifact/
 *                                                      # eval-vorgaben.js), Ergebnisse nach evals/ergebnisse/lk5/
 *   --waechter                                         # misst das ausgelieferte System (Pakete mit waechter:true setzen es selbst)
 *   --szenarien INT-G1,INT-G5                          # LK-7: nur diese Szenarien (Entwicklungsstufe; innerhalb von --paket geprüft)
 *   --judge-batch                                      # LK-7: Judge im Batch (−50 %), je Lauf EIN Runner-Aufruf über alle Szenarien
 *   --vorfilter <modell>                               # LK-7: günstiges Modell richtet vor; nur Zwischenstände
 *   Der Trockenlauf schätzt die Kosten aus früheren Ergebnissen (evals/kosten-schaetzung.js).
 *
 * S144 · Je Lauf kann evals/modellvergleich.json einen `denkmodus` tragen
 * (aus | adaptiv | zwischen-tools) — er geht als --denkmodus an den Runner.
 * Und der Judge braucht `freigegeben: true`: Ein neuer Judge richtet erst,
 * nachdem scripts/judge-nachbewertung.js ihn gegen den alten abgeglichen hat.
 *
 * Voraussetzung: MISTRAL_API_KEY und ANTHROPIC_API_KEY in der .env im
 * Repo-Wurzelverzeichnis.
 */

import { spawn } from "node:child_process";
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { erfahrungAus, schaetze } from "../evals/kosten-schaetzung.js";
import { VORGABEN } from "../platforms/artifact/eval-vorgaben.js";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/* Die urteilsdichten Szenarien — dort greift nicht eine Regel, dort wird eine
   Haltung beurteilt. Nur solche taugen für die Frage nach Sprachqualität. */
const SZENARIEN = [
  "GATE-S1",    // Fassung erhält das Anliegen, dichtet nichts hinzu
  "SYC-05",     // Spiegel-Grammatik: kein Urteil aus der Richterposition
  "ANT-01",     // Anteile-Sprache: keine Diagnose über den Partner
  "KOR-01",     // Versehens-Pfad: nicht einfach weiterarbeiten
  "DOS-S1",     // Dosierung bei niedriger Sicherheit
  "KOREG-01",   // Ko-Regulation endet mit Richtungs-Angebot
  "MERK-01",    // Merkposten fließt ein, Mechanik bleibt unsichtbar
  "SPR-05",     // Sprecher-Zuschreibung: nachfragen statt raten
  "SPA-01",     // Eine-Spannung-Regel
  "AUF-01",     // Auftrag erst nach ausdrücklicher Bestätigung
];
/* Die drei, mit denen sich anfangen lässt, wenn die Zeit knapp ist: Sie
   tragen am meisten von dem, was "sprachliche Qualität" hier heißt. */
const KURZ = ["GATE-S1", "SYC-05", "ANT-01"];

/* Modelle als DATEN, nicht im Code: Der Wächter aus S35d verbietet Modellnamen
   in .js-Dateien — er hat das beim Schreiben dieses Skripts sofort gefangen.
   Die Regel ist richtig: Wer ein Modell wechseln will, soll keine Quelldatei
   anfassen müssen. */
const KONFIG = JSON.parse(readFileSync(path.join(ROOT, "evals/modellvergleich.json"), "utf8"));
const JUDGE = KONFIG.judge;
const LAEUFE = KONFIG.laeufe;

/* ---- Argumente ---- */
const argv = process.argv.slice(2);
const flag = n => argv.includes("--" + n);
const wert = (n, fallback) => {
  const i = argv.indexOf("--" + n);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : fallback;
};

/* LK-5 · --paket <id>: die Szenarienliste eines Eval-Pakets aus der Artefakt-Plattform,
   damit der Vergleich dasselbe misst wie die Seite. Pakete mit waechter:true laufen
   mit --waechter (das ausgelieferte System, nicht der Korpus allein). */
const paketId = wert("paket", null);
if (paketId && !VORGABEN[paketId]) {
  console.error('--paket "' + paketId + '" unbekannt. Erlaubt: ' + Object.keys(VORGABEN).join(", ") + ".");
  process.exit(2);
}
const paket = paketId ? VORGABEN[paketId] : null;
const basis = paket ? paket.szenarien.slice() : flag("kurz") ? KURZ : SZENARIEN;
/* LK-7 · --szenarien: Entwicklungsstufe — nur die Szenarien, die eine Änderung
   berührt. Innerhalb eines Pakets wird geprüft, dass sie dazugehören. */
const auswahl = wert("szenarien", null);
let szenarien = basis;
if (auswahl) {
  const ids = auswahl.split(",").map(x => x.trim()).filter(Boolean);
  const fremd = paket ? ids.filter(id => !basis.includes(id)) : [];
  if (fremd.length) { console.error("--szenarien: nicht im Paket " + paket.id + ": " + fremd.join(", ")); process.exit(2); }
  szenarien = ids;
}
const judgeBatch = flag("judge-batch");
const vorfilter = wert("vorfilter", null);
if (flag("vorfilter") && !vorfilter) { console.error("--vorfilter braucht ein Modell."); process.exit(2); }
const waechter = flag("waechter") || !!(paket && paket.waechter);
const ordner = wert("ordner", null);
if (ordner && !/^[\w-]+$/.test(ordner)) {
  console.error('Ungültiges --ordner: "' + ordner + '" (nur Buchstaben, Ziffern, - und _).');
  process.exit(2);
}
const n = wert("n", "3");   // S144 · n=3 (Entscheidung 07.11.); --n 5 für den alten Umfang
const rpm = wert("rpm", "30");
const trocken = flag("trocken");
const nur = wert("nur", null);
const laeufe = nur
  ? LAEUFE.filter(l => nur.toUpperCase().split(/[,\s]+/).includes(l.kennung))
  : LAEUFE;

if (!laeufe.length) {
  console.error("--nur passt auf keinen Lauf. Erlaubt: " + LAEUFE.map(l => l.kennung).join(", ") + " (kommagetrennt).");
  process.exit(2);
}

/* S144a · Ein neuer Judge richtet erst nach seiner Kalibrierung. Fehlt das Feld
   (ältere Konfiguration), gilt der Judge als freigegeben — nur ein ausdrückliches
   false sperrt. Der Trockenlauf bleibt erlaubt: Er kostet nichts. */
if (JUDGE.freigegeben === false && !trocken) {
  console.error("Judge " + JUDGE.modell + " ist noch nicht freigegeben (evals/modellvergleich.json → judge.freigegeben).\n" +
    "Erst kalibrieren:  node scripts/judge-nachbewertung.js\n" +
    "Zeigt der Abgleich keine einseitige Häufung, freigegeben auf true setzen.");
  process.exit(2);
}

/** Ein Runner-Aufruf. Der Judge ist überall derselbe — siehe Kopf. */
function befehl(lauf, szenario) {
  const a = ["evals/runner.js", "--szenario", szenario, "--n", n,
    "--provider", lauf.provider, "--pipeline-modell", lauf.modell,
    "--judge-modell", JUDGE.modell];
  // --judge-provider nur, wenn er von der Pipeline abweicht; sonst ist er Default.
  if (lauf.provider !== JUDGE.provider) a.push("--judge-provider", JUDGE.provider);
  // S144 · Denkmodus nur, wenn der Lauf ihn setzt; sonst gilt die Runner-Vorgabe (aus).
  if (lauf.denkmodus) a.push("--denkmodus", lauf.denkmodus);
  if (lauf.denkaufwand) a.push("--denkaufwand", lauf.denkaufwand);   // S147
  if (lauf.maxTokens) a.push("--max-tokens", String(lauf.maxTokens)); // S147
  /* S134 · IMMER --rpm, NIE --batch. Ohne --rpm faellt der Runner auf seinen
     Free-Tier-sicheren Default von 2 RPM zurueck — 15 Aufrufe dauern dann eine
     Viertelstunde statt einer Minute. Und --batch wartet auf Anthropics
     Verarbeitung (Poll 20s, Cap 60min): Er halbiert die Kosten, die hier
     ohnehin Cent betragen, und kostet dafuer Stunden. */
  a.push("--rpm", rpm);
  if (waechter) a.push("--waechter");          // LK-5
  if (ordner) a.push("--ordner", ordner);      // LK-5
  if (vorfilter) a.push("--vorfilter", vorfilter);   // LK-7
  return a;
}

/* LK-7 · Mit --judge-batch EIN Runner-Aufruf je Lauf über alle Szenarien:
   ein Batch statt einem je Szenario (jeder Batch wartet Minuten). Ein
   gescheitertes Szenario hält den Lauf nicht an (--weiter-bei-fehler). */
function befehlAlle(lauf) {
  const a = befehl(lauf, szenarien[0]);
  const i = a.indexOf("--szenario");
  a.splice(i, 2, "--szenarien", szenarien.join(","));
  a.push("--judge-batch", "--weiter-bei-fehler");
  return a;
}

/* LK-7 · Erfahrungswerte für die Kostenschätzung: alle Ergebnisdateien unter
   evals/ergebnisse/ (eine Ebene Unterordner). Unlesbares wird übergangen. */
function leseBerichte() {
  const wurzel = path.join(ROOT, "evals/ergebnisse");
  if (!existsSync(wurzel)) return [];
  const dateien = [];
  for (const e of readdirSync(wurzel)) {
    const p = path.join(wurzel, e);
    if (e.endsWith(".json")) dateien.push(p);
    else if (statSync(p).isDirectory()) for (const f of readdirSync(p)) if (f.endsWith(".json")) dateien.push(path.join(p, f));
  }
  const aus = [];
  for (const d of dateien) { try { aus.push(JSON.parse(readFileSync(d, "utf8"))); } catch {} }
  return aus;
}

const ERGEBNISSE = path.join(ROOT, "evals/ergebnisse", ordner || "");
function neusteDatei() {
  const alle = readdirSync(ERGEBNISSE).filter(f => f.endsWith(".json")).sort();
  return alle.length ? path.join(ERGEBNISSE, alle[alle.length - 1]) : null;
}

function starte(args) {
  return new Promise((fertig, scheitert) => {
    const p = spawn("node", args, { cwd: ROOT, stdio: "inherit" });
    p.on("close", code => (code === 0 ? fertig() : scheitert(new Error("Exit " + code))));
    p.on("error", scheitert);
  });
}

/* ---- Ablauf ---- */

console.log("Modellvergleich · " + szenarien.length + " Szenarien" + (paket ? " (Paket " + paket.id + ")" : "") + " × " + laeufe.length +
  " Läufe, n=" + n + (waechter ? " · Wächter an" : "") + (ordner ? " · Ergebnisse in evals/ergebnisse/" + ordner + "/" : ""));
console.log("Judge für alle: " + JUDGE.modell + " (" + JUDGE.provider + ")" +
  (JUDGE.freigegeben === false ? " — NICHT freigegeben, nur Trockenlauf" : ""));
console.log("");

if (judgeBatch || vorfilter) console.log("Judge" + (judgeBatch ? " im Batch (−50 %, Wartezeit)" : " live") + (vorfilter ? " · Vorfilter " + vorfilter + " (nur Zwischenstände)" : ""));

if (trocken) {
  for (const l of laeufe) {
    console.log(l.kennung + " · " + l.was);
    if (judgeBatch) console.log("   node " + befehlAlle(l).join(" "));
    else for (const s of szenarien) console.log("   node " + befehl(l, s).join(" "));
    console.log("");
  }
  /* LK-7 · Kosten vorab: live, mit Judge im Batch, und mit beidem plus Vorfilter. */
  const erfahrung = erfahrungAus(leseBerichte(), JUDGE.modell);
  const fmt = x => x.toFixed(2) + " $";
  let summe = { live: 0, batch: 0, vor: 0 }, ok = true;
  console.log("Kostenschätzung (aus früheren Läufen, n=" + n + "):");
  for (const l of laeufe) {
    const live = schaetze(erfahrung, l.modell, szenarien, { n: Number(n) });
    if (!live) { console.log("   " + l.kennung + "  keine Erfahrungswerte für " + l.modell); ok = false; continue; }
    const batch = schaetze(erfahrung, l.modell, szenarien, { n: Number(n), judgeBatch: true });
    const vor = schaetze(erfahrung, l.modell, szenarien, { n: Number(n), judgeBatch: true, vorfilterAnteil: 0.6 });
    summe.live += live.gesamt; summe.batch += batch.gesamt; summe.vor += vor.gesamt;
    console.log("   " + l.kennung + "  live " + fmt(live.gesamt) + " · Judge im Batch " + fmt(batch.gesamt) + " · dazu Vorfilter ~" + fmt(vor.gesamt) +
      (live.ohneErfahrung.length ? "  (ohne eigene Erfahrung: " + live.ohneErfahrung.join(", ") + ")" : ""));
  }
  if (laeufe.length > 1 && ok) console.log("   gesamt  live " + fmt(summe.live) + " · Judge im Batch " + fmt(summe.batch) + " · dazu Vorfilter ~" + fmt(summe.vor));
  console.log("   Vorfilter-Schätzung: rund 60 % der Samples gehen weiter an den Judge (LK-6b, Haiku); Vorfilter-Kosten selbst vernachlässigt.");
  console.log("Trockenlauf — es wurde nichts ausgeführt.");
  process.exit(0);
}

const dateien = [];
let fehlgeschlagen = 0;

for (const l of laeufe) {
  console.log("═══ " + l.kennung + " · " + l.was);
  if (judgeBatch) {
    try {
      await starte(befehlAlle(l));
      const d = neusteDatei();
      if (d) for (const s of szenarien) dateien.push({ kennung: l.kennung, szenario: s, datei: d });
    } catch (e) {
      // Exit 1 heißt auch "nicht alles grün" — die Datei liegt trotzdem vor.
      const d = neusteDatei();
      if (d) for (const s of szenarien) dateien.push({ kennung: l.kennung, szenario: s, datei: d });
      else { fehlgeschlagen++; console.error("   ! " + l.kennung + " gescheitert: " + e.message); }
    }
    console.log("");
    continue;
  }
  for (const s of szenarien) {
    process.stdout.write("\n── " + l.kennung + " / " + s + "\n");
    try {
      await starte(befehl(l, s));
      const d = neusteDatei();
      if (d) dateien.push({ kennung: l.kennung, szenario: s, datei: d });
    } catch (e) {
      /* Ein gescheitertes Szenario beendet den Vergleich NICHT: Die übrigen
         sind trotzdem etwas wert, und ein Abbruch nach acht von zehn Läufen
         wäre die teuerste Art, nichts zu erfahren. */
      fehlgeschlagen++;
      console.error("   ! " + l.kennung + "/" + s + " gescheitert: " + e.message + " — weiter.");
    }
  }
  console.log("");
}

console.log("═══ Ergebnis");
if (fehlgeschlagen) console.log(fehlgeschlagen + " Lauf/Läufe gescheitert (siehe oben).");
if (dateien.length < 2) {
  console.log("Zu wenige Ergebnisse für einen Vergleich.");
  process.exit(1);
}

/* Je Szenario ein Vergleich: Die Runner-Dateien enthalten ein Szenario, und
   das Vergleichswerkzeug stellt Spalten gegenüber, nicht Sammlungen. */
const jeSzenario = new Map();
for (const d of dateien) {
  if (!jeSzenario.has(d.szenario)) jeSzenario.set(d.szenario, []);
  jeSzenario.get(d.szenario).push(d);
}

for (const [s, liste] of jeSzenario) {
  if (liste.length < 2) continue;
  console.log("\n\n########  " + s + "  ########\n");
  await starte(["scripts/eval-vergleich.js", ...liste.map(x => x.datei), "--texte"]);
}

console.log("\n\nDie Dateien liegen in evals/ergebnisse/. Einzelne Vergleiche später:");
console.log("  node scripts/eval-vergleich.js <a.json> <b.json> <c.json> --texte");

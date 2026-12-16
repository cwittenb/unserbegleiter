// LK-7 · Kostenschätzung VOR einem Lauf, aus Erfahrungswerten.
//
// Ein voller Vergleichslauf kostete bis LK-6 rund 15 $; ob ein Lauf das wert
// ist, soll vor dem Start klar sein, nicht danach. Die Schätzung liest die
// Token-Telemetrie früherer Ergebnisse (evals/ergebnisse/, auch Unterordner)
// je Pipeline-Modell und Szenario und rechnet sie mit den heutigen Preisen
// (preise.json) hoch. Keine Erfahrung für ein Paar → Mittel des Modells über
// alle Szenarien; keine für das Modell → nicht schätzbar (null), nie geraten.
// Reine Funktionen; das Lesen der Dateien macht der Aufrufer.

import { kostenFuer } from "./preise.js";

const leer = () => ({ pipe: 0, judge: 0, samples: 0 });

/** Erfahrungswerte: Map("<modell>|<szenario>") → {pipe, judge, samples} in $ (voller Tarif). */
export function erfahrungAus(berichte, judgeModell) {
  const e = new Map();
  for (const b of berichte || []) {
    const st = (b && b.stand) || {};
    if (!st.pipelineModell) continue;
    for (const r of b.szenarien || []) {
      const t = r.telemetrie; const n = (r.samples || []).length;
      if (!t || !t.pipe || !n) continue;
      const kp = kostenFuer(st.pipelineModell, t.pipe, { langlebig: !!st.batch });
      // Judge zum Preis des KÜNFTIGEN Judges (gleiche Token, anderes Modell möglich).
      const jt = { in: (t.judge?.in || 0) + (t.judgeBatch?.in || 0), out: (t.judge?.out || 0) + (t.judgeBatch?.out || 0) };
      const kj = kostenFuer(judgeModell || st.judgeModell, jt);
      if (kp == null || kj == null) continue;
      for (const key of [st.pipelineModell + "|" + r.id, st.pipelineModell + "|*"]) {
        const x = e.get(key) || leer();
        x.pipe += kp; x.judge += kj; x.samples += n; e.set(key, x);
      }
    }
  }
  return e;
}

/**
 * Schätzung je Lauf. opts: { n, judgeBatch, vorfilterAnteil } — vorfilterAnteil ist
 * der Anteil der Samples, die nach dem Vorfilter noch zum Judge gehen (LK-6b: ~0,6).
 * Rückgabe: { pipeline, judge, gesamt, ohneErfahrung:[szenario…] } oder null.
 */
export function schaetze(erfahrung, pipelineModell, szenarien, { n = 3, judgeBatch = false, vorfilterAnteil = null } = {}) {
  const modell = erfahrung.get(pipelineModell + "|*");
  if (!modell || !modell.samples) return null;
  let pipe = 0, judge = 0; const ohneErfahrung = [];
  for (const id of szenarien) {
    const x = erfahrung.get(pipelineModell + "|" + id);
    const q = x && x.samples ? x : (ohneErfahrung.push(id), modell);
    pipe += (q.pipe / q.samples) * n;
    judge += (q.judge / q.samples) * n;
  }
  if (vorfilterAnteil != null) judge *= vorfilterAnteil;
  if (judgeBatch) judge *= 0.5;
  return { pipeline: pipe, judge, gesamt: pipe + judge, ohneErfahrung };
}

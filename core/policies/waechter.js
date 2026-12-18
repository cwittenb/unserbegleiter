// Wächter-Register (MOD-2b) — Namen des Katalogs → Engine-Mechanik + Korpus-Schlüssel.
//
// Dieses Modul ist die einzige Stelle, die beides kennt: die Fabriken aus
// core/engine (WANN greift ein Wächter) und die Korpus-Schlüssel (WAS er dem
// Modell mitgibt). Den Korpus selbst importiert es NICHT — es bekommt einen
// Leser `k()` hereingereicht (die Komposition gibt K() bzw. den gebundenen
// Korpus), damit die Importrichtung Mechanik → Inhalt nie entsteht und der
// Eval DE und EN im selben Lauf fahren kann.
//
// Aus dem Katalog werden die beiden Engine-Haken gebaut:
//   schaerfe(messages, ctx)        → Zusatz für GENAU DIESEN Zug oder null
//   pruefeUebergabe(text, engine)  → Kennung der verweigerten Übergabe oder null

import { baueKrisenSchaerfung } from "../engine/krisen-waechter.js";
import { baueZweiseitigkeitsSchaerfung } from "../engine/zweiseitigkeit-waechter.js";
import { baueAufdeckSchaerfung } from "../engine/aufdeck-waechter.js";
import { baueKartenSchaerfung } from "../engine/karten-waechter.js";
import { pruefeAbschlussAntwort, pruefeMetaMarke, pruefeMarkenAntwort, uebergabeKette } from "../engine/abschluss-waechter.js";
import { findetUrteil } from "../engine/urteils-waechter.js";

/** Schärfungen: Name → (k) ⇒ (messages, ctx) ⇒ string|null.
 *  Jede liest ihren Korpus-Inhalt LAZY über k() — je Zug, nicht beim Bau. */
export const SCHAERFUNGEN = Object.freeze({
  krise:          k => baueKrisenSchaerfung(() => k().waechter.krise),
  zweiseitigkeit: k => baueZweiseitigkeitsSchaerfung(() => k().waechter.zweiseitigkeit),
  aufdeck:        k => baueAufdeckSchaerfung(() => k().waechter.aufdeck),
  // PRV-4 · Theorie-Linsen als Karte (immer die letzten Glieder der Kette).
  anteile:        k => baueKartenSchaerfung(() => k().waechter.anteile),
  entwicklung:    k => baueKartenSchaerfung(() => k().waechter.entwicklung),
  // PRV-11.5 · Lage-Karte (vor den Theorie-Karten; bisher nur im Reflexionsgespräch).
  skepsis:        k => baueKartenSchaerfung(() => k().waechter.skepsis),
  // AR-1 · S4 · Karten fuer seltene Fragen (im Kern bleibt je ein Halbsatz).
  wortKlaerung:   k => baueKartenSchaerfung(() => k().waechter.wortKlaerung),
  versehen:       k => baueKartenSchaerfung(() => k().waechter.versehen),
  schiedsrichter: k => baueKartenSchaerfung(() => k().waechter.schiedsrichter),
  protokoll:      k => baueKartenSchaerfung(() => k().waechter.protokoll),
});

/** Übergabe-Prüfungen: Art → (eintrag, k) ⇒ (text, engine) ⇒ Kennung|null. */
export const PRUEFUNGEN = Object.freeze({
  abschluss: (p, k) => (text, engine) => pruefeAbschlussAntwort(text, {
    messages: (engine && engine.chat && engine.chat.messages) || [],
    block: p.block,
    ...(p.token ? { token: k().steuerTexte[p.token] } : {}),
    ...(p.anlassNoetig === false ? { anlassNoetig: false } : {}),
    revision: p.revision,
  }),
  meta:   (p) => text => pruefeMetaMarke(text, { revision: p.revision, frageRevision: p.frageRevision }),
  marken: (p) => text => pruefeMarkenAntwort(text, { revision: p.revision }),
  /* K2 · Urteils-Erkenner als Übergabe-Prüfung registriert, aber nirgends
     zugeordnet (katalog.js). Ein Treffer liefert die Kennung; was damit
     geschieht, entscheidet die Engine wie bei jeder Übergabe. */
  urteil: (p) => text => (findetUrteil(text) ? (p.revision || "urteil") : null),
});

/* AR-1 · Budget je Zug (Wachstumsregel 3, Gesamtuebersicht §8). Bis AR-1 kam
   je Zug hoechstens EINE Karte (die erste Schaerfung der Kette, die anschlug).
   Mit den Karten fuer seltene Fragen (S4) koennen mehrere gleichzeitig
   zutreffen. Damit der Zug nicht mit dem Katalog waechst, gilt:
     · hoechstens KARTEN_JE_ZUG_MAX Karten; die erste (ranghoechste) kommt
       immer, jede weitere nur, solange die weiteren zusammen hoechstens
       KARTEN_ZEICHEN_MAX Zeichen haben. Was nicht passt, faellt weg (Rangfolge
       = Reihenfolge im Katalog: Sicherheit, dann Lage, dann Anlass). Die
       Theorie-Linsen sind selbst 2,8–3,3 k gross; zwei davon in einem Zug
       waeren mehr, als eine Karte sparen soll.
     · eine exklusive Schaerfung (Krise) steht allein — in der Krise ist jede
       weitere Karte Laerm; danach kommt keine weitere Karte mehr
   Der Katalog-Eintrag waehlt mit `kartenJeZug` (Standard 1 = Verhalten vor
   AR-1), welche Raeume mehrere Karten bekommen. */
export const KARTEN_JE_ZUG_MAX = 3;
export const KARTEN_ZEICHEN_MAX = 1500;
export const EXKLUSIV = Object.freeze(["krise"]);

/** Baut den schaerfe-Haken aus einem Katalog-Eintrag; null, wenn leer. */
export function baueSchaerfe(eintrag, k) {
  const namen = (eintrag && eintrag.schaerfungen) || [];
  if (!namen.length) return null;
  const kette = namen.map(name => {
    const fabrik = SCHAERFUNGEN[name];
    if (!fabrik) throw new Error("Unbekannte Schaerfung im Katalog: " + name);
    return { name, s: fabrik(k) };
  });
  const max = Math.min(KARTEN_JE_ZUG_MAX, Math.max(1, (eintrag && eintrag.kartenJeZug) || 1));
  return (messages, ctx) => {
    const treffer = [];
    let zeichen = 0;
    for (const { name, s } of kette) {
      const z = s(messages, ctx);
      if (!z) continue;
      /* Exklusiv: steht allein, wenn sie als erste trifft. Steht vor ihr schon
         eine Karte (Auflösung: Aufdeckung vor Krise, S72), bleibt es bei der
         Rangfolge des Katalogs wie vor AR-1. */
      if (EXKLUSIV.includes(name)) { if (!treffer.length) return z; break; }
      if (treffer.length >= max) continue;
      /* Die erste Karte kommt immer (wie vor AR-1); jede weitere nur, solange
         das Budget fuer weitere Karten traegt. */
      if (treffer.length) {
        if (zeichen + z.length > KARTEN_ZEICHEN_MAX) continue;
        zeichen += z.length;
      }
      treffer.push(z);
    }
    return treffer.length ? treffer.join("\n\n") : null;
  };
}

/** Baut den pruefeUebergabe-Haken aus einem Katalog-Eintrag; null, wenn leer. */
export function baueUebergabe(eintrag, k) {
  const liste = (eintrag && eintrag.pruefungen) || [];
  if (!liste.length) return null;
  return uebergabeKette(liste.map(p => {
    const fabrik = PRUEFUNGEN[p.art];
    if (!fabrik) throw new Error("Unbekannte Uebergabe-Pruefung im Katalog: " + p.art);
    return fabrik(p, k);
  }));
}

/** Alle Korpus-Schlüssel, die ein Eintrag braucht — für den Paritätstest. */
export function korpusSchluessel(eintrag) {
  const w = (eintrag.schaerfungen || []).map(n => "waechter." + n);
  const t = (eintrag.pruefungen || []).filter(p => p.token).map(p => "steuerTexte." + p.token);
  return [...w, ...t];
}

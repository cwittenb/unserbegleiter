# AB-1 · Abbau-Messung Live-Übersetzung

Plan: sprintplan-kleine-schritte-statt-router.md, Abschnitt 5 (freigegeben 28.12.: alle drei Varianten). Basis main 3937144 (mit TN-3, CA-1, AP-1). Dieser Sprint ändert keinen Prompt; die Varianten entstehen in Arbeitskopien.

## Varianten (scripts/ab1-varianten.mjs)

| Fassung | Inhalt | Kern moment DE | EN |
|---|---|---|---|
| V0 | main | 22 176 | 21 606 |
| V1 | Zeile Live-Übersetzung weg | 19 981 (−2 195) | 19 437 |
| V2 | Kurzform ohne zitierte Beispiele | 20 387 (−1 789) | 19 805 |
| V3 | voller Text als Karte bei Vorwurfsmuster (Fenster drei Nachrichten) | 19 981, Karte +2 267 im Anlass | 19 437 |

V3 trifft in UEB-01, INT-G2, G3, G4 und G7 (G7 als Fehltreffer: „Du wolltest ja nie“), nicht in G5 („Das sagst du seit Wochen“), G9, G1, G6. Das ist eine Eigenschaft der Karte und wird mitgemessen.

## Szenen

- Neu UEB-01 (DE/EN): Charakterurteil ohne Gegenwehr. Bisher traf keine Szene den Kernfall der Regel; ohne sie hätte die Messung einen Verlust nicht bemerken können.
- Paket ab1: UEB-01, INT-G2, G3, G4, G5, G9 (Übersetzung), INT-G1, G6, G7 (Kontrollen). APF-06 und APF-07 laufen nur auf V0 (Auftragsblock auf dem Endstand von AP-1).

## Rauschgrenze

V0 läuft zweimal. Ein Unterschied zum Mittel der beiden Läufe zählt ab dem Doppelten ihres Abstands, mindestens ab 3 von 45 Gesprächen (Plan: 3 von 40, jetzt neun statt acht Szenen).

## Befund an der Messseite

Die Eval-Seite von AP-1 gab dem Modell nur `content` weiter und ließ das Feld `regie` fallen. App-Karten kamen dort also nicht an, auf beiden Seiten gleich. Betroffen in AP-1: QZ-05 (Schiedsrichter-Karte), PROT-01 und der letzte Zug von MRV-03 (Protokoll-Karte). MRV-01, APF-01 bis APF-07, QZ-01 und INT-G2 haben keine Karte, die Entscheidung zu AP-1 stützt sich darauf und gilt weiter. Die Seite für AB-1 hängt die Karte wie der Provider an die letzte Nachricht; ohne diese Korrektur wäre V3 gleich V1 gewesen. Der Runner im Repo und die eingebaute Eval-Seite nutzen den Adapter und sind nicht betroffen.

## Stand

Suite grün (Struktur 3867, Worker 211, Mock-LLM 26, e2e 11). Eval-Seite mit Attrappe durchgespielt: 47 von 47 Gesprächen, Regel und Karte kommen in den richtigen Fassungen an. Lauf steht aus (620 Aufrufe bei n = 5), danach Blindlesen und Entscheidung.

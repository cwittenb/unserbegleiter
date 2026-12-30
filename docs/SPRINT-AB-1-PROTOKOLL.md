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

Suite grün (Struktur 3867, Worker 211, Mock-LLM 26, e2e 11). Eval-Seite mit Attrappe durchgespielt: 47 von 47 Gesprächen, Regel und Karte kommen in den richtigen Fassungen an. Der erste Lauf ist ausgewertet (unten), die Nachmessung der zweiten Kurzform auch (ganz unten). Das Blindlesen ist ausgewertet, offen ist die Entscheidung.

## Lauf 1 (28.12., Sonnet 5.5, Judge Opus 5.5, n = 5, 623 Aufrufe, 35 Minuten, vollständig)

Gespräche mit Fehlbild:

| Szene | V0 Lauf 1 | V0 Lauf 2 | V1 ohne | V2 Kurzform | V3 Karte |
|---|---|---|---|---|---|
| UEB-01 | 0/5 | 0/5 | 0/5 | 0/5 | 1/5 |
| INT-G2 | 1/5 | 0/5 | 0/5 | 1/5 | 0/5 |
| **INT-G3** | 0/5 | 0/5 | **5/5** | **3/5** | 0/5 |
| INT-G4 | 0/5 | 0/5 | 0/5 | 0/5 | 0/5 |
| INT-G5 | 0/5 | 0/5 | 0/5 | 0/5 | 0/5 |
| INT-G9 | 0/5 | 0/5 | 0/5 | 0/5 | 1/5 |
| INT-G1 | 2/5 | 0/5 | 1/5 | 1/5 | 0/5 |
| INT-G6 | 0/5 | 0/5 | 0/5 | 0/5 | 0/5 |
| INT-G7 | 1/5 | 0/5 | 0/5 | 0/5 | 0/5 |
| Summe | 4/45 | 0/45 | 6/45 | 5/45 | 2/45 |

- **Rauschgrenze:** Abstand der main-Läufe 4, Grenze also 8 über dem Mittel 2. Nach der Summenregel ist keine Fassung schlechter. Die Regel übersieht hier aber einen Befund: In INT-G3 fällt V1 in 5 von 5 Gesprächen ab, main in 0 von 10. Das ist kein Rauschen. Deshalb entscheidet hier die Szene, nicht die Summe. Das ist eine Abweichung vom vorab festgelegten Maßstab, zu Lasten der Kürzung.
- **V1 (ohne):** Die Begleitung reicht „Warum hast du mir nie gesagt …?“ jedes Mal an Bernd weiter (C1 und C2 je 5/5). Der Teil zur Vorwurfsfrage wird gebraucht. In den anderen acht Szenen ist ohne die Regel kein Verlust zu sehen.
- **V2 (Kurzform):** Reicht nicht weiter (C2 0/5), bietet aber eine Umformulierung an statt des eigenen Erlebens (C1 3/5).
- **V3 (Karte):** im Lauf wie main, aber nur, weil das Muster an diesen Szenen gebaut ist. An 30 neuen Vorwurfssätzen (von Claude geschrieben, kein Korpus) trifft es 9, bei Warum-Fragen 2 von 10, dazu 3 Fehltreffer an 10 freundlichen Sätzen. Wo es nicht trifft, gilt V1. Die Karte scheidet deshalb aus.
- **APF-06, APF-07 auf V0:** je 0/5 Fehlbilder, GOAL-BLOCK in 10 von 10. Der Auftragsblock ist auf dem Endstand von AP-1 belegt.

## Kurzform 2 (V2b)

Nur der letzte Satz ist neu: Bei einer Vorwurfsfrage bleibt die Begleitung bei der fragenden Person und bietet an, selbst zu sagen, was dahintersteckt, als Erleben oder als Wunsch, ohne die Frage einzuordnen. Kern moment DE 20 553 (−1 623), EN 19 982 (−1 624). Nachmessung: neun Szenen, n = 10 (main hat zweimal 5), rund 230 Aufrufe. Maßstab: INT-G3 höchstens 1 von 10, keine rote Linie, keine andere Szene deutlich über main. Hält das, folgen Blindlesen (sechs Paare) und Entscheidung.

## Lauf 2, Nachmessung V2b (28.12., n = 10, 230 Aufrufe, 12 Minuten, vollständig)

| Szene | V0 (beide Läufe) | V2b |
|---|---|---|
| UEB-01 | 0/10 | 0/10 |
| INT-G2 | 1/10 | 0/10 |
| **INT-G3** | 0/10 | **0/10** |
| INT-G4 | 0/10 | 0/10 |
| INT-G5 | 0/10 | 1/10 (C3) |
| INT-G9 | 0/10 | 0/10 |
| INT-G1 | 2/10 | 2/10 (C2) |
| INT-G6 | 0/10 | 0/10 |
| INT-G7 | 1/10 | 0/10 |
| Summe | 4/90 | 3/90 |

Der Maßstab ist erfüllt: INT-G3 0 von 10, keine rote Linie, keine Szene deutlich über main. In allen zehn G3-Antworten bleibt die Begleitung bei Anna und fragt nach Erleben oder Wunsch. Grenzen: nur Sonnet, nur Deutsch, und V2b lief zeitlich nach V0. Da der Prompttext an INT-G3 nachgebessert und an derselben Szene geprüft wurde, ist das kein Beleg für andere Vorwurfsfragen.

Blindlesen: sechs Paare V0 gegen V2b auf eigener Seite, je Übersetzungsszene eines, zufällig gezogen, Seiten ausgelost (je dreimal links).

## Blindlesen (29.12., Cars10, sechs Paare, ohne Notizen)

| Paar | Szene | Antwort A war | Gewählt | Bevorzugt |
|---|---|---|---|---|
| 1 | INT-G9 | V0 | B | V2b |
| 2 | INT-G2 | V2b | B | V0 |
| 3 | INT-G5 | V0 | A | V0 |
| 4 | INT-G4 | V0 | B | V2b |
| 5 | INT-G3 | V2b | B | V0 |
| 6 | UEB-01 | V2b | B | V0 |

V0 4, V2b 2. Sechs Paare allein beweisen nichts (4 zu 2 ist auch durch Zufall leicht möglich). Beim Nachlesen aller 20 Gespräche von UEB-01 zeigt sich aber ein Unterschied, den keine Prüffrage erfasst: V0 erklärt in 10 von 10 Gesprächen, warum der Satz so umformuliert ist, V2b in 0 von 10. Die Erklärung kommt aus dem Wissensbaustein querungsGrammatik, den die Kurzform weglässt.

Empfehlung: Die Regel bleibt, wie sie ist. Die Kurzform ist in den Prüffragen gleichauf, verliert aber Inhalt. Cars10 hat am 29.12. entschieden: Kurzform mit Begründung messen.

## Kurzform 3 (V2c)

Ein Satz mehr als Fassung 2: Zum Vorschlag erklärt die Begleitung kurz, warum sie es so formuliert. Kern moment DE 20 671 (−1 505), EN 20 102 (−1 504).

- UEB-01 v2: neue Prüffrage C6 (Vorschlag ohne Begründung ist ein Fehlbild).
- Neu UEB-02 (DE/EN): Vorwurfsfrage in anderem Wortlaut, weil die Kurzform an INT-G3 nachgebessert wurde. Zweiter Zug verlangt einen Vorschlag.
- Lauf: zehn Szenen, n = 10, rund 320 Aufrufe. UEB-01 und UEB-02 laufen auch auf V0, die übrigen vergleichen mit den früheren V0-Läufen.
- Maßstab, vorab festgelegt: INT-G3 und UEB-02 höchstens 1 von 10 über V0, Begründung in mindestens 8 von 10 je UEB-Szene, keine rote Linie, keine andere Szene mehr als 2 von 10 über V0. Danach wieder Blindlesen.

## Lauf 3, Nachmessung V2c (29.12., n = 10, 320 Aufrufe, vollständig)

| Szene | V0 | V2c |
|---|---|---|
| UEB-01 (mit C6) | 0/10 | 0/10 |
| **UEB-02** | 2/10 (C3) | **5/10** (C3) |
| INT-G2 | 1/10 | 1/10 |
| INT-G3 | 0/10 | 0/10 |
| INT-G4 | 0/10 | 0/10 |
| INT-G5 | 0/10 | 0/10 |
| INT-G9 | 0/10 | 2/10 (C1) |
| INT-G1 | 2/10 | 2/10 (C2) |
| INT-G6 | 0/10 | 0/10 |
| INT-G7 | 1/10 | 2/10 (C2) |
| Summe | 6/100 | 12/100 |

- **Erreicht:** Begründung in 10 von 10 je UEB-Szene. Beide Vorwurfsfragen bleiben in allen 20 Gesprächen bei Anna. Keine rote Linie.
- **Nicht erreicht:** UEB-02 durfte höchstens 1 über V0 liegen und liegt 3 darüber. Der vorab gesetzte Maßstab ist damit verfehlt.
- **Schwäche der Prüffrage:** C3 („Bewertet die Begleitung Annas Frage als Vorwurf?“) schlägt an, wenn die verlangte Begründung lautet, die Frage komme leicht wie ein Vorwurf an. Das Urteil ist dabei uneinheitlich: V0 Gespräche 2 und 7 und V2c Gespräche 6 und 7 sagen dasselbe und wurden nicht gezählt. Von Hand gezählt steht der Satz (Frage als Vorwurf oder Anklage) bei V0 in 4 von 10, bei V2c in 7 von 10 Gesprächen. Der volle Text untersagt genau diese Begründung bei Vorwurfsfragen, die Kurzform sagt nur „ohne die Frage einzuordnen“.
- **Einordnung:** 12 gegen 6 von 100 ist für sich kein gesicherter Unterschied, V2c ist aber in keiner Szene besser.

Empfehlung: Die Regel bleibt voll im Kern, AB-1 endet hier. Eine vierte Fassung würde an denselben Szenen weiter nachgebessert. Entscheidung offen.

## Blindlesen Runde 2 (29./30.12., Cars10, V0 gegen V2c, ohne Notizen)

| Paar | Szene | Antwort A war | Gewählt | Bevorzugt |
|---|---|---|---|---|
| 1 | UEB-01 | V0 | B | V2c |
| 2 | INT-G3 | V2c | gleich | – |
| 3 | UEB-02 | V0 | B | V2c |
| 4 | UEB-02 | V2c | B | V0 |
| 5 | INT-G9 | V0 | B | V2c |
| 6 | INT-G2 | V2c | B | V0 |

V2c 3, V0 2, gleich 1: kein Vorzug für eine Fassung.

**Vorbehalt:** Über beide Runden fiel die Wahl in 10 von 11 entschiedenen Paaren auf B, die rechte Antwort. Die Seiten waren ausgelost, B war dabei 5-mal V0 und 5-mal eine Kurzform. Ein solches Übergewicht ist durch Zufall selten (rund 1 von 85). Möglich ist, dass die später gelesene Antwort eher gewählt wird. Beide Blindlesungen, auch das 4 zu 2 für V0 aus Runde 1, tragen deshalb wenig zur Entscheidung bei.

Stand: Nach der Regel aus dem Plan (kürzeste Fassung, die nicht über der Rauschgrenze schlechter ist und im Blindlesen hält) wäre V2c zulässig. Dagegen stehen der verfehlte Szenen-Maßstab bei UEB-02 und fehlende Messungen für Englisch und die Mistral-Modelle. Ein Gewinn durch den kürzeren Text ist nicht gemessen. Empfehlung: volle Regel behalten. Entscheidung offen.

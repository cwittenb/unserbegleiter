# Sprint LK-9 · Fassung 7 verdichten · Protokoll

**Stand:** 17.12.2026 · Basis main eb09990 (Kompass Fassung 7)

## Anlass
Rückfrage Cars10 (17.12.): +1 216 Zeichen für eine kleine Nachbesserung sind viel. Verlauf moment DE: vor LK-3 35 324 · Fassung 4 36 641 · Fassung 5 37 034 · Fassung 6 37 391 · Fassung 7 38 607. Ziel: höchstens die Größe von Fassung 6, ohne neue Regel und ohne eine Regel aus Fassung 7 zu streichen.

## Sprintplan (Schritte)
1. Die sieben neuen Kompass-Sätze und die drei Zusätze der Qualitätszeit knapper fassen. Prüfbar: Tests f7/m8.
2. Doppeltes und reine Begründungen in älteren Stellen der Qualitätszeit kürzen. Prüfbar: Suite, Sperrklinke.
3. Maße, Golden, Build, Patch auf frischem Klon.

## Ergebnis
| | Fassung 6 | Fassung 7 | Fassung 7 verdichtet |
|---|---|---|---|
| moment DE | 37 391 | 38 607 | **37 382** |
| moment EN | 36 259 | 37 415 | **36 170** |

Kern 8f9d93dd392f98cf → 010ecf2eff1ae446. Suite 3884 grün, 1 rot (eingangs-frage, schon auf main rot).

## Was gekürzt wurde
**Fassung-7-Regeln, kürzer gefasst (Inhalt bleibt):** Körperfrage nur bei unklarem Gefühl · keine Sicht als richtig oder unbegründet markiert, danach ein Anschluss · bei ihr bleiben, solange sich etwas bewegt · bei klarem Gefühl eher zum Dahinterliegenden oder zum Wunsch · Gefühl und indirekt Anklingendes als Angebot benennen, Beispiele in der Frage · keine Zeugin aus dem Kontext · je Sicht ein eigener Satz · keine Bilanz der Entwicklung · vor dem Einstieg fragen, ob es passt.

**Entfallen, weil doppelt:**
- Kompass, Ich-Sicht: Klammer „auch nicht, was jemand will" (steht im selben Satz schon als „das Bedürfnis oder der Wunsch, den du aus ihren Worten liest").
- LEITPRINZIPIEN: „produktive Reibung und Stille gehören den beiden" (steht in der MODERATION als „Reibung aushalten / Schweigen aushalten"); „Der nonverbale Kanal fehlt dir" in EINHOLEN OHNE CUES (steht zwei Sätze davor).
- Aufdeckung, RÜCKMELDUNG: Begründung der fragefreien Marken-Nachricht (steht unter ZWEI SCHRITTE); der Satz zur Differenz ist mit dem folgenden zusammengezogen.

**Entfallen, weil nur Begründung oder Beispiel:**
- Rollenzusatz „Ort der Übersicht und Konvergenz, die ohne menschlichen Therapeuten ins System gewandert ist".
- Kompass: „wird es genährt, hat dein Zug getragen"; Bedürfnis-Klammern je auf einen Begriff gekürzt.
- Balancing: der Beispielsatz („ich höre gerade viel von …").
- Eskalation: „‚Not' fängt auch den, der mauert", „ohne Vereinbarung wäre die Pause ein Abbruch durch die Hintertür".
- Agenda: „vor dem Warmwerden … wo nichts mehr landet" → „nicht an Anfang oder Ende".

## Risiko und Gegenprobe
Die Kürzungen in Aufdeckung (Marke) und Eskalation treffen gemessene Stellen. Gegenprobe gegen Fassung 6: auf der Seite „Eval Kompass" (Sonnet, alle 17) und im Repo für GLM:
`node scripts/modellvergleich.js --paket lk3 --nur D --n 3 --ordner lk9 --judge-batch`
Zu beobachten: MRV-01 C4/C5 (Marke), MRV-03, PROT-02, G2, G5, G8.

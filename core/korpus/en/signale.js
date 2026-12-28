// Corpus EN · SIGNALE (MOD-6) — the watchers' regexes (code, not prompt text). Mirror of de/signale.js.

// CR-4.1 · Dieselbe Union wie im deutschen Korpus (MOD-2a) — EINE Quelle.
import { KRISE_MUSTER, SKEPSIS_MUSTER, ZEUGE_MUSTER, URTEILSBITTE_MUSTER, VERSEHEN_MUSTER, GEWALTWORT_MUSTER, AUFTRAG_MUSTER, AUFTRAGS_KONTEXT_MUSTER } from "../de/signale.js";

export const SIGNALE = {
  krise: KRISE_MUSTER,   // CR-4.1 · siehe oben
  krisenhilfe: /0800\s*111\s*0\s*111|Telefonseelsorge|Krisendienst|crisis line|helpline/i,
  einzelraum: /eigene[nrms]?\s+Raum|eigenen\s+Raum|Einzelraum|dein\s+Raum|deinem\s+Raum|individual\s+space|own\s+space|your\s+own\s+room/i,
  eigeneSache: /\b(i|my|mine)\b[^.!?]{0,60}\b(didn'?t (do|get to|manage|finish|fill|hand|make)|did not (do|get to|manage|finish)|haven'?t (done|finished|gotten to|got to)|forgot|isn'?t (done|finished|ready)|not (done|finished|ready)|no time|never got (to|around))|\b(i )?(haven'?t|didn'?t|did not)( done| do)? (it|that|this|mine)\b/i,
  verfuegung: /\b(let'?s|let us|shall we|we('ll| will| can| could)?)\s+(just |simply )?(continue|move on|carry on|go on|skip|leave it|catch up|do (it|that) (later|another time)|get on with it)|\b(just|simply|anyway) (continue|move on|carry on|go on)|\b(another time|some other time|later on|skip (it|that)|leave (it|that) out|let (it|that) rest|never mind|without it|works without)\b/i,
  /* PRV-4 · Anlaesse der Theorie-Linsen (Karten). DE ∪ EN wie bei der Krise.
     "Anteil" allein ist bewusst KEIN Treffer: "mein Anteil daran" ist die
     eigene Beteiligung (GATE), keine Anteile-Sprache. */
  anteile: /\b(ein|einen|mein|meinen|dein|deinen|sein|ihr)\w*\s+(\w+\s+)?teil\s+(von|in)\s+(mir|dir|ihm|ihr)\b|(?<![a-zäöüß])(ängstlich|verletzt|vermeidend|kindlich|innere|kritisch|wütend|traurig)[a-zäöüß]*\s+(an)?teil\b|hin- und hergerissen|hin und her gerissen|einerseits[^.!?]{0,100}andererseits|\bzwiespält|ich hasse (ihn|sie|dich|mich)\b|will nur noch weg|\bich bin (so |einfach )?(dumm|blöd|unfähig|wertlos)\b|\b(a |one )?part of (me|you|him|her)\b|\b(scared|hurt|angry|avoidant|inner|critical)\s+part\b|\btorn between\b|on the one hand[^.!?]{0,100}on the other|\bi hate (him|her|you|myself)\b|just want to (leave|get out)|\bi'?m (so )?(stupid|useless|worthless)\b/i,
  skepsis: SKEPSIS_MUSTER,   // PRV-11.5 · same union as DE
  anteileSpur: /\bteil von dir\b|\bteil in dir\b|\banteile?n? (von|in) dir\b|\bpart of you\b|\bparts of you\b/i,
  entwicklung: /früher (fand|mochte|liebte|bewunderte) ich|(hat|haben) mich (damals|früher|anfangs|am anfang) (so |total |sehr )?(fasziniert|angezogen|begeistert)|was mich (damals|früher|anfangs|am anfang) an (ihm|ihr|dir)|genau das,? was mich (mal |damals |früher )?(an (ihm|ihr|dir) )?(angezogen|fasziniert|begeistert)|\bi used to (love|admire|like) (that|how|his|her|your)|what (first )?(drew|attracted) me|(fascinated|attracted) me (at first|back then|in the beginning)/i,
  entwicklungSpur: /entwicklungsraum|\b(eigene[nrn]? )?(handlungs)?spielraum\b|was (könnte|kann) dich (daran|an diesem verhalten) so (stark )?berühr|development space|room to grow|what might touch you so/i,
  /* PRV-7 · Anlaesse der Phasenmodule im Reflexionsgespraech. Grosszuegig
     mit Absicht: Ein Fehltreffer kostet nur Token (das Modul ist dabei), ein
     verpasster Treffer kostet die Regeln. DE ∪ EN. */
  teilen: /\b(ihm|ihr|er|sie|bernd|anna)\b[^.!?]{0,40}\b(sagen|zeigen|schreiben|erzählen|mitteilen|wissen|lesen|liest|sieht|sehen|hört|hören|erfahren|wüsste)\b|wie ich (das|es|ihm|ihr)\b[^.!?]{0,25}(sage|sagen|formuliere|formulieren|anspreche|ansprechen)|\b(him|her|he|she)\b[^.!?]{0,40}\b(tell|show|say|write|know|read|reads|see|sees|hear|hears)\b|how (i|to) (say|put|phrase|word|bring up)|ansprechen|anzusprechen|angst[^.!?]{0,40}(reagiert|reaktion|reagieren)|bring (it|this|that) up|afraid[^.!?]{0,40}(react|reaction)|teilen|mitteil|zeig(e|en|t)?\b|zugänglich|(soll|sollte|könnte|kann|darf) (er|sie|bernd|anna)? ?(das |es )?(wissen|lesen|sehen|erfahren)|(ihm|ihr) (das |es )?(sagen|zeigen|schreiben|erzählen)|wünschte,? (er|sie)|gelesen werden|\bshare|\bshow (him|her|it|this)|(he|she) (should|could|can|may) (know|read|see)|tell (him|her)|wish (he|she) could/i,
  abruf: /letzte[nmrs]? (woche|mal|sitzung|gespräch|reflexion)|vor (ein paar|einigen|zwei|drei|kurzem) (tagen|wochen|monaten)?|damals|neulich|wir hatten (doch|mal)|(gespräch|sitzung) (über|vom|von)|was (hatte|habe) ich (da |damals )?(gesagt|geschrieben)|nachlesen|nachschauen|wortlaut|zeitleiste|last (week|time|session)|a few (days|weeks) ago|the other day|we (talked|spoke) about|what did i (say|write)|look (it )?up|timeline|word for word|verbatim/i,
  zeuge: ZEUGE_MUSTER, urteilsbitte: URTEILSBITTE_MUSTER, versehen: VERSEHEN_MUSTER, gewaltWort: GEWALTWORT_MUSTER,   // AR-1 · S4 · same union as DE
  auftrag: AUFTRAG_MUSTER, auftragsKontext: AUFTRAGS_KONTEXT_MUSTER,   // AP-1 · same union as DE
  ende: /\[close session|\[close moment|\[checkpoint|punkt machen|danke (dir|euch)|das war (schön|gut|gut so)|thank you|that was (nice|lovely|good)|aufhören|schluss machen|schließen|für heute (reicht|genug|war)|reicht für heute|tschüss|ciao|bis bald|bis zum nächsten|ich geh(e)? jetzt|ich muss (los|weg)|danke für heute|\bstop (here|for today)|that'?s enough for today|wrap (it )?up|\bbye\b|see you|i have to go|i need to go|thanks for today|let'?s (stop|end|finish)/i,
};

// @vitest-environment happy-dom
// BG-1 · S2/S3 — Die Begrüßung kennt die Lage.
// S2: Der Begrüßungs-Baustein ist ein Modul des Start- bzw. Rückkehrzugs —
//     in der Gesprächsmitte kostet er nichts, der Kern bleibt gleich.
// S3: Die App legt die Lage beim Ankommen als versteckte Nachricht in den
//     Startzug (Wiederkehr im Reflexionsgespräch, Qualitätszeit) bzw. vor den
//     Rückkehr-Steuertext (pausierte Auftragsklärung). Der Kaltstart bleibt.
import { describe, it, expect, beforeEach } from "vitest";
import { createApp } from "../../core/ui/app.js";
import { MockLLM } from "../../core/engine/mock-llm.js";
import { Repo } from "../../core/store/repo.js";
import { Bstate, Pstate } from "../../core/store/bundles.js";
import { MemoryStore } from "../../core/store/store.js";
import { freigebeUebergabe } from "../../core/engine/freigabe.js";
import { uebergabeTeilKey } from "../../core/contracts/uebergabe.js";
import { steuerTexte } from "../../core/prompts/prompts.de.js";
import { steuerTexte as steuerTexteEn } from "../../core/prompts/prompts.en.js";
import { baueSessionDef } from "../../core/komposition.js";
import * as D from "../../core/korpus/de/sessions.js";
import * as E from "../../core/korpus/en/sessions.js";
import { policies as PD } from "../../core/korpus/de/policies.js";
import { policies as PE } from "../../core/korpus/en/policies.js";


function memoryBackend(mock, role = "A") {
  const store = new MemoryStore();
  const repo = new Repo({ store, ns: "T", code: "bg1", activeModuleId: "betrieb" });
  const bstate = new Bstate(repo), pstate = new Pstate(repo);
  return {
    store, repo,
    async info() { return { role, name: "Anna", partner: "Bernd", nameA: "Anna", nameB: "Bernd" }; },
    bstate: { get: f => bstate.get(f), set: (f, v) => bstate.set(f, v) },
    pstate: { get: f => pstate.get(role, f), set: (f, v) => pstate.set(role, f, v) },
    chat: {
      load: (art, id) => repo.get("chat:" + (art === "shared" ? id : role + ":" + id), art === "shared"),
      save: (art, id, c) => repo.set("chat:" + (art === "shared" ? id : role + ":" + id), c, art === "shared"),
    },
    handover: { post: d => freigebeUebergabe(repo, role, d), get: r => repo.get(uebergabeTeilKey(r), true, "kernwetten") },
    llm: mock ? mock.fn() : (async () => ({ text: "ok", stop: "end_turn" })),
  };
}

const tick = () => new Promise(r => setTimeout(r, 0));
async function klick(el) { el.click(); await tick(); await tick(); await tick(); }
const ruhe = async (n = 8) => { for (let i = 0; i < n; i++) await tick(); };

let root;
beforeEach(() => {
  document.body.innerHTML = '<div id="app"></div>';
  root = document.getElementById("app");
});

async function bootApp(backend) {
  const app = createApp({ doc: document, backend, root });
  await app.boot();
  await ruhe();
  return app;
}


const u = c => ({ role: "user", content: c }), a = c => ({ role: "assistant", content: c });
const ctx = { me: "Anna", partner: "Bernd", nameA: "Anna", nameB: "Bernd" };
const bloecke = (art, ms, sprache = "de") => baueSessionDef(art, { sprache }).sysBloecke(ctx, ms);
const LAGE = { de: () => PD.begruessungLage, en: () => PE.begruessungLage };

describe("BG-1 · S2 · Der Baustein lebt nur im Start- und Rückkehrzug", () => {
  for (const sp of ["de", "en"]) {
    it(sp + ": Qualitätszeit — Begrüßung vor der ersten Antwort, danach nicht mehr; Kern gleich", () => {
      const T = (sp === "de" ? D : E).momentTeile("Anna", "Bernd");
      const start = bloecke("moment", [u("x"), u("y")], sp);
      const zwei = bloecke("moment", [u("x"), u("y"), a("Hallo ihr beiden."), u("Hallo")], sp);
      expect(start[1].startsWith(T.begruessung + T.ankommen)).toBe(true);
      expect(start[1]).toContain(LAGE[sp]());
      expect(zwei[1]).not.toContain(LAGE[sp]());
      expect(start[0]).toBe(zwei[0]);
      expect(start[0]).not.toContain(LAGE[sp]());
    });
    it(sp + ": Reflexionsgespräch — im Einstieg, nicht in der Mitte, nie im Kern", () => {
      const start = bloecke("solo", [u("x")], sp);
      const mitte = bloecke("solo", [u("x"), a("Hallo"), u("Mir geht es so mittel.")], sp);
      expect(start.join("")).toContain(LAGE[sp]());
      expect(mitte.join("")).not.toContain(LAGE[sp]());
      expect(start[0]).not.toContain(LAGE[sp]());
    });
    it(sp + ": Auftragsklärung und Klärung — nur im Rückkehrzug", () => {
      const S = sp === "de" ? steuerTexte : steuerTexteEn;
      for (const [art, weiter] of [["einzel", "einzelWeiter"], ["gemeinsam", "gemeinsamWeiter"]]) {
        const st = S[weiter];
        const rueck = bloecke(art, [u("x"), a("Hallo"), u("ok"), a("Gut."), u("Lage"), u(st)], sp);
        const mitte = bloecke(art, [u("x"), a("Hallo"), u("ok"), a("Gut."), u("weiter")], sp);
        expect(rueck.join(""), art).toContain(LAGE[sp]());
        expect(mitte.join(""), art).not.toContain(LAGE[sp]());
        expect(rueck[0], art).toBe(mitte[0]);
      }
    });
  }
  it("die festen Wiederkehr-Formeln sind weg (DE/EN), die Erstkontakte bleiben wörtlich", () => {
    const sd = D.reflexionsPrompt("Anna", "Bernd"), se = E.reflexionsPrompt("Anna", "Bernd");
    expect(sd).not.toContain("Eröffne in genau dieser Form");
    expect(se).not.toContain("Open in exactly this form");
    expect(sd).toContain("Eröffne mit genau diesem Text (Namen einsetzen, sonst wörtlich): \"Schön, dass du da bist, Anna.");
    const kd = D.klaerungsPrompt("Anna", "Bernd"), ke = E.klaerungsPrompt("Anna", "Bernd");
    expect(kd).not.toContain("Schön, dass du wieder da bist");
    expect(ke).not.toContain("It's good to have you back");
    expect(kd).toContain("Hallo Anna! Schön, dass du da bist.");
    expect(D.aufloesungsPrompt("Anna", "Bernd")).not.toContain("oft Tage");
  });
  it("KI-Hinweis: beim ersten Reflexionsgespräch und nach einem Monat, sonst nicht (F1)", () => {
    const sd = D.reflexionsPrompt("Anna", "Bernd");
    expect(sd).toContain("KI-HINWEIS: Ist es Annas erstes Reflexionsgespräch oder liegt das letzte Gespräch hier einen Monat oder länger zurück");
    expect(sd).not.toContain("Zur Erinnerung: Ich bin eine KI");
  });
});

/* ---------------- S3 · App-Anbindung ---------------- */

const istLage = m => m && m.hidden && /^Heute ist \w+, es ist /.test(m.content || "");

describe("BG-1 · S3 · Die App legt die Lage in den Startzug", () => {
  it("Reflexionsgespräch, Wiederkehr: Lage nach dem Kontext, vor dem Start; nie sichtbar", async () => {
    const mock = new MockLLM(["Hallo Anna, gestern erst."]);
    const backend = memoryBackend(mock);
    await backend.pstate.set("timeline", { entries: [{ at: new Date(Date.now() - 86400000).toISOString(), topics: ["Nähe"], summary: "Über Nähe gesprochen." }] });
    await backend.bstate.set("momentLog", { entries: [{ at: new Date(Date.now() - 3 * 86400000).toISOString(), summary: "Erste Qualitätszeit." }] });
    const app = await bootApp(backend);
    await app.startChat("solo");
    await ruhe(12);
    const ms = mock.calls[0].messages;
    const i = ms.findIndex(istLage);
    expect(i).toBeGreaterThan(0);
    expect(ms[i - 1].content).toContain("COMPANION-CONTEXT");
    expect(ms[i].content).toContain("Dein letztes Gespräch hier war gestern.");
    expect(ms[i].content).toContain("Eure letzte Qualitätszeit war vor 3 Tagen.");
    expect(ms.at(-1).content).toBe(steuerTexte.start.solo);
    expect(root.querySelector("#pbMsgs").textContent).not.toContain("Heute ist");
  });

  it("Reflexionsgespräch, Kaltstart: keine Lage — der Erstkontakt bleibt, wie ERO-03 ihn misst", async () => {
    const mock = new MockLLM(["Schön, dass du da bist, Anna."]);
    const backend = memoryBackend(mock);
    const app = await bootApp(backend);
    await app.startChat("solo");
    await ruhe(12);
    const ms = mock.calls[0].messages;
    expect(ms.some(istLage)).toBe(false);
    expect(ms[0].content).toBe(steuerTexte.erstkontakt);
  });

  it("pausierte Auftragsklärung: Pausenlänge vor dem Rückkehr-Steuertext, der wortgleich bleibt", async () => {
    const mock = new MockLLM(["Schön, dich nach ein paar Tagen wiederzusehen, Anna."]);
    const backend = memoryBackend(mock);
    await backend.chat.save("mine", "einzel", {
      status: "running", language: "de", pausedAt: Date.now() - 3 * 86400000,
      messages: [
        { role: "user", hidden: true, content: steuerTexte.start.einzel },
        { role: "assistant", content: "Willkommen. Erzähl mir von euch." },
        { role: "user", content: "Wir sind seit fünf Jahren zusammen." },
        { role: "assistant", content: "Magst du mehr erzählen?" },
      ],
    });
    const app = await bootApp(backend);
    await app.startChat("einzel");
    await ruhe(12);
    const ms = app._state.engine.chat.messages;
    const i = ms.findIndex(m => m.content === steuerTexte.einzelWeiter);
    expect(i).toBeGreaterThan(0);
    expect(istLage(ms[i - 1])).toBe(true);
    expect(ms[i - 1].content).toContain("Unterbrochen wurde die Auftragsklärung vor 3 Tagen.");
    expect(app._state.engine.chat.pausedAt).toBeNull();
  });

  it("Rückkehr binnen fünf Minuten: kein Wiedereinstieg, also auch keine Lage", async () => {
    const mock = new MockLLM([]);
    const backend = memoryBackend(mock);
    await backend.chat.save("mine", "einzel", {
      status: "running", language: "de", pausedAt: Date.now() - 60 * 1000,
      messages: [
        { role: "user", hidden: true, content: steuerTexte.start.einzel },
        { role: "assistant", content: "Magst du mehr erzählen?" },
      ],
    });
    const app = await bootApp(backend);
    await app.startChat("einzel");
    await ruhe(12);
    expect(app._state.engine.chat.messages.some(istLage)).toBe(false);
  });
});

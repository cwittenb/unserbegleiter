// @vitest-environment happy-dom
// AR-1 · S5 · Sprecher-Umschalter in den geteilten Räumen (Setup wie ui.spec.js).

import { describe, it, expect, beforeEach } from "vitest";
import { createApp } from "../../core/ui/app.js";
import { MockLLM } from "../../core/engine/mock-llm.js";
import { Repo } from "../../core/store/repo.js";
import { Bstate, Pstate } from "../../core/store/bundles.js";
import { MemoryStore } from "../../core/store/store.js";
import { freigebeUebergabe } from "../../core/engine/freigabe.js";

function memoryBackend(mock, role = "A") {
  const store = new MemoryStore();
  const repo = new Repo({ store, ns: "T", code: "ui", activeModuleId: "betrieb" });
  const bstate = new Bstate(repo);
  const pstate = new Pstate(repo);
  return {
    store,
    async info() {
      return { role, name: role === "A" ? "Anna" : "Bernd", partner: role === "A" ? "Bernd" : "Anna", nameA: "Anna", nameB: "Bernd" };
    },
    bstate: { get: f => bstate.get(f), set: (f, v) => bstate.set(f, v) },
    pstate: { get: f => pstate.get(role, f), set: (f, v) => pstate.set(role, f, v) },
    chat: {
      load: (art, id) => repo.get("chat:" + (art === "shared" ? id : role + ":" + id), art === "shared"),
      save: (art, id, c) => repo.set("chat:" + (art === "shared" ? id : role + ":" + id), c, art === "shared"),
    },
    handover: { post: d => freigebeUebergabe(repo, role, d), get: () => null },
    llm: mock.fn(),
  };
}

const tick = () => new Promise(r => setTimeout(r, 0));
async function klick(el) { el.click(); await tick(); await tick(); await tick(); }

let root;
beforeEach(() => {
  document.body.innerHTML = '<div id="app"></div>';
  root = document.getElementById("app");
});

import { mitSprecher, hatPraefix, sprecherName } from "../../core/ui/sprecher.js";

describe("AR-1 · S5 · Präfix", () => {
  it("setzt Name, beide Namen oder lässt ein getipptes Präfix stehen", () => {
    expect(mitSprecher("Ja.", "a", "Anna", "Bernd")).toBe("Anna: Ja.");
    expect(mitSprecher("Ja.", "b", "Anna", "Bernd")).toBe("Bernd: Ja.");
    expect(mitSprecher("Ja.", "beide", "Anna", "Bernd")).toBe("Anna und Bernd: Ja.");
    expect(mitSprecher("Ja.", "beide", "Anna", "Bernd", "and")).toBe("Anna and Bernd: Ja.");
    expect(mitSprecher("Anna: Ja. Bernd: Ja.", "b", "Anna", "Bernd")).toBe("Anna: Ja. Bernd: Ja.");
    expect(hatPraefix("anna und bernd: wir", "Anna", "Bernd")).toBe(true);
    expect(hatPraefix("Annas Sicht: …", "Anna", "Bernd")).toBe(false);
    expect(() => sprecherName("x", "Anna", "Bernd")).toThrow();
  });
});

describe("AR-1 · S5 · Senden als …", () => {
  const start = async (art, antworten) => {
    const mock = new MockLLM(antworten);
    const backend = memoryBackend(mock);
    const app = createApp({ doc: document, backend, root });
    await app.boot();
    await app.startChat(art);
    await tick();
    return { app, mock, backend };
  };
  const nutzer = app => app._state.engine.chat.messages.filter(m => m.role === "user" && !m.hidden).map(m => m.content);

  it("geteilter Raum: drei Knöpfe statt Senden; ohne Wahl kein Senden, der Text bleibt", async () => {
    const { app } = await start("moment", ["Schön, dass ihr da seid.", "Danke.", "Gut."]);
    expect(root.querySelector("#pbSprecher").classList.contains("pb-hidden")).toBe(false);
    expect(root.querySelector("#btnSend").classList.contains("pb-hidden")).toBe(true);
    expect(root.querySelector("#btnSendA").textContent).toBe("Anna");
    expect(root.querySelector("#btnSendB").textContent).toBe("Bernd");
    const feld = root.querySelector("#pbInput");
    feld.value = "Wir sind da.";
    feld.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await tick();
    expect(feld.value).toBe("Wir sind da.");
    expect(nutzer(app).some(t => t.includes("Wir sind da."))).toBe(false);
    await klick(root.querySelector("#btnSendB"));
    expect(nutzer(app).at(-1)).toBe("Bernd: Wir sind da.");
    expect(root.querySelector("#btnSendB").getAttribute("aria-pressed")).toBe("true");
    // Enter sendet jetzt als die zuletzt gewählte Person
    feld.value = "Noch etwas.";
    feld.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await tick(); await tick();
    expect(nutzer(app).at(-1)).toBe("Bernd: Noch etwas.");
  });

  it("Wir beide setzt beide Namen; ein getipptes Präfix gilt auch ohne Wahl", async () => {
    const { app } = await start("moment", ["Hallo.", "Eins.", "Zwei."]);
    const feld = root.querySelector("#pbInput");
    feld.value = "Ja, wir sind bereit.";
    await klick(root.querySelector("#btnSendBeide"));
    expect(nutzer(app).at(-1)).toBe("Anna und Bernd: Ja, wir sind bereit.");
    feld.value = "Anna: Ja. Bernd: Ja.";
    await klick(root.querySelector("#btnSend"));
    expect(nutzer(app).at(-1)).toBe("Anna: Ja. Bernd: Ja.");
  });

  it("eigener Raum: ein Senden-Knopf, kein Präfix", async () => {
    const { app } = await start("solo", ["Was beschäftigt dich?", "Ich höre dich."]);
    expect(root.querySelector("#pbSprecher").classList.contains("pb-hidden")).toBe(true);
    expect(root.querySelector("#btnSend").classList.contains("pb-hidden")).toBe(false);
    root.querySelector("#pbInput").value = "Mich beschäftigt Nähe.";
    await klick(root.querySelector("#btnSend"));
    expect(nutzer(app).at(-1)).toBe("Mich beschäftigt Nähe.");
  });
});

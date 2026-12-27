// TP-1 · Schritt 2 · Beide Personen durch die Oberflaeche (Luecke 2 der
// Anleitung "Ein Paar einladen"). Bisher kam nur Person A im e2e durch den
// gebauten Client; B wurde nur direkt ueber die Schnittstelle angemeldet.
//
// Dieser Lauf geht den Weg, den das erste echte Paar geht: Die Links kommen
// aus der VERWALTUNGSSEITE, jede Person hat ihren eigenen Browser (eigener
// Cookie-Speicher), beide gehen durch die Adresspflicht mit dem Code aus der
// abgefangenen Mail, und danach kommt etwas von A im gemeinsamen Raum bei B an.

// @vitest-environment happy-dom

import { describe, it, expect, beforeAll, afterAll, afterEach } from "vitest";
import { starteWorker, baueClient, baueFetchBruecke, ladeAdminSeite, ADMIN } from "../fixtures/vollstack-welt.js";
import { coreHash } from "../../scripts/core-hash.js";
import { warteAuf } from "../../platforms/artifact/selbstfahrt.js";

const FENSTER = { timeoutMs: 10000 };
const urFetch = globalThis.fetch;
let welt, clientCode;

beforeAll(async () => {
  welt = await starteWorker();
  clientCode = await baueClient(await coreHash());
}, 30000);
afterEach(async () => {
  globalThis.fetch = urFetch; window.fetch = urFetch;
  document.body.innerHTML = "";
  await new Promise(r => setTimeout(r, 0));
});
afterAll(async () => { await new Promise(r => setTimeout(r, 50)); if (welt) await welt.dispose(); });

const $ = id => document.getElementById(id);
function tippe(el, wert) { el.value = wert; el.dispatchEvent(new Event("input", { bubbles: true })); }
function setzeFetch(fn) { globalThis.fetch = fn; window.fetch = fn; }

/** Betreiberin legt das Paar in der Verwaltungsseite an. Liefert Code und Links. */
async function legePaarUeberVerwaltungAn(nameA, nameB) {
  const admin = baueFetchBruecke(welt.mf);
  setzeFetch(admin);
  ladeAdminSeite();
  tippe($("tok"), ADMIN); tippe($("a"), nameA); tippe($("b"), nameB);
  $("go").click();
  await warteAuf(() => $("out").querySelector(".link-card") || null, "Link-Karten erscheinen", FENSTER);
  const code = $("out").querySelector(".code-line b").textContent;
  const [urlA, urlB] = [...$("out").querySelectorAll(".link-url")].map(e => e.textContent);
  return { code, urlA, urlB };
}

/** Paarliste der Verwaltung: { nameA, nameB } wie angezeigt (mit Haekchen). */
async function paarZeileInVerwaltung(code) {
  setzeFetch(baueFetchBruecke(welt.mf));
  document.body.innerHTML = "";
  ladeAdminSeite();
  tippe($("tok"), ADMIN);
  $("lstGo").click();
  await warteAuf(() => $("lstOut").querySelector("tbody") || null, "Paarliste geladen", FENSTER);
  const tr = [...$("lstOut").querySelectorAll("tbody tr")].find(r => r.firstChild.textContent === code);
  return { a: tr.children[1].textContent, b: tr.children[2].textContent };
}

/** Eine Person oeffnet ihren Link in ihrem eigenen Browser (eigene Bruecke). */
async function oeffneLink(url, bruecke) {
  document.body.innerHTML = '<div id="app"></div>';
  location.hash = "#t=" + url.split("#t=")[1];
  setzeFetch(bruecke);
  new Function(clientCode)();
}

/** Adresspflicht mit dem Code aus der abgefangenen Mail. */
async function durchAdresspflicht(adresse) {
  const pflicht = () => $("pbEmailPflicht");
  await warteAuf(() => pflicht() || null, "Adresspflicht erscheint", FENSTER);
  const feld = m => pflicht().querySelector("[data-rec=" + m + "]");
  tippe(feld("mail"), adresse);
  feld("senden").click();
  const pin = await warteAuf(() => welt.pinFuer(adresse), "Code-Mail an " + adresse, FENSTER);
  await warteAuf(() => (feld("pin") && !feld("pin").disabled) || null, "Code-Feld frei", FENSTER);
  tippe(feld("pin"), pin);
  feld("ok").click();
  await warteAuf(() => !pflicht(), "Adresspflicht abgeschlossen", FENSTER);
}

async function warteStartseite() {
  await warteAuf(() => $("btnMyRoom") || null, "Startseite", FENSTER);
}

/** Karenz-Ende simulieren: die Regal-Ablage im KV ein Stueck in die
 *  Vergangenheit legen. Die Karenz (30 Min) ist Absicht; hier wird nur die
 *  Uhr vorgestellt, ohne die Regel zu umgehen. */
async function karenzVorbei(code) {
  const kv = await welt.mf.getKVNamespace("PAARE");
  const { keys } = await kv.list();
  const vorbei = new Date(Date.now() - 1000).toISOString();
  let gestellt = 0;
  // Den Speicherort nicht nachbauen, sondern suchen: jedes Item mit
  // visibleFrom in den Schluesseln dieses Paars.
  const stelle = o => {
    if (Array.isArray(o)) return o.forEach(stelle);
    if (o && typeof o === "object") {
      if (typeof o.visibleFrom === "string") { o.visibleFrom = vorbei; gestellt++; }
      Object.values(o).forEach(stelle);
    }
  };
  for (const { name } of keys.filter(k => k.name.startsWith("s/") && k.name.includes(":" + code + ":"))) {
    const roh = await kv.get(name);
    let j; try { j = JSON.parse(roh); } catch { continue; }
    const vor = gestellt; stelle(j);
    if (gestellt > vor) await kv.put(name, JSON.stringify(j));
  }
  expect(gestellt).toBeGreaterThan(0);
}

describe("TP-1 · Ein Paar, zwei Browser, beide durch die Oberflaeche", () => {
  it("A und B kommen ueber die Links der Verwaltung herein, sehen sich und das Regal verbindet sie", async () => {
    const { code, urlA, urlB } = await legePaarUeberVerwaltungAn("Anna", "Bernd");
    const browserA = baueFetchBruecke(welt.mf);
    const browserB = baueFetchBruecke(welt.mf);

    // 1 · A
    await oeffneLink(urlA, browserA);
    await durchAdresspflicht("anna@example.test");
    await warteStartseite();
    const meA = await browserA("/api/me").then(r => r.json());
    expect(meA).toMatchObject({ role: "A", name: "Anna", partner: "Bernd", recoveryEmail: true });

    // 2 · B, eigener Browser. Zuerst Gegenprobe: A's Adresse ist vergeben.
    await oeffneLink(urlB, browserB);
    const pflicht = () => $("pbEmailPflicht");
    await warteAuf(() => pflicht() || null, "Adresspflicht B", FENSTER);
    const vorher = welt.mails.length;
    tippe(pflicht().querySelector("[data-rec=mail]"), "anna@example.test");
    pflicht().querySelector("[data-rec=senden]").click();
    await new Promise(r => setTimeout(r, 300));
    // Vergebene Adresse: es geht keine Code-Mail hinaus, B bleibt vor der Pflicht.
    expect(welt.mails.length).toBe(vorher);
    expect(pflicht()).toBeTruthy();   // B steht noch vor der Adresspflicht
    const meBzwischen = await browserB("/api/me").then(r => r.json());
    expect(meBzwischen.recoveryEmail).toBe(false);

    // ... dann mit eigener Adresse. Neuer Boot, wie nach einem Neuladen.
    document.body.innerHTML = '<div id="app"></div>';
    new Function(clientCode)();
    await durchAdresspflicht("bernd@example.test");
    await warteStartseite();
    const meB = await browserB("/api/me").then(r => r.json());
    expect(meB).toMatchObject({ role: "B", name: "Bernd", partner: "Anna", recoveryEmail: true });
    // Gegenprobe fuer Schritt 3: vor jeder Freigabe zeigt B's Startseite keine Neu-Markierung.
    expect(($("lzStart") && $("lzStart").textContent.trim()) || "").toBe("");

    // 3 · Gemeinsamer Raum: A gibt etwas fuers Regal frei.
    const frei = await browserA("/api/regal/freigabe", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind: "message", paths: ["shelf"], text: "TP1-REGAL Mir fehlen unsere Abende." }),
    });
    expect(frei.status).toBe(200);
    const regalVon = async b => JSON.stringify(await b("/api/bstate/shelf").then(r => r.json()));
    // Waehrend der Karenz ist es fuer B schlicht nicht da, fuer A schon.
    expect(await regalVon(browserA)).toContain("TP1-REGAL");
    expect(await regalVon(browserB)).not.toContain("TP1-REGAL");

    await karenzVorbei(code);
    expect(await regalVon(browserB)).toContain("TP1-REGAL");

    // ... und B's Oberflaeche zeigt es nach dem Neuladen an.
    document.body.innerHTML = '<div id="app"></div>';
    new Function(clientCode)();
    await warteStartseite();
    await warteAuf(() => ($("lzStart") && $("lzStart").textContent.trim()) || null, "Neu-Markierung auf B's Startseite", FENSTER);

    // 4 · Private Raeume bleiben getrennt: B liest A's Solo-Verlauf nicht.
    const soloB = await browserB("/api/chat/mine/solo").then(r => r.json());
    expect(JSON.stringify(soloB)).not.toContain("Anna");

    // 5 · B's Link ein zweites Mal, frischer Browser: Wiedereinstieg, kein Konto.
    const fremd = baueFetchBruecke(welt.mf);
    await oeffneLink(urlB, fremd);
    await warteAuf(() => $("recMail") || null, "Wiedereinstieg statt Konto", FENSTER);
    expect((await fremd("/api/me")).status).toBe(401);

    // 6 · Verwaltung: zwei Haekchen.
    expect(await paarZeileInVerwaltung(code)).toEqual({ a: "Anna ✓", b: "Bernd ✓" });
  }, 60000);
});

// TP-1 · Schritt 1 · Die Verwaltungsseite selbst (Luecke 1 der Anleitung
// "Ein Paar einladen"). Bisher war nur /api/paar geprueft — der Link, den die
// Betreiberin kopiert, wird aber auf der SEITE zusammengebaut. Ein Fehler dort
// (falscher Pfad, doppelter Schraegstrich, vertauschte Rollen) fiele erst
// beim ersten echten Paar auf. Diese Tests klicken die Seite gegen den echten
// Worker und pruefen, dass der angezeigte Link ein gueltiger Zugang ist.

// @vitest-environment happy-dom

import { describe, it, expect, beforeAll, afterAll, afterEach } from "vitest";
import { starteWorker, baueFetchBruecke, ladeAdminSeite, ADMIN } from "../fixtures/vollstack-welt.js";
import { warteAuf } from "../../platforms/artifact/selbstfahrt.js";

const FENSTER = { timeoutMs: 10000 };
const urFetch = globalThis.fetch;
let welt;

beforeAll(async () => { welt = await starteWorker(); }, 30000);
afterEach(async () => {
  globalThis.fetch = urFetch; window.fetch = urFetch;
  document.body.innerHTML = "";
  await new Promise(r => setTimeout(r, 0));
});
afterAll(async () => { await new Promise(r => setTimeout(r, 50)); if (welt) await welt.dispose(); });

const $ = id => document.getElementById(id);
function tippe(id, wert) { $(id).value = wert; $(id).dispatchEvent(new Event("input", { bubbles: true })); }

/** Seite laden, fetch auf den Worker bruecken. */
function oeffneVerwaltung() {
  const bruecke = baueFetchBruecke(welt.mf);
  globalThis.fetch = bruecke; window.fetch = bruecke;
  ladeAdminSeite();
  return bruecke;
}

/** Liest die angezeigten Link-Karten aus: [{ kopf, url }]. */
function linkKarten() {
  return [...document.querySelectorAll("#out .link-card")].map(k => ({
    kopf: k.querySelector(".link-role").textContent,
    url: k.querySelector(".link-url").textContent,
  }));
}

async function legePaarAn(nameA, nameB, { token = ADMIN, basis = "" } = {}) {
  tippe("tok", token); tippe("a", nameA); tippe("b", nameB);
  if (basis) tippe("base", basis);
  $("go").click();
  await warteAuf(() => $("go").textContent === "Paar anlegen" && !$("go").disabled
    && ($("out").textContent || $("msg").textContent) ? true : null, "Anlegen abgeschlossen", FENSTER);
}

describe("TP-1 · Verwaltungsseite gegen den echten Worker", () => {
  it("ohne Token: Fehlermeldung, kein Aufruf verlaesst die Seite", async () => {
    const bruecke = oeffneVerwaltung();
    tippe("a", "Anna"); tippe("b", "Bernd");
    $("go").click();
    expect($("msg").textContent).toContain("Admin-Token");
    expect(bruecke.protokoll).toEqual([]);
    expect(linkKarten()).toEqual([]);
  });

  it("falsches Token: Meldung, keine Link-Karten", async () => {
    oeffneVerwaltung();
    await legePaarAn("Anna", "Bernd", { token: "falsch" });
    expect($("msg").textContent).toContain("Admin-Token fehlt oder ist falsch");
    expect(linkKarten()).toEqual([]);
  });

  it("richtiges Token: Code und zwei Karten, Links haben die Form <origin>/#t=<token>", async () => {
    const bruecke = oeffneVerwaltung();
    await legePaarAn("Anna", "Bernd");
    expect(bruecke.protokoll).toEqual(["POST /api/paar"]);
    expect($("out").querySelector(".code-line").textContent).toMatch(/^Paar angelegt · Code [0-9a-f]+$/);
    const k = linkKarten();
    expect(k.map(x => x.kopf)).toEqual(["Person A · Anna", "Person B · Bernd"]);
    for (const { url } of k) expect(url).toMatch(new RegExp("^" + location.origin.replace(/[.]/g, "\\.") + "/#t=[^/#?&\\s]+$"));
    expect(k[0].url).not.toBe(k[1].url);
  });

  it("der angezeigte Link IST ein gueltiger Zugang: Rolle und Name stimmen je Karte", async () => {
    oeffneVerwaltung();
    await legePaarAn("Clara", "David");
    const [a, b] = linkKarten().map(x => x.url.split("#t=")[1]);
    const enroll = async token => {
      const res = await welt.mf.dispatchFetch("http://pb.test/api/enroll", {
        method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ token }),
      });
      return { status: res.status, body: await res.json() };
    };
    const ea = await enroll(a), eb = await enroll(b);
    expect(ea).toMatchObject({ status: 200, body: { role: "A", name: "Clara" } });
    expect(eb).toMatchObject({ status: 200, body: { role: "B", name: "David" } });
    // Einmal-Link: ein zweites Einloesen desselben Links scheitert.
    expect((await enroll(a)).status).not.toBe(200);
  });

  it("API-Basis mit abschliessendem Schraegstrich ergibt keinen doppelten Schraegstrich im Link", async () => {
    const bruecke = oeffneVerwaltung();
    await legePaarAn("Eva", "Finn", { basis: "https://beispiel.test/" });
    expect(bruecke.protokoll).toEqual(["POST /api/paar"]);
    for (const { url } of linkKarten()) {
      expect(url.startsWith("https://beispiel.test/#t=")).toBe(true);
      expect(url).not.toContain("//#t=");
    }
  });

  it("Paare laden: das neue Paar steht in der Liste, noch ohne Haekchen", async () => {
    oeffneVerwaltung();
    await legePaarAn("Greta", "Hugo");
    const code = $("out").querySelector(".code-line b").textContent;
    $("lstGo").click();
    await warteAuf(() => $("lstOut").querySelector("table") || null, "Paarliste geladen", FENSTER);
    const zeile = [...$("lstOut").querySelectorAll("tbody tr")].find(tr => tr.firstChild.textContent === code);
    expect(zeile).toBeTruthy();
    const zellen = [...zeile.children].map(td => td.textContent);
    expect(zellen[1]).toBe("Greta");
    expect(zellen[2]).toBe("Hugo");
  });
});

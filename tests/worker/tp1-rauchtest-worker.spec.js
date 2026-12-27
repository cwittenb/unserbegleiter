// TP-1 · Schritt 3 · Das Rauchtest-Skript gegen den ECHTEN Worker (Miniflare).
// Der Mailversand ist ueber MAIL_UPSTREAM abgefangen — es verlaesst nichts
// diese Maschine. Geprueft wird, dass Skript und Worker dieselbe Sprache
// sprechen: Feldnamen im Betriebsbild, Form der Mailtest-Antwort.

import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { starteWorker, ADMIN } from "../fixtures/vollstack-welt.js";
import { fuehreRauchtest } from "../../scripts/rauchtest-betrieb.mjs";

const SMTP = { SMTP_HOST: "smtp.example.test", SMTP_USER: "u", SMTP_PASS: "p", SMTP_FROM: "app@example.test" };
let voll, ohneMail;

beforeAll(async () => {
  voll = await starteWorker(SMTP);
  ohneMail = await starteWorker({ EMAIL_KEY: "" });
}, 30000);
afterAll(async () => { await voll?.dispose(); await ohneMail?.dispose(); });

const ueber = welt => (url, init) => welt.mf.dispatchFetch(url, init);
const rote = erg => erg.pruefungen.filter(p => !p.ok).map(p => p.name + ": " + p.grund);

describe("TP-1 · Rauchtest gegen den echten Worker", () => {
  it("vollstaendig konfiguriert: gruen, und ohne --senden geht keine Mail hinaus", async () => {
    const erg = await fuehreRauchtest({ basis: "http://pb.test", token: ADMIN, an: "du@example.test", fetch: ueber(voll) });
    expect(rote(erg)).toEqual([]);
    expect(voll.mails).toEqual([]);
    expect(erg.pruefungen.find(p => p.name === "Kern-Stand").info).toHaveProperty("version");
  });

  it("ohne Mail-Secrets und ohne EMAIL_KEY: rot mit den fehlenden Namen", async () => {
    const erg = await fuehreRauchtest({ basis: "http://pb.test", token: ADMIN, an: "du@example.test", fetch: ueber(ohneMail) });
    expect(erg.ok).toBe(false);
    expect(rote(erg).join("\n")).toContain("fehlt: SMTP_HOST, SMTP_FROM, SMTP_USER/SMTP_PASS, EMAIL_KEY");
  });

  it("falsches Token: der Worker weist ab, das Skript meldet es", async () => {
    const erg = await fuehreRauchtest({ basis: "http://pb.test", token: "falsch", an: "du@example.test", fetch: ueber(voll) });
    expect(rote(erg)).toEqual(["Admin-Token: Admin-Token fehlt oder ist falsch"]);
  });
});

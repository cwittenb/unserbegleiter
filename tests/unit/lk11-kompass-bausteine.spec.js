// LK-11 · Der Kompass ist in einzeln ladbare Bausteine zerlegt; der Text ist
// zeichengleich geblieben. "Ohne Boden" steht in jeder Phase im Kern.
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { wissen as DE } from "../../core/korpus/de/wissen.js";
import { wissen as EN } from "../../core/korpus/en/wissen.js";
import { baueSessionDef } from "../../core/komposition.js";

const TEILE = ["kompassLesung", "kompassAdressat", "gesteOhneBoden", "gesteGeschuetzt", "gesteOeffnet",
  "gesteVerhakt", "gesteOffen", "gesteGemeinsam", "kompassSpiegeln", "kompassIchSicht", "kompassFehlbilder"];
const KOPF = { de: "KOMPASS (dein nächster Zug zwischen den beiden): ", en: "COMPASS (your next move between them): " };

for (const [sprache, B] of [["de", DE], ["en", EN]]) {
  describe(`LK-11 · Kompass-Bausteine (${sprache})`, () => {
    it("elf Teile, jeder ein eigener Baustein ohne Rand-Leerraum", () => {
      for (const t of TEILE) { expect(typeof B[t], t).toBe("string"); expect(B[t], t).toBe(B[t].trim()); expect(B[t].length, t).toBeGreaterThan(80); }
    });
    it("die Zusammensetzung ist zeichengleich der Kompass", () => {
      expect(B.kompass).toBe(KOPF[sprache] + TEILE.map(t => B[t]).join(" "));
    });
    it("kompass.md setzt nur zusammen und trägt keinen eigenen Regeltext", () => {
      const roh = readFileSync(`core/korpus/${sprache}/bausteine/wissen/kompass.md`, "utf8").replace(/<!--[\s\S]*?-->\n?/g, "");
      expect(roh).toBe(KOPF[sprache] + TEILE.map(t => `{{wissen.${t}}}`).join(" "));
    });
    it("Ohne Boden steht in jeder Phase der Qualitätszeit im Kern (erster Block)", () => {
      const def = baueSessionDef("moment", { sprache });
      const ctx = { me: "Anna", partner: "Bernd", nameA: "Anna", nameB: "Bernd" };
      const u = t => ({ role: "user", content: t }), a = t => ({ role: "assistant", content: t });
      const mitte = [u("CHOICE-RESULT: connect"), a("y"), u("a"), a("y"), u("b"), a("z [[META-REVEALED]]"), u("1"), a("y"), u("2"), a("y"), u("3"), a("y"), u("4"), a("y")];
      for (const m of [[u("[START]")], [...mitte, u("5")], [...mitte, u("[CLOSE MOMENT]")]]) {
        const [kern] = def.sysBloecke(ctx, m);
        expect(typeof kern === "string" ? kern : kern.text).toContain(B.gesteOhneBoden);
      }
    });
  });
}

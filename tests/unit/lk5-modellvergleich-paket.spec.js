// LK-5 · Modellvergleich mit dem Kompass: scripts/modellvergleich.js kennt
// --paket <id> (Szenarien eines Eval-Pakets aus platforms/artifact/eval-vorgaben.js),
// reicht --waechter und --ordner an den Runner durch; evals/modellvergleich.json
// hat die Läufe E (Mistral Large 4) und F (Mistral Small 4).
import { describe, it, expect } from "vitest";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { VORGABEN } from "../../platforms/artifact/eval-vorgaben.js";

const ROOT = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const lies = p => JSON.parse(readFileSync(path.join(ROOT, p), "utf8"));
const KONFIG = lies("evals/modellvergleich.json");
const PREISE = lies("evals/preise.json").modelle;
const trocken = args => spawnSync("node", ["scripts/modellvergleich.js", "--trocken", ...args], { cwd: ROOT, encoding: "utf8" });

describe("LK-5 · --paket im Trockenlauf", () => {
  it("nimmt die 17 Szenarien des Pakets lk3 und setzt --waechter und --ordner", () => {
    const r = trocken(["--paket", "lk3", "--nur", "B", "--n", "3", "--ordner", "lk5"]);
    expect(r.status).toBe(0);
    const zeilen = r.stdout.split("\n").filter(z => z.includes("evals/runner.js"));
    expect(zeilen).toHaveLength(VORGABEN.lk3.szenarien.length);
    for (const sz of VORGABEN.lk3.szenarien) expect(r.stdout).toContain("--szenario " + sz + " ");
    for (const z of zeilen) { expect(z).toContain("--waechter"); expect(z).toContain("--ordner lk5"); }
    expect(r.stdout).toContain("Paket lk3");
  });
  it("ohne --paket bleibt die alte Liste, ohne --waechter und --ordner", () => {
    const r = trocken(["--kurz", "--nur", "B"]);
    expect(r.status).toBe(0);
    const zeilen = r.stdout.split("\n").filter(z => z.includes("evals/runner.js"));
    expect(zeilen).toHaveLength(3);
    for (const z of zeilen) { expect(z).not.toContain("--waechter"); expect(z).not.toContain("--ordner"); }
  });
  it("unbekanntes Paket und unzulässiger Ordnername brechen laut ab", () => {
    expect(trocken(["--paket", "nix"]).status).toBe(2);
    expect(trocken(["--paket", "lk3", "--ordner", "../x"]).status).toBe(2);
  });
});

describe("LK-5 · Läufe E und F in evals/modellvergleich.json", () => {
  const E = KONFIG.laeufe.find(l => l.kennung === "E"), F = KONFIG.laeufe.find(l => l.kennung === "F");
  it("E = Mistral Large 4 (low), F = Mistral Small 4 (none), beide über Mistral mit kleinstem Denkaufwand und Deckel", () => {
    expect(E).toMatchObject({ provider: "mistral", modell: "mistral-large-4-0", denkaufwand: "low", maxTokens: 16384 });
    expect(F).toMatchObject({ provider: "mistral", modell: "mistral-small-2603", denkaufwand: "none", maxTokens: 16384 });   // Small 4 kennt nur none | high
  });
  it("beide haben Preise und keinen -latest-Alias", () => {
    for (const l of [E, F]) { expect(PREISE[l.modell], l.modell).toBeTruthy(); expect(l.modell).not.toMatch(/-latest$/); }
  });
});

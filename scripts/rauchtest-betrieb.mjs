#!/usr/bin/env node
// TP-1 · Rauchtest fuer eine laufende Instanz (Luecken 3 und 4 der Anleitung
// "Ein Paar einladen"). Fragt mit dem Admin-Token ab, ob Speicher, Begleitung
// und Mailversand zusammenpassen — nach einem Deploy, vor dem ersten Paar.
//
//   ADMIN_TOKEN=… node scripts/rauchtest-betrieb.mjs --basis https://de.roomfortwo.app --an du@example.de [--senden]
//
// Was es NICHT tut: kein Paar anlegen, nichts in den Speicher schreiben.
// Ohne --senden verlaesst keine Mail das System: /api/mailtest spielt den
// SMTP-Dialog bis zum Empfaenger (RCPT) durch und bricht dann ab. Erst
// --senden verschickt eine echte Testmail an die angegebene Adresse.
//
// Das Token kommt NUR aus der Umgebung, nie als Argument (sonst stuende es in
// der Shell-Historie und in der Prozessliste) und nie in der Ausgabe.

import { pathToFileURL } from "node:url";

/** Prueft eine Instanz. Liefert { ok, pruefungen: [{ name, ok, grund, info? }] }.
 *  `fetch` ist injizierbar — die Tests laufen ohne Netz. */
export async function fuehreRauchtest({ basis, token, an, senden = false, fetch: f = globalThis.fetch }) {
  const pruefungen = [];
  const rein = String(basis || "").replace(/\/+$/, "");
  const melde = (name, ok, grund, info) => { pruefungen.push({ name, ok: !!ok, grund: grund || "", ...(info ? { info } : {}) }); return ok; };
  const holeJson = async (pfad, init = {}) => {
    const res = await f(rein + pfad, { ...init, headers: { ...(init.headers || {}), "x-admin-token": token } });
    let body = null;
    try { body = await res.json(); } catch { body = null; }
    return { status: res.status, body };
  };

  if (!rein) { melde("Eingabe", false, "--basis fehlt"); return abschluss(); }
  if (!token) { melde("Eingabe", false, "ADMIN_TOKEN ist nicht gesetzt (Umgebungsvariable)"); return abschluss(); }

  // 1 · Erreichbar, Speicher gebunden
  try {
    const h = await holeJson("/api/health");
    melde("Erreichbar", h.status === 200, h.status === 200 ? "" : "HTTP " + h.status);
    if (h.status === 200) melde("Speicher (KV)", h.body && h.body.kv === true, h.body && h.body.kv ? "" : "KV nicht gebunden");
  } catch (e) {
    melde("Erreichbar", false, "Verbindung fehlgeschlagen: " + (e && e.message));
    return abschluss();
  }

  // 2 · Betriebsbild: nur Ja/Nein zu Secrets
  const bb = await holeJson("/api/betriebsbild");
  if (bb.status === 401) { melde("Admin-Token", false, "Admin-Token fehlt oder ist falsch"); return abschluss(); }
  if (bb.status !== 200 || !bb.body) { melde("Betriebsbild", false, "HTTP " + bb.status); return abschluss(); }
  const b = bb.body;
  melde("Admin-Token", true);
  melde("Begleitung (LLM)", b.llm && b.llm.vollstaendig,
    b.llm && b.llm.vollstaendig ? "" : "Provider, Modell oder Schluessel fehlt",
    b.llm ? { provider: b.llm.provider, modell: b.llm.modell, denkmodus: b.llm.denkmodus } : null);
  const m = b.mail || {};
  const fehlt = [
    !m.hostGesetzt && "SMTP_HOST", !m.absenderGesetzt && "SMTP_FROM",
    !m.anmeldungGesetzt && "SMTP_USER/SMTP_PASS", !m.adressSchluesselGesetzt && "EMAIL_KEY",
  ].filter(Boolean);
  melde("Mail-Konfiguration", fehlt.length === 0, fehlt.length ? "fehlt: " + fehlt.join(", ") : "");
  melde("Adresspflicht", m.adressPflicht === true, m.adressPflicht === true ? "" : "Notaus EMAIL_PFLICHT ist gesetzt");
  melde("Kern-Stand", true, "", { hash: (b.kern && b.kern.hash) || null, version: (b.kern && b.kern.version) || null });

  // 3 · Versandweg
  if (!an) {
    melde("Versandweg", false, "--an fehlt (Zieladresse fuer den SMTP-Dialog)");
  } else {
    const mt = await holeJson("/api/mailtest", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ to: an, senden: senden === true }),
    });
    const r = mt.body || {};
    const grund = r.ok ? "" : ("Stufe " + (r.stufe || "?") + (r.meldung ? ": " + r.meldung : ""));
    melde(senden ? "Versandweg (echte Testmail)" : "Versandweg (bis RCPT, nichts verschickt)",
      mt.status === 200 && r.ok === true, mt.status === 200 ? grund : "HTTP " + mt.status,
      { weg: r.weg || null, gesendet: !!r.gesendet });
  }
  return abschluss();

  function abschluss() { return { ok: pruefungen.length > 0 && pruefungen.every(p => p.ok), pruefungen }; }
}

/** Menschenlesbare Ausgabe, ohne Token. */
export function formatiere({ ok, pruefungen }, basis) {
  const zeilen = ["Rauchtest " + (basis || "")];
  for (const p of pruefungen) {
    const info = p.info ? "  " + Object.entries(p.info).map(([k, v]) => k + "=" + (v === null ? "—" : v)).join(" ") : "";
    zeilen.push((p.ok ? "  ✓ " : "  ✗ ") + p.name + (p.grund ? " — " + p.grund : "") + info);
  }
  zeilen.push(ok ? "Befund: alles bereit." : "Befund: NICHT bereit, siehe ✗.");
  return zeilen.join("\n");
}

export function leseArgumente(argv) {
  const a = { senden: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--basis") a.basis = argv[++i];
    else if (argv[i] === "--an") a.an = argv[++i];
    else if (argv[i] === "--senden") a.senden = true;
    else if (argv[i] === "--token" || argv[i].startsWith("--token=")) a.tokenAlsArgument = true;
  }
  return a;
}

const direkt = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (direkt) {
  const a = leseArgumente(process.argv.slice(2));
  if (a.tokenAlsArgument) {
    console.error("Das Token bitte nur ueber die Umgebung uebergeben: ADMIN_TOKEN=… node scripts/rauchtest-betrieb.mjs …");
    process.exit(2);
  }
  const erg = await fuehreRauchtest({ ...a, token: process.env.ADMIN_TOKEN });
  console.log(formatiere(erg, a.basis));
  process.exit(erg.ok ? 0 : 1);
}

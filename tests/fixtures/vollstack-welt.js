// TP-1 · Gemeinsame Welt fuer Vollstack-Tests: echter Worker (Miniflare,
// esbuild-Bundle), abgefangener Mailversand und Upstream, Cookie-Bruecke.
// Bewusst NEBEN pages-vollstack.spec.js und nicht daraus gezogen: der
// bestehende Test bleibt unberuehrt, damit dieser Sprint ihn nicht mitriskiert.

import { Miniflare } from "miniflare";
import { build } from "esbuild";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const ADMIN = "test-admin-geheim";

/** Upstream-SSE mit Sentinel-Text (wie im Vollstack-Test). */
const sse = text => {
  const deltas = text.match(/.{1,8}/g) || [""];
  return 'event: message_start\n' +
    'data: {"type":"message_start","message":{"usage":{"input_tokens":7,"cache_creation_input_tokens":0,"cache_read_input_tokens":0}}}\n\n' +
    deltas.map(d => 'data: {"type":"content_block_delta","delta":{"type":"text_delta","text":' + JSON.stringify(d) + '}}\n\n').join("") +
    'data: {"type":"message_delta","delta":{"stop_reason":"end_turn"},"usage":{"output_tokens":2}}\n\n' +
    'data: {"type":"message_stop"}\n\n';
};

/** Startet den Worker. Liefert { mf, mails, pinFuer(adresse), dispose }. */
export async function starteWorker(extraBindings = {}) {
  const worker = await build({
    entryPoints: [path.join(ROOT, "platforms/cloudflare/worker/index.js")],
    bundle: true, format: "esm", external: ["cloudflare:sockets"], write: false, target: "es2022",
  });
  const mails = [];
  const mf = new Miniflare({
    modules: true,
    script: worker.outputFiles[0].text,
    kvNamespaces: ["PAARE"],
    compatibilityDate: "2026-06-01",
    bindings: { ADMIN_TOKEN: ADMIN, LLM_PROVIDER: "anthropic", ANTHROPIC_API_KEY: "test-key", ANTHROPIC_MODEL: "test-modell",
      // Ohne EMAIL_KEY scheitert jede Adress-Bestaetigung (krypto.js) — die
      // Adresspflicht waere dann eine Sackgasse, so wie in Produktion auch.
      EMAIL_KEY: "0123456789abcdef".repeat(4), ...extraBindings },
    serviceBindings: {
      async MAIL_UPSTREAM(request) {
        const msg = await request.json();
        const t = String(msg.text || "");
        const m = t.match(/\b(\d{6})\b/);
        mails.push({ to: msg.to, subject: msg.subject, pin: m ? m[1] : null });
        return new Response(JSON.stringify({ ok: true }), { headers: { "content-type": "application/json" } });
      },
      async UPSTREAM(request) {
        const body = await request.json();
        const text = "[TP1] Antwort";
        if (body.stream === true) return new Response(sse(text), { headers: { "content-type": "text/event-stream" } });
        return new Response(JSON.stringify({ content: [{ type: "text", text }], stop_reason: "end_turn", usage: { input_tokens: 1, output_tokens: 1 } }),
          { headers: { "content-type": "application/json" } });
      },
    },
  });
  const pinFuer = adresse => {
    for (let i = mails.length - 1; i >= 0; i--) if (mails[i].to === adresse && mails[i].pin) return mails[i].pin;
    return null;
  };
  return { mf, mails, pinFuer, dispose: () => mf.dispose() };
}

/** Baut den Pages-Client wie der Build (IIFE, Kern-Hash eingesetzt). */
export async function baueClient(hash) {
  const client = await build({
    entryPoints: [path.join(ROOT, "platforms/cloudflare/pages/client.js")],
    bundle: true, format: "iife", write: false, target: "es2021",
  });
  return client.outputFiles[0].text.replace(/__CORE_HASH__/g, hash);
}

/** fetch-Bruecke happy-dom → Miniflare mit eigenem Cookie-Speicher.
 *  Volle URLs (wie admin.html sie baut) werden auf ihren Pfad gekuerzt. */
export function baueFetchBruecke(mf) {
  const jar = {};
  const protokoll = [];
  const fn = async (ziel, init = {}) => {
    const u = new URL(String(ziel), "http://pb.test");
    const pfad = u.pathname + u.search;
    protokoll.push((init.method || "GET") + " " + pfad);
    const headers = { ...(init.headers || {}) };
    const cookies = Object.entries(jar).map(([k, v]) => k + "=" + v).join("; ");
    if (cookies) headers["Cookie"] = cookies;
    const res = await mf.dispatchFetch("http://pb.test" + pfad, { method: init.method || "GET", headers, body: init.body });
    for (const sc of res.headers.getSetCookie?.() || []) {
      const m = /^([^=]+)=([^;]*)/.exec(sc);
      if (m) jar[m[1]] = m[2];
    }
    return res;
  };
  fn.protokoll = protokoll;
  fn.jar = jar;
  return fn;
}

/** Laedt admin.html aus der Quelle in das aktuelle Dokument und fuehrt ihr
 *  Inline-Skript aus — dieselbe Seite, die build-pages.js ausliefert. */
export function ladeAdminSeite() {
  const html = readFileSync(path.join(ROOT, "platforms/cloudflare/pages/admin.html"), "utf8");
  const body = /<body[^>]*>([\s\S]*)<\/body>/i.exec(html)[1];
  const skript = /<script>([\s\S]*?)<\/script>/i.exec(body)[1];
  document.body.innerHTML = body.replace(/<script>[\s\S]*?<\/script>/i, "");
  new Function(skript)();
}

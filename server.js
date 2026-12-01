#!/usr/bin/env node
/* ============================================================
   Study Hub dev server — zero dependencies, hot reload.
     node server.js            → http://localhost:4777
     PORT=5000 node server.js  → custom port
     node server.js --open     → also opens the browser (macOS/Linux/Windows)
   • Serves this folder as static files (no-cache).
   • Injects a tiny live-reload client into every HTML page.
   • Watches the folder: CSS changes hot-swap in place (no reload);
     anything else reloads only the page(s) that need it. Inside the hub,
     a lesson edit reloads just the iframe; a manifest/hub edit reloads
     the hub and it reopens the page you were on.
   • Read tracking API (persistent, shared by every browser/session):
       GET  /__hub/api/progress           → { items: { <id>: {read, readAt, firstOpened, lastOpened, opens} } }
       POST /__hub/api/progress {id,read} → mark read / unread
       POST /__hub/api/opened   {id}      → record a visit
     Stored in .hub-data/progress.json; changes are pushed live to all open pages.
   • Study data sync (see shared/study-merge.js):
       GET  /__hub/api/export       → the live bundle
       POST /__hub/api/import {bundle, mode}  → merge (default) or replace; refused untouched if malformed
       POST /__hub/api/sync         → merge live data with study-data/study-data.json and write whichever changed
       GET  /__hub/api/sync-status  → last merge reports, merge driver set up?, backups kept
   ============================================================ */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

const ROOT = __dirname;
const PORT = +process.env.PORT || 4777;
const HOST = process.env.HOST || "127.0.0.1";
const MIME = {
  ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8",
  ".mjs":"text/javascript; charset=utf-8", ".pdf":"application/pdf", ".json":"application/json; charset=utf-8", ".md":"text/markdown; charset=utf-8",
  ".svg":"image/svg+xml", ".png":"image/png", ".jpg":"image/jpeg", ".jpeg":"image/jpeg", ".gif":"image/gif",
  ".webp":"image/webp", ".avif":"image/avif", ".ico":"image/x-icon", ".woff2":"font/woff2", ".woff":"font/woff",
  ".mp4":"video/mp4", ".webm":"video/webm", ".wasm":"application/wasm", ".txt":"text/plain; charset=utf-8"
};

/* ── live-reload client (served at /__hub/live.js) ── */
const CLIENT = `(() => {
  if (window.__hubLive) return; window.__hubLive = true;
  const isTop = window.parent === window;
  const isHub = isTop && /^\\/(index\\.html)?$/.test(location.pathname);
  const me = decodeURIComponent(location.pathname.replace(/^\\//, "")) || "index.html";
  function swapCss(changed) {
    document.querySelectorAll('link[rel="stylesheet"]').forEach(l => {
      const u = new URL(l.href, location.href);
      if (u.origin !== location.origin) return;
      if (decodeURIComponent(u.pathname.replace(/^\\//, "")) !== changed) return;
      u.searchParams.set("v", Date.now());
      const n = l.cloneNode(); n.href = u.href; n.onload = () => l.remove(); l.after(n);
    });
  }
  /* hub config = the shell, shared scripts, the section registry/renderer, and each section's manifest + home page.
     Lessons and courses live under sections/<id>/lessons|courses/ and are NOT hub config. */
  const HUB_CFG = /^(index\\.html|shared\\/[^/]+\\.js|sections\\/(registry|section-home)\\.(js|css)|sections\\/[^/]+\\/(manifest\\.js|index\\.html))$/;
  const IS_CONTENT = /^sections\\/[^/]+\\/(lessons|courses)\\//;
  function handle(p) {
    if (p.endsWith(".css")) return swapCss(p);              /* hot-swap, no reload */
    if (isHub) {                                             /* the hub shell */
      if (HUB_CFG.test(p) || (p.endsWith(".js") && !IS_CONTENT.test(p))) location.reload();
      return;                                                /* lesson edits reload the iframe, not the hub */
    }
    if (p === "index.html") return;                          /* hub shell changed: the hub reloads itself */
    if (p === me || HUB_CFG.test(p) || p.endsWith(".js")) location.reload();
  }
  let es, wait = 500;
  function connect() {
    es = new EventSource("/__hub/events");
    es.onmessage = e => { try { const d = JSON.parse(e.data);
      if (d.type === "progress") window.dispatchEvent(new CustomEvent("hub:progress", { detail: d }));
      else handle(d.path); } catch (_) {} };
    es.onopen = () => { if (wait > 500) location.reload(); wait = 500; };   /* server restarted */
    es.onerror = () => { es.close(); setTimeout(connect, wait = Math.min(wait * 2, 5000)); };
  }
  connect();
})();`;

/* ── SSE clients + file watcher ── */
const clients = new Set();
function broadcast(rel) { send_all({ path: rel }); }
function send_all(obj) {
  const msg = "data: " + JSON.stringify(obj) + "\n\n";
  for (const res of clients) res.write(msg);
}

/* ── study data store (persistent, shared across browsers + sessions) ──
   .hub-data/progress.json     →  { schema:"hub-progress/2", items: { <lessonId>: { read, readChanged, readAt, firstOpened, lastOpened, opens } } }
   .hub-data/annotations.json  →  { schema:"hub-annotations/2", items: { <docKey>: [annotation] }, tombstones: { <id>: { doc, deletedAt } } }
   How copies from two machines combine is decided in shared/study-merge.js; file handling is in scripts/lib/study-io.cjs.
   HUB_DATA_DIR and HUB_REPO_FILE point both somewhere else (used by the tests). The dot-folder is ignored by the watcher, so saving never triggers a reload. */
const IO = require("./scripts/lib/study-io.cjs"), M = IO.M;
const DATA_DIR = process.env.HUB_DATA_DIR ? path.resolve(process.env.HUB_DATA_DIR) : path.join(ROOT, ".hub-data");
const REPO_FILE = process.env.HUB_REPO_FILE ? path.resolve(process.env.HUB_REPO_FILE) : path.join(ROOT, "study-data", "study-data.json");
const DATA_FILE = path.join(DATA_DIR, "progress.json");
const NOTES_FILE = path.join(DATA_DIR, "annotations.json");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");
/* Annotation keys are "lesson:<repo path>"; shared/path-remap.json lists prefixes that moved, so old keys (on load, or from an old backup) are rewritten to the new ones. */
const PATH_REMAP = IO.remapRules(ROOT);
const remapKey = key => M.remapKey(key, PATH_REMAP);
let progress = { schema: "hub-progress/2", items: {} };
let notes = { schema: "hub-annotations/2", items: {}, tombstones: {} };
let saveTimer = null;
function loadStores() {
  const b = IO.loadLive(DATA_DIR);
  progress = { schema: "hub-progress/2", items: b.progress }; notes = { schema: "hub-annotations/2", items: b.annotations, tombstones: b.tombstones };
}
function saveProgress() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { IO.writeAtomic(DATA_FILE, JSON.stringify(progress, null, 2)); }, 50);
}
function saveNotes() { IO.writeAtomic(NOTES_FILE, JSON.stringify(notes, null, 2)); }
function bundle() {
  return { schema: M.SCHEMA, exportedAt: new Date().toISOString(), progress: progress.items, annotations: notes.items, tombstones: notes.tombstones, settings: {} };
}
function applyBundle(b) {
  progress.items = b.progress; notes.items = b.annotations; notes.tombstones = b.tombstones;
  progress.updated = notes.updated = new Date().toISOString(); saveProgress(); saveNotes();
}
/* machine-local settings: .hub-data/settings.json (syncOnPush: whenever Claude pushes on this machine, refresh study-data/study-data.json first). Never synced between machines. */
let settings = { syncOnPush: true };
try { settings = Object.assign(settings, JSON.parse(fs.readFileSync(SETTINGS_FILE, "utf8"))); } catch (_) {}
function saveSettings() { fs.mkdirSync(DATA_DIR, { recursive: true }); fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2)); }

/* Last merge reports, for the DATA panel */
const syncState = { startup: null, last: null };
function remember(kind, message, extra) { syncState[kind === "startup" ? "startup" : "last"] = Object.assign({ at: new Date().toISOString(), message }, extra || {}); }

/* Import a bundle (the repo copy, a backup file, another machine's export). merge = combine by the rules; replace = start from the file exactly.
   Anything unusable is refused before live data is touched; a change is preceded by a timestamped backup in .hub-data/backups. */
function importBundle(raw, mode) {
  let incoming; try { incoming = M.migrate(raw, { remap: PATH_REMAP }); } catch (e) { return { ok: false, error: e.message }; }
  const before = bundle(), after = mode === "replace" ? incoming : M.mergeBundles(before, incoming, { remap: PATH_REMAP, pruneBefore: IO.pruneBefore() });
  const s = M.summarize(before, after), c = M.counts(after);
  if (s.changed) { IO.backupLive(DATA_DIR, before); applyBundle(after); }
  const message = mode === "replace" ? (s.changed ? "Replaced from the file: " + c.read + " lessons read, " + c.highlights + " highlights" : "The file matched what was here; nothing changed")
    : M.describe(s, "From the file");
  console.log("  study data import (" + mode + "): " + message);
  remember("last", message, { source: "import" });
  return { ok: true, mode, changed: s.changed, summary: s, message, progressItems: Object.keys(after.progress).length, annotations: c.highlights };
}
/* Two-way sync with study-data/study-data.json: live and file are merged, each is rewritten only if the merge changed it. */
function syncRepo() {
  const f = IO.readBundleFile(REPO_FILE);
  if (!f.ok) { const message = "study-data/study-data.json was not read (" + f.error + "). Nothing was changed."; console.warn("  study data sync: " + message); return { ok: false, error: message }; }
  const live = bundle(), plan = IO.planSync(live, f.bundle);
  if (plan.liveChanged) { IO.backupLive(DATA_DIR, live); applyBundle(plan.merged); }
  const wrote = IO.writeRepoCopy(REPO_FILE, plan.merged, f.bundle, plan.fileChanged);
  const fromFile = M.describe(plan.fromFile, "From the repo copy"), toFile = wrote ? (plan.fileChanged ? M.describe(plan.toFile, "Added to the repo copy") : "Repo copy reformatted") : "Repo copy already up to date";
  const message = fromFile + ". " + toFile + ".";
  console.log("  study data sync: " + message); remember("last", message, { source: "sync" });
  return { ok: true, message, fromFile: plan.fromFile, toFile: plan.toFile, liveChanged: plan.liveChanged, repoWritten: wrote, file: "study-data/study-data.json" };
}
/* Server start: bring the live files up to schema 2 (with a backup), then fold in the repo copy if it carries anything new. */
function startupSync() {
  const rawP = IO.readJson(DATA_FILE), rawN = IO.readJson(NOTES_FILE);
  const old = (rawP && rawP.schema !== "hub-progress/2") || (rawN && rawN.schema !== "hub-annotations/2") ||
    (rawN && Object.keys(rawN.items || {}).some(k => remapKey(k) !== k));
  if (old) { IO.backupLive(DATA_DIR, bundle()); applyBundle(bundle()); console.log("  study data: .hub-data upgraded to schema 2 (backup kept in .hub-data/backups)"); }
  const f = IO.readBundleFile(REPO_FILE);
  if (!f.ok) { console.warn("  study data: study-data/study-data.json is not usable (" + f.error + "). Left alone."); remember("startup", "The repo copy could not be read, so it was not used: " + f.error); return; }
  if (!f.bundle) return;
  const live = bundle(), plan = IO.planSync(live, f.bundle);
  if (!plan.liveChanged) { remember("startup", "The repo copy had nothing new for this machine."); return; }
  IO.backupLive(DATA_DIR, live); applyBundle(plan.merged);
  const message = M.describe(plan.fromFile, "Merged from study-data/study-data.json at start");
  console.log("  study data: " + message); remember("startup", message);
}
loadStores();
startupSync();

const ID_OK = /^[\w.\-]{1,120}$/;
function readBody(req, cb) {
  let b = ""; req.on("data", c => { b += c; if (b.length > 8e6) req.destroy(); });
  req.on("end", () => { try { cb(null, JSON.parse(b || "{}")); } catch (e) { cb(e); } });
}
/* Replace one document's highlights with the list a browser sent. Records what it removed as tombstones and stamps "updated" on what changed. */
function setDoc(doc, items) {
  const now = new Date().toISOString(), old = notes.items[doc] || [], byOld = new Map(old.map(a => [a.id, a])), keep = new Set(), out = [];
  for (const it of items) {
    if (!it || typeof it !== "object" || typeof it.id !== "string" || !it.id) continue;
    const ex = byOld.get(it.id), t = notes.tombstones[it.id];
    if (!ex && t && (it.created || "") <= t.deletedAt) continue;            /* a stale copy of something already deleted */
    keep.add(it.id);
    const rec = Object.assign({}, it); rec.updated = ex && M.annSig(ex) === M.annSig(it) ? ex.updated : now;
    out.push(rec);
  }
  for (const a of old) if (!keep.has(a.id)) notes.tombstones[a.id] = { doc, deletedAt: now };
  if (out.length) notes.items[doc] = out; else delete notes.items[doc];
  notes.updated = now; saveNotes();
}
function mergeDriverStatus(cb) {
  require("child_process").execFile("git", ["config", "--get", "merge.studydata.driver"], { cwd: ROOT }, (err, out) => cb(!err && !!String(out).trim()));
}
function api(req, res, url) {
  const json = (code, obj) => send(res, code, MIME[".json"], JSON.stringify(obj));
  /* study data: everything personal (progress, highlights, notes) as one bundle, for backup, moving machines or keeping in the repo */
  if (url.pathname === "/__hub/api/export" && req.method === "GET") return json(200, bundle());
  if ((url.pathname === "/__hub/api/sync" || url.pathname === "/__hub/api/export-to-repo") && req.method === "POST") { const r = syncRepo(); return json(r.ok ? 200 : 422, r); }
  if (url.pathname === "/__hub/api/sync-status" && req.method === "GET") return mergeDriverStatus(driver => {
    let backups = 0; try { backups = fs.readdirSync(path.join(DATA_DIR, "backups")).filter(n => /^\d{4}-/.test(n)).length; } catch (_) {}
    json(200, { startup: syncState.startup, last: syncState.last, mergeDriver: driver, backups, keepBackups: IO.KEEP_BACKUPS });
  });
  if (url.pathname === "/__hub/api/settings") {
    if (req.method === "GET") return json(200, settings);
    if (req.method === "POST") return readBody(req, (err, b) => {
      if (err || !b || typeof b.syncOnPush !== "boolean") return json(400, { error: "bad body" });
      settings.syncOnPush = b.syncOnPush; saveSettings(); json(200, settings);
    });
  }
  if (url.pathname === "/__hub/api/reset" && req.method === "POST") {
    /* a reset is a deletion: it is recorded (tombstones, un-marks) so another machine does not bring everything back */
    const now = new Date().toISOString(), before = bundle(); IO.backupLive(DATA_DIR, before);
    for (const doc of Object.keys(notes.items)) for (const a of notes.items[doc]) notes.tombstones[a.id] = { doc, deletedAt: now };
    notes.items = {}; for (const id of Object.keys(progress.items)) progress.items[id] = { read: false, readChanged: now, readAt: null, firstOpened: null, lastOpened: null, opens: 0 };
    progress.updated = notes.updated = now; saveProgress(); saveNotes();
    return json(200, { ok: true });
  }
  if (url.pathname === "/__hub/api/import" && req.method === "POST") return readBody(req, (err, b) => {
    if (err || !b || !b.bundle || typeof b.bundle !== "object") return json(400, { error: "bad body" });
    const r = importBundle(b.bundle, b.mode === "replace" ? "replace" : "merge");
    json(r.ok ? 200 : 400, r);
  });
  if (url.pathname === "/__hub/api/annotations") {
    if (req.method === "GET") return json(200, notes);
    if (req.method === "POST") return readBody(req, (err, b) => {
      if (err || !b || typeof b.doc !== "string" || b.doc.length > 300 || !Array.isArray(b.items) || b.items.length > 1000) return json(400, { error: "bad body" });
      setDoc(b.doc, b.items); json(200, { ok: true });
    });
    return json(405, { error: "method" });
  }
  if (url.pathname === "/__hub/api/progress" && req.method === "GET") return json(200, progress);
  if (req.method !== "POST") return json(405, { error: "method" });
  readBody(req, (err, body) => {
    if (err || !body || !ID_OK.test(String(body.id || ""))) return json(400, { error: "bad id" });
    const id = body.id, now = new Date().toISOString();
    const it = progress.items[id] || (progress.items[id] = { read: false, readChanged: null, readAt: null, firstOpened: null, lastOpened: null, opens: 0 });
    if (url.pathname === "/__hub/api/progress") {
      it.read = !!body.read; it.readAt = it.read ? now : null; it.readChanged = now;
    } else if (url.pathname === "/__hub/api/opened") {
      it.firstOpened = it.firstOpened || now; it.lastOpened = now; it.opens = (it.opens || 0) + 1;
    } else return json(404, { error: "unknown endpoint" });
    progress.updated = now; saveProgress();
    send_all({ type: "progress", id, item: it });
    json(200, { id, item: it });
  });
}
const pending = new Map();
function onChange(_evt, file) {
  if (!file) return;
  const rel = String(file).split(path.sep).join("/");
  if (/(^|\/)\.|node_modules|~$|\.swp$|\.tmp$/.test(rel)) return;
  clearTimeout(pending.get(rel));
  pending.set(rel, setTimeout(() => { pending.delete(rel); console.log("  ↻ " + rel); broadcast(rel); }, 90));
}
try { fs.watch(ROOT, { recursive: true }, onChange); }
catch (e) {   /* very old Node on Linux: fall back to watching each directory */
  (function walk(dir) {
    fs.watch(dir, (ev, f) => f && onChange(ev, path.relative(ROOT, path.join(dir, f))));
    for (const d of fs.readdirSync(dir, { withFileTypes: true }))
      if (d.isDirectory() && !d.name.startsWith(".") && d.name !== "node_modules") walk(path.join(dir, d.name));
  })(ROOT);
}

/* ── HTTP ── */
const INJECT = '<script src="/__hub/live.js"></script>';
function send(res, code, type, body) {
  res.writeHead(code, { "Content-Type": type, "Cache-Control": "no-store" }); res.end(body);
}
http.createServer((req, res) => {
  let url;
  try { url = new URL(req.url.replace(/^\/+/, "/"), "http://x"); } catch (_) { return send(res, 400, MIME[".txt"], "Bad request"); }
  if (url.pathname === "/__hub/events") {
    res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-store", Connection: "keep-alive" });
    res.write("retry: 1000\n\n"); clients.add(res);
    const ping = setInterval(() => res.write(": ping\n\n"), 25000);
    req.on("close", () => { clearInterval(ping); clients.delete(res); });
    return;
  }
  if (url.pathname === "/__hub/live.js") return send(res, 200, MIME[".js"], CLIENT);
  if (url.pathname.startsWith("/__hub/api/")) return api(req, res, url);
  if (/(^|\/)\.hub-data(\/|$)/.test(url.pathname)) return send(res, 403, MIME[".txt"], "Forbidden");

  let rel;
  try { rel = decodeURIComponent(url.pathname); } catch (_) { return send(res, 400, MIME[".txt"], "Bad request"); }
  let file = path.normalize(path.join(ROOT, rel));
  if (!file.startsWith(ROOT)) return send(res, 403, MIME[".txt"], "Forbidden");
  fs.stat(file, (err, st) => {
    if (!err && st.isDirectory()) {
      if (!rel.endsWith("/")) { res.writeHead(301, { Location: url.pathname + "/" + url.search }); return res.end(); }
      file = path.join(file, "index.html");
    }
    fs.readFile(file, (err2, buf) => {
      if (err2) return send(res, 404, MIME[".html"],
        `<!doctype html><meta charset=utf-8><body style="font:16px system-ui;padding:40px;background:#cbe5f7;color:#2a3150">
         <h1>404 — not here (yet)</h1><p><code>${rel.replace(/</g,"&lt;")}</code> doesn't exist.</p><p><a href="/">Back to the hub</a></p>${INJECT}`);
      const ext = path.extname(file).toLowerCase();
      if (ext === ".html") {
        let html = buf.toString("utf8");
        const i = html.lastIndexOf("</body>");
        html = i >= 0 ? html.slice(0, i) + INJECT + html.slice(i) : html + INJECT;
        return send(res, 200, MIME[".html"], html);
      }
      send(res, 200, MIME[ext] || "application/octet-stream", buf);
    });
  });
}).on("clientError", (e, sock) => sock.destroy()).listen(PORT, HOST, () => {
  const u = `http://localhost:${PORT}/`;
  console.log(`\n  Study Hub → ${u}\n  watching ${ROOT}\n  (Ctrl+C to stop)\n`);
  if (process.argv.includes("--open")) {
    const cmd = process.platform === "darwin" ? "open" : process.platform === "win32" ? "start \"\"" : "xdg-open";
    exec(`${cmd} ${u}`);
  }
}).on("error", e => {
  if (e.code === "EADDRINUSE") console.error(`Port ${PORT} is busy — try PORT=${PORT + 1} node server.js`);
  else console.error(e); process.exit(1);
});

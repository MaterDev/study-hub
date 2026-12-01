"use strict";
/* File handling for study data, shared by server.js and the sync scripts (zero dependencies).
   Live data:  <dataDir>/progress.json (hub-progress/2) and <dataDir>/annotations.json (hub-annotations/2, with tombstones).
   Repo copy:  study-data/study-data.json (study-hub-data/2, stable formatting; see shared/study-merge.js). */
const fs = require("fs");
const path = require("path");
const M = require("../../shared/study-merge.js");

const ROOT = path.resolve(__dirname, "..", "..");
const KEEP_BACKUPS = 10;
const TOMBSTONE_DAYS = 400;

function readJson(file) { try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch (_) { return null; } }
function writeAtomic(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = file + ".tmp"; fs.writeFileSync(tmp, text); fs.renameSync(tmp, file);
}
function remapRules(root) { const j = readJson(path.join(root || ROOT, "shared", "path-remap.json")); return (j && j.paths) || []; }
function pruneBefore(now) { return new Date((now || Date.now()) - TOMBSTONE_DAYS * 864e5).toISOString(); }

/* Live data in one bundle (v2, migrated). Missing files give an empty bundle. */
function loadLive(dataDir) {
  const p = readJson(path.join(dataDir, "progress.json")), a = readJson(path.join(dataDir, "annotations.json"));
  return M.migrate({ schema: "study-hub-data/1", exportedAt: M.EPOCH, progress: (p && p.items) || {}, annotations: (a && a.items) || {}, tombstones: (a && a.tombstones) || {} }, { remap: remapRules() });
}
function livePieces(bundle, now) {
  const stamp = now || new Date().toISOString();
  return {
    progress: { schema: "hub-progress/2", updated: stamp, items: bundle.progress },
    notes: { schema: "hub-annotations/2", updated: stamp, items: bundle.annotations, tombstones: bundle.tombstones },
  };
}
function saveLive(dataDir, bundle, now) {
  const x = livePieces(bundle, now);
  writeAtomic(path.join(dataDir, "progress.json"), JSON.stringify(x.progress, null, 2));
  writeAtomic(path.join(dataDir, "annotations.json"), JSON.stringify(x.notes, null, 2));
}

/* Timestamped copy of the live files in <dataDir>/backups/<stamp>/ ; keeps the newest KEEP_BACKUPS. Returns the folder, or null if there was nothing to copy. */
function backupLive(dataDir, bundle, now) {
  const stamp = (now ? new Date(now) : new Date()).toISOString().replace(/[:.]/g, "-");
  const dir = path.join(dataDir, "backups", stamp), x = livePieces(bundle);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "progress.json"), JSON.stringify(x.progress, null, 2));
  fs.writeFileSync(path.join(dir, "annotations.json"), JSON.stringify(x.notes, null, 2));
  try { fs.copyFileSync(path.join(dataDir, "settings.json"), path.join(dir, "settings.json")); } catch (_) {}
  const all = fs.readdirSync(path.join(dataDir, "backups")).filter(n => /^\d{4}-/.test(n)).sort();
  all.slice(0, Math.max(0, all.length - KEEP_BACKUPS)).forEach(n => fs.rmSync(path.join(dataDir, "backups", n), { recursive: true, force: true }));
  return dir;
}

/* Reads and validates a repo copy or backup. Returns { ok:true, bundle, legacy } or { ok:false, error }. A missing file is { ok:true, bundle:null }. */
function readBundleFile(file) {
  if (!fs.existsSync(file)) return { ok: true, bundle: null };
  let raw; try { raw = JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { return { ok: false, error: "Not valid JSON: " + e.message }; }
  try { return { ok: true, bundle: M.migrate(raw, { remap: remapRules() }), legacy: raw.schema !== M.SCHEMA }; } catch (e) { return { ok: false, error: e.message }; }
}
function writeBundleFile(file, bundle) { writeAtomic(file, M.format(bundle)); }

/* Merge live data with the repo copy. Pure with respect to disk unless apply is set.
   Returns { merged, fromFile (summary of what the file added to live), toFile (summary of what live added to the file), liveChanged, fileChanged }. */
function planSync(live, file, now) {
  const base = file || M.emptyBundle(), merged = M.mergeBundles(live, base, { remap: remapRules(), pruneBefore: pruneBefore(now) });
  const fromFile = M.summarize(live, merged), toFile = M.summarize(base, merged);
  return { merged, fromFile, toFile, liveChanged: fromFile.changed, fileChanged: !file || toFile.changed };
}

/* Writes the repo copy when its content changed (new exportedAt) or when its text is not in the stable v2 layout (same exportedAt). Returns true if it wrote. */
function writeRepoCopy(file, merged, existing, contentChanged) {
  const stamp = contentChanged || !existing ? new Date().toISOString() : existing.exportedAt;
  const text = M.format(Object.assign({}, merged, { exportedAt: stamp }));
  let disk = null; try { disk = fs.readFileSync(file, "utf8"); } catch (_) {}
  if (disk === text) return false;
  writeAtomic(file, text); return true;
}

module.exports = { writeRepoCopy, ROOT, KEEP_BACKUPS, readJson, writeAtomic, remapRules, pruneBefore, loadLive, saveLive, livePieces, backupLive, readBundleFile, writeBundleFile, planSync, M };

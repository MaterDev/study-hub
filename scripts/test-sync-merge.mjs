// Tests for two-machine study data sync: the merge rules, file handling, the git merge driver and the server's endpoints.
//   node scripts/test-sync-merge.mjs        (npm test)
// Zero dependencies. Everything runs in a temporary folder; the real .hub-data and study-data/ are never read or written
// (the server under test is started on a free port with HUB_DATA_DIR and HUB_REPO_FILE pointing into that folder).
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import assert from "node:assert/strict";
import { fileURLToPath } from "node:url"; import { createRequire } from "node:module"; import { spawn, spawnSync } from "node:child_process"; import net from "node:net";
const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IO = require("./lib/study-io.cjs"), M = IO.M;
const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "study-sync-test-"));
let n = 0; const mk = name => { const d = path.join(tmpRoot, String(++n) + "-" + name); fs.mkdirSync(d, { recursive: true }); return d; };

const tests = [], T = (name, fn) => tests.push({ name, fn });
const t = (day, h = 12) => `2026-11-${String(day).padStart(2, "0")}T${String(h).padStart(2, "0")}:00:00.000Z`;
const ann = (id, o = {}) => Object.assign({ id, color: "yellow", note: "", quote: "quote " + id, prefix: "p", suffix: "s", created: t(1), updated: t(1) }, o);
const prog = (o = {}) => Object.assign({ read: false, readChanged: null, readAt: null, firstOpened: null, lastOpened: null, opens: 0 }, o);
const bundle = (o = {}) => Object.assign({ schema: "study-hub-data/2", exportedAt: t(1), progress: {}, annotations: {}, tombstones: {} }, o);
const DOC = "lesson:sections/x/lessons/a.html";
const merge = (a, b, o) => M.mergeBundles(a, b, o);
const same = (a, b, msg) => assert.equal(M.canonical(a), M.canonical(b), msg);
const ids = (b, doc = DOC) => ((b.annotations[doc]) || []).map(a => a.id).sort();

/* ---------- merge rules ---------- */
T("both machines add different highlights: both are kept, in either order", () => {
  const A = bundle({ annotations: { [DOC]: [ann("a1", { created: t(2) }), ann("a2", { created: t(3) })] } });
  const B = bundle({ annotations: { [DOC]: [ann("b1", { created: t(2, 13) })], "reading:r1": [ann("b2", { page: 4 })] } });
  const ab = merge(A, B), ba = merge(B, A);
  assert.deepEqual(ids(ab), ["a1", "a2", "b1"]); assert.deepEqual(ids(ab, "reading:r1"), ["b2"]);
  same(ab, ba);
  assert.deepEqual(ab.annotations[DOC].map(a => a.id), ["a1", "b1", "a2"], "ordered by created time");
});
T("both edit the same highlight: the later edit wins as a whole, same answer either way, ties are deterministic", () => {
  const A = bundle({ annotations: { [DOC]: [ann("h", { note: "mine", updated: t(5) })] } }), B = bundle({ annotations: { [DOC]: [ann("h", { note: "theirs", color: "green", updated: t(6) })] } });
  assert.equal(merge(A, B).annotations[DOC][0].note, "theirs"); same(merge(A, B), merge(B, A));
  const C = bundle({ annotations: { [DOC]: [ann("h", { note: "x", updated: t(6) })] } });
  same(merge(B, C), merge(C, B)); assert.equal(merge(B, C).annotations[DOC].length, 1);
});
T("with a common ancestor, a note edited on both sides keeps both texts", () => {
  const base = bundle({ annotations: { [DOC]: [ann("h", { note: "orig" })] } });
  const A = bundle({ annotations: { [DOC]: [ann("h", { note: "<b>mine</b>", updated: t(5) })] } }), B = bundle({ annotations: { [DOC]: [ann("h", { note: "theirs", updated: t(6) })] } });
  const note = merge(A, B, { base }).annotations[DOC][0].note;
  assert.ok(note.startsWith("theirs") && note.includes("<b>mine</b>"), note);
  const one = bundle({ annotations: { [DOC]: [ann("h", { note: "only B edited", updated: t(6) })] } });
  assert.equal(merge(base, one, { base }).annotations[DOC][0].note, "only B edited", "a one-sided edit is not duplicated");
});
T("one machine deletes what the other edits: the later of the two wins, in either order", () => {
  const edit = at => bundle({ annotations: { [DOC]: [ann("h", { note: "edited", updated: at })] } });
  const del = at => bundle({ tombstones: { h: { doc: DOC, deletedAt: at } } });
  for (const [a, b] of [[edit(t(10)), del(t(5))], [del(t(5)), edit(t(10))]]) assert.deepEqual(ids(merge(a, b)), ["h"], "edit after the deletion survives");
  for (const [a, b] of [[edit(t(5)), del(t(10))], [del(t(10)), edit(t(5))]]) { const m = merge(a, b); assert.deepEqual(ids(m), []); assert.ok(m.tombstones.h); }
  assert.deepEqual(ids(merge(edit(t(7)), del(t(7)))), [], "a tie goes to the deletion");
  const m = merge(merge(edit(t(5)), del(t(10))), edit(t(5))); assert.deepEqual(ids(m), [], "a deleted highlight does not come back from an old copy");
});
T("un-marking a lesson on one machine while the other opens it", () => {
  const A = bundle({ progress: { l1: prog({ read: false, readChanged: t(10), firstOpened: t(2), lastOpened: t(3), opens: 2 }) } });
  const B = bundle({ progress: { l1: prog({ read: true, readChanged: t(5), readAt: t(5), firstOpened: t(1), lastOpened: t(12), opens: 4 }) } });
  const m = merge(A, B).progress.l1;
  assert.equal(m.read, false, "the later un-mark is respected"); assert.equal(m.readAt, null);
  assert.equal(m.firstOpened, t(1)); assert.equal(m.lastOpened, t(12)); assert.equal(m.opens, 4);
  same(merge(A, B), merge(B, A));
  const re = bundle({ progress: { l1: prog({ read: true, readChanged: t(15), readAt: t(15), opens: 1 }) } });
  assert.equal(merge(merge(A, B), re).progress.l1.read, true, "a later re-mark wins again");
  same(merge(merge(A, B), re), merge(A, merge(B, re)), "grouping does not matter");
});
T("two machines mark the same lesson read: the read mark and its time are kept", () => {
  const A = bundle({ progress: { l: prog({ read: true, readChanged: t(4), readAt: t(4) }) } }), B = bundle({ progress: { l: prog({ read: true, readChanged: t(4), readAt: t(4) }) } });
  assert.equal(merge(A, B).progress.l.readAt, t(4));
});
T("old format (version 1) files import and migrate", () => {
  const v1 = { schema: "study-hub-data/1", exportedAt: t(3), progress: { l1: { read: true, readAt: t(2), firstOpened: t(1), lastOpened: t(2), opens: 3 }, l2: { read: false, readAt: null, firstOpened: t(1), lastOpened: t(1), opens: 1 } },
    annotations: { [DOC]: [{ id: "o1", color: "blue", note: "n", quote: "q", prefix: "", suffix: "", created: t(2) }] } };
  const m = M.migrate(v1); assert.equal(m.schema, "study-hub-data/2");
  assert.equal(m.progress.l1.readChanged, t(2)); assert.equal(m.progress.l2.readChanged, null);
  assert.equal(m.annotations[DOC][0].updated, t(2), "updated is added from created"); assert.deepEqual(m.tombstones, {});
  const merged = merge(v1, bundle({ progress: { l2: prog({ read: true, readChanged: t(4), readAt: t(4) }) } }));
  assert.equal(merged.progress.l2.read, true); assert.equal(merged.progress.l1.read, true); assert.deepEqual(ids(merged), ["o1"]);
  const s = M.summarize(v1, merged); assert.equal(s.markedRead, 1);
});
T("a version-1 copy that left a highlight out counts as a deletion when the ancestor is known", () => {
  const base = bundle({ annotations: { [DOC]: [ann("k"), ann("gone")] }, progress: { l: prog({ read: true, readChanged: t(2), readAt: t(2) }) } });
  const v1 = { schema: "study-hub-data/1", exportedAt: t(9), progress: { l: { read: false, readAt: null, opens: 0 } }, annotations: { [DOC]: [ann("k")] } };
  const side = M.inferDeletions(base, v1), m = merge(side, base, { base });
  assert.deepEqual(ids(m), ["k"]); assert.equal(m.progress.l.read, false);
});
T("idempotence: merging the same data twice changes nothing, and so does re-formatting", () => {
  const A = bundle({ progress: { l: prog({ read: true, readChanged: t(2), readAt: t(2), opens: 3, lastOpened: t(2) }) }, annotations: { [DOC]: [ann("a"), ann("b", { note: "<i>x</i>" })] }, tombstones: { z: { doc: DOC, deletedAt: t(3) } } });
  same(merge(A, A), A); const once = merge(A, bundle({ annotations: { [DOC]: [ann("c")] } })); same(merge(once, once), once);
  same(merge(once, bundle({ annotations: { [DOC]: [ann("c")] } })), once);
  const text = M.format(once); assert.equal(M.format(JSON.parse(text)), text, "format(parse(format(x))) is unchanged");
  const s = M.summarize(once, merge(once, once)); assert.equal(s.changed, false); assert.equal(M.describe(s), "nothing new");
});
T("stable layout: one lesson and one highlight per line, sorted keys", () => {
  const text = M.format(bundle({ progress: { b: prog(), a: prog() }, annotations: { [DOC]: [ann("a1"), ann("a2")] } }));
  const lines = text.split("\n"); assert.ok(lines.findIndex(l => l.includes('"a": {"read"')) >= 0 && lines.findIndex(l => l.includes('"a": {"read"')) < lines.findIndex(l => l.includes('"b": {"read"')));
  assert.equal(lines.filter(l => /^\s+\{"id":/.test(l)).length, 2); JSON.parse(text);
});
T("malformed input is rejected", () => {
  const bad = [null, [], "x", {}, { schema: "nope" }, { schema: "study-hub-data/9" }, { schema: "study-hub-data/2", progress: [] }, { schema: "study-hub-data/2", annotations: { d: {} } },
    { schema: "study-hub-data/2", annotations: { d: [{ quote: "no id" }] } }, { schema: "study-hub-data/2", tombstones: { x: {} } }, { schema: "study-hub-data/2", progress: { l: 5 } }];
  for (const b of bad) assert.throws(() => M.migrate(b), Error, JSON.stringify(b));
  assert.throws(() => merge(bundle(), { schema: "study-hub-data/2", annotations: { d: [{ id: 5 }] } }));
});
T("path remap: an old key and its new key merge into one list, tombstones follow", () => {
  const remap = [{ from: "sections/old/lessons/", to: "sections/new/lessons/" }], NEW = "lesson:sections/new/lessons/a.html";
  const A = bundle({ annotations: { "lesson:sections/old/lessons/a.html": [ann("h", { note: "old", updated: t(3) }), ann("only-old")] } });
  const B = bundle({ annotations: { [NEW]: [ann("h", { note: "new", updated: t(4) })] }, tombstones: { zz: { doc: "lesson:sections/old/lessons/a.html", deletedAt: t(2) } } });
  const m = merge(A, B, { remap }); assert.deepEqual(Object.keys(m.annotations), [NEW]);
  assert.deepEqual(ids(m, NEW), ["h", "only-old"]); assert.equal(m.annotations[NEW].find(a => a.id === "h").note, "new");
  assert.equal(m.tombstones.zz.doc, NEW); same(m, merge(B, A, { remap }));
  assert.equal(M.migrate(A).annotations["lesson:sections/old/lessons/a.html"].length, 2, "no rules, no rewrite");
  assert.ok(Array.isArray(IO.remapRules(root)), "the real shared/path-remap.json loads");
});
T("tombstones older than the cut-off are pruned", () => {
  const m = merge(bundle({ tombstones: { old: { doc: DOC, deletedAt: "2020-01-01T00:00:00.000Z" }, fresh: { doc: DOC, deletedAt: t(3) } } }), bundle(), { pruneBefore: "2026-01-01T00:00:00.000Z" });
  assert.deepEqual(Object.keys(m.tombstones), ["fresh"]);
});
T("settings merge by last writer per key", () => {
  const A = bundle({ settings: { k: { value: 1, updated: t(2) }, only: { value: "a", updated: t(1) } } }), B = bundle({ settings: { k: { value: 2, updated: t(3) } } });
  const m = merge(A, B); assert.equal(m.settings.k.value, 2); assert.equal(m.settings.only.value, "a"); same(m, merge(B, A));
});
T("convergence: three machines, every order, one result", () => {
  const A = bundle({ annotations: { [DOC]: [ann("a", { updated: t(2) })] }, progress: { l: prog({ read: true, readChanged: t(2), readAt: t(2), opens: 1 }) } });
  const B = bundle({ annotations: { [DOC]: [ann("a", { updated: t(4), note: "b" }), ann("b")] }, tombstones: { c: { doc: DOC, deletedAt: t(3) } }, progress: { l: prog({ read: false, readChanged: t(5), opens: 2 }) } });
  const C = bundle({ annotations: { [DOC]: [ann("c", { updated: t(2) }), ann("a", { updated: t(4), note: "c" })] }, progress: { l: prog({ read: true, readChanged: t(3), readAt: t(3), opens: 7 }) } });
  const r = [merge(merge(A, B), C), merge(A, merge(B, C)), merge(merge(C, A), B), merge(B, merge(C, A))]; r.slice(1).forEach(x => same(r[0], x));
  assert.equal(r[0].progress.l.read, false); assert.equal(r[0].progress.l.opens, 7); assert.deepEqual(ids(r[0]), ["a", "b"]);
});

/* ---------- files ---------- */
T("backups: made before a change, newest 10 kept", () => {
  const d = mk("backup"); const b = bundle({ annotations: { [DOC]: [ann("a")] } }); IO.saveLive(d, b);
  for (let i = 0; i < 13; i++) IO.backupLive(d, b, Date.UTC(2026, 10, 1, 12, i));
  const left = fs.readdirSync(path.join(d, "backups")).sort(); assert.equal(left.length, 10); assert.ok(left[0].startsWith("2026-11-01T12-03"), left[0]);
  assert.ok(fs.existsSync(path.join(d, "backups", left[9], "annotations.json")));
  assert.deepEqual(IO.loadLive(d).annotations[DOC].map(a => a.id), ["a"]);
});
T("readBundleFile refuses a malformed repo copy and says why; a missing file is fine", () => {
  const d = mk("badfile"), f = path.join(d, "s.json");
  assert.deepEqual(IO.readBundleFile(f), { ok: true, bundle: null });
  fs.writeFileSync(f, "{ not json"); assert.equal(IO.readBundleFile(f).ok, false);
  fs.writeFileSync(f, JSON.stringify({ schema: "study-hub-data/2", annotations: { d: [{ nope: 1 }] } })); const r = IO.readBundleFile(f); assert.equal(r.ok, false); assert.match(r.error, /no id/);
});
const syncRun = (data, repo, ...a) => spawnSync(process.execPath, [path.join(root, "scripts", "sync-study-data.mjs"), "--no-server", "--data-dir", data, "--repo-file", repo, ...a], { encoding: "utf8" });
T("sync-data script: merges live and file, both converge, rerun changes nothing, malformed file touches nothing", () => {
  const d = mk("syncscript"), data = path.join(d, "hub"), repo = path.join(d, "study-data.json");
  IO.saveLive(data, bundle({ annotations: { [DOC]: [ann("m1")] }, progress: { l1: prog({ read: true, readChanged: t(2), readAt: t(2) }) } }));
  fs.writeFileSync(repo, JSON.stringify({ schema: "study-hub-data/1", exportedAt: t(3), progress: { l2: { read: true, readAt: t(3), opens: 1 } }, annotations: { [DOC]: [{ id: "f1", color: "green", note: "", quote: "q", prefix: "", suffix: "", created: t(2) }] } }));
  const r1 = syncRun(data, repo); assert.equal(r1.status, 0, r1.stderr); assert.match(r1.stdout, /\+1 highlight/);
  const live = IO.loadLive(data), file = IO.readBundleFile(repo).bundle;
  same(live, file); assert.deepEqual(ids(live), ["f1", "m1"]); assert.ok(live.progress.l1.read && live.progress.l2.read);
  assert.equal(JSON.parse(fs.readFileSync(repo, "utf8")).schema, "study-hub-data/2", "the repo copy is migrated");
  assert.ok(fs.existsSync(path.join(data, "backups")), "backup made before live data changed");
  const before = fs.readFileSync(repo, "utf8"), r2 = syncRun(data, repo); assert.equal(r2.status, 0); assert.equal(fs.readFileSync(repo, "utf8"), before, "second run writes nothing"); assert.match(r2.stdout, /already up to date/);
  fs.writeFileSync(repo, "{ broken"); const liveBefore = fs.readFileSync(path.join(data, "annotations.json"), "utf8"), nb = fs.readdirSync(path.join(data, "backups")).length;
  const r3 = syncRun(data, repo); assert.equal(r3.status, 1); assert.match(r3.stderr, /Nothing was changed/);
  assert.equal(fs.readFileSync(path.join(data, "annotations.json"), "utf8"), liveBefore); assert.equal(fs.readdirSync(path.join(data, "backups")).length, nb); assert.equal(fs.readFileSync(repo, "utf8"), "{ broken");
});
T("sync-data script: skips when 'sync on push' is off, and on a clone with no data", () => {
  const d = mk("skip"), data = path.join(d, "hub"), repo = path.join(d, "s.json"); fs.mkdirSync(data);
  assert.match(syncRun(data, repo).stdout, /No saved study data/); fs.writeFileSync(path.join(data, "settings.json"), '{"syncOnPush":false}'); assert.match(syncRun(data, repo).stdout, /Skipped/); assert.ok(!fs.existsSync(repo));
});

/* ---------- git merge driver ---------- */
const driver = (o, a, b) => spawnSync(process.execPath, [path.join(root, "scripts", "merge-study-data.mjs"), o, a, b], { encoding: "utf8" });
T("merge driver: three-way merge writes the result over 'ours'; malformed input exits 1 and leaves the file alone", () => {
  const d = mk("driver"), w = (nm, b) => { const f = path.join(d, nm); fs.writeFileSync(f, typeof b === "string" ? b : M.format(b)); return f; };
  const base = bundle({ annotations: { [DOC]: [ann("keep"), ann("del")] } });
  const O = w("o", base), A = w("a", merge(base, bundle({ annotations: { [DOC]: [ann("a1")] }, tombstones: { del: { doc: DOC, deletedAt: t(5) } } }))), B = w("b", merge(base, bundle({ annotations: { [DOC]: [ann("b1")] }, progress: { l: prog({ read: true, readChanged: t(6), readAt: t(6) }) } })));
  const r = driver(O, A, B); assert.equal(r.status, 0, r.stderr);
  const out = JSON.parse(fs.readFileSync(A, "utf8")); assert.deepEqual(out.annotations[DOC].map(a => a.id).sort(), ["a1", "b1", "keep"]); assert.ok(out.progress.l.read);
  const bad = w("bad", "<<<<<<< ours\n{}"), before = fs.readFileSync(A, "utf8"), r2 = driver(O, A, bad); assert.equal(r2.status, 1); assert.equal(fs.readFileSync(A, "utf8"), before);
  const empty = w("empty", ""); assert.equal(driver(empty, A, B).status, 0, "no ancestor is fine");
});
T("merge driver, end to end in a throwaway git repo", () => {
  if (spawnSync("git", ["--version"]).status !== 0) return;
  const d = mk("gitrepo"), git = (...a) => spawnSync("git", ["-c", "user.name=t", "-c", "user.email=t@t", "-c", "commit.gpgsign=false", "-c", "core.hooksPath=/dev/null", ...a], { cwd: d, encoding: "utf8" });
  for (const f of ["scripts/merge-study-data.mjs", "scripts/setup-sync.mjs", "scripts/lib/study-io.cjs", "shared/study-merge.js", "shared/path-remap.json", ".gitattributes"]) { fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); fs.copyFileSync(path.join(root, f), path.join(d, f)); }
  git("init", "-q", "-b", "main"); const file = path.join(d, "study-data", "study-data.json"); fs.mkdirSync(path.dirname(file), { recursive: true });
  const base = bundle({ annotations: { [DOC]: [ann("keep"), ann("del")] }, progress: { l: prog({ read: true, readChanged: t(2), readAt: t(2) }) } });
  fs.writeFileSync(file, M.format(base)); git("add", "-A"); git("commit", "-qm", "base");
  const cfg = spawnSync(process.execPath, ["scripts/setup-sync.mjs"], { cwd: d, encoding: "utf8" }); assert.equal(cfg.status, 0, cfg.stdout + cfg.stderr);
  git("checkout", "-qb", "other"); fs.writeFileSync(file, M.format(merge(base, bundle({ annotations: { [DOC]: [ann("b1", { created: t(7) })] }, progress: { l2: prog({ read: true, readChanged: t(7), readAt: t(7) }) } })))); git("commit", "-qam", "machine B");
  git("checkout", "-q", "main"); fs.writeFileSync(file, M.format(merge(base, bundle({ annotations: { [DOC]: [ann("a1", { created: t(7) })] }, tombstones: { del: { doc: DOC, deletedAt: t(6) } }, progress: { l: prog({ read: false, readChanged: t(8) }) } })))); git("commit", "-qam", "machine A");
  const m = git("merge", "other", "-m", "merge machines"); assert.equal(m.status, 0, m.stdout + m.stderr);
  const out = JSON.parse(fs.readFileSync(file, "utf8")); assert.deepEqual(out.annotations[DOC].map(a => a.id).sort(), ["a1", "b1", "keep"]); assert.equal(out.progress.l.read, false); assert.ok(out.progress.l2.read); assert.ok(out.tombstones.del);
  assert.ok(!/<<<<<<<|>>>>>>>/.test(fs.readFileSync(file, "utf8")));
  /* without the driver registered, a plain line merge of the same change conflicts: that is what setup-sync is for */
  git("reset", "-q", "--hard", "HEAD~1"); git("config", "--remove-section", "merge.studydata"); const plain = git("merge", "other", "-m", "plain"); assert.notEqual(plain.status, 0); assert.match(plain.stdout, /CONFLICT/, "plain git conflicts where the driver did not");
});

/* ---------- the server ---------- */
const freePort = () => new Promise(res => { const s = net.createServer().listen(0, "127.0.0.1", () => { const p = s.address().port; s.close(() => res(p)); }); });
async function startServer(dataDir, repoFile) {
  const port = await freePort(), p = spawn(process.execPath, [path.join(root, "server.js")], { env: Object.assign({}, process.env, { PORT: String(port), HUB_DATA_DIR: dataDir, HUB_REPO_FILE: repoFile }), stdio: ["ignore", "pipe", "pipe"] });
  let log = ""; p.stdout.on("data", c => log += c); p.stderr.on("data", c => log += c);
  for (let i = 0; i < 100 && !/Study Hub →/.test(log); i++) await new Promise(r => setTimeout(r, 50));
  assert.match(log, /Study Hub →/, log);
  const base = `http://127.0.0.1:${port}/__hub/api/`;
  const api = async (pth, body, method) => { const r = await fetch(base + pth, { method: method || (body === undefined ? "GET" : "POST"), headers: { "Content-Type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) }); return { status: r.status, body: await r.json() }; };
  return { api, log: () => log, stop: () => new Promise(res => { p.on("exit", res); p.kill(); }) };
}
T("server: highlight deletion leaves a tombstone, edits are stamped, a stale copy cannot resurrect, marks carry readChanged", async () => {
  const d = mk("srv1"), hub = path.join(d, "hub"), repo = path.join(d, "repo.json"), s = await startServer(hub, repo);
  try {
    const a = ann("x1", { created: t(1) }); delete a.updated;
    await s.api("annotations", { doc: DOC, items: [a, ann("x2")] });
    let live = (await s.api("export")).body; const stamp = live.annotations[DOC][0].updated; assert.ok(stamp > t(1), "updated stamped on write");
    await s.api("annotations", { doc: DOC, items: [a, ann("x2")] }); live = (await s.api("export")).body; assert.equal(live.annotations[DOC][0].updated, stamp, "an unchanged highlight keeps its stamp");
    await new Promise(r => setTimeout(r, 5));
    await s.api("annotations", { doc: DOC, items: [Object.assign({}, a, { color: "blue" }), ann("x2")] }); live = (await s.api("export")).body; assert.ok(live.annotations[DOC][0].updated > stamp, "a colour change is stamped"); assert.equal(live.annotations[DOC][0].color, "blue");
    await s.api("annotations", { doc: DOC, items: [ann("x2")] }); live = (await s.api("export")).body; assert.deepEqual(ids(live), ["x2"]); assert.ok(live.tombstones.x1 && live.tombstones.x1.doc === DOC);
    await s.api("annotations", { doc: DOC, items: [a, ann("x2")] }); assert.deepEqual(ids((await s.api("export")).body), ["x2"], "stale copy of a deleted highlight is ignored");
    await s.api("progress", { id: "les1", read: true }); let p = (await s.api("export")).body.progress.les1; assert.ok(p.read && p.readChanged && p.readAt);
    await s.api("progress", { id: "les1", read: false }); p = (await s.api("export")).body.progress.les1; assert.ok(!p.read && p.readChanged && p.readAt === null);
    const onDisk = JSON.parse(fs.readFileSync(path.join(hub, "annotations.json"), "utf8")); assert.equal(onDisk.schema, "hub-annotations/2"); assert.ok(onDisk.tombstones.x1);
  } finally { await s.stop(); }
});
T("server: import merges and reports, replace replaces, malformed is refused untouched, backup made only on change", async () => {
  const d = mk("srv2"), hub = path.join(d, "hub"), repo = path.join(d, "repo.json"), s = await startServer(hub, repo);
  try {
    await s.api("annotations", { doc: DOC, items: [ann("m1")] });
    const incoming = bundle({ annotations: { [DOC]: [ann("i1"), ann("i2")] }, progress: { l: prog({ read: true, readChanged: t(3), readAt: t(3) }) }, tombstones: { m1: { doc: DOC, deletedAt: "2099-01-01T00:00:00.000Z" } } });
    const r = await s.api("import", { bundle: incoming, mode: "merge" }); assert.equal(r.status, 200); assert.match(r.body.message, /\+2 highlights, 1 lesson marked read, 1 deletion applied/, r.body.message);
    const backups = fs.readdirSync(path.join(hub, "backups")).length; assert.ok(backups >= 1);
    const again = await s.api("import", { bundle: incoming, mode: "merge" }); assert.equal(again.body.changed, false); assert.match(again.body.message, /nothing new/); assert.equal(fs.readdirSync(path.join(hub, "backups")).length, backups, "no backup when nothing changed");
    const before = JSON.stringify((await s.api("export")).body.annotations);
    const bad = await s.api("import", { bundle: { schema: "study-hub-data/2", annotations: { d: [{ bad: 1 }] } }, mode: "merge" }); assert.equal(bad.status, 400); assert.match(bad.body.error, /no id/);
    assert.equal(JSON.stringify((await s.api("export")).body.annotations), before);
    const old = await s.api("import", { bundle: { schema: "study-hub-data/1", progress: { z: { read: true, readAt: t(9), opens: 1 } }, annotations: {} }, mode: "merge" }); assert.equal(old.status, 200); assert.ok((await s.api("export")).body.progress.z.read);
    const rep = await s.api("import", { bundle: bundle({ annotations: { [DOC]: [ann("only")] } }), mode: "replace" }); assert.equal(rep.status, 200); assert.deepEqual(ids((await s.api("export")).body), ["only"]);
  } finally { await s.stop(); }
});
T("server: sync writes the repo copy and merges the other way, reset is recorded as a deletion, start-up merges a newer repo copy and upgrades old files", async () => {
  const d = mk("srv3"), hub = path.join(d, "hub"), repo = path.join(d, "repo.json");
  fs.writeFileSync(repo, M.format(bundle({ annotations: { [DOC]: [ann("fromfile")] }, progress: { fl: prog({ read: true, readChanged: t(2), readAt: t(2) }) } })));
  let s = await startServer(hub, repo);
  try {
    assert.match(s.log(), /Merged from study-data\/study-data\.json at start: \+1 highlight, 1 lesson marked read/); assert.deepEqual(ids((await s.api("export")).body), ["fromfile"]);
    const st = (await s.api("sync-status")).body; assert.match(st.startup.message, /\+1 highlight/); assert.equal(typeof st.mergeDriver, "boolean");
    await s.api("annotations", { doc: DOC, items: [ann("fromfile"), ann("local")] });
    const r = await s.api("sync", {}); assert.equal(r.status, 200, JSON.stringify(r.body)); assert.match(r.body.message, /Added to the repo copy: \+1 highlight/);
    same(IO.readBundleFile(repo).bundle, (await s.api("export")).body);
    const r2 = await s.api("sync", {}); assert.equal(r2.body.repoWritten, false); assert.match(r2.body.message, /already up to date/);
    const fileText = fs.readFileSync(repo, "utf8"); fs.writeFileSync(repo, "{ nope"); const r3 = await s.api("sync", {}); assert.equal(r3.status, 422); assert.deepEqual(ids((await s.api("export")).body), ["fromfile", "local"]); assert.equal(fs.readFileSync(repo, "utf8"), "{ nope"); fs.writeFileSync(repo, fileText);
    await s.api("reset", {}); const after = (await s.api("export")).body; assert.deepEqual(ids(after), []); assert.ok(after.tombstones.fromfile && after.tombstones.local); assert.equal(after.progress.fl.read, false);
    const r4 = await s.api("sync", {}); assert.match(r4.body.message, /Added to the repo copy/); assert.deepEqual(ids((await s.api("export")).body), [], "the repo copy did not bring the reset data back");
  } finally { await s.stop(); }
  const hub2 = path.join(d, "hub2"); fs.mkdirSync(hub2);
  fs.writeFileSync(path.join(hub2, "progress.json"), JSON.stringify({ schema: "hub-progress/1", items: { z: { read: true, readAt: t(2), firstOpened: t(1), lastOpened: t(2), opens: 2 } } }));
  fs.writeFileSync(path.join(hub2, "annotations.json"), JSON.stringify({ schema: "hub-annotations/1", items: { [DOC]: [{ id: "legacy", color: "yellow", note: "", quote: "q", prefix: "", suffix: "", created: t(2) }] } }));
  s = await startServer(hub2, path.join(d, "missing.json"));
  try { assert.match(s.log(), /upgraded to schema 2/); const e = (await s.api("export")).body; assert.deepEqual(ids(e), ["legacy"]); assert.equal(e.progress.z.opens, 2); assert.equal(JSON.parse(fs.readFileSync(path.join(hub2, "annotations.json"), "utf8")).schema, "hub-annotations/2"); assert.equal(fs.readdirSync(path.join(hub2, "backups")).length, 1); }
  finally { await s.stop(); }
});

/* ---------- run ---------- */
let failed = 0;
for (const { name, fn } of tests) {
  try { await fn(); console.log("  ok   " + name); } catch (e) { failed++; console.log("  FAIL " + name + "\n       " + String((e && e.stack) || e).split("\n").slice(0, 6).join("\n       ")); }
}
fs.rmSync(tmpRoot, { recursive: true, force: true });
console.log(failed ? `\n${failed} of ${tests.length} failed` : `\nAll ${tests.length} sync tests passed`);
process.exit(failed ? 1 : 0);

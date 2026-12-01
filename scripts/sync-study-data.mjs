// Two-way sync between this machine's study data and study-data/study-data.json (the copy that travels through git).
//   npm run sync-data            merge, then write whichever side the merge changed, so both end up identical
//   npm run sync-data -- --force run even if "Sync on push" is off for this machine
// Run before pushing (Claude does this on this machine). Nothing is ever dropped: highlights, read marks and deletions from both sides are
// combined by the rules in shared/study-merge.js, in whichever order the machines sync. Skips when:
//   - the machine setting "sync on push" is off (DATA panel, or .hub-data/settings.json {"syncOnPush":false}), unless --force, or
//   - there is no saved data here (a fresh clone: the server picks up the repo copy itself when it starts).
// If the hub server is running it does the merge (so its memory and the files stay one thing); otherwise this script works on the files.
// A repo copy that is malformed is refused and nothing is changed. A timestamped backup of .hub-data is made before live data changes.
// Testing: --data-dir <dir> and --repo-file <file> (or HUB_DATA_DIR / HUB_REPO_FILE) point it elsewhere; --no-server never contacts a server.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url"; import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const IO = require("./lib/study-io.cjs"), M = IO.M;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2), flag = n => args.includes(n), opt = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const force = flag("--force"), port = process.env.PORT || 4777;
const dataDir = path.resolve(opt("--data-dir") || process.env.HUB_DATA_DIR || path.join(root, ".hub-data"));
const repoFile = path.resolve(opt("--repo-file") || process.env.HUB_REPO_FILE || path.join(root, "study-data", "study-data.json"));
const settings = Object.assign({ syncOnPush: true }, IO.readJson(path.join(dataDir, "settings.json")) || {});
if (!settings.syncOnPush && !force) { console.log("Sync on push is off for this machine. Skipped."); process.exit(0); }
const base = `http://localhost:${port}/__hub/api/`;
const call = async (p, init) => { const r = await fetch(base + p, Object.assign({ signal: AbortSignal.timeout(4000) }, init)); return { status: r.status, body: await r.json().catch(() => ({})) }; };

let server = null;
if (!flag("--no-server")) { try { server = await call("sync", { method: "POST" }); } catch (_) { server = null; } }
if (server && server.status === 200) { console.log(server.body.message); process.exit(0); }
if (server && server.status === 422) { console.error(server.body.error); process.exit(1); }

const f = IO.readBundleFile(repoFile);
if (!f.ok) { console.error("study-data/study-data.json was not read (" + f.error + "). Nothing was changed."); process.exit(1); }
const rel = p => path.relative(root, p) || p;

if (server) {   /* a server that predates /sync: take its export, write the repo copy, hand the merge back through its own /import */
  const live = (await call("export")).body;
  const plan = IO.planSync(live, f.bundle);
  const wrote = IO.writeRepoCopy(repoFile, plan.merged, f.bundle, plan.fileChanged);
  if (plan.liveChanged) await call("import", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ bundle: plan.merged, mode: "merge" }) });
  console.log(M.describe(plan.fromFile, "From the repo copy") + ". " + (wrote ? "Repo copy updated" : "Repo copy already up to date") + ". (The running server is an older version; restart it to get the new merge.)");
  process.exit(0);
}

const hasLive = ["progress.json", "annotations.json"].some(n => fs.existsSync(path.join(dataDir, n)));
if (!hasLive) { console.log("No saved study data on this machine. Skipped."); process.exit(0); }
const live = IO.loadLive(dataDir), plan = IO.planSync(live, f.bundle);
if (plan.liveChanged) { IO.backupLive(dataDir, live); IO.saveLive(dataDir, plan.merged); }
const wrote = IO.writeRepoCopy(repoFile, plan.merged, f.bundle, plan.fileChanged);
const rawN = IO.readJson(path.join(dataDir, "annotations.json")), rawP = IO.readJson(path.join(dataDir, "progress.json"));
if (!plan.liveChanged && ((rawN && rawN.schema !== "hub-annotations/2") || (rawP && rawP.schema !== "hub-progress/2"))) { IO.backupLive(dataDir, live); IO.saveLive(dataDir, live); console.log("Upgraded " + rel(dataDir) + " to schema 2 (backup kept in backups/)."); }
console.log(M.describe(plan.fromFile, "From the repo copy") + ". " + (wrote ? (plan.fileChanged ? M.describe(plan.toFile, "Added to " + rel(repoFile)) : rel(repoFile) + " reformatted") : rel(repoFile) + " already up to date") + "." + (wrote ? " Commit it with the push." : ""));

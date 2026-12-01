// Clear your personal study data (read progress, highlights, notes) and start over.
//   npm run reset                 asks first, clears .hub-data/
//   npm run reset -- --yes        no question
//   npm run reset -- --repo-copy  also delete the committed copy, study-data/study-data.json
// A reset is recorded as a deletion (highlights get tombstones, read marks are un-marked), so a repo copy or another computer cannot bring
// everything back the next time it syncs; a dated backup of .hub-data is kept first (.hub-data/backups, newest 10).
// If the hub server is running it is told to clear its own memory, so nothing is written back.
// Browser-side copies (the hub's own storage, or the live site's) are cleared from the DATA panel in the hub.
import fs from "node:fs"; import path from "node:path"; import readline from "node:readline"; import { fileURLToPath } from "node:url"; import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const IO = require("./lib/study-io.cjs"), M = IO.M;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2), yes = args.includes("--yes"), repoCopy = args.includes("--repo-copy");
const port = process.env.PORT || 4777;
const dataDir = path.resolve(process.env.HUB_DATA_DIR || path.join(root, ".hub-data"));
const repoFile = path.resolve(process.env.HUB_REPO_FILE || path.join(root, "study-data", "study-data.json"));
const liveFiles = ["progress.json", "annotations.json"].map(n => path.join(dataDir, n)).filter(f => fs.existsSync(f));
const found = liveFiles.concat(repoCopy && fs.existsSync(repoFile) ? [repoFile] : []);
if (!found.length) { console.log("No saved study data found in this folder. Nothing to reset."); process.exit(0); }
{ console.log("This will clear:"); found.forEach(f => console.log("  " + path.relative(root, f))); }
async function ask() {
  if (yes) return true;
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise(res => rl.question("Type yes to continue: ", a => { rl.close(); res(a.trim().toLowerCase() === "yes"); }));
}
if (!(await ask())) { console.log("Nothing changed."); process.exit(0); }
let serverCleared = false;
try { const r = await fetch(`http://localhost:${port}/__hub/api/reset`, { method: "POST", signal: AbortSignal.timeout(4000) }); serverCleared = r.ok; } catch (_) {}
if (!serverCleared && liveFiles.length) {
  /* no server: record the reset in the files themselves, covering whatever the repo copy still holds */
  const live = IO.loadLive(dataDir), file = IO.readBundleFile(repoFile), now = new Date().toISOString();
  IO.backupLive(dataDir, live);
  const all = M.mergeBundles(live, file.ok && file.bundle ? file.bundle : M.emptyBundle(), { remap: IO.remapRules(root) });
  const out = M.emptyBundle(); out.exportedAt = now; out.tombstones = Object.assign({}, all.tombstones);
  Object.keys(all.annotations).forEach(d => all.annotations[d].forEach(a => { out.tombstones[a.id] = { doc: d, deletedAt: now }; }));
  Object.keys(all.progress).forEach(id => { out.progress[id] = { read: false, readChanged: now, readAt: null, firstOpened: null, lastOpened: null, opens: 0 }; });
  IO.saveLive(dataDir, out, now);
}
if (repoCopy) fs.rmSync(repoFile, { force: true });
console.log(serverCleared ? "Cleared, and the running hub server was told to forget it too." : "Cleared.");
console.log("If you also used the hub in a browser, open the DATA panel there and choose Reset my data to clear that copy.");

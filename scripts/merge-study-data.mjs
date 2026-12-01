// Git merge driver for study-data/study-data.json.
//   node scripts/merge-study-data.mjs %O %A %B     (git fills in: common ancestor, ours, theirs)
// Three-way merges the two versions with the same rules the app uses (shared/study-merge.js), writes the result over %A and exits 0.
// If either side cannot be read as study data it exits 1, so git leaves an ordinary conflict for you to look at and nothing is guessed.
// The hub registers it for you: run `npm run setup-sync` once on each machine (.gitattributes already points the file at it).
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url"; import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const IO = require("./lib/study-io.cjs"), M = IO.M;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [ancestorPath, oursPath, theirsPath] = process.argv.slice(2);
if (!ancestorPath || !oursPath || !theirsPath) { console.error("usage: merge-study-data.mjs <ancestor> <ours> <theirs>"); process.exit(2); }

function load(file, label, optional) {
  let text = ""; try { text = fs.readFileSync(file, "utf8"); } catch (_) {}
  if (!text.trim()) { if (optional) return null; throw new Error(label + " is empty"); }
  let raw; try { raw = JSON.parse(text); } catch (e) { throw new Error(label + " is not valid JSON (" + e.message + ")"); }
  try { M.validate(raw); } catch (e) { throw new Error(label + ": " + e.message); }
  return raw;
}
try {
  const base = load(ancestorPath, "the common ancestor", true), ours = load(oursPath, "our version"), theirs = load(theirsPath, "their version");
  const remap = IO.remapRules(root), legacy = r => r.schema !== M.SCHEMA && !r.tombstones;
  /* a version-1 side has no tombstones, so with an ancestor we read what it left out as deletions */
  const side = r => (base && legacy(r) ? M.inferDeletions(base, r) : r);
  const merged = M.mergeBundles(side(ours), side(theirs), { remap, base: base || undefined, pruneBefore: IO.pruneBefore() });
  fs.writeFileSync(oursPath, M.format(merged));
  const sum = M.summarize(side(ours), merged);
  console.log("study-data.json merged: " + M.describe(sum, "from the other side"));
} catch (e) {
  console.error("study-data.json could not be merged automatically: " + e.message);
  process.exit(1);
}

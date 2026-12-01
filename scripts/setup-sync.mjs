// One-time setup, per machine and per clone: tell git to use scripts/merge-study-data.mjs when study-data/study-data.json differs
// between two branches or machines (.gitattributes, which travels with the repo, already maps the file to the driver "studydata").
// A git config entry is local to the clone, so it cannot travel; that is why each computer runs this once.
//   npm run setup-sync            register the driver
//   npm run setup-sync -- --check  show whether it is registered
//   npm run setup-sync -- --remove unregister it
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url"; import { execFileSync } from "node:child_process";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const git = (...a) => { try { return execFileSync("git", a, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch (_) { return ""; } };
if (git("rev-parse", "--is-inside-work-tree") !== "true") { console.error("This folder is not a git clone, so there is nothing to set up."); process.exit(1); }
const DRIVER = "node scripts/merge-study-data.mjs %O %A %B";
const attrs = fs.existsSync(path.join(root, ".gitattributes")) ? fs.readFileSync(path.join(root, ".gitattributes"), "utf8") : "";
const mapped = /^study-data\/study-data\.json\s+merge=studydata\s*$/m.test(attrs);
if (args.includes("--remove")) { git("config", "--unset", "merge.studydata.driver"); git("config", "--unset", "merge.studydata.name"); console.log("Merge driver removed from this clone's git config."); process.exit(0); }
if (!args.includes("--check")) { git("config", "merge.studydata.name", "Study Hub data (merge by id, keep deletions)"); git("config", "merge.studydata.driver", DRIVER); }
const set = git("config", "--get", "merge.studydata.driver");
console.log(set ? "Git merge driver for study-data/study-data.json: set up (" + set + ")" : "Git merge driver for study-data/study-data.json: NOT set up. Run npm run setup-sync.");
if (!mapped) console.log("Warning: .gitattributes does not map study-data/study-data.json to merge=studydata, so git will not call the driver.");
process.exit(set && mapped ? 0 : 1);

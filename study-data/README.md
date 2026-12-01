# Your study data

This folder is where the hub keeps a **copy of your own progress, highlights and notes**, if you choose to export one. Nothing here is created until you ask.

## What counts as study data

- which lessons you have marked as read, and when you last opened them
- the text you highlighted on lesson pages and in the attached readings, with the colour you used
- the notes you wrote on those highlights

## Where it normally lives

While you use the hub, this data is saved outside the repo and stays private:

- with the server running (`npm run dev`), in `.hub-data/` in this folder, which git ignores
- in the browser only, when the hub is served without the server (for example on GitHub Pages)

So a fresh clone starts empty, and a different computer or browser doesn't see your data until you move it.

## Keep a copy in the repo

1. Run the hub with `npm run dev` and open <http://localhost:4777/>.
2. Click **DATA** in the top bar, then **Sync with repo copy**. This merges what is saved here with `study-data/study-data.json` and writes the result to both, so nothing from either side is lost.
3. Commit that file if you want it in the repo.

> **If your repository is public, committing the file publishes your highlights and notes.** Export to the repo only if you are happy for that, or keep the repository private.

You can also use **Download backup** to save the same file anywhere you like, without touching the repo.

## Sync on push (this machine)

On the machine where you work with Claude, the repo copy refreshes whenever Claude pushes: it runs `npm run sync-data` first (a two-way merge, see below) and commits the file if anything changed. This is a machine setting in the DATA panel (**Sync on push**, on by default) and is stored in `.hub-data/settings.json`, so it never travels with the repo. On a fresh clone there is nothing to sync, so nothing happens.

The website (GitHub Pages) never publishes the file: `_config.yml` excludes it, so the live site cannot read it. The repository itself, if public, still shows the file.

## Use it on another computer or after a fresh clone

- Click **DATA**, then **Use repo copy** (reads `study-data/study-data.json`), or **Import file…** to pick a backup you downloaded.
- **Merge** (the default) adds what is new, keeps the newer version of each item and keeps deletions. The panel says what it did, for example "From the file: +3 highlights, 2 lessons marked read, 1 deletion applied". Tick **Replace instead of merge** to start from the file exactly.
- Before an import changes anything, the server keeps a dated backup of `.hub-data` in `.hub-data/backups` (the newest ten are kept). A file that is damaged or not study data is refused, and nothing is touched.
- Optional: tick **Use the repo copy automatically when this browser has no data**. A new visitor, or a new browser, then starts from the file instead of empty. This is off by default.

## Working on two computers

Run the hub from a clone on each computer and let git carry `study-data/study-data.json` between them. The hub merges the two copies instead of letting one overwrite the other, so nothing is lost whichever computer syncs first.

**One-time setup, on each computer:** run `npm run setup-sync` in the clone. It tells git to use `scripts/merge-study-data.mjs` whenever it has to combine two versions of the file, so `git pull` and `git merge` just work. (The setting lives in that clone's git config, so it cannot travel with the repo; that is why each computer does it once. `npm run setup-sync -- --check` tells you whether it is done, and the DATA panel shows it too.) Without it, git treats the file as ordinary text and can report a conflict when both computers changed it; if that happens, abort the merge, run `npm run setup-sync`, and merge again.

**The usual round trip:** work on computer A; the push syncs the file (or run `npm run sync-data`). On computer B, `git pull` and restart the hub: at start it folds in anything new from the file and prints what it merged. Work on B and push. Back on A, pull and restart. You can also click **Sync with repo copy** or **Use repo copy** in the DATA panel without restarting.

**How the merge decides:**

- **Read marks.** Each mark or un-mark is timestamped (`readChanged`); the later one wins, so un-marking a lesson on one computer sticks. The first open and last open dates keep the earliest and latest. The open count keeps the larger of the two, because adding would count the same visits again every time the same file is merged; visits made on both computers in parallel are therefore counted once.
- **Highlights and notes.** They are matched by id. Each change stamps `updated`; the newer copy wins as a whole. When git merges the file and both computers edited the same note differently, the loser's text is kept under the winner's rather than dropped.
- **Deletions.** Deleting a highlight leaves a small record (`tombstones`: id, which page it was on, and when). A highlight survives a deletion only if it was edited after it was deleted. That is what stops a deleted highlight returning from the other computer. Records are kept for about a year. **Reset my data** is recorded the same way (all highlights get deletion records and all read marks are un-marked), so a reset is not undone by the next sync; visit dates and counts can come back from the other copy.
- **Moved lessons.** Highlights are keyed by lesson path; the rules in `shared/path-remap.json` are applied to both sides before merging, so an old key and a new key meet in one list.
- **Not synced.** Machine settings, such as **Sync on push**, stay on the machine.
- **Safe to repeat.** Merging the same data twice changes nothing, and merging in any order gives the same result. The file is written with sorted keys and one lesson or highlight per line, so even a plain text merge usually stays small.

Run `npm test` to check all of this (it never touches your real data).

## Start over

- In the hub: **DATA**, then **Reset my data…** and confirm. This clears the server copy and this browser's copy.
- From a terminal: `npm run reset` (asks first). Add `-- --repo-copy` to also delete the committed `study-data/study-data.json`, or `-- --yes` to skip the question.

Resetting does not touch the lessons or the attached documents, only your own marks.

## The file format

`study-data.json` is plain JSON, one lesson or highlight per line:

```json
{
  "schema": "study-hub-data/2",
  "exportedAt": "2026-12-01T18:00:00.000Z",
  "settings": {},
  "progress": {
    "<lesson id>": {"read":true,"readChanged":"…","readAt":"…","firstOpened":"…","lastOpened":"…","opens":3}
  },
  "annotations": {
    "<page key>": [
      {"id":"…","color":"yellow","note":"<b>html</b>","quote":"…","prefix":"…","suffix":"…","created":"…","updated":"…"}
    ]
  },
  "tombstones": {
    "<highlight id>": {"doc":"<page key>","deletedAt":"…"}
  }
}
```

Version 2 added `readChanged`, `updated`, `tombstones` and `settings`. Version 1 files (`"study-hub-data/1"`, without those) can still be imported anywhere a file is accepted; they are upgraded on the way in (`readChanged` becomes the read time, `updated` becomes the created time). The live files in `.hub-data/` moved to `hub-progress/2` and `hub-annotations/2` in the same change; the server upgrades them when it starts, after making a backup, and `npm run sync-data` upgrades the repo copy.

Highlights are stored by the text they cover, not by position, so they survive small edits to a lesson.

## When a lesson file moves

Progress is keyed by lesson id, so moving a lesson does not affect which lessons are marked read. Highlights and notes, however, are keyed by the lesson's repo path (`lesson:sections/<section>/lessons/<file>.html`; attached readings use `reading:<reading id>`). If a lesson file is moved or renamed, its highlights would be orphaned under the old path unless the keys are remapped:

1. Add the old and new path prefix to `shared/path-remap.json`. The server rewrites matching keys when it starts and when you import a backup, and the hub rewrites them in the browser's own copy, so an old backup or browser cannot bring the old key back.
2. Or run `node scripts/remap-study-data.mjs <old-prefix> <new-prefix>` (add `--apply` to write) with the server stopped. With no prefixes it applies `shared/path-remap.json` to `.hub-data/annotations.json` and `study-data/study-data.json`.
3. Then run `npm run sync-data` so the repo copy matches.

Retitling a section or a lesson, without moving its file, needs none of this.

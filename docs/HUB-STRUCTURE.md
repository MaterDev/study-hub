# Study Hub — structure

> **Building or regenerating a lesson or module?** Follow [`LESSON-STANDARD.md`](LESSON-STANDARD.md) and run `npm run check`. This file describes how the hub is organised and the manifest schema; that one is the enforced structure for lessons.

## Running it

```bash
cd "Misc Tech Research"
npm run dev          # = node server.js --open  → http://localhost:4777
# or: node server.js   ·   PORT=5000 node server.js
```

Or just double-click **`Start Study Hub.command`** in Finder (opens Terminal and starts the server; keep that window open).

No dependencies — `server.js` is plain Node (18+). It serves the folder and hot-reloads while you edit:

- **CSS** changes swap in place — no reload, scroll position kept.
- **Lesson / page** edits reload only that page (inside the hub, just the iframe).
- **Hub / manifest** edits (`index.html`, `shared/*.js`, `sections/registry.js`, `sections/*/manifest.js`, `sections/*/index.html`) reload the hub, which reopens the page you were on.

Opening `index.html` directly from disk still works (no hot reload), because manifests are `.js` files loaded with `<script src>`.

## Layout

```
index.html                 hub shell: sidebar + iframe; nav built from manifests
server.js · package.json   dev server with hot reload
Start Study Hub.command    double-click launcher (macOS)
README.md                  project overview (with banner)
assets/                    README banner (generated)
scripts/                   check-structure.mjs (npm run check) and make-banner.mjs
docs/                      this file and LESSON-STANDARD.md
shared/                    code and styling every page shares
  theme.css                "Sky Cartridge" design system (light skin)
  theme-sega.css           "Console Black" dark skin (inert unless <html data-theme="sega">)
  lesson-meta.js           dated label + read button on every lesson (from its manifest entry)
  hub-progress.js          client for server-side read tracking
  outline.html             renders stubs (?id=<lesson>) and course overviews (?id=<module>)
sections/                  one folder per section — its manifest, home page AND its content
  registry.js              section ids, bands (HUB_BANDS), loader + helpers   ← add new sections here
  section-home.js/.css     renders any section home from its manifest
  <section-id>/
    manifest.js            what the section contains and where it goes (the only source of placement)
    index.html             section home page (copy another, change data-section)
    lessons/               hub-native lessons for this section: <lesson>.html
      <module>/            a multi-page module keeps its shared css/js beside its pages (e.g. aidiff/)
    courses/               imported courses (only where a section has them)
      skin-*.css           re-skin for imported lessons
      <course>/…           imported lessons + examples, original structure kept
.hub-data/progress.json    read/visit history (created by the server; git-ignored, not served as content)
```

Content follows its section: a lesson lives in `sections/<section-id>/lessons/`, and the manifest's `file` points at it
(paths in manifests are relative to the hub root). Moving a lesson means moving the file *and* updating that one `file` field.

## Manifest schema (`hub-section/1`)

Any lesson, stub or module node may carry `"standard": "v1"`, which opts it into the enforced structure in
[`LESSON-STANDARD.md`](LESSON-STANDARD.md). New and regenerated work must carry it; older nodes are exempt until regenerated.

```js
(window.HUB_SECTIONS = window.HUB_SECTIONS || []).push({
  schema: "hub-section/1",
  id: "rendering-performance-motion",  // folder name, unique
  order: 2,                            // position in sidebar / home
  band: "build",                       // id from window.HUB_BANDS in registry.js (sidebar heading)
  title: "…", icon: "🎞️", summary: "One-sentence pitch.",
  created: "2026-10-23", updated: "2026-10-23",
  scope: { purpose, includes[], excludes[], admission[], audience, depth },
  related: ["web-realtime"],
  notes: ["optional free-text notes shown on the section home"],
  children: [ /* nodes */ ]
});
```

**Nodes** nest to any depth:

| type | fields | notes |
|---|---|---|
| `group` | `id, title, summary, children[]` | Folds in the sidebar; shows `built/total` when it contains stubs. |
| `group` + `kind:"module"` | + `home`, `label` (`"MODULE"`/`"COURSE"`), dating fields, optional `source`, `throughline`, `principles`, `paths` | A multi-page module or imported course. `home` can be a file or `outline.html?id=<id>` (auto-generated overview). |
| `lesson` (built) | `id, title, file, pip, blurb, anchors[], examples[]?, standard?` + dating fields | `anchors[].anchor` = an `<h2 id>` in the file. `examples[]` = `{title, file, standalone?}`, shown as sub-items. |
| `lesson` (stub) | `status:"stub", id, title, blurb, file:"outline.html?id=<id>", plan{goals,concepts,takeaways,connections,build,notes}, overlaps[], dates{planned}, history, rebuild` | Planned but not built. Greyed + dashed **STUB** chip in the sidebar; opens its plan. |

### Readings, highlights and notes
Any section, group/module or single lesson may carry `"readings": [{ "id", "kind":"pdf", "tab", "title", "file", "credit" }]` (ids unique hub-wide). A reading attached to a section or module shows as a right-edge tab on every page beneath it; one attached to a lesson shows only on that lesson. A "Notes" tab is added automatically on every lesson page and lists that page's highlights and notes plus those of its readings. PDFs render with the vendored pdf.js (`shared/vendor/pdfjs`) in `shared/hub-reader.js`; the reading position is kept per reading in localStorage.
A PDF whose printed page numbers differ from its PDF pages also carries `"pageMap": { "offset": 50, "romanOffset": 2 }`: PDF page = printed page + `offset` (arabic numbers) or + `romanOffset` (roman front matter). Lessons link their citations to these pages through `shared/hub-cite.js`; the syntax is in `docs/LESSON-STANDARD.md` under "Citing an attached reading".

Highlighting (`shared/hub-annotate.js`) works on lesson pages and PDFs without any change to a lesson, and is never automatic: select text, right-click, and choose a highlight colour (the menu also has Copy, Select all and Highlight and add note). Click a highlight to change its colour or add or edit a note (a small rich-text editor); a note shows a dotted underline and previews on hover. Deleting asks for confirmation, and the Notes tab lists every highlight on the page with inline note editing. Saved by quoted text (not position) in `.hub-data/annotations.json`, which is not committed. A page can opt a region out with `data-no-annotate`.

All `id`s must be unique across the hub. `overlaps` lists ids of related lessons elsewhere (shown on stub pages so new lessons cross-link instead of duplicating).

## Dating (every built lesson and module)

```js
dates: {
  created:  "2026-07-22",   // first built
  updated:  "2026-07-22",   // last CONTENT change (restyles/imports don't count — log them in history)
  verified: "2026-07-22"    // sources/facts last checked
},
history: [ {date, note}, … ],                // append-only
rebuild: { brief, basis: [sources] }         // enough to recreate it
```

Stubs carry `dates.planned` instead. Where dates show:

- **Sidebar:** every lesson row has its last-updated date chip or a STUB chip; course rows show `built/total` + date.
- **Lesson pages:** a dated label above the title (Updated · Created · Sources checked), the parent module's dates, and "History & rebuild notes".
- **Hub cards / section homes:** updated + created dates on every card; module headers show created/updated; a Dates table per section.

**Touching content:** bump `updated` (and `verified` if sources were re-checked) and add a `history` line.
**Building a stub:** create the file, then in the manifest set `status:"built"` (or delete `status`), set `file`, `anchors`, the three dates, `rebuild`, and add the two script tags before `</body>`:
`<script src="ROOT/sections/registry.js"></script>` and `<script src="ROOT/shared/lesson-meta.js"></script>` (ROOT = relative path to the hub root).

## Placing new content

1. Check each section's `scope.admission` and `excludes`; place it where it passes.
2. Fits nowhere → new section: `sections/<id>/manifest.js` + copy any `sections/*/index.html` (change `data-section`) + create `sections/<id>/lessons/` + add the id to `sections/registry.js`.
3. Big curricula become a `kind:"module"` group (label `COURSE`) with phase/cluster groups inside. Plan first, build later — stubs are fine.
4. Consolidate by moving nodes between manifests and updating `scope` text.

## Importing content from another project

Bring over only lessons + learning material (not the old project's tooling, memory or nav). Put files under `sections/<section-id>/courses/<course>/`, keep relative links working, add a re-skin stylesheet (pattern: remap the old design tokens to the hub palette; keep code blocks dark), hide any old nav/sidebar, add `id`s to `<h2>`s for deep links, and describe unbuilt lessons as stubs with their original plans.

## Current sections

Nine sections grouped under three **bands**. A band is a navigation heading only: the sidebar shows its title and one-line summary above the first section of the band. Bands have no page of their own.

| # | Band | Section (folder id) | Contains |
|---|---|---|---|
| 1 | Build | Web engineering (`web-realtime`) | Web realtime foundations + netcode-feasibility spike case study · Course: Web Animation & Motion Graphics · Course: FE Web Performance Workshop |
| 2 | Build | Software craft (`software-craft`) | A Philosophy of Software Design · The Design of Everyday Things · Accelerate and the DORA research (all stubs so far) |
| 3 | Build | Artificial Intelligence (`building-with-ai`) | Agents & tools; context engineering; choosing models · individual AI workflows + the Lovett (2026) module · AI diff material |
| 4 | Build | Platforms (`platforms`) | Courses: Shopify for Developers · WordPress for Front-End & UI Developers |
| 5 | Work with people | Clients & communication (`clients-communication`) | Trust and client relationships (The Trusted Advisor) · Getting to Yes · The Pyramid Principle |
| 6 | Work with people | Leading & planning (`leading-planning`) | The Staff Engineer's Path · Psychological Safety · Shape Up |
| 7 | Work with people | Business & media (`digital-media-advertising`) | State of Digital 2026 module (LUMA Partners), 5 lessons |
| 8 | Think | Mind & philosophy (`mind-philosophy`) | Careenium module (Hofstadter 1982), 4 lessons |
| 9 | Think | Systems & learning (`systems-learning`) | Wiener's Cybernetics module · Thinking in Systems · Make It Stick |

Section folder ids are deliberately kept when a section is retitled or merged, because a lesson's repo path is the key for its saved highlights and notes (see "Moving or renaming lessons" below). The Dec 2026 re-cut did move built lessons into the new folders, so it added remap rules for them.

### Bands
Bands are defined in `window.HUB_BANDS` in `sections/registry.js` (`id`, `title`, `summary`: Build, Work with people, Think). A section joins one with `"band": "<id>"` in its manifest. The sidebar (`buildNav` in `index.html`) draws a band heading (`data-testid="nav-band-<id>"`) before the first section of each band, walking sections in `order`, so keep a band's sections consecutive in `order`. The `W1` to `W9` badge numbers run across all sections regardless of band. A section home's kicker shows the band name. A section with no `band` still renders, just without a heading.

## Notes

- **Read tracking is server-side** (Oct 2026): `server.js` stores read/unread + visit dates in `.hub-data/progress.json`, so it survives browser resets and is shared across browsers. `hub-progress.js` is the client. Mark a lesson read by clicking its diamond in the sidebar or the button on its dated label; courses/groups show `✓read/built`. Without the server (file://) read tracking is simply off. Back up or delete `.hub-data/` to keep/reset history.
- localStorage only holds UI state (collapsed sidebar, open folders) and the decorative coin counter; sessionStorage remembers the open page across hot reloads.
- **Every page has its own address.** The hub keeps the address bar in step with what you are reading, so Back, Forward, reload and copy-paste all work:
  `#/<section-id>` is a section home, `#/<module-or-lesson-id>` a module overview or a lesson, `#/<lesson-id>/<part-id>` a part of a lesson (its manifest anchor `id`, e.g. `#/sod-2/sod2-3`, which scrolls to that `h2`) or one of its examples (`#/<lesson-id>/<lesson-id>-ex0`), and `#/` the stage-select home. Examples: `http://localhost:4777/#/cybernetics`, `#/anim-05`, `#/mind-philosophy`. The same addresses work on the website. Routing lives in the "routing" block of `index.html` (`routeFor`, `setRoute`, `applyRoute`); pages load into the frame with `location.replace` so one click adds one history entry. The page title follows the current page.
- iframe pages talk to the hub with `parent.postMessage({hub:"open"|"section"|"at", id|file}, "*")`.
- Imported 2026-10-23 from `FE Web Performance Workshop` and `Web Animation and Motion Graphics Learning` (originals left untouched). Standalone FE scenario pages (`diagnose-the-page`, `vitals-field-simulator`) intentionally keep their own product-style designs.
- **Global search:** Cmd/Ctrl+P (or the Search button in the top bar) opens a palette that searches everything registered in the manifests: sections, modules/courses, lessons, planned stubs (including their plan text), each lesson's parts (`anchors`) and examples. It only knows what manifests declare, so a lesson that isn't registered, or a part missing from `anchors`, won't be found. Lesson body text is not indexed.
- **Home dashboard** (what you see with no lesson open) is built from the manifests plus your read/visit history, not hand-written: *Continue* (the last lesson you opened, the next unread one in its module, and a progress ring), *What's new* (the latest `history` note per lesson, skipping notes that start with "Restyled" or "Filed under", with bulk "Imported…" notes sorted last on a tie), and *Up next* (the next planned lesson in each course, in manifest order, courses you have started first, each with a "Copy build prompt" button that assembles an agent prompt from the stub's plan). Keep `history` notes meaningful, since they become the feed. There is deliberately no review or due-date concept.

### Study data (progress, highlights, notes)
Personal data lives in `.hub-data/` (server) or browser storage and is never committed. `shared/hub-data.js` adds the DATA panel (export to `study-data/study-data.json`, download, import with merge or replace, optional auto-use of the repo copy, reset); the server routes are `/__hub/api/export`, `/export-to-repo`, `/import` and `/reset`. `npm run reset` clears it from a terminal. See `study-data/README.md`.

### Moving or renaming lessons
Highlights and notes are keyed by `lesson:<repo-relative path>` (readings by their own key), in `.hub-data/annotations.json`, the browser mirror `hub-notes-v1` and `study-data/study-data.json`. Progress is keyed by lesson id and is unaffected by a move. If you move or rename a lesson file, remap its keys with `node scripts/remap-study-data.mjs <old-prefix> <new-prefix>` (see `study-data/README.md`), and add the old-to-new prefix to `PATH_REMAP` in `shared/hub-annotate.js` so a browser that still holds the old key is migrated on load. Changing only a section's title, or a lesson's manifest title, needs no remap.


**The Dec 2026 navigation re-cut (2026-12-01).** Six sections became nine under three bands. Whole modules moved between manifests with their ids, lessons, readings and history intact, and each moved module got a "Filed under ..." history note (the What's new feed skips those). Built lesson files and reading PDFs went with them to the new section folders (`git mv`, so history follows), every manifest path was rewritten, and `shared/path-remap.json` gained one rule per moved built-lesson prefix: `the-trusted-advisor`, `gty-`, `pyr-` to `clients-communication`; `sep-` to `leading-planning`; `mis-` and `cybernetics-` to `systems-learning`. The older `systems-information` rule now points at `systems-learning` too, because rules do not chain. The server re-applies the remap on restart. The old `soft-skills` folder is gone. Lesson and module ids did not change, so progress, routes (`#/<id>`) and the search index are unaffected; only `#/soft-skills` (the old section home) no longer exists.

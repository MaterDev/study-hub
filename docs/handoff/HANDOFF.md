# Handoff: finish the Immersive 3D Efficiency Lab and review the Digital Mandir study

Written 2026-12-10 by Claude for Key Clark. The agent picking this up (Cursor) should read this whole file, then `CLAUDE.md`, `docs/HUB-STRUCTURE.md` and `docs/LESSON-STANDARD.md`, then work through Part A, Part B and Part C in order. Everything you need is in the repo or in `docs/handoff/`. Do not rely on any chat history.

---

## 0. What this is and why (read first)

**The hub.** `/Users/key/Documents/Claude/Projects/Misc Tech Research` is Key's Study Hub: a local zero-dependency study app (`node server.js`, port 4777) that is also published as a static GitHub Pages site (`MaterDev/study-hub`, public). Lessons are standalone HTML pages shown in the hub's iframe, described by manifests under `sections/*/manifest.js`.

**The goal.** Key built *A Digital Mandir* (a small, dim 3D shrine; one static site; Three.js r152.2; live at a-digital-mandir.netlify.app) in one evening of directing an agent. The code now lives in the `digital-mandir` folder of https://github.com/MaterDev/study-hub_projects (`/Users/key/Code/StudyHub/projects/digital-mandir`). When these notes were written it was its own repo, github.com/MaterDev/digital-mandir, at `/Users/key/Code/digital-mandir`. He did not architect it, and performance and mobile came late. **Key's real goal is to learn how to make better 3D immersive experiences.** He wants *examples, techniques, demonstrated efficiencies and tricks, and visual explanations he can try.* The next experience he builds will be **mobile-first, tuned for an iPhone 14, then scaled up to a desk, polished, any technique that performs, deployable on Cloudflare with no server.**

**How Key learns.** Visually. Real renders, special renders, annotated images, the same picture order on every project study (the view with no labels; the labels, one idea each; the phone and the desk together; one line on what to do next). Words stay short. Small interactive demos isolate one topic and can be turned on together. Key's own words: **"A demo is a toy for the idea. It is not the shrine, and it is not a measurement."** And: **"Do not invent mesh LODs, a measured frame rate, or a profile from a physical phone."**

**The two modules (this is the structure):**
1. **A Digital Mandir** (module id `digital-mandir`, section `project-studies`): the *study*. Seven lessons `mandir-1` to `mandir-7` plus a front page (`overview.html`) with the lesson map. **DONE and committed** (see Part B for what still needs reviewing).
2. **Immersive 3D Efficiency Lab** (module id `immersive-lab`, section `web-realtime` = "Web engineering"): the *technique half*. Six lessons `lab3d-1` to `lab3d-6` with live toy demos built on a vendored Three.js. **PARTLY DONE: this is Part A.**

---

## 1. Current state of the repo (verify with `git status` and `git log --oneline -15`)

Committed locally and **not pushed** (the last push was before the Mandir rebuild). Recent local commits include: the Project studies rebuild (`8c49810`), the toy engine (`4d8cf23`), the capture kit, the reformatted README reading plus Key's history reading, collapsible sidebar bands, and others. `git log origin/main..main` lists them all.

**Status update after the builders were stopped (2026-12-10):** the two builders were stopped on request. `lab3d-1`, `lab3d-2`, `lab3d-3` and `lab3d-4` all end with `</body></html>`, so they are *complete in structure*, but `lab3d-3` was being edited when it was stopped (its last test was mid-run, a mode-switch test bug in the shadow-mode toy: the mode ended at real-time; confirm that the static shadow mode toy works and re-bakes correctly). Treat 1 to 3 as *drafts that have not passed Part A2*. `lab3d-5` and `lab3d-6` do not exist and must be built. No node JSON exists for lab3d-1/2/3/5/6 (generate them with the script in A6).

**Earlier note:** `sections/web-realtime/lessons/lab3d-1-draw-less.html`, `lab3d-2-pixels.html`, `lab3d-3-light-shadow.html`, `lab3d-4-assets.html`, and `docs/handoff/`. Two builder agents may *still have been writing files when this handoff was made*: they were building `lab3d-1`, `lab3d-2`, `lab3d-6` (one agent) and `lab3d-3`, `lab3d-5` (another). `lab3d-4` was reported finished and tested. So **some of the lab3d files may be complete, some half-written, some missing.** Part A step 1 tells you how to tell.

**Not in any manifest yet:** all lab lessons and the `immersive-lab` module.

**What exists and works (do not rebuild):**
- `shared/lab3d.js` + `shared/vendor/three/` (Three.js r184, MIT, from a local install; the Mandir itself is r152.2): the toy engine. Read `shared/lab3d.js` and `shared/vendor/three/README.md`. It was smoke-tested in headless Chromium.
- The capture kit: `sections/project-studies/media/` (`kit-index.md` explains every image; `kit-metrics.json` has the counts) and the lab scripts `sections/project-studies/lab/` (README explains how to rerun). Real renders and counts from the page's own code, taken in headless Chromium with a **software renderer** (so *no frame times are meaningful*; counts are real; texture bytes are estimates).
- Key's history of the build, typeset as a reading: `sections/project-studies/readings/how-it-was-made.pdf` (reading id `mandir-history`; plain text in `docs/handoff/mandir-history.md`); the README reading `a-digital-mandir.pdf` (id `mandir-readme`).
- Builder briefs with every rule and source list: `docs/handoff/mandir-lessons-brief.md` (general rules) and `docs/handoff/lab-lessons-brief.md` (lab rules). **Read both; they are the spec for the lab lessons.**
- Node JSON for the lessons built so far: `docs/handoff/lab-z-nodes.json` (lab3d-4). The Mandir nodes are already in `sections/project-studies/manifest.js`.

---

## PART A. Finish and merge the lab

### A1. Take stock
Run from the repo root:

```bash
ls -la sections/web-realtime/lessons | grep lab3d
for f in sections/web-realtime/lessons/lab3d-*.html; do echo "== $f"; wc -c "$f"; grep -c 'id="sec-src"' "$f"; tail -c 200 "$f" | grep -c '</html>'; done
```

A lesson file is **complete** if it ends with `</html>`, contains `id="sec-src"`, has the two closing scripts (`sections/registry.js`, `shared/lesson-meta.js`), and its inline scripts parse (A2). If a file is missing or truncated, it must be **built or finished** (A4). Known at handoff time: `lab3d-4` complete; `lab3d-1`, `lab3d-2`, `lab3d-3` exist but were not confirmed complete; `lab3d-5`, `lab3d-6` did not exist yet.

### A2. Validate each existing lab lesson
```bash
# inline scripts parse (module scripts need --input-type=module)
python3 - <<'PY'
import re,sys,glob,subprocess,tempfile,os
for f in sorted(glob.glob("sections/web-realtime/lessons/lab3d-*.html")):
    s=open(f).read(); bad=0
    for i,m in enumerate(re.finditer(r'<script([^>]*)>([\s\S]*?)</script>',s)):
        attrs,body=m.group(1),m.group(2)
        if 'src=' in attrs or not body.strip(): continue
        ext='.mjs' if 'type="module"' in attrs else '.js'
        t=tempfile.NamedTemporaryFile('w',suffix=ext,delete=False); t.write(body); t.close()
        r=subprocess.run(['node','--check',t.name],capture_output=True,text=True)
        if r.returncode: bad+=1; print(f,'script',i,r.stderr.splitlines()[:3])
        os.unlink(t.name)
    ids=set(re.findall(r'<h2 id="([^"]+)"',s))
    print(f,'h2 ids:',sorted(ids),'script errors:',bad)
PY
```

Then **drive each page for real** with Playwright (headless, software renderer, no downloads; this exact setup worked). Save as `/tmp/labtest.mjs` (outside the repo) and run `node /tmp/labtest.mjs sections/web-realtime/lessons/lab3d-1-draw-less.html` for each lesson:

```js
import { createRequire } from 'node:module';
const require = createRequire('/Users/key/Code/inspire-monorepo/package.json');
const { chromium } = require('playwright-core');
const file = process.argv[2];
const b = await chromium.launch({ args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
for (const vp of [{width:390,height:844},{width:1200,height:900}]) {
  const p = await b.newPage({ viewport: vp });
  const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
  await p.goto('http://localhost:4777/' + file); await p.waitForTimeout(2500);
  const n = await p.evaluate(async () => { let c=0; for (const b of document.querySelectorAll('button')) { try { b.click(); c++; } catch(e){} await new Promise(r=>setTimeout(r,30)); }
    for (const r of document.querySelectorAll('input[type=range]')) { r.value=(+r.min + +r.max)/2; r.dispatchEvent(new Event('input',{bubbles:true})); }
    for (const s of document.querySelectorAll('select')) { if (s.options.length>1) { s.selectedIndex=1; s.dispatchEvent(new Event('change',{bubbles:true})); } }
    return { clicked:c, overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth+2, stages: document.querySelectorAll('[data-testid$="-readout"]').length }; });
  await p.waitForTimeout(800);
  console.log(JSON.stringify({file, vp, n, errs}));
  await p.screenshot({ path: `/tmp/${file.split('/').pop()}-${vp.width}.png`, fullPage: false });
  await p.close();
}
await b.close();
```

Look at the screenshots (they are real). A lab lesson must: load with **zero page errors**, show a **WebGL readout** (draw calls, triangles, pixels) on each 3D toy, not overflow horizontally at 390 px, and every control must do something visible.

> This is a *test* browser, separate from the user's pane. Navigating directly to a lesson URL in **this headless test browser** is fine. Never navigate Key's own browser pane to a raw lesson URL (Part C rules).

### A3. Fix what the validation finds
Typical issues: truncated file, a toy that throws, controls without `data-testid`, hard-coded light colours (dark skin unreadable), horizontal overflow on a phone, a toy missing the "Toy" label or the master toggle, a statement about the Mandir the kit does not support. Compare against the *requirements* in `docs/handoff/lab-lessons-brief.md`, "Format of every lab lesson". The honesty rules there are non-negotiable.

### A4. Build or finish any missing lab lesson
Use `docs/handoff/lab-lessons-brief.md` and `docs/handoff/mandir-lessons-brief.md` as the full spec. Look at `lab3d-4-assets.html` (the finished one) as the pattern for page structure, toy wiring with `createStage` from `../../../shared/lab3d.js`, captions, "In the Mandir" panels, hub links and the "How solid is this?" note. Write HTML with Bash/Python (or an editor that does not auto-open it as a raw page); never open lesson files as `file://` tabs.

The lessons to exist (titles are fixed; Mandir lessons link to them by these ids):

| id | file | title | the one idea |
|---|---|---|---|
| `lab3d-1` | `lab3d-1-draw-less.html` | 1. Draw less: calls, instancing and culling | draw calls are the unit of cost; instance, merge, cull. Mandir: 314 meshes, 220 draw calls (desktop) / 101 (phone), `diya.glb` placed 11 times, no instancing |
| `lab3d-2` | `lab3d-2-pixels.html` | 2. Pixels: resolution, antialiasing and scale | pixels per frame = width x height x ratio squared. Mandir phone draws 390x844 at ratio 1 = 329,160 vs desktop 1,440,000 vs an uncapped iPhone 14 at ratio 3 = 2,962,440 |
| `lab3d-3` | `lab3d-3-light-shadow.html` | 3. Light and shadow on a budget | shadow modes (none, real-time, static, blob, baked), light count, cheap tricks (emissive, sprites, fog). Mandir: static shadow map, 7 vs 4 lights |
| `lab3d-4` | `lab3d-4-assets.html` | 4. Make assets fit a phone | **built**: texture memory, resize, geometry quantization (idea behind Draco/Meshopt), instancing, loading strategy, master toggle |
| `lab3d-5` | `lab3d-5-tricks.html` | 5. Tricks the Mandir uses, and a few it doesn't | freeze static (`matrixAutoUpdate=false`), render cadence cap (18/24/30 fps still), sprite flipbooks, **prewarm** (first-pan hitch), tier by capability, capped full-screen passes |
| `lab3d-6` | `lab3d-6-starter.html` | 6. A mobile-first starter you can bend | one combined toy: tier control, budget HUD of counts, "start from the phone" vs "cut down from the desk" ladders, master turn-on-together |

Each lab lesson **must** have: the "you are here" strip (THE PROJECT SHOWS / YOU LEARN / NEXT TIME YOU; texts are in the brief's task text and below), 400 to 800 words of short prose, at least two toys each isolating one idea with a readout of draw calls/triangles/pixels (the readout is **counts**; "this device" fps is allowed but is never a phone's), a **master control that turns the lesson's toys on together**, an "In the Mandir" panel with the real kit image + real numbers + a short `scene.js` excerpt with line numbers, a "Do this next time" list of 3 to 5 actions, a collapsed "How solid is this?" note, sources verified to load, and an **"r184 vs r152.2" annotation** wherever behaviour differs (verify in the three.js migration guide; do not guess).

Strip text per lesson (use verbatim):
- lab3d-1: PROJECT SHOWS "314 meshes, 220 draw calls, one statue file placed eleven times" / LEARN "a draw call is the unit of cost for a scene, and how to reduce them" / NEXT TIME "decide what to merge, instance or cull before choosing models"
- lab3d-2: "a phone asked for 329,160 pixels, a desktop for 1,440,000" / "pixels are the other big cost; pixel ratio, edge caps and antialiasing control them" / "set the phone pixel budget first"
- lab3d-3: "a phone with no shadow map and brighter lights, a desktop with seven lights" / "lights and shadows are costs you can swap for cheaper looks" / "decide which lights and shadows are worth a frame"
- lab3d-4: (already in the file)
- lab3d-5: "a room frozen after loading, flames that stay live, a frame-rate cap" / "the small tricks that make an immersive page cheap" / "build them in from the start"
- lab3d-6: "the Mandir's tier switch and budgets" / "how to start from the phone tier and add desk features only while a frame fits" / "begin the next room from this starter"

### A5. Hard facts the lab lessons may state (all from the capture kit or `scene.js`; do not exceed these)
- Tier code (`scene.js` ~18-23): `phone` if coarse pointer and short side < 540; `tablet` if coarse; else `desktop`. Not a GPU measurement.
- Per tier: antialias only on desktop; shadow map only on desktop, `autoUpdate=false` with one `needsUpdate` (static shadows); `powerPreference` high-performance vs low-power; anisotropy 1/2/4; pixel-ratio caps 1/1.1/1.35 and longest-edge caps 780/1080/1440 px (`resize()` ~1106-1113); hemisphere light 0.22 (desktop) vs 0.62 plus extra ambient and brighter directional on non-desktop; smoke puffs 2 vs 4; still-scene render cap 18/24/30 fps (`frame()` ~2750-2760), every frame while busy on desktop; `freezeStatic()` (~2644); journey render targets capped at 560/800/1280 px; FOV 64, camera y 1.02; the heavier `glass.js` and `blackhole.js` effect modules are **not fetched on phone**.
- Kit counts (desktop / phone): draw calls 220 / 101; triangles 129,404 / 38,874; pixels per frame 1,440,000 (ratio 1) / 329,160 (390x844 at ratio 1); lights 7 / 4. Whole scene: 314 meshes, 55 sprites, 383,167 triangles, models about **97 percent** of triangles (373,097 of 383,167).
- Same files: the 28 model files requested on desktop and phone are identical in URL and bytes (72,693,736 bytes total). The loss on the phone is in how things are drawn, not in the files. `diya.glb` 11 placements, `bell.glb` 6, `trishul.glb` 2, each parsed again.
- Not used by the Mandir: Draco, Meshopt, KTX2 loaders (only `GLTFLoader` is imported), instancing, mesh LODs, downsizing of embedded textures (several are 4096 px), loading audio only after a tap (`om.mp3` 19.2 MB and `journey.mp3` 2.47 MB are fetched at load on both tiers).
- First-pan hitch (a scripted pan, counts not times): first pan = 64 shader compiles and 54 texture allocations (desktop), 64 and 82 (phone); second pan = 0. A prewarm (initTexture on every map, `renderer.compile`, one render with culling off) moves it all up front and leaves both pans at 0 but uploads about 1.5 to 1.8 GiB (estimate) at once.
- Never state: a phone frame rate, a phone profile, a Mandir mesh LOD, device timings from the kit, or that the kit's texture-memory estimate *caused* the phone crash (it is a plausible cause only).

### A6. Merge the lab into the manifest
After every lab lesson passes A2 to A3, create the node JSON for each lesson not already in `docs/handoff/` (a helper that reads the HTML is below), then merge.

Generate a lesson node from a file (run per file; adjust `ID` and `NUM`):
```bash
python3 - <<'PY'
import re,json,sys
ID,NUM,FILE="lab3d-1",1,"sections/web-realtime/lessons/lab3d-1-draw-less.html"
s=open(FILE).read()
title=re.search(r'<h1[^>]*>(.*?)</h1>',s,re.S).group(1); title=re.sub(r'<[^>]+>','',title).strip()
blurb=re.search(r'<p class="subtitle"[^>]*>(.*?)</p>',s,re.S).group(1); blurb=re.sub(r'<[^>]+>','',blurb).strip()
anchors=[{"id":f"{ID}-{i+1}" if h!="sec-src" else f"{ID}-src","title":re.sub(r'<[^>]+>','',t).strip().lstrip("0123456789 ").strip(),"anchor":h}
         for i,(h,t) in enumerate(re.findall(r'<h2 id="([^"]+)"[^>]*>(.*?)</h2>',s,re.S))]
node={"type":"lesson","id":ID,"title":title if title[0].isdigit() else f"{NUM}. {title}","pip":"#3d6fb4","blurb":blurb,"file":FILE,"anchors":anchors,
 "dates":{"created":"2026-12-10","updated":"2026-12-10","verified":"2026-12-10"},
 "history":[{"date":"2026-12-10","note":"Built with live toy demos and the Mandir's real renders and counts"}],
 "rebuild":{"brief":"Toy-led lesson built on shared/lab3d.js (vendored Three.js r184) with the Digital Mandir capture kit as the worked example. See docs/handoff/lab-lessons-brief.md.","basis":["sections/project-studies/media/kit-index.md and kit-metrics.json","/Users/key/Code/digital-mandir shiva-shakti-assets/scene.js, read December 2026"]},
 "standard":"v1"}
json.dump(node,open(f"/tmp/{ID}-node.json","w"),indent=2,ensure_ascii=False); print(open(f"/tmp/{ID}-node.json").read()[:400])
PY
```
(The anchor ids and titles must be real: check each `anchors[].anchor` exists as an `<h2 id>` in the file. Add `basis` entries for the actual sources used and fix any `title` the script mangles. The existing node in `docs/handoff/lab-z-nodes.json` is a model.)

Then add the module to `sections/web-realtime/manifest.js` as a new child of the section's `children` (after the existing modules; the manifest is a `.push({...})` call holding JSON; edit it by parsing the JSON between the first `.push(` and the final `);`, as earlier scripts did, so the file stays valid):

```json
{
  "type": "group", "kind": "module", "label": "MODULE",
  "id": "immersive-lab",
  "title": "Module: Immersive 3D Efficiency Lab",
  "summary": "Small live toy demos of the techniques that make a 3D page cheap enough for a phone: draw less, fewer pixels, cheaper light, lighter assets, small tricks, and a mobile-first starter. Each toy sits beside the real thing in A Digital Mandir.",
  "home": "shared/outline.html?id=immersive-lab",
  "pip": "#3d6fb4",
  "standard": "v1",
  "source": "Three.js documentation and manual; MDN WebGL best practices; Khronos glTF extensions; glTF-Transform docs; Cloudflare Pages docs; A Digital Mandir (the digital-mandir folder in github.com/MaterDev/study-hub_projects) via the capture kit",
  "dates": {"created": "2026-12-10", "updated": "2026-12-10", "verified": "2026-12-10"},
  "history": [{"date": "2026-12-10", "note": "Opened the lab: six toy-led lessons on drawing less, pixels, light, assets, small tricks and a mobile-first starter"}],
  "rebuild": {"brief": "Six toy-led lessons on a shared toy engine (shared/lab3d.js, vendored Three.js r184).", "basis": ["docs/handoff/lab-lessons-brief.md", "sections/project-studies/media/kit-index.md"]},
  "children": [ ...the six lesson nodes in order... ]
}
```
Also update the section's `updated` date. Add to the section manifest's `scope.includes` one line: "Small live toy demos of 3D efficiency techniques (draw calls, pixels, light, assets)" if the scope does not already cover it (it already lists WebGL/WebGPU and shaders for UI and creative work, so only add if `npm run check` or review says it is out of scope).

### A7. Fix the links from the Mandir lessons to the lab
`mandir-1` to `mandir-7` link to the lab as "Try it: lab3d-N". Verify every such link:
```bash
grep -o 'data-open="lab3d-[0-9]"[^>]*href="[^"]*"' sections/project-studies/lessons/*.html | sort -u
grep -o '\.\./\.\./web-realtime/lessons/lab3d-[^"]*' sections/project-studies/lessons/*.html | sort -u
```
Each `data-open` must be one of `lab3d-1`..`lab3d-6` (matches the manifest ids), and each `href` fallback must resolve from `sections/project-studies/lessons/` to the real file (e.g. `../../web-realtime/lessons/lab3d-1-draw-less.html`). `mandir-3` and `mandir-4` build their links from a base string `../../web-realtime/lessons/lab3d-`; if it does not append the right filename, replace it with the full filenames from the table in A4. Also check the lab lessons' own links back to `mandir-1`..`mandir-7` and to existing hub lessons (`anim-01`, `anim-04`, `gameloops`, `latency`, `fe-1.1`, `subagents`, `ctxeng`, `clivsmcp`, `modelstudio`; planned stubs `anim-12`, `anim-13`, `anim-14`, `fe-2.1`, `fe-8.5`, `fe-9.4`, `su-1`).

### A8. Check, rebuild index, crawl
```bash
npm run index          # rebuilds shared/search-index.json and shared/library-facts.json (the check fails if they are stale)
npm run check          # must say Structure OK
npm test               # sync merge and ask-prompt tests, must pass
```
Then crawl every manifest page, home and reading and report any non-200 (the server must be running; start it per Part C):
```bash
node -e '
global.window={};for(const s of require("fs").readdirSync("sections")){try{require("./sections/"+s+"/manifest.js")}catch(e){}}
const urls=new Set();const walk=n=>{if(!n)return;if(Array.isArray(n))return n.forEach(walk);for(const k of["file","home"])if(n[k])urls.add(n[k]);(n.readings||[]).forEach(r=>r.file&&urls.add(r.file));walk(n.children)};
window.HUB_SECTIONS.forEach(s=>{urls.add("sections/"+s.id+"/index.html");walk(s.children)});
(async()=>{let bad=0;for(const u of urls){const r=await fetch("http://localhost:4777/"+u.split("#")[0]);if(r.status!==200){bad++;console.log(r.status,u)}}console.log(urls.size,"urls,",bad,"bad")})()'
```

---

## PART B. Review of the Digital Mandir study (all seven lessons and the front page)

The lessons were written by builder agents who could **not look at them in a browser**. Claude loaded each in the hub, clicked every control (no errors, no broken images, no horizontal overflow), checked colour contrast (clean) and looked at: the front-page map, the "scene in numbers" bars, the layer stepper with its pixel-difference overlay (works well) and the cut toggles. **Everything else needs your eyes.** For each lesson do B1 to B4.

### B1. Look at it (both skins, phone width)
Start the server and open the hub per Part C. In the hub (never a raw page): click `Review > Project studies > A Digital Mandir`, then each lesson. Use the LIGHT/DARK toggle. Use the browser tool's mobile preset (375x812) once per lesson. For each lesson check: the strip is at the top; the contents block; pictures load and are *annotated* (callouts over the real renders); each toy works and has a master/together control where the brief says; text on coloured fills is readable in dark; nothing overflows at 390 px; the "How solid is this?" note is collapsed; "Do this next time" is at the end.

### B2. Check against Key's requirements (the original ask)
Tick each; fix or report what is missing. Mandir lessons map as follows:
1. **Architecture and design on the picture of the room** (page, scene, camera, loop; design reading): `mandir-2`.
2. **Which phone cuts were used and which were available; the statues are the same files**: `mandir-3` (cut toggles, stack, same-files proof, 17 strategy cards USED / NOT USED).
3. **Start from the phone and add desk features only while a frame fits**: `mandir-4` (two ladders, budgets) and `lab3d-6`.
4. **Why layout tools go quiet on one canvas; how to see the cost of a frame; real iPhone = Safari's inspector from a Mac, Chrome remote debugging is for Android**: `mandir-5`.
5. **Adaptations that are hard to see made visible and tryable, small demos that isolate one idea and combine**: the lab (`lab3d-1`..`6`) plus the toggles in `mandir-2`..`mandir-6`.
6. **A process for turning the experience into video, explained from what was actually built; do not invent a pipeline**: `mandir-6`. Verify it says the film and poster were **not finished**, the recording plan was the page itself (capture the canvas and audio, then encode), and that general recording methods appear only in a separate "options that exist" box.
7. **Project studies is its own section, not under Build; the band headings collapse**: done in the hub (verify the sidebar: Review band, collapsed by default).
8. **Reading = the project README**: done (`The README` tab, plus Key's history as a second reading, `How it was made`).
9. **Short words, hub style, both skins, hub lesson standard**: verify per lesson.
10. **Connect to performance ideas already in the hub, do not start a second course**: check links to `anim-01`, `anim-04`, `gameloops`, `latency`, `fe-1.1`, Shape Up (planned) and that nothing re-teaches them.
11. **Do not invent mesh LODs, a measured frame rate, or a phone profile**: grep each lesson for `fps`, `ms`, `LOD`, `frame time` and read every hit; counts and "this device" labels are OK, phone timings are not.

### B3. Known issues to fix or confirm (collected from the builders' own reports)
- `mandir-7`: **`[[mandir-readme: p. 1]]`** was cited without the builder reading the README; open `readings/a-digital-mandir.pdf` and confirm page 1 supports "small, dim shrine" and the one-evening claim (the "one evening" claim is in `how-it-was-made.pdf` p. 1, not the README; fix the citation to `[[mandir-history: p. 1]]` if so). Two interactive elements lack `data-testid` (check warning L10: `npm run check` lists them); add kebab-case testids with the `m7-` prefix.
- `mandir-7`: the budget defaults in the brief builder (100 draw calls, 100,000 triangles, 256 MB texture, 10 MB first download) are the builder's own starting points; confirm the page labels them as such.
- `mandir-4`: the shadow pass cost (+3 draw calls, +19,742 triangles) was counted on the desktop view and applied to the phone by inference; confirm the page says "inference". The claim that gzip and Brotli help little for glb/jpg/mp3 is the builder's inference; keep it labelled. Memory totals: the kit text says "about 3.3 GiB" but its figures are 1,494 + 1,815 = 3,309 MiB; the lessons use MiB. Make the kit text agree (`media/kit-index.md`).
- `mandir-4`: lesson is about 1,000 words; `mandir-5` about 1,665 words and `mandir-7` about 2,400 including labels, readouts and the contents list; over the "about 500 to 900 words of prose" target. Trim prose, not demos, if they read long.
- `mandir-5`: the prewarm shown is the *lab's* version, not in `scene.js`; confirm the page says so. Overdraw marker 1 and the statue marker are the builder's reading of the picture; confirm they are hedged.
- `mandir-1`: in-hub links post `{hub:"open", id}` to the parent window (a new pattern copied from `shared/library.html` and `shared/outline.html`). **Click one link inside the hub and confirm it opens the target lesson** (the handler is in `index.html`; find `hub:"open"` or `data.hub`). Outside the hub the `href` fallback must work.
- `mandir-2`: "Lingam (glow layer)" is a judgement call about the kit's "live" category; fine, but make sure the label is clear.
- Kit caveats that must stay visible in the lessons: the pixel-ratio cap and edge cap **cannot be separated on this phone** (`Math.max(1, dpr)` pins both to 1); the tablet tier was **not captured**; flames differ by ~100 to 160 pixels between runs; first-pan counts come from a **scripted** pan; the software renderer cannot show GPU behaviour or power preference; the journey frames are stepped by fixed time slices.
- `shared/lab3d.js` was smoke-tested only. If a toy leaks (many contexts on one page), keep at most 3 live WebGL stages animating at once per lesson (`setAnimating(false)` on the rest) and `dispose()` stages on page unload.
- `lab3d-4`: one `r184 vs r152.2` callout exists; the legacy-lights removal release was **not** claimed because it was not verified; if you verify it in the three.js migration guide, add it.
- Dead code the kit found (`scene.js` lines 333, 371, 442, 488, 520: five procedural builders that begin with `return;` and never run): `mandir-2` mentions it in one line; keep it that way.

### B4. Facts and sources
Spot-check at least five numbers per lesson against `sections/project-studies/media/kit-metrics.json`, `kit-index.md` and `/Users/key/Code/digital-mandir/shiva-shakti-assets/scene.js` (the line numbers in the lessons). Confirm cited history pages: `[[mandir-history: p. N]]` must point at a page of `how-it-was-made.pdf` that contains the point (the PDF is 8 pages; printed page = PDF page). Open each outside link once; replace any that fail. Preferred sources (Key's list): the scene itself, Chrome DevTools docs, MDN, Khronos, three.js r152 docs, Apple's notes on inspecting iOS (`developer.apple.com` / `webkit.org`), web.dev, Cloudflare Pages docs (limits as of 2026-12-10: 25 MiB per file, 20,000 files on the free plan; re-verify).

---

## PART C. Rules for working in this repo (from `CLAUDE.md`; Key enforces these)

- **View only through the real hub.** Start the server with `npm start` (not `npm run dev`; dev opens Key's system browser) in a terminal tab, then open `http://localhost:4777/` and click through the sidebar. **Never** navigate the browser pane to a lesson's direct URL, never leave raw-page or `file://` tabs open, keep one hub tab. (Your headless Playwright test in A2 is a separate browser and is fine.) Restart the server after editing `server.js`.
- **Write HTML with a script, not the editor tool, if your editor auto-opens `.html` files as raw pages** (Claude's setup has a hook that does; if yours does not, normal editing is fine).
- **Both skins**: check light ("Sky Cartridge") and dark ("Console Black") with the LIGHT/DARK toggle. Use theme variables, not hard-coded light colours; zoom into text on filled areas. No third-party scripts or CDNs in lessons (rule L8); the vendored Three.js under `shared/vendor/three/` is allowed because it is local.
- **Lesson standard v1** (`docs/LESSON-STANDARD.md`, enforced by `npm run check`): title, theme link, `.wrap` with one `<h1>` and `<p class="subtitle">`, an orientation block, numbered `<h2 id="secN">`, a "Takeaways & sources" section (`id="sec-src"`) with at least one external link, a footer, the two final scripts. Manifest nodes need anchors matching every `<h2 id>`, dates, history, `rebuild` brief and basis, `"standard": "v1"`.
- **Teach the contents; do not audit them on the page.** Define each term when first used, give a plain example, show how it works. Source caution is one sentence inline where a number is shaky, plus one short collapsed "How solid is this?" note. No claim ledgers or status-tag legends.
- **Chat style with Key** (when you explain educational content): short headed sections, spoken sentences, no tables, arrows, emoji or long code blocks.
- **Never exclude readings (PDFs) from a commit or a push**; Key runs the hub from clones on other computers and handles visibility himself. The repo is public (`MaterDev/study-hub`) and Key knows.
- **Before every push**: `npm run sync-data`, commit `study-data/study-data.json` if it changed. **Ask Key before pushing**; he answers "push it" per change.
- **Commits**: local commits when work is done; no conversation links or session ids in messages; follow Key's Cursor commit-tag rule (`/Users/key/Code/cursor/rules/cursor-commit-tag.mdc`; a contractor in Cursor signs `%jclark@folklore.digital - from:contractor-cursor%` as the last line of the message). A merge commit also carries the tag (`git merge -m "<subject>" -m "<tag>" <branch>`).
- **Honesty**: say plainly what you did not verify. If a requirement in this file cannot be met, say so up front. **At the end, report back item by item against Part A, Part B and the requirements in B2.** A requirement that disappears without a word is the failure that spoiled the first attempt.
- Key's chat style when reporting: plain sentences, answer first, short.

---

## PART D. Definition of done

1. All six `lab3d-*` lessons exist, are complete, pass A2 with zero errors at 390 and 1200 px, and are in `sections/web-realtime/manifest.js` under module `immersive-lab`.
2. The Mandir lessons' links to the lab resolve, and at least one in-hub link per lesson was clicked and opened the right page.
3. `npm run index`, `npm run check` (Structure OK) and `npm test` pass; the crawl reports 0 non-200.
4. Every Mandir lesson and every lab lesson was viewed in the real hub in light and dark and at phone width; contrast checked; the B3 list is fixed or explicitly reported.
5. A short review note (append it to this file under a new heading "Review result", dated) lists: what was finished, what was fixed, what was left and why, and anything Key must decide.
6. Everything is committed locally with `npm run sync-data` run first. **Do not push; ask Key.**

## Appendix: where things are
- Lessons: `sections/project-studies/lessons/` (Mandir, `overview.html` is the module front page and map), `sections/web-realtime/lessons/lab3d-*.html` (lab).
- Toy engine: `shared/lab3d.js`, `shared/vendor/three/`.
- Kit: `sections/project-studies/media/` (`kit-index.md`, `kit-metrics.json`, ~70 images), reproduction scripts `sections/project-studies/lab/`.
- Readings: `sections/project-studies/readings/` (`a-digital-mandir.pdf` id `mandir-readme`, `how-it-was-made.pdf` id `mandir-history`).
- Specs and history: `docs/handoff/mandir-lessons-brief.md`, `docs/handoff/lab-lessons-brief.md`, `docs/handoff/mandir-history.md`, `docs/handoff/lab-z-nodes.json`.
- Project under study (read only): `/Users/key/Code/digital-mandir` (`index.html`, `shiva-shakti-assets/scene.js`, `effects/*.js`). A hook may block recursive searches of `/Users/key/Code` as a whole; address the project folder directly.
- Hub docs: `CLAUDE.md`, `docs/HUB-STRUCTURE.md`, `docs/LESSON-STANDARD.md`.


## Review result

2026-12-10. Cursor finished the lab and reviewed the Mandir study. Nothing was pushed.

**Finished.** Lessons lab3d-5 and lab3d-6 are written. All six lab lessons pass the headless Chromium check at 390×844 and 1200×900: no page errors, no horizontal overflow, and every button was clicked. On lab3d-3, static shadow mode stays static, the rebake control turns on, and rebake does not jump back to real time. The module immersive-lab is in the Web engineering manifest with six lesson nodes. Mandir links to the lab use the real filenames and data-open. Inside the hub, one link on the front page and on each of the seven Mandir lessons and six lab lessons was clicked, and each opened the lesson it named. npm run index, npm run check (Structure OK) and npm test passed. The crawl of manifest URLs reported 251 addresses and 0 non-200. Forty-five outside links answered. Cloudflare's Pages limits page, read the same day, still says 25 MiB per file and 20,000 files on the free plan.

**Fixed.** Lab 5 and lab 6 were calling getElementById on hosts that only had a test id, so the toys threw before they drew; the ids are on the elements now. The shadow toy records its mode so the static check can be read. The light lesson no longer says only two models cast shadows: the lingam and Ganesha cast on desktop, and the altar body and the small stone box are also set to cast, but the map is off on a phone. The draw-less lesson's "99 percent" is now 97 percent (373,097 of 383,167). The starter's light count is hemisphere, ambient and the sun, plus the extra lamps when they are on. The structure check now accepts a real module script, which is how the toy engine is imported. Mandir 7's two generated checkboxes have test ids. The front page cites the README for the small dim shrine and the history for the evening, each on page 1 of that reading. The kit index now says 3,309 MiB for the pan-test sum (1,494 + 1,815) and 3.25 GB for full residency. The glow bar is labelled as the kit's live layer. The cadence note says the 15, 20 and 30 figures are a 60 Hz simulation of the 1/18, 1/24 and 1/30 caps, and that 60 on the desktop is every simulated step because that tier has no cap while busy. The phone-cuts lesson states the flame run-to-run difference and that the tablet tier was not captured. Seeing the cost states that a software renderer cannot show GPU behaviour or the power-preference hint. The film lesson states that journey frames are fixed time slices. The statue marker is hedged as a reading of the picture. The starter no longer says legacy lights were removed in r155. A long code path on the front page wrapped at 390 px.

**Left, and why.** The phone-first, cost and next-room lessons are still about 1,600 to 1,700 words once the tags are stripped, and lab 5 is about 1,300. That includes labels, captions and the brief. In the hub they read as short sections with pictures and controls, so the teaching text was left in place rather than cut down to the 500 to 900 word target. The r165 removal date in the light lesson is the builder's citation of the three.js forum post; the migration guide address answers, and the sentence was not rewritten. No physical iPhone was measured. The shared date card on a lesson ("UPDATED") is light text on a light fill in the dark skin; that card belongs to the hub, not these lessons, and it was not restyled.

**For Key.** Say "push it" if this should go to GitHub. Sync of study data runs before that push.

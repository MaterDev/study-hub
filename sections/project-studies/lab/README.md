# Digital Mandir capture lab: how to rerun

Reproduces the kit in `../media/` (images, `kit-metrics.json`) from a copy of the project. The project is never edited; all changes are in a lab copy of `scene.js`.

You need: the project folder (index.html and shiva-shakti-assets/), Node 20 or newer, `playwright-core` 1.57 with its Chromium headless shell already installed (no downloads), and Python 3 with Pillow. Without the project you can still read `lab-scene.diff` to see exactly what the lab patch changes.

## Files

- `apply_lab_patch.py`: applies the lab patch to a copy's `shiva-shakti-assets/scene.js`. Each edit must match exactly once, or it stops. `lab-scene.diff` is the same change as a unified diff (made against scene.js at 2,763 lines; the project at 2026-12-10).
- `serve.mjs`: static server that logs every request and sends `Cache-Control: no-store`.
- `gl-counter.js`: init script that wraps WebGL draw, shader compile or link, buffer upload and texture upload calls and records them in `window.__glc`.
- `lib.mjs`, `capture.mjs`, `capture2.mjs`: Playwright scripts. `netsum.py`, `post.py`: summaries and image processing.

## Commands

```
LAB=/some/scratch/mandir-lab
cp -R /path/to/digital-mandir $LAB && rm -rf $LAB/.git
python3 -I apply_lab_patch.py $LAB/shiva-shakti-assets/scene.js     # or: cd $LAB && patch -p1 < lab-scene.diff
node serve.mjs $LAB 4791 &                                         # LAB_PORT=4791 is the default the scripts use
export PW_ROOT=/path/to/a/package.json/next/to/node_modules/playwright-core   # default points at an existing install
export LAB_RAW=/some/scratch/raw
node capture.mjs base layers cuts crops special net metrics
node capture2.mjs hitch journey assets
python3 netsum.py $LAB_RAW
python3 post.py $LAB_RAW ../media $LAB
kill %1
```

Three.js still loads from the jsdelivr CDN (it was reliable here); for an offline run, download three@0.152.2 `build/three.module.js` and the `examples/jsm/loaders/GLTFLoader.js` and `examples/jsm/utils/BufferGeometryUtils.js` into the lab copy and edit the import map in the lab's index.html. `post.py` adds a user-site Python path at the top for Pillow; change that line if Pillow lives elsewhere. Chromium runs with `--use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`.

## Lab query flags (page URL)

`manual=1` (no free-running render loop; the scripts drive frames), `aa=0|1`, `shadows=0|1`, `dpr=<cap>`, `edge=<cap px>`, `aniso=<n>`, `lights=desktop|phone`, `smoke=<puffs>`, `fixdt=<seconds>` (fixed frame step, 0 freezes time), `t0=<seconds>` (starting time, default 1.0), `cadence=tier|off|desktop|tablet|phone`, `seed=<n>` (seeds Math.random). Each overrides one setting that the page normally derives from its tier.

## `window.__lab` (lab only)

`layers({show:[cats],lights,atmosphere})`, `mode('wire'|'ids'|'ids-exact'|'tris'|'overdraw-all'|'overdraw-z'|'depth'|'normal')`, `shotReal()` (a real frame including the halo pass, PNG of the drawing buffer), `shotPlain()`, `step(n, dt)`, `setPose({yaw,pitch,fov})`, `countFrame()`, `stats()`, `prewarm()`, `startJourney()`, `phase()`, `rtSize()`. Categories are `shell`, `painting`, `props`, `model`, `plants`, `live`; lights are found by type.

## Known limits

Software renderer: frame times are not device times. Flame pixels vary by about 100 to 160 pixels between runs. Tablet was not run. `kit-index.md` lists what could not be isolated.

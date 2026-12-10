# Digital Mandir capture kit: index

Real renders and measured counts from a lab copy of Key's project "A Digital Mandir" (Three.js r152.2, `shiva-shakti-assets/scene.js`, 2,763 lines). The project itself was not edited. Everything here was made by `sections/project-studies/lab/` (see `lab/README.md`). Numbers are in `kit-metrics.json`.

## How to read this kit (read first)

- **Real render** means the page's own code drew it in headless Chromium with WebGL (ANGLE over SwiftShader, a software renderer). **Computed** means derived from real renders (a decode, a difference, an enlargement). Each entry says which.
- **Same moment in every picture.** Time is frozen at t = 1.0 s (lingam pulse at its brightest, flames and smoke at one fixed phase). Camera is the page's own: position (0, 1.02, 1.18), yaw 0, pitch -0.2, vertical FOV 64 (scene.js 682-685, 45). The phone sees a narrow slice because the FOV is vertical.
- **Viewports.** Desktop is 1600x900, DPR 1, fine pointer: the page picks tier `desktop`. Phone is 390x844 CSS px, DPR 3, mobile and touch emulation, coarse pointer: the page sets `SHRINE_TIER = 'phone'` (confirmed in the run, scene.js line 21). Tablet was not captured.
- **Flames are not byte-identical between runs.** Flame phase uses `Math.random`, and the lab's seeded generator is consumed in network-arrival order. Between two runs of the same settings, about 100 to 160 pixels differ (under 0.05 percent), all in the band where the diya flames sit (pixel-equality checks in `kit-metrics.json` under `pixelEqualityChecks`). Treat that as noise.
- **No device timings anywhere.** The one frame-time figure in the metrics (under 1 ms) is the software renderer and is labelled as not a device. Do not show it as phone speed.
- **Setting-to-code map (scene.js lines, original file):** tier 18-23; renderer antialias and powerPreference 25-31; shadow map 37-39; anisotropy 72 and 232; lamp point lights 587-592; smoke puffs 622; hemisphere, ambient, directional light 643-649; niche light 661-665; shadow casters 934; `resize()` pixel-ratio and edge caps 1106-1117; journey target caps `drawingSize()` 1698-1711; effect module fetch 2586-2620; `freezeStatic()` 2644-2659; frame cadence 2752-2758; halo (lingam outline) pass `drawSilhouetteGlow()` 2378-2421, called from `renderView()` 2423-2429.

## A. Base stills

| File | Shows | Settings | Real or computed |
|---|---|---|---|
| kit-base-desktop.jpg | The page as a user sees it, with overlay text and buttons | Desktop tier, 1600x900, drawing buffer 1600x900 | Real (page screenshot) |
| kit-base-desktop-clean.jpg | Same, canvas only (overlay hidden) | Same | Real |
| kit-base-phone.jpg | The page as a user sees it on the phone (shown at 585x1266, half of the 1170x2532 screenshot) | Phone tier, DPR 3, drawing buffer 390x844 stretched by the browser | Real |
| kit-base-phone-clean.jpg | Canvas only, exactly what the phone tier draws: a 390x844 buffer enlarged 2x (Lanczos) to 780x1688 | Phone tier | Real, enlarged |

Note the phone is visibly darker than the desktop (see C). The phone sees only the middle of the room; Ganesha is off screen at the default pose.

## B. Layers (desktop view, same camera)

The room is built in groups, which the lab tags: `shell` (floor, walls, ceiling, beams, altar, shelves, low tables, rug, wall lattice), `painting` (the 14 framed pictures built by `hang()`, including frames and brass liners), `props` (primitive-geometry objects: kalash, incense, conch, Nandi, lamp fixtures, cushions, planters), `model` (the .glb statues and objects) with `plants` (the .gltf plants), `light` (every Light), `live` (flame and smoke sprites, the lingam rim glow and its point light). Layers 1 to 4 are lit by a lab-only neutral light with no fog and no environment map, because without lights the standard materials render almost black. That neutral light is not in the real page. Layer 5 swaps it for the page's real lights, fog and environment map.

| File | Shows | Real or computed |
|---|---|---|
| kit-layers-1-shell.jpg | Room shell only: 62 meshes, 1,628 triangles | Real |
| kit-layers-2-paintings.jpg | + painted pictures: 181 meshes, 2,546 triangles | Real |
| kit-layers-3-props.jpg | + primitive props: 245 meshes, 9,192 triangles | Real |
| kit-layers-4-models.jpg | + the .glb statues and .gltf plants: 313 meshes, 382,289 triangles (models are about 97 percent of all triangles: 373,097 of 383,167 by the kit's per-kind counts) | Real |
| kit-layers-5-lights.jpg | Same objects, now with the real lights, fog and environment map instead of the neutral light | Real |
| kit-layers-6-live.jpg | + flames, smoke, lingam glow and outline (full scene, 314 meshes, 55 sprites, 383,167 triangles) | Real |
| kit-layers-7-page-overlay.jpg | + the page overlay (credit text, hint, buttons, zoom): the same image as kit-base-desktop | Real |
| kit-layers-iso-paintings.jpg | Paintings alone, neutral light | Real |
| kit-layers-iso-props.jpg | Primitive props alone | Real |
| kit-layers-iso-models.jpg | Statues and plants alone | Real |
| kit-layers-iso-live.jpg | Flames and smoke alone (lingam glow is not visible because its parent model is hidden) | Real |
| kit-layers-iso-lights-only-on-shell.jpg | Real lights on the bare shell | Real |

## C. Phone cuts (phone viewport, same camera)

Baseline is "everything desktop-like" at the phone viewport: antialias on, shadows on, DPR cap 1.35, edge cap 1440, anisotropy 4, desktop light set, 4 smoke puffs. Each cut is a lab query flag on the real code path (the original expression is replaced by a flag; defaults are unchanged). Full frames are the native drawing buffer enlarged to 780 px wide (2x the CSS width), so sizes line up; the native buffer sizes are in the metrics.

| File | Shows | Drawing buffer | Real or computed |
|---|---|---|---|
| kit-cuts-0-baseline.jpg | Desktop-like settings at the phone viewport | 526x1139 (ratio 1.35) | Real |
| kit-cuts-single-aa.jpg | Baseline with antialias off only (lines 25-27) | 526x1139 | Real |
| kit-cuts-single-shadows.jpg | Baseline with shadows off only (37, 649, 934) | 526x1139 | Real |
| kit-cuts-single-resolution.jpg | Baseline with pixel-ratio cap 1 and edge cap 780 (1106-1111) | 390x844 | Real |
| kit-cuts-single-aniso.jpg | Anisotropy 1 only (72, 232) | 526x1139 | Real |
| kit-cuts-single-lights.jpg | Phone light set only (587, 643-646, 661): much darker than desktop lights in this view | 526x1139 | Real |
| kit-cuts-single-smoke.jpg | 2 smoke puffs per stick only (622) | 526x1139 | Real |
| kit-cuts-stack-1-aa.jpg | Stack step 1: antialias off | 526x1139 | Real |
| kit-cuts-stack-2-shadows.jpg | + shadows off | 526x1139 | Real |
| kit-cuts-stack-3-aniso.jpg | + anisotropy 1 | 526x1139 | Real |
| kit-cuts-stack-4-smoke.jpg | + 2 puffs | 526x1139 | Real |
| kit-cuts-stack-5-lights.jpg | + phone light set | 526x1139 | Real |
| kit-cuts-stack-6-resolution.jpg | + ratio 1 and edge 780: all cuts stacked | 390x844 | Real |
| kit-cuts-true-phone.jpg | The page run with no flags on the phone tier, for comparison with stack-6 | 390x844 | Real |

Verification: stack-6 and true-phone differ in 124 of 329,160 pixels, all in the flame band, so the lab flags reproduce the real phone tier.

**Could not be isolated.** On this phone, the pixel-ratio cap and the edge cap give the identical result: both end at ratio 1, because `resize()` does `Math.max(1, dpr)` (line 1112). Single flips `dpr=1` alone and `edge=780` alone were rendered (same 390x844 buffer, same frame counts; images not published as they equal kit-cuts-single-resolution.jpg). Powerful-versus-low-power GPU preference (line 29) has no observable effect in a software renderer and was not flipped. Render cadence is not a still-image setting; it is measured as counts (metrics, `renderCadenceStillScene_rendersPerSimulatedSecond`).

**Finding: shadows cost nothing visible here.** Shadows on versus off differ by 137 pixels of 1,440,000 on the desktop view (38 above a threshold of 8 out of 255), all in the flame band, so the static shadow map shows no visible effect at this camera. (kit-crop-shadow-diff-x16 is the difference amplified 16 times, nearly black.) Shadows add one extra shadow pass once (3 draw calls, +19,742 triangles) and then nothing per frame.

### Crops at 1:1 and enlarged

Pose for the density crops: yaw 0.19 so the lingam and Ganesha both fit the phone view (Ganesha at 11 percent across, lingam at 83 percent). Phone values for everything else (antialias off, phone lights, anisotropy 1). The crop is a full-width strip, 27 to 57 percent down the frame, at the buffer's own pixels with no resampling.

| File | Shows | Real or computed |
|---|---|---|
| kit-crop-density-dpr1-edge780.png | Strip at ratio 1, edge cap 780 (the phone's real setting), 390x253 | Real, cropped |
| kit-crop-density-dpr1p35-edge1440.png | Same strip at ratio 1.35, edge cap 1440 (desktop caps), 526x342 | Real, cropped |
| kit-crop-density-dpr3-uncapped.jpg | Same strip at ratio 3, uncapped (the screen's native 3x), 1170x760 | Real, cropped |
| kit-crop-aa-desktop-off.png, kit-crop-aa-desktop-on.png | 200x170 crop of the lingam at 1:1 on the desktop viewport, antialias off and on | Real, cropped |
| kit-crop-aa-desktop-off-x4.png, kit-crop-aa-desktop-on-x4.png | The same crops enlarged 4x with nearest-neighbour (no smoothing) | Computed enlargement |
| kit-crop-aa-phone-off.png, kit-crop-aa-phone-on.png | 130x110 crop around the lingam on the phone viewport at ratio 1, antialias off and on | Real, cropped |
| kit-crop-aa-phone-off-x4.png, kit-crop-aa-phone-on-x4.png | Enlarged 4x nearest | Computed enlargement |
| kit-crop-shadow-desktop-off.png, kit-crop-shadow-desktop-on.png | 560x120 crop of the altar between Ganesha and the right side, shadows off and on: indistinguishable | Real, cropped |
| kit-crop-shadow-diff-x16.jpg | Absolute difference of the two full shadow frames, amplified 16x | Computed |

## D. Special renders (diagnostic; materials replaced)

These replace every drawn object's material, then restore it. They show structure, not real shading. Antialias off, no fog, no tone mapping. Desktop is the 1600x900 view shown at 1280 wide; phone is the phone tier's 390x844 buffer shown at 780 wide.

| File | Shows | Real or computed |
|---|---|---|
| kit-special-{desktop,phone}-wireframe.jpg | Triangle edges over a dark hidden-surface fill | Real |
| kit-special-{desktop,phone}-drawcalls.jpg | One flat colour per mesh or sprite (a draw-call map). Colours cycle, so two meshes can share a similar colour; the exact count uses an exact-id render (metrics, `specialRenderStats`). Smoke and flame sprites appear as flat quads. | Real |
| kit-special-{desktop,phone}-triangles-per-mesh.jpg | Each mesh coloured by its triangle count on a log scale (dark purple few, white about 40,000) | Real |
| kit-special-{desktop,phone}-depth.jpg | Distance from camera (white near, black at 7 m and beyond) | Real |
| kit-special-{desktop,phone}-overdraw-potential.jpg | Heat map of how many triangle layers cover each pixel with the depth test off (a worst case). Each layer adds a fixed value, decoded into colours with the legend at the bottom (1 to 12+). Desktop: mean 2.55 layers, maximum 18. Phone: mean 2.64, maximum 8. | Real render, decoded |
| kit-special-{desktop,phone}-overdraw-depthtested.jpg | Same with the depth test on and the page's own draw order (one additive material per original material, created in original order, so three's sort matches). Counts fragments that would pass the depth test. Desktop: mean 2.08, maximum 9. Phone: mean 2.32, maximum 8. | Real render, decoded |

From the exact-id render: of the 369 objects (meshes plus sprites) drawn on desktop, 190 put at least one pixel on screen at the default camera; on the phone 52 of 353 do. The rest are drawn (or tested) every frame but are off screen or hidden. The phone view is a narrow slice. This is a single camera, not a claim about all views.

I make no claim here about how a phone GPU handles overdraw; that was not measured.

## E. Same-files proof

Measured by loading the lab server with a no-store header at each tier (client request log and server log both kept). Source: `kit-metrics.json` under `network`, `effectModulesRequested`, `audioRequestedWithoutAnyTap`.

- The model files (.glb, .gltf and the plants' .bin) requested on desktop and phone are identical: 28 files, same URLs, same byte sizes, 72,693,736 bytes. The lists compare equal.
- Each model file appears once on the wire per tier. diya.glb is placed 11 times, bell.glb 6 times, trishul.glb 2 times, but three's file loader merges requests for the same URL that are in flight together. Every placement still parses the file separately and makes its own geometry and its own texture objects (the repeat parse and repeat upload are real; the repeat download is not).
- Only difference in all requests: on desktop the page also fetches `effects/glass.js` (31,471 bytes) and `effects/blackhole.js` (16,159 bytes). The phone does not (scene.js 2594-2597 deletes them from the list) and runs the inline versions. Both tiers fetch glitch.js (11,228), glyphs.js (10,509) and edges.js (16,988). Effect modules load over an 8 second window after page load (line 2599).
- Total served at load: 122,110,474 bytes desktop and 122,062,844 phone (the 48,000-byte difference is the two effect files). Three.js (three.module.js, GLTFLoader, BufferGeometryUtils) comes from the CDN and is outside that total.
- `audio/om.mp3` (19,201,044 bytes) and `audio/journey.mp3` (2,472,960 bytes) are fetched at load on both tiers, with no tap. Together about 21.7 MB, over 17 percent of the load, even though neither plays until a tap.

## F. Metrics (kit-metrics.json)

Key counts at the default camera, steady frame, scene plus lingam halo pass (the halo pass renders the scene a second time through a one-layer mask):

| | Desktop | Phone |
|---|---|---|
| Draw calls per frame | 220 (scene pass 217) | 101 (scene pass 98) |
| Triangles per frame | 129,404 | 38,874 |
| Frame with the shadow pass | 223 calls, 149,146 triangles (once) | same as steady (no shadows) |
| Lights in the scene | 7 | 4 |
| Sprites (flames and smoke) | 55 | 39 |
| Drawing buffer | 1600x900 = 1,440,000 px, ratio 1 | 390x844 = 329,160 px, ratio 1 |
| Whole scene (not per frame) | 314 meshes, 383,167 triangles, 139 texture objects, 313 geometries, 84 materials | same |
| Texture allocations after first frames | 95 (about 1,841 MiB estimated) | 65 (about 1,494 MiB estimated) |
| Still render cadence (simulated 60 Hz) | 30 per second | 15 per second (the nominal cap is 18; the 60 Hz step gives 15) |

- Phone buffer is 22.9 percent of the desktop pixel count. The phone tier draws 46 percent of the desktop draw calls and 30 percent of the triangles, mostly because the narrow view culls objects, not because the geometry differs (the scene holds the same triangles).
- Cut-by-cut counts are under `cutsPhoneViewport`: aa, shadows, aniso and lights flips change no draw count; smoke 2 puffs removes 16 draws; the resolution cut changes pixels per frame from 599,114 to 329,160 (baseline 526x1139 against 390x844).
- Render cadence by tier (real `frame()` with simulated time): still 15 per second phone, 20 tablet, 30 desktop under the 1/18, 1/24, 1/30 caps. While the journey runs: 30 per second on phone and tablet, every frame (60) on desktop.
- Texture memory is the standout: the page's .glb files embed 2048 and 4096 pixel textures (about 3.25 GB of estimated GPU texture bytes if every parsed instance is resident). By the end of the first-pan test the phone has allocated 3,309 MiB estimated (1,494 + 1,815). This is an estimate (width x height x 4 x 1.33 for RGBA8 with mipmaps). It is why the context-lost handler says the room ran out of memory (scene.js 53-59).
- Frame timing: recorded in the metrics as software renderer, not a device. Not for display.

### F2. First-pan hitch (counts, not milliseconds)

Scripted pan: yaw 0 to +1.4 and back, then 0 to -1.4 and back, in 0.1 rad steps (57 rendered frames per pass). Phase (a) is page start until three frames at the home pose; the next three frames are all zero.

| | Shader compiles / links | Texture allocations (est. MiB) | Texture sub-uploads (MiB) | Buffer uploads |
|---|---|---|---|---|
| Desktop (a) load until stable | 54 / 27 | 95 (1,841) | 95 (1,384) | 720 |
| Desktop (b) first pan | 64 / 32 | 54 (1,468) | 66 (1,104) | 348 |
| Desktop (c) second identical pan | 0 / 0 | 0 | 0 | 0 |
| Desktop prewarm: the prewarm itself | 76 / 38 | 54 (1,468) | 54 (1,104) | 488 |
| Desktop with prewarm: first pan, second pan | 0 / 0 each | 0 each | 0 each | 0 each |
| Phone (a) load until stable | 44 / 22 | 65 (1,494) | 65 (1,123) | 321 |
| Phone (b) first pan | 64 / 32 | 82 (1,806) | 84 (1,358) | 685 |
| Phone (c) second pan | 0 / 0 | 0 | 0 | 0 |
| Phone prewarm: the prewarm itself | 84 / 42 | 84 (1,815) | 84 (1,365) | 887 |
| Phone with prewarm: first pan | 0 / 0 | 0 | 0 | 0 |

- The first pan does real work (20 of 57 desktop steps, 28 phone steps had compiles, allocations or buffer uploads; one step at yaw 0.3 compiled 30 shaders on desktop). The second pan does none, which matches Key's measurement: the hitch is first-use cost.
- Prewarm (initTexture on every map, `renderer.compile`, then one render with frustum culling off, before the camera moves) moves all of that into one up-front step and leaves both pans at zero.
- Prewarm is not free: it uploads about 1.5 to 1.8 GiB (est.) at once, so the memory cost arrives at load instead of during the pan. `texImage2D` and `compressedTexImage2D` counts are 0 in the pans (three allocates with `texStorage2D` and fills with `texSubImage2D`); a few `texSubImage2D` calls remain in the second pan (13 on desktop, 3 on phone, zero megabytes: the animated canvas textures).
- Images: kit-pan-strip-desktop.jpg and kit-pan-strip-phone.jpg: frames at yaw +1.2, +0.6, 0, -0.6, -1.2 (real renders, left to right).

### F3. Journey cost (counts per phase; scene.js phases and `window.shrinePhase`)

Reached by `window.shrineStartJourney()` after the effect modules loaded; time advanced by fixed steps of 0.1 to 0.25 s, not real time. Draw calls and triangles are the whole frame including the effect passes. Source: `journey`.

| Sim time | Phase | Desktop draws / triangles | Phone draws / triangles |
|---|---|---|---|
| 1 s | glass | 210 / 128,734 | 94 / 18,768 |
| 3 s | kaleidoscope | 194 / 98,222 | 70 / 11,988 |
| 7 s | fire | 133 / 60,674 | 73 / 8,962 |
| 12 s | lightning | 72 / 15,648 | 41 / 322 |
| 17 s | water | 130 / 50,658 | 73 / 12,004 |
| 22 s | wind | 164 / 104,698 | 80 / 27,662 |
| 28 s | blackhole | 66 / 24,672 | 50 / 2,062 |
| 33 s | glass2 | 243 / 57,296 | 65 / 11,616 |
| 36 s | fade | 219 / 128,526 | 100 / 37,996 |

- Effect render targets (long edge capped at 1280 desktop, 560 phone, line 1701): desktop 1280x720, phone 259x560 (the 390x844 buffer shrunk). That is 921,600 against 145,040 pixels per target, 16 percent of the desktop size.
- Effect modules: phone uses inline glass and black hole (see E); `effectsLoaded` in the metrics shows `module` versus `inline` per effect.
- Journey render cadence: 30 per second phone, 60 per second desktop (above).
- Journey images (real renders of the canvas): kit-journey-desktop-t1_glass.jpg, -t3.jpg and -t4_5.jpg (kaleidoscope), -t28.jpg (black hole), -t33.jpg (glass return); the same names for phone.

### F4. Asset weight table

`assetWeightTable` in `kit-metrics.json` lists, for each of the 23 placed files (18 .glb, 5 plant .gltf; the plants' .bin and texture files are counted in the plant's byte total): bytes, times placed and parsed, wire requests per tier, triangles per instance (identical on both tiers), meshes, embedded texture count, largest texture edge, estimated texture bytes per instance and for all instances. Distinct file bytes total 81,375,936; triangles over all placed instances 373,097; estimated texture bytes if every parsed instance is resident about 3.25 GB (2.58 GB if each file were parsed once). Heaviest by bytes: guanyin.glb 12.45 MB, saraswati.glb 8.20 MB, green-tara.glb 7.03 MB, uma.glb 6.70 MB, avalokiteshvara.glb 5.73 MB. Heaviest by triangles: the large potted plant (69,806), krishna (29,600), saraswati (22,216). The lingam is 878 triangles.

## G. Things a lesson should know (found while reading and measuring)

- No Draco, Meshopt or KTX2 loader: models and textures arrive uncompressed in GPU memory (about 3.25 GB estimated at full residency, the asset-table figure above).
- The same files serve every tier; the cuts are in the renderer, not the assets.
- Repeated placements (diya 11, bell 6, trishul 2) parse repeatedly and duplicate geometry and textures (`textureBytesEstAllParsedInstances` 3.25 GB against 2.58 GB parsed once). No instancing or clone-sharing is used.
- Two audio files (21.7 MB) download at load before any tap.
- The phone tier is darker: its light set (hemisphere 0.62, ambient, stronger directional, no lamp or niche point lights) reads dimmer here than the desktop's seven lights (kit-cuts-single-lights).
- The shadow pass is invisible at the default camera yet still costs a shadow map and a once-off pass.
- Five procedural builders begin with an immediate `return;` (scene.js lines 333, 371, 442, 488, 520: the primitive lingam, trishul, chaitya, vajra and one more), so their code never runs; the real .glb models replaced them.
- Every still frame also renders the lingam a second time for its outline (halo pass), adding about 3 draw calls on desktop and 3 on phone.

## What I could not capture, or could not isolate

- Tablet tier (coarse pointer, short side 540 or more) was not run.
- Device frame times: not measurable here; none are reported.
- The pixel-ratio cap and edge cap cannot be separated on a 390x844 phone (see C).
- GPU power preference and any real GPU behaviour (compression, hidden-surface removal) are outside a software renderer.
- Journey frames are stepped by fixed time slices, so camera positions match what the code does for those times, but the sequence is not played in real time.
- The overdraw "depth-tested" counts assume early depth rejection; a GPU that shades before the depth test would sit between the two renders.
- The first-pan counts are from the script described above, not Key's own pan.

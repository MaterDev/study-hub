# DropNSprig: a complete retrospective

*From a juddering video wallpaper to a released virtual-pet live wallpaper — rebuilt from 73 logged messages, commit bodies, and the codebase itself.*

- **Original repo:** https://github.com/jclarkfolklore/DropNSprig (forked to https://github.com/MaterDev/DropNSprig)
- **Study Hub projects folder:** `/Users/key/Code/StudyHub/projects/drop-n-sprig` in https://github.com/MaterDev/study-hub_projects (adapted for standalone browser play via `web/web-ui.js` and `serve.mjs`)
- **Prequel:** `/Users/key/Code/StudyHub/projects/figures-wallpaper` (local commit `6b59043`)
- **Span:** Mon 15 Dec 2026, ~13:30 → Tue 16 Dec 2026, ~23:45 (Central)
- **Commits & releases:** 28 commits on `main` (`b2f5003` … `afef15f`); 5 GitHub Releases (`v2.0` through `v2.4`, DMG + zip + 2 videos)
- **Code size (verified):** `web/ocean.js` 4,871 original lines (4,902 with standalone web hooks), `DropNSprig.swift` 516 lines, `web/water.js` 715 lines, `web/index.html` 27 lines, `install.sh` 25, `package.sh` 52, `tools/make-heic.swift` 33, `tools/make-banner.py` 50
- **People:** Key (director, play-tester, final judge of every look and behaviour); Claude (design, code, rendering, testing, packaging, release). Key never read the code; every judgement came from what was seen on screen, in frames, in videos, or in the running app.
- **Sessions:** One long conversation spanning 18 context summaries.

**How to read this:** *(measured)* = read from a log, probe, test loop or file. *(reported)* = Key said it after looking. *(decided)* = a choice made during the build.

---

## Part 1 — The short version

It began as an attempt to make an AI-generated video play smoothly as a macOS live wallpaper. That never looked smooth enough to Key, and the lesson from it was "stop playing video; draw every frame live." The same evening Key asked for a quick abstract WebGPU animation of water on a grey-and-white checker floor. It became the new wallpaper within twenty minutes. Key then said "impress me", and it turned into a 3D GPU ocean with a living jelly droplet on a floating plaza.

Over the next ~28 hours it grew, one request at a time, into a full virtual pet: needs, moods, a day/night cycle, a nest, a Christmas tree, a robot-elf helper called Sprig with a battery and a charging station, toys and games, 15 forms, splitting into up to four drops, and Pokémon-style battles. Then it was turned into a real Mac app with a DMG, a one-line installer, a login item, an uninstall path and, crucially, a way to never get stuck away from your own wallpaper. It was renamed DropNSprig, published on GitHub, released five times, documented in a picture-led README, and announced in the company Slack.

## Part 2 — The prequel: Figures Wallpaper (why we ended up drawing live)

Key had an AI-generated 8-second clip (many copies of himself on a green hill, floating heads on clouds, waving and walking) and wanted it as a smooth, looping live wallpaper on three screens (a 120 Hz MacBook Pro panel plus two 75 Hz ASUS PA278CV monitors), easy to redo with new videos.

What was tried, in order:
1. A custom Metal player with per-screen timing. Frame choice from elapsed time wobbled across refresh boundaries on three displays (`26.69/53.39 ms` wander in the log). Fixed by counting whole refreshes (3 per frame at 75 Hz, 5 at 120 Hz). Measured: `240/240` frames exact. Key: still hitches.
2. Per-screen `CAMetalDisplayLink` on its own thread (Apple's WWDC21 frame-pacing advice). A still image was added to fade in near the clip's end and hold 30 s, hiding the loop join. Measured exact again; Key still saw hitches.
3. Screen Recording permission enabled; built a `ScreenCaptureKit` probe (`tools/probe.swift`) to measure from outside.
4. QuickTime test: the same file juddered in QuickTime too, ruling out the player. The "trimmed" clip turned out to be a different AI render, not a trim. Swapped in the original.
5. Online research showed every open-source Mac wallpaper app uses `AVPlayer` into a video layer (Apple's recommendation). Rebuilt on `AVPlayer`, near 0% CPU.
6. The last 1–2 seconds twitched after the figures settled (~6.3 s). Fix: fade into the still at 6.3 s so the twitchy tail never plays.
7. Frame interpolation: ffmpeg's `minterpolate` added jitter; synthetic motion blur helped slightly; RIFE AI interpolation on the M4 Max (~1 min 40 s) to 120 fps helped most. Key's ranking: RIFE 120 first, blur second, both still bad.
8. Refresh-matched videos: 120 fps for the 120 Hz laptop, 75 fps for the 75 Hz monitors (24 fps on 75 Hz forces an uneven 3-3-4 cadence). `make-smooth.sh` automates it.
9. Fixed 48 Hz laptop mode (`2 × 24`) suggested and declined by Key ("i dont want to alter my laptop").

**Outcome:** Not solved to Key's satisfaction *(reported)*. Probable causes: uneven AI clip motion (8–16 internal fps), a reported macOS 27 ProMotion cadence problem, and a harsh subject (many small sharp figures plus camera sway). Closing recommendation: **render live**, so every frame draws at each screen's exact refresh. Checker Water was that recommendation in practice.

## Part 3 — What it is built with

| Layer | Technology | Why |
|---|---|---|
| Host app | Swift 6 + AppKit, `swiftc`, universal binary (`arm64+x86_64`), ad-hoc signature | Native desktop-level windows, menu bar item, login item, file system, logging |
| Web view | `WKWebView`, one per screen | Runs WebGPU with no browser |
| Graphics | WebGPU + WGSL shaders | Modern GPU API; runs in WebKit on macOS 26+ |
| Scene code | Plain JavaScript, one file (`web/ocean.js`), no frameworks, no model files | Zero build step: edit, reload, see |
| Geometry | Procedural meshes generated in code | No external asset pipeline needed |
| Ocean | 48 Gerstner (trochoidal) waves (`0..31` vertex, `32..47` pixel), deep-water dispersion $\omega^2 = gk$ | Physically plausible water, cheap on GPU |
| JS ↔ Swift | `webkit.messageHandlers` (JS → Swift), `evaluateJavaScript` (Swift → JS) | Save pet, logs, ready handshake, menu actions |
| Persistence | `UserDefaults` on macOS (`localStorage` in web port) | Pet state, styles, live on/off |
| Login | `SMAppService.mainApp` | Modern, user-visible login item (replaced a LaunchAgent) |
| Still picture | HEIC with `apple_desktop:h24` metadata (`ImageIO`) | macOS swaps images by clock itself, zero CPU |
| Packaging & release | `package.sh`, `hdiutil` UDZO DMG, zip, `install.sh` (`curl \| zsh`), GitHub Releases | DMG for normal people, one-line Terminal installer skips Gatekeeper |
| Testing | Local Python capture server, `window.captureFrame(dt)`, PIL contact sheets, ffmpeg | Deterministic frame stepping, contact sheets, videos |

## Part 4 — How it works (architecture, in depth)

### 4.1 The host app (`DropNSprig.swift`)
At launch: retire the old LaunchAgent (`local.checker-water`), migrate settings from three older domains (`io.github.jclarkfolklore.checker-water`, `local.checker-water`, `CheckerWater`), and register as a login item once. Opens one borderless desktop-level `WKWebView` window per screen loading `web/index.html` → `web/ocean.js`. The leftmost screen is the droplet screen (plaza + pet at the panel's rate, e.g. 71–75 fps on 75 Hz); other screens show ocean only at a lower rate (~28 fps logged).

The menu bar droplet offers: needs readout, Feed / Pet / Clean Up / Battle!, Droplet Style, Helper Style, Live Wallpaper, Use Still DropNSprig Picture, Choose Another Wallpaper…, Open at Login, Uninstall DropNSprig…, Quit (⌘Q).

**Never-trapped watcher:** polls `NSWorkspace.shared.desktopImageURL(for:)` every second. If the desktop picture changes while a picker app (`System Settings`, `Finder`, `Photos`, `Preview`, `Safari`, `Wallpaper`) was frontmost within the last 15 s, DropNSprig turns live wallpaper off and explains how to turn it back on. Logs to `~/Library/Logs/DropNSprig.log`.

### 4.2 The 7-stage frame loop (`web/ocean.js`)
Every frame, in order:
1. **Time:** real clock or `window.__hour` → smooth blend of four `LOOKS` (dreamy morning ~6:30–9 with creeping frost and sparkles; normal day; golden dusk ~18–19; eerie night from ~20:30 with sickly moon, storm clouds, lightning, glowing eyes).
2. **Camera:** slow yaw drift + pointer parallax; leans in during battles; `SAVER` drift path; `window.__still` fixed framing for still captures.
3. **Pet needs:** hunger, happiness, energy, health; poop timer; affinity per form.
4. **Actions:** Drop (`LIB`, 47 acts verified in code) and Sprig (`BOT`, 14+ acts) each run as `{ start(a), update(a, dt) → done? }` finite-state machines.
5. **Physics & obstacles:** ballistic hops with squash-and-stretch springs; obstacle settle; invisible fence keeping everyone out of the water; sleepers as fixed obstacles; route planning around tree, nest, charging station, toy box, and each other.
6. **Effects:** hearts, sparkles, bursts, rings, beams, screen effects (speed lines, flashes, shake, punch-zoom).
7. **Draw:** sky → ocean (4× MSAA into `rgba16float`) → 13m × 13m grass plaza + swaying 3D tufts → instanced character parts → 6,000 falling snowflakes → post-processing composite (tint, exposure, saturation, contrast, vignette, glow, grain, frost, chromatic aberration).

### 4.3 Drop, 15 forms, and splitting
Drop has a deforming jelly body (squash, stretch, lean, curling tip). Accessories (crown, halo, horns, antennae, wings) attach to the real deformed surface so they ride the body in motion. Expressions crossfade over ~1/6 s. Drop freezes gradually over the day (stiffer wobble at night, thaws at dawn) and sleeps only in its nest (back right, facing the viewer, 30 s–2 min).

**15 forms:** 11 manifestations (`halo`, `frost`, `glow`, `sugar`, `rainbow`, `imp`, `prickly`, `stormy`, `ghost`, `cube`, `star`), 2 mood forms (`wings` when very happy, `devil` when upset), and 2 states (`sick`, `sleepy`). Each form has an affinity that grows from matching activities; new installs get a random home form (affinity floor `0.35`) shown 2.5 s after first launch.

**Splitting:** up to 4 independent drops, each generation smaller, with independent blinks, shadows, and collisions. Two minutes after the first split each drop has a 1-in-3 chance to split again (max 4); they rejoin 1.5 min after a second split or 2 min if none. Copies never nap. Starting a battle gathers them first.

### 4.4 Sprig and battles
Sprig is a hovering green robot elf (shrunk 33% from first draft, glows at night, restylable). Its battery drains over ~2.5 min of work before heading to its charging station; if it runs flat, Drop can toss it a battery or a rescue drone lifts it onto the pad. Its shield is collision-checked against body, helmet, and shoulders every frame with a joint limit.

**Battles:** 30 HP each, turn-based, alternating; camera leans in; `DROPLET VS SPRIG` banner; HP bars and move text in the stats bar. Accuracy per move; 12% critical (`×1.5`, rounded up); 18% super effective (`×1.3`, mutually exclusive with crit in `ocean.js`); Jingle Shield heals 3 HP and halves the next hit on Sprig.
- **Drop's moves:** Splash Tackle (95%, 5–8), Bubble Barrage (90%, 4–7), Frost Breath (85%, 3–6, 35% freeze), Cute Charm (70%, skip turn), Tidal Wave (75%, 7–11).
- **Sprig's moves:** Zap Spark (90%, 5–8), Snowball Toss (85%, 4–7), Jingle Shield (100%, heal 3 + half next hit), Spin Sweep (85%, 6–9), Candy Cannon (80%, 7–10).

### 4.5 Performance & test hooks
Internal render scale `0.62` on Retina (`0.8` otherwise), upscaled; measures `screenHz` on boot and sets integer frame `divisor = Math.max(1, Math.round(screenHz / targetFps))` (`targetFps: 60` on droplet screen, `idleFps: 30` on other screens); pauses when covered, sleeping, or locked; halves work in Low Power Mode or thermal pressure (`saver`). Test hooks exposed on `window.droplet`, `window.__hour`, `window.captureFrame(dt)`, and `window.__still`.

## Part 5 — The timeline (30 hours, 28 commits, 5 releases)

- **Mon 15 Dec, 13:30–15:15:** Figures Wallpaper prequel; ends with recommendation to render live.
- **16:20–16:40 `[b2f5003]`:** Checker Water — honey-thick shallow-water physics on an undulating checker grid, 120 fps laptop / 75 fps externals.
- **16:41–16:49 `[10f75b0]`:** Key says "impress me" → 3D WebGPU ocean (48 Gerstner waves), floating plaza, living jelly droplet with hops and squash-and-stretch.
- **16:49–16:59 `[e84792f, 8dbbdb1]`:** Performance trim (calmer sea, 0.62 scale, pause hidden screens, slower idle screens) + Christmas world (6,000 snowflakes, icebergs, 10 candy canes, pine island).
- **17:01–19:38 `[8856c4e … 31d79af]`:** Giga-pet features (Feed, Pet, Clean, click-to-go), screensaver tried and cleanly removed, four time-of-day looks (dreamy morning, day, golden evening, eerie night), softer sun specular, day-long freeze cycle, expression crossfades, Christmas tree, realistic moon, twig nest & sleep rules.
- **Tue 16 Dec, 14:14–15:43 `[a3bb06b … 1df8bb3]`:** Grass plaza with snow patches, permanent glass stats bar, Sprig robot elf with battery & charging pad, 5-move turn-based battles with full-screen SFX, 3D wings, devil horns, shield solid collision & joint limits.
- **18:24–21:25 `[a39b8ee … b2eae05]`:** Toy box & 8+ activities, rescue drone, invisible water fence, tree/Sprig route planning (stuck time ~40 s → ~6 s), accessories attached to real deforming surface, Sprig shrunk 33% & night-glowing, splitting up to 4 independent copies, 15 total forms including darker ones, forms contact sheet & 64 s one-take transformation video.
- **21:30–22:57 `[1420637 … afef15f]`:** `v2.0` real `.app`, DMG, `install.sh`, `SMAppService`, never-trapped watcher, HEIC still; `v2.1` renamed **DropNSprig** with random colours & public GitHub repo; `v2.2` random home form, sleeper obstacle lock, no split naps, 3-cause heart fix, battle gathers splits, picture-led README & 69 s battle video; `v2.3` fixed-framing still & GitHub banner; `v2.4` staged, snow-free, wallpaper-friendly still composition.

## Part 6 — Challenges: problem → cause → fix → proof

1. **Performance on three screens:** full 3D + 4× MSAA at native Retina lagged → `0.62` render scale, pause occluded screens, lower secondary-screen rate, integer refresh divisor, calmer sea → measured 75 fps on droplet screen, ~28 fps on secondary.
2. **Clicking desktop scattered windows:** macOS "Click wallpaper to reveal desktop" → explained where to change it without touching user settings.
3. **White specular dots on Drop's edge:** sharp low evening sun specular → broader, tinted highlights fading toward outline.
4. **Expressions popping:** snapped in one frame → ~1/6 s crossfade and eased leans.
5. **Sprig's shield penetrating its body:** fixed offset ~9 cm inside torso → held on fist, collision-checked against body/helmet/shoulders every frame with joint limit.
6. **Characters stuck (tree / charger):** route planning ignored tree and charging Sprig → plan around both, keep Drop out of charging corner, rescue drone when flat → stuck-to-free time `~40 s → ~6 s` *(measured)*.
7. **Hidden poop badge:** poops landed under nest/tree/pad → enforce visible reachable landing spots and migrate old saves.
8. **Forms detached in motion:** rough height guess ignored squash/lean/curl → attach accessories directly to deformed surface; verified by frame inspection.
9. **Users trapped behind live wallpaper (the most important fix):** desktop window covered system wallpaper and LaunchAgent relaunched after Quit → `v2.0` menu controls, picture-change watcher (`1s` poll, `15s` picker check), `SMAppService`, retired LaunchAgent, uninstall script, still HEIC.
10. **"Why isn't it in System Settings → Wallpaper?":** initial wrong claim that apps cannot appear there; Key's Phosphene screenshot proved private `com.apple.wallpaper` (`WallpaperExtensionKit`) XPC extensions exist → decided not to rely on private APIs; shipped `h24` HEIC instead.
11. **Pink checkered heart columns (3 causes in 1 bug):** (a) Pet restarted mid-act (8 hearts each); (b) white heart fill; (c) adjacent split drops tagged each other every frame → prevent mid-act restart, 1 pink heart per 0.32 s, 4 s tag cooldown + run 2.2 m away → measured 10 pats in 3 s = peak 4 hearts; 4 packed drops for 60 s = peak 6 hearts; 0 JS errors.
12. **Sleeping drops shoved / split naps / split battle stall:** sleepers made fixed obstacles (measured drift `0.000 m`), split copies never nap (1 frame max ended immediately), battle gathers splits first (4 drops → battle started in `2.1 s`).
13. **Still picture took 3 iterations:** random live captures had lightning/shields/floating characters; cleaned live shots still read as animated snapshots → `v2.4` staged capture-only pose acts, no snow, lower-left pair leaving open sky/sea for desktop icons and quiet top/bottom for menu bar and Dock.
14. **Slack video uploads:** 63 MB and 9 MB uploads accepted but never appeared → link fallback didn't match request → formatted draft with attached video for Key to send.

## Part 7 — Mistakes owned & how it was tested

**Mistakes owned:** confidently claiming apps can't appear in Wallpaper settings (refuted by screenshot); prequel errors (ruling out AVPlayer on a bad clip, comparing two different renders, logging request time instead of on-glass time); capturing instead of staging the still; assuming Slack upload succeeded before checking the channel; uploading a release video under an old filename (caught by curling every URL).

**The 8-part testing method:** (1) deterministic stepping via `window.captureFrame(1/30)`; (2) forced situations via `window.droplet` debug handle; (3) async verification loops polled ≤45 s; (4) 12–30 frame contact sheets; (5) behavioural metrics (hearts, metres moved, seconds to start, fps/frame times); (6) real install on Key's Mac from the public URL; (7) `curl` HTTP 200 check on every release URL; (8) Key's eyes as the final gate.

## Part 8 — Decisions, trade-offs, and known limits

- **Live rendering over video:** smooth and interactive at the cost of GPU work.
- **WebGPU in `WKWebView` over native Metal:** rapid zero-build iteration at the cost of WebKit helper processes and macOS 26+ requirement (and easy standalone web portability).
- **Single 4,900-line JS file, zero assets:** fast to evolve and tiny to ship (~412 KB web bundle), now dense enough that future changes need structure.
- **Ad-hoc signing + one-line `curl | zsh` installer:** free, avoids paid Developer ID, requires one-time "Open Anyway" via DMG.
- **Known limits:** Gatekeeper first-open on a clean Mac and step-aside alert not hand-verified end-to-end; 62% Retina render scale looks slightly softer; night is very dark by design; Sprig faces Drop rather than camera in posed shots; macOS 26+ only for native app (WebGPU browser required for web port).

## Part 9 — The 10-rule reusable playbook

1. If it takes over something the user owns, build the exit first.
2. Judge visuals by looking. Build a way to step frames and tile them.
3. Measure what reaches the user, not what the program intended.
4. Before claiming "impossible", look for a counter-example.
5. For an image with a job (wallpaper, banner, share card), write the composition brief first: where it sits, what covers it, what must stay clear.
6. Count symptoms; one visible bug can have three causes.
7. Verify where the result lands: the channel, the public URL, the installed app.
8. Keep test-only hooks clearly named and isolated.
9. Let the person set the taste and boundaries; own the root causes.
10. Ship small, versioned releases with notes; check every link after each.

## Part 10 — Glossary

- **WebGPU / WGSL:** modern browser GPU API and its shading language.
- **WKWebView:** Apple's embeddable web view running the scene inside the Mac app.
- **Gerstner wave:** trochoidal wave model where surface particles move in circles ($\omega^2 = gk$).
- **MSAA:** multi-sample anti-aliasing smoothing jagged geometry edges (4× here).
- **Render scale:** drawing at a fraction of native pixels (`0.62` on Retina) and upscaling to save GPU time.
- **Squash-and-stretch:** animation principle giving the jelly droplet weight and life.
- **Act / action:** finite-state behaviour with `start()` and `update()` driving Drop and Sprig.
- **Affinity:** persistent weight pulling Drop toward forms matching its history.
- **HEIC `apple_desktop:h24`:** multi-frame image macOS swaps by clock with zero CPU.
- **`SMAppService`:** modern macOS API for user-visible login items.
- **Ad-hoc signing:** code signature without a paid Apple Developer ID.
- **DMG / UDZO:** compressed macOS disk image format.
- **RIFE / `CAMetalDisplayLink` / `AVPlayer`:** video interpolation, display-link frame pacing, and Apple's standard video player pipeline from the Figures Wallpaper prequel.

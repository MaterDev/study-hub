# Figures Wallpaper: a live wallpaper that would not play smoothly

A retrospective of one day's work, 2026-12-15. It covers what we set out to do, every approach we tried, what each one measured, why the result still looked bad to Key, and what to do differently next time.

**Status:** not solved to Key's satisfaction. The last installed version (refresh-matched RIFE videos per screen) has not yet been judged. Every earlier version was judged "still jitters" or "worse".

**Labels:** *measured* = read from a log, probe or file on this Mac. *Reported* = Key's own observation. *Hypothesis* = reasoned, never proven.

## 1. The goal

Key had an AI-generated clip: dozens of copies of himself on a green hill under a blue sky, with floating heads on clouds, waving, walking and looking around. He wanted it as a **live macOS desktop wallpaper**: moving, smooth, looping, on all three screens, easy to redo with a new video. The goal grew into a tool that lets anyone turn clips like this into **stable, smooth, reliable live wallpapers**.

Requirements: (1) it moves, not a time-of-day still; (2) as smooth as on Key's phone; (3) loops without a visible jump; (4) pauses on a still about 30s, fading in where motion settles; (5) new video drops in without a rebuild; (6) no changes to Key's display settings.

## 2. The machine (measured)

| | |
|---|---|
| Mac | Apple M4 Max, macOS 27.2.1 (26B131) |
| Built-in screen | 3456×2234, ProMotion, 120Hz |
| External screens | 2 × ASUS PA278CV, 2560×1440, only 30/60/75Hz offered at that size; running 75Hz |
| Load | `WindowServer` ~50% CPU; BrowserStack Local, headless Chrome, OrbStack busy |

What matters most: **24 does not divide 75**, and the built-in screen's refresh is variable (ProMotion).

## 3. The clips

| Clip | Notes (measured) |
|---|---|
| First 720p source, 4s | Used for the time-of-day HEIC |
| 8s 1080p (`…7d8be4c5…`) | First and last frames differ: not a loop |
| Trimmed "looping" clip (`…6f33ed4f_t0-7.2…`) | 7.25s, 174 frames, 7.7 Mbps, no B-frames. **Not a trim of the original**: a different, less even render |
| **The original** (`151680122_1797364951928008.MP4`) | 8.0s, 192 frames at 24fps, 12.7 Mbps. Smooth on Key's phone. Last frame jumps about 2× a normal step back to the first |
| `still.jpg` | 2000×1125, supplied by Key. Matches the original from about 6.3s on |

## 4. Timeline: everything we tried

### Phase A: let macOS do it
- **A1. Dynamic HEIC wallpaper.** Eight graded stills switched by sun position. Works, but **not animated**: these wallpapers never play motion.
- **A2. Screen saver as wallpaper.** 4K ping-pong loop with per-frame grading. Key: "laggy… looks frozen and then every few seconds it does something". macOS treats a screen saver used this way as a mostly still picture.
- **A3. Phosphene** (plugs into Apple's video-wallpaper system, the one behind the aerials). Moved, but "jitters… and also it freezes occasionally". *Hypothesis:* the wallpaper system retimes video.

### Phase B: our own player
`FiguresWallpaper`: a borderless window per screen just below the desktop icons, started at login by a launch agent.
- **B1. AVPlayer.** Key: "jitters on all screens". **Mistake, found later:** only tested with the trimmed clip, which judders on its own. Ruled out for the wrong reason.
- **B2. Display-link pacing**, holding each frame a whole number of refreshes (5 at 120Hz, 3 at 75Hz, so externals played 25fps). *Measured:* with three screens awake, frame spacing wandered **28–55ms** (time-based frame picking on a shared thread). Fixed by counting refreshes; log then said every frame was exact. Key: still jitters.
- **B3. The measurement was wrong.** The log proved the player *asked* on time, not that frames reached the glass on time.
- **B4. Metal + `CAMetalDisplayLink`**, a thread per screen, reading real on-screen time (`presentedTime`). *Measured:* each frame ready about **93ms before its slot**; leftover early/late pairs on several screens at once, even during a static hold (*hypothesis:* compositor slipping under load); frames dropped after the 30s hold (fixed by re-presenting the still); asking for only 24–25 updates/s lets ProMotion drop into variable refresh, which [paces unevenly on macOS 27](https://developer.apple.com/forums/thread/840214), so changed to full rate. Final clean run: **240/240 exact on both 75Hz screens, 238/240 on the built-in**. A ScreenCaptureKit recorder agreed on the built-in screen but was too noisy on 75Hz screens to trust. Key: still "constant fine judder" plus "a jump at the same spot each loop", every screen.

### Phase C: it is not the player
- **C1.** QuickTime plays the trimmed clip with judder too.
- **C2.** Frame comparison: the trimmed clip is a different render from the original (11 uneven steps vs 7; biggest jump 5.1× vs 3.8×).
- **C3.** Every open-source Mac live wallpaper uses **AVPlayer + AVPlayerLayer** (LivePaper, wallpaperd, Phonto, Macos-Wallpaper-Engine). Rebuilt that way. Key: "still worse".
- **C4.** The untouched original in full-screen QuickTime on the laptop: "jitters". On the phone: smooth.
- **Conclusion:** the file is fine; the judder is **how this Mac's screens show 24fps**.

### Phase D: the still and its fade
- The closest frame to the still was 166, but from about **6.3s (frame 151)** the figures have reached the pose and only twitch until the end (*measured*). Key: "jitters throughout the last second or two".
- *Fix:* fade at the **first frame within 3% of the best match** (151). After the hold, restart from frame 0 behind the still, which also hides the loop join.

### Phase E: change the video to suit the screens

| Version | How | Key's verdict |
|---|---|---|
| 60fps ffmpeg `minterpolate` | Classic motion interpolation | "jittered", hitch at loop |
| 24fps synthetic motion blur | Up to 120fps, blended back to 24 | Second best |
| **120fps RIFE v4.6** | AI interpolation on the M4 Max GPU, 1:42 | **Best**, but "moves side to side slightly" |
| 60fps RIFE | Every other frame of the 120 | "worse" |
| 120fps RIFE + blur | Neighbour blend | No clear verdict |
| 120fps RIFE high quality (`-x -z`) | Built | Never shown |
| **Per-screen versions** | 120fps laptop, 75fps externals: one frame per refresh | Installed last; not yet judged |

### Phase F: Apple-side settings
- Laptop offers fixed **48Hz** (2 × 24): perfect 24fps timing. Key declined: no laptop changes.
- Externals offer no multiple of 24; Adaptive-Sync (48–75Hz) never tested.
- macOS has **no wallpaper smoothness settings**.

## 5. Why it was hard, in order of importance

1. **24fps doesn't fit these screens.** On 75Hz it becomes a 3-3-3-…-4 cadence, about three hitches a second. On ProMotion, low frame rates trigger variable refresh, which macOS 27 paces unevenly. The phone has neither problem.
2. **The content punishes judder.** Many small sharp figures walking, plus camera sway. AI generators produce uneven motion internally; this clip twitches after settling.
3. **Two clips were compared as one.** Hours of player work were judged against the worse render.
4. **Measuring the wrong thing.** Request time proved nothing; only on-glass time and Key's eyes counted.
5. **A good approach was ruled out early.** AVPlayer dropped at B1, back at the end.
6. **Load and multiple screens.** `WindowServer` near 50% CPU, three different screens, covered windows not drawn at all.
7. **Too many things to look at.** Test files, QuickTime windows and placeholder commands confused Key. One thing on screen at a time, and doing the steps instead of handing them over, worked better.

## 6. Pictures and data

Folder: `/Users/key/Code/StudyHub/hub/sections/project-studies/readings/figures-wallpaper/`
- `media/frame-151-beside-still.jpg`: frame 151 beside Key's still; the fade point.
- `media/original-twitchy-tail-frames-152-188.jpg`: every 4th frame of the settled tail.
- `media/original-loop-join-last-vs-first.jpg`: the loop jump.
- `media/trimmed-clip-jumps-frames-126-129-and-135-138.jpg`: the trimmed clip's two biggest jumps.
- `data/original-motion.csv`, `data/trimmed-7.2s-motion.csv`: per frame, step from the previous frame and distance to the still (160×90 grayscale, mean absolute difference, 0–255). Last line is the loop-join step. Charted: steady steps = smooth, spikes = jumps, the flat low tail = the settle.

## 7. Where everything is

**The project code** (`MaterDev/study-hub_projects`, sibling of `what-is-love/` and `digital-mandir/`)
- Folder: `/Users/key/Code/StudyHub/projects/figures-wallpaper`
- Current player: `/Users/key/Code/StudyHub/projects/figures-wallpaper/FiguresWallpaper.swift`
- Metal player (B4): `/Users/key/Code/StudyHub/projects/figures-wallpaper/archive/FiguresWallpaper-metal.swift`
- README: `/Users/key/Code/StudyHub/projects/figures-wallpaper/README.md`
- Scripts: `/Users/key/Code/StudyHub/projects/figures-wallpaper/install.sh`, `/Users/key/Code/StudyHub/projects/figures-wallpaper/use-video.sh`, `/Users/key/Code/StudyHub/projects/figures-wallpaper/make-smooth.sh`
- Timing recorder: `/Users/key/Code/StudyHub/projects/figures-wallpaper/tools/probe.swift`
- Player log: `/Users/key/Code/StudyHub/projects/figures-wallpaper/player.log`
- Launch agent: `/Users/key/Library/LaunchAgents/local.figures-wallpaper.plist`

**Videos** (on disk, not in git)
- Playing now: `/Users/key/Code/StudyHub/projects/figures-wallpaper/video/` (`loop.mp4`, `loop@120.mp4`, `loop@75.mp4`, `still.jpg`)
- Phase E tests: `/Users/key/Code/StudyHub/projects/figures-wallpaper/video/tests/`
- Original: `/Users/key/Downloads/151680122_1797364951928008.MP4`
- Trimmed: `/Users/key/Downloads/Animate_characters_for_looping_v…_6f33ed4f_t0-7.2_1080p.mp4`
- 8s 1080p: `/Users/key/Downloads/Animate_characters_for_looping_v…_7d8be4c5_1080p.mp4`
- First 720p: `/Users/key/Downloads/Figures_waving_and_looking_around_e6bff5c0.mp4`

**Earlier attempts**
- HEIC: `/Users/key/Desktop/Figures Waving.heic`
- Screen saver: `/Users/key/Desktop/Figures Waving.saver`, `/Users/key/Library/Screen Savers/Figures Waving.saver`
- Phosphene: `/Applications/Phosphene.app`
- Old video location: `/Users/key/Library/Application Support/FiguresWallpaper/loop.mp4`

**Tools:** RIFE at `/Users/key/Code/StudyHub/projects/figures-wallpaper/tools/rife-download/rife-ncnn-vulkan-20221029-macos/`

**Morning conversation export:** `/Users/key/Desktop/figures-wallpaper-conversation.md`

## 8. Sources

- Apple: [WWDC21 Optimize for variable refresh rate displays](https://developer.apple.com/videos/play/wwdc2021/10147/) · [`present(afterMinimumDuration:)`](https://developer.apple.com/documentation/metal/mtldrawable/present(afterminimumduration:)) · [WWDC22 EDR video with AVFoundation](https://developer.apple.com/videos/play/wwdc2022/110565/)
- Forums: [Multiple displays cause stutters](https://developer.apple.com/forums/thread/112468) · [120Hz on M1 Max, CAMetalDisplayLink](https://developer.apple.com/forums/thread/763426) · [macOS 27 ProMotion cadence unstable](https://developer.apple.com/forums/thread/840214) · [AVPlayerItemVideoOutput stutter](https://developer.apple.com/forums/thread/803593) · [Mozilla external-display stutter](https://bugzilla.mozilla.org/show_bug.cgi?id=1887639)
- Open source: [LivePaper](https://github.com/Raunik2/LivePaper) · [wallpaperd](https://github.com/mufanq/wallpaperd) · [Phonto](https://docs.rs/phonto) · [Macos-Wallpaper-Engine](https://codeberg.org/sqmon/Macos-Wallpaper-Engine)
- AI video: [Why AI video judders](https://hackernoon.com/frame-rate-mismatch-is-why-your-ai-video-judders-runway-24fps-vs-kling-60fps) · [Frame interpolation for AI video](https://unifab.ai/resource/frame-interpolation-for-ai-video.htm) · [VideoHelp thread](https://forum.videohelp.com/showthread.php?p=2793387) · [RIFE vs FILM](https://apatero.com/blog/rife-vs-film-video-frame-interpolation-comparison-2025) · [rife-ncnn-vulkan](https://github.com/nihui/rife-ncnn-vulkan/releases)
- [Zed: 120fps Metal pipeline](https://zed.dev/blog/120fps)

## 9. What to carry into the next one

- **Choose and generate content for the screen.** Slow continuous motion (clouds, grass, light) hides 24fps; many small walking figures expose it. Lock the camera. Cinemagraphs loop perfectly. Generate the loop (same start and end frame, ideally the still). Use the highest native frame rate the generator offers.
- **Fit the video to each screen:** one frame per refresh (120fps for 120Hz, 75 for 75Hz, 60 for 60Hz). `make-smooth.sh` does it with RIFE.
- **Or don't use video:** render live. Split the picture into layers (segmentation + depth) and give each gentle motion at the screen's own refresh rate. No judder, no loop join, tiny file. Metal/SpriteKit, or Rive/Lottie for character idles.
- **Measure what the viewer sees:** on-glass time, a second device, comparison against QuickTime. Verify the clip before the player.
- **Keep one thing on screen,** and do the steps instead of handing them over.

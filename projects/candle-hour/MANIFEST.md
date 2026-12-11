# Candle Hour

A one-week case study for a shareable WebGPU room, built with what the Digital Mandir taught. This folder is the plan. It is not the experience, and nothing in it is a reason to start the page before the brief in stage 1 is accepted.

The Mandir was one workday plus a few hours of optimization at night. Those hours were never logged. This plan treats that as **12 hours**, a planning assumption, not a measurement. Seven times that is **84 hours**, laid out as seven days of about 12 hours. If a day is 8 hours, the same stages take about eleven days. The multiple is on the whole effort. It is not a claim that each Mandir hour was timed.

## What this is

Candle Hour is one room at the end of a winter day. A window is still blue. A table is set for two. Two candles are already lit. The visitor sits, and the camera is that person: into the chair, a hold on the glass, a turn to the window, back to the flame, and a rest wide enough to see both chairs. Dust is visible only in the candle light. One branch of flowers has been settled so no stem enters the glass or the wall. Sound starts on a tap. The link is something you can send.

The practice this repeats is how to get good at immersive pages: a written brief, a scene file, a clock in code, soft things baked still, a fit that keeps objects out of walls, and a measurement on a real device. The page is also the sample of a service. A private room for an occasion, one sequence, delivered as a static link. Someone who did not build it should be able to sit through the minute and want to forward it.

## Scope

One page, one canvas, no accounts, no server. The share is a URL and a card that reads clearly in a message.

In the first version:

- A seated interior. Table, two chairs, linen, glass, two flames, one window, one flower branch, a few hard objects (a bottle, plates).
- A named clock of six beats, with overlaps written down. Camera positions are numbers in that clock.
- A scene file of instances and keep-out boxes. The page loads it.
- Hard objects placed by a fit: upright, base on a surface, slid out of walls and out of each other.
- The flower branch and the cloth settled once and saved. The page does not simulate them.
- WebGPU for the light: a cool window, warm practicals, a small dust field in the light, and a restrained volume. WebGL 2 fallback so the link still opens, with the room intact and the mist reduced or absent.
- A budget written before models arrive. Draw calls, triangles, and texture size are blanks Key fills, then the build is held to them.

Left out, on purpose:

- A heart customizer, a runaway button, a relationship timer, fireworks, a galaxy.
- A second 3D design app as the place the experience lives.
- A visual timeline editor. The clock is data.
- Live cloth, live hair, live leaves, and any physics that is still running when the visitor arrives.
- Ceiling plants, vines, and any model placed by rotating a whole solid into a pose it was not built for.
- Sound, music, or a particle burst that starts before a tap.
- More than one room. More than one flower species.
- Invented frame times, and any number taken from an emulator or a software renderer and called a phone result.

The showcase bar, which stage 7 either meets or names as missed:

- A person who might share it can open the link on a current desktop Chrome or Safari and sit the whole minute without a hitch that breaks the mood.
- On an iPhone that has iOS 26, the room is still the room. The second look around is quiet. The first look may compile, and that cost is paid before the camera moves, or it is disclosed.
- Nothing clips. The flowers read as flowers. The window reads as cold and the candles as warm.
- The page still opens where WebGPU is missing.

## Tech stack

WebGPU first, through Three.js on the current WebGPU path (`three/webgpu` and `three/tsl`), version pinned on day 1. The renderer is created only after `await renderer.init()`. Imports from the old node path and a bare `three` import used as the renderer are banned in the brief the agent sees. That ban is a lesson from shipped WebGPU pages, where the model otherwise writes the previous year's shading API.

The Mandir techniques this stack keeps:

- A named sequence. Each beat has a start, an end, and a line for what is still running.
- A camera path as positions in that clock, not keys in an app.
- A scene file. Groups, instances, asset ids. The editor preview, if one is opened, is not the source.
- Baked settled soft elements. Stems are pieces during the settle. The saved file is what the page loads.
- Placement rules. A box per object, keep-out volumes for walls, glass, and the other chair. The fit writes the position. A typed coordinate is not the check.

Around that: a static host in the same spirit as the Mandir (a static site, a share card, files under the host's size limits). glTF Transform inspect before a model is placed, and no shrink until Key says so. Counts printed from a dev build: draw calls, triangles, drawing-buffer size, and which machine. Safari on a real iPhone, over https, for the number that counts. Audio decoded only after the tap.

The agent may run the file checks and the on-screen counts. The cable, the taste, and the decision that a flower looks like a flower stay with Key.

## The week

| Day | Hours | Stage | Done when |
| --- | ---: | --- | --- |
| 1 | 8 | Brief and blueprint | Device, first frame, left-out list, and blank budget are written. Six beats are one line each. No model. |
| 2 | 12 | Empty room and the clock | Masses only. Scene file loads. Clock seeks to every beat. One playtest note. |
| 3 | 14 | Light | Window reads cold, candles read warm, dust sits in the light. A frame cost is written down from a real GPU, with the machine named. |
| 4 | 12 | Hard placement | Every solid has a box. Nothing intersects a wall, the table edge, or another solid. The fit can be re-run. |
| 5 | 14 | Soft settle | One branch and one cloth are baked. Stems were separate when they settled. The page loads stills. |
| 6 | 12 | The minute, and the share | The six beats play in order. Sound starts on a tap. A link and a card can be sent. |
| 7 | 12 | The device | A real phone over https, and a desktop. Cuts are chosen. The showcase bar is met or the miss is named. |

84 hours.

### Day 1. Brief and blueprint. 8 hours

What the Mandir did. The first room was a diagram: flat light, invented pictures, simple shapes standing in for a mood. The subject and the rules were written after that, once the landing page, the flags, and the bull were already in the scene. Plants and pictures arrived as a hunt.

What this does differently. Nothing is modeled until four lines exist. The device is a current desktop Chrome or Safari first, then an iPhone on iOS 26, with WebGL 2 as the link that still opens. Frame 1 is the seated view: table edge, one candle, the near glass, standing-in-a-chair height looking slightly down. The left-out list above is part of the brief. The budget numbers are blank for Key to write: triangles, draw calls, largest texture, and a frame-time hope he is willing to throw away if the phone disagrees. The other five beats are one sentence each. That is enough to build the corner. It is not the whole site.

### Day 2. Empty room and the clock. 12 hours

What the Mandir did. The journey clock ended up in the scene file, and it was revised while watching. There was no film recorder. Beats overlapped, and a phase name hid the fact that earlier passes were still running. The first room had no clock at all, so the later sequence had to be cut into a place that was already full.

What this does differently. The clock is a small module of named constants before any finished model exists. Six beats, overlaps written on purpose. Seeking to a time shows that beat in the empty room. The camera path is three or four positions with a hold, the way a scroll hero is specified as coordinates, not as a curve someone discovers later. The scene file lists masses (table, window, chairs) as boxes. A playtest note is one sentence after sitting through it once: too fast, too wide, the window comes too late. The next day reads that sentence first.

### Day 3. Light. 14 hours

What the Mandir did. Light was the thing that made the first room fail, and extra lamps were among the first things the phone turned off. Fog and a real environment map came late. The beautiful pass and the budget were not decided as one choice.

What this does differently. The look is the blue window against 2700 K candles, from the research, and it is graded on the empty room before flowers exist to hide a flat render. Dust is a small compute or TSL field, lit so it disappears outside the candle pool. A quarter-million-particle mist is a reference with a measured 1.65 ms on a laptop GPU, and it is not the default. Godrays, if any, start from the Three.js WebGPU example and stay one effect. The agent gets the shading ban list and a pinned Three.js version. The frame cost is read on the machine that has a GPU, and the note says which machine. A software renderer is not a reason to add or remove light.

### Day 4. Hard placement. 12 hours

What the Mandir did. Objects were given coordinates. Plants were scaled to a typed height and width and sat on the floor by their bounding box. Nothing asked whether the box entered the wall. Hanging plants were turned upside down because the whole file was rotated. Ceiling plants came out. Floor and table plants stayed, still as solids.

What this does differently. Walls, the window glass, the table top, and each chair are keep-out boxes in the scene file. A solid gets a box, an up axis, and a surface. The fit slides it out along the shortest separation and puts the base back on the surface. The page can re-run the fit and print every overlap in centimetres. A mesh is not imported until its box is clear. glTF Transform inspect is pasted first. The Mandir's heaviest plant was tens of thousands of triangles in one file. This room does not take a scan that heavy in order to have a bottle.

### Day 5. Soft settle. 14 hours

What the Mandir did. Foliage was a downloaded model. Leaves were vertices in one list. The loader threw away pieces far from the file's center and scaled the rest as one object. The agent could move the pot. It could not lean a stem. The expectation that physics would tidy the leaves had nothing to act on.

What this does differently. The branch is built as pieces: a few stems, leaf cards as copies. The wall and the glass are boxes for the duration of the settle. Stems droop, stop at a box, and stay planted in the vessel. That pose is saved. The page loads the still. The table cloth, if it drapes, is the same kind of save from a 3D tool, applied once. Leaf copies stay copies if that keeps the file lighter. One species. After the bake, Key looks at the branch and says whether it reads as a flower. The solver's job was only to stay out of the glass.

### Day 6. The minute, and the share. 12 hours

What the Mandir did. The sequence was revised in the middle of watching it. A floor object stood in for the start until it was removed. Sound and large files began before a tap. The film around the journey was never finished, and the page still shipped without it. The thing people can open is the room, not the trailer.

What this does differently. The six beats play from the clock, and each one gets a playtest sentence before the next is tuned. Overlaps are visible because the clock says what is still running. There is no timeline window to drag. Sound is one piece, fetched and started inside the tap. The share card is part of this day, not a later hope: title, one image of frame 1, a description a person can read in a message. The link is the product. A customizer is not added to make it feel finished.

### Day 7. The device. 12 hours

What the Mandir did. The phone tier arrived after the room was full. Shadows, antialiasing, extra lamps, and frame rate were cut for an iPhone 14. The first pan compiled shaders and uploaded textures. A second pan was quiet. Large audio and models started before the tap. An emulator and a throttled desktop browser could show layout. They could not report a phone frame time. A software renderer was treated carefully only after the fact.

What this does differently. The cuts are a list written on this day from a real session, over https, on a desktop GPU and on an iPhone that actually has WebGPU. Two looks: the first arrival, and a second pass after shaders have compiled. Draw calls, triangles, and whether the dust survives. Where WebGPU is missing, the fallback is opened and judged as a page someone might still receive. If the bar is missed, the note says what was cut and what remains wrong. The week ends on that note, not on a claim.

## How an agent is used

The agent writes into the clock, the scene file, and the fit. It pastes inspect output and the on-screen counts. It does not get a timeline app, a second editor, or a live physics world to leave running. Blender, if it is opened, is for the one settle on day 5, and the report back is the baked file plus a still. Phone numbers are Key's.

Each day starts with the verbal lesson in `TEACHING-PLAN.md` for that day. The lesson is said before the work, because the Mandir mistakes happened when the correction arrived after the scene was already full.

## Sources for the teaching notes

The Mandir side is the project review already in the study hub: the build order, the plant pass, the journey clock, the phone cuts, and the decision that a measurement on a real phone is the one that counts. The foliage point is the later conclusion from that review. A downloaded plant is one mesh. A settle can lock a pose only when the stems are still separate, and then the page loads the still.

The web side of "what people hand an agent" is the December 2026 research note in `reports/Agents for immersive experiences.md`. On the web, briefs that worked contained numbers, sequences lived in code or a scene file, and a visual timeline did not show up as something the agent needed. Spatial misses survived every compile. That is why day 4 prints overlaps in centimetres and day 5 ends with a person looking at the flower.

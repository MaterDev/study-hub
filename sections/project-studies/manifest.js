/* Section manifest — schema: hub-section/1. Project studies: real work, reviewed in pictures. */
(window.HUB_SECTIONS = window.HUB_SECTIONS || []).push({
  "schema": "hub-section/1",
  "created": "2026-12-10",
  "updated": "2026-12-16",
  "id": "project-studies",
  "order": 5,
  "band": "review",
  "title": "Project studies",
  "icon": "🔎",
  "summary": "A real project, taken apart in pictures: how it is built, how it feels, and what to carry into the next one.",
  "scope": {
    "purpose": "A regular practice of reviewing specific projects, ours or other people's, so architecture, design, and use become visible, and the next thing is designed on purpose.",
    "includes": [
      "Retrospectives of our own shipped or in-progress work",
      "Studies of other people's apps, sites, and installations",
      "Architecture, interaction, visual design, and performance as they show up in one project",
      "A project's own document (a README, a link, notes) when it has one"
    ],
    "excludes": [
      "A general technique with no project attached (→ Web engineering)",
      "A book study with no project (→ Software craft)",
      "Client communication and delivery practice (→ Clients & communication, Leading & planning)"
    ],
    "admission": [
      "Is it one specific project or product we can point at, ours or someone else's?",
      "Is the point to review how it is built, designed, or used, so the next one is better?",
      "Can the review be shown in pictures, even when the thing is not a website?"
    ],
    "audience": "Key, studying his own work and other people's, as a visual learner.",
    "depth": "Short, picture-led, and tied back to lessons already studied. Claims about a project are read from that project. Measured numbers are labeled as measured, and unread numbers are not invented."
  },
  "related": [
    "web-realtime",
    "software-craft"
  ],
  "notes": [
    "A project does not need a book. When it has a README or another short document, that document is the reading."
  ],
  "children": [
    {
      "type": "group",
      "kind": "module",
      "id": "digital-mandir",
      "label": "MODULE",
      "standard": "v1",
      "title": "A Digital Mandir",
      "summary": "A small, dim 3D shrine, taken apart in pictures so the next immersive experience can be built mobile-first, on purpose: how it was made, how it is put together, what the phone gave up, how to see the cost, and a process for the next room.",
      "home": "sections/project-studies/lessons/overview.html",
      "pip": "#8c4a32",
      "throughline": "Learn to build the next 3D experience better: see the room as four parts, see what the phone picture gave up and why, start from the phone and add the desk only while a frame fits, measure the canvas, and run the build as a process you can hand to an agent.",
      "readings": [
        {
          "id": "mandir-readme",
          "kind": "pdf",
          "role": "summary",
          "tab": "The README",
          "title": "A Digital Mandir, in its own words",
          "file": "sections/project-studies/readings/a-digital-mandir.pdf",
          "credit": "Key Clark, 2026. The project's README, set as a short document with its three pictures. Not a book."
        },
        {
          "id": "mandir-history",
          "kind": "pdf",
          "role": "summary",
          "tab": "How it was made",
          "title": "How A Digital Mandir was made (Key's notes)",
          "file": "sections/project-studies/readings/how-it-was-made.pdf",
          "credit": "Key Clark, 2026-12-10. His own account of the project's history, set as a short reading; the wording is his and only the layout changed. It is an account of the work, not independent measurement."
        }
      ],
      "source": {
        "title": "A Digital Mandir",
        "author": "Key Clark",
        "year": 2026,
        "url": "https://github.com/MaterDev/study-hub_projects/tree/main/digital-mandir"
      },
      "dates": {
        "created": "2026-12-10",
        "updated": "2026-12-15",
        "verified": "2026-12-15"
      },
      "history": [
        {
          "date": "2026-12-15",
          "note": "The code is the digital-mandir folder in study-hub_projects, with the other apps. The shrine is still the one at a-digital-mandir.netlify.app."
        },
        {
          "date": "2026-12-10",
          "note": "Rebuilt the study: seven picture-led lessons from real renders and counts of the page's own code, Key's history of the build, and a process for the next room"
        }
      ],
      "rebuild": {
        "brief": "Seven lessons built from the capture kit (real renders and counts from a lab copy of the page's own code), Key's history of the build and the README, with a sibling Immersive 3D Efficiency Lab for the live toy demos.",
        "basis": [
          "sections/project-studies/media/kit-index.md and kit-metrics.json (capture kit)",
          "sections/project-studies/readings/how-it-was-made.pdf (Key's account)",
          "sections/project-studies/readings/a-digital-mandir.pdf (README)",
          "https://github.com/MaterDev/study-hub_projects/tree/main/digital-mandir, scene.js read December 2026"
        ]
      },
      "children": [
        {
          "type": "lesson",
          "id": "mandir-1",
          "title": "1. How the room came to be",
          "pip": "#8c4a32",
          "blurb": "Key's own account of one evening of building the Mandir: the failed first room, the turn into a shrine with rules, and what was only decided late.",
          "tags": [
            "project-study",
            "process"
          ],
          "file": "sections/project-studies/lessons/mandir-1-how-it-was-made.html",
          "anchors": [
            {
              "id": "mandir-1-s1",
              "title": "What he asked for, and what it became",
              "anchor": "sec1"
            },
            {
              "id": "mandir-1-s2",
              "title": "The first room failed",
              "anchor": "sec2"
            },
            {
              "id": "mandir-1-s3",
              "title": "The evening, beat by beat",
              "anchor": "sec3"
            },
            {
              "id": "mandir-1-s4",
              "title": "The room's rules",
              "anchor": "sec4"
            },
            {
              "id": "mandir-1-s5",
              "title": "How the work went, and what came late",
              "anchor": "sec5"
            },
            {
              "id": "mandir-1-s6",
              "title": "Do this next time",
              "anchor": "sec6"
            },
            {
              "id": "mandir-1-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-10",
            "updated": "2026-12-10",
            "verified": "2026-12-10"
          },
          "history": [
            {
              "date": "2026-12-10",
              "note": "Built: an interactive timeline of the evening with a theme filter, the room's rules shown on the real render and a floor-plan sketch, a what-was-decided-when axis, and a do-this-next-time list."
            }
          ],
          "rebuild": {
            "brief": "Picture-led account of how the Mandir was made, from Key's history (reading mandir-history). Sections: ask versus result; the failed first room with an illustrative built-versus-finished slider; a ten-beat timeline filtered by theme (room, assets, journey, mobile, audio, film) showing what Key saw, said and what changed, plus the technique behind each beat and a pointer to the planned lab3d lessons; the room's rules as toggles over kit-base-desktop-clean.jpg and a schematic floor plan; how the work went and an ordinal axis of what was decided late; do this next time. Every history point cites a page of the reading and was checked against the PDF text.",
            "basis": [
              "sections/project-studies/readings/how-it-was-made.pdf (Key's account, pp. 2-8)",
              "sections/project-studies/media/kit-index.md, kit-metrics.json, kit-base-desktop-clean.jpg, kit-layers-3-props.jpg",
              "/Users/key/Code/digital-mandir shiva-shakti-assets/scene.js lines 240-318, 389-394, 990-996, 1024-1029",
              "Ryan Singer, Shape Up, chapter 3 Set the Appetite (basecamp.com/shapeup/1.2-chapter-03)",
              "web.dev, Performance budgets 101 (web.dev/articles/performance-budgets-101)",
              "Hub lessons: subagents, ctxeng; planned: su-1, fe-9.4, lab3d-1 to lab3d-5"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "mandir-2",
          "title": "2. The room in four parts",
          "pip": "#8c4a32",
          "blurb": "Page, scene, camera and loop on one real render, with the room rebuilt layer by layer and a view of what stays still and what stays alive.",
          "tags": [
            "project-study",
            "3d",
            "scene-graph"
          ],
          "file": "sections/project-studies/lessons/mandir-2-four-parts.html",
          "anchors": [
            {
              "id": "mandir-2-s1",
              "title": "The view",
              "anchor": "sec1"
            },
            {
              "id": "mandir-2-s2",
              "title": "The four parts",
              "anchor": "sec2"
            },
            {
              "id": "mandir-2-s3",
              "title": "The scene in numbers",
              "anchor": "sec3"
            },
            {
              "id": "mandir-2-s4",
              "title": "Build the room one layer at a time",
              "anchor": "sec4"
            },
            {
              "id": "mandir-2-s5",
              "title": "What stays still, what stays alive",
              "anchor": "sec5"
            },
            {
              "id": "mandir-2-s6",
              "title": "The loop, and the hub lessons behind it",
              "anchor": "sec6"
            },
            {
              "id": "mandir-2-s7",
              "title": "Do this next time",
              "anchor": "sec7"
            },
            {
              "id": "mandir-2-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-10",
            "updated": "2026-12-10",
            "verified": "2026-12-10"
          },
          "history": [
            {
              "date": "2026-12-10",
              "note": "Built: toggleable page, scene, camera, loop and design labels over the real desktop render; a seven-step layer stepper with a computed pixel-difference overlay; an isolated-layer viewer; a still versus alive toggle; the frame() loop excerpt tied to anim-01 and gameloops."
            }
          ],
          "rebuild": {
            "brief": "Open with the real desktop render. Teach page, scene, camera and loop from scene.js and index.html, with counts from the kit (314 meshes, 55 sprites, 383,167 triangles; the models are about 97 percent, computed). Demos: label toggles over the picture, a mesh and triangle share bar, a layer stepper over kit-layers-1 to 7 with a canvas pixel difference between steps, an isolated-layer viewer, and a frozen-versus-alive toggle with the render cadence counts. Tie to anim-01 and gameloops and say what scene.js does differently. Mention the five dead procedural builders in one line.",
            "basis": [
              "sections/project-studies/media/kit-index.md, kit-metrics.json (perCat, renderCadence), kit-layers-1 to 7, kit-layers-iso-*, kit-base-desktop-clean.jpg",
              "/Users/key/Code/digital-mandir shiva-shakti-assets/scene.js (lines 43-45, 50, 240-272, 333-520, 682-685, 1024-1027, 2644-2760) and index.html 144-155",
              "three.js r152 docs sources: Object3D (matrixAutoUpdate, matrixWorldAutoUpdate, frustumCulled), WebGLRenderer.shadowMap, Fog; manual Creating a scene",
              "Hub lessons: anim-01 (rendering pipeline), gameloops; planned: lab3d-1, lab3d-5"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "mandir-3",
          "title": "3. What the phone gave up",
          "pip": "#8c4a32",
          "blurb": "What each of the six phone cuts did to the picture, alone and stacked, and which cost-saving techniques the room used and left unused.",
          "file": "sections/project-studies/lessons/mandir-3-phone-cuts.html",
          "anchors": [
            {
              "id": "mandir3-s1",
              "title": "The cut, in Key's words",
              "anchor": "sec1"
            },
            {
              "id": "mandir3-s2",
              "title": "Each cut, alone",
              "anchor": "sec2"
            },
            {
              "id": "mandir3-s3",
              "title": "All six, stacked",
              "anchor": "sec3"
            },
            {
              "id": "mandir3-s4",
              "title": "Look at the pixels",
              "anchor": "sec4"
            },
            {
              "id": "mandir3-s5",
              "title": "The same files",
              "anchor": "sec5"
            },
            {
              "id": "mandir3-s6",
              "title": "Used and not used",
              "anchor": "sec6"
            },
            {
              "id": "mandir3-s7",
              "title": "Do this next time",
              "anchor": "sec7"
            },
            {
              "id": "mandir3-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-10",
            "updated": "2026-12-10",
            "verified": "2026-12-10"
          },
          "history": [
            {
              "date": "2026-12-10",
              "note": "Built: cut toggles with compare slider and computed difference, a stack stepper ending in the real phone render, a pixel lens, a same-files proof with sortable asset table, and a shelf of 17 techniques used and not used with sources."
            }
          ],
          "rebuild": {
            "brief": "Teach what the phone tier cut (Key's account, p. 7), show each cut as real kit renders alone and stacked, be honest that lights were the biggest visible change, shadows nearly invisible and the two resolution caps inseparable, prove the files are identical across tiers, then shelve techniques used versus not used with scene.js lines and verified sources. Link lab3d-1 to lab3d-6 for try-it toys.",
            "basis": [
              "sections/project-studies/media/kit-index.md",
              "sections/project-studies/media/kit-metrics.json",
              "sections/project-studies/readings/how-it-was-made.pdf (Key's account, pp. 6-7)",
              "/Users/key/Code/digital-mandir/shiva-shakti-assets/scene.js (read-only)",
              "kit-cuts-*.jpg, kit-crop-*.png/jpg",
              "three.js docs, MDN, Khronos glTF extension READMEs, glTF-Transform CLI docs"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "mandir-4",
          "title": "4. Starting from the phone",
          "pip": "#8c4a32",
          "blurb": "Turn the cut-down around: set an iPhone 14 budget first, then add desk features only while a frame still fits.",
          "file": "sections/project-studies/lessons/mandir-4-phone-first.html",
          "anchors": [
            {
              "id": "mandir4-s1",
              "title": "Two ladders",
              "anchor": "sec1"
            },
            {
              "id": "mandir4-s2",
              "title": "The iPhone 14, in numbers",
              "anchor": "sec2"
            },
            {
              "id": "mandir4-s3",
              "title": "Four things that run out",
              "anchor": "sec3"
            },
            {
              "id": "mandir4-s4",
              "title": "A static site on Cloudflare",
              "anchor": "sec4"
            },
            {
              "id": "mandir4-s5",
              "title": "Ideas you have already studied",
              "anchor": "sec5"
            },
            {
              "id": "mandir4-s6",
              "title": "Do this next time",
              "anchor": "sec6"
            },
            {
              "id": "mandir4-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-10",
            "updated": "2026-12-10",
            "verified": "2026-12-10"
          },
          "history": [
            {
              "date": "2026-12-10",
              "note": "Built: two ladders (cut down vs build up) over the kit renders with budget sliders, an iPhone 14 pixel-ratio card, a four-budget builder with feature toggles from measured counts, a Cloudflare Pages limits and download card, and ties to fe-1.1, latency, Shape Up and fe-9.4."
            }
          ],
          "rebuild": {
            "brief": "Teach budget-first, phone-first building: the phone picture is the real picture and desk features are added while pixels, draw calls and triangles, texture memory estimate and download all fit. Real numbers come from kit-metrics; budget lines are illustrative; the real budget must be measured on an iPhone. Cloudflare limits from the Pages limits page, iPhone display from Apple's spec page.",
            "basis": [
              "sections/project-studies/media/kit-index.md",
              "sections/project-studies/media/kit-metrics.json",
              "sections/project-studies/readings/how-it-was-made.pdf (Key's account, pp. 6-7)",
              "/Users/key/Code/digital-mandir/shiva-shakti-assets/scene.js (read-only)",
              "Apple iPhone 14 tech specs (support.apple.com/en-us/111850)",
              "Cloudflare Pages limits and serving-pages docs",
              "web.dev performance budgets 101",
              "Shape Up chapter 3",
              "hub lessons fe-1.1, latency, fe-9.4 (stub), su-1 (stub)"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "mandir-5",
          "title": "5. Seeing the cost",
          "pip": "#8c4a32",
          "blurb": "Why layout tools go quiet on one canvas, what to count instead, and the Mandir's first-pan hitch with the prewarm that moves it up front.",
          "file": "sections/project-studies/lessons/mandir-5-cost.html",
          "anchors": [
            {
              "id": "mandir-5-s1",
              "title": "Why the layout tools go quiet",
              "anchor": "sec1"
            },
            {
              "id": "mandir-5-s2",
              "title": "A frame is a recording",
              "anchor": "sec2"
            },
            {
              "id": "mandir-5-s3",
              "title": "What to count, and what to use",
              "anchor": "sec3"
            },
            {
              "id": "mandir-5-s4",
              "title": "The first-pan hitch",
              "anchor": "sec4"
            },
            {
              "id": "mandir-5-s5",
              "title": "The prewarm, and its price",
              "anchor": "sec5"
            },
            {
              "id": "mandir-5-s6",
              "title": "Special renders: seeing the draw",
              "anchor": "sec6"
            },
            {
              "id": "mandir-5-s7",
              "title": "The counts dashboard",
              "anchor": "sec7"
            },
            {
              "id": "mandir-5-s8",
              "title": "Measure on a real iPhone",
              "anchor": "sec8"
            },
            {
              "id": "mandir-5-s9",
              "title": "Do this next time",
              "anchor": "sec9"
            },
            {
              "id": "mandir-5-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-10",
            "updated": "2026-12-10",
            "verified": "2026-12-10"
          },
          "history": [
            {
              "date": "2026-12-10",
              "note": "Built: pipeline-versus-canvas and frame-lane demos, a first-pan hitch explorer with a prewarm toggle over the kit's pan strips, a special-render viewer (wireframe, draw calls, triangles, depth, overdraw), a counts dashboard (still versus nine journey phases, desktop versus phone), and a numbered procedure for Safari Web Inspector on a real iPhone."
            }
          ],
          "rebuild": {
            "brief": "Teach how to see the cost of a 3D canvas for someone who can profile page layout: why paint flashing, layers and long-task views go quiet on one canvas, a frame as a recording (main thread versus GPU), in-page counts and tools, then the Mandir's first-pan hitch (64 compiles and 54 or 82 texture allocations on the first pan, zero on the second), the prewarm and its 1.5 to 1.8 GiB (estimate) up-front price, the special renders, the counts dashboard, and the iPhone procedure. Demos are image-and-count based from the kit; no Three.js. Open with the you-are-here strip; close with Do this next time.",
            "basis": [
              "sections/project-studies/media/kit-index.md and kit-metrics.json (firstPanHitch, journey, specialRenderStats)",
              "kit images kit-pan-strip-*, kit-special-*",
              "mandir-history (Key's account) PDF pages 6 and 7",
              "digital-mandir scene.js lines 53-59 and the lab patch prewarm()",
              "Chrome DevTools Performance reference",
              "three.js WebGLRenderer info docs",
              "Spector.js readme",
              "Apple: Inspecting iOS and iPadOS",
              "WebKit: Timelines tab, Canvas debugging, Enabling Web Inspector",
              "hub lessons anim-01, anim-04, fe-1.1; sibling lab3d-1 and lab3d-5"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "mandir-6",
          "title": "6. From the room to a film",
          "pip": "#8c4a32",
          "blurb": "The film process Key set up from what was built, what was never finished, and the general recording options kept apart from it.",
          "file": "sections/project-studies/lessons/mandir-6-film.html",
          "anchors": [
            {
              "id": "mandir-6-s1",
              "title": "The brief, and what is unfinished",
              "anchor": "sec1"
            },
            {
              "id": "mandir-6-s2",
              "title": "Choreography first, in low quality",
              "anchor": "sec2"
            },
            {
              "id": "mandir-6-s3",
              "title": "The process as Key set it up",
              "anchor": "sec3"
            },
            {
              "id": "mandir-6-s4",
              "title": "Why a hitch would ruin the take",
              "anchor": "sec4"
            },
            {
              "id": "mandir-6-s5",
              "title": "Music that ducks",
              "anchor": "sec5"
            },
            {
              "id": "mandir-6-s6",
              "title": "Options that exist for recording",
              "anchor": "sec6"
            },
            {
              "id": "mandir-6-s7",
              "title": "Do this next time",
              "anchor": "sec7"
            },
            {
              "id": "mandir-6-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-10",
            "updated": "2026-12-10",
            "verified": "2026-12-10"
          },
          "history": [
            {
              "date": "2026-12-10",
              "note": "Built: the film brief and its unfinished status from Key's notes, a choreography timeline scrubber over the kit's pan strips and journey frames (camera, music level, hitch risk, prewarm toggle), a stage-by-stage process flow showing what goes wrong without each stage, audio ducking with the page's real gain code, and a separate box of general recording options with a real-time versus frame-by-frame illustration."
            }
          ],
          "rebuild": {
            "brief": "Explain the film process only from what Key's history says was built or planned (1K 16:9 choreographed brief, low-quality choreography first, prewarm, wait for effect modules, separate higher film rig, the page as recording rig capturing canvas and audio then encoding, ducked music, poster frame, credits), state clearly that the film and poster were not finished, and keep MediaRecorder, WebCodecs and frame-by-frame capture in a separate options box with sources. Demos: choreography timeline, toggleable process flow, real-time versus frame-by-frame (illustrative).",
            "basis": [
              "mandir-history (Key's account) PDF pages 6, 7 and 8",
              "kit-pan-strip-desktop.jpg and kit-journey-desktop-* images",
              "kit-metrics.json firstPanHitch",
              "digital-mandir index.html audio graph and gain ramp (lines 213-240, 399-402)",
              "MDN: captureStream, MediaRecorder, WebCodecs, createMediaStreamDestination, GainNode, Web Audio best practices",
              "ffmpeg formats doc: image2",
              "hub lessons mandir-5, gameloops; sibling lab3d-5"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "mandir-7",
          "title": "7. The process for the next room",
          "pip": "#8c4a32",
          "blurb": "The Mandir's build as one order of work, with a blueprint, a storyboard, phases, a brief builder and a checklist for the next mobile-first 3D room.",
          "file": "sections/project-studies/lessons/mandir-7-next-room.html",
          "anchors": [
            {
              "id": "mandir-7-1",
              "title": "The build, in the order it happened",
              "anchor": "sec1"
            },
            {
              "id": "mandir-7-2",
              "title": "The phases for the next room",
              "anchor": "sec2"
            },
            {
              "id": "mandir-7-3",
              "title": "Assets: what the room weighs",
              "anchor": "sec3"
            },
            {
              "id": "mandir-7-4",
              "title": "Loading: pay once, on purpose",
              "anchor": "sec4"
            },
            {
              "id": "mandir-7-board",
              "title": "A blueprint and a storyboard, before any model",
              "anchor": "sec5"
            },
            {
              "id": "mandir-7-5",
              "title": "The brief builder",
              "anchor": "sec6"
            },
            {
              "id": "mandir-7-6",
              "title": "The checklist",
              "anchor": "sec7"
            },
            {
              "id": "mandir-7-7",
              "title": "How to direct an agent",
              "anchor": "sec8"
            },
            {
              "id": "mandir-7-tools",
              "title": "Tools to give the agent",
              "anchor": "sec9"
            },
            {
              "id": "mandir-7-8",
              "title": "Next room starter",
              "anchor": "sec10"
            },
            {
              "id": "mandir-7-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-10",
            "updated": "2026-12-10",
            "verified": "2026-12-10"
          },
          "history": [
            {
              "date": "2026-12-10",
              "note": "Built: the order the Mandir was built in against the order for the next room, eight phases with checks and lab links, an asset-weight demo from the kit, a prewarm demo, a brief builder that asks for an item-by-item report, a checklist that remembers ticks, and patterns for directing agents."
            },
            {
              "date": "2026-12-10",
              "note": "Added a worked blueprint and a five-frame storyboard, so the decisions to make before the first model are visible."
            },
            {
              "date": "2026-12-10",
              "note": "Replaced the invented storyboard with the journey clock from scene.js, and placed the kit's desktop samples on the beats they actually fall in. No film recorder is in the repo."
            },
            {
              "date": "2026-12-10",
              "note": "Added the tools worth handing an agent: glTF Transform, on-screen counts, Safari on a real phone, Rapier for a live motion, and Blender only when the app is handed over."
            }
          ],
          "rebuild": {
            "brief": "Turn the Mandir's build into a reusable process for a mobile-first 3D room (iPhone 14 first, then desk, static on Cloudflare). Demos: order toggle, phase roadmap, asset weight toggles with a texture-edge slider, prewarm counts, brief builder with default must-be-true lines and copy fallback, localStorage checklist, directing patterns. Phases link to lessons mandir-1 to 7 and the lab lessons lab3d-1 to 6. Includes a worked blueprint, and a storyboard reverse-engineered from the journey clock in scene.js with kit samples on the beats they match. Names the tools an agent can run (glTF Transform, on-screen counts, Rapier for a live motion, Blender only if handed over) and keeps the phone measurement as Key's step. End with a one-page starter.",
            "basis": [
              "Key Clark, How A Digital Mandir was made (reading mandir-history), pp. 1-8",
              "sections/project-studies/media/kit-index.md and kit-metrics.json (network, assetWeightTable, firstPanHitch)",
              "Cloudflare Pages limits docs",
              "glTF-Transform CLI docs",
              "Khronos KHR_texture_basisu",
              "web.dev Performance budgets 101",
              "WebKit Enabling Web Inspector",
              "Rapier (rapier.rs) and a November 2026 published size for the compat build",
              "Encrypted Cat Games, October 2026, iPhone WebAssembly over http versus https",
              "Theatre.js public repository, last core release May 2024"
            ]
          },
          "standard": "v1"
        }
      ]
    },
    {
      "type": "group",
      "kind": "module",
      "id": "figures-wallpaper",
      "label": "MODULE",
      "standard": "v1",
      "title": "Figures Wallpaper",
      "summary": "A live macOS desktop wallpaper that would not play smoothly: six phases of fixes, why 24fps does not fit 75Hz and ProMotion screens, measuring on-glass timing, reading motion CSVs, and building the next one smooth by design.",
      "home": "sections/project-studies/lessons/wallpaper-overview.html",
      "pip": "#2b6e68",
      "throughline": "Learn why a 24fps AI clip judders on a Mac's screens, how to measure what the viewer actually sees, and how to make the next live wallpaper smooth by design.",
      "readings": [
        {
          "id": "wallpaper-how-it-went",
          "kind": "pdf",
          "role": "summary",
          "tab": "How it went",
          "title": "Figures Wallpaper: a live wallpaper that would not play smoothly",
          "file": "sections/project-studies/readings/figures-wallpaper/how-it-went.pdf",
          "credit": "Key Clark and agent, 2026-12-15. Account of one day's work (markdown in readings/figures-wallpaper/ANALYSIS.md, set as a short reading with its four frame sheets). Measured numbers from logs, probes and CSVs are labelled as measured; not an independent third-party benchmark."
        }
      ],
      "source": {
        "title": "Figures Wallpaper",
        "author": "Key Clark",
        "year": 2026,
        "url": "https://github.com/MaterDev/study-hub_projects/tree/main/figures-wallpaper"
      },
      "dates": {
        "created": "2026-12-15",
        "updated": "2026-12-15",
        "verified": "2026-12-15"
      },
      "history": [
        {
          "date": "2026-12-15",
          "note": "Opened the Figures Wallpaper study: overview plus six picture-led lessons covering Phases A to F, refresh cadence math, on-glass timing, measured motion CSV charts, Phase E video versions, and a checklist for the next live wallpaper."
        }
      ],
      "rebuild": {
        "brief": "Project study module for Figures Wallpaper beside A Digital Mandir: overview plus six interactive lessons (wallpaper-1 to wallpaper-6), built from readings/figures-wallpaper/ANALYSIS.md (typeset as how-it-went.pdf), the four frame sheets in readings/figures-wallpaper/media/, and the two measured motion CSVs in readings/figures-wallpaper/data/.",
        "basis": [
          "sections/project-studies/readings/figures-wallpaper/ANALYSIS.md and how-it-went.pdf (2026-12-15 retrospective)",
          "sections/project-studies/readings/figures-wallpaper/media/ (four real frame sheets)",
          "sections/project-studies/readings/figures-wallpaper/data/original-motion.csv and trimmed-7.2s-motion.csv",
          "https://github.com/MaterDev/study-hub_projects/tree/main/figures-wallpaper (FiguresWallpaper.swift, make-smooth.sh, probe.swift)"
        ]
      },
      "children": [
        {
          "type": "lesson",
          "id": "wallpaper-1",
          "standard": "v1",
          "title": "1. How it went",
          "pip": "#2b6e68",
          "blurb": "Phases A to F as an interactive timeline: every approach tried, why the build circled back to AVPlayer, and the seven causes ranked in order.",
          "tags": [
            "project-study",
            "process",
            "video"
          ],
          "file": "sections/project-studies/lessons/wallpaper-1-how-it-went.html",
          "anchors": [
            {
              "id": "w1-s1",
              "title": "The six phases at a glance",
              "anchor": "sec1"
            },
            {
              "id": "w1-s2",
              "title": "Walk the timeline, stop by stop",
              "anchor": "sec2"
            },
            {
              "id": "w1-s3",
              "title": "The full circle back to AVPlayer",
              "anchor": "sec3"
            },
            {
              "id": "w1-s4",
              "title": "Why it was hard, ranked 1 to 7",
              "anchor": "sec4"
            },
            {
              "id": "w1-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-15",
            "updated": "2026-12-15",
            "verified": "2026-12-15"
          },
          "history": [
            {
              "date": "2026-12-15",
              "note": "Built interactive 14-stop timeline across Phases A to F with category filters, the AVPlayer detour loop, and the ranked list of seven root causes."
            }
          ],
          "rebuild": {
            "brief": "Interactive Phase A to F visual path with filterable stops, the full-circle back to AVPlayer, and the 7 ranked root causes from how-it-went.pdf.",
            "basis": [
              "sections/project-studies/readings/figures-wallpaper/how-it-went.pdf (pp. 2-3)",
              "Open-source macOS wallpaper apps checked in Phase C3 (LivePaper, wallpaperd, Phonto, Macos-Wallpaper-Engine)"
            ]
          }
        },
        {
          "type": "lesson",
          "id": "wallpaper-2",
          "standard": "v1",
          "title": "2. Why 24 doesn't fit",
          "pip": "#2b6e68",
          "blurb": "Cadence diagrams and a motion toy comparing 24fps on 75Hz (3-3-3-4), 120Hz, ProMotion variable refresh, and 1-frame-per-refresh video.",
          "tags": [
            "project-study",
            "refresh-rate",
            "cadence"
          ],
          "file": "sections/project-studies/lessons/wallpaper-2-cadence.html",
          "anchors": [
            {
              "id": "w2-s1",
              "title": "The division test: refresh rate divided by frame rate",
              "anchor": "sec1"
            },
            {
              "id": "w2-s2",
              "title": "Cadence diagram: pick a screen and frame rate",
              "anchor": "sec2"
            },
            {
              "id": "w2-s3",
              "title": "Toy motion check: feel steady vs 3-3-3-4 vs wobble",
              "anchor": "sec3"
            },
            {
              "id": "w2-s4",
              "title": "Why the laptop ProMotion screen also jittered",
              "anchor": "sec4"
            },
            {
              "id": "w2-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-15",
            "updated": "2026-12-15",
            "verified": "2026-12-15"
          },
          "history": [
            {
              "date": "2026-12-15",
              "note": "Built interactive refresh-cadence diagrams for six screen/fps pairs plus a browser motion toy illustrating 1:1 vs 3-3-3-4 pull-down vs variable refresh wobble."
            }
          ],
          "rebuild": {
            "brief": "Interactive SVG refresh-cadence diagram for 24fps on 75Hz, 120Hz, ProMotion, 48Hz and 1:1 75fps/120fps, plus an illustrative motion toy.",
            "basis": [
              "sections/project-studies/readings/figures-wallpaper/how-it-went.pdf (pp. 1-3)",
              "Apple WWDC21: Optimize for variable refresh rate displays",
              "Apple Developer Forums thread 840214 (macOS 27 ProMotion cadence)"
            ]
          }
        },
        {
          "type": "lesson",
          "id": "wallpaper-3",
          "standard": "v1",
          "title": "3. Measuring the right thing",
          "pip": "#2b6e68",
          "blurb": "Why request-time logs lied, what Metal's presentedTime and 93ms headroom proved, why ScreenCaptureKit was noisy on 75Hz, and why QuickTime plus a phone ended the debate.",
          "tags": [
            "project-study",
            "measurement",
            "metal"
          ],
          "file": "sections/project-studies/lessons/wallpaper-3-measuring.html",
          "anchors": [
            {
              "id": "w3-s1",
              "title": "Four places to put a meter",
              "anchor": "sec1"
            },
            {
              "id": "w3-s2",
              "title": "93ms ahead: why the player was never late",
              "anchor": "sec2"
            },
            {
              "id": "w3-s3",
              "title": "When the desktop is covered, and when the recorder lies",
              "anchor": "sec3"
            },
            {
              "id": "w3-s4",
              "title": "Why QuickTime and Key's phone ended the debate",
              "anchor": "sec4"
            },
            {
              "id": "w3-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-15",
            "updated": "2026-12-15",
            "verified": "2026-12-15"
          },
          "history": [
            {
              "date": "2026-12-15",
              "note": "Built 4-meter pipeline explorer, 93ms GPU headroom diagram, covered-window and capture-noise notes, and the QuickTime-vs-phone control test."
            }
          ],
          "rebuild": {
            "brief": "Interactive 4-point measurement explorer comparing player request logs, Metal presentedTime (93ms headroom, 240/240 clean run), ScreenCaptureKit probe noise, and QuickTime vs phone control.",
            "basis": [
              "sections/project-studies/readings/figures-wallpaper/how-it-went.pdf (pp. 1-3, 5-6)",
              "Apple MTLDrawable.present(afterMinimumDuration:) and CAMetalDisplayLink forum threads"
            ]
          }
        },
        {
          "type": "lesson",
          "id": "wallpaper-4",
          "standard": "v1",
          "title": "4. Reading the clip",
          "pip": "#2b6e68",
          "blurb": "Interactive charts from the real motion CSVs plus four frame sheets showing the jumpier trimmed render, the twitchy settled tail, and the 2x loop join.",
          "tags": [
            "project-study",
            "video-analysis",
            "data"
          ],
          "file": "sections/project-studies/lessons/wallpaper-4-reading-the-clip.html",
          "anchors": [
            {
              "id": "w4-s1",
              "title": "Two clips that were not the same render",
              "anchor": "sec1"
            },
            {
              "id": "w4-s2",
              "title": "Explore the measured motion CSVs",
              "anchor": "sec2"
            },
            {
              "id": "w4-s3",
              "title": "The trimmed clip's two biggest jumps",
              "anchor": "sec3"
            },
            {
              "id": "w4-s4",
              "title": "The twitchy tail and the 3% fade rule",
              "anchor": "sec4"
            },
            {
              "id": "w4-s5",
              "title": "The loop join that the still hides",
              "anchor": "sec5"
            },
            {
              "id": "w4-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-15",
            "updated": "2026-12-15",
            "verified": "2026-12-15"
          },
          "history": [
            {
              "date": "2026-12-15",
              "note": "Built interactive frame scrubber charting original-motion.csv and trimmed-7.2s-motion.csv alongside the real frame sheets for jumps, twitchy tail, and loop join."
            }
          ],
          "rebuild": {
            "brief": "Interactive SVG chart plotting real frame step and distance-to-still values from both motion CSVs with quick jumps to frames 151, 189, 128 and 137, paired with the three flaw frame sheets.",
            "basis": [
              "sections/project-studies/readings/figures-wallpaper/data/original-motion.csv and trimmed-7.2s-motion.csv",
              "sections/project-studies/readings/figures-wallpaper/media/ (trimmed jumps, twitchy tail, loop join)",
              "sections/project-studies/readings/figures-wallpaper/how-it-went.pdf (pp. 1-4)"
            ]
          }
        },
        {
          "type": "lesson",
          "id": "wallpaper-5",
          "standard": "v1",
          "title": "5. Fixing the video, not the player",
          "pip": "#2b6e68",
          "blurb": "All seven Phase E video re-encodes compared \u2014 minterpolate, motion blur, RIFE v4.6, and per-screen 120fps + 75fps files \u2014 plus Apple's display-side limits.",
          "tags": [
            "project-study",
            "interpolation",
            "rife"
          ],
          "file": "sections/project-studies/lessons/wallpaper-5-fixing-the-video.html",
          "anchors": [
            {
              "id": "w5-s1",
              "title": "The seven Phase E versions, side by side",
              "anchor": "sec1"
            },
            {
              "id": "w5-s2",
              "title": "How make-smooth.sh builds per-screen files",
              "anchor": "sec2"
            },
            {
              "id": "w5-s3",
              "title": "Why Apple's display settings couldn't bail us out (Phase F)",
              "anchor": "sec3"
            },
            {
              "id": "w5-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-15",
            "updated": "2026-12-15",
            "verified": "2026-12-15"
          },
          "history": [
            {
              "date": "2026-12-15",
              "note": "Built interactive explorer for all seven Phase E video versions with screen-cadence fit, Key's verdicts, the make-smooth.sh pipeline, and Phase F macOS display limits."
            }
          ],
          "rebuild": {
            "brief": "Interactive Phase E comparison of all 7 video transforms (ffmpeg minterpolate, synthetic motion blur, RIFE v4.6 variants, per-screen 120/75) plus Phase F Apple display options.",
            "basis": [
              "sections/project-studies/readings/figures-wallpaper/how-it-went.pdf (pp. 3, 5-6)",
              "rife-ncnn-vulkan releases and AI frame interpolation references"
            ]
          }
        },
        {
          "type": "lesson",
          "id": "wallpaper-6",
          "standard": "v1",
          "title": "6. The next live wallpaper",
          "pip": "#2b6e68",
          "blurb": "A reusable checklist for building smooth live wallpapers, paired with a live-rendered layered scene toy that runs at each display's native refresh rate.",
          "tags": [
            "project-study",
            "checklist",
            "live-rendering"
          ],
          "file": "sections/project-studies/lessons/wallpaper-6-next-wallpaper.html",
          "anchors": [
            {
              "id": "w6-s1",
              "title": "Two paths: better video vs live-rendered layers",
              "anchor": "sec1"
            },
            {
              "id": "w6-s2",
              "title": "Toy preview: why live layers never judder",
              "anchor": "sec2"
            },
            {
              "id": "w6-s3",
              "title": "Checklist for the next live wallpaper",
              "anchor": "sec3"
            },
            {
              "id": "w6-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-15",
            "updated": "2026-12-15",
            "verified": "2026-12-15"
          },
          "history": [
            {
              "date": "2026-12-15",
              "note": "Built the Section 9 reusable checklist with localStorage persistence, Video vs Live-rendered comparison, and an interactive layered-scene toy."
            }
          ],
          "rebuild": {
            "brief": "Section 9 turned into an 8-item persistent checklist, Video vs Live-rendered layers comparison, and an interactive layered hill/cloud/grass toy preview.",
            "basis": [
              "sections/project-studies/readings/figures-wallpaper/how-it-went.pdf (pp. 1, 3, 5-6)",
              "https://github.com/MaterDev/study-hub_projects/tree/main/figures-wallpaper"
            ]
          }
        }
      ]
    },
    {
      "type": "group",
      "kind": "module",
      "id": "drop-n-sprig-study",
      "label": "MODULE",
      "standard": "v1",
      "title": "DropNSprig",
      "summary": "From a juddering 24fps video wallpaper to a shipped zero-asset WebGPU virtual pet in 30 hours: ocean shaders, emergent simulation, battle math, visual verification, and building the exit first.",
      "home": "sections/project-studies/lessons/dropnsprig-overview.html",
      "pip": "#3f7eb3",
      "throughline": "See how rendering live in procedural WebGPU solved display-cadence judder, how finite-state acts and affinities create an emergent pet world, and how deterministic visual verification and exit-first packaging make an experiment safe to ship.",
      "readings": [
        {
          "id": "dropnsprig-retrospective",
          "kind": "pdf",
          "role": "summary",
          "tab": "Retrospective",
          "title": "DropNSprig: a complete retrospective",
          "file": "sections/project-studies/readings/drop-n-sprig/retrospective.pdf",
          "credit": "Rebuilt from 73 logged messages, 28 commits, and the DropNSprig codebase (15\u201316 Dec 2026; markdown in readings/drop-n-sprig/RETROSPECTIVE.md). Code constants re-verified against web/ocean.js and DropNSprig.swift."
        }
      ],
      "source": {
        "title": "DropNSprig",
        "author": "Key Clark",
        "year": 2026,
        "url": "https://github.com/MaterDev/study-hub_projects/tree/main/drop-n-sprig"
      },
      "dates": {
        "created": "2026-12-16",
        "updated": "2026-12-16",
        "verified": "2026-12-16"
      },
      "history": [
        {
          "date": "2026-12-16",
          "note": "Opened the DropNSprig project study: overview plus seven interactive, picture-led lessons covering the 30-hour build, Gerstner waves & WebGPU loop, 15 forms & FSM simulation, battle probability math, visual verification & multi-cause debugging, exit-first macOS shipping, and the 10-rule playbook."
        }
      ],
      "rebuild": {
        "brief": "Project study module for DropNSprig beside A Digital Mandir and Figures Wallpaper: overview plus seven interactive lessons (dropnsprig-1 to dropnsprig-7), built from readings/drop-n-sprig/RETROSPECTIVE.md (typeset as retrospective.pdf), 35 real renders in readings/drop-n-sprig/media/, and verified constants from projects/drop-n-sprig/web/ocean.js and DropNSprig.swift.",
        "basis": [
          "sections/project-studies/readings/drop-n-sprig/RETROSPECTIVE.md and retrospective.pdf",
          "sections/project-studies/readings/drop-n-sprig/media/ (35 real WebGPU renders)",
          "https://github.com/MaterDev/study-hub_projects/tree/main/drop-n-sprig (web/ocean.js, DropNSprig.swift, web/web-ui.js)",
          "https://github.com/MaterDev/DropNSprig (forked from jclarkfolklore/DropNSprig)"
        ]
      },
      "children": [
        {
          "type": "lesson",
          "id": "dropnsprig-1",
          "standard": "v1",
          "title": "1. From video judder to live WebGPU",
          "pip": "#3f7eb3",
          "blurb": "The 30-hour build from Figures Wallpaper's video impasse to Checker Water and five public DropNSprig releases, plus how feel-first direction worked.",
          "tags": [
            "project-study",
            "process",
            "webgpu"
          ],
          "file": "sections/project-studies/lessons/dropnsprig-1-journey.html",
          "anchors": [
            {
              "id": "d1-s1",
              "title": "The pivot that started everything",
              "anchor": "sec1"
            },
            {
              "id": "d1-s2",
              "title": "Walk the 30-hour timeline",
              "anchor": "sec2"
            },
            {
              "id": "d1-s3",
              "title": "How the collaboration actually worked",
              "anchor": "sec3"
            },
            {
              "id": "d1-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-16",
            "updated": "2026-12-16",
            "verified": "2026-12-16"
          },
          "history": [
            {
              "date": "2026-12-16",
              "note": "Built 12-milestone interactive timeline from Figures Wallpaper prequel through DropNSprig v2.4 and collaboration breakdown."
            }
          ],
          "rebuild": {
            "brief": "Interactive 12-milestone timeline with phase filters and collaboration breakdown.",
            "basis": [
              "retrospective.pdf (pp. 1-2, 5-6)"
            ]
          }
        },
        {
          "type": "lesson",
          "id": "dropnsprig-2",
          "standard": "v1",
          "title": "2. How the WebGPU ocean & frame loop work",
          "pip": "#3f7eb3",
          "blurb": "Interactive Gerstner wave toy, the 7-stage GPU frame loop, Retina 0.62 render scale & integer refresh divisors, and procedural WebGPU vs Digital Mandir's GLBs.",
          "tags": [
            "project-study",
            "webgpu",
            "graphics",
            "performance"
          ],
          "file": "sections/project-studies/lessons/dropnsprig-2-engine.html",
          "anchors": [
            {
              "id": "d2-s1",
              "title": "Gerstner waves: why real ocean crests pinch sharply",
              "anchor": "sec1"
            },
            {
              "id": "d2-s2",
              "title": "The 7-stage frame loop in ocean.js",
              "anchor": "sec2"
            },
            {
              "id": "d2-s3",
              "title": "Three screens without lag: render scale & integer divisors",
              "anchor": "sec3"
            },
            {
              "id": "d2-s4",
              "title": "Digital Mandir vs DropNSprig: GLB assets vs procedural WebGPU",
              "anchor": "sec4"
            },
            {
              "id": "d2-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-16",
            "updated": "2026-12-16",
            "verified": "2026-12-16"
          },
          "history": [
            {
              "date": "2026-12-16",
              "note": "Built interactive Gerstner wave visualiser, 7-stage GPU loop explorer, refresh-divisor notes, and Digital Mandir vs DropNSprig comparison."
            }
          ],
          "rebuild": {
            "brief": "Gerstner wave interactive toy, 7-stage WebGPU pipeline explorer, Retina 0.62 render scale + integer divisor math, and GLB vs procedural WebGPU comparison.",
            "basis": [
              "retrospective.pdf (pp. 3-5)",
              "projects/drop-n-sprig/web/ocean.js (CFG, SC_FMT, MSAA, divisor)"
            ]
          }
        },
        {
          "type": "lesson",
          "id": "dropnsprig-3",
          "standard": "v1",
          "title": "3. Drop, Sprig, and emergent simulation",
          "pip": "#3f7eb3",
          "blurb": "Real gallery of all 15 forms and 8 activities, live formWeights(aff) probability simulator, 47 finite-state acts, 4-drop splitting, and Sprig's battery/rescue loop.",
          "tags": [
            "project-study",
            "simulation",
            "fsm"
          ],
          "file": "sections/project-studies/lessons/dropnsprig-3-simulation.html",
          "anchors": [
            {
              "id": "d3-s1",
              "title": "All 15 forms: sweet, strange, and mischievous",
              "anchor": "sec1"
            },
            {
              "id": "d3-s2",
              "title": "Toy: how time & mood shift Drop's form odds",
              "anchor": "sec2"
            },
            {
              "id": "d3-s3",
              "title": "Things they do: 47 finite-state acts",
              "anchor": "sec3"
            },
            {
              "id": "d3-s4",
              "title": "Splitting, Sprig's battery, and the rescue drone",
              "anchor": "sec4"
            },
            {
              "id": "d3-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-16",
            "updated": "2026-12-16",
            "verified": "2026-12-16"
          },
          "history": [
            {
              "date": "2026-12-16",
              "note": "Built 15-form real render explorer, live formWeights simulator with day/night renders, 8-activity gallery, and splitting/battery rules."
            }
          ],
          "rebuild": {
            "brief": "15-form real render gallery, live formWeights(aff) simulator from ocean.js, FSM acts overview, splitting and rescue drone rules.",
            "basis": [
              "retrospective.pdf (pp. 4-5)",
              "readings/drop-n-sprig/media/forms/, do/, time/",
              "projects/drop-n-sprig/web/ocean.js (formWeights, LIB, BOT)"
            ]
          }
        },
        {
          "type": "lesson",
          "id": "dropnsprig-4",
          "standard": "v1",
          "title": "4. Turn-based battles & game math",
          "pip": "#3f7eb3",
          "blurb": "Six-beat visual battle walkthrough, exact expected-damage calculator for all 10 moves, and a 100-bout simulator using ocean.js's real 30 HP rules.",
          "tags": [
            "project-study",
            "game-math",
            "probability"
          ],
          "file": "sections/project-studies/lessons/dropnsprig-4-battles.html",
          "anchors": [
            {
              "id": "d4-s1",
              "title": "The six beats of a battle",
              "anchor": "sec1"
            },
            {
              "id": "d4-s2",
              "title": "Inspect every move's real expected damage",
              "anchor": "sec2"
            },
            {
              "id": "d4-s3",
              "title": "Run a simulated bout with ocean.js's exact rules",
              "anchor": "sec3"
            },
            {
              "id": "d4-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-16",
            "updated": "2026-12-16",
            "verified": "2026-12-16"
          },
          "history": [
            {
              "date": "2026-12-16",
              "note": "Built 6-beat battle gallery, exact expected-damage inspector for all 10 moves, and live 1-turn / 100-bout battle simulator."
            }
          ],
          "rebuild": {
            "brief": "6-beat visual walkthrough from media/battle/, expected-damage calculator verifying mutually exclusive 12% crit / 18% super-effective rolls, and interactive bout simulator.",
            "basis": [
              "retrospective.pdf (pp. 4, 6)",
              "readings/drop-n-sprig/media/battle/",
              "projects/drop-n-sprig/web/ocean.js (battle, D_MOVES, B_MOVES)"
            ]
          }
        },
        {
          "type": "lesson",
          "id": "dropnsprig-5",
          "standard": "v1",
          "title": "5. Visual verification & multi-cause bug hunting",
          "pip": "#3f7eb3",
          "blurb": "Four signature 3D debugging case studies (3-cause pink heart columns, clipping shields, stuck routes, 3-round still staging) and the 4-rung visual verification ladder.",
          "tags": [
            "project-study",
            "debugging",
            "testing"
          ],
          "file": "sections/project-studies/lessons/dropnsprig-5-debugging.html",
          "anchors": [
            {
              "id": "d5-s1",
              "title": "Four signature bugs: problem, causes, fix, proof",
              "anchor": "sec1"
            },
            {
              "id": "d5-s2",
              "title": "The 4-rung visual verification ladder",
              "anchor": "sec2"
            },
            {
              "id": "d5-s3",
              "title": "Why a still wallpaper is composed, not captured",
              "anchor": "sec3"
            },
            {
              "id": "d5-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-16",
            "updated": "2026-12-16",
            "verified": "2026-12-16"
          },
          "history": [
            {
              "date": "2026-12-16",
              "note": "Built 4-case interactive bug explorer (hearts, shield/forms, sleepers/routes, still staging) and 4-rung verification ladder."
            }
          ],
          "rebuild": {
            "brief": "Interactive 4-case debugging explorer, captureFrame(dt) + contact sheet verification ladder, and still composition lesson.",
            "basis": [
              "retrospective.pdf (pp. 5-6)",
              "immersive-experience-craft/learnings/visual-verification.md"
            ]
          }
        },
        {
          "type": "lesson",
          "id": "dropnsprig-6",
          "standard": "v1",
          "title": "6. Shipping a real Mac app & building the exit first",
          "pip": "#3f7eb3",
          "blurb": "Why taking over a user's desktop demands building the exit first: picture-change watcher, SMAppService vs LaunchAgent, DMG vs curl|zsh, HEIC h24, and the web port.",
          "tags": [
            "project-study",
            "macos",
            "packaging"
          ],
          "file": "sections/project-studies/lessons/dropnsprig-6-shipping.html",
          "anchors": [
            {
              "id": "d6-s1",
              "title": "Rule 1: build the exit before strangers install it",
              "anchor": "sec1"
            },
            {
              "id": "d6-s2",
              "title": "How the never-trapped architecture works",
              "anchor": "sec2"
            },
            {
              "id": "d6-s3",
              "title": "DMG vs Terminal installer, and the Wallpaper list myth",
              "anchor": "sec3"
            },
            {
              "id": "d6-s4",
              "title": "Bringing it into Study Hub as a standalone web experience",
              "anchor": "sec4"
            },
            {
              "id": "d6-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-16",
            "updated": "2026-12-16",
            "verified": "2026-12-16"
          },
          "history": [
            {
              "date": "2026-12-16",
              "note": "Built interactive host-safety explorer (picture watcher, SMAppService, 3-domain migration, HEIC h24), DMG vs curl breakdown, and standalone web-port summary."
            }
          ],
          "rebuild": {
            "brief": "Interactive explorer of DropNSprig.swift's exit-first architecture, macOS distribution trade-offs, WallpaperExtensionKit correction, and standalone web port.",
            "basis": [
              "retrospective.pdf (pp. 3, 5-6)",
              "projects/drop-n-sprig/DropNSprig.swift, package.sh, install.sh, web/web-ui.js"
            ]
          }
        },
        {
          "type": "lesson",
          "id": "dropnsprig-7",
          "standard": "v1",
          "title": "7. The 10-rule playbook & glossary",
          "pip": "#3f7eb3",
          "blurb": "Persistent 10-rule reusable playbook checklist, honest ledger of what went well and open limits, and a searchable glossary of 15 technical terms.",
          "tags": [
            "project-study",
            "playbook",
            "glossary"
          ],
          "file": "sections/project-studies/lessons/dropnsprig-7-playbook.html",
          "anchors": [
            {
              "id": "d7-s1",
              "title": "The 10-rule reusable playbook",
              "anchor": "sec1"
            },
            {
              "id": "d7-s2",
              "title": "Honest ledger: what went well vs open limits",
              "anchor": "sec2"
            },
            {
              "id": "d7-s3",
              "title": "Searchable glossary of 15 terms",
              "anchor": "sec3"
            },
            {
              "id": "d7-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-16",
            "updated": "2026-12-16",
            "verified": "2026-12-16"
          },
          "history": [
            {
              "date": "2026-12-16",
              "note": "Built persistent 10-rule playbook checklist, honest trade-offs/limits ledger, and searchable 15-term glossary."
            }
          ],
          "rebuild": {
            "brief": "Persistent 10-rule checklist, honest ledger of successes/mistakes/limits, and searchable 15-term glossary from retrospective Parts 7-10.",
            "basis": [
              "retrospective.pdf (pp. 6-7)"
            ]
          }
        }
      ]
    }
  ]
});

/* Section manifest — schema: hub-section/1. Project studies: real work, reviewed in pictures. */
(window.HUB_SECTIONS = window.HUB_SECTIONS || []).push({
  "schema": "hub-section/1",
  "created": "2026-12-10",
  "updated": "2026-12-10",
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
      "summary": "A dim shrine to Shiva and Shakti, read for how it is assembled and what a phone is asked to draw.",
      "home": "sections/project-studies/lessons/overview.html",
      "pip": "#8c4a32",
      "throughline": "See the room as one picture with four parts, then see what the phone picture gave up, so the next 3D piece starts from that frame and is measured there.",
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
        "url": "https://github.com/MaterDev/digital-mandir"
      },
      "dates": {
        "created": "2026-12-10",
        "updated": "2026-12-10",
        "verified": "2026-12-10"
      },
      "history": [
        {
          "date": "2026-12-10",
          "note": "Opened the study, then added the cuts the phone makes and how to profile a canvas instead of a page layout."
        }
      ],
      "rebuild": {
        "brief": "Three picture-led lessons. Lesson 1 labels one wide capture and names page, scene, camera, and loop. Lesson 2 pairs that capture with an iPhone 14 frame and draws each phone cut, plus the two ladders (cut down from the desk, or build up from the phone). Lesson 3 shows why layout profiling goes quiet on a canvas, and how to read Chrome's Frames row and the r152 renderer counts. The reading is the README rendered as a two-page PDF.",
        "basis": [
          "https://github.com/MaterDev/digital-mandir scene.js, read December 2026",
          "Captures of this build: wide desktop window, and a browser window set to 390×844 with device pixel ratio 3 and a coarse pointer",
          "The project's README",
          "Web animation lessons already in the hub (frame budget, requestAnimationFrame) and web.dev rendering performance and Core Web Vitals",
          "Chrome DevTools Performance reference (Frames, GPU), MDN WebGL best practices, the WebGL 1 specification, Three.js r152 WebGLRenderer info, Safari Inspecting iOS"
        ]
      },
      "children": [
        {
          "type": "lesson",
          "id": "mandir-shape",
          "standard": "v1",
          "title": "1. How the shrine is put together",
          "file": "sections/project-studies/lessons/shape.html",
          "pip": "#8c4a32",
          "blurb": "One picture of the room, then the four parts of the program that make it, and what was never decided first.",
          "anchors": [
            {
              "id": "mandir-shape-1",
              "title": "The view",
              "anchor": "sec1"
            },
            {
              "id": "mandir-shape-2",
              "title": "The labels",
              "anchor": "sec2"
            },
            {
              "id": "mandir-shape-3",
              "title": "Four parts",
              "anchor": "sec3"
            },
            {
              "id": "mandir-shape-4",
              "title": "What was not decided first",
              "anchor": "sec4"
            },
            {
              "id": "mandir-shape-src",
              "title": "Takeaways and sources",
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
              "note": "Built the first lesson: a labeled view of the shrine and the four parts of the program."
            }
          ],
          "rebuild": {
            "brief": "Wide capture of the loaded room with the page chrome hidden. Four toggle labels (whole picture, still, alive, lingam). A four-part diagram. Sources from scene.js and the README PDF.",
            "basis": [
              "sections/project-studies/media/desk.jpg",
              "scene.js freeze and camera",
              "mandir-readme PDF page 1"
            ]
          }
        },
        {
          "type": "lesson",
          "id": "mandir-frame",
          "standard": "v1",
          "title": "2. What the phone is asked to draw",
          "file": "sections/project-studies/lessons/frame.html",
          "pip": "#8c4a32",
          "blurb": "The same shrine in an iPhone 14 frame: each cut the phone makes, drawn, and the difference between dressing the desk first and starting from the phone.",
          "anchors": [
            {
              "id": "mandir-frame-1",
              "title": "The pair",
              "anchor": "sec1"
            },
            {
              "id": "mandir-frame-2",
              "title": "A frame you already know",
              "anchor": "sec2"
            },
            {
              "id": "mandir-frame-3",
              "title": "What was turned down",
              "anchor": "sec3"
            },
            {
              "id": "mandir-frame-4",
              "title": "Down from the desk, or up from the phone",
              "anchor": "sec4"
            },
            {
              "id": "mandir-frame-src",
              "title": "Takeaways and sources",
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
              "note": "Drew each phone cut (pixels, edges, shadows, lights, smoke and glow, the journey) and the two ladders: cut down from the desk, or build up from the phone."
            }
          ],
          "rebuild": {
            "brief": "Pair the wide capture with a phone capture from a 390×844 coarse-pointer window. A still/moving toggle for the draw caps. Six illustrated cuts. Two ladders, and five lines under the upward one. Same model files; environment map not cut.",
            "basis": [
              "sections/project-studies/media/desk.jpg",
              "sections/project-studies/media/phone.jpg",
              "scene.js tier, pixel ratio, shadow map, lights, smoke, halo, journey buffer, murti cache, effect skips"
            ]
          }
        },
        {
          "type": "lesson",
          "id": "mandir-profile",
          "standard": "v1",
          "title": "3. How to see the cost",
          "file": "sections/project-studies/lessons/profile.html",
          "pip": "#8c4a32",
          "blurb": "Why paint flashing goes quiet on this canvas, and how to read a frame: main thread, GPU row, and the counts inside Three.js r152.",
          "anchors": [
            {
              "id": "mandir-profile-1",
              "title": "The tools you know",
              "anchor": "sec1"
            },
            {
              "id": "mandir-profile-2",
              "title": "Two workers in one frame",
              "anchor": "sec2"
            },
            {
              "id": "mandir-profile-3",
              "title": "A recording, not a guess",
              "anchor": "sec3"
            },
            {
              "id": "mandir-profile-4",
              "title": "Counts inside the picture",
              "anchor": "sec4"
            },
            {
              "id": "mandir-profile-src",
              "title": "Takeaways and sources",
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
              "note": "Added how to profile the canvas: Chrome's Frames row and GPU section, and the r152 renderer counts. A real iPhone is inspected from Safari, not from a resized desktop window."
            }
          ],
          "rebuild": {
            "brief": "A side-by-side of the layout pipeline and one canvas layer. A drawn Frames strip with a quiet-look and journey toggle, labeled as a drawing. Four count cards for calls, triangles, textures, and the shadow pass.",
            "basis": [
              "Chrome DevTools Performance features reference",
              "Three.js r152 WebGLRenderer info",
              "Safari Inspecting iOS",
              "scene.js, same meshes and the desktop-only shadow map"
            ]
          }
        }
      ]
    }
  ]
});

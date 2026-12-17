/* Section manifest — schema: hub-section/1. Projects: charters and scope for work being made. */
(window.HUB_SECTIONS = window.HUB_SECTIONS || []).push({
  "schema": "hub-section/1",
  "created": "2026-12-11",
  "updated": "2026-12-16",
  "id": "projects",
  "order": 4.5,
  "title": "Projects",
  "icon": "✶",
  "summary": "Charters and scope for work being made. The build lives in study-hub_projects, one folder per experiment.",
  "scope": {
    "purpose": "Hold the vision and the scope of a project Key is making, so the study stays the place he reads and the experiment folder in study-hub_projects stays the place the work is built.",
    "includes": [
      "A charter: vision, acceptance, creative direction",
      "A scope: what the visitor meets, what is left out, how large the effort is",
      "A drawn cover of that project's own subject, cheap enough for about ten cards"
    ],
    "excludes": [
      "The build, the mood board, and the morning lessons (those live in the experiment folder in study-hub_projects, and in the craft repo)",
      "A review of a finished project (→ Project studies)"
    ],
    "admission": [
      "Is it a project of ours that has a charter and a scope, and is not yet a retrospective?",
      "Can Key read what it is and what done means without reading the code?"
    ],
    "audience": "Key, deciding whether a project is the right one before it is built.",
    "depth": "Short and picture-led. Claims about other pages are cited. The work is a list of stages, not a calendar."
  },
  "related": ["project-studies", "web-realtime"],
  "notes": [
    "What Is Love follows A Digital Mandir. The room starts when Key says so."
  ],
  "children": [
    {
      "type": "group",
      "kind": "module",
      "id": "digital-mandir-project",
      "label": "MODULE",
      "standard": "v1",
      "title": "A Digital Mandir",
      "summary": "A small, dim 3D Shiva-Shakti shrine built in one evening with Three.js r0.152.2. Live at a-digital-mandir.netlify.app; the first room that seeded Study Hub's visual-experience work.",
      "category": "graphic-experience",
      "cover": "shrine-lamps",
      "buildStatus": "done",
      "home": "sections/projects/lessons/digital-mandir-overview.html",
      "pip": "#8c4a32",
      "throughline": "Anchor the Projects shelf with the first shipped 3D room, linking its live site, code folder, spatial rules, and seven-lesson project study.",
      "source": {
        "title": "A Digital Mandir",
        "author": "Key Clark",
        "year": 2026,
        "url": "https://github.com/MaterDev/study-hub_projects/tree/main/digital-mandir"
      },
      "dates": {
        "created": "2026-12-08",
        "updated": "2026-12-16",
        "verified": "2026-12-16"
      },
      "history": [
        {
          "date": "2026-12-16",
          "note": "Added A Digital Mandir to the front of the Projects shelf alongside its code folder in study-hub_projects and its Project Study."
        }
      ],
      "rebuild": {
        "brief": "Projects shelf entry (overview + room rules & credits) for A Digital Mandir with drawn cover shrine-lamps, ordered first chronologically.",
        "basis": [
          "https://github.com/MaterDev/study-hub_projects/tree/main/digital-mandir",
          "https://a-digital-mandir.netlify.app/",
          "sections/project-studies/readings/how-it-was-made.pdf"
        ]
      },
      "children": [
        {
          "type": "lesson",
          "id": "digital-mandir-rules",
          "standard": "v1",
          "title": "Room rules & credits",
          "file": "sections/projects/lessons/digital-mandir-rules.html",
          "pip": "#8c4a32",
          "blurb": "The spatial rules that shaped the shrine, what was left out on purpose, and full model and audio credits.",
          "anchors": [
            {
              "id": "dmr-1",
              "title": "The room's rules",
              "anchor": "sec1"
            },
            {
              "id": "dmr-2",
              "title": "Credits & stack",
              "anchor": "sec2"
            },
            {
              "id": "dmr-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-08",
            "updated": "2026-12-16",
            "verified": "2026-12-16"
          },
          "history": [
            {
              "date": "2026-12-16",
              "note": "Recorded the shrine's room rules and full credits on the Projects shelf."
            }
          ],
          "rebuild": {
            "brief": "Room rules, exclusions, and full model/audio/library credits for A Digital Mandir.",
            "basis": [
              "projects/digital-mandir/README.md",
              "hub/docs/handoff/mandir-history.md"
            ]
          }
        }
      ]
    },
    {
      "type": "group",
      "kind": "module",
      "id": "what-is-love",
      "label": "MODULE",
      "standard": "v1",
      "title": "What Is Love",
      "summary": "One premium digital card: a letter you step through in a winter room of small lit units, signed for Valentine's Day, then answered. The room is not started.",
      "category": "graphic-experience",
      "cover": "winter-question",
      "buildStatus": "not-started",
      "repoPaths": [
        {"label": "Mood storyboard", "path": "mood/STORYBOARD.md"},
        {"label": "Visual research", "path": "mood/VISUAL-RESEARCH.md"}
      ],
      "home": "sections/projects/lessons/what-is-love-overview.html",
      "pip": "#8A3A4A",
      "throughline": "Keep the question, the tone, and the bar in view, and keep the build out of the hub until the room is allowed to start.",
      "source": {
        "title": "What Is Love",
        "author": "Key Clark",
        "year": 2026,
        "url": "https://github.com/MaterDev/study-hub_projects"
      },
      "dates": {"created": "2026-12-11", "updated": "2026-12-15", "verified": "2026-12-15"},
      "history": [
        {"date": "2026-12-15", "note": "The code is the what-is-love folder in study-hub_projects. The room is still not started."},
        {"date": "2026-12-11", "note": "The aesthetic is written: a story you are in, in a cute winter room of small lit units. The visual research and the storyboard carry it. The room is still not started."},
        {"date": "2026-12-11", "note": "Opened the project as a charter and a scope: a cross-cultural question in a winter room, with two films after the room is accepted."},
        {"date": "2026-12-11", "note": "The cover is now a drawn graphic, winter-question, not the PNG. The card, the letter, and the locked ending are in the charter and the storyboard. The room is still not started."}, {"date": "2026-12-11", "note": "The scope now names the music and the quiet credit. The room is still not started."}, {"date": "2026-12-11", "note": "The day plan is gone. The scope is eight stages, with a check and a lesson for each. The room is still not started."}, {"date": "2026-12-11", "note": "The overview shows the cover, the kind, the status, and the summary, and opens the charter, the scope, and the mood pages. The room is still not started."}
      ],
      "rebuild": {
        "brief": "A module whose overview points at the charter and the scope, says the room is not started, and links the mandir study it follows.",
        "basis": [
          "A Digital Mandir, this hub",
          "Noomo ValenTime, https://valentime.noomoagency.com/",
          "Key's brief, 11 December 2026: language, practice, tone, then two films after the room is accepted"
        ]
      },
      "children": [
        {
          "type": "lesson",
          "id": "what-is-love-charter",
          "standard": "v1",
          "title": "The charter",
          "file": "sections/projects/lessons/what-is-love-charter.html",
          "pip": "#8A3A4A",
          "blurb": "The question, the winter room, the music, and what we will call finished.",
          "anchors": [
            {"id": "what-is-love-charter-vision", "title": "Vision", "anchor": "sec1"},
            {"id": "what-is-love-charter-room", "title": "The room around the words", "anchor": "sec2"},
            {"id": "what-is-love-charter-bar", "title": "Accepted", "anchor": "sec3"},
            {"id": "what-is-love-charter-src", "title": "Takeaways & sources", "anchor": "sec-src"}
          ],
          "dates": {"created": "2026-12-11", "updated": "2026-12-15", "verified": "2026-12-11"},
          "history": [{"date": "2026-12-15", "note": "The license record stays in the what-is-love folder of study-hub_projects. The room is still not started."}, {"date": "2026-12-11", "note": "The charter names the aesthetic in short: a story you step through, in a room of small lit units. The room is still not started."}, {"date": "2026-12-11", "note": "The charter now says the piece is one card, a letter with many addressees, and the locked ending. The room is still not started."}, {"date": "2026-12-11", "note": "Named Winter Poem and the quiet credit line. The room is still not started."}],
          "rebuild": {
            "brief": "Vision, the three-note grade, the acceptance list, the music, the quiet credit, and the refusal of a heart customizer.",
            "basis": ["Key's brief, 11 December 2026", "Noomo ValenTime, May 2025", "A candlelit dinner palette used as a starting grade"]
          }
        },
        {
          "type": "lesson",
          "id": "what-is-love-scope",
          "standard": "v1",
          "title": "The scope",
          "file": "sections/projects/lessons/what-is-love-scope.html",
          "pip": "#4A1A24",
          "blurb": "One minute, the music, the stages of the work, and two films that wait until the room is accepted.",
          "anchors": [
            {"id": "what-is-love-scope-sit", "title": "One sitting", "anchor": "sec1"},
            {"id": "what-is-love-scope-minute", "title": "The minute", "anchor": "sec2"},
            {"id": "what-is-love-scope-week", "title": "The stages, then the films", "anchor": "sec3"},
            {"id": "what-is-love-scope-out", "title": "Left out", "anchor": "sec4"},
            {"id": "what-is-love-scope-sound", "title": "Sound and credits", "anchor": "sec5"},
            {"id": "what-is-love-scope-src", "title": "Takeaways & sources", "anchor": "sec-src"}
          ],
          "dates": {"created": "2026-12-11", "updated": "2026-12-15", "verified": "2026-12-11"},
          "history": [{"date": "2026-12-15", "note": "The build plan and the mood board are named as the what-is-love folder in study-hub_projects. The room is still not started."}, {"date": "2026-12-11", "note": "The scope names the one path: you take the next step, and the room answers. The room is still not started."}, {"date": "2026-12-11", "note": "The scope now carries the letter, the locked ending on The rest, and the week as lessons to open. The room is still not started."}, {"date": "2026-12-11", "note": "Named Winter Poem, the alternate, and what the full credits list. The room is still not started."}, {"date": "2026-12-11", "note": "The week and the hour counts are gone. Eight stages replace them. The room is still not started."}],
          "rebuild": {
            "brief": "The visitor's minute, the music and the credits line, the stages of the work, the later films, and the left-out list.",
            "basis": ["Key's brief, 11 December 2026", "A Digital Mandir, as the earlier room, not as a duration"]
          }
        }
      ]
    },
    {
      "type": "group",
      "kind": "module",
      "id": "figures-wallpaper-project",
      "label": "MODULE",
      "standard": "v1",
      "title": "Figures Wallpaper",
      "summary": "A macOS live video wallpaper player (AVPlayerLayer, per-refresh RIFE exports, automatic still fade) built right before DropNSprig. Paused after proving why 24fps video fights 75Hz and ProMotion screens.",
      "category": "desktop-tool",
      "cover": "hill-still",
      "buildStatus": "paused",
      "home": "sections/projects/lessons/figures-wallpaper-overview.html",
      "pip": "#2b6e68",
      "throughline": "Record the video-wallpaper attempt honestly alongside the projects it preceded, linking straight to its code folder and full project study.",
      "source": {
        "title": "Figures Wallpaper",
        "author": "Key Clark",
        "year": 2026,
        "url": "https://github.com/MaterDev/study-hub_projects/tree/main/figures-wallpaper"
      },
      "dates": {
        "created": "2026-12-15",
        "updated": "2026-12-16",
        "verified": "2026-12-16"
      },
      "history": [
        {
          "date": "2026-12-16",
          "note": "Added Figures Wallpaper to the Projects shelf ahead of DropNSprig, keeping the paused prequel alongside its Project Study and code folder."
        }
      ],
      "rebuild": {
        "brief": "Projects shelf entry (overview + scope/status) for Figures Wallpaper with drawn cover hill-still, ordered chronologically before DropNSprig.",
        "basis": [
          "https://github.com/MaterDev/study-hub_projects/tree/main/figures-wallpaper",
          "sections/project-studies/readings/figures-wallpaper/ANALYSIS.md"
        ]
      },
      "children": [
        {
          "type": "lesson",
          "id": "figures-wallpaper-scope",
          "standard": "v1",
          "title": "Scope & status",
          "file": "sections/projects/lessons/figures-wallpaper-scope.html",
          "pip": "#2b6e68",
          "blurb": "The six requirements from 15 December 2026, what the player met, and why work paused before pivoting to DropNSprig.",
          "anchors": [
            {
              "id": "fws-1",
              "title": "Original requirements",
              "anchor": "sec1"
            },
            {
              "id": "fws-2",
              "title": "What works vs what stayed open",
              "anchor": "sec2"
            },
            {
              "id": "fws-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-15",
            "updated": "2026-12-16",
            "verified": "2026-12-16"
          },
          "history": [
            {
              "date": "2026-12-16",
              "note": "Recorded Figures Wallpaper requirements and paused status on the Projects shelf."
            }
          ],
          "rebuild": {
            "brief": "Short scope and status note summarizing Figures Wallpaper's six requirements and why it paused.",
            "basis": [
              "sections/project-studies/readings/figures-wallpaper/ANALYSIS.md",
              "projects/figures-wallpaper/README.md"
            ]
          }
        }
      ]
    },
    {
      "type": "group",
      "kind": "module",
      "id": "drop-n-sprig",
      "label": "MODULE",
      "standard": "v1",
      "title": "DropNSprig",
      "summary": "A tiny jelly droplet and its robot-elf friend on a snowy plaza at sea, forked to MaterDev and adapted in study-hub_projects to run standalone on the web via WebGPU.",
      "category": "graphic-experience",
      "cover": "plaza-at-sea",
      "buildStatus": "active",
      "home": "sections/projects/lessons/drop-n-sprig-overview.html",
      "pip": "#3f7eb3",
      "throughline": "Keep DropNSprig alongside the other Study Hub apps as an easy-to-run standalone WebGPU web experience while leaving the original macOS wallpaper host intact.",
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
          "note": "Brought DropNSprig into the fold: forked jclarkfolklore/DropNSprig to MaterDev/DropNSprig, added drop-n-sprig as a sibling folder in study-hub_projects, and adapted its WebGPU scene for standalone browser play."
        }
      ],
      "rebuild": {
        "brief": "Project overview and web-port note for DropNSprig, matching the Projects shelf pattern with drawn cover plaza-at-sea and pointing to projects/drop-n-sprig in study-hub_projects.",
        "basis": [
          "https://github.com/MaterDev/DropNSprig (forked from jclarkfolklore/DropNSprig)",
          "https://github.com/MaterDev/study-hub_projects/tree/main/drop-n-sprig (web/ocean.js, web/web-ui.js, serve.mjs)"
        ]
      },
      "children": [
        {
          "type": "lesson",
          "id": "drop-n-sprig-web",
          "standard": "v1",
          "title": "Web port & running it",
          "file": "sections/projects/lessons/drop-n-sprig-web.html",
          "pip": "#3f7eb3",
          "blurb": "What moved from DropNSprig.swift into web/web-ui.js, how browser persistence works, and how to run node serve.mjs locally.",
          "anchors": [
            {
              "id": "dns-web-1",
              "title": "What moved from Swift to the browser",
              "anchor": "sec1"
            },
            {
              "id": "dns-web-2",
              "title": "Running it locally (or deploying it)",
              "anchor": "sec2"
            },
            {
              "id": "dns-web-3",
              "title": "Credits & browser behaviour",
              "anchor": "sec3"
            },
            {
              "id": "dns-web-src",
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
              "note": "Documented the browser conversion (web-ui.js, localStorage persistence, WebGPU fallback, serve.mjs)."
            }
          ],
          "rebuild": {
            "brief": "Explain how DropNSprig's WKWebView scene was adapted to run standalone in any WebGPU browser and how to launch it locally.",
            "basis": [
              "projects/drop-n-sprig/DropNSprig.swift",
              "projects/drop-n-sprig/web/ocean.js and web/web-ui.js",
              "projects/drop-n-sprig/serve.mjs"
            ]
          }
        }
      ]
    }
  ]
});

/* Section manifest — schema: hub-section/1 (see docs/HUB-STRUCTURE.md).
   Declares what this section may contain so new content can be reasoned against it.
   Loaded with <script src>, so it works from file:// (no fetch). */
(window.HUB_SECTIONS = window.HUB_SECTIONS || []).push({
  "schema": "hub-section/1",
  "created": "2026-10-26",
  "updated": "2026-12-01",
  "id": "soft-skills",
  "order": 4,
  "title": "Soft Skills & Collaboration",
  "icon": "🤝",
  "summary": "The human skills behind good technical work: earning trust, listening, framing problems, setting expectations and working well with clients and colleagues.",
  "scope": {
    "purpose": "Skills for working with people, applied to a developer's day-to-day: clients, stakeholders, teammates.",
    "includes": [
      "Building trust and long-term client relationships",
      "Listening, questioning and framing problems",
      "Communication, expectation-setting and feedback",
      "Collaboration, influence and handling conflict",
      "Book and framework studies on professional relationships",
      "Technical leadership and team culture",
      "Negotiation and clear business writing",
      "Project shaping and planning",
      "How to learn and keep skills current"
    ],
    "excludes": [
      "Platform-specific technical knowledge (→ Platforms)",
      "How AI changes skills and learning (→ Artificial Intelligence)",
      "Management theory with no day-to-day application for a developer"
    ],
    "admission": [
      "Is it about how people work, communicate or build trust with each other?",
      "Would a developer use it in a client call, a review or a planning conversation?"
    ],
    "audience": "Developers and other technical people who work with clients and teams.",
    "depth": "Practical and source-backed: summarised or paraphrased frameworks with the author's claims separated from my own synthesis, plus interactive practice."
  },
  "related": [
    "platforms",
    "building-with-ai"
  ],
  "children": [
    {
      "type": "group",
      "id": "ss-trust",
      "title": "Trust & client relationships",
      "summary": "Earning trust and building long-term relationships with clients.",
      "standard": "v1",
      "children": [
        {
          "type": "lesson",
          "id": "trusted-advisor",
          "title": "The Trusted Advisor: Earning Client Trust",
          "file": "sections/soft-skills/lessons/the-trusted-advisor.html",
          "pip": "#437a58",
          "blurb": "Maister, Green and Galford's model for building client trust: the trust equation, five stages, and what it means on a web project.",
          "anchors": [
            {
              "id": "ta-premise",
              "title": "The premise: from service provider to first call",
              "anchor": "sec1"
            },
            {
              "id": "ta-equation",
              "title": "The trust equation",
              "anchor": "sec2"
            },
            {
              "id": "ta-trust",
              "title": "Five things that are true about trust",
              "anchor": "sec3"
            },
            {
              "id": "ta-stages",
              "title": "The five stages",
              "anchor": "sec4"
            },
            {
              "id": "ta-practice",
              "title": "Practice: what would you say?",
              "anchor": "sec5"
            },
            {
              "id": "ta-columbo",
              "title": "The Columbo approach",
              "anchor": "sec6"
            },
            {
              "id": "ta-quick",
              "title": "The quick-impact list",
              "anchor": "sec7"
            },
            {
              "id": "ta-project",
              "title": "On a client project",
              "anchor": "sec8"
            },
            {
              "id": "ta-critical",
              "title": "How to read this book critically",
              "anchor": "sec9"
            },
            {
              "id": "ta-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-10-26",
            "updated": "2026-10-26",
            "verified": "2026-10-26"
          },
          "history": [
            {
              "date": "2026-10-26",
              "note": "Created from the Soundview summary, the Trusted Advisor Associates trust-equation page and other summaries"
            }
          ],
          "rebuild": {
            "brief": "A lesson on The Trusted Advisor (Maister, Green, Galford): premise and relationship levels, the Trust Equation, what trust is, the five stages (engage, listen, frame, envision, commit), the Columbo approach, the quick-impact list, a mapping onto a web project, and a critical reading. Paraphrased; practice scenarios and the project mapping are original.",
            "basis": [
              "Soundview Executive Book Summaries: The Trusted Advisor (March 2001), supplied by Key",
              "Trusted Advisor Associates: The Trust Equation page",
              "Commonwealth: Becoming the Trusted Advisor (relationship levels)",
              "The book itself, to verify details before quoting"
            ]
          },
          "standard": "v1",
          "readings": [
            {
              "id": "trusted-advisor-summary",
              "kind": "pdf",
              "tab": "The summary",
              "title": "Soundview summary: The Trusted Advisor (March 2001)",
              "file": "sections/soft-skills/readings/trusted-advisor-summary.pdf",
              "url": "https://static1.squarespace.com/static/5245a9c6e4b038b5cbe9a684/t/597e36a2ebbd1ad69448444d/1501443746421/The+Trusted+Advisor+Summary.pdf",
              "credit": "Soundview Executive Book Summaries, vol. 23, no. 3, part 2 (March 2001), of Maister, Green and Galford, The Trusted Advisor. Copy obtained from the address linked here; copyright remains with the publisher."
            }
          ]
        }
      ],
      "kind": "module",
      "label": "MODULE",
      "home": "shared/outline.html?id=ss-trust",
      "dates": {
        "created": "2026-10-26",
        "updated": "2026-10-26",
        "verified": "2026-10-26"
      },
      "history": [
        {
          "date": "2026-11-05",
          "note": "Grouped as a module so every top-level item in the sidebar is one"
        }
      ],
      "rebuild": {
        "brief": "Module grouping of existing lessons; rebuild the lessons from their own briefs.",
        "basis": [
          "The lessons in this module"
        ]
      }
    },
    {
      "type": "group",
      "kind": "module",
      "label": "MODULE",
      "id": "ss-shapeup",
      "title": "Module: Shape Up",
      "summary": "Basecamp's method for shaping, betting on and building projects in fixed cycles, and how to use its ideas on client work.",
      "home": "shared/outline.html?id=ss-shapeup",
      "pip": "#c0573a",
      "standard": "v1",
      "dates": {
        "created": "2026-12-01",
        "updated": "2026-12-01",
        "verified": "2026-12-01"
      },
      "history": [
        {
          "date": "2026-12-01",
          "note": "Planned: a four-lesson module on Shape Up (shaping, betting, building, and applying it at an agency)"
        },
        {
          "date": "2026-12-01",
          "note": "Attached the free Shape Up PDF from Basecamp as the module's reading"
        }
      ],
      "rebuild": {
        "brief": "Module of four lessons built from Ryan Singer's free online book Shape Up, in order 1 to 4.",
        "basis": [
          "Ryan Singer, Shape Up: Stop Running in Circles and Ship Work that Matters (Basecamp, 2019), free online at https://basecamp.com/shapeup"
        ]
      },
      "source": "Ryan Singer, Shape Up: Stop Running in Circles and Ship Work that Matters (Basecamp, 2019), free online at https://basecamp.com/shapeup",
      "children": [
        {
          "type": "lesson",
          "id": "su-1",
          "title": "1. Shaping: deciding what the work is before anyone builds it",
          "pip": "#c0573a",
          "blurb": "How Shape Up turns a raw idea into a bounded, rough, solved pitch before it is handed to a team.",
          "tags": [
            "shape-up",
            "project-management"
          ],
          "plan": {
            "goals": [
              "Explain what shaped work is: rough, solved and bounded",
              "Set an appetite instead of an estimate",
              "Write a pitch with problem, appetite, solution, rabbit holes and no-gos"
            ],
            "concepts": [
              "Appetite versus estimate: fixed time, variable scope",
              "The right level of abstraction: neither wireframes nor words",
              "Breadboarding and fat-marker sketches",
              "Rabbit holes and no-gos",
              "The pitch and its five ingredients"
            ],
            "takeaways": [
              "Decide how much time a problem deserves before deciding what to build",
              "Shaped work leaves room for the team to design the details",
              "Name the risks up front so they don't surface mid-build"
            ],
            "connections": [
              "Pairs with Trusted Advisor's framing stage",
              "Sets up 2 (betting) and 3 (building)"
            ],
            "build": "A shaping workbench: drag an idea between too vague, shaped and too concrete, then set an appetite and watch what has to be cut",
            "notes": [
              "Covers Part One of the book (Principles of Shaping through Write the Pitch)."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=su-1",
          "anchors": [],
          "dates": {
            "planned": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Planned (stub)"
            }
          ],
          "rebuild": {
            "brief": "Build this lesson from its plan, teaching Part One (shaping) of Shape Up from the free online book. Short and teaching-first: define each term on first use, give a plain example, show how it works. The book is attached to the module as a reading: cite it with [[p. N]] markers and load shared/hub-cite.js.",
            "basis": [
              "Ryan Singer, Shape Up (Basecamp, 2019): the attached PDF, sections/soft-skills/readings/shape-up.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "su-2",
          "title": "2. Betting: cycles, cool-down and the betting table",
          "pip": "#c0573a",
          "blurb": "Why Shape Up replaces the backlog with bets on six-week cycles, and what the cool-down is for.",
          "tags": [
            "shape-up",
            "project-management"
          ],
          "plan": {
            "goals": [
              "Explain why Shape Up drops the backlog",
              "Describe the six-week cycle and two-week cool-down",
              "Use the circuit breaker to cap risk"
            ],
            "concepts": [
              "Bets, not backlogs",
              "Six-week cycles and cool-down",
              "The betting table",
              "The circuit breaker: projects don't get extensions by default",
              "Bugs and new projects versus existing products"
            ],
            "takeaways": [
              "A bet has a fixed cost and a capped downside",
              "Cool-down gives slack for fixes and exploration",
              "Saying no by default keeps the plan honest"
            ],
            "connections": [
              "Builds on 1",
              "Contrasts with ticket-by-ticket boards such as monday"
            ],
            "build": "A cycle timeline: place pitches into a cycle, overrun one, and see the circuit breaker cut it",
            "notes": [
              "Covers Part Two of the book (Bets, Not Backlogs through Place Your Bets)."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=su-2",
          "anchors": [],
          "dates": {
            "planned": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Planned (stub)"
            }
          ],
          "rebuild": {
            "brief": "Build this lesson from its plan, teaching Part Two (betting) of Shape Up from the free online book. Short and teaching-first: define each term on first use, give a plain example, show how it works. The book is attached to the module as a reading: cite it with [[p. N]] markers and load shared/hub-cite.js.",
            "basis": [
              "Ryan Singer, Shape Up (Basecamp, 2019): the attached PDF, sections/soft-skills/readings/shape-up.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "su-3",
          "title": "3. Building: scopes, hill charts and knowing when to stop",
          "pip": "#c0573a",
          "blurb": "How a team takes a shaped project, finds its real scopes, shows progress on a hill chart and decides what to cut.",
          "tags": [
            "shape-up",
            "project-management"
          ],
          "plan": {
            "goals": [
              "Map work into scopes instead of task lists",
              "Read and draw a hill chart",
              "Decide when to stop using scope hammering"
            ],
            "concepts": [
              "Handing over the whole project, not tasks",
              "Get one piece done end to end first",
              "Discovered tasks and mapping scopes",
              "Hill charts: figuring it out versus making it happen",
              "Scope hammering, must-haves and nice-to-haves (~)"
            ],
            "takeaways": [
              "Uphill is uncertainty, downhill is execution",
              "Integrate one slice early to surface unknowns",
              "Compare against the baseline, not the ideal"
            ],
            "connections": [
              "Builds on 1 and 2",
              "Links to Sub-Agent Patterns (splitting work into independent pieces)"
            ],
            "build": "An interactive hill chart: drag scopes over the hill and see which ones are stuck uphill",
            "notes": [
              "Covers Part Three of the book (Hand Over Responsibility through Move On)."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=su-3",
          "anchors": [],
          "dates": {
            "planned": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Planned (stub)"
            }
          ],
          "rebuild": {
            "brief": "Build this lesson from its plan, teaching Part Three (building) of Shape Up from the free online book. Short and teaching-first: define each term on first use, give a plain example, show how it works. The book is attached to the module as a reading: cite it with [[p. N]] markers and load shared/hub-cite.js.",
            "basis": [
              "Ryan Singer, Shape Up (Basecamp, 2019): the attached PDF, sections/soft-skills/readings/shape-up.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "su-4",
          "title": "4. Shape Up at an agency: design changes in flight",
          "pip": "#c0573a",
          "blurb": "Applying Shape Up to client work where design and development overlap and the client approves late.",
          "tags": [
            "shape-up",
            "project-management"
          ],
          "plan": {
            "goals": [
              "Spot where client agency work differs from Basecamp's product setting",
              "Apply appetite, shaping and batching to design changes after Ready for Dev",
              "Choose a simple workflow a designer and developer can share"
            ],
            "concepts": [
              "What doesn't transfer: client approvals, fixed contracts, shared people",
              "Batching changes into shaped updates instead of a continuous stream",
              "Ready for Dev as a shaping boundary",
              "Hill charts for design-to-dev handoff"
            ],
            "takeaways": [
              "Design changes are new shaped work, not edits to work in flight",
              "A shared boundary between design and dev lowers rework",
              "Take the principles, not the whole ritual"
            ],
            "connections": [
              "Builds on 1 to 3",
              "Pairs with Trusted Advisor (setting expectations with clients)"
            ],
            "build": "A scenario walk-through: a component changes after Ready for Dev; choose how to route it and see the effect on the plan",
            "notes": [
              "Key's own synthesis applied to agency work; keep client names and details out of the lesson. Inspired by a design-to-dev handoff discussion in November 2026."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=su-4",
          "anchors": [],
          "dates": {
            "planned": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Planned (stub)"
            }
          ],
          "rebuild": {
            "brief": "Build this lesson from its plan, teaching how its ideas apply to agency client work of Shape Up from the free online book. Short and teaching-first: define each term on first use, give a plain example, show how it works. The book is attached to the module as a reading: cite it with [[p. N]] markers and load shared/hub-cite.js.",
            "basis": [
              "Ryan Singer, Shape Up (Basecamp, 2019): the attached PDF, sections/soft-skills/readings/shape-up.pdf"
            ]
          },
          "standard": "v1"
        }
      ],
      "readings": [
        {
          "id": "shape-up-book",
          "kind": "pdf",
          "tab": "The book",
          "title": "Ryan Singer: Shape Up (Basecamp, 2019)",
          "file": "sections/soft-skills/readings/shape-up.pdf",
          "url": "https://basecamp.com/shapeup",
          "credit": "Ryan Singer, Shape Up: Stop Running in Circles and Ship Work that Matters (Basecamp, 2019). The free PDF Basecamp publishes at basecamp.com/shapeup/shape-up.pdf, unaltered (176 pages). Page numbers are the pages of this file. Copyright remains with Basecamp."
        }
      ]
    },
    {
      "type": "group",
      "kind": "module",
      "label": "MODULE",
      "id": "sep",
      "title": "Module: The Staff Engineer's Path",
      "summary": "Tanya Reilly's guide to technical leadership beyond the senior level: seeing the big picture, executing big projects and raising the people around you.",
      "home": "shared/outline.html?id=sep",
      "pip": "#4f7a2f",
      "standard": "v1",
      "dates": {
        "created": "2026-12-01",
        "updated": "2026-12-01",
        "verified": "2026-12-01"
      },
      "history": [
        {
          "date": "2026-12-01",
          "note": "Planned: a 5-lesson module; waiting on a copy of the book"
        },
        {
          "date": "2026-12-01",
          "note": "Built all 5 lessons with a compiled study text as the module's reading"
        },
        {
          "date": "2026-12-01",
          "note": "Rebuilt the study text from many independent reports on the book (reviews, talks, blogs, study guides, papers), with a claim-by-source table, and updated every lesson to match"
        }
      ],
      "rebuild": {
        "brief": "Module of 5 lessons built from a study text compiled from many independent public reports on the book (not the book itself). Lessons cite the study text with [[p. N]] markers.",
        "basis": [
          "Google Books listing (table of contents): https://books.google.com/books/about/The_Staff_Engineer_s_Path.html?id=e4iKEAAAQBAJ",
          "Reilly, The Staff Engineer's Path page on noidea.dog: https://noidea.dog/staff",
          "Dan Lebrero, book notes: https://danlebrero.com/2024/01/24/the-staff-engineers-path-summary/",
          "Christopher Junius, book notes: https://cjunius.github.io/book-notes/2023/09/18/the-staff-engineers-path.html",
          "Software Philosopher, reading notes: https://softwarephilosopher.com/2024/10/27/the-staff-engineers-path-my-reading-notes/",
          "Diana Darie, reading notes (chapters 1-2): https://dianadarie.gitbook.io/engineering-books-notes/career-growth/page-1.md",
          "Study notes with glossary: https://study-notes-dge.pages.dev/leadership/the-staff-engineer's-path/readme",
          "SoBrief, book summary: https://sobrief.com/books/the-staff-engineers-path",
          "The Summarist, Three Maps summary: https://www.thesummarist.net/summary/the-staff-engineers-path/three-maps/",
          "Stuart Urback, review: https://warm-baklava-a51d31.netlify.app/posts/a-deeply-incomplete-review-of-the-staff-engineers-path",
          "Will Larson, Drawing your three maps: https://lethain.com/exercise-draw-three-maps/",
          "StaffEng.com, Staff archetypes: https://staffeng.com/guides/staff-archetypes/",
          "LeadDev Bookmarked conversation with the author (summary): https://youtubesummary.com/summary/QfzVCLP7JBo",
          "O'Reilly book listing (chapter titles): https://www.oreilly.com/library/view/the-staff-engineers/9781098118723/",
          "Compiled study text for this module (second edition, 17 pages, written from 22 public sources, not the book): sections/soft-skills/readings/sep-study-text.pdf",
          "Saraf, InfoQ talk (strategy kernel after Rumelt): https://www.infoq.com/presentations/staff-strategic-thinking",
          "Reilly, Being Glue: https://noidea.dog/glue",
          "Goodreads highlights page: https://www.goodreads.com/notes/62675348-the-staff-engineer-s-path/4069156-frederic",
          "Garcia Gil, QCon talk (recommends Being Glue): https://www.infoq.com/presentations/5-behaviours-staff-plus",
          "Pragmatic Engineer, book excerpt: You're a Role Model Now (Sorry): https://newsletter.pragmaticengineer.com/p/the-staff-engineers-path"
        ]
      },
      "source": "Tanya Reilly, The Staff Engineer's Path (O'Reilly, 2022)",
      "children": [
        {
          "type": "lesson",
          "id": "sep-1",
          "title": "1. What a staff engineer is, and the three maps",
          "pip": "#4f7a2f",
          "blurb": "The role's three pillars and the maps for finding your way in an organisation.",
          "tags": [
            "technical-leadership"
          ],
          "file": "sections/soft-skills/lessons/sep-1.html",
          "anchors": [
            {
              "id": "sep1-role",
              "title": "The role and its three pillars",
              "anchor": "sec1"
            },
            {
              "id": "sep1-scope",
              "title": "Scope and the four disciplines",
              "anchor": "sec2"
            },
            {
              "id": "sep1-maps",
              "title": "The three maps",
              "anchor": "sec3"
            },
            {
              "id": "sep1-habit",
              "title": "Using the maps, and building the habit",
              "anchor": "sec4"
            },
            {
              "id": "sep1-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Built the lesson: the three pillars of the staff role, scope and the four disciplines, and the locator, topographical and treasure maps, with a layered agency map, a scope slider and a discipline mix. Rebuilt on a study text compiled from many independent public sources that report on the book, with each claim counted across sources; not built from the book itself."
            }
          ],
          "rebuild": {
            "brief": "Rebuild from public sources: short and teaching-first, 2 to 3 interactive widgets, citations to the compiled study text (not the book), counting where independent sources agree. Replace with a lesson built from the book's own text once a copy is attached.",
            "basis": [
              "Google Books listing (table of contents): https://books.google.com/books/about/The_Staff_Engineer_s_Path.html?id=e4iKEAAAQBAJ",
              "Reilly, The Staff Engineer's Path page on noidea.dog: https://noidea.dog/staff",
              "Dan Lebrero, book notes: https://danlebrero.com/2024/01/24/the-staff-engineers-path-summary/",
              "Christopher Junius, book notes: https://cjunius.github.io/book-notes/2023/09/18/the-staff-engineers-path.html",
              "Software Philosopher, reading notes: https://softwarephilosopher.com/2024/10/27/the-staff-engineers-path-my-reading-notes/",
              "Diana Darie, reading notes (chapters 1-2): https://dianadarie.gitbook.io/engineering-books-notes/career-growth/page-1.md",
              "Study notes with glossary: https://study-notes-dge.pages.dev/leadership/the-staff-engineer's-path/readme",
              "SoBrief, book summary: https://sobrief.com/books/the-staff-engineers-path",
              "The Summarist, Three Maps summary: https://www.thesummarist.net/summary/the-staff-engineers-path/three-maps/",
              "Stuart Urback, review: https://warm-baklava-a51d31.netlify.app/posts/a-deeply-incomplete-review-of-the-staff-engineers-path",
              "Will Larson, Drawing your three maps: https://lethain.com/exercise-draw-three-maps/",
              "StaffEng.com, Staff archetypes: https://staffeng.com/guides/staff-archetypes/",
              "LeadDev Bookmarked conversation with the author (summary): https://youtubesummary.com/summary/QfzVCLP7JBo",
              "O'Reilly book listing (chapter titles): https://www.oreilly.com/library/view/the-staff-engineers/9781098118723/",
              "Compiled study text for this module (second edition, 17 pages, written from 22 public sources, not the book): sections/soft-skills/readings/sep-study-text.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "sep-2",
          "title": "2. Vision and strategy",
          "pip": "#4f7a2f",
          "blurb": "When to write a technical vision or strategy, and how to make one people actually follow.",
          "tags": [
            "technical-leadership"
          ],
          "file": "sections/soft-skills/lessons/sep-2.html",
          "anchors": [
            {
              "id": "sep2-differ",
              "title": "Vision and strategy are different documents",
              "anchor": "sec1"
            },
            {
              "id": "sep2-parts",
              "title": "A strategy has three parts",
              "anchor": "sec2"
            },
            {
              "id": "sep2-process",
              "title": "The process: sponsor, core group, scope",
              "anchor": "sec3"
            },
            {
              "id": "sep2-writing",
              "title": "Writing it, and getting agreement",
              "anchor": "sec4"
            },
            {
              "id": "sep2-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Built the lesson: technical vision versus strategy, the diagnosis, guiding policy and coherent actions, and the sponsor and core-group process, with a sorting exercise, a strategy builder and a process stepper. Rebuilt on a study text compiled from many independent public sources that report on the book, with each claim counted across sources; not built from the book itself."
            }
          ],
          "rebuild": {
            "brief": "Rebuild from public sources: short and teaching-first, 2 to 3 interactive widgets, citations to the compiled study text (not the book), counting where independent sources agree. Replace with a lesson built from the book's own text once a copy is attached.",
            "basis": [
              "Dan Lebrero, book notes: https://danlebrero.com/2024/01/24/the-staff-engineers-path-summary/",
              "Christopher Junius, book notes: https://cjunius.github.io/book-notes/2023/09/18/the-staff-engineers-path.html",
              "Software Philosopher, reading notes: https://softwarephilosopher.com/2024/10/27/the-staff-engineers-path-my-reading-notes/",
              "Study notes with glossary: https://study-notes-dge.pages.dev/leadership/the-staff-engineer's-path/readme",
              "SoBrief, book summary: https://sobrief.com/books/the-staff-engineers-path",
              "Saraf, InfoQ talk (strategy kernel after Rumelt): https://www.infoq.com/presentations/staff-strategic-thinking",
              "O'Reilly book listing (chapter titles): https://www.oreilly.com/library/view/the-staff-engineers/9781098118723/",
              "Compiled study text for this module (second edition, 17 pages, written from 22 public sources, not the book): sections/soft-skills/readings/sep-study-text.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "sep-3",
          "title": "3. Finite time: choosing what to work on",
          "pip": "#4f7a2f",
          "blurb": "How to spend limited time and energy, and which work matters.",
          "tags": [
            "technical-leadership"
          ],
          "file": "sections/soft-skills/lessons/sep-3.html",
          "anchors": [
            {
              "id": "sep3-cost",
              "title": "You cannot do everything",
              "anchor": "sec1"
            },
            {
              "id": "sep3-five",
              "title": "Five things a project spends or builds",
              "anchor": "sec2"
            },
            {
              "id": "sep3-budget",
              "title": "A week as a budget",
              "anchor": "sec3"
            },
            {
              "id": "sep3-glue",
              "title": "Glue work, and making it visible",
              "anchor": "sec4"
            },
            {
              "id": "sep3-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Built the lesson: finite time, the five resources (energy, quality of life, credibility, social capital, skills), a weekly budget and glue work, with a project check, a budget widget and a glue triage. Rebuilt on a study text compiled from many independent public sources that report on the book, with each claim counted across sources; not built from the book itself."
            }
          ],
          "rebuild": {
            "brief": "Rebuild from public sources: short and teaching-first, 2 to 3 interactive widgets, citations to the compiled study text (not the book), counting where independent sources agree. Replace with a lesson built from the book's own text once a copy is attached.",
            "basis": [
              "Reilly, Being Glue: https://noidea.dog/glue",
              "Dan Lebrero, book notes: https://danlebrero.com/2024/01/24/the-staff-engineers-path-summary/",
              "Christopher Junius, book notes: https://cjunius.github.io/book-notes/2023/09/18/the-staff-engineers-path.html",
              "Software Philosopher, reading notes: https://softwarephilosopher.com/2024/10/27/the-staff-engineers-path-my-reading-notes/",
              "SoBrief, book summary: https://sobrief.com/books/the-staff-engineers-path",
              "LeadDev Bookmarked conversation with the author (summary): https://youtubesummary.com/summary/QfzVCLP7JBo",
              "Goodreads highlights page: https://www.goodreads.com/notes/62675348-the-staff-engineer-s-path/4069156-frederic",
              "Stuart Urback, review: https://warm-baklava-a51d31.netlify.app/posts/a-deeply-incomplete-review-of-the-staff-engineers-path",
              "Garcia Gil, QCon talk (recommends Being Glue): https://www.infoq.com/presentations/5-behaviours-staff-plus",
              "O'Reilly book listing (chapter titles): https://www.oreilly.com/library/view/the-staff-engineers/9781098118723/",
              "Compiled study text for this module (second edition, 17 pages, written from 22 public sources, not the book): sections/soft-skills/readings/sep-study-text.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "sep-4",
          "title": "4. Leading big projects and stopping well",
          "pip": "#4f7a2f",
          "blurb": "Starting, driving and finishing large projects, including how to stop or hand one off.",
          "tags": [
            "technical-leadership"
          ],
          "file": "sections/soft-skills/lessons/sep-4.html",
          "anchors": [
            {
              "id": "sep4-start",
              "title": "Starting: ambiguity and context",
              "anchor": "sec1"
            },
            {
              "id": "sep4-drive",
              "title": "Structure and driving the work",
              "anchor": "sec2"
            },
            {
              "id": "sep4-stuck",
              "title": "Why have we stopped?",
              "anchor": "sec3"
            },
            {
              "id": "sep4-land",
              "title": "Landing, and stopping well",
              "anchor": "sec4"
            },
            {
              "id": "sep4-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Built the lesson: starting a big project, structure and driving the work, why projects stall and how to unstick them, and landing or stopping well, with a context checklist, a stage explorer and a stalled-project clinic. Rebuilt on a study text compiled from many independent public sources that report on the book, with each claim counted across sources; not built from the book itself."
            }
          ],
          "rebuild": {
            "brief": "Rebuild from public sources: short and teaching-first, 2 to 3 interactive widgets, citations to the compiled study text (not the book), counting where independent sources agree. Replace with a lesson built from the book's own text once a copy is attached.",
            "basis": [
              "Dan Lebrero, book notes: https://danlebrero.com/2024/01/24/the-staff-engineers-path-summary/",
              "Christopher Junius, book notes: https://cjunius.github.io/book-notes/2023/09/18/the-staff-engineers-path.html",
              "Software Philosopher, reading notes: https://softwarephilosopher.com/2024/10/27/the-staff-engineers-path-my-reading-notes/",
              "Study notes with glossary: https://study-notes-dge.pages.dev/leadership/the-staff-engineer's-path/readme",
              "SoBrief, book summary: https://sobrief.com/books/the-staff-engineers-path",
              "Goodreads highlights page: https://www.goodreads.com/notes/62675348-the-staff-engineer-s-path/4069156-frederic",
              "Stuart Urback, review: https://warm-baklava-a51d31.netlify.app/posts/a-deeply-incomplete-review-of-the-staff-engineers-path",
              "O'Reilly book listing (chapter titles): https://www.oreilly.com/library/view/the-staff-engineers/9781098118723/",
              "Compiled study text for this module (second edition, 17 pages, written from 22 public sources, not the book): sections/soft-skills/readings/sep-study-text.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "sep-5",
          "title": "5. Being a good influence at scale",
          "pip": "#4f7a2f",
          "blurb": "Raising the people around you through example, advice, teaching and guardrails.",
          "tags": [
            "technical-leadership"
          ],
          "file": "sections/soft-skills/lessons/sep-5.html",
          "anchors": [
            {
              "id": "sep5-model",
              "title": "You are a role model now",
              "anchor": "sec1"
            },
            {
              "id": "sep5-grid",
              "title": "The influence grid",
              "anchor": "sec2"
            },
            {
              "id": "sep5-match",
              "title": "Matching the move to the person",
              "anchor": "sec3"
            },
            {
              "id": "sep5-next",
              "title": "What is next",
              "anchor": "sec4"
            },
            {
              "id": "sep5-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Built the lesson: the role-model attributes, the influence grid of advice, teaching, guardrails and opportunity, matching mentoring, coaching and sponsoring to a situation, and a job-health check, with a grid, a scenario deck and a health check. Rebuilt on a study text compiled from many independent public sources that report on the book, with each claim counted across sources; not built from the book itself."
            }
          ],
          "rebuild": {
            "brief": "Rebuild from public sources: short and teaching-first, 2 to 3 interactive widgets, citations to the compiled study text (not the book), counting where independent sources agree. Replace with a lesson built from the book's own text once a copy is attached.",
            "basis": [
              "Pragmatic Engineer, book excerpt: You're a Role Model Now (Sorry): https://newsletter.pragmaticengineer.com/p/the-staff-engineers-path",
              "LeadDev Bookmarked conversation with the author (summary): https://youtubesummary.com/summary/QfzVCLP7JBo",
              "Dan Lebrero, book notes: https://danlebrero.com/2024/01/24/the-staff-engineers-path-summary/",
              "Christopher Junius, book notes: https://cjunius.github.io/book-notes/2023/09/18/the-staff-engineers-path.html",
              "Software Philosopher, reading notes: https://softwarephilosopher.com/2024/10/27/the-staff-engineers-path-my-reading-notes/",
              "Study notes with glossary: https://study-notes-dge.pages.dev/leadership/the-staff-engineer's-path/readme",
              "SoBrief, book summary: https://sobrief.com/books/the-staff-engineers-path",
              "Reilly, The Staff Engineer's Path page on noidea.dog: https://noidea.dog/staff",
              "O'Reilly book listing (chapter titles): https://www.oreilly.com/library/view/the-staff-engineers/9781098118723/",
              "Compiled study text for this module (second edition, 17 pages, written from 22 public sources, not the book): sections/soft-skills/readings/sep-study-text.pdf"
            ]
          },
          "standard": "v1"
        }
      ],
      "readings": [
        {
          "id": "sep-study-text",
          "kind": "pdf",
          "tab": "Study text",
          "title": "Study text: The Staff Engineer's Path (compiled from public sources)",
          "file": "sections/soft-skills/readings/sep-study-text.pdf",
          "credit": "Compiled 2026-12-01 (second edition) from 22 public sources that report on the book: catalogue listings, the author's site and talk, a newsletter excerpt, a summary of a recorded conversation, readers' notes, summaries, a review and practitioner write-ups. It is not the book; it paraphrases and marks where sources agree, differ or stand alone. Page numbers are this file's pages."
        }
      ]
    },
    {
      "type": "group",
      "kind": "module",
      "label": "MODULE",
      "id": "psafe",
      "title": "Module: Psychological Safety",
      "summary": "Amy Edmondson's research on why some teams learn from mistakes and others hide them, from the 1999 study to the practices that build safety on a team.",
      "home": "shared/outline.html?id=psafe",
      "pip": "#b4874f",
      "standard": "v1",
      "dates": {
        "created": "2026-12-01",
        "updated": "2026-12-01",
        "verified": "2026-12-01"
      },
      "history": [
        {
          "date": "2026-12-01",
          "note": "Planned: a 3-lesson module with its free text attached as a reading"
        }
      ],
      "rebuild": {
        "brief": "Module of 3 lessons built in order from Amy C. Edmondson, 'Psychological Safety and Learning Behavior in Work Teams', Administrative Science Quarterly 44(2), 1999. The attached reading is cited with [[p. N]] markers (load shared/hub-cite.js).",
        "basis": [
          "Edmondson (1999): Psychological Safety and Learning Behavior in Work Teams: the attached PDF, sections/soft-skills/readings/edmondson-1999.pdf"
        ]
      },
      "source": "Amy C. Edmondson, 'Psychological Safety and Learning Behavior in Work Teams', Administrative Science Quarterly 44(2), 1999",
      "children": [
        {
          "type": "lesson",
          "id": "psafe-1",
          "title": "1. What psychological safety is",
          "pip": "#b4874f",
          "blurb": "The definition, what it is not, and why learning behaviour depends on it.",
          "tags": [
            "teams"
          ],
          "plan": {
            "goals": [
              "Define team psychological safety",
              "Distinguish it from trust, comfort and low standards",
              "Describe team learning behaviour"
            ],
            "concepts": [
              "A shared belief that the team is safe for interpersonal risk-taking",
              "Team learning behaviour: asking, seeking feedback, admitting errors, experimenting",
              "Safety versus trust",
              "Safety and accountability"
            ],
            "takeaways": [
              "Safety is a team property, not a personality trait",
              "Safety plus high standards produces learning"
            ],
            "connections": [
              "Opens the module",
              "Pairs with The Trusted Advisor (risk and intimacy)"
            ],
            "build": "A two-by-two: place team scenarios on safety and accountability axes",
            "notes": [
              "The paper's opening sections."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=psafe-1",
          "anchors": [],
          "dates": {
            "planned": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Planned (stub)"
            }
          ],
          "rebuild": {
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. The attached reading is cited with [[p. N]] markers (load shared/hub-cite.js).",
            "basis": [
              "Edmondson (1999): Psychological Safety and Learning Behavior in Work Teams: the attached PDF, sections/soft-skills/readings/edmondson-1999.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "psafe-2",
          "title": "2. The 1999 study",
          "pip": "#b4874f",
          "blurb": "How Edmondson studied 51 teams and what she found.",
          "tags": [
            "teams"
          ],
          "plan": {
            "goals": [
              "Describe the study's design and measures",
              "Read the model linking safety, learning and performance",
              "Note what the evidence can and cannot show"
            ],
            "concepts": [
              "Mixed-method field study of manufacturing teams",
              "Team efficacy versus psychological safety",
              "Learning behaviour as the mediator",
              "Team leader coaching and context support"
            ],
            "takeaways": [
              "Safety predicted learning behaviour, and learning predicted performance",
              "Efficacy alone did not explain learning"
            ],
            "connections": [
              "Builds on 1",
              "Relates to Accelerate and DORA (Westrum culture)"
            ],
            "build": "An interactive model diagram: click each path to see the paper's evidence and page",
            "notes": [
              "The paper's method and results sections."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=psafe-2",
          "anchors": [],
          "dates": {
            "planned": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Planned (stub)"
            }
          ],
          "rebuild": {
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. The attached reading is cited with [[p. N]] markers (load shared/hub-cite.js).",
            "basis": [
              "Edmondson (1999): Psychological Safety and Learning Behavior in Work Teams: the attached PDF, sections/soft-skills/readings/edmondson-1999.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "psafe-3",
          "title": "3. Building it on a team",
          "pip": "#b4874f",
          "blurb": "Practices for leaders and team members: framing the work, inviting input and responding to bad news.",
          "tags": [
            "teams"
          ],
          "plan": {
            "goals": [
              "Frame work as learning problems",
              "Invite participation with real questions",
              "Respond productively to mistakes and bad news"
            ],
            "concepts": [
              "Setting the stage: framing the work",
              "Inviting participation",
              "Responding productively",
              "Blameless reviews",
              "Applying it to client and agency teams"
            ],
            "takeaways": [
              "How a leader reacts to bad news sets the climate",
              "Ask questions you don't know the answer to"
            ],
            "connections": [
              "Builds on 1 and 2",
              "Pairs with The Design of Everyday Things (human error) and The Staff Engineer's Path"
            ],
            "build": "A response simulator: choose how to answer a teammate reporting a mistake and see the effect on future reporting",
            "notes": [
              "Draws on Edmondson's later book The Fearless Organization (2018) as background; the team-application parts are my own synthesis."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=psafe-3",
          "anchors": [],
          "dates": {
            "planned": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Planned (stub)"
            }
          ],
          "rebuild": {
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. The attached reading is cited with [[p. N]] markers (load shared/hub-cite.js).",
            "basis": [
              "Edmondson (1999): Psychological Safety and Learning Behavior in Work Teams: the attached PDF, sections/soft-skills/readings/edmondson-1999.pdf"
            ]
          },
          "standard": "v1"
        }
      ],
      "readings": [
        {
          "id": "edmondson-1999",
          "kind": "pdf",
          "tab": "The paper",
          "title": "Edmondson (1999): Psychological Safety and Learning Behavior in Work Teams",
          "file": "sections/soft-skills/readings/edmondson-1999.pdf",
          "url": "https://doi.org/10.2307/2666999",
          "credit": "Amy C. Edmondson, Administrative Science Quarterly 44(2), June 1999, pp. 350-383. A copy hosted by MIT course materials (35 pages, including the JSTOR cover page). Page numbers are the pages of this file. Copyright remains with its owners."
        }
      ]
    },
    {
      "type": "group",
      "kind": "module",
      "label": "MODULE",
      "id": "gty",
      "title": "Module: Getting to Yes",
      "summary": "The Harvard Negotiation Project's method of principled negotiation, and how it applies to scope, budget and timeline talks with clients.",
      "home": "shared/outline.html?id=gty",
      "pip": "#4f8ab4",
      "standard": "v1",
      "dates": {
        "created": "2026-12-01",
        "updated": "2026-12-01",
        "verified": "2026-12-01"
      },
      "history": [
        {
          "date": "2026-12-01",
          "note": "Planned: a 5-lesson module; waiting on a copy of the book"
        },
        {
          "date": "2026-12-01",
          "note": "Built all 5 lessons with a compiled study text as the module's reading"
        },
        {
          "date": "2026-12-01",
          "note": "Rebuilt the study text from many independent reports on the book (reviews, talks, blogs, study guides, papers), with a claim-by-source table, and updated every lesson to match"
        }
      ],
      "rebuild": {
        "brief": "Module of 5 lessons built from a study text compiled from many independent public reports on the book (not the book itself). Lessons cite the study text with [[p. N]] markers.",
        "basis": [
          {
            "title": "Penguin Random House, product page for Getting to Yes (3rd ed.) (publisher page)",
            "url": "https://www.penguinrandomhouse.com/books/324551/getting-to-yes-by-roger-fisher-and-william-ury-and-bruce-patton/"
          },
          {
            "title": "Harvard Program on Negotiation, Principled negotiation: focus on interests to create value (institutional article)",
            "url": "https://www.pon.harvard.edu/daily/negotiation-skills-daily/principled-negotiation-focus-interests-create-value/"
          },
          {
            "title": "Harvard Program on Negotiation, Six guidelines for Getting to Yes (institutional article)",
            "url": "https://www.pon.harvard.edu/uncategorized/six-guidelines-for-getting-to-yes"
          },
          {
            "title": "Harvard Program on Negotiation, History of the Harvard Negotiation Project (institutional history)",
            "url": "https://www.pon.harvard.edu/history-of-the-harvard-negotiation-project/"
          },
          {
            "title": "Harvard Program on Negotiation, What is BATNA (institutional article)",
            "url": "https://www.pon.harvard.edu/daily/batna/translate-your-batna-to-the-current-deal/"
          },
          {
            "title": "Beyond Intractability, Summary of Getting to Yes (academic project book summary)",
            "url": "https://www.beyondintractability.org/bksum/fisher-getting"
          },
          {
            "title": "Beyond Intractability, Summary of McCarthy, The role of power and principle in Getting to Yes (scholarly chapter (summary))",
            "url": "https://www.beyondintractability.org/artsum/mccarthy-role"
          },
          {
            "title": "Wikipedia, Getting to Yes (reference page)",
            "url": "https://en.wikipedia.org/wiki/Getting_to_Yes"
          },
          {
            "title": "LitCharts, Getting to Yes: summary, and chapter pages on options (ch. 4), criteria (ch. 5) and dirty tricks (ch. 8) (study guide)",
            "url": "https://www.litcharts.com/lit/getting-to-yes/summary"
          },
          {
            "title": "Yevgeniy Brikman blog, Getting to Yes (2021) (practitioner blog)",
            "url": "https://www.ybrikman.com/blog/2021/03/30/getting-to-yes/"
          },
          {
            "title": "Horia Coman on DEV Community, Getting to Yes (practitioner blog)",
            "url": "https://dev.to/horia141/getting-to-yes-3omi"
          },
          {
            "title": "Dianne Glavas book notes (Substack), Business book review: Getting to Yes (practitioner review)",
            "url": "https://dianneglavasbooknotes.substack.com/p/business-book-review-getting-to-yes"
          },
          {
            "title": "Vanderbilt University Medical Center, Edge for Scholars, Like it or not, you're a negotiator (university staff blog)",
            "url": "https://edgeforscholars.vumc.org/like-it-or-not-youre-a-negotiator-getting-to-yes/"
          },
          {
            "title": "Understanding in Conflict, review by Katherine Miller (book review)",
            "url": "https://understandinginconflict.org/?p=13693"
          },
          {
            "title": "Mike Bourgon, Getting to Yes abbreviated notes (Slideshare) (slide deck)",
            "url": "https://www.slideshare.net/slideshow/20289469-gettingtoyesabbreviatednotes/18562363"
          },
          {
            "title": "The Investor's Podcast Network, Getting to Yes executive summary (show notes) (podcast show notes)",
            "url": "https://www.theinvestorspodcast.com/billionaire-book-club-executive-summary/getting-to-yes/"
          },
          {
            "title": "Farnam Street, Roger Fisher on negotiation, part 2 (interview-based blog article)",
            "url": "https://fs.blog/roger-fisher-negotiation-part-2/"
          },
          {
            "title": "University at Buffalo, Negotiation & Conflict Resolution course, Reading Questions 39 (course reading guide)",
            "url": "https://www.acsu.buffalo.edu/~degray/NCR25/ReadingQuestions39.pdf"
          },
          {
            "title": "A study outline of the book, 11 pages, hosted at pwsausa.org; file author field Rikka Bos, 2021 (provenance unclear) (unofficial study outline)",
            "url": "https://www.pwsausa.org/wp-content/uploads/2021/08/Getting-to-Yes-Branded.pdf"
          },
          {
            "title": "Utah State University DigitalCommons, catalogue record for the 2nd edition (1991) (library catalogue record)",
            "url": "https://digitalcommons.usu.edu/unf_research/47"
          },
          {
            "title": "Study text: Getting to Yes (compiled from public sources), 17 pages",
            "url": "sections/soft-skills/readings/gty-study-text.pdf"
          }
        ]
      },
      "source": "Roger Fisher, William Ury and Bruce Patton, Getting to Yes, 3rd edition (Penguin, 2011)",
      "children": [
        {
          "type": "lesson",
          "id": "gty-1",
          "title": "1. Why positional bargaining fails",
          "file": "sections/soft-skills/lessons/gty-1.html",
          "pip": "#4f8ab4",
          "blurb": "The trouble with haggling over positions, and the alternative.",
          "tags": [
            "negotiation"
          ],
          "anchors": [
            {
              "id": "gty1-s1",
              "title": "What a position is, and what haggling looks like",
              "anchor": "sec1"
            },
            {
              "id": "gty1-s2",
              "title": "Three tests for any way of negotiating",
              "anchor": "sec2"
            },
            {
              "id": "gty1-s3",
              "title": "Soft, hard, and the third way",
              "anchor": "sec3"
            },
            {
              "id": "gty1-s4",
              "title": "The four points of principled negotiation",
              "anchor": "sec4"
            },
            {
              "id": "gty1-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Teaches what a position is, why haggling over positions locks people in and misses interests, the three tests of a good negotiating method, soft versus hard versus principled negotiation, and the four points. Includes a haggling replay, a style comparison and a practice check."
            },
            {
              "date": "2026-12-01",
              "note": "Rebuilt from 20 mixed-type public sources with corroboration noted; single-source details flagged or dropped"
            }
          ],
          "rebuild": {
            "brief": "Teach this part of Getting to Yes (Fisher, Ury and Patton, 3rd edition) from 20 public sources of mixed types (institutional articles, a scholarly chapter summary, study guides, blogs, a slide deck, podcast notes, a course reading guide and others), treating a point as the book's only where at least three sources agree. Not built from the book's text, so quotations and page numbers need checking against the book. Page citations point to this module's compiled study text, which has a table of how the sources line up.",
            "basis": [
              {
                "title": "Penguin Random House, product page for Getting to Yes (3rd ed.) (publisher page)",
                "url": "https://www.penguinrandomhouse.com/books/324551/getting-to-yes-by-roger-fisher-and-william-ury-and-bruce-patton/"
              },
              {
                "title": "Harvard Program on Negotiation, Principled negotiation: focus on interests to create value (institutional article)",
                "url": "https://www.pon.harvard.edu/daily/negotiation-skills-daily/principled-negotiation-focus-interests-create-value/"
              },
              {
                "title": "Harvard Program on Negotiation, Six guidelines for Getting to Yes (institutional article)",
                "url": "https://www.pon.harvard.edu/uncategorized/six-guidelines-for-getting-to-yes"
              },
              {
                "title": "Harvard Program on Negotiation, History of the Harvard Negotiation Project (institutional history)",
                "url": "https://www.pon.harvard.edu/history-of-the-harvard-negotiation-project/"
              },
              {
                "title": "Harvard Program on Negotiation, What is BATNA (institutional article)",
                "url": "https://www.pon.harvard.edu/daily/batna/translate-your-batna-to-the-current-deal/"
              },
              {
                "title": "Beyond Intractability, Summary of Getting to Yes (academic project book summary)",
                "url": "https://www.beyondintractability.org/bksum/fisher-getting"
              },
              {
                "title": "Beyond Intractability, Summary of McCarthy, The role of power and principle in Getting to Yes (scholarly chapter (summary))",
                "url": "https://www.beyondintractability.org/artsum/mccarthy-role"
              },
              {
                "title": "Wikipedia, Getting to Yes (reference page)",
                "url": "https://en.wikipedia.org/wiki/Getting_to_Yes"
              },
              {
                "title": "LitCharts, Getting to Yes: summary, and chapter pages on options (ch. 4), criteria (ch. 5) and dirty tricks (ch. 8) (study guide)",
                "url": "https://www.litcharts.com/lit/getting-to-yes/summary"
              },
              {
                "title": "Yevgeniy Brikman blog, Getting to Yes (2021) (practitioner blog)",
                "url": "https://www.ybrikman.com/blog/2021/03/30/getting-to-yes/"
              },
              {
                "title": "Horia Coman on DEV Community, Getting to Yes (practitioner blog)",
                "url": "https://dev.to/horia141/getting-to-yes-3omi"
              },
              {
                "title": "Dianne Glavas book notes (Substack), Business book review: Getting to Yes (practitioner review)",
                "url": "https://dianneglavasbooknotes.substack.com/p/business-book-review-getting-to-yes"
              },
              {
                "title": "Vanderbilt University Medical Center, Edge for Scholars, Like it or not, you're a negotiator (university staff blog)",
                "url": "https://edgeforscholars.vumc.org/like-it-or-not-youre-a-negotiator-getting-to-yes/"
              },
              {
                "title": "Understanding in Conflict, review by Katherine Miller (book review)",
                "url": "https://understandinginconflict.org/?p=13693"
              },
              {
                "title": "Mike Bourgon, Getting to Yes abbreviated notes (Slideshare) (slide deck)",
                "url": "https://www.slideshare.net/slideshow/20289469-gettingtoyesabbreviatednotes/18562363"
              },
              {
                "title": "The Investor's Podcast Network, Getting to Yes executive summary (show notes) (podcast show notes)",
                "url": "https://www.theinvestorspodcast.com/billionaire-book-club-executive-summary/getting-to-yes/"
              },
              {
                "title": "Farnam Street, Roger Fisher on negotiation, part 2 (interview-based blog article)",
                "url": "https://fs.blog/roger-fisher-negotiation-part-2/"
              },
              {
                "title": "University at Buffalo, Negotiation & Conflict Resolution course, Reading Questions 39 (course reading guide)",
                "url": "https://www.acsu.buffalo.edu/~degray/NCR25/ReadingQuestions39.pdf"
              },
              {
                "title": "A study outline of the book, 11 pages, hosted at pwsausa.org; file author field Rikka Bos, 2021 (provenance unclear) (unofficial study outline)",
                "url": "https://www.pwsausa.org/wp-content/uploads/2021/08/Getting-to-Yes-Branded.pdf"
              },
              {
                "title": "Utah State University DigitalCommons, catalogue record for the 2nd edition (1991) (library catalogue record)",
                "url": "https://digitalcommons.usu.edu/unf_research/47"
              },
              {
                "title": "Study text: Getting to Yes (compiled from public sources), 17 pages",
                "url": "sections/soft-skills/readings/gty-study-text.pdf"
              }
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "gty-2",
          "title": "2. Separate the people from the problem, focus on interests",
          "file": "sections/soft-skills/lessons/gty-2.html",
          "pip": "#4f8ab4",
          "blurb": "Dealing with perception, emotion and communication, and finding interests behind positions.",
          "tags": [
            "negotiation"
          ],
          "anchors": [
            {
              "id": "gty2-s1",
              "title": "Why people need separating from the problem",
              "anchor": "sec1"
            },
            {
              "id": "gty2-s2",
              "title": "Positions and interests",
              "anchor": "sec2"
            },
            {
              "id": "gty2-s3",
              "title": "How to find the interests",
              "anchor": "sec3"
            },
            {
              "id": "gty2-s4",
              "title": "Several interests, shared interests, and practice",
              "anchor": "sec4"
            },
            {
              "id": "gty2-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Teaches the people problems of perception, emotion and communication, the difference between positions and interests with the Sinai and restaurant examples, and how to find interests by asking why and why not. Includes a perception toggle, an interest finder and a position-or-interest practice."
            },
            {
              "date": "2026-12-01",
              "note": "Rebuilt from 20 mixed-type public sources with corroboration noted; single-source details flagged or dropped"
            }
          ],
          "rebuild": {
            "brief": "Teach this part of Getting to Yes (Fisher, Ury and Patton, 3rd edition) from 20 public sources of mixed types (institutional articles, a scholarly chapter summary, study guides, blogs, a slide deck, podcast notes, a course reading guide and others), treating a point as the book's only where at least three sources agree. Not built from the book's text, so quotations and page numbers need checking against the book. Page citations point to this module's compiled study text, which has a table of how the sources line up.",
            "basis": [
              {
                "title": "Penguin Random House, product page for Getting to Yes (3rd ed.) (publisher page)",
                "url": "https://www.penguinrandomhouse.com/books/324551/getting-to-yes-by-roger-fisher-and-william-ury-and-bruce-patton/"
              },
              {
                "title": "Harvard Program on Negotiation, Principled negotiation: focus on interests to create value (institutional article)",
                "url": "https://www.pon.harvard.edu/daily/negotiation-skills-daily/principled-negotiation-focus-interests-create-value/"
              },
              {
                "title": "Harvard Program on Negotiation, Six guidelines for Getting to Yes (institutional article)",
                "url": "https://www.pon.harvard.edu/uncategorized/six-guidelines-for-getting-to-yes"
              },
              {
                "title": "Harvard Program on Negotiation, History of the Harvard Negotiation Project (institutional history)",
                "url": "https://www.pon.harvard.edu/history-of-the-harvard-negotiation-project/"
              },
              {
                "title": "Harvard Program on Negotiation, What is BATNA (institutional article)",
                "url": "https://www.pon.harvard.edu/daily/batna/translate-your-batna-to-the-current-deal/"
              },
              {
                "title": "Beyond Intractability, Summary of Getting to Yes (academic project book summary)",
                "url": "https://www.beyondintractability.org/bksum/fisher-getting"
              },
              {
                "title": "Beyond Intractability, Summary of McCarthy, The role of power and principle in Getting to Yes (scholarly chapter (summary))",
                "url": "https://www.beyondintractability.org/artsum/mccarthy-role"
              },
              {
                "title": "Wikipedia, Getting to Yes (reference page)",
                "url": "https://en.wikipedia.org/wiki/Getting_to_Yes"
              },
              {
                "title": "LitCharts, Getting to Yes: summary, and chapter pages on options (ch. 4), criteria (ch. 5) and dirty tricks (ch. 8) (study guide)",
                "url": "https://www.litcharts.com/lit/getting-to-yes/summary"
              },
              {
                "title": "Yevgeniy Brikman blog, Getting to Yes (2021) (practitioner blog)",
                "url": "https://www.ybrikman.com/blog/2021/03/30/getting-to-yes/"
              },
              {
                "title": "Horia Coman on DEV Community, Getting to Yes (practitioner blog)",
                "url": "https://dev.to/horia141/getting-to-yes-3omi"
              },
              {
                "title": "Dianne Glavas book notes (Substack), Business book review: Getting to Yes (practitioner review)",
                "url": "https://dianneglavasbooknotes.substack.com/p/business-book-review-getting-to-yes"
              },
              {
                "title": "Vanderbilt University Medical Center, Edge for Scholars, Like it or not, you're a negotiator (university staff blog)",
                "url": "https://edgeforscholars.vumc.org/like-it-or-not-youre-a-negotiator-getting-to-yes/"
              },
              {
                "title": "Understanding in Conflict, review by Katherine Miller (book review)",
                "url": "https://understandinginconflict.org/?p=13693"
              },
              {
                "title": "Mike Bourgon, Getting to Yes abbreviated notes (Slideshare) (slide deck)",
                "url": "https://www.slideshare.net/slideshow/20289469-gettingtoyesabbreviatednotes/18562363"
              },
              {
                "title": "The Investor's Podcast Network, Getting to Yes executive summary (show notes) (podcast show notes)",
                "url": "https://www.theinvestorspodcast.com/billionaire-book-club-executive-summary/getting-to-yes/"
              },
              {
                "title": "Farnam Street, Roger Fisher on negotiation, part 2 (interview-based blog article)",
                "url": "https://fs.blog/roger-fisher-negotiation-part-2/"
              },
              {
                "title": "University at Buffalo, Negotiation & Conflict Resolution course, Reading Questions 39 (course reading guide)",
                "url": "https://www.acsu.buffalo.edu/~degray/NCR25/ReadingQuestions39.pdf"
              },
              {
                "title": "A study outline of the book, 11 pages, hosted at pwsausa.org; file author field Rikka Bos, 2021 (provenance unclear) (unofficial study outline)",
                "url": "https://www.pwsausa.org/wp-content/uploads/2021/08/Getting-to-Yes-Branded.pdf"
              },
              {
                "title": "Utah State University DigitalCommons, catalogue record for the 2nd edition (1991) (library catalogue record)",
                "url": "https://digitalcommons.usu.edu/unf_research/47"
              },
              {
                "title": "Study text: Getting to Yes (compiled from public sources), 17 pages",
                "url": "sections/soft-skills/readings/gty-study-text.pdf"
              }
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "gty-3",
          "title": "3. Invent options and insist on objective criteria",
          "file": "sections/soft-skills/lessons/gty-3.html",
          "pip": "#4f8ab4",
          "blurb": "Generating options for mutual gain and deciding on fair standards.",
          "tags": [
            "negotiation"
          ],
          "anchors": [
            {
              "id": "gty3-s1",
              "title": "Why good options are hard to find",
              "anchor": "sec1"
            },
            {
              "id": "gty3-s2",
              "title": "Invent first, decide later",
              "anchor": "sec2"
            },
            {
              "id": "gty3-s3",
              "title": "Differences that dovetail",
              "anchor": "sec3"
            },
            {
              "id": "gty3-s4",
              "title": "Objective criteria and fair procedures",
              "anchor": "sec4"
            },
            {
              "id": "gty3-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Teaches the four obstacles to inventing options, inventing before judging, dovetailing differing interests, and objective criteria and fair procedures. Includes a two-phase options board, a dovetail trade builder and an objective-or-not practice."
            },
            {
              "date": "2026-12-01",
              "note": "Rebuilt from 20 mixed-type public sources with corroboration noted; single-source details flagged or dropped"
            }
          ],
          "rebuild": {
            "brief": "Teach this part of Getting to Yes (Fisher, Ury and Patton, 3rd edition) from 20 public sources of mixed types (institutional articles, a scholarly chapter summary, study guides, blogs, a slide deck, podcast notes, a course reading guide and others), treating a point as the book's only where at least three sources agree. Not built from the book's text, so quotations and page numbers need checking against the book. Page citations point to this module's compiled study text, which has a table of how the sources line up.",
            "basis": [
              {
                "title": "Penguin Random House, product page for Getting to Yes (3rd ed.) (publisher page)",
                "url": "https://www.penguinrandomhouse.com/books/324551/getting-to-yes-by-roger-fisher-and-william-ury-and-bruce-patton/"
              },
              {
                "title": "Harvard Program on Negotiation, Principled negotiation: focus on interests to create value (institutional article)",
                "url": "https://www.pon.harvard.edu/daily/negotiation-skills-daily/principled-negotiation-focus-interests-create-value/"
              },
              {
                "title": "Harvard Program on Negotiation, Six guidelines for Getting to Yes (institutional article)",
                "url": "https://www.pon.harvard.edu/uncategorized/six-guidelines-for-getting-to-yes"
              },
              {
                "title": "Harvard Program on Negotiation, History of the Harvard Negotiation Project (institutional history)",
                "url": "https://www.pon.harvard.edu/history-of-the-harvard-negotiation-project/"
              },
              {
                "title": "Harvard Program on Negotiation, What is BATNA (institutional article)",
                "url": "https://www.pon.harvard.edu/daily/batna/translate-your-batna-to-the-current-deal/"
              },
              {
                "title": "Beyond Intractability, Summary of Getting to Yes (academic project book summary)",
                "url": "https://www.beyondintractability.org/bksum/fisher-getting"
              },
              {
                "title": "Beyond Intractability, Summary of McCarthy, The role of power and principle in Getting to Yes (scholarly chapter (summary))",
                "url": "https://www.beyondintractability.org/artsum/mccarthy-role"
              },
              {
                "title": "Wikipedia, Getting to Yes (reference page)",
                "url": "https://en.wikipedia.org/wiki/Getting_to_Yes"
              },
              {
                "title": "LitCharts, Getting to Yes: summary, and chapter pages on options (ch. 4), criteria (ch. 5) and dirty tricks (ch. 8) (study guide)",
                "url": "https://www.litcharts.com/lit/getting-to-yes/summary"
              },
              {
                "title": "Yevgeniy Brikman blog, Getting to Yes (2021) (practitioner blog)",
                "url": "https://www.ybrikman.com/blog/2021/03/30/getting-to-yes/"
              },
              {
                "title": "Horia Coman on DEV Community, Getting to Yes (practitioner blog)",
                "url": "https://dev.to/horia141/getting-to-yes-3omi"
              },
              {
                "title": "Dianne Glavas book notes (Substack), Business book review: Getting to Yes (practitioner review)",
                "url": "https://dianneglavasbooknotes.substack.com/p/business-book-review-getting-to-yes"
              },
              {
                "title": "Vanderbilt University Medical Center, Edge for Scholars, Like it or not, you're a negotiator (university staff blog)",
                "url": "https://edgeforscholars.vumc.org/like-it-or-not-youre-a-negotiator-getting-to-yes/"
              },
              {
                "title": "Understanding in Conflict, review by Katherine Miller (book review)",
                "url": "https://understandinginconflict.org/?p=13693"
              },
              {
                "title": "Mike Bourgon, Getting to Yes abbreviated notes (Slideshare) (slide deck)",
                "url": "https://www.slideshare.net/slideshow/20289469-gettingtoyesabbreviatednotes/18562363"
              },
              {
                "title": "The Investor's Podcast Network, Getting to Yes executive summary (show notes) (podcast show notes)",
                "url": "https://www.theinvestorspodcast.com/billionaire-book-club-executive-summary/getting-to-yes/"
              },
              {
                "title": "Farnam Street, Roger Fisher on negotiation, part 2 (interview-based blog article)",
                "url": "https://fs.blog/roger-fisher-negotiation-part-2/"
              },
              {
                "title": "University at Buffalo, Negotiation & Conflict Resolution course, Reading Questions 39 (course reading guide)",
                "url": "https://www.acsu.buffalo.edu/~degray/NCR25/ReadingQuestions39.pdf"
              },
              {
                "title": "A study outline of the book, 11 pages, hosted at pwsausa.org; file author field Rikka Bos, 2021 (provenance unclear) (unofficial study outline)",
                "url": "https://www.pwsausa.org/wp-content/uploads/2021/08/Getting-to-Yes-Branded.pdf"
              },
              {
                "title": "Utah State University DigitalCommons, catalogue record for the 2nd edition (1991) (library catalogue record)",
                "url": "https://digitalcommons.usu.edu/unf_research/47"
              },
              {
                "title": "Study text: Getting to Yes (compiled from public sources), 17 pages",
                "url": "sections/soft-skills/readings/gty-study-text.pdf"
              }
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "gty-4",
          "title": "4. BATNA and difficult counterparts",
          "file": "sections/soft-skills/lessons/gty-4.html",
          "pip": "#4f8ab4",
          "blurb": "Your best alternative to a negotiated agreement, and what to do when the other side is stronger or won't play.",
          "tags": [
            "negotiation"
          ],
          "anchors": [
            {
              "id": "gty4-s1",
              "title": "When the other side is stronger",
              "anchor": "sec1"
            },
            {
              "id": "gty4-s2",
              "title": "Working out your BATNA",
              "anchor": "sec2"
            },
            {
              "id": "gty4-s3",
              "title": "When they won't play: negotiation jujitsu",
              "anchor": "sec3"
            },
            {
              "id": "gty4-s4",
              "title": "One text, and dirty tricks",
              "anchor": "sec4"
            },
            {
              "id": "gty4-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Teaches why a BATNA beats a bottom line as protection against a stronger counterpart, how to develop one, negotiation jujitsu, the one-text procedure, and responding to dirty tricks. Includes a BATNA calculator, a jujitsu reply practice and a tactic lookup."
            },
            {
              "date": "2026-12-01",
              "note": "Rebuilt from 20 mixed-type public sources with corroboration noted; single-source details flagged or dropped"
            }
          ],
          "rebuild": {
            "brief": "Teach this part of Getting to Yes (Fisher, Ury and Patton, 3rd edition) from 20 public sources of mixed types (institutional articles, a scholarly chapter summary, study guides, blogs, a slide deck, podcast notes, a course reading guide and others), treating a point as the book's only where at least three sources agree. Not built from the book's text, so quotations and page numbers need checking against the book. Page citations point to this module's compiled study text, which has a table of how the sources line up.",
            "basis": [
              {
                "title": "Penguin Random House, product page for Getting to Yes (3rd ed.) (publisher page)",
                "url": "https://www.penguinrandomhouse.com/books/324551/getting-to-yes-by-roger-fisher-and-william-ury-and-bruce-patton/"
              },
              {
                "title": "Harvard Program on Negotiation, Principled negotiation: focus on interests to create value (institutional article)",
                "url": "https://www.pon.harvard.edu/daily/negotiation-skills-daily/principled-negotiation-focus-interests-create-value/"
              },
              {
                "title": "Harvard Program on Negotiation, Six guidelines for Getting to Yes (institutional article)",
                "url": "https://www.pon.harvard.edu/uncategorized/six-guidelines-for-getting-to-yes"
              },
              {
                "title": "Harvard Program on Negotiation, History of the Harvard Negotiation Project (institutional history)",
                "url": "https://www.pon.harvard.edu/history-of-the-harvard-negotiation-project/"
              },
              {
                "title": "Harvard Program on Negotiation, What is BATNA (institutional article)",
                "url": "https://www.pon.harvard.edu/daily/batna/translate-your-batna-to-the-current-deal/"
              },
              {
                "title": "Beyond Intractability, Summary of Getting to Yes (academic project book summary)",
                "url": "https://www.beyondintractability.org/bksum/fisher-getting"
              },
              {
                "title": "Beyond Intractability, Summary of McCarthy, The role of power and principle in Getting to Yes (scholarly chapter (summary))",
                "url": "https://www.beyondintractability.org/artsum/mccarthy-role"
              },
              {
                "title": "Wikipedia, Getting to Yes (reference page)",
                "url": "https://en.wikipedia.org/wiki/Getting_to_Yes"
              },
              {
                "title": "LitCharts, Getting to Yes: summary, and chapter pages on options (ch. 4), criteria (ch. 5) and dirty tricks (ch. 8) (study guide)",
                "url": "https://www.litcharts.com/lit/getting-to-yes/summary"
              },
              {
                "title": "Yevgeniy Brikman blog, Getting to Yes (2021) (practitioner blog)",
                "url": "https://www.ybrikman.com/blog/2021/03/30/getting-to-yes/"
              },
              {
                "title": "Horia Coman on DEV Community, Getting to Yes (practitioner blog)",
                "url": "https://dev.to/horia141/getting-to-yes-3omi"
              },
              {
                "title": "Dianne Glavas book notes (Substack), Business book review: Getting to Yes (practitioner review)",
                "url": "https://dianneglavasbooknotes.substack.com/p/business-book-review-getting-to-yes"
              },
              {
                "title": "Vanderbilt University Medical Center, Edge for Scholars, Like it or not, you're a negotiator (university staff blog)",
                "url": "https://edgeforscholars.vumc.org/like-it-or-not-youre-a-negotiator-getting-to-yes/"
              },
              {
                "title": "Understanding in Conflict, review by Katherine Miller (book review)",
                "url": "https://understandinginconflict.org/?p=13693"
              },
              {
                "title": "Mike Bourgon, Getting to Yes abbreviated notes (Slideshare) (slide deck)",
                "url": "https://www.slideshare.net/slideshow/20289469-gettingtoyesabbreviatednotes/18562363"
              },
              {
                "title": "The Investor's Podcast Network, Getting to Yes executive summary (show notes) (podcast show notes)",
                "url": "https://www.theinvestorspodcast.com/billionaire-book-club-executive-summary/getting-to-yes/"
              },
              {
                "title": "Farnam Street, Roger Fisher on negotiation, part 2 (interview-based blog article)",
                "url": "https://fs.blog/roger-fisher-negotiation-part-2/"
              },
              {
                "title": "University at Buffalo, Negotiation & Conflict Resolution course, Reading Questions 39 (course reading guide)",
                "url": "https://www.acsu.buffalo.edu/~degray/NCR25/ReadingQuestions39.pdf"
              },
              {
                "title": "A study outline of the book, 11 pages, hosted at pwsausa.org; file author field Rikka Bos, 2021 (provenance unclear) (unofficial study outline)",
                "url": "https://www.pwsausa.org/wp-content/uploads/2021/08/Getting-to-Yes-Branded.pdf"
              },
              {
                "title": "Utah State University DigitalCommons, catalogue record for the 2nd edition (1991) (library catalogue record)",
                "url": "https://digitalcommons.usu.edu/unf_research/47"
              },
              {
                "title": "Study text: Getting to Yes (compiled from public sources), 17 pages",
                "url": "sections/soft-skills/readings/gty-study-text.pdf"
              }
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "gty-5",
          "title": "5. Negotiating scope with clients",
          "file": "sections/soft-skills/lessons/gty-5.html",
          "pip": "#4f8ab4",
          "blurb": "Using the method for change requests, budgets and timelines on agency projects.",
          "tags": [
            "negotiation"
          ],
          "anchors": [
            {
              "id": "gty5-s1",
              "title": "A change request is a negotiation",
              "anchor": "sec1"
            },
            {
              "id": "gty5-s2",
              "title": "Interests on an agency project",
              "anchor": "sec2"
            },
            {
              "id": "gty5-s3",
              "title": "Criteria and options for scope",
              "anchor": "sec3"
            },
            {
              "id": "gty5-s4",
              "title": "Preparing your alternative, and a role-play",
              "anchor": "sec4"
            },
            {
              "id": "gty5-s5",
              "title": "A preparation checklist",
              "anchor": "sec5"
            },
            {
              "id": "gty5-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Applies the four points and the BATNA to agency change requests: interests of sponsor, project manager and developer, scope criteria and options, a scope BATNA, a role-play and a preparation checklist. Largely the author's own synthesis."
            },
            {
              "date": "2026-12-01",
              "note": "Rebuilt from 20 mixed-type public sources with corroboration noted; single-source details flagged or dropped"
            }
          ],
          "rebuild": {
            "brief": "Apply the four points of principled negotiation and the BATNA to agency scope, budget and timeline talks. Mostly the author's own synthesis (the book does not cover this setting), with invented examples and no client details. Built on the earlier lessons, which rest on the public sources in basis, not the book's text; revisit once a copy of the book is available.",
            "basis": [
              {
                "title": "Study text: Getting to Yes (compiled from public sources), 17 pages",
                "url": "sections/soft-skills/readings/gty-study-text.pdf"
              },
              {
                "title": "Harvard Program on Negotiation, Principled negotiation: focus on interests to create value (institutional article)",
                "url": "https://www.pon.harvard.edu/daily/negotiation-skills-daily/principled-negotiation-focus-interests-create-value/"
              },
              {
                "title": "Beyond Intractability, Summary of Getting to Yes (academic project book summary)",
                "url": "https://www.beyondintractability.org/bksum/fisher-getting"
              },
              {
                "title": "LitCharts, Getting to Yes: summary, and chapter pages on options (ch. 4), criteria (ch. 5) and dirty tricks (ch. 8) (study guide)",
                "url": "https://www.litcharts.com/lit/getting-to-yes/summary"
              },
              {
                "title": "Harvard Program on Negotiation, What is BATNA (institutional article)",
                "url": "https://www.pon.harvard.edu/daily/batna/translate-your-batna-to-the-current-deal/"
              }
            ]
          },
          "standard": "v1"
        }
      ],
      "readings": [
        {
          "id": "gty-study-text",
          "kind": "pdf",
          "tab": "Study text",
          "title": "Study text: Getting to Yes (compiled from public sources)",
          "file": "sections/soft-skills/readings/gty-study-text.pdf",
          "credit": "Compiled 2026-12-01 from 20 public sources of mixed types (institutional articles, a scholarly chapter summary, study guides, reader blogs, a slide deck, podcast notes, a course reading guide and others), all listed in the file with a table of how they line up. It is not the book and paraphrases rather than quotes. Page numbers are this file's pages."
        }
      ]
    },
    {
      "type": "group",
      "kind": "module",
      "label": "MODULE",
      "id": "pyramid",
      "title": "Module: The Pyramid Principle",
      "summary": "Barbara Minto's method for clear business writing and thinking: answer first, then support it in logical groups.",
      "home": "shared/outline.html?id=pyramid",
      "pip": "#b44f7a",
      "standard": "v1",
      "dates": {
        "created": "2026-12-01",
        "updated": "2026-12-01",
        "verified": "2026-12-01"
      },
      "history": [
        {
          "date": "2026-12-01",
          "note": "Planned: a 4-lesson module; waiting on a copy of the book"
        },
        {
          "date": "2026-12-01",
          "note": "Built all 4 lessons with a compiled study text as the module's reading"
        },
        {
          "date": "2026-12-01",
          "note": "Rebuilt the study text from many independent reports on the book (reviews, talks, blogs, study guides, papers), with a claim-by-source table, and updated every lesson to match"
        }
      ],
      "rebuild": {
        "brief": "Module of 4 lessons built from a study text compiled from many independent public reports on the book (not the book itself). Lessons cite the study text with [[p. N]] markers.",
        "basis": [
          "Barbara Minto, The Minto Pyramid Principle (author's site), https://barbaraminto.com/concept",
          "McKinsey alumni profile of Minto and MECE, https://karriere.mckinsey.de/alumni/news-and-events/global-news/alumni-news/barbara-minto-mece-i-invented-it-so-i-get-to-say-how-to-pronounce-it",
          "Wikipedia, Barbara Minto, https://en.wikipedia.org/wiki/Barbara_Minto",
          "StrategyU, Structure your ideas: the Pyramid Principle, part 1, https://strategyu.co/structure-your-ideas-pyramid-principle-part-1/",
          "lethain.com, pyramid principle, https://lethain.com/pyramid-principle/",
          "Paul Rule, book summary of The Pyramid Principle, https://prule.github.io/pauls-blog/page/booksummaries/the-pyramid-principle/",
          "To Summarise, book summary of The Pyramid Principle, https://www.tosummarise.com/book-summary-the-pyramid-principle-by-barbara-minto/",
          "Sebastien Phlix, The Pyramid Principle book summary, https://www.sebastienphlix.com/book-summaries/minto-pyramid-principle",
          "Study notes on The Pyramid Principle, chapter 1, https://study-notes-dge.pages.dev/soft-skills/the-pyramid-principle/chapters/ch01-why-a-pyramid-structure",
          "SlideShare, The Pyramid Principle by Barbara Minto (slide summary), https://www.slideshare.net/slideshow/the-pyramid-principle-by-barbara-minto/6099582",
          "Wolfgang Gatterbauer, The Minto Pyramid Principle (university course slides), https://www.slideshare.net/slideshow/051104themintopyramidprinciplepdf/257526291",
          "Aibrary, podcast summary of The Pyramid Principle, https://www.aibrary.ai/podcasts/the-pyramid-principle/summary-the-pyramid-principle",
          "Study text compiled for this module (sections/soft-skills/readings/pyramid-study-text.pdf), which compares about thirty sources and marks each claim corroborated, mixed or single-source",
          "Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009), not available when built; check quotations and page numbers against it",
          "BetterUp, How the Minto Pyramid Principle can enhance your communication skills, https://www.betterup.com/blog/minto-pyramid",
          "Archbee, Book review: The Pyramid Principle, https://www.archbee.com/blog/book-review-the-pyramid-principle-logic-in-writing-and-thinking-by-barbara-minto",
          "Actionable Books, summary of The Pyramid Principle, https://actionablebooks.com/summaries/the-pyramid-principle",
          "Antoine Buteau, Lessons from Barbara Minto, https://www.antoinebuteau.com/lessons-from-barbara-minto/",
          "cafebedouin, Minto Pyramid Principle for writing (one-page summary), https://cafebedouin.org/2018/11/12/barbara-mintos-minto-pyramid-principle-for-writing/",
          "BYU Management Consulting course, assessments page, https://byu-strategy.github.io/management-consulting/00-assessments.html",
          "think-cell, Using the Pyramid Principle to build better PowerPoint presentations, https://www.thinkcell.com/en/resources/content-hub/using-the-pyramid-principle-to-build-better-powerpoint-presentations",
          "ThinkInsights, Pyramid Principle, https://thinkinsights.net/strategy/pyramid-principle",
          "Product Mindset newsletter, McKinsey's Pyramid Principle, https://productmindset.substack.com/p/mckinseys-pyramid-principle?open=false",
          "Leaders Loop, Structured communication: the Pyramid Principle, https://leadersloop.com/toolkit/structured-communication/",
          "Compiler's own synthesis for the application to client messages (no source discusses them)"
        ]
      },
      "source": "Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009)",
      "children": [
        {
          "type": "lesson",
          "id": "pyr-1",
          "title": "1. Answer first: why a pyramid",
          "file": "sections/soft-skills/lessons/pyr-1.html",
          "pip": "#b44f7a",
          "blurb": "Why readers need the main point first and how ideas form a pyramid.",
          "tags": [
            "writing"
          ],
          "anchors": [
            {
              "id": "pyr-1-sec1",
              "title": "Why the reader needs the answer first",
              "anchor": "sec1"
            },
            {
              "id": "pyr-1-sec2",
              "title": "What a pyramid is made of",
              "anchor": "sec2"
            },
            {
              "id": "pyr-1-sec3",
              "title": "The conversation between levels",
              "anchor": "sec3"
            },
            {
              "id": "pyr-1-sec4",
              "title": "Think bottom-up, write top-down",
              "anchor": "sec4"
            },
            {
              "id": "pyr-1-sec-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Teaches why top-down order helps readers (busy readers, reader memory limits, with the sources' disagreement on the number), the parts of a pyramid (governing thought, key line, summary ideas and the three rules), the question-and-answer dialogue between levels, and building bottom-up but presenting top-down, with a working pyramid builder, an answer-first skim demo and a pyramid walker. Rebuilt from about thirty compared sources and cited to the compiled study text."
            }
          ],
          "rebuild": {
            "brief": "Rebuild from the compiled study text and the sources in basis. Short and teaching-first, built from public sources that report on the book and not from its text; one collapsed 'How solid is this' note; interactive widgets as described in the history note; cite the study text with [[p. N]] markers and re-check each cited page if the study text is regenerated. If a copy of the book is supplied later, check quotations, names of patterns and page numbers against it.",
            "basis": [
              "Barbara Minto, The Minto Pyramid Principle (author's site), https://barbaraminto.com/concept",
              "McKinsey alumni profile of Minto and MECE, https://karriere.mckinsey.de/alumni/news-and-events/global-news/alumni-news/barbara-minto-mece-i-invented-it-so-i-get-to-say-how-to-pronounce-it",
              "Wikipedia, Barbara Minto, https://en.wikipedia.org/wiki/Barbara_Minto",
              "StrategyU, Structure your ideas: the Pyramid Principle, part 1, https://strategyu.co/structure-your-ideas-pyramid-principle-part-1/",
              "lethain.com, pyramid principle, https://lethain.com/pyramid-principle/",
              "Paul Rule, book summary of The Pyramid Principle, https://prule.github.io/pauls-blog/page/booksummaries/the-pyramid-principle/",
              "To Summarise, book summary of The Pyramid Principle, https://www.tosummarise.com/book-summary-the-pyramid-principle-by-barbara-minto/",
              "Sebastien Phlix, The Pyramid Principle book summary, https://www.sebastienphlix.com/book-summaries/minto-pyramid-principle",
              "Study notes on The Pyramid Principle, chapter 1, https://study-notes-dge.pages.dev/soft-skills/the-pyramid-principle/chapters/ch01-why-a-pyramid-structure",
              "SlideShare, The Pyramid Principle by Barbara Minto (slide summary), https://www.slideshare.net/slideshow/the-pyramid-principle-by-barbara-minto/6099582",
              "Wolfgang Gatterbauer, The Minto Pyramid Principle (university course slides), https://www.slideshare.net/slideshow/051104themintopyramidprinciplepdf/257526291",
              "Aibrary, podcast summary of The Pyramid Principle, https://www.aibrary.ai/podcasts/the-pyramid-principle/summary-the-pyramid-principle",
              "Study text compiled for this module (sections/soft-skills/readings/pyramid-study-text.pdf), which compares about thirty sources and marks each claim corroborated, mixed or single-source",
              "Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009), not available when built; check quotations and page numbers against it"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "pyr-2",
          "title": "2. Introductions: situation, complication, question",
          "file": "sections/soft-skills/lessons/pyr-2.html",
          "pip": "#b44f7a",
          "blurb": "How to open a document so the reader knows why the answer matters.",
          "tags": [
            "writing"
          ],
          "anchors": [
            {
              "id": "pyr-2-sec1",
              "title": "What an introduction is for",
              "anchor": "sec1"
            },
            {
              "id": "pyr-2-sec2",
              "title": "The complication sets the question",
              "anchor": "sec2"
            },
            {
              "id": "pyr-2-sec3",
              "title": "Rewrite a rambling status email",
              "anchor": "sec3"
            },
            {
              "id": "pyr-2-sec4",
              "title": "Common patterns",
              "anchor": "sec4"
            },
            {
              "id": "pyr-2-sec5",
              "title": "How long it should be",
              "anchor": "sec5"
            },
            {
              "id": "pyr-2-sec-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Teaches the situation-complication-question introduction (widely corroborated), how the complication decides the question, the two unconfirmed reports of introduction patterns, and the thinly sourced length guidance, with a working SCQ email rewriter. Rebuilt from compared sources and cited to the compiled study text."
            }
          ],
          "rebuild": {
            "brief": "Rebuild from the compiled study text and the sources in basis. Short and teaching-first, built from public sources that report on the book and not from its text; one collapsed 'How solid is this' note; interactive widgets as described in the history note; cite the study text with [[p. N]] markers and re-check each cited page if the study text is regenerated. If a copy of the book is supplied later, check quotations, names of patterns and page numbers against it.",
            "basis": [
              "Barbara Minto, The Minto Pyramid Principle (author's site), https://barbaraminto.com/concept",
              "lethain.com, pyramid principle, https://lethain.com/pyramid-principle/",
              "BetterUp, How the Minto Pyramid Principle can enhance your communication skills, https://www.betterup.com/blog/minto-pyramid",
              "Archbee, Book review: The Pyramid Principle, https://www.archbee.com/blog/book-review-the-pyramid-principle-logic-in-writing-and-thinking-by-barbara-minto",
              "Actionable Books, summary of The Pyramid Principle, https://actionablebooks.com/summaries/the-pyramid-principle",
              "To Summarise, book summary of The Pyramid Principle, https://www.tosummarise.com/book-summary-the-pyramid-principle-by-barbara-minto/",
              "Sebastien Phlix, The Pyramid Principle book summary, https://www.sebastienphlix.com/book-summaries/minto-pyramid-principle",
              "Antoine Buteau, Lessons from Barbara Minto, https://www.antoinebuteau.com/lessons-from-barbara-minto/",
              "cafebedouin, Minto Pyramid Principle for writing (one-page summary), https://cafebedouin.org/2018/11/12/barbara-mintos-minto-pyramid-principle-for-writing/",
              "SlideShare, The Pyramid Principle by Barbara Minto (slide summary), https://www.slideshare.net/slideshow/the-pyramid-principle-by-barbara-minto/6099582",
              "BYU Management Consulting course, assessments page, https://byu-strategy.github.io/management-consulting/00-assessments.html",
              "Aibrary, podcast summary of The Pyramid Principle, https://www.aibrary.ai/podcasts/the-pyramid-principle/summary-the-pyramid-principle",
              "think-cell, Using the Pyramid Principle to build better PowerPoint presentations, https://www.thinkcell.com/en/resources/content-hub/using-the-pyramid-principle-to-build-better-powerpoint-presentations",
              "Study text compiled for this module (sections/soft-skills/readings/pyramid-study-text.pdf), which compares about thirty sources and marks each claim corroborated, mixed or single-source",
              "Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009), not available when built; check quotations and page numbers against it"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "pyr-3",
          "title": "3. Deduction, induction and grouping",
          "file": "sections/soft-skills/lessons/pyr-3.html",
          "pip": "#b44f7a",
          "blurb": "The two kinds of logical relationship and how to keep groups clean.",
          "tags": [
            "writing"
          ],
          "anchors": [
            {
              "id": "pyr-3-sec1",
              "title": "Two directions of logic",
              "anchor": "sec1"
            },
            {
              "id": "pyr-3-sec2",
              "title": "Deduction and induction",
              "anchor": "sec2"
            },
            {
              "id": "pyr-3-sec3",
              "title": "Order tells the reader what kind of group it is",
              "anchor": "sec3"
            },
            {
              "id": "pyr-3-sec4",
              "title": "MECE: no overlaps, no gaps",
              "anchor": "sec4"
            },
            {
              "id": "pyr-3-sec5",
              "title": "Say what each group adds up to",
              "anchor": "sec5"
            },
            {
              "id": "pyr-3-sec-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Teaches vertical and horizontal logic, deductive chains versus inductive fans (including the sources' mixed reports on Minto's preference), the four orders (time, structure, degree and argument), and MECE with Minto's reported credit for the term, with a deduction-versus-induction demo, an ordering demo and a working grouping checker for overlaps and gaps. Rebuilt from compared sources and cited to the compiled study text."
            }
          ],
          "rebuild": {
            "brief": "Rebuild from the compiled study text and the sources in basis. Short and teaching-first, built from public sources that report on the book and not from its text; one collapsed 'How solid is this' note; interactive widgets as described in the history note; cite the study text with [[p. N]] markers and re-check each cited page if the study text is regenerated. If a copy of the book is supplied later, check quotations, names of patterns and page numbers against it.",
            "basis": [
              "McKinsey alumni profile of Minto and MECE, https://karriere.mckinsey.de/alumni/news-and-events/global-news/alumni-news/barbara-minto-mece-i-invented-it-so-i-get-to-say-how-to-pronounce-it",
              "Wikipedia, Barbara Minto, https://en.wikipedia.org/wiki/Barbara_Minto",
              "ThinkInsights, Pyramid Principle, https://thinkinsights.net/strategy/pyramid-principle",
              "Archbee, Book review: The Pyramid Principle, https://www.archbee.com/blog/book-review-the-pyramid-principle-logic-in-writing-and-thinking-by-barbara-minto",
              "Paul Rule, book summary of The Pyramid Principle, https://prule.github.io/pauls-blog/page/booksummaries/the-pyramid-principle/",
              "To Summarise, book summary of The Pyramid Principle, https://www.tosummarise.com/book-summary-the-pyramid-principle-by-barbara-minto/",
              "Sebastien Phlix, The Pyramid Principle book summary, https://www.sebastienphlix.com/book-summaries/minto-pyramid-principle",
              "Study notes on The Pyramid Principle, chapter 1, https://study-notes-dge.pages.dev/soft-skills/the-pyramid-principle/chapters/ch01-why-a-pyramid-structure",
              "SlideShare, The Pyramid Principle by Barbara Minto (slide summary), https://www.slideshare.net/slideshow/the-pyramid-principle-by-barbara-minto/6099582",
              "Wolfgang Gatterbauer, The Minto Pyramid Principle (university course slides), https://www.slideshare.net/slideshow/051104themintopyramidprinciplepdf/257526291",
              "Aibrary, podcast summary of The Pyramid Principle, https://www.aibrary.ai/podcasts/the-pyramid-principle/summary-the-pyramid-principle",
              "Product Mindset newsletter, McKinsey's Pyramid Principle, https://productmindset.substack.com/p/mckinseys-pyramid-principle?open=false",
              "Leaders Loop, Structured communication: the Pyramid Principle, https://leadersloop.com/toolkit/structured-communication/",
              "Study text compiled for this module (sections/soft-skills/readings/pyramid-study-text.pdf), which compares about thirty sources and marks each claim corroborated, mixed or single-source",
              "Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009), not available when built; check quotations and page numbers against it"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "pyr-4",
          "title": "4. Writing for clients",
          "file": "sections/soft-skills/lessons/pyr-4.html",
          "pip": "#b44f7a",
          "blurb": "Applying the pyramid to status updates, proposals, tickets and prompts.",
          "tags": [
            "writing"
          ],
          "anchors": [
            {
              "id": "pyr-4-sec1",
              "title": "The pyramid in thirty seconds",
              "anchor": "sec1"
            },
            {
              "id": "pyr-4-sec2",
              "title": "Five message types, before and after",
              "anchor": "sec2"
            },
            {
              "id": "pyr-4-sec3",
              "title": "Draft one yourself",
              "anchor": "sec3"
            },
            {
              "id": "pyr-4-sec4",
              "title": "A check before you send",
              "anchor": "sec4"
            },
            {
              "id": "pyr-4-sec-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Applies the method to status updates, change requests, proposals, tickets and handoff notes, and prompts for agents, with before-and-after examples, a status-update builder with mechanical checks and a pre-send checklist. Mostly the compiler's own synthesis, labelled as such, resting on the compared sources for the method."
            }
          ],
          "rebuild": {
            "brief": "Rebuild from the compiled study text and the sources in basis. Short and teaching-first, built from public sources that report on the book and not from its text; one collapsed 'How solid is this' note; interactive widgets as described in the history note; cite the study text with [[p. N]] markers and re-check each cited page if the study text is regenerated. If a copy of the book is supplied later, check quotations, names of patterns and page numbers against it.",
            "basis": [
              "Barbara Minto, The Minto Pyramid Principle (author's site), https://barbaraminto.com/concept",
              "lethain.com, pyramid principle, https://lethain.com/pyramid-principle/",
              "BetterUp, How the Minto Pyramid Principle can enhance your communication skills, https://www.betterup.com/blog/minto-pyramid",
              "think-cell, Using the Pyramid Principle to build better PowerPoint presentations, https://www.thinkcell.com/en/resources/content-hub/using-the-pyramid-principle-to-build-better-powerpoint-presentations",
              "Leaders Loop, Structured communication: the Pyramid Principle, https://leadersloop.com/toolkit/structured-communication/",
              "Study text compiled for this module (sections/soft-skills/readings/pyramid-study-text.pdf), which compares about thirty sources and marks each claim corroborated, mixed or single-source",
              "Compiler's own synthesis for the application to client messages (no source discusses them)",
              "Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009), not available when built; check quotations and page numbers against it"
            ]
          },
          "standard": "v1"
        }
      ],
      "readings": [
        {
          "id": "pyramid-study-text",
          "kind": "pdf",
          "tab": "Study text",
          "title": "Study text: The Pyramid Principle (compiled from public sources)",
          "file": "sections/soft-skills/readings/pyramid-study-text.pdf",
          "credit": "Compiled 2026-12-01 by comparing about thirty public sources that report on the book (author's site, a McKinsey alumni profile, reviews and summaries, readers' notes, slide decks, a course page, a podcast summary, practitioner guides); it marks each claim corroborated, mixed or single-source. It is not the book, it paraphrases rather than quotes, and its printed page numbers equal this file's pages."
        }
      ]
    },
    {
      "type": "group",
      "kind": "module",
      "label": "MODULE",
      "id": "mis",
      "title": "Module: Make It Stick",
      "summary": "What cognitive science says about learning that lasts: retrieval practice, spacing, interleaving and desirable difficulties, and how to use them.",
      "home": "shared/outline.html?id=mis",
      "pip": "#2f6e8a",
      "standard": "v1",
      "dates": {
        "created": "2026-12-01",
        "updated": "2026-12-01",
        "verified": "2026-12-01"
      },
      "history": [
        {
          "date": "2026-12-01",
          "note": "Planned: a 4-lesson module with its free text attached as a reading"
        },
        {
          "date": "2026-12-01",
          "note": "Built all 4 lessons with a compiled study text as the module's reading"
        },
        {
          "date": "2026-12-01",
          "note": "Rebuilt the study text from many independent reports on the book (reviews, talks, blogs, study guides, papers), with a claim-by-source table, and updated every lesson to match"
        }
      ],
      "rebuild": {
        "brief": "Module of 4 lessons built from a study text compiled from many independent public reports on the book (not the book itself). Lessons cite the study text with [[p. N]] markers.",
        "basis": [
          "Dunlosky, Rawson, Marsh, Nathan and Willingham (2013), Improving Students' Learning With Effective Learning Techniques, Psychological Science in the Public Interest 14(1), 4-58: the attached PDF, sections/soft-skills/readings/dunlosky-2013.pdf (read directly)",
          "Compiled study text for this module (compiled 2026-12-01 from the sources below; not the book): sections/soft-skills/readings/mis-study-text.pdf",
          "Reports on the book (each read via the fetch tool, 2026-12-01): companion site https://www.retrievalpractice.org/make-it-stick and https://www.retrievalpractice.org/gallery-make-it-stick; authors' published end notes https://makeitstick.com/_files/ugd/99359a_b68cc695ab0b42cbaea9e8afe6d7e282.pdf; WashU news https://source.washu.edu/2014/04/science-of-learning-book-offers-tips-to-make-it-stick/; Cult of Pedagogy episode 21 https://www.cultofpedagogy.com/episode-21/; Art of Manliness episode 385 https://www.artofmanliness.com/character/self-improvement/podcast-385-make-stick/; Times Higher Education review https://www.timeshighereducation.com/node/120878; Sleister review, J Microbiol Biol Educ 2014 https://pmc.ncbi.nlm.nih.gov/articles/PMC4278520; Warren review, Education Review 2016 https://edrev.asu.edu/index.php/ER/article/view/1970; Touro CETL https://www.touro.edu/departments/cetl/resources/workshops/list/make-it-stick-action-plan.php; Albany CATLOE https://www.albany.edu/teaching-and-learning/teaching-resources/how-make-lesson-stick; Eton CIRL blog https://cirl.etoncollege.com/?p=1136; Adil Shamim notes https://adilshamim8.github.io/books/Learn_Anything/make-it-stick.html; Shortform preview https://www.shortform.com/pdf/make-it-stick-pdf-peter-c-brown-henry-roediger-mark-mcdaniel; getAbstract https://getabstract.com/free-summaries/direct/23200; Wabash Center https://wabashcenter.wabash.edu/resources/scholarship/make-it-stick-the-science-of-successful-learning; RESOLVE 2016 outline https://rsrg.resolve.isense-fau.org/research/resolve_ws/RESOLVE-2016/talks/Hollingsworth.pdf",
          "Brown, Roediger and McDaniel, Make It Stick: The Science of Successful Learning (Belknap Press of Harvard University Press, 2014): NOT read; check book-specific claims against it",
          "Roediger and Karpicke (2006), Test-enhanced learning (full text): https://psychology.ecu.edu/wp-content/pv-uploads/sites/216/2019/03/Roediger-Karpicke-2006.pdf",
          "Dunlosky review DOI: https://doi.org/10.1177/1529100612453266",
          "Roediger and Karpicke (2006) (full text): https://psychology.ecu.edu/wp-content/pv-uploads/sites/216/2019/03/Roediger-Karpicke-2006.pdf",
          "Kornell and Bjork (2008), spacing and induction (full text): https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/07/Kornell_Bjork_2008_PsychScience.pdf",
          "Karpicke and Smith (2012), retrieval versus elaborative encoding (full text): https://learninglab.psych.purdue.edu/downloads/2012/2012_Karpicke_Smith_JML.pdf",
          "Murre and Dros (2015), replication of Ebbinghaus' forgetting curve (abstract only): https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0120644",
          "Bjork and Bjork (2011), Making things hard on yourself, but in a good way (full text): https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/04/EBjork_RBjork_2011.pdf",
          "Pashler, McDaniel, Rohrer and Bjork (2008), learning styles (abstract only): https://digitalcommons.usf.edu/psy_facpub/1765",
          "Sisk et al. (2018), growth mind-set meta-analyses (read in large part): https://hhs.purdue.edu/skill-learning-and-performance-lab/wp-content/uploads/sites/43/2024/08/sisk-et-al-2018-to-what-extent-and-under-which-circumstances-are-growth-mind-sets-important-to-academic-achievement-two.pdf",
          "Yeager et al. (2019), national growth-mindset experiment (text via Europe PMC): https://pmc.ncbi.nlm.nih.gov/articles/PMC6786290/",
          "Macnamara and Burgoyne (2023), mindset interventions review (preprint abstract): https://artscimedia.case.edu/wp-content/uploads/sites/141/2022/11/15112145/Macnamara-Burgoyne-2022-Preprint.pdf",
          "docs/HUB-STRUCTURE.md (the hub's features), read 2026-12-01",
          "The Learning Scientists, six-strategy materials: https://www.learningscientists.org/downloadable-materials",
          "Bjork and Bjork (2011) (full text): https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/04/EBjork_RBjork_2011.pdf"
        ]
      },
      "source": "Brown, Roediger and McDaniel, Make It Stick: The Science of Successful Learning (Harvard University Press, 2014); Dunlosky et al., 2013",
      "children": [
        {
          "type": "lesson",
          "id": "mis-1",
          "title": "1. Why learning feels wrong",
          "file": "sections/soft-skills/lessons/mis-1.html",
          "pip": "#2f6e8a",
          "blurb": "The illusion of knowing, and why rereading and highlighting mislead.",
          "tags": [
            "learning"
          ],
          "anchors": [
            {
              "id": "mis1-sec1",
              "title": "The feeling of knowing",
              "anchor": "sec1"
            },
            {
              "id": "mis1-sec2",
              "title": "Learning is not performance",
              "anchor": "sec2"
            },
            {
              "id": "mis1-sec3",
              "title": "What the review ranks highest and lowest",
              "anchor": "sec3"
            },
            {
              "id": "mis1-sec4",
              "title": "Rereading and highlighting up close",
              "anchor": "sec4"
            },
            {
              "id": "mis1-sec-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Rebuilt from sixteen independent reports on the book plus the Dunlosky review: teaches the illusion of knowing (fluency versus recall), why practice performance is a poor guide to learning, and the Dunlosky review's low, moderate and high ratings of ten study techniques, with a rating-guess widget, a practice-versus-later chart and a highlighting exercise."
            }
          ],
          "rebuild": {
            "brief": "A short lesson on why learning feels wrong: fluency and the illusion of knowing, learning versus performance (blocked versus interleaved results), the ten Dunlosky et al. (2013) techniques and their ratings, and a close look at rereading and highlighting. Cites the attached review and the compiled study text; Make It Stick is described only from public summaries.",
            "basis": [
              "Dunlosky, Rawson, Marsh, Nathan and Willingham (2013), Improving Students' Learning With Effective Learning Techniques, Psychological Science in the Public Interest 14(1), 4-58: the attached PDF, sections/soft-skills/readings/dunlosky-2013.pdf (read directly)",
              "Compiled study text for this module (compiled 2026-12-01 from the sources below; not the book): sections/soft-skills/readings/mis-study-text.pdf",
              "Reports on the book (each read via the fetch tool, 2026-12-01): companion site https://www.retrievalpractice.org/make-it-stick and https://www.retrievalpractice.org/gallery-make-it-stick; authors' published end notes https://makeitstick.com/_files/ugd/99359a_b68cc695ab0b42cbaea9e8afe6d7e282.pdf; WashU news https://source.washu.edu/2014/04/science-of-learning-book-offers-tips-to-make-it-stick/; Cult of Pedagogy episode 21 https://www.cultofpedagogy.com/episode-21/; Art of Manliness episode 385 https://www.artofmanliness.com/character/self-improvement/podcast-385-make-stick/; Times Higher Education review https://www.timeshighereducation.com/node/120878; Sleister review, J Microbiol Biol Educ 2014 https://pmc.ncbi.nlm.nih.gov/articles/PMC4278520; Warren review, Education Review 2016 https://edrev.asu.edu/index.php/ER/article/view/1970; Touro CETL https://www.touro.edu/departments/cetl/resources/workshops/list/make-it-stick-action-plan.php; Albany CATLOE https://www.albany.edu/teaching-and-learning/teaching-resources/how-make-lesson-stick; Eton CIRL blog https://cirl.etoncollege.com/?p=1136; Adil Shamim notes https://adilshamim8.github.io/books/Learn_Anything/make-it-stick.html; Shortform preview https://www.shortform.com/pdf/make-it-stick-pdf-peter-c-brown-henry-roediger-mark-mcdaniel; getAbstract https://getabstract.com/free-summaries/direct/23200; Wabash Center https://wabashcenter.wabash.edu/resources/scholarship/make-it-stick-the-science-of-successful-learning; RESOLVE 2016 outline https://rsrg.resolve.isense-fau.org/research/resolve_ws/RESOLVE-2016/talks/Hollingsworth.pdf",
              "Brown, Roediger and McDaniel, Make It Stick: The Science of Successful Learning (Belknap Press of Harvard University Press, 2014): NOT read; check book-specific claims against it",
              "Roediger and Karpicke (2006), Test-enhanced learning (full text): https://psychology.ecu.edu/wp-content/pv-uploads/sites/216/2019/03/Roediger-Karpicke-2006.pdf",
              "Dunlosky review DOI: https://doi.org/10.1177/1529100612453266"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "mis-2",
          "title": "2. Retrieval, spacing and interleaving",
          "file": "sections/soft-skills/lessons/mis-2.html",
          "pip": "#2f6e8a",
          "blurb": "The three practices with the strongest evidence and how to use them.",
          "tags": [
            "learning"
          ],
          "anchors": [
            {
              "id": "mis2-sec1",
              "title": "Retrieval practice",
              "anchor": "sec1"
            },
            {
              "id": "mis2-sec2",
              "title": "Spacing",
              "anchor": "sec2"
            },
            {
              "id": "mis2-sec3",
              "title": "Interleaving",
              "anchor": "sec3"
            },
            {
              "id": "mis2-sec4",
              "title": "How the three fit together",
              "anchor": "sec4"
            },
            {
              "id": "mis2-sec-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Rebuilt from sixteen independent reports on the book plus the Dunlosky review: teaches retrieval practice, spacing and interleaving from the Dunlosky review, with a working spacing planner (10 to 20 percent lag rule of thumb plus a toy memory model labelled illustrative), retrieval-versus-restudy results and a blocked versus interleaved sequence builder."
            }
          ],
          "rebuild": {
            "brief": "A short lesson on practice testing, distributed practice and interleaved practice as rated by Dunlosky et al. (2013): the evidence, the explanations, the practical details, a spacing scheduler using the review's 10 to 20 percent rule of thumb, and how the three combine. The memory curve is a toy model, not a finding.",
            "basis": [
              "Dunlosky, Rawson, Marsh, Nathan and Willingham (2013), Improving Students' Learning With Effective Learning Techniques, Psychological Science in the Public Interest 14(1), 4-58: the attached PDF, sections/soft-skills/readings/dunlosky-2013.pdf (read directly)",
              "Compiled study text for this module (compiled 2026-12-01 from the sources below; not the book): sections/soft-skills/readings/mis-study-text.pdf",
              "Reports on the book (each read via the fetch tool, 2026-12-01): companion site https://www.retrievalpractice.org/make-it-stick and https://www.retrievalpractice.org/gallery-make-it-stick; authors' published end notes https://makeitstick.com/_files/ugd/99359a_b68cc695ab0b42cbaea9e8afe6d7e282.pdf; WashU news https://source.washu.edu/2014/04/science-of-learning-book-offers-tips-to-make-it-stick/; Cult of Pedagogy episode 21 https://www.cultofpedagogy.com/episode-21/; Art of Manliness episode 385 https://www.artofmanliness.com/character/self-improvement/podcast-385-make-stick/; Times Higher Education review https://www.timeshighereducation.com/node/120878; Sleister review, J Microbiol Biol Educ 2014 https://pmc.ncbi.nlm.nih.gov/articles/PMC4278520; Warren review, Education Review 2016 https://edrev.asu.edu/index.php/ER/article/view/1970; Touro CETL https://www.touro.edu/departments/cetl/resources/workshops/list/make-it-stick-action-plan.php; Albany CATLOE https://www.albany.edu/teaching-and-learning/teaching-resources/how-make-lesson-stick; Eton CIRL blog https://cirl.etoncollege.com/?p=1136; Adil Shamim notes https://adilshamim8.github.io/books/Learn_Anything/make-it-stick.html; Shortform preview https://www.shortform.com/pdf/make-it-stick-pdf-peter-c-brown-henry-roediger-mark-mcdaniel; getAbstract https://getabstract.com/free-summaries/direct/23200; Wabash Center https://wabashcenter.wabash.edu/resources/scholarship/make-it-stick-the-science-of-successful-learning; RESOLVE 2016 outline https://rsrg.resolve.isense-fau.org/research/resolve_ws/RESOLVE-2016/talks/Hollingsworth.pdf",
              "Brown, Roediger and McDaniel, Make It Stick: The Science of Successful Learning (Belknap Press of Harvard University Press, 2014): NOT read; check book-specific claims against it",
              "Roediger and Karpicke (2006) (full text): https://psychology.ecu.edu/wp-content/pv-uploads/sites/216/2019/03/Roediger-Karpicke-2006.pdf",
              "Kornell and Bjork (2008), spacing and induction (full text): https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/07/Kornell_Bjork_2008_PsychScience.pdf",
              "Karpicke and Smith (2012), retrieval versus elaborative encoding (full text): https://learninglab.psych.purdue.edu/downloads/2012/2012_Karpicke_Smith_JML.pdf",
              "Murre and Dros (2015), replication of Ebbinghaus' forgetting curve (abstract only): https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0120644"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "mis-3",
          "title": "3. Desirable difficulties and calibration",
          "file": "sections/soft-skills/lessons/mis-3.html",
          "pip": "#2f6e8a",
          "blurb": "Generation, elaboration, reflection and knowing what you know.",
          "tags": [
            "learning"
          ],
          "anchors": [
            {
              "id": "mis3-sec1",
              "title": "Which difficulties are desirable",
              "anchor": "sec1"
            },
            {
              "id": "mis3-sec2",
              "title": "Generation, elaboration and reflection",
              "anchor": "sec2"
            },
            {
              "id": "mis3-sec3",
              "title": "Calibration: knowing what you know",
              "anchor": "sec3"
            },
            {
              "id": "mis3-sec4",
              "title": "Learning styles and mindset, with later evidence",
              "anchor": "sec4"
            },
            {
              "id": "mis3-sec-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Rebuilt from sixteen independent reports on the book plus the Dunlosky review: teaches what makes a difficulty desirable, generation, elaborative interrogation and self-explanation, calibration and illusions of competence (with a working eight-question calibration check), and what later research says about learning styles and growth mindset."
            }
          ],
          "rebuild": {
            "brief": "A short lesson on desirable difficulties (Bjork), generation and elaboration from Dunlosky et al. (2013), reflection (flagged as unverified against the book), calibration with a confidence-versus-accuracy check, and the later evidence on learning styles and growth mindset (Pashler et al. 2008; Sisk et al. 2018; Yeager et al. 2019; Macnamara and Burgoyne 2023).",
            "basis": [
              "Dunlosky, Rawson, Marsh, Nathan and Willingham (2013), Improving Students' Learning With Effective Learning Techniques, Psychological Science in the Public Interest 14(1), 4-58: the attached PDF, sections/soft-skills/readings/dunlosky-2013.pdf (read directly)",
              "Compiled study text for this module (compiled 2026-12-01 from the sources below; not the book): sections/soft-skills/readings/mis-study-text.pdf",
              "Reports on the book (each read via the fetch tool, 2026-12-01): companion site https://www.retrievalpractice.org/make-it-stick and https://www.retrievalpractice.org/gallery-make-it-stick; authors' published end notes https://makeitstick.com/_files/ugd/99359a_b68cc695ab0b42cbaea9e8afe6d7e282.pdf; WashU news https://source.washu.edu/2014/04/science-of-learning-book-offers-tips-to-make-it-stick/; Cult of Pedagogy episode 21 https://www.cultofpedagogy.com/episode-21/; Art of Manliness episode 385 https://www.artofmanliness.com/character/self-improvement/podcast-385-make-stick/; Times Higher Education review https://www.timeshighereducation.com/node/120878; Sleister review, J Microbiol Biol Educ 2014 https://pmc.ncbi.nlm.nih.gov/articles/PMC4278520; Warren review, Education Review 2016 https://edrev.asu.edu/index.php/ER/article/view/1970; Touro CETL https://www.touro.edu/departments/cetl/resources/workshops/list/make-it-stick-action-plan.php; Albany CATLOE https://www.albany.edu/teaching-and-learning/teaching-resources/how-make-lesson-stick; Eton CIRL blog https://cirl.etoncollege.com/?p=1136; Adil Shamim notes https://adilshamim8.github.io/books/Learn_Anything/make-it-stick.html; Shortform preview https://www.shortform.com/pdf/make-it-stick-pdf-peter-c-brown-henry-roediger-mark-mcdaniel; getAbstract https://getabstract.com/free-summaries/direct/23200; Wabash Center https://wabashcenter.wabash.edu/resources/scholarship/make-it-stick-the-science-of-successful-learning; RESOLVE 2016 outline https://rsrg.resolve.isense-fau.org/research/resolve_ws/RESOLVE-2016/talks/Hollingsworth.pdf",
              "Brown, Roediger and McDaniel, Make It Stick: The Science of Successful Learning (Belknap Press of Harvard University Press, 2014): NOT read; check book-specific claims against it",
              "Bjork and Bjork (2011), Making things hard on yourself, but in a good way (full text): https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/04/EBjork_RBjork_2011.pdf",
              "Pashler, McDaniel, Rohrer and Bjork (2008), learning styles (abstract only): https://digitalcommons.usf.edu/psy_facpub/1765",
              "Sisk et al. (2018), growth mind-set meta-analyses (read in large part): https://hhs.purdue.edu/skill-learning-and-performance-lab/wp-content/uploads/sites/43/2024/08/sisk-et-al-2018-to-what-extent-and-under-which-circumstances-are-growth-mind-sets-important-to-academic-achievement-two.pdf",
              "Yeager et al. (2019), national growth-mindset experiment (text via Europe PMC): https://pmc.ncbi.nlm.nih.gov/articles/PMC6786290/",
              "Macnamara and Burgoyne (2023), mindset interventions review (preprint abstract): https://artscimedia.case.edu/wp-content/uploads/sites/141/2022/11/15112145/Macnamara-Burgoyne-2022-Preprint.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "mis-4",
          "title": "4. Applying it to this hub and new tech",
          "file": "sections/soft-skills/lessons/mis-4.html",
          "pip": "#2f6e8a",
          "blurb": "Using the research to learn technical topics and to improve how the hub teaches.",
          "tags": [
            "learning"
          ],
          "anchors": [
            {
              "id": "mis4-sec1",
              "title": "From techniques to habits",
              "anchor": "sec1"
            },
            {
              "id": "mis4-sec2",
              "title": "A routine for a new technology",
              "anchor": "sec2"
            },
            {
              "id": "mis4-sec3",
              "title": "The hub through this lens",
              "anchor": "sec3"
            },
            {
              "id": "mis4-sec4",
              "title": "Highlights versus retrieval",
              "anchor": "sec4"
            },
            {
              "id": "mis4-sec-src",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-12-01",
            "updated": "2026-12-01",
            "verified": "2026-12-01"
          },
          "history": [
            {
              "date": "2026-12-01",
              "note": "Applies the module to learning a new technology and to the hub itself: a study-plan builder with recall, spacing and mixed sets, a map of hub features to the research, and a tool that turns highlights into retrieval prompts. Largely the author's own synthesis; cites the study text for the habits."
            }
          ],
          "rebuild": {
            "brief": "A short applied lesson, largely synthesis: techniques turned into habits, a plan builder for a sample technology (Git, SQL, Docker, a UI framework), the hub's features (from docs/HUB-STRUCTURE.md) mapped against the review, and highlights versus retrieval. Plans and feature mapping are the author's own; the hub's features may change.",
            "basis": [
              "Dunlosky, Rawson, Marsh, Nathan and Willingham (2013), Improving Students' Learning With Effective Learning Techniques, Psychological Science in the Public Interest 14(1), 4-58: the attached PDF, sections/soft-skills/readings/dunlosky-2013.pdf (read directly)",
              "Compiled study text for this module (compiled 2026-12-01 from the sources below; not the book): sections/soft-skills/readings/mis-study-text.pdf",
              "Reports on the book (each read via the fetch tool, 2026-12-01): companion site https://www.retrievalpractice.org/make-it-stick and https://www.retrievalpractice.org/gallery-make-it-stick; authors' published end notes https://makeitstick.com/_files/ugd/99359a_b68cc695ab0b42cbaea9e8afe6d7e282.pdf; WashU news https://source.washu.edu/2014/04/science-of-learning-book-offers-tips-to-make-it-stick/; Cult of Pedagogy episode 21 https://www.cultofpedagogy.com/episode-21/; Art of Manliness episode 385 https://www.artofmanliness.com/character/self-improvement/podcast-385-make-stick/; Times Higher Education review https://www.timeshighereducation.com/node/120878; Sleister review, J Microbiol Biol Educ 2014 https://pmc.ncbi.nlm.nih.gov/articles/PMC4278520; Warren review, Education Review 2016 https://edrev.asu.edu/index.php/ER/article/view/1970; Touro CETL https://www.touro.edu/departments/cetl/resources/workshops/list/make-it-stick-action-plan.php; Albany CATLOE https://www.albany.edu/teaching-and-learning/teaching-resources/how-make-lesson-stick; Eton CIRL blog https://cirl.etoncollege.com/?p=1136; Adil Shamim notes https://adilshamim8.github.io/books/Learn_Anything/make-it-stick.html; Shortform preview https://www.shortform.com/pdf/make-it-stick-pdf-peter-c-brown-henry-roediger-mark-mcdaniel; getAbstract https://getabstract.com/free-summaries/direct/23200; Wabash Center https://wabashcenter.wabash.edu/resources/scholarship/make-it-stick-the-science-of-successful-learning; RESOLVE 2016 outline https://rsrg.resolve.isense-fau.org/research/resolve_ws/RESOLVE-2016/talks/Hollingsworth.pdf",
              "Brown, Roediger and McDaniel, Make It Stick: The Science of Successful Learning (Belknap Press of Harvard University Press, 2014): NOT read; check book-specific claims against it",
              "docs/HUB-STRUCTURE.md (the hub's features), read 2026-12-01",
              "The Learning Scientists, six-strategy materials: https://www.learningscientists.org/downloadable-materials",
              "Bjork and Bjork (2011) (full text): https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/04/EBjork_RBjork_2011.pdf"
            ]
          },
          "standard": "v1"
        }
      ],
      "readings": [
        {
          "id": "dunlosky-2013",
          "kind": "pdf",
          "tab": "The review",
          "title": "Dunlosky et al. (2013): Improving Students' Learning With Effective Learning Techniques",
          "file": "sections/soft-skills/readings/dunlosky-2013.pdf",
          "url": "https://doi.org/10.1177/1529100612453266",
          "credit": "John Dunlosky, Katherine A. Rawson, Elizabeth J. Marsh, Mitchell J. Nathan and Daniel T. Willingham, Psychological Science in the Public Interest 14(1), 2013, pp. 4-58 (55 pages). Page numbers are the journal's printed pages (4-58); the file's own page 1 is printed page 4. Copyright remains with the authors and publisher.",
          "pageMap": {
            "offset": -3
          }
        },
        {
          "id": "mis-study-text",
          "kind": "pdf",
          "tab": "Study text",
          "title": "Study text: Make It Stick (compiled from public sources)",
          "file": "sections/soft-skills/readings/mis-study-text.pdf",
          "credit": "Compiled 2026-12-01 from sixteen independent public reports on the book (reviews, interviews, teaching-centre guides, notes, summaries and the authors' published end notes), the Dunlosky et al. 2013 review and primary papers, all listed in the file. Not the book and not a reproduction of it; paraphrased, with almost nothing quoted. Page numbers are this file's pages."
        }
      ]
    }
  ]
});

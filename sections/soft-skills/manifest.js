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
      "Book and framework studies on professional relationships"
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
    }
  ]
});

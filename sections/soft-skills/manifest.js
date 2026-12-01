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
        }
      ],
      "rebuild": {
        "brief": "Module of 5 lessons built in order from Tanya Reilly, The Staff Engineer's Path (O'Reilly, 2022). Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
        "basis": [
          "Tanya Reilly, The Staff Engineer's Path (O'Reilly, 2022)"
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
          "plan": {
            "goals": [
              "Describe the pillars: big-picture thinking, project execution, levelling up others",
              "Use the locator, topographical and treasure maps",
              "Clarify your own role and scope"
            ],
            "concepts": [
              "Staff+ roles and archetypes",
              "Big-picture thinking, execution, levelling up",
              "The locator map: where you are",
              "The topographical map: the terrain and politics",
              "The treasure map: where you're going"
            ],
            "takeaways": [
              "Technical leadership is mostly about context",
              "Know your scope before you choose your work"
            ],
            "connections": [
              "Opens the module",
              "Pairs with The Trusted Advisor"
            ],
            "build": "Three interactive maps of a sample agency: place teams, shortcuts and goals",
            "notes": [
              "Part I, chapters 1 and 2."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=sep-1",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
            "basis": [
              "Tanya Reilly, The Staff Engineer's Path (O'Reilly, 2022)"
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
          "plan": {
            "goals": [
              "Tell a vision from a strategy",
              "Run the process: approach, write, gain consensus, launch",
              "Recognise when one is not needed"
            ],
            "concepts": [
              "Technical vision versus strategy",
              "Diagnosis, guiding policy, coherent actions",
              "Building consensus and sponsorship",
              "Making it real"
            ],
            "takeaways": [
              "A strategy is a diagnosis plus choices",
              "Consensus is built before the document, not after"
            ],
            "connections": [
              "Builds on 1",
              "Relates to The Pyramid Principle"
            ],
            "build": "A strategy builder: assemble a diagnosis, guiding policy and actions for a sample problem",
            "notes": [
              "Part I, chapter 3."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=sep-2",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
            "basis": [
              "Tanya Reilly, The Staff Engineer's Path (O'Reilly, 2022)"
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
          "plan": {
            "goals": [
              "Weigh energy, credibility, social capital, skills and quality of life",
              "Choose high-leverage work",
              "Say no well"
            ],
            "concepts": [
              "Time and energy as resources",
              "Credibility and social capital",
              "Glue work and its risks",
              "Choosing projects: what's important, what needs you"
            ],
            "takeaways": [
              "You can't do everything; choose on purpose",
              "Invisible glue work needs to be made visible"
            ],
            "connections": [
              "Builds on 1 and 2"
            ],
            "build": "A weekly budget: allocate time across projects and see the effect on energy and credibility",
            "notes": [
              "Part II, chapter 4."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=sep-3",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
            "basis": [
              "Tanya Reilly, The Staff Engineer's Path (O'Reilly, 2022)"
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
          "plan": {
            "goals": [
              "Kick off a big project: scope, roles, design docs",
              "Drive it through ambiguity and stalls",
              "Decide when and how to stop"
            ],
            "concepts": [
              "The start of a project: the overwhelm",
              "Design docs and RFCs",
              "Driving: unsticking stalled work",
              "Why projects stall",
              "Stopping, handing off, celebrating"
            ],
            "takeaways": [
              "Clarity at the start saves months later",
              "Stopping a project well is a skill"
            ],
            "connections": [
              "Builds on 3",
              "Pairs with Shape Up (circuit breaker)"
            ],
            "build": "A stalled-project clinic: diagnose why a sample project stalled and pick the move",
            "notes": [
              "Part II, chapters 5 and 6."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=sep-4",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
            "basis": [
              "Tanya Reilly, The Staff Engineer's Path (O'Reilly, 2022)"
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
          "plan": {
            "goals": [
              "Be a role model",
              "Give advice, teach and set guardrails",
              "Plan your next step"
            ],
            "concepts": [
              "Good influence at scale",
              "Mentoring, sponsoring, coaching",
              "Code review and design review as teaching",
              "Guardrails and catching mistakes",
              "The next level"
            ],
            "takeaways": [
              "Your example sets the standard more than your advice",
              "Raising others is part of the job"
            ],
            "connections": [
              "Builds on 1 to 4",
              "Pairs with Psychological safety"
            ],
            "build": "A scenario deck: choose mentoring, coaching or sponsoring for each situation",
            "notes": [
              "Part III, chapters 7 to 9."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=sep-5",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
            "basis": [
              "Tanya Reilly, The Staff Engineer's Path (O'Reilly, 2022)"
            ]
          },
          "standard": "v1"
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
        }
      ],
      "rebuild": {
        "brief": "Module of 5 lessons built in order from Roger Fisher, William Ury and Bruce Patton, Getting to Yes, 3rd edition (Penguin, 2011). Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
        "basis": [
          "Roger Fisher, William Ury and Bruce Patton, Getting to Yes, 3rd edition (Penguin, 2011)"
        ]
      },
      "source": "Roger Fisher, William Ury and Bruce Patton, Getting to Yes, 3rd edition (Penguin, 2011)",
      "children": [
        {
          "type": "lesson",
          "id": "gty-1",
          "title": "1. Why positional bargaining fails",
          "pip": "#4f8ab4",
          "blurb": "The trouble with haggling over positions, and the alternative.",
          "tags": [
            "negotiation"
          ],
          "plan": {
            "goals": [
              "Explain the costs of positional bargaining",
              "Contrast soft, hard and principled negotiation"
            ],
            "concepts": [
              "Positional bargaining",
              "Soft versus hard negotiators",
              "Principled negotiation and its four points",
              "Wise agreement, efficiency, relationship"
            ],
            "takeaways": [
              "Arguing over positions locks people in",
              "Be soft on people, hard on the problem"
            ],
            "connections": [
              "Opens the module",
              "Pairs with The Trusted Advisor"
            ],
            "build": "A haggling replay: follow a positional exchange and see where value is lost",
            "notes": [
              "Chapter 1."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=gty-1",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
            "basis": [
              "Roger Fisher, William Ury and Bruce Patton, Getting to Yes, 3rd edition (Penguin, 2011)"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "gty-2",
          "title": "2. Separate the people from the problem, focus on interests",
          "pip": "#4f8ab4",
          "blurb": "Dealing with perception, emotion and communication, and finding interests behind positions.",
          "tags": [
            "negotiation"
          ],
          "plan": {
            "goals": [
              "Handle perception, emotion and communication",
              "Uncover interests behind positions"
            ],
            "concepts": [
              "Perception, emotion, communication",
              "Interests versus positions",
              "Asking why and why not",
              "Multiple interests; basic human needs"
            ],
            "takeaways": [
              "Behind opposed positions lie shared and compatible interests"
            ],
            "connections": [
              "Builds on 1"
            ],
            "build": "An interest finder: for a client demand, peel back the position to its interests",
            "notes": [
              "Chapters 2 and 3."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=gty-2",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
            "basis": [
              "Roger Fisher, William Ury and Bruce Patton, Getting to Yes, 3rd edition (Penguin, 2011)"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "gty-3",
          "title": "3. Invent options and insist on objective criteria",
          "pip": "#4f8ab4",
          "blurb": "Generating options for mutual gain and deciding on fair standards.",
          "tags": [
            "negotiation"
          ],
          "plan": {
            "goals": [
              "Run a brainstorm that separates inventing from deciding",
              "Use objective criteria and fair procedures"
            ],
            "concepts": [
              "Obstacles to inventing options",
              "Broadening options, dovetailing differing interests",
              "Objective criteria and fair procedures",
              "Framing each issue as a joint search"
            ],
            "takeaways": [
              "Invent first, judge later",
              "Yield to principle, not pressure"
            ],
            "connections": [
              "Builds on 2"
            ],
            "build": "An options board: generate options for a scope dispute and test them against criteria",
            "notes": [
              "Chapters 4 and 5."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=gty-3",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
            "basis": [
              "Roger Fisher, William Ury and Bruce Patton, Getting to Yes, 3rd edition (Penguin, 2011)"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "gty-4",
          "title": "4. BATNA and difficult counterparts",
          "pip": "#4f8ab4",
          "blurb": "Your best alternative to a negotiated agreement, and what to do when the other side is stronger or won't play.",
          "tags": [
            "negotiation"
          ],
          "plan": {
            "goals": [
              "Develop your BATNA",
              "Use negotiation jujitsu",
              "Respond to dirty tricks"
            ],
            "concepts": [
              "BATNA and the bottom line",
              "Negotiation jujitsu and the one-text procedure",
              "Dirty tricks: deception, pressure, positional tactics"
            ],
            "takeaways": [
              "Your power is your alternative",
              "Don't attack their position; look behind it"
            ],
            "connections": [
              "Builds on 3"
            ],
            "build": "A BATNA calculator: compare an offer against your walk-away options",
            "notes": [
              "Chapters 6 to 8."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=gty-4",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
            "basis": [
              "Roger Fisher, William Ury and Bruce Patton, Getting to Yes, 3rd edition (Penguin, 2011)"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "gty-5",
          "title": "5. Negotiating scope with clients",
          "pip": "#4f8ab4",
          "blurb": "Using the method for change requests, budgets and timelines on agency projects.",
          "tags": [
            "negotiation"
          ],
          "plan": {
            "goals": [
              "Apply the four principles to a change request",
              "Prepare for a budget or timeline conversation"
            ],
            "concepts": [
              "Change requests as negotiation",
              "Interests in agency work: client, PM, developer",
              "Objective criteria: estimates, contracts, precedent",
              "Preparing a BATNA for scope"
            ],
            "takeaways": [
              "Prepare interests and criteria before the call",
              "Protect the relationship and the scope at once"
            ],
            "connections": [
              "Builds on 1 to 4",
              "Pairs with Shape Up and The Trusted Advisor"
            ],
            "build": "A role-play: work through a mid-project scope change and compare outcomes",
            "notes": [
              "My own synthesis applied to agency work; keep client details out."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=gty-5",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
            "basis": [
              "Roger Fisher, William Ury and Bruce Patton, Getting to Yes, 3rd edition (Penguin, 2011)"
            ]
          },
          "standard": "v1"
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
        }
      ],
      "rebuild": {
        "brief": "Module of 4 lessons built in order from Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009). Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
        "basis": [
          "Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009)"
        ]
      },
      "source": "Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009)",
      "children": [
        {
          "type": "lesson",
          "id": "pyr-1",
          "title": "1. Answer first: why a pyramid",
          "pip": "#b44f7a",
          "blurb": "Why readers need the main point first and how ideas form a pyramid.",
          "tags": [
            "writing"
          ],
          "plan": {
            "goals": [
              "Explain why top-down order helps readers",
              "Build a simple pyramid from a set of points"
            ],
            "concepts": [
              "The reader's limits",
              "Top-down versus bottom-up",
              "Summary ideas",
              "The question-answer dialogue"
            ],
            "takeaways": [
              "Start with the answer",
              "Every level summarises the one below"
            ],
            "connections": [
              "Opens the module"
            ],
            "build": "A pyramid builder: drag scattered points into a pyramid under one main idea",
            "notes": [
              "Book One, chapters 1 and 2."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=pyr-1",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
            "basis": [
              "Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009)"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "pyr-2",
          "title": "2. Introductions: situation, complication, question",
          "pip": "#b44f7a",
          "blurb": "How to open a document so the reader knows why the answer matters.",
          "tags": [
            "writing"
          ],
          "plan": {
            "goals": [
              "Write a situation-complication-question introduction",
              "Pick the right pattern for the reader"
            ],
            "concepts": [
              "Situation, complication, question",
              "Common patterns: directions, request for funds, how-to, choosing alternatives",
              "Introduction length"
            ],
            "takeaways": [
              "The introduction tells readers what they already know, then why it matters now"
            ],
            "connections": [
              "Builds on 1"
            ],
            "build": "An intro rewriter: turn a rambling status email into an SCQ opening",
            "notes": [
              "Book One, chapter 4."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=pyr-2",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
            "basis": [
              "Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009)"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "pyr-3",
          "title": "3. Deduction, induction and grouping",
          "pip": "#b44f7a",
          "blurb": "The two kinds of logical relationship and how to keep groups clean.",
          "tags": [
            "writing"
          ],
          "plan": {
            "goals": [
              "Tell deductive from inductive groupings",
              "Order ideas by time, structure or degree",
              "Check groups are mutually exclusive and collectively exhaustive"
            ],
            "concepts": [
              "Vertical and horizontal relationships",
              "Deduction and induction",
              "Ordering: time, structure, degree",
              "MECE grouping",
              "Summarising groups"
            ],
            "takeaways": [
              "Groupings must be the same kind of idea",
              "Order tells the reader what kind of group it is"
            ],
            "connections": [
              "Builds on 1 and 2",
              "Relates to Context Engineering"
            ],
            "build": "A grouping checker: test a list for overlap and gaps",
            "notes": [
              "Book One chapter 5, Book Two."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=pyr-3",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
            "basis": [
              "Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009)"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "pyr-4",
          "title": "4. Writing for clients",
          "pip": "#b44f7a",
          "blurb": "Applying the pyramid to status updates, proposals, tickets and prompts.",
          "tags": [
            "writing"
          ],
          "plan": {
            "goals": [
              "Restructure a status update answer-first",
              "Draft a short proposal as a pyramid"
            ],
            "concepts": [
              "Status updates and change requests",
              "Proposals and recommendations",
              "Tickets and handoff notes",
              "Prompts for agents"
            ],
            "takeaways": [
              "Clear structure saves the reader's time and your credibility"
            ],
            "connections": [
              "Builds on 1 to 3",
              "Pairs with Getting to Yes and The Trusted Advisor"
            ],
            "build": "Before-and-after examples of real message types, with an editable practice box",
            "notes": [
              "My own synthesis applying the method; parts of Books Three and Four as background."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=pyr-4",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. Key will supply a copy of the book; once supplied, attach it to the module as a PDF reading (commit locally; keep it out of pushes while the repository is public).",
            "basis": [
              "Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009)"
            ]
          },
          "standard": "v1"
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
        }
      ],
      "rebuild": {
        "brief": "Module of 4 lessons built in order from Brown, Roediger and McDaniel, Make It Stick: The Science of Successful Learning (Harvard University Press, 2014); Dunlosky et al., 2013. The attached reading is cited with [[p. N]] markers (load shared/hub-cite.js).",
        "basis": [
          "Dunlosky et al. (2013): Improving Students' Learning With Effective Learning Techniques: the attached PDF, sections/soft-skills/readings/dunlosky-2013.pdf",
          "Brown, Roediger and McDaniel, Make It Stick: The Science of Successful Learning (Harvard University Press, 2014); Dunlosky et al., 2013"
        ]
      },
      "source": "Brown, Roediger and McDaniel, Make It Stick: The Science of Successful Learning (Harvard University Press, 2014); Dunlosky et al., 2013",
      "children": [
        {
          "type": "lesson",
          "id": "mis-1",
          "title": "1. Why learning feels wrong",
          "pip": "#2f6e8a",
          "blurb": "The illusion of knowing, and why rereading and highlighting mislead.",
          "tags": [
            "learning"
          ],
          "plan": {
            "goals": [
              "Explain the illusion of knowing",
              "Rank common study techniques by evidence"
            ],
            "concepts": [
              "Fluency illusions",
              "Rereading and highlighting",
              "Learning versus performance",
              "Dunlosky's utility ratings"
            ],
            "takeaways": [
              "Feeling fluent is not the same as knowing",
              "Easy study is often weak study"
            ],
            "connections": [
              "Opens the module",
              "Relates to Why AI Helps Some People and Hurts Others"
            ],
            "build": "A technique ranking: guess each technique's rating, then reveal the review's verdict",
            "notes": [
              "Make It Stick chapter 1; Dunlosky's summary table."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=mis-1",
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
              "Dunlosky et al. (2013): Improving Students' Learning With Effective Learning Techniques: the attached PDF, sections/soft-skills/readings/dunlosky-2013.pdf",
              "Brown, Roediger and McDaniel, Make It Stick: The Science of Successful Learning (Harvard University Press, 2014); Dunlosky et al., 2013"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "mis-2",
          "title": "2. Retrieval, spacing and interleaving",
          "pip": "#2f6e8a",
          "blurb": "The three practices with the strongest evidence and how to use them.",
          "tags": [
            "learning"
          ],
          "plan": {
            "goals": [
              "Use retrieval practice",
              "Space practice over time",
              "Interleave related topics"
            ],
            "concepts": [
              "The testing effect",
              "Spaced practice and forgetting",
              "Interleaving and discrimination",
              "Varied practice"
            ],
            "takeaways": [
              "Pull knowledge out to make it stick",
              "Forgetting a little between sessions helps"
            ],
            "connections": [
              "Builds on 1"
            ],
            "build": "A spacing scheduler: plan reviews of a hub lesson and see a model of retention",
            "notes": [
              "Make It Stick chapters 2 and 3; the review's sections on practice testing and distributed practice."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=mis-2",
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
              "Dunlosky et al. (2013): Improving Students' Learning With Effective Learning Techniques: the attached PDF, sections/soft-skills/readings/dunlosky-2013.pdf",
              "Brown, Roediger and McDaniel, Make It Stick: The Science of Successful Learning (Harvard University Press, 2014); Dunlosky et al., 2013"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "mis-3",
          "title": "3. Desirable difficulties and calibration",
          "pip": "#2f6e8a",
          "blurb": "Generation, elaboration, reflection and knowing what you know.",
          "tags": [
            "learning"
          ],
          "plan": {
            "goals": [
              "Use generation, elaboration and reflection",
              "Calibrate judgments of learning"
            ],
            "concepts": [
              "Desirable difficulties",
              "Generation and elaboration",
              "Reflection",
              "Calibration and illusions of competence",
              "Growth mindset (with its later evidence)"
            ],
            "takeaways": [
              "Struggle that leads to retrieval helps learning",
              "Test yourself to see what you really know"
            ],
            "connections": [
              "Builds on 2",
              "Relates to The Jagged Frontier & Calibration"
            ],
            "build": "A calibration check: rate your confidence, answer, then compare",
            "notes": [
              "Make It Stick chapters 4 to 7."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=mis-3",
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
              "Dunlosky et al. (2013): Improving Students' Learning With Effective Learning Techniques: the attached PDF, sections/soft-skills/readings/dunlosky-2013.pdf",
              "Brown, Roediger and McDaniel, Make It Stick: The Science of Successful Learning (Harvard University Press, 2014); Dunlosky et al., 2013"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "mis-4",
          "title": "4. Applying it to this hub and new tech",
          "pip": "#2f6e8a",
          "blurb": "Using the research to learn technical topics and to improve how the hub teaches.",
          "tags": [
            "learning"
          ],
          "plan": {
            "goals": [
              "Plan a study routine for a new technology",
              "Identify which hub features use or could use these techniques"
            ],
            "concepts": [
              "Practice questions and quizzes",
              "Spacing across modules",
              "Interleaving related lessons",
              "Notes and highlights versus retrieval"
            ],
            "takeaways": [
              "Build retrieval into how you study",
              "Highlights are for finding, not for learning"
            ],
            "connections": [
              "Builds on 1 to 3"
            ],
            "build": "A study-plan builder for a sample technology, with retrieval and spacing built in",
            "notes": [
              "Make It Stick chapter 8; the hub application is my own synthesis."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=mis-4",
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
              "Dunlosky et al. (2013): Improving Students' Learning With Effective Learning Techniques: the attached PDF, sections/soft-skills/readings/dunlosky-2013.pdf",
              "Brown, Roediger and McDaniel, Make It Stick: The Science of Successful Learning (Harvard University Press, 2014); Dunlosky et al., 2013"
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
          "credit": "John Dunlosky, Katherine A. Rawson, Elizabeth J. Marsh, Mitchell J. Nathan and Daniel T. Willingham, Psychological Science in the Public Interest 14(1), 2013, pp. 4-58 (55 pages). Page numbers are the pages of this file. Copyright remains with the authors and publisher."
        }
      ]
    }
  ]
});

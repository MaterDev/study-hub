/* Section manifest — schema: hub-section/1 (see docs/HUB-STRUCTURE.md).
   Declares what this section may contain so new content can be reasoned against it.
   Loaded with <script src>, so it works from file:// (no fetch). */
(window.HUB_SECTIONS = window.HUB_SECTIONS || []).push({
  "schema": "hub-section/1",
  "created": "2026-12-01",
  "updated": "2026-12-01",
  "id": "software-craft",
  "order": 2,
  "band": "build",
  "title": "Software craft",
  "icon": "📐",
  "summary": "How good software is designed and delivered: keeping code simple to change, designing for the people who use it, and the evidence on what makes teams ship well.",
  "scope": {
    "purpose": "The craft of building software well, independent of any one technology: design principles, interaction design and delivery practice, taught from primary books and research.",
    "includes": [
      "Software design principles and how to keep code simple to change",
      "Interaction design principles a builder applies (affordances, feedback, error)",
      "Software delivery practice and the research behind it (DORA)",
      "Book and report studies on engineering quality"
    ],
    "excludes": [
      "Browser, networking and rendering specifics (→ Web engineering)",
      "AI and agent tooling (→ Artificial Intelligence)",
      "Team leadership and planning methods (→ Leading & planning)"
    ],
    "admission": [
      "Does it apply whatever the language, framework or platform?",
      "Is it about how software is designed, shaped for its users, or delivered and measured?",
      "Can it be taught from a named book or study, with its claims separated from my own synthesis?"
    ],
    "audience": "Developers who want the principles behind good code and good delivery, not a tool tutorial.",
    "depth": "Source-backed: each author's claims paraphrased and labelled, with small interactive examples."
  },
  "related": [
    "web-realtime",
    "leading-planning"
  ],
  "children": [
    {
      "type": "group",
      "kind": "module",
      "label": "MODULE",
      "id": "aposd",
      "title": "Module: A Philosophy of Software Design",
      "summary": "John Ousterhout's account of complexity and how to design software that stays simple to change: deep modules, information hiding, and comments as design.",
      "home": "shared/outline.html?id=aposd",
      "pip": "#3d6fb4",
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
          "note": "Attached the book as the module's reading (supplied copy, kept out of public pushes)"
        },
        {
          "date": "2026-12-01",
          "note": "Filed under Software craft (navigation re-cut)"
        }
      ],
      "rebuild": {
        "brief": "Module of 5 lessons built in order from John Ousterhout, A Philosophy of Software Design, 2nd edition (Yaknyam Press, 2021). The attached book is cited with [[p. N]] markers (load shared/hub-cite.js).",
        "basis": [
          "John Ousterhout: A Philosophy of Software Design (first edition, 2018): the attached PDF, sections/software-craft/readings/aposd.pdf"
        ]
      },
      "source": "John Ousterhout, A Philosophy of Software Design, first edition (Yaknyam Press, 2018), the attached copy",
      "children": [
        {
          "type": "lesson",
          "id": "aposd-1",
          "title": "1. Complexity and strategic programming",
          "pip": "#3d6fb4",
          "blurb": "What complexity is, where it comes from, and why a little design investment every day beats tactical speed.",
          "tags": [
            "software-design"
          ],
          "plan": {
            "goals": [
              "Define complexity by its symptoms: change amplification, cognitive load, unknown unknowns",
              "Name its two causes: dependencies and obscurity",
              "Contrast tactical and strategic programming"
            ],
            "concepts": [
              "Complexity as anything that makes a system hard to understand or modify",
              "Change amplification, cognitive load, unknown unknowns",
              "Dependencies and obscurity",
              "Complexity is incremental",
              "Tactical tornadoes and the 10-20% investment"
            ],
            "takeaways": [
              "Complexity accumulates in small steps, so it is fought in small steps",
              "Working code isn't enough",
              "Spend a little time on design all the time"
            ],
            "connections": [
              "Opens the module",
              "Relates to Inheriting & extending a third-party theme (platforms)"
            ],
            "build": "A codebase growth simulator: choose tactical or strategic on each change and watch the cost of later changes diverge",
            "notes": [
              "Chapters 1 to 3."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=aposd-1",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. The attached book is cited with [[p. N]] markers (load shared/hub-cite.js).",
            "basis": [
              "John Ousterhout: A Philosophy of Software Design (first edition, 2018): the attached PDF, sections/software-craft/readings/aposd.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "aposd-2",
          "title": "2. Deep modules and information hiding",
          "pip": "#3d6fb4",
          "blurb": "Why the best modules have simple interfaces over powerful implementations, and how hidden knowledge keeps change local.",
          "tags": [
            "software-design"
          ],
          "plan": {
            "goals": [
              "Judge a module's depth by comparing interface to functionality",
              "Spot information leakage and temporal decomposition",
              "Choose somewhat general-purpose interfaces"
            ],
            "concepts": [
              "Deep versus shallow modules",
              "Classitis",
              "Information hiding and leakage",
              "Temporal decomposition",
              "Somewhat general-purpose modules",
              "Different layer, different abstraction; pass-through methods"
            ],
            "takeaways": [
              "Depth is the ratio of what a module does to what it asks you to know",
              "Hide design decisions inside one module",
              "General-purpose interfaces are often simpler"
            ],
            "connections": [
              "Builds on 1",
              "Relates to the WordPress and Shopify component lessons"
            ],
            "build": "A depth gauge: compare pairs of real interfaces (e.g. Unix file I/O vs a shallow wrapper) and rate their depth",
            "notes": [
              "Chapters 4 to 7."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=aposd-2",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. The attached book is cited with [[p. N]] markers (load shared/hub-cite.js).",
            "basis": [
              "John Ousterhout: A Philosophy of Software Design (first edition, 2018): the attached PDF, sections/software-craft/readings/aposd.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "aposd-3",
          "title": "3. Pulling complexity down and defining errors away",
          "pip": "#3d6fb4",
          "blurb": "Where complexity should live, when to split or merge code, and how to make whole classes of errors disappear.",
          "tags": [
            "software-design"
          ],
          "plan": {
            "goals": [
              "Pull complexity into the implementation rather than onto callers",
              "Decide whether code belongs together or apart",
              "Reduce exception handling by defining errors out of existence"
            ],
            "concepts": [
              "Pull complexity downwards; configuration parameters as pushed-up complexity",
              "Together or apart: shared information, simpler interfaces, duplication",
              "Define errors out of existence, mask, aggregate, crash",
              "Special cases and general cases"
            ],
            "takeaways": [
              "The module's developer should suffer so its users don't",
              "Every exception is a design cost",
              "Fewer special cases mean fewer bugs"
            ],
            "connections": [
              "Builds on 2"
            ],
            "build": "Refactor-the-API cards: pick between alternative designs of a small front-end API and see the caller code each produces",
            "notes": [
              "Chapters 8 to 10."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=aposd-3",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. The attached book is cited with [[p. N]] markers (load shared/hub-cite.js).",
            "basis": [
              "John Ousterhout: A Philosophy of Software Design (first edition, 2018): the attached PDF, sections/software-craft/readings/aposd.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "aposd-4",
          "title": "4. Design it twice, comments and names",
          "pip": "#3d6fb4",
          "blurb": "Why to sketch two designs, and how comments and names are part of the design rather than decoration.",
          "tags": [
            "software-design"
          ],
          "plan": {
            "goals": [
              "Use design-it-twice on a real decision",
              "Write interface comments that describe abstraction, not implementation",
              "Choose precise, consistent names"
            ],
            "concepts": [
              "Design it twice",
              "Comments describe what isn't obvious from the code",
              "Interface versus implementation comments",
              "Comments first as a design tool",
              "Precise, consistent names; names that are hard to pick signal a design problem"
            ],
            "takeaways": [
              "The first design is rarely the best",
              "If a comment is hard to write, the design may be wrong",
              "A name is a tiny abstraction"
            ],
            "connections": [
              "Builds on 1 to 3",
              "Pairs with Context Engineering (writing for a reader)"
            ],
            "build": "A comment clinic: rewrite comments on sample code and compare against the book's guidance",
            "notes": [
              "Chapters 11 to 14."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=aposd-4",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. The attached book is cited with [[p. N]] markers (load shared/hub-cite.js).",
            "basis": [
              "John Ousterhout: A Philosophy of Software Design (first edition, 2018): the attached PDF, sections/software-craft/readings/aposd.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "aposd-5",
          "title": "5. Obvious code, trends and front-end practice",
          "pip": "#3d6fb4",
          "blurb": "What makes code obvious, how the book reads common trends, and how its ideas land in front-end and agent-written code.",
          "tags": [
            "software-design"
          ],
          "plan": {
            "goals": [
              "Recognise what makes code obvious or non-obvious",
              "Weigh the book's view of agile, TDD and design patterns",
              "Apply deep modules and information hiding to components and AI-written code"
            ],
            "concepts": [
              "Consistency and obviousness",
              "Software trends: OOP and inheritance, agile, unit tests, TDD, patterns, getters and setters",
              "Designing for performance",
              "Components and design systems as modules"
            ],
            "takeaways": [
              "Code should be obvious to its reader, not its writer",
              "Trends help only when they reduce complexity",
              "Agents amplify whatever design they inherit"
            ],
            "connections": [
              "Builds on 1 to 4",
              "Relates to Sub-Agent Patterns and Durable Value from Fable"
            ],
            "build": "A before/after component gallery: shallow vs deep versions of the same UI component, with the interface each exposes",
            "notes": [
              "Chapters 15 to 21; the front-end application is my own synthesis."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=aposd-5",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. The attached book is cited with [[p. N]] markers (load shared/hub-cite.js).",
            "basis": [
              "John Ousterhout: A Philosophy of Software Design (first edition, 2018): the attached PDF, sections/software-craft/readings/aposd.pdf"
            ]
          },
          "standard": "v1"
        }
      ],
      "readings": [
        {
          "id": "aposd",
          "kind": "pdf",
          "role": "book",
          "tab": "The book",
          "title": "John Ousterhout: A Philosophy of Software Design (first edition, 2018)",
          "file": "sections/software-craft/readings/aposd.pdf",
          "url": "https://web.stanford.edu/~ouster/cgi-bin/book.php",
          "credit": "John Ousterhout, A Philosophy of Software Design (Yaknyam Press, 2018), 188 pages, the copy Key supplied. Page numbers are the pages of this file. Copyright remains with the author."
        }
      ]
    },
    {
      "type": "group",
      "kind": "module",
      "label": "MODULE",
      "id": "doet",
      "title": "Module: The Design of Everyday Things",
      "summary": "Don Norman's principles of how people understand and use things: affordances, signifiers, feedback, conceptual models, constraints and human error, applied to interfaces.",
      "home": "shared/outline.html?id=doet",
      "pip": "#b45f3d",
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
          "note": "Attached the book as the module's reading (supplied copy, kept out of public pushes)"
        },
        {
          "date": "2026-12-01",
          "note": "Filed under Software craft (navigation re-cut)"
        }
      ],
      "rebuild": {
        "brief": "Module of 5 lessons built in order from Don Norman, The Design of Everyday Things, revised and expanded edition (Basic Books, 2013). The attached book is cited with [[p. N]] markers (load shared/hub-cite.js).",
        "basis": [
          "Don Norman: The Design of Everyday Things (revised and expanded edition): the attached PDF, sections/software-craft/readings/design-of-everyday-things.pdf"
        ]
      },
      "source": "Don Norman, The Design of Everyday Things, revised and expanded edition (Basic Books, 2013)",
      "children": [
        {
          "type": "lesson",
          "id": "doet-1",
          "title": "1. Affordances, signifiers, mapping and feedback",
          "pip": "#b45f3d",
          "blurb": "The vocabulary of discoverability and understanding, and why a door can need a sign.",
          "tags": [
            "interaction-design"
          ],
          "plan": {
            "goals": [
              "Distinguish affordances from signifiers",
              "Use mapping and feedback to make controls understandable",
              "Explain conceptual models and the system image"
            ],
            "concepts": [
              "Discoverability and understanding",
              "Affordances and perceived affordances",
              "Signifiers",
              "Mapping, natural mapping",
              "Feedback",
              "Conceptual models and the system image"
            ],
            "takeaways": [
              "If people need instructions, the signifiers failed",
              "Feedback must be immediate and informative",
              "The system image is all users get"
            ],
            "connections": [
              "Opens the module",
              "Relates to Performance & accessibility in themes"
            ],
            "build": "A Norman-door gallery: click real interface controls and label their affordances, signifiers and feedback",
            "notes": [
              "Chapter 1."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=doet-1",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. The attached book is cited with [[p. N]] markers (load shared/hub-cite.js).",
            "basis": [
              "Don Norman: The Design of Everyday Things (revised and expanded edition): the attached PDF, sections/software-craft/readings/design-of-everyday-things.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "doet-2",
          "title": "2. The gulfs and the seven stages of action",
          "pip": "#b45f3d",
          "blurb": "How people form goals, act and evaluate results, and where interfaces lose them.",
          "tags": [
            "interaction-design"
          ],
          "plan": {
            "goals": [
              "Describe the gulf of execution and the gulf of evaluation",
              "Walk the seven stages of action",
              "Use the stages as a design checklist"
            ],
            "concepts": [
              "Gulf of execution and gulf of evaluation",
              "Seven stages of action",
              "Levels of processing: visceral, behavioral, reflective",
              "People blame themselves"
            ],
            "takeaways": [
              "Each stage is a place a design can fail",
              "Bridge both gulfs: make actions visible and results legible"
            ],
            "connections": [
              "Builds on 1"
            ],
            "build": "A step-through of a checkout flow, flagging which stage each friction point breaks",
            "notes": [
              "Chapter 2."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=doet-2",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. The attached book is cited with [[p. N]] markers (load shared/hub-cite.js).",
            "basis": [
              "Don Norman: The Design of Everyday Things (revised and expanded edition): the attached PDF, sections/software-craft/readings/design-of-everyday-things.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "doet-3",
          "title": "3. Knowledge in the head and in the world, and constraints",
          "pip": "#b45f3d",
          "blurb": "How good design puts knowledge in the world and uses constraints to guide action.",
          "tags": [
            "interaction-design"
          ],
          "plan": {
            "goals": [
              "Trade off knowledge in the head versus in the world",
              "Use the four kinds of constraints",
              "Apply forcing functions"
            ],
            "concepts": [
              "Precise behaviour from imprecise knowledge",
              "Memory limits",
              "Physical, cultural, semantic and logical constraints",
              "Forcing functions: interlocks, lock-ins, lockouts",
              "Standardisation"
            ],
            "takeaways": [
              "Put the knowledge where the user is",
              "Constraints reduce what can go wrong"
            ],
            "connections": [
              "Builds on 1 and 2"
            ],
            "build": "A form-design sandbox: add or remove constraints and see which errors become impossible",
            "notes": [
              "Chapters 3 and 4."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=doet-3",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. The attached book is cited with [[p. N]] markers (load shared/hub-cite.js).",
            "basis": [
              "Don Norman: The Design of Everyday Things (revised and expanded edition): the attached PDF, sections/software-craft/readings/design-of-everyday-things.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "doet-4",
          "title": "4. Human error",
          "pip": "#b45f3d",
          "blurb": "Why errors are design problems: slips, mistakes, and designing for error.",
          "tags": [
            "interaction-design"
          ],
          "plan": {
            "goals": [
              "Distinguish slips from mistakes",
              "Design to prevent, detect and recover from errors",
              "Avoid blaming users"
            ],
            "concepts": [
              "Slips: action-based and memory-lapse",
              "Mistakes: rule-based, knowledge-based, memory-lapse",
              "Root cause analysis and the five whys",
              "Designing for error: undo, confirmation, sensibility checks",
              "Resilience engineering"
            ],
            "takeaways": [
              "There is no such thing as human error, only bad design for humans",
              "Make errors easy to detect and cheap to undo"
            ],
            "connections": [
              "Builds on 3",
              "Pairs with Psychological safety (blame and learning)"
            ],
            "build": "An error classifier: sort real UI incidents into slips and mistakes and pick the design fix",
            "notes": [
              "Chapter 5."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=doet-4",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. The attached book is cited with [[p. N]] markers (load shared/hub-cite.js).",
            "basis": [
              "Don Norman: The Design of Everyday Things (revised and expanded edition): the attached PDF, sections/software-craft/readings/design-of-everyday-things.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "doet-5",
          "title": "5. Design thinking and design in business",
          "pip": "#b45f3d",
          "blurb": "Human-centred design, the double diamond, and the pressures that shape real products.",
          "tags": [
            "interaction-design"
          ],
          "plan": {
            "goals": [
              "Describe human-centred design and the double diamond",
              "Recognise featuritis and other business pressures",
              "Apply the book's principles to a client web project"
            ],
            "concepts": [
              "Solve the right problem",
              "Double diamond",
              "Human-centred design iteration",
              "Featuritis and competitive pressure",
              "Design in the world of business"
            ],
            "takeaways": [
              "Find the right problem before solving it",
              "Every product ships under constraints"
            ],
            "connections": [
              "Builds on 1 to 4",
              "Pairs with Shape Up (shaping)"
            ],
            "build": "A double-diamond board: place project activities into discover, define, develop, deliver",
            "notes": [
              "Chapters 6 and 7; the client-project mapping is my own synthesis."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=doet-5",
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
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the source says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. The attached book is cited with [[p. N]] markers (load shared/hub-cite.js).",
            "basis": [
              "Don Norman: The Design of Everyday Things (revised and expanded edition): the attached PDF, sections/software-craft/readings/design-of-everyday-things.pdf"
            ]
          },
          "standard": "v1"
        }
      ],
      "readings": [
        {
          "id": "design-of-everyday-things",
          "kind": "pdf",
          "role": "book",
          "tab": "The book",
          "title": "Don Norman: The Design of Everyday Things (revised and expanded edition)",
          "file": "sections/software-craft/readings/design-of-everyday-things.pdf",
          "url": "https://www.nngroup.com/books/design-everyday-things-revised/",
          "credit": "Don Norman, The Design of Everyday Things, revised and expanded edition (Basic Books, 2013), 369 pages, the copy Key supplied. Page numbers are the pages of this file. Copyright remains with the author and publisher."
        }
      ]
    },
    {
      "type": "group",
      "kind": "module",
      "label": "MODULE",
      "id": "dora",
      "title": "Module: Accelerate and the DORA research",
      "summary": "A decade of DORA research on what makes software delivery fast and stable: the delivery metrics, the capabilities that drive them, and what the 2024 report found about AI and platforms.",
      "home": "shared/outline.html?id=dora",
      "pip": "#2f8a6e",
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
        },
        {
          "date": "2026-12-01",
          "note": "Filed under Software craft (navigation re-cut)"
        }
      ],
      "rebuild": {
        "brief": "Module of 3 lessons built in order from DORA, Accelerate State of DevOps Report 2024 (Google Cloud, 2024); Forsgren, Humble and Kim, Accelerate (IT Revolution, 2018). The attached reading is cited with [[p. N]] markers (load shared/hub-cite.js).",
        "basis": [
          "DORA: Accelerate State of DevOps Report 2024: the attached PDF, sections/software-craft/readings/dora-2024.pdf",
          "DORA, Accelerate State of DevOps Report 2024 (Google Cloud, 2024); Forsgren, Humble and Kim, Accelerate (IT Revolution, 2018)"
        ]
      },
      "source": "DORA, Accelerate State of DevOps Report 2024 (Google Cloud, 2024); Forsgren, Humble and Kim, Accelerate (IT Revolution, 2018)",
      "children": [
        {
          "type": "lesson",
          "id": "dora-1",
          "title": "1. Measuring software delivery",
          "pip": "#2f8a6e",
          "blurb": "The delivery metrics, why throughput and stability move together, and how the 2024 report revised them.",
          "tags": [
            "delivery"
          ],
          "plan": {
            "goals": [
              "Name and define the delivery metrics",
              "Explain why speed and stability are not a trade-off",
              "Read the 2024 performance clusters"
            ],
            "concepts": [
              "Change lead time, deployment frequency, change failure rate, failed deployment recovery time",
              "Rework rate (new in 2024)",
              "Throughput and stability factors",
              "Performance clusters",
              "Measuring teams, not individuals"
            ],
            "takeaways": [
              "Fast teams are usually also stable teams",
              "Measure outcomes, not activity",
              "Metrics are for learning, not ranking"
            ],
            "connections": [
              "Opens the module",
              "Relates to Core Web Vitals (measuring what matters)"
            ],
            "build": "A metrics dashboard: adjust a team's practices and see the four metrics and its cluster change",
            "notes": [
              "Report pages on software delivery performance; Accelerate chapter 2 if the book is supplied."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=dora-1",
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
              "DORA: Accelerate State of DevOps Report 2024: the attached PDF, sections/software-craft/readings/dora-2024.pdf",
              "DORA, Accelerate State of DevOps Report 2024 (Google Cloud, 2024); Forsgren, Humble and Kim, Accelerate (IT Revolution, 2018)"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "dora-2",
          "title": "2. The capabilities that drive performance",
          "pip": "#2f8a6e",
          "blurb": "Which technical and process capabilities the research links to better delivery, and how to read those claims.",
          "tags": [
            "delivery"
          ],
          "plan": {
            "goals": [
              "Describe the key capabilities: continuous integration, trunk-based development, loosely coupled architecture, small batches",
              "Read correlational survey research carefully",
              "Pick one capability to improve on a real project"
            ],
            "concepts": [
              "Continuous delivery capabilities",
              "Loosely coupled architecture",
              "Small batches and fast feedback",
              "Survey-based research and its limits",
              "Platform engineering (2024)"
            ],
            "takeaways": [
              "Small batches and fast feedback underpin most findings",
              "Architecture shapes delivery more than tools do"
            ],
            "connections": [
              "Builds on 1",
              "Pairs with Shape Up (small, bounded work)"
            ],
            "build": "A capability map: click a capability to see what it predicts and the report pages behind it",
            "notes": [
              "2024 report chapters on platform engineering and capabilities; Accelerate part one if supplied."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=dora-2",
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
              "DORA: Accelerate State of DevOps Report 2024: the attached PDF, sections/software-craft/readings/dora-2024.pdf",
              "DORA, Accelerate State of DevOps Report 2024 (Google Cloud, 2024); Forsgren, Humble and Kim, Accelerate (IT Revolution, 2018)"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "dora-3",
          "title": "3. Culture, AI and developer experience",
          "pip": "#2f8a6e",
          "blurb": "What DORA found about culture, user focus and the effects of AI adoption on delivery.",
          "tags": [
            "delivery"
          ],
          "plan": {
            "goals": [
              "Describe Westrum's organisational cultures",
              "Summarise the 2024 findings on AI adoption",
              "Explain why user-centricity and stable priorities matter"
            ],
            "concepts": [
              "Westrum: pathological, bureaucratic, generative",
              "Transformational leadership",
              "AI adoption: productivity gains and delivery costs",
              "User-centricity",
              "Stable priorities and burnout"
            ],
            "takeaways": [
              "Culture predicts delivery performance",
              "AI helped individuals but hurt delivery throughput and stability in the 2024 data"
            ],
            "connections": [
              "Builds on 1 and 2",
              "Relates to Why AI Helps Some People and Hurts Others; pairs with Psychological safety"
            ],
            "build": "An AI-adoption explorer: compare the reported effects of more AI use on individual and team measures",
            "notes": [
              "2024 report chapters on AI and developer experience."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=dora-3",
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
              "DORA: Accelerate State of DevOps Report 2024: the attached PDF, sections/software-craft/readings/dora-2024.pdf",
              "DORA, Accelerate State of DevOps Report 2024 (Google Cloud, 2024); Forsgren, Humble and Kim, Accelerate (IT Revolution, 2018)"
            ]
          },
          "standard": "v1"
        }
      ],
      "readings": [
        {
          "id": "dora-2024",
          "kind": "pdf",
          "role": "report",
          "tab": "The report",
          "title": "DORA: Accelerate State of DevOps Report 2024",
          "file": "sections/software-craft/readings/dora-2024.pdf",
          "url": "https://dora.dev/research/2024/dora-report/",
          "credit": "DORA, Accelerate State of DevOps Report 2024 (Google Cloud, v. 2024.3). The free report from dora.dev, with images downsampled to reduce file size (120 pages). Page numbers are the pages of this file. Copyright remains with its owners."
        }
      ]
    }
  ]
});

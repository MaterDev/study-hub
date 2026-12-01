/* Section manifest — schema: hub-section/1 (see docs/HUB-STRUCTURE.md).
   Declares what this section may contain so new content can be reasoned against it.
   Loaded with <script src>, so it works from file:// (no fetch). */
(window.HUB_SECTIONS = window.HUB_SECTIONS || []).push({
  "schema": "hub-section/1",
  "created": "2026-12-01",
  "updated": "2026-12-01",
  "id": "leading-planning",
  "order": 6,
  "band": "people",
  "title": "Leading & planning",
  "icon": "🧭",
  "summary": "Technical leadership, team culture and project shaping: how to lead without authority, keep a team safe to speak up, and plan work that can actually be finished.",
  "scope": {
    "purpose": "Skills for leading and organising technical work with a team: leadership beyond management, psychological safety, and shaping and scheduling projects.",
    "includes": [
      "Technical leadership and the staff engineer role",
      "Team culture and psychological safety",
      "Project shaping, scoping, appetite and planning",
      "Running a team's work, feedback and decisions",
      "Book and paper studies on teams and leadership"
    ],
    "excludes": [
      "Clients, negotiation and business writing (→ Clients & communication)",
      "Delivery metrics and engineering practice (→ Software craft)",
      "General management theory with no day-to-day application for a developer"
    ],
    "admission": [
      "Is it about how a team is led, how it works together, or how work is shaped and planned?",
      "Would a developer use it in a planning session, a review or a team conversation?"
    ],
    "audience": "Developers moving toward technical leadership, and anyone who plans work with a team.",
    "depth": "Practical and source-backed: each source's claims separated from my own synthesis, with interactive practice."
  },
  "related": [
    "clients-communication",
    "software-craft"
  ],
  "children": [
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
        },
        {
          "date": "2026-12-01",
          "note": "Filed under Leading & planning (navigation re-cut)"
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
          "Compiled study text for this module (second edition, 17 pages, written from 22 public sources, not the book): sections/leading-planning/readings/sep-study-text.pdf",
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
          "file": "sections/leading-planning/lessons/sep-1.html",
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
              "Compiled study text for this module (second edition, 17 pages, written from 22 public sources, not the book): sections/leading-planning/readings/sep-study-text.pdf"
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
          "file": "sections/leading-planning/lessons/sep-2.html",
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
              "Compiled study text for this module (second edition, 17 pages, written from 22 public sources, not the book): sections/leading-planning/readings/sep-study-text.pdf"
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
          "file": "sections/leading-planning/lessons/sep-3.html",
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
              "Compiled study text for this module (second edition, 17 pages, written from 22 public sources, not the book): sections/leading-planning/readings/sep-study-text.pdf"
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
          "file": "sections/leading-planning/lessons/sep-4.html",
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
              "Compiled study text for this module (second edition, 17 pages, written from 22 public sources, not the book): sections/leading-planning/readings/sep-study-text.pdf"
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
          "file": "sections/leading-planning/lessons/sep-5.html",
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
              "Compiled study text for this module (second edition, 17 pages, written from 22 public sources, not the book): sections/leading-planning/readings/sep-study-text.pdf"
            ]
          },
          "standard": "v1"
        }
      ],
      "readings": [
        {
          "id": "sep-study-text",
          "kind": "pdf",
          "role": "study-text",
          "tab": "Study text",
          "title": "Study text: The Staff Engineer's Path (compiled from public sources)",
          "file": "sections/leading-planning/readings/sep-study-text.pdf",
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
        },
        {
          "date": "2026-12-01",
          "note": "Filed under Leading & planning (navigation re-cut)"
        }
      ],
      "rebuild": {
        "brief": "Module of 3 lessons built in order from Amy C. Edmondson, 'Psychological Safety and Learning Behavior in Work Teams', Administrative Science Quarterly 44(2), 1999. The attached reading is cited with [[p. N]] markers (load shared/hub-cite.js).",
        "basis": [
          "Edmondson (1999): Psychological Safety and Learning Behavior in Work Teams: the attached PDF, sections/leading-planning/readings/edmondson-1999.pdf"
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
              "Edmondson (1999): Psychological Safety and Learning Behavior in Work Teams: the attached PDF, sections/leading-planning/readings/edmondson-1999.pdf"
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
              "Edmondson (1999): Psychological Safety and Learning Behavior in Work Teams: the attached PDF, sections/leading-planning/readings/edmondson-1999.pdf"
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
              "Edmondson (1999): Psychological Safety and Learning Behavior in Work Teams: the attached PDF, sections/leading-planning/readings/edmondson-1999.pdf"
            ]
          },
          "standard": "v1"
        }
      ],
      "readings": [
        {
          "id": "edmondson-1999",
          "kind": "pdf",
          "role": "paper",
          "tab": "The paper",
          "title": "Edmondson (1999): Psychological Safety and Learning Behavior in Work Teams",
          "file": "sections/leading-planning/readings/edmondson-1999.pdf",
          "url": "https://doi.org/10.2307/2666999",
          "credit": "Amy C. Edmondson, Administrative Science Quarterly 44(2), June 1999, pp. 350-383. A copy hosted by MIT course materials (35 pages, including the JSTOR cover page). Page numbers are the pages of this file. Copyright remains with its owners."
        }
      ]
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
        },
        {
          "date": "2026-12-01",
          "note": "Filed under Leading & planning (navigation re-cut)"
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
              "Ryan Singer, Shape Up (Basecamp, 2019): the attached PDF, sections/leading-planning/readings/shape-up.pdf"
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
              "Ryan Singer, Shape Up (Basecamp, 2019): the attached PDF, sections/leading-planning/readings/shape-up.pdf"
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
              "Ryan Singer, Shape Up (Basecamp, 2019): the attached PDF, sections/leading-planning/readings/shape-up.pdf"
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
              "Ryan Singer, Shape Up (Basecamp, 2019): the attached PDF, sections/leading-planning/readings/shape-up.pdf"
            ]
          },
          "standard": "v1"
        }
      ],
      "readings": [
        {
          "id": "shape-up-book",
          "kind": "pdf",
          "role": "book",
          "tab": "The book",
          "title": "Ryan Singer: Shape Up (Basecamp, 2019)",
          "file": "sections/leading-planning/readings/shape-up.pdf",
          "url": "https://basecamp.com/shapeup",
          "credit": "Ryan Singer, Shape Up: Stop Running in Circles and Ship Work that Matters (Basecamp, 2019). The free PDF Basecamp publishes at basecamp.com/shapeup/shape-up.pdf, unaltered (176 pages). Page numbers are the pages of this file. Copyright remains with Basecamp."
        }
      ]
    }
  ]
});

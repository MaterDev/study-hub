/* Section manifest — schema: hub-section/1 (see docs/HUB-STRUCTURE.md).
   Declares what this section may contain so new content can be reasoned against it.
   Loaded with <script src>, so it works from file:// (no fetch). */
(window.HUB_SECTIONS = window.HUB_SECTIONS || []).push({
  "schema": "hub-section/1",
  "created": "2026-12-01",
  "updated": "2026-12-01",
  "id": "systems-learning",
  "order": 10,
  "band": "think",
  "title": "Systems & learning",
  "icon": "🔄",
  "summary": "How systems steer themselves and how people learn: cybernetics, feedback and leverage, and the science of learning that lasts.",
  "scope": {
    "purpose": "Study of how systems regulate and change (control, information, feedback, leverage points) and how people learn effectively, taught from primary texts and research.",
    "includes": [
      "Cybernetics: control, communication and feedback",
      "Systems thinking: stocks, flows, loops and leverage points",
      "The science of learning: retrieval, spacing and durable memory",
      "Applying these ideas to teams, software and one's own study"
    ],
    "excludes": [
      "Philosophy of mind and selfhood (→ Mind & philosophy)",
      "How AI changes learning and skills (→ Artificial Intelligence)",
      "Team leadership methods (→ Leading & planning)"
    ],
    "admission": [
      "Is it about how a system regulates, communicates or changes, or how people learn and remember?",
      "Can it be taught from a primary text or a body of research, with later developments labelled?"
    ],
    "audience": "Curious readers and builders who want the ideas behind feedback, systems and effective study.",
    "depth": "Source-backed: each source's claims separated from later work and from my own synthesis, with interactive models."
  },
  "related": [
    "mind-philosophy",
    "building-with-ai"
  ],
  "children": [
    {
      "type": "group",
      "kind": "module",
      "label": "MODULE",
      "id": "cybernetics",
      "title": "Module: Wiener's Cybernetics",
      "home": "shared/outline.html?id=cybernetics",
      "pip": "#2f7f86",
      "summary": "Norbert Wiener's Cybernetics (2nd edition, 1961) broken into ten lessons that follow its chapters: feedback, information, time, computing machines, perception, language, learning and self-organisation.",
      "throughline": "One idea runs through the book: systems of every kind stay stable and purposeful by passing information about their own behaviour back into themselves.",
      "paths": [
        "\"Where do I start?\" → 1 → 4",
        "\"I want the information theory\" → 2 → 3",
        "\"I care about brains and minds\" → 4 → 5 → 6 → 10",
        "\"I care about society and AI\" → 8 → 9"
      ],
      "source": {
        "title": "Cybernetics, or Control and Communication in the Animal and the Machine",
        "author": "Norbert Wiener",
        "year": 1961,
        "url": "https://direct.mit.edu/books/oa-monograph/4581/Cybernetics-or-Control-and-Communication-in-the"
      },
      "readings": [
        {
          "id": "cybernetics-wiener",
          "kind": "pdf",
          "role": "book",
          "tab": "The book",
          "title": "Wiener: Cybernetics (MIT Press, 2nd ed. 1961, 2019 reissue)",
          "file": "sections/systems-learning/readings/cybernetics-wiener.pdf",
          "pageMap": {
            "offset": 50,
            "romanOffset": 2
          },
          "url": "https://direct.mit.edu/books/oa-monograph/4581/Cybernetics-or-Control-and-Communication-in-the",
          "credit": "Norbert Wiener, Cybernetics (MIT Press). Open-access edition obtained from MIT Press Direct. Copyright remains with MIT Press; check the licence on the MIT Press page before redistributing. Printed page numbers are the PDF page minus 50."
        }
      ],
      "dates": {
        "created": "2026-11-05",
        "updated": "2026-11-05",
        "verified": "2026-11-05"
      },
      "history": [
        {
          "date": "2026-11-05",
          "note": "Module planned (stubs only)"
        },
        {
          "date": "2026-11-05",
          "note": "Plan merged to ten lessons: Introduction joined to lesson 1, time and statistics joined into lesson 2"
        },
        {
          "date": "2026-12-01",
          "note": "Filed under Systems & learning (navigation re-cut)"
        }
      ],
      "rebuild": {
        "brief": "One lesson per chapter group of Wiener's Cybernetics, for a curious general reader. Paraphrase the book, flag superseded science, and keep outside commentary labelled.",
        "basis": [
          "Wiener, Cybernetics, 2nd ed.",
          "Outside sources checked at build time"
        ]
      },
      "children": [
        {
          "type": "group",
          "id": "cy-c1",
          "title": "A. The idea and the physics under it",
          "summary": "What the book is, where its idea came from, and the background of time, order and information.",
          "children": [
            {
              "type": "lesson",
              "id": "cy-1",
              "title": "1. The book and its central idea",
              "pip": "#2f7f86",
              "blurb": "What Wiener's Cybernetics claims, who said what about it, and his Introduction read as one argument map.",
              "tags": [
                "cybernetics",
                "wiener",
                "systems"
              ],
              "file": "sections/systems-learning/lessons/cybernetics-1-the-book.html",
              "anchors": [
                {
                  "id": "cy1-1",
                  "title": "The idea in one sentence, and the word",
                  "anchor": "sec1"
                },
                {
                  "id": "cy1-2",
                  "title": "The book in time",
                  "anchor": "sec2"
                },
                {
                  "id": "cy1-3",
                  "title": "Three voices before page one",
                  "anchor": "sec3"
                },
                {
                  "id": "cy1-4",
                  "title": "The Introduction as an argument map",
                  "anchor": "sec4"
                },
                {
                  "id": "cy1-5",
                  "title": "Aiming at a moving target",
                  "anchor": "sec5"
                },
                {
                  "id": "cy1-6",
                  "title": "Machines through the ages, and what counts",
                  "anchor": "sec6"
                },
                {
                  "id": "cy1-7",
                  "title": "How to read the book, and the road ahead",
                  "anchor": "sec7"
                },
                {
                  "id": "cy1-src",
                  "title": "Takeaways & sources",
                  "anchor": "sec-src"
                }
              ],
              "dates": {
                "created": "2026-11-05",
                "updated": "2026-11-05",
                "verified": "2026-11-05"
              },
              "history": [
                {
                  "date": "2026-11-05",
                  "note": "Planned (stub)"
                },
                {
                  "date": "2026-11-05",
                  "note": "Built: the book's dates and layers on a timeline, Hill, Mitter and Wiener's 1961 Preface kept apart, the Introduction as a ten-node argument map, a moving-target prediction simulator, and a page guide with a ten-lesson road map."
                }
              ],
              "rebuild": {
                "brief": "Lesson 1 of the Wiener Cybernetics module, merging the old lessons 1 and 2. Cover the word and its origin (Introduction p. 18), a timeline of the 1948 original, 1961 supplement and 2019 reissue, the three front-matter voices kept separate (Hill, Mitter, Wiener's 1961 Preface), the whole Introduction (printed pp. 3-42) as a labelled argument map, a small predict-the-moving-target simulator, a what-counts-as-cybernetics sorter, the printed-to-PDF page offset (plus 50 in the main text) and a ten-lesson road map. Label Wiener, Foreword, My synthesis and Background throughout; quote at most one short phrase per source.",
                "basis": [
                  "sections/systems-learning/readings/cybernetics-wiener.pdf: Contents (printed vii-viii), Hill foreword ix-xx, Mitter foreword xxi-xxxiv, Preface to the Second Edition xxxv-xlvii, Introduction 3-42, Chapter I pp. 54-60",
                  "Wikipedia pages on the book, on Cybernetics and on Norbert Wiener (publication history, Ampere 1834, Wiener's life dates)",
                  "docs/LESSON-STANDARD.md and CLAUDE.md for the lesson structure"
                ]
              },
              "standard": "v1"
            },
            {
              "type": "lesson",
              "id": "cy-2",
              "title": "2. Time, order and statistics",
              "pip": "#2f7f86",
              "blurb": "Wiener on reversible and one-way time, Gibbs's ensembles, the ergodic idea, shift invariance and Maxwell's demon, with simulations.",
              "tags": [
                "cybernetics",
                "wiener",
                "systems"
              ],
              "file": "sections/systems-learning/lessons/cybernetics-2-time-order-statistics.html",
              "anchors": [
                {
                  "id": "cy2-1",
                  "title": "Two skies: astronomy and meteorology",
                  "anchor": "sec1"
                },
                {
                  "id": "cy2-2",
                  "title": "Which kind of time?",
                  "anchor": "sec2"
                },
                {
                  "id": "cy2-3",
                  "title": "A gas in a box: one path and a whole ensemble",
                  "anchor": "sec3"
                },
                {
                  "id": "cy2-4",
                  "title": "Gibbs, averages and the ergodic idea",
                  "anchor": "sec4"
                },
                {
                  "id": "cy2-5",
                  "title": "Groups and invariance: what a shift in time leaves alone",
                  "anchor": "sec5"
                },
                {
                  "id": "cy2-6",
                  "title": "Entropy, Maxwell's demon, and the road to information",
                  "anchor": "sec6"
                },
                {
                  "id": "cy2-src",
                  "title": "Takeaways & sources",
                  "anchor": "sec-src"
                }
              ],
              "dates": {
                "created": "2026-11-05",
                "updated": "2026-11-05",
                "verified": "2026-11-05"
              },
              "history": [
                {
                  "date": "2026-11-05",
                  "note": "Planned (stub)"
                },
                {
                  "date": "2026-11-05",
                  "note": "Built from Wiener's Chapters I and II (printed pp. 43-84): sorting exercise, gas-in-a-box single path versus ensemble, ergodic playground, shift and order demos, Maxwell's demon accounting."
                }
              ],
              "rebuild": {
                "brief": "Lesson 2 of the Wiener Cybernetics module. Contrast reversible Newtonian and one-way Bergsonian time, why an irreversible world needs statistical description, ensemble versus time average and the ergodic idea, groups and shift invariance, entropy and Maxwell's demon. Widgets: which-kind-of-time sorting, gas in a box (single path / ensemble, forward and backward, reverse velocities), ergodic path playground, shift-window and order-of-transformations demos, demon accounting. Label Wiener, later and own synthesis; flag dated physics.",
                "basis": [
                  "Wiener, Cybernetics (MIT Press 1948; 2nd ed. 1961), Chapters I and II, printed pp. 43-84 (PDF 93-134)",
                  "Stanford Encyclopedia of Philosophy: Philosophy of Statistical Mechanics (sections 4.3, 4.4, 6.1, 6.2)",
                  "Stanford Encyclopedia of Philosophy: Information Processing and Thermodynamic Entropy (Maxwell's demon sections)"
                ]
              },
              "standard": "v1"
            },
            {
              "type": "lesson",
              "id": "cy-3",
              "title": "3. Information and communication",
              "pip": "#2f7f86",
              "blurb": "How Wiener measures information, separates a signal from noise, and where Shannon's parallel work fits, with six hands-on tools.",
              "tags": [
                "cybernetics",
                "wiener",
                "systems"
              ],
              "file": "sections/systems-learning/lessons/cybernetics-3-information-communication.html",
              "anchors": [
                {
                  "id": "cy3-1",
                  "title": "A signal is a record in time",
                  "anchor": "sec1"
                },
                {
                  "id": "cy3-2",
                  "title": "Signal in noise: filtering and prediction",
                  "anchor": "sec2"
                },
                {
                  "id": "cy3-3",
                  "title": "Information as narrowing down",
                  "anchor": "sec3"
                },
                {
                  "id": "cy3-4",
                  "title": "Bits of surprise and entropy",
                  "anchor": "sec4"
                },
                {
                  "id": "cy3-5",
                  "title": "Which source is more informative?",
                  "anchor": "sec5"
                },
                {
                  "id": "cy3-6",
                  "title": "Noise, coding and frequency limit communication",
                  "anchor": "sec6"
                },
                {
                  "id": "cy3-7",
                  "title": "Information is not meaning",
                  "anchor": "sec7"
                },
                {
                  "id": "cy3-src",
                  "title": "Takeaways & sources",
                  "anchor": "sec-src"
                }
              ],
              "dates": {
                "created": "2026-11-05",
                "updated": "2026-11-05",
                "verified": "2026-11-05"
              },
              "history": [
                {
                  "date": "2026-11-05",
                  "note": "Planned (stub)"
                },
                {
                  "date": "2026-11-05",
                  "note": "Built lesson 3 from Chapter III: a signal-in-noise filtering and prediction lab, interval narrowing, an entropy calculator, a source comparison, a noise and information curve, and an information-versus-meaning sort."
                }
              ],
              "rebuild": {
                "brief": "Rebuild lesson 3 of the Wiener Cybernetics module on Chapter III (printed pp. 85-128): time series as statistical objects, filtering and prediction of signal in noise, information as negative entropy (Eqs. 3.02-3.05, 3.091), Shannon's parallel work, coding and rate limits, and information versus meaning. Include a moving-average lab, a bits calculator, a source comparison, an SNR curve and a sorting exercise, with claims tagged Wiener, Later or Mine and printed page numbers.",
                "basis": [
                  "Wiener, Cybernetics (MIT Press), Chapter III printed pp. 85-128 and Introduction p. 17; PDF at sections/systems-learning/readings/cybernetics-wiener.pdf (printed page = PDF page minus 50)",
                  "Stanford Encyclopedia of Philosophy, Information: https://plato.stanford.edu/entries/information/",
                  "Wikipedia, A Mathematical Theory of Communication: https://en.wikipedia.org/wiki/A_Mathematical_Theory_of_Communication"
                ]
              },
              "standard": "v1"
            }
          ]
        },
        {
          "type": "group",
          "id": "cy-c2",
          "title": "B. Feedback, machines and minds",
          "summary": "Control, computation and perception.",
          "children": [
            {
              "type": "lesson",
              "id": "cy-4",
              "title": "4. Feedback and oscillation",
              "pip": "#2f7f86",
              "blurb": "How a system corrects itself from the effect of its own output, and what goes wrong when the correction overshoots.",
              "tags": [
                "cybernetics",
                "wiener",
                "systems"
              ],
              "plan": {
                "goals": [
                  "Explain negative feedback with a worked example",
                  "Tell stable behaviour from oscillation and hunting",
                  "Read the physiological examples (voluntary movement, tremor) as feedback failures"
                ],
                "concepts": [
                  "Servomechanisms and negative feedback",
                  "Delay, gain and oscillation",
                  "Purpose tremor and ataxia as control problems",
                  "Frequency-response thinking"
                ],
                "takeaways": [
                  "More correction is not always better: delay and gain decide whether feedback steadies or shakes"
                ],
                "connections": [
                  "Builds on 1 and 3"
                ],
                "build": "A thermostat-style loop simulator with gain and delay sliders showing steady, damped and runaway behaviour",
                "notes": [
                  "Chapter IV, printed pp. 129-158. Page numbers are the book's printed pages; in the attached PDF add 50 (printed page 43 is PDF page 93)."
                ]
              },
              "status": "stub",
              "file": "shared/outline.html?id=cy-4",
              "anchors": [],
              "dates": {
                "planned": "2026-11-05"
              },
              "history": [
                {
                  "date": "2026-11-05",
                  "note": "Planned (stub)"
                }
              ],
              "rebuild": {
                "brief": "Build from the plan: visual and interactive, introductory, aimed at a curious general reader. Read the chapter first and paraphrase it; separate Wiener's claims from later developments and from my own synthesis. Flag science that has been superseded.",
                "basis": [
                  "Wiener, Cybernetics, 2nd ed. (MIT Press, 1961), the chapter named in the plan",
                  "Outside sources named in the plan, checked at build time"
                ]
              },
              "standard": "v1"
            },
            {
              "type": "lesson",
              "id": "cy-5",
              "title": "5. Computing machines and the nervous system",
              "pip": "#2f7f86",
              "blurb": "Why Wiener compared digital machines with neurons, what he proposed for computer design, and what the comparison gets right and wrong.",
              "tags": [
                "cybernetics",
                "wiener",
                "systems"
              ],
              "plan": {
                "goals": [
                  "Contrast digital and analogue machines",
                  "Explain the all-or-nothing neuron as a switch",
                  "Separate Wiener's 1948 proposals from what later computers did"
                ],
                "concepts": [
                  "Digital and analogue computation",
                  "Binary logic, memory and the stored program idea (as treated in the chapter)",
                  "The neuron as an on/off element and networks of them",
                  "Limits of the analogy between brain and machine"
                ],
                "takeaways": [
                  "Machines and nervous systems can be described with the same logic, but the analogy has limits"
                ],
                "connections": [
                  "Builds on 3 and 4"
                ],
                "build": "A build-a-network widget with on/off units and logic gates, plus a digital-versus-analogue sorting exercise",
                "notes": [
                  "Chapter V, printed pp. 159-182. Page numbers are the book's printed pages; in the attached PDF add 50 (printed page 43 is PDF page 93).",
                  "Check later developments in neuroscience and computing at build time and label them as outside the book."
                ]
              },
              "status": "stub",
              "file": "shared/outline.html?id=cy-5",
              "anchors": [],
              "dates": {
                "planned": "2026-11-05"
              },
              "history": [
                {
                  "date": "2026-11-05",
                  "note": "Planned (stub)"
                }
              ],
              "rebuild": {
                "brief": "Build from the plan: visual and interactive, introductory, aimed at a curious general reader. Read the chapter first and paraphrase it; separate Wiener's claims from later developments and from my own synthesis. Flag science that has been superseded.",
                "basis": [
                  "Wiener, Cybernetics, 2nd ed. (MIT Press, 1961), the chapter named in the plan",
                  "Outside sources named in the plan, checked at build time"
                ]
              },
              "standard": "v1"
            },
            {
              "type": "lesson",
              "id": "cy-6",
              "title": "6. Pattern and perception: Gestalt and universals",
              "pip": "#2f7f86",
              "blurb": "How a system can recognise a shape as the same shape in different positions and sizes.",
              "tags": [
                "cybernetics",
                "wiener",
                "systems"
              ],
              "plan": {
                "goals": [
                  "Explain recognition as invariance under changes of position or size",
                  "Describe the scanning idea for visual perception",
                  "Relate Gestalt ideas to the group notions of earlier chapters"
                ],
                "concepts": [
                  "Gestalt perception and universals",
                  "Scanning and averaging as a way to normalise a pattern",
                  "Rhythms in the brain as a possible scanning mechanism (as proposed in the chapter)",
                  "Machines that read type"
                ],
                "takeaways": [
                  "Recognising 'the same thing' means ignoring the changes that should not matter"
                ],
                "connections": [
                  "Builds on 2 and 5"
                ],
                "build": "A shape-matching widget that normalises position and scale step by step, with a toggle that shows what the machine 'sees'",
                "notes": [
                  "Chapter VI, printed pp. 183-198. Page numbers are the book's printed pages; in the attached PDF add 50 (printed page 43 is PDF page 93).",
                  "The brain-rhythm proposal is Wiener's hypothesis; check current evidence and label it."
                ]
              },
              "status": "stub",
              "file": "shared/outline.html?id=cy-6",
              "anchors": [],
              "dates": {
                "planned": "2026-11-05"
              },
              "history": [
                {
                  "date": "2026-11-05",
                  "note": "Planned (stub)"
                }
              ],
              "rebuild": {
                "brief": "Build from the plan: visual and interactive, introductory, aimed at a curious general reader. Read the chapter first and paraphrase it; separate Wiener's claims from later developments and from my own synthesis. Flag science that has been superseded.",
                "basis": [
                  "Wiener, Cybernetics, 2nd ed. (MIT Press, 1961), the chapter named in the plan",
                  "Outside sources named in the plan, checked at build time"
                ]
              },
              "standard": "v1"
            },
            {
              "type": "lesson",
              "id": "cy-7",
              "title": "7. When feedback goes wrong: cybernetics and psychopathology",
              "pip": "#2f7f86",
              "blurb": "Wiener's attempt to describe some mental disorders as failures of information handling, read with care for how far the science has moved.",
              "tags": [
                "cybernetics",
                "wiener",
                "systems"
              ],
              "plan": {
                "goals": [
                  "State the circulating-memory and overload analogies and what they claim",
                  "Read the chapter critically as a mid-century model",
                  "Separate the book's claims from current understanding"
                ],
                "concepts": [
                  "Memory as a circulating pattern that can become overloaded",
                  "Analogy between machine breakdowns and mental illness",
                  "Treatments discussed in the book and the historical context",
                  "Why a metaphor is not a mechanism"
                ],
                "takeaways": [
                  "A useful metaphor can still be a wrong explanation, and this chapter is best read as history of ideas"
                ],
                "connections": [
                  "Builds on 4 and 5"
                ],
                "build": "A loop-overload simulator that shows the analogy, paired with an explicit panel on what current science says",
                "notes": [
                  "Chapter VII, printed pp. 199-214. Page numbers are the book's printed pages; in the attached PDF add 50 (printed page 43 is PDF page 93).",
                  "Handle sensitively; mark all medical claims as historical and do not present them as guidance."
                ]
              },
              "status": "stub",
              "file": "shared/outline.html?id=cy-7",
              "anchors": [],
              "dates": {
                "planned": "2026-11-05"
              },
              "history": [
                {
                  "date": "2026-11-05",
                  "note": "Planned (stub)"
                }
              ],
              "rebuild": {
                "brief": "Build from the plan: visual and interactive, introductory, aimed at a curious general reader. Read the chapter first and paraphrase it; separate Wiener's claims from later developments and from my own synthesis. Flag science that has been superseded.",
                "basis": [
                  "Wiener, Cybernetics, 2nd ed. (MIT Press, 1961), the chapter named in the plan",
                  "Outside sources named in the plan, checked at build time"
                ]
              },
              "standard": "v1"
            }
          ]
        },
        {
          "type": "group",
          "id": "cy-c3",
          "title": "C. Language, learning and self-organisation",
          "summary": "From society to learning machines.",
          "children": [
            {
              "type": "lesson",
              "id": "cy-8",
              "title": "8. Information, language and society",
              "pip": "#2f7f86",
              "blurb": "How Wiener extends communication ideas to language, organisations and society, and why he warned about automatic machines.",
              "tags": [
                "cybernetics",
                "wiener",
                "systems"
              ],
              "plan": {
                "goals": [
                  "Describe language as a communication system with redundancy",
                  "Explain homeostasis in social groups as the book frames it",
                  "Summarise Wiener's early warnings about automation"
                ],
                "concepts": [
                  "Language, redundancy and the evolution of communication",
                  "Organisations and societies as communicating systems",
                  "Limits of applying statistical methods to society",
                  "Early concerns about automatic machines and labour"
                ],
                "takeaways": [
                  "Society depends on how information moves, and Wiener already saw both the promise and the danger of machines in it"
                ],
                "connections": [
                  "Builds on 3; draws on the whole of Part I"
                ],
                "build": "A message-passing network widget (rumour, delay, noise) and a redundancy test on text",
                "notes": [
                  "Chapter VIII, printed pp. 215-230. Page numbers are the book's printed pages; in the attached PDF add 50 (printed page 43 is PDF page 93)."
                ]
              },
              "status": "stub",
              "file": "shared/outline.html?id=cy-8",
              "anchors": [],
              "dates": {
                "planned": "2026-11-05"
              },
              "history": [
                {
                  "date": "2026-11-05",
                  "note": "Planned (stub)"
                }
              ],
              "rebuild": {
                "brief": "Build from the plan: visual and interactive, introductory, aimed at a curious general reader. Read the chapter first and paraphrase it; separate Wiener's claims from later developments and from my own synthesis. Flag science that has been superseded.",
                "basis": [
                  "Wiener, Cybernetics, 2nd ed. (MIT Press, 1961), the chapter named in the plan",
                  "Outside sources named in the plan, checked at build time"
                ]
              },
              "standard": "v1"
            },
            {
              "type": "lesson",
              "id": "cy-9",
              "title": "9. Learning and self-reproducing machines",
              "pip": "#2f7f86",
              "blurb": "The 1961 additions: how a machine could improve with experience, and what it would mean for one to reproduce itself.",
              "tags": [
                "cybernetics",
                "wiener",
                "systems"
              ],
              "plan": {
                "goals": [
                  "Explain learning in a machine as feedback on its own performance",
                  "Describe the chapter's example of a game-playing machine",
                  "State the self-reproduction question and the nonlinear-system answer sketched here"
                ],
                "concepts": [
                  "Learning as adjustment from performance",
                  "Game-playing machines (checkers) as a test case",
                  "Self-reproduction, and a comparison with natural reproduction",
                  "Why Wiener thought these matter for society"
                ],
                "takeaways": [
                  "Learning is feedback on feedback, and the 1961 chapters anticipate machine learning questions"
                ],
                "connections": [
                  "Builds on 4 and 5"
                ],
                "build": "A tiny learning agent in a grid or game that adjusts its rule from outcomes, with a replay of its improvement",
                "notes": [
                  "Chapter IX, printed pp. 233-250. Page numbers are the book's printed pages; in the attached PDF add 50 (printed page 43 is PDF page 93).",
                  "Connect to later machine learning only in clearly labelled outside notes."
                ]
              },
              "status": "stub",
              "file": "shared/outline.html?id=cy-9",
              "anchors": [],
              "dates": {
                "planned": "2026-11-05"
              },
              "history": [
                {
                  "date": "2026-11-05",
                  "note": "Planned (stub)"
                }
              ],
              "rebuild": {
                "brief": "Build from the plan: visual and interactive, introductory, aimed at a curious general reader. Read the chapter first and paraphrase it; separate Wiener's claims from later developments and from my own synthesis. Flag science that has been superseded.",
                "basis": [
                  "Wiener, Cybernetics, 2nd ed. (MIT Press, 1961), the chapter named in the plan",
                  "Outside sources named in the plan, checked at build time"
                ]
              },
              "standard": "v1"
            },
            {
              "type": "lesson",
              "id": "cy-10",
              "title": "10. Brain waves and self-organizing systems",
              "pip": "#2f7f86",
              "blurb": "How oscillators can pull each other into step, and why Wiener thought brain rhythms show self-organisation.",
              "tags": [
                "cybernetics",
                "wiener",
                "systems"
              ],
              "plan": {
                "goals": [
                  "Explain frequency pulling and synchronisation of oscillators",
                  "Describe how brain-wave rhythms were analysed in the chapter",
                  "Relate self-organisation to the whole book's theme of order from feedback"
                ],
                "concepts": [
                  "Alpha rhythm and brain-wave analysis",
                  "Nonlinear oscillators that lock together",
                  "Autocorrelation and spectra (as used in the chapter)",
                  "Self-organisation of rhythms"
                ],
                "takeaways": [
                  "Order can appear without a conductor when many oscillators influence one another"
                ],
                "connections": [
                  "Builds on 4 and 6; closes the module"
                ],
                "build": "A set of coupled oscillators (metronomes) with a coupling slider that shows locking",
                "notes": [
                  "Chapter X, printed pp. 251-280. Page numbers are the book's printed pages; in the attached PDF add 50 (printed page 43 is PDF page 93).",
                  "Check current research on synchronisation and brain rhythms at build time and label it as outside the book."
                ]
              },
              "status": "stub",
              "file": "shared/outline.html?id=cy-10",
              "anchors": [],
              "dates": {
                "planned": "2026-11-05"
              },
              "history": [
                {
                  "date": "2026-11-05",
                  "note": "Planned (stub)"
                }
              ],
              "rebuild": {
                "brief": "Build from the plan: visual and interactive, introductory, aimed at a curious general reader. Read the chapter first and paraphrase it; separate Wiener's claims from later developments and from my own synthesis. Flag science that has been superseded.",
                "basis": [
                  "Wiener, Cybernetics, 2nd ed. (MIT Press, 1961), the chapter named in the plan",
                  "Outside sources named in the plan, checked at build time"
                ]
              },
              "standard": "v1"
            }
          ]
        }
      ],
      "standard": "v1"
    },
    {
      "type": "group",
      "kind": "module",
      "label": "MODULE",
      "id": "tis",
      "title": "Module: Thinking in Systems",
      "summary": "Donella Meadows' systems thinking: stocks, flows and feedback loops, the traps systems fall into, and the places to intervene, picking up where Wiener's cybernetics leaves off.",
      "home": "shared/outline.html?id=tis",
      "pip": "#6e2f8a",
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
          "note": "Filed under Systems & learning (navigation re-cut)"
        }
      ],
      "rebuild": {
        "brief": "Module of 4 lessons built in order from Donella Meadows, 'Leverage Points: Places to Intervene in a System' (Sustainability Institute, 1999); Thinking in Systems: A Primer (Chelsea Green, 2008). The attached reading is cited with [[p. N]] markers (load shared/hub-cite.js).",
        "basis": [
          "Meadows (1999): Leverage Points: Places to Intervene in a System: the attached PDF, sections/systems-learning/readings/leverage-points.pdf",
          "Donella Meadows, 'Leverage Points: Places to Intervene in a System' (Sustainability Institute, 1999); Thinking in Systems: A Primer (Chelsea Green, 2008)"
        ]
      },
      "source": "Donella Meadows, 'Leverage Points: Places to Intervene in a System' (Sustainability Institute, 1999); Thinking in Systems: A Primer (Chelsea Green, 2008)",
      "children": [
        {
          "type": "lesson",
          "id": "tis-1",
          "title": "1. Stocks, flows and feedback",
          "pip": "#6e2f8a",
          "blurb": "The basic parts of a system and how balancing and reinforcing loops drive behaviour.",
          "tags": [
            "systems-thinking"
          ],
          "plan": {
            "goals": [
              "Identify stocks and flows",
              "Tell balancing from reinforcing loops",
              "Read a simple stock-and-flow diagram"
            ],
            "concepts": [
              "Elements, interconnections, purpose",
              "Stocks and flows",
              "Balancing and reinforcing feedback loops",
              "Delays"
            ],
            "takeaways": [
              "A system's behaviour comes from its structure",
              "Stocks change only through flows"
            ],
            "connections": [
              "Opens the module",
              "Builds on Wiener's Cybernetics (feedback and oscillation)"
            ],
            "build": "A bathtub simulator: adjust inflow, outflow and delay and watch the stock",
            "notes": [
              "Thinking in Systems chapters 1 and 2 if supplied; the essay's opening pages."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=tis-1",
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
              "Meadows (1999): Leverage Points: Places to Intervene in a System: the attached PDF, sections/systems-learning/readings/leverage-points.pdf",
              "Donella Meadows, 'Leverage Points: Places to Intervene in a System' (Sustainability Institute, 1999); Thinking in Systems: A Primer (Chelsea Green, 2008)"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "tis-2",
          "title": "2. Why systems surprise us, and their traps",
          "pip": "#6e2f8a",
          "blurb": "Resilience, self-organisation and hierarchy, and the archetypal traps.",
          "tags": [
            "systems-thinking"
          ],
          "plan": {
            "goals": [
              "Explain resilience, self-organisation and hierarchy",
              "Recognise common system traps and their ways out"
            ],
            "concepts": [
              "Resilience, self-organisation, hierarchy",
              "Bounded rationality",
              "Traps: policy resistance, tragedy of the commons, drift to low performance, escalation, success to the successful, shifting the burden, rule beating, seeking the wrong goal"
            ],
            "takeaways": [
              "Many problems are the same trap in different clothes"
            ],
            "connections": [
              "Builds on 1"
            ],
            "build": "A trap identifier: match project scenarios to archetypes",
            "notes": [
              "Thinking in Systems chapters 3 to 5 if supplied."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=tis-2",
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
              "Meadows (1999): Leverage Points: Places to Intervene in a System: the attached PDF, sections/systems-learning/readings/leverage-points.pdf",
              "Donella Meadows, 'Leverage Points: Places to Intervene in a System' (Sustainability Institute, 1999); Thinking in Systems: A Primer (Chelsea Green, 2008)"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "tis-3",
          "title": "3. Leverage points",
          "pip": "#6e2f8a",
          "blurb": "The twelve places to intervene in a system, from numbers to paradigms.",
          "tags": [
            "systems-thinking"
          ],
          "plan": {
            "goals": [
              "List the twelve leverage points in order",
              "Explain why parameters are weak and paradigms strong",
              "Find leverage in a real system"
            ],
            "concepts": [
              "Constants and parameters",
              "Buffers, stock-and-flow structure, delays",
              "Balancing and reinforcing loops",
              "Information flows",
              "Rules",
              "Self-organisation",
              "Goals",
              "Paradigms and transcending them"
            ],
            "takeaways": [
              "The easiest levers to pull are usually the weakest",
              "Information flows are an underrated lever"
            ],
            "connections": [
              "Builds on 1 and 2",
              "Relates to Accelerate and DORA"
            ],
            "build": "A leverage ladder: drag interventions for a sample problem onto the twelve rungs",
            "notes": [
              "The attached essay; Thinking in Systems chapter 6 if supplied."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=tis-3",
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
              "Meadows (1999): Leverage Points: Places to Intervene in a System: the attached PDF, sections/systems-learning/readings/leverage-points.pdf",
              "Donella Meadows, 'Leverage Points: Places to Intervene in a System' (Sustainability Institute, 1999); Thinking in Systems: A Primer (Chelsea Green, 2008)"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "tis-4",
          "title": "4. A project as a system",
          "pip": "#6e2f8a",
          "blurb": "Applying systems thinking to a delivery team and a client relationship.",
          "tags": [
            "systems-thinking"
          ],
          "plan": {
            "goals": [
              "Draw the stocks and loops of a delivery project",
              "Pick a high-leverage intervention"
            ],
            "concepts": [
              "Backlog as a stock",
              "Rework loops",
              "Information delays between design and dev",
              "Goals and incentives"
            ],
            "takeaways": [
              "Look for the loop before blaming people"
            ],
            "connections": [
              "Builds on 1 to 3",
              "Pairs with Shape Up and Psychological safety"
            ],
            "build": "A causal-loop sketcher for a sample project, with suggested leverage points",
            "notes": [
              "My own synthesis applying the ideas."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=tis-4",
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
              "Meadows (1999): Leverage Points: Places to Intervene in a System: the attached PDF, sections/systems-learning/readings/leverage-points.pdf",
              "Donella Meadows, 'Leverage Points: Places to Intervene in a System' (Sustainability Institute, 1999); Thinking in Systems: A Primer (Chelsea Green, 2008)"
            ]
          },
          "standard": "v1"
        }
      ],
      "readings": [
        {
          "id": "leverage-points",
          "kind": "pdf",
          "role": "paper",
          "tab": "The essay",
          "title": "Meadows (1999): Leverage Points: Places to Intervene in a System",
          "file": "sections/systems-learning/readings/leverage-points.pdf",
          "url": "https://donellameadows.org/archives/leverage-points-places-to-intervene-in-a-system/",
          "credit": "Donella Meadows, Leverage Points: Places to Intervene in a System (The Sustainability Institute, 1999), 21 pages, the free PDF from the Donella Meadows Project. Page numbers are the pages of this file. Copyright remains with its owners."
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
        },
        {
          "date": "2026-12-01",
          "note": "Filed under Systems & learning (navigation re-cut)"
        }
      ],
      "rebuild": {
        "brief": "Module of 4 lessons built from a study text compiled from many independent public reports on the book (not the book itself). Lessons cite the study text with [[p. N]] markers.",
        "basis": [
          "Dunlosky, Rawson, Marsh, Nathan and Willingham (2013), Improving Students' Learning With Effective Learning Techniques, Psychological Science in the Public Interest 14(1), 4-58: the attached PDF, sections/systems-learning/readings/dunlosky-2013.pdf (read directly)",
          "Compiled study text for this module (compiled 2026-12-01 from the sources below; not the book): sections/systems-learning/readings/mis-study-text.pdf",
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
          "file": "sections/systems-learning/lessons/mis-1.html",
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
              "Dunlosky, Rawson, Marsh, Nathan and Willingham (2013), Improving Students' Learning With Effective Learning Techniques, Psychological Science in the Public Interest 14(1), 4-58: the attached PDF, sections/systems-learning/readings/dunlosky-2013.pdf (read directly)",
              "Compiled study text for this module (compiled 2026-12-01 from the sources below; not the book): sections/systems-learning/readings/mis-study-text.pdf",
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
          "file": "sections/systems-learning/lessons/mis-2.html",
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
              "Dunlosky, Rawson, Marsh, Nathan and Willingham (2013), Improving Students' Learning With Effective Learning Techniques, Psychological Science in the Public Interest 14(1), 4-58: the attached PDF, sections/systems-learning/readings/dunlosky-2013.pdf (read directly)",
              "Compiled study text for this module (compiled 2026-12-01 from the sources below; not the book): sections/systems-learning/readings/mis-study-text.pdf",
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
          "file": "sections/systems-learning/lessons/mis-3.html",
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
              "Dunlosky, Rawson, Marsh, Nathan and Willingham (2013), Improving Students' Learning With Effective Learning Techniques, Psychological Science in the Public Interest 14(1), 4-58: the attached PDF, sections/systems-learning/readings/dunlosky-2013.pdf (read directly)",
              "Compiled study text for this module (compiled 2026-12-01 from the sources below; not the book): sections/systems-learning/readings/mis-study-text.pdf",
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
          "file": "sections/systems-learning/lessons/mis-4.html",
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
              "Dunlosky, Rawson, Marsh, Nathan and Willingham (2013), Improving Students' Learning With Effective Learning Techniques, Psychological Science in the Public Interest 14(1), 4-58: the attached PDF, sections/systems-learning/readings/dunlosky-2013.pdf (read directly)",
              "Compiled study text for this module (compiled 2026-12-01 from the sources below; not the book): sections/systems-learning/readings/mis-study-text.pdf",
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
          "role": "paper",
          "tab": "The review",
          "title": "Dunlosky et al. (2013): Improving Students' Learning With Effective Learning Techniques",
          "file": "sections/systems-learning/readings/dunlosky-2013.pdf",
          "url": "https://doi.org/10.1177/1529100612453266",
          "credit": "John Dunlosky, Katherine A. Rawson, Elizabeth J. Marsh, Mitchell J. Nathan and Daniel T. Willingham, Psychological Science in the Public Interest 14(1), 2013, pp. 4-58 (55 pages). Page numbers are the journal's printed pages (4-58); the file's own page 1 is printed page 4. Copyright remains with the authors and publisher.",
          "pageMap": {
            "offset": -3
          }
        },
        {
          "id": "mis-study-text",
          "kind": "pdf",
          "role": "study-text",
          "tab": "Study text",
          "title": "Study text: Make It Stick (compiled from public sources)",
          "file": "sections/systems-learning/readings/mis-study-text.pdf",
          "credit": "Compiled 2026-12-01 from sixteen independent public reports on the book (reviews, interviews, teaching-centre guides, notes, summaries and the authors' published end notes), the Dunlosky et al. 2013 review and primary papers, all listed in the file. Not the book and not a reproduction of it; paraphrased, with almost nothing quoted. Page numbers are this file's pages."
        }
      ]
    }
  ]
});

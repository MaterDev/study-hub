/* Section manifest — schema: hub-section/1 (see docs/HUB-STRUCTURE.md).
   Declares what this section may contain so new content can be reasoned against it.
   Loaded with <script src>, so it works from file:// (no fetch). */
(window.HUB_SECTIONS = window.HUB_SECTIONS || []).push({
  "schema": "hub-section/1",
  "created": "2026-07-22",
  "updated": "2026-12-01",
  "id": "building-with-ai",
  "order": 3,
  "band": "build",
  "title": "Artificial Intelligence",
  "icon": "🛠️",
  "summary": "Working with AI: orchestrating agents and tools, engineering context, choosing models, personal AI workflows, and the evidence on how AI changes our work and skills.",
  "scope": {
    "purpose": "Artificial intelligence as a working subject: technical decisions when building software that uses LLMs and agents (orchestration, context, models, diffs), together with evidence and practice on how individuals and teams work, learn and develop expertise alongside AI.",
    "includes": [
      "Agent and sub-agent orchestration patterns",
      "Tool interfaces for agents (CLI, MCP, code execution)",
      "Model selection, effort/thinking settings, cost vs. quality",
      "Model-specific guides and capability notes",
      "Prompt/context engineering as an engineering discipline",
      "Personal and small-team AI workflows and habits",
      "Research on AI's effects on productivity, skill and learning",
      "Cognitive offloading, calibration, deskilling and upskilling",
      "Training, onboarding and team policy for AI adoption",
      "Structured modules built around a single paper or report"
    ],
    "excludes": [
      "ML theory / training internals unless needed to make a build decision",
      "Vendor comparisons / product news without a human-performance angle"
    ],
    "admission": [
      "Is the reader building or configuring an AI-powered system?",
      "Would the lesson change an architectural, tooling or model choice?",
      "Is the main question about the person using AI rather than the system being built?",
      "Is it grounded in evidence (studies, data) or tested practice?"
    ],
    "audience": "Developers building with Claude and agent tooling.",
    "depth": "Practical and source-backed (official docs first); interactive decision tools where useful."
  },
  "related": [],
  "children": [
    {
      "type": "group",
      "id": "bai-orchestration",
      "title": "Agents & tools",
      "summary": "Coordinating agents and giving them the right tool surface.",
      "children": [
        {
          "type": "lesson",
          "id": "subagents",
          "title": "Sub-Agent Patterns",
          "file": "sections/building-with-ai/lessons/subagent-patterns.html",
          "pip": "#b35c5c",
          "blurb": "Coordinating multiple agents from one thread: patterns, tradeoffs, and when not to.",
          "anchors": [
            {
              "id": "sa-orch",
              "title": "What orchestration means",
              "anchor": "sec1"
            },
            {
              "id": "sa-tax",
              "title": "Pattern gallery",
              "anchor": "sec2"
            },
            {
              "id": "sa-anthropic",
              "title": "Anthropic's principles",
              "anchor": "sec3"
            },
            {
              "id": "sa-counter",
              "title": "The counter-case",
              "anchor": "sec4"
            },
            {
              "id": "sa-decide",
              "title": "Decision map",
              "anchor": "sec5"
            },
            {
              "id": "sa-recipes",
              "title": "Recipes",
              "anchor": "sec6"
            },
            {
              "id": "sa-sources",
              "title": "Sources",
              "anchor": "sec7"
            }
          ],
          "dates": {
            "created": "2026-07-22",
            "updated": "2026-07-22",
            "verified": "2026-07-22"
          },
          "history": [
            {
              "date": "2026-07-22",
              "note": "Created, researched"
            },
            {
              "date": "2026-10-23",
              "note": "Restyled: SNES pastel theme (visual only)"
            },
            {
              "date": "2026-10-23",
              "note": "Filed under Building with AI › Agents & tools"
            }
          ],
          "rebuild": {
            "brief": "Sub-agent orchestration patterns, researched with visuals.",
            "basis": [
              "Anthropic engineering posts on multi-agent systems",
              "Agent framework docs (as of creation)"
            ]
          }
        },
        {
          "type": "lesson",
          "id": "clivsmcp",
          "title": "CLI vs MCP",
          "file": "sections/building-with-ai/lessons/cli-vs-mcp.html",
          "pip": "#c9a24a",
          "blurb": "Why 'just give the agent a terminal' often beats wiring up MCP servers — and when it doesn't.",
          "anchors": [
            {
              "id": "cm-claim",
              "title": "The claim in one picture",
              "anchor": "sec1"
            },
            {
              "id": "cm-why",
              "title": "Why models are good at CLIs",
              "anchor": "sec2"
            },
            {
              "id": "cm-tax",
              "title": "The token tax of MCP",
              "anchor": "sec3"
            },
            {
              "id": "cm-wrap",
              "title": "MCP mostly wraps the CLI",
              "anchor": "sec4"
            },
            {
              "id": "cm-mcpwins",
              "title": "Where MCP actually wins",
              "anchor": "sec5"
            },
            {
              "id": "cm-resolution",
              "title": "Write code to call tools",
              "anchor": "sec6"
            },
            {
              "id": "cm-guide",
              "title": "Decision guide + doing it safely",
              "anchor": "sec7"
            }
          ],
          "dates": {
            "created": "2026-08-26",
            "updated": "2026-08-26",
            "verified": "2026-08-26"
          },
          "history": [
            {
              "date": "2026-08-26",
              "note": "Created from a video's 'CLIs beat MCP for agents' diagram, validated against sources"
            },
            {
              "date": "2026-10-23",
              "note": "Restyled: SNES pastel theme (visual only)"
            }
          ],
          "rebuild": {
            "brief": "Developer-focused lesson explaining the CLI-vs-MCP argument, validated with credible sources.",
            "basis": [
              "MCP spec / Anthropic docs",
              "Anthropic 'code execution with MCP' post"
            ]
          }
        }
      ],
      "kind": "module",
      "label": "MODULE",
      "home": "shared/outline.html?id=bai-orchestration",
      "dates": {
        "created": "2026-07-22",
        "updated": "2026-08-26",
        "verified": "2026-08-26"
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
      "id": "bai-context",
      "title": "Context engineering",
      "summary": "Deciding what the model sees: memory files, session habits, and context that lives in the repo.",
      "children": [
        {
          "type": "lesson",
          "id": "ctxeng",
          "title": "Context Engineering: Claude Code & Conductor",
          "file": "sections/building-with-ai/lessons/context-engineering.html",
          "pip": "#4a6fa8",
          "blurb": "Managing what the model sees: Claude Code best practices, and Conductor's context-driven development.",
          "anchors": [
            {
              "id": "ce-what",
              "title": "What context engineering is",
              "anchor": "sec1"
            },
            {
              "id": "ce-budget",
              "title": "The window is a budget",
              "anchor": "sec2"
            },
            {
              "id": "ce-loads",
              "title": "What survives compaction",
              "anchor": "sec3"
            },
            {
              "id": "ce-claudemd",
              "title": "A CLAUDE.md that earns its lines",
              "anchor": "sec4"
            },
            {
              "id": "ce-habits",
              "title": "The working loop",
              "anchor": "sec5"
            },
            {
              "id": "ce-conductor",
              "title": "Conductor: memory that lives in the repo",
              "anchor": "sec6"
            },
            {
              "id": "ce-files",
              "title": "What Conductor writes",
              "anchor": "sec7"
            },
            {
              "id": "ce-together",
              "title": "Putting the two parts together",
              "anchor": "sec8"
            },
            {
              "id": "ce-decide",
              "title": "Which tool for which job",
              "anchor": "sec9"
            },
            {
              "id": "ce-sources",
              "title": "Takeaways & sources",
              "anchor": "sec-src"
            }
          ],
          "dates": {
            "created": "2026-10-23",
            "updated": "2026-10-23",
            "verified": "2026-10-23"
          },
          "history": [
            {
              "date": "2026-10-23",
              "note": "Created, researched"
            },
            {
              "date": "2026-10-23",
              "note": "Reworked as a visual lesson: budget grid, compaction machine, CLAUDE.md editor, loop diagram, chat-vs-repo sessions"
            }
          ],
          "rebuild": {
            "brief": "Context engineering in two parts: Claude Code best practices (context budget, CLAUDE.md, compaction, working habits) and Conductor's context-driven development (context/spec/plan in the repo), with how they connect and when to use which.",
            "basis": [
              "Anthropic: Best practices for Claude Code; Explore the context window; How Claude remembers your project",
              "Anthropic engineering: Effective context engineering for AI agents",
              "Google Developers Blog: Conductor launch post (17 Dec 2025)",
              "gemini-cli-extensions/conductor README"
            ]
          },
          "standard": "v1"
        }
      ],
      "standard": "v1",
      "kind": "module",
      "label": "MODULE",
      "home": "shared/outline.html?id=bai-context",
      "dates": {
        "created": "2026-10-23",
        "updated": "2026-10-23",
        "verified": "2026-10-23"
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
      "id": "bai-models",
      "title": "Choosing models",
      "summary": "Which model, which effort, and how to get lasting value from each.",
      "children": [
        {
          "type": "lesson",
          "id": "modelstudio",
          "title": "Model & Effort Decision Studio",
          "file": "sections/building-with-ai/lessons/model-decision-studio.html",
          "pip": "#4a6fa8",
          "blurb": "Which Claude + which effort, decided fast — a living tool you refresh as the lineup changes.",
          "anchors": [
            {
              "id": "ms-axes",
              "title": "The three axes",
              "anchor": "sec1"
            },
            {
              "id": "ms-lineup",
              "title": "The lineup",
              "anchor": "sec2"
            },
            {
              "id": "ms-effort",
              "title": "The effort dial",
              "anchor": "sec3"
            },
            {
              "id": "ms-cost",
              "title": "Cost & effort visualizer",
              "anchor": "sec4"
            },
            {
              "id": "ms-picker",
              "title": "Decision picker",
              "anchor": "sec5"
            },
            {
              "id": "ms-subagent",
              "title": "Routing subagents",
              "anchor": "sec6"
            },
            {
              "id": "ms-benchmarks",
              "title": "Reading benchmarks",
              "anchor": "sec7"
            }
          ],
          "dates": {
            "created": "2026-07-28",
            "updated": "2026-07-28",
            "verified": "2026-07-28"
          },
          "history": [
            {
              "date": "2026-07-28",
              "note": "Created: Claude-only, data-driven MODELS config"
            },
            {
              "date": "2026-07-28",
              "note": "Added effort trajectories for all models; fact-checked online"
            },
            {
              "date": "2026-07-28",
              "note": "Corrected: Fable supports the effort dial"
            },
            {
              "date": "2026-10-23",
              "note": "Restyled: SNES pastel theme (visual only)"
            }
          ],
          "rebuild": {
            "brief": "Model & effort decision tool for Sonnet/Opus/Fable at current versions; refresh when lineup changes.",
            "basis": [
              "Anthropic pricing + Effort docs",
              "Artificial Analysis (as of creation)"
            ]
          }
        },
        {
          "type": "lesson",
          "id": "fable",
          "title": "Durable Value from Fable",
          "file": "sections/building-with-ai/lessons/fable-model-guide.html",
          "pip": "#7d68b3",
          "blurb": "Banking lasting value from a temporary window of a top-tier model.",
          "anchors": [
            {
              "id": "fa-what",
              "title": "What Fable 5 is",
              "anchor": "sec1"
            },
            {
              "id": "fa-saga",
              "title": "The access timeline",
              "anchor": "sec2"
            },
            {
              "id": "fa-route",
              "title": "Route hard problems",
              "anchor": "sec3"
            },
            {
              "id": "fa-artifacts",
              "title": "Distilling intelligence",
              "anchor": "sec4"
            },
            {
              "id": "fa-checklist",
              "title": "Limited-window checklist",
              "anchor": "sec5"
            },
            {
              "id": "fa-sources",
              "title": "Sources & gaps",
              "anchor": "sec6"
            }
          ],
          "dates": {
            "created": "2026-07-22",
            "updated": "2026-07-22",
            "verified": "2026-07-22"
          },
          "history": [
            {
              "date": "2026-07-22",
              "note": "Created, researched"
            },
            {
              "date": "2026-10-23",
              "note": "Restyled: SNES pastel theme (visual only)"
            },
            {
              "date": "2026-10-23",
              "note": "Filed under Building with AI › Choosing models"
            }
          ],
          "rebuild": {
            "brief": "Getting durable value from Claude Fable during a limited access window.",
            "basis": [
              "Anthropic model docs and announcements (as of creation)"
            ]
          }
        }
      ],
      "kind": "module",
      "label": "MODULE",
      "home": "shared/outline.html?id=bai-models",
      "dates": {
        "created": "2026-07-22",
        "updated": "2026-07-28",
        "verified": "2026-07-28"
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
      "id": "ai-workflows",
      "title": "Individual AI Workflows",
      "summary": "Getting faster as one person without losing quality or a heavy process.",
      "pip": "#437a58",
      "home": "shared/outline.html?id=ai-workflows",
      "children": [
        {
          "type": "lesson",
          "id": "devflows",
          "title": "Individual AI Workflows",
          "file": "sections/working-learning-with-ai/lessons/multi-agent-dev-workflows.html",
          "pip": "#437a58",
          "blurb": "Getting faster as one person without losing quality or a heavy process.",
          "anchors": [
            {
              "id": "df-bottleneck",
              "title": "Your real bottleneck",
              "anchor": "sec1"
            },
            {
              "id": "df-ladder",
              "title": "The maturity ladder",
              "anchor": "sec2"
            },
            {
              "id": "df-tech",
              "title": "Techniques by payoff",
              "anchor": "sec3"
            },
            {
              "id": "df-day",
              "title": "Day-in-the-life",
              "anchor": "sec4"
            },
            {
              "id": "df-plan",
              "title": "Plan-then-execute",
              "anchor": "sec5"
            },
            {
              "id": "df-quality",
              "title": "Keeping quality high",
              "anchor": "sec6"
            },
            {
              "id": "df-fail",
              "title": "Anti-patterns",
              "anchor": "sec7"
            },
            {
              "id": "df-start",
              "title": "Start next week",
              "anchor": "sec8"
            },
            {
              "id": "df-sources",
              "title": "Sources",
              "anchor": "sec9"
            }
          ],
          "dates": {
            "created": "2026-07-22",
            "updated": "2026-07-22",
            "verified": "2026-07-22"
          },
          "history": [
            {
              "date": "2026-07-22",
              "note": "Created, researched"
            },
            {
              "date": "2026-10-23",
              "note": "Restyled: SNES pastel theme (visual only)"
            },
            {
              "date": "2026-10-23",
              "note": "Moved to Working & Learning with AI"
            }
          ],
          "rebuild": {
            "brief": "How individual developers use multi-agent / AI workflows day to day.",
            "basis": [
              "Practitioner write-ups and vendor docs (as of creation)"
            ]
          }
        }
      ],
      "dates": {
        "created": "2026-07-22",
        "updated": "2026-07-22",
        "verified": "2026-07-22"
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
      "id": "aidiff",
      "title": "Module: Why AI Helps Some People and Hurts Others",
      "home": "sections/working-learning-with-ai/lessons/aidiff/aidiff-overview.html",
      "dates": {
        "created": "2026-10-23",
        "updated": "2026-10-23",
        "verified": "2026-10-23"
      },
      "history": [
        {
          "date": "2026-10-23",
          "note": "Created as 6-page module; all 21 references checked"
        }
      ],
      "rebuild": {
        "brief": "Structured learning module around Lovett (2026), with reference check and visuals.",
        "basis": [
          "Lovett 2026, doi:10.1177/19394225261472792",
          "21 cited studies (see lesson 5)"
        ]
      },
      "summary": "A six-part module on Lovett (2026) — individual differences in generative-AI effectiveness — with every reference checked.",
      "source": {
        "cite": "Lovett, N. (2026). Individual differences in generative AI effectiveness: An empirical puzzle for HRD research. New Horizons in Adult Education & HRD.",
        "doi": "10.1177/19394225261472792"
      },
      "children": [
        {
          "type": "lesson",
          "id": "aidiff-overview",
          "title": "Module overview",
          "file": "sections/working-learning-with-ai/lessons/aidiff/aidiff-overview.html",
          "pip": "#7d68b3",
          "blurb": "Objectives, the big picture, the module map and key terms.",
          "anchors": [
            {
              "id": "aidiff-overview-1",
              "title": "The big picture",
              "anchor": "sec1"
            },
            {
              "id": "aidiff-overview-2",
              "title": "The module map",
              "anchor": "sec2"
            },
            {
              "id": "aidiff-overview-3",
              "title": "Key terms",
              "anchor": "sec3"
            },
            {
              "id": "aidiff-overview-4",
              "title": "About the source",
              "anchor": "sec4"
            }
          ],
          "dates": {
            "created": "2026-10-23",
            "updated": "2026-10-23",
            "verified": "2026-10-23"
          },
          "history": [
            {
              "date": "2026-10-23",
              "note": "Created"
            }
          ],
          "rebuild": {
            "brief": "Part of the Lovett (2026) module.",
            "basis": [
              "Lovett 2026 + cited studies"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "aidiff-1",
          "title": "The Puzzle: Same Tools, Different Results",
          "file": "sections/working-learning-with-ai/lessons/aidiff/aidiff-1-puzzle.html",
          "pip": "#7d68b3",
          "blurb": "Why average gains hide huge spread — compression, six explanations, and why it's an interaction.",
          "anchors": [
            {
              "id": "aidiff-1-1",
              "title": "The variance is real",
              "anchor": "sec1"
            },
            {
              "id": "aidiff-1-2",
              "title": "The compression effect",
              "anchor": "sec2"
            },
            {
              "id": "aidiff-1-3",
              "title": "Six candidate explanations",
              "anchor": "sec3"
            },
            {
              "id": "aidiff-1-4",
              "title": "Why it's an interaction",
              "anchor": "sec4"
            },
            {
              "id": "aidiff-1-5",
              "title": "The typology trap",
              "anchor": "sec5"
            }
          ],
          "dates": {
            "created": "2026-10-23",
            "updated": "2026-10-23",
            "verified": "2026-10-23"
          },
          "history": [
            {
              "date": "2026-10-23",
              "note": "Created"
            }
          ],
          "rebuild": {
            "brief": "Part of the Lovett (2026) module.",
            "basis": [
              "Lovett 2026 + cited studies"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "aidiff-2",
          "title": "The Jagged Frontier & Calibration",
          "file": "sections/working-learning-with-ai/lessons/aidiff/aidiff-2-frontier.html",
          "pip": "#7d68b3",
          "blurb": "Where AI helps vs. hurts, why expertise doesn't predict it, and the dilettante problem.",
          "anchors": [
            {
              "id": "aidiff-2-1",
              "title": "The frontier is jagged",
              "anchor": "sec1"
            },
            {
              "id": "aidiff-2-2",
              "title": "Expertise isn't a reliable predictor",
              "anchor": "sec2"
            },
            {
              "id": "aidiff-2-3",
              "title": "Calibration: confidence vs. reality",
              "anchor": "sec3"
            },
            {
              "id": "aidiff-2-4",
              "title": "The dilettante problem",
              "anchor": "sec4"
            }
          ],
          "dates": {
            "created": "2026-10-23",
            "updated": "2026-10-23",
            "verified": "2026-10-23"
          },
          "history": [
            {
              "date": "2026-10-23",
              "note": "Created"
            }
          ],
          "rebuild": {
            "brief": "Part of the Lovett (2026) module.",
            "basis": [
              "Lovett 2026 + cited studies"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "aidiff-3",
          "title": "The Loop: Use Reshapes the User",
          "file": "sections/working-learning-with-ai/lessons/aidiff/aidiff-3-loop.html",
          "pip": "#7d68b3",
          "blurb": "Offloading, vicious and virtuous loops, performance vs. learning, deskilling vs. upskilling inhibition.",
          "anchors": [
            {
              "id": "aidiff-3-1",
              "title": "What gets offloaded",
              "anchor": "sec1"
            },
            {
              "id": "aidiff-3-2",
              "title": "Vicious and virtuous loops",
              "anchor": "sec2"
            },
            {
              "id": "aidiff-3-3",
              "title": "Performance is not learning",
              "anchor": "sec3"
            },
            {
              "id": "aidiff-3-4",
              "title": "Novices vs. experts",
              "anchor": "sec4"
            },
            {
              "id": "aidiff-3-5",
              "title": "Two more signals",
              "anchor": "sec5"
            }
          ],
          "dates": {
            "created": "2026-10-23",
            "updated": "2026-10-23",
            "verified": "2026-10-23"
          },
          "history": [
            {
              "date": "2026-10-23",
              "note": "Created"
            }
          ],
          "rebuild": {
            "brief": "Part of the Lovett (2026) module.",
            "basis": [
              "Lovett 2026 + cited studies"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "aidiff-4",
          "title": "Designing for Capability",
          "file": "sections/working-learning-with-ai/lessons/aidiff/aidiff-4-design.html",
          "pip": "#7d68b3",
          "blurb": "Two horizons, attempt-first, matched scaffolding — the levers translated for developers.",
          "anchors": [
            {
              "id": "aidiff-4-1",
              "title": "Two horizons of effective use",
              "anchor": "sec1"
            },
            {
              "id": "aidiff-4-2",
              "title": "Preserved generation",
              "anchor": "sec2"
            },
            {
              "id": "aidiff-4-3",
              "title": "Match the scaffolding",
              "anchor": "sec3"
            },
            {
              "id": "aidiff-4-4",
              "title": "The three levers",
              "anchor": "sec4"
            },
            {
              "id": "aidiff-4-5",
              "title": "For teams and leads",
              "anchor": "sec5"
            }
          ],
          "dates": {
            "created": "2026-10-23",
            "updated": "2026-10-23",
            "verified": "2026-10-23"
          },
          "history": [
            {
              "date": "2026-10-23",
              "note": "Created"
            }
          ],
          "rebuild": {
            "brief": "Part of the Lovett (2026) module.",
            "basis": [
              "Lovett 2026 + cited studies"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "aidiff-5",
          "title": "Checking the Evidence",
          "file": "sections/working-learning-with-ai/lessons/aidiff/aidiff-5-evidence.html",
          "pip": "#7d68b3",
          "blurb": "Every reference audited: design strength, verdicts, corrections, and the research agenda.",
          "anchors": [
            {
              "id": "aidiff-5-1",
              "title": "Not all evidence is equal",
              "anchor": "sec1"
            },
            {
              "id": "aidiff-5-2",
              "title": "The reference audit",
              "anchor": "sec2"
            },
            {
              "id": "aidiff-5-3",
              "title": "Corrections to carry",
              "anchor": "sec3"
            },
            {
              "id": "aidiff-5-4",
              "title": "What the field needs next",
              "anchor": "sec4"
            }
          ],
          "dates": {
            "created": "2026-10-23",
            "updated": "2026-10-23",
            "verified": "2026-10-23"
          },
          "history": [
            {
              "date": "2026-10-23",
              "note": "Created"
            }
          ],
          "rebuild": {
            "brief": "Part of the Lovett (2026) module.",
            "basis": [
              "Lovett 2026 + cited studies"
            ]
          },
          "standard": "v1"
        }
      ],
      "standard": "v1",
      "label": "MODULE"
    },
    {
      "type": "group",
      "kind": "module",
      "label": "MODULE",
      "id": "aie",
      "title": "Module: AI Engineering",
      "summary": "Chip Huyen's guide to building applications on foundation models: how the models work, how to evaluate them, prompting, retrieval and agents, finetuning, data and inference.",
      "home": "shared/outline.html?id=aie",
      "pip": "#7a4fb4",
      "standard": "v1",
      "dates": {
        "created": "2026-12-01",
        "updated": "2026-12-01",
        "verified": "2026-12-01"
      },
      "history": [
        {
          "date": "2026-12-01",
          "note": "Planned: a 6-lesson module; waiting on a copy of the book"
        },
        {
          "date": "2026-12-01",
          "note": "Attached the book as the module's reading (supplied copy, kept out of public pushes)"
        }
      ],
      "rebuild": {
        "brief": "Module of 6 lessons built in order from Chip Huyen, AI Engineering: Building Applications with Foundation Models (O'Reilly, 2025). The attached book is cited with [[p. N]] markers (load shared/hub-cite.js).",
        "basis": [
          "Chip Huyen: AI Engineering: the attached PDF, sections/building-with-ai/readings/ai-engineering.pdf"
        ]
      },
      "source": "Chip Huyen, AI Engineering: Building Applications with Foundation Models (O'Reilly, 2025)",
      "children": [
        {
          "type": "lesson",
          "id": "aie-1",
          "title": "1. The AI engineering stack",
          "pip": "#7a4fb4",
          "blurb": "What AI engineering is, how it differs from ML engineering, and the layers of an AI application.",
          "tags": [
            "ai-engineering"
          ],
          "plan": {
            "goals": [
              "Describe the three layers: application, model, infrastructure",
              "Contrast AI engineering with ML engineering",
              "Judge when to build with a foundation model"
            ],
            "concepts": [
              "Foundation models and self-supervision",
              "Use cases and when not to use AI",
              "The AI engineering stack",
              "Model as a service"
            ],
            "takeaways": [
              "The hardest part is usually evaluation, not the model",
              "Start from the use case, not the model"
            ],
            "connections": [
              "Opens the module",
              "Relates to Model & Effort Decision Studio"
            ],
            "build": "A stack builder: drag components into application, model and infrastructure layers for a sample product",
            "notes": [
              "Chapter 1."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=aie-1",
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
              "Chip Huyen: AI Engineering: the attached PDF, sections/building-with-ai/readings/ai-engineering.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "aie-2",
          "title": "2. How foundation models work",
          "pip": "#7a4fb4",
          "blurb": "Training data, architecture, post-training and sampling, at the depth a builder needs.",
          "tags": [
            "ai-engineering"
          ],
          "plan": {
            "goals": [
              "Explain how training data shapes a model",
              "Describe the transformer at a builder's level",
              "Explain post-training and sampling settings"
            ],
            "concepts": [
              "Training data and multilinguality",
              "Transformer architecture and model size",
              "Post-training: SFT and preference finetuning",
              "Sampling: temperature, top-k, top-p",
              "Hallucination and inconsistency"
            ],
            "takeaways": [
              "Sampling makes outputs probabilistic",
              "Post-training shapes behaviour more than size alone"
            ],
            "connections": [
              "Builds on 1"
            ],
            "build": "A sampling playground: change temperature and top-p on a toy next-token distribution",
            "notes": [
              "Chapter 2."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=aie-2",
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
              "Chip Huyen: AI Engineering: the attached PDF, sections/building-with-ai/readings/ai-engineering.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "aie-3",
          "title": "3. Evaluation",
          "pip": "#7a4fb4",
          "blurb": "How to evaluate open-ended outputs: metrics, AI as a judge, and building an evaluation pipeline.",
          "tags": [
            "ai-engineering"
          ],
          "plan": {
            "goals": [
              "Pick evaluation methods for open-ended outputs",
              "Use and distrust AI-as-a-judge",
              "Design an evaluation pipeline for an application"
            ],
            "concepts": [
              "Why evaluation is hard",
              "Exact and similarity metrics",
              "AI as a judge and its biases",
              "Comparative evaluation",
              "Evaluation criteria and pipelines"
            ],
            "takeaways": [
              "No evaluation, no reliable product",
              "Judges need evaluating too"
            ],
            "connections": [
              "Builds on 2",
              "Relates to Why AI Helps Some People and Hurts Others (calibration)"
            ],
            "build": "An eval-pipeline designer: choose criteria and methods for a sample app and see the gaps",
            "notes": [
              "Chapters 3 and 4."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=aie-3",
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
              "Chip Huyen: AI Engineering: the attached PDF, sections/building-with-ai/readings/ai-engineering.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "aie-4",
          "title": "4. Prompting, retrieval and agents",
          "pip": "#7a4fb4",
          "blurb": "Prompt engineering, retrieval-augmented generation and agents, with their failure modes.",
          "tags": [
            "ai-engineering"
          ],
          "plan": {
            "goals": [
              "Write and version prompts systematically",
              "Explain retrieval: chunking, embeddings, hybrid search",
              "Describe agent planning, tools and failure modes"
            ],
            "concepts": [
              "Prompt engineering and defensive prompting",
              "RAG architecture and retrieval algorithms",
              "Agents: tools, planning, reflection",
              "Agent failure modes and evaluation",
              "Memory"
            ],
            "takeaways": [
              "Context is the main lever on output quality",
              "Agents compound errors across steps"
            ],
            "connections": [
              "Builds on 3",
              "Overlaps Context Engineering, Sub-Agent Patterns and CLI vs MCP"
            ],
            "build": "A retrieval visualiser: pick chunk sizes and see what a query retrieves",
            "notes": [
              "Chapters 5 and 6."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=aie-4",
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
              "Chip Huyen: AI Engineering: the attached PDF, sections/building-with-ai/readings/ai-engineering.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "aie-5",
          "title": "5. Finetuning and dataset engineering",
          "pip": "#7a4fb4",
          "blurb": "When to finetune instead of prompting, how parameter-efficient methods work, and how data is curated.",
          "tags": [
            "ai-engineering"
          ],
          "plan": {
            "goals": [
              "Decide between prompting, RAG and finetuning",
              "Explain LoRA and other efficient methods",
              "Describe data curation, augmentation and synthesis"
            ],
            "concepts": [
              "Finetuning versus RAG",
              "Memory bottlenecks",
              "LoRA and PEFT",
              "Model merging",
              "Data quality, coverage and quantity",
              "Synthetic data"
            ],
            "takeaways": [
              "Finetune for form, retrieve for facts",
              "Data quality beats data quantity"
            ],
            "connections": [
              "Builds on 4"
            ],
            "build": "A decision tree: answer questions about a use case and land on prompt, RAG or finetune",
            "notes": [
              "Chapters 7 and 8."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=aie-5",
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
              "Chip Huyen: AI Engineering: the attached PDF, sections/building-with-ai/readings/ai-engineering.pdf"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "aie-6",
          "title": "6. Inference, architecture and user feedback",
          "pip": "#7a4fb4",
          "blurb": "Making AI applications fast and cheap, the full application architecture, and learning from users.",
          "tags": [
            "ai-engineering"
          ],
          "plan": {
            "goals": [
              "Name the main inference optimisations",
              "Lay out a full AI application architecture",
              "Design user-feedback collection"
            ],
            "concepts": [
              "Latency and cost metrics: TTFT, TPOT",
              "Quantisation, batching, caching, speculative decoding",
              "Guardrails, routers, gateways, caches",
              "Monitoring and observability",
              "Explicit and implicit user feedback"
            ],
            "takeaways": [
              "Most cost and latency wins are architectural",
              "User feedback is the data flywheel"
            ],
            "connections": [
              "Builds on 1 to 5",
              "Relates to the FE Web Performance Workshop"
            ],
            "build": "An architecture diagram that grows: add guardrails, cache and router and watch latency and cost change",
            "notes": [
              "Chapters 9 and 10."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=aie-6",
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
              "Chip Huyen: AI Engineering: the attached PDF, sections/building-with-ai/readings/ai-engineering.pdf"
            ]
          },
          "standard": "v1"
        }
      ],
      "readings": [
        {
          "id": "ai-engineering",
          "kind": "pdf",
          "role": "book",
          "tab": "The book",
          "title": "Chip Huyen: AI Engineering",
          "file": "sections/building-with-ai/readings/ai-engineering.pdf",
          "url": "https://www.oreilly.com/library/view/ai-engineering/9781098166298/",
          "credit": "Chip Huyen, AI Engineering: Building Applications with Foundation Models (O'Reilly, 2025), 991 pages, the copy Key supplied. Page numbers are the pages of this file. Copyright remains with the author and publisher."
        }
      ]
    },
    {
      "type": "group",
      "kind": "module",
      "label": "MODULE",
      "id": "atc",
      "title": "Papers: Predicting what AI agents cost",
      "summary": "Three 2026 papers read together: Bai et al. on where coding agents spend tokens and whether cost can be predicted before a run, TokenCast on forecasting tokens while the agent runs, and Smékal on how the task specification changes spend.",
      "home": "shared/outline.html?id=atc",
      "pip": "#2f7d6b",
      "standard": "v1",
      "dates": {
        "created": "2026-12-22",
        "updated": "2026-12-22",
        "verified": "2026-12-22"
      },
      "history": [
        {
          "date": "2026-12-22",
          "note": "Added two companion papers to read alongside it: TokenCast (forecasting during execution) and Smékal (task specifications and token spend)"
        },
        {
          "date": "2026-12-22",
          "note": "Planned: the paper attached as the module's reading, with one stub lesson. Picked up while building a personal estimate of agent time and token cost."
        }
      ],
      "rebuild": {
        "brief": "Lessons built in order from three papers studied together: Bai et al., How Do AI Agents Spend Your Money? (arXiv 2604.22750); Ouyang et al., TokenCast (arXiv 2609.35760); Smékal, Can your AI agent be cheaper? (arXiv 2608.25399). The attached papers are cited with [[p. N]] markers (load shared/hub-cite.js), naming which paper.",
        "basis": [
          "Bai et al. 2026: sections/building-with-ai/readings/agent-token-consumption.pdf",
          "Ouyang et al. 2026 (TokenCast): sections/building-with-ai/readings/tokencast.pdf",
          "Smékal 2026: sections/building-with-ai/readings/task-spec-token-spend.pdf"
        ]
      },
      "source": "Main paper: Longju Bai, Zhemin Huang, Huimin Zeng, Xingyao Wang, Jiao Sun, Kai-Wei Chang, Rada Mihalcea, Erik Brynjolfsson, Alex Pentland and Jiaxin Pei, How Do AI Agents Spend Your Money? Analyzing and Predicting Token Consumption in Agentic Coding Tasks (arXiv 2604.22750, 2026)",
      "children": [
        {
          "type": "lesson",
          "id": "atc-1",
          "title": "1. Where agent tokens go, and how to predict them",
          "pip": "#2f7d6b",
          "blurb": "Why agentic coding costs so much, why the same task varies run to run, and three ways to predict cost: before the run, during it, and by writing a better task.",
          "tags": [
            "agent-cost"
          ],
          "plan": {
            "goals": [
              "Explain why input tokens, not output, drive the cost of agentic coding",
              "Describe how much token use varies on the same task, and why more tokens do not mean better results",
              "Compare the ways of predicting cost before a run, and how a budget alert works",
              "Explain how TokenCast forecasts the remaining tokens while an agent is running",
              "Describe how the task specification changes token spend, and why one measured probe run improves prediction"
            ],
            "concepts": [
              "Input versus output tokens, and context re-reading",
              "Run-to-run variance on one task",
              "Model and harness effects on token efficiency",
              "Human-rated difficulty versus actual spend",
              "Pre-execution prediction and budget alerts",
              "Forecasting during execution, phase by phase",
              "Task specifications as a cost lever",
              "Calibrating with a probe run"
            ],
            "takeaways": [
              "One run tells you little about the next; budget with ranges",
              "The harness can matter as much as the model",
              "Letting the agent explore the repository before it predicts gives the best estimate"
            ],
            "connections": [
              "Relates to Cybernetics 3: signal in noise, filtering and prediction",
              "Relates to Key's personal development analytics: estimating agent hours and token cost from past work"
            ],
            "build": "A cost explorer: pick a task and a model, see the spread of token use across repeated runs, set a budget and watch which runs the alert would have stopped",
            "notes": [
              "Read together: Bai et al. (44 pages), TokenCast (39 pages), Smékal (19 pages)."
            ]
          },
          "status": "stub",
          "file": "shared/outline.html?id=atc-1",
          "anchors": [],
          "dates": {
            "planned": "2026-12-22"
          },
          "history": [
            {
              "date": "2026-12-22",
              "note": "Planned (stub)"
            }
          ],
          "rebuild": {
            "brief": "Build this lesson from its plan. Short and teaching-first: explain what the paper says, define each term on first use, give a plain example, show how it works; one short collapsed 'How solid is this' note at most. The attached paper is cited with [[p. N]] markers (load shared/hub-cite.js).",
            "basis": [
              "Bai et al. 2026: sections/building-with-ai/readings/agent-token-consumption.pdf",
              "Ouyang et al. 2026 (TokenCast): sections/building-with-ai/readings/tokencast.pdf",
              "Smékal 2026: sections/building-with-ai/readings/task-spec-token-spend.pdf"
            ]
          },
          "standard": "v1"
        }
      ],
      "readings": [
        {
          "id": "agent-token-consumption",
          "kind": "pdf",
          "role": "paper",
          "tab": "Bai et al.",
          "title": "Bai et al.: How Do AI Agents Spend Your Money?",
          "file": "sections/building-with-ai/readings/agent-token-consumption.pdf",
          "url": "https://arxiv.org/abs/2604.22750",
          "credit": "Longju Bai et al., How Do AI Agents Spend Your Money? Analyzing and Predicting Token Consumption in Agentic Coding Tasks, arXiv 2604.22750 (2026), 44 pages. Licensed CC BY 4.0. Page numbers are the pages of this file."
        },
        {
          "id": "tokencast",
          "kind": "pdf",
          "role": "paper",
          "tab": "TokenCast",
          "title": "Ouyang et al.: TokenCast",
          "file": "sections/building-with-ai/readings/tokencast.pdf",
          "url": "https://arxiv.org/abs/2609.35760",
          "credit": "Chaoqian Ouyang et al., TokenCast: Forecasting Token Consumption During LLM Agent Execution, arXiv 2609.35760 (2026), 39 pages. Distributed under arXiv's non-exclusive licence; copyright remains with the authors. Page numbers are the pages of this file."
        },
        {
          "id": "task-spec-token-spend",
          "kind": "pdf",
          "role": "paper",
          "tab": "Task specs",
          "title": "Smékal: Can your AI agent be cheaper?",
          "file": "sections/building-with-ai/readings/task-spec-token-spend.pdf",
          "url": "https://arxiv.org/abs/2608.25399",
          "credit": "Jakub Smékal, Can your AI agent be cheaper? Investigating the effects of task specifications on token spend in agentic coding tasks, arXiv 2608.25399 (2026), 19 pages. Licensed CC BY 4.0. Page numbers are the pages of this file."
        }
      ]
    }
  ]
});

/* Section manifest — schema: hub-section/1 (see docs/HUB-STRUCTURE.md).
   Declares what this section may contain so new content can be reasoned against it.
   Loaded with <script src>, so it works from file:// (no fetch). */
(window.HUB_SECTIONS = window.HUB_SECTIONS || []).push({
  "schema": "hub-section/1",
  "created": "2026-12-01",
  "updated": "2026-12-01",
  "id": "clients-communication",
  "order": 5,
  "band": "people",
  "title": "Clients & communication",
  "icon": "🤝",
  "summary": "Earning trust, reaching agreement and explaining things clearly: the skills for working with clients and stakeholders.",
  "scope": {
    "purpose": "Skills for dealing with clients and stakeholders, applied to a developer's day-to-day: building trust, negotiating, and structuring what you say and write.",
    "includes": [
      "Building trust and long-term client relationships",
      "Negotiation and reaching agreement without damaging the relationship",
      "Clear business writing and structuring an argument",
      "Listening, questioning, framing problems and setting expectations",
      "Book and framework studies on professional relationships"
    ],
    "excludes": [
      "Leading a team, planning work and team culture (→ Leading & planning)",
      "Platform-specific knowledge (→ Platforms)",
      "Sales, marketing and advertising practice (→ Business & media)"
    ],
    "admission": [
      "Is it about how to communicate, build trust or agree things with people outside your own team?",
      "Would a developer use it in a client call, a proposal or a status update?"
    ],
    "audience": "Developers and other technical people who work with clients.",
    "depth": "Practical and source-backed: frameworks summarised with the author's claims separated from my own synthesis, plus interactive practice."
  },
  "related": [
    "leading-planning",
    "platforms"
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
          "file": "sections/clients-communication/lessons/the-trusted-advisor.html",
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
              "role": "summary",
              "tab": "The summary",
              "title": "Soundview summary: The Trusted Advisor (March 2001)",
              "file": "sections/clients-communication/readings/trusted-advisor-summary.pdf",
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
        },
        {
          "date": "2026-12-01",
          "note": "Filed under Clients & communication (navigation re-cut)"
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
        },
        {
          "date": "2026-12-01",
          "note": "Filed under Clients & communication (navigation re-cut)"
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
            "url": "sections/clients-communication/readings/gty-study-text.pdf"
          }
        ]
      },
      "source": "Roger Fisher, William Ury and Bruce Patton, Getting to Yes, 3rd edition (Penguin, 2011)",
      "children": [
        {
          "type": "lesson",
          "id": "gty-1",
          "title": "1. Why positional bargaining fails",
          "file": "sections/clients-communication/lessons/gty-1.html",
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
                "url": "sections/clients-communication/readings/gty-study-text.pdf"
              }
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "gty-2",
          "title": "2. Separate the people from the problem, focus on interests",
          "file": "sections/clients-communication/lessons/gty-2.html",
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
                "url": "sections/clients-communication/readings/gty-study-text.pdf"
              }
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "gty-3",
          "title": "3. Invent options and insist on objective criteria",
          "file": "sections/clients-communication/lessons/gty-3.html",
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
                "url": "sections/clients-communication/readings/gty-study-text.pdf"
              }
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "gty-4",
          "title": "4. BATNA and difficult counterparts",
          "file": "sections/clients-communication/lessons/gty-4.html",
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
                "url": "sections/clients-communication/readings/gty-study-text.pdf"
              }
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "gty-5",
          "title": "5. Negotiating scope with clients",
          "file": "sections/clients-communication/lessons/gty-5.html",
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
                "url": "sections/clients-communication/readings/gty-study-text.pdf"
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
          "role": "study-text",
          "tab": "Study text",
          "title": "Study text: Getting to Yes (compiled from public sources)",
          "file": "sections/clients-communication/readings/gty-study-text.pdf",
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
        },
        {
          "date": "2026-12-01",
          "note": "Filed under Clients & communication (navigation re-cut)"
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
          "Study text compiled for this module (sections/clients-communication/readings/pyramid-study-text.pdf), which compares about thirty sources and marks each claim corroborated, mixed or single-source",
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
          "file": "sections/clients-communication/lessons/pyr-1.html",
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
              "Study text compiled for this module (sections/clients-communication/readings/pyramid-study-text.pdf), which compares about thirty sources and marks each claim corroborated, mixed or single-source",
              "Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009), not available when built; check quotations and page numbers against it"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "pyr-2",
          "title": "2. Introductions: situation, complication, question",
          "file": "sections/clients-communication/lessons/pyr-2.html",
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
              "Study text compiled for this module (sections/clients-communication/readings/pyramid-study-text.pdf), which compares about thirty sources and marks each claim corroborated, mixed or single-source",
              "Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009), not available when built; check quotations and page numbers against it"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "pyr-3",
          "title": "3. Deduction, induction and grouping",
          "file": "sections/clients-communication/lessons/pyr-3.html",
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
              "Study text compiled for this module (sections/clients-communication/readings/pyramid-study-text.pdf), which compares about thirty sources and marks each claim corroborated, mixed or single-source",
              "Barbara Minto, The Pyramid Principle: Logic in Writing and Thinking (Pearson, 3rd edition 2009), not available when built; check quotations and page numbers against it"
            ]
          },
          "standard": "v1"
        },
        {
          "type": "lesson",
          "id": "pyr-4",
          "title": "4. Writing for clients",
          "file": "sections/clients-communication/lessons/pyr-4.html",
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
              "Study text compiled for this module (sections/clients-communication/readings/pyramid-study-text.pdf), which compares about thirty sources and marks each claim corroborated, mixed or single-source",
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
          "role": "study-text",
          "tab": "Study text",
          "title": "Study text: The Pyramid Principle (compiled from public sources)",
          "file": "sections/clients-communication/readings/pyramid-study-text.pdf",
          "credit": "Compiled 2026-12-01 by comparing about thirty public sources that report on the book (author's site, a McKinsey alumni profile, reviews and summaries, readers' notes, slide decks, a course page, a podcast summary, practitioner guides); it marks each claim corroborated, mixed or single-source. It is not the book, it paraphrases rather than quotes, and its printed page numbers equal this file's pages."
        }
      ]
    }
  ]
});

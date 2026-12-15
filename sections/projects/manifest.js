/* Section manifest — schema: hub-section/1. Projects: charters and scope for work being made. */
(window.HUB_SECTIONS = window.HUB_SECTIONS || []).push({
  "schema": "hub-section/1",
  "created": "2026-12-11",
  "updated": "2026-12-15",
  "id": "projects",
  "order": 4.5,
  "title": "Projects",
  "icon": "✶",
  "summary": "Charters and scope for work being made. The build lives in study-hub-projects, one folder per experiment.",
  "scope": {
    "purpose": "Hold the vision and the scope of a project Key is making, so the study stays the place he reads and the experiment folder in study-hub-projects stays the place the work is built.",
    "includes": [
      "A charter: vision, acceptance, creative direction",
      "A scope: what the visitor meets, what is left out, how large the effort is",
      "A drawn cover of that project's own subject, cheap enough for about ten cards"
    ],
    "excludes": [
      "The build, the mood board, and the morning lessons (those live in the experiment folder in study-hub-projects, and in the craft repo)",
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
        "url": "https://github.com/MaterDev/study-hub-projects"
      },
      "dates": {"created": "2026-12-11", "updated": "2026-12-15", "verified": "2026-12-15"},
      "history": [
        {"date": "2026-12-15", "note": "The code is the what-is-love folder in study-hub-projects. The room is still not started."},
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
          "history": [{"date": "2026-12-15", "note": "The license record stays in the what-is-love folder of study-hub-projects. The room is still not started."}, {"date": "2026-12-11", "note": "The charter names the aesthetic in short: a story you step through, in a room of small lit units. The room is still not started."}, {"date": "2026-12-11", "note": "The charter now says the piece is one card, a letter with many addressees, and the locked ending. The room is still not started."}, {"date": "2026-12-11", "note": "Named Winter Poem and the quiet credit line. The room is still not started."}],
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
          "history": [{"date": "2026-12-15", "note": "The build plan and the mood board are named as the what-is-love folder in study-hub-projects. The room is still not started."}, {"date": "2026-12-11", "note": "The scope names the one path: you take the next step, and the room answers. The room is still not started."}, {"date": "2026-12-11", "note": "The scope now carries the letter, the locked ending on The rest, and the week as lessons to open. The room is still not started."}, {"date": "2026-12-11", "note": "Named Winter Poem, the alternate, and what the full credits list. The room is still not started."}, {"date": "2026-12-11", "note": "The week and the hour counts are gone. Eight stages replace them. The room is still not started."}],
          "rebuild": {
            "brief": "The visitor's minute, the music and the credits line, the stages of the work, the later films, and the left-out list.",
            "basis": ["Key's brief, 11 December 2026", "A Digital Mandir, as the earlier room, not as a duration"]
          }
        }
      ]
    }
  ]
});

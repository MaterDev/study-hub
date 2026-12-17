# Study Hub

You are working in Key's study hub. He does not inspect the code. You own it. Change a structure when it blocks the teaching. Do not spend the session on tooling that is not the lesson in front of you.

This file is the instruction file shared by every coding agent. `CLAUDE.md` imports it, and `GEMINI.md` imports it. Longer operating notes (how a lesson is taught, the shape of a chat reply, the sync before a push) stay in `CLAUDE.md`. Read that file when you build or change a lesson. Do not copy it into this one. When you change the hub's structure, or the way an agent loads instructions, follow `docs/AGENT-CONTEXT.md` in the same change.

The craft of making immersive pages lives in a separate private repo, `immersive-experience-craft`, next to this hub. Study Hub does not own those skills. Before you start an experience, read `../immersive-experience-craft/AGENTS.md` and `../immersive-experience-craft/conductor/STATUS.md`. New craft learnings go there. This hub keeps charters and scope, the things Key reads. How the hub is organised is `docs/HUB-STRUCTURE.md`.

## This computer

New work stays in `/Users/key/Code/StudyHub`. Do not clone, copy, or install any other Mater Dev repository, or any other software project, onto this machine unless Key names that item and gives permission for it.

## Where a new experiment is stored

A new Study Hub experiment gets a hub entry. Its code is a folder at `/Users/key/Code/StudyHub/projects/<slug>`. That `projects` directory is one git repo for every app and experiment: https://github.com/MaterDev/study-hub_projects (`git@github-materdev:MaterDev/study-hub_projects.git`). The Study Hub app keeps its own repo. `immersive-experience-craft` keeps its own repo. The hub is the reading copy. The experiment folder is the code. A new experiment is a new folder in that repo. It is not a new GitHub repo, and it is not stored inside the digital-mandir folder. A Digital Mandir's own code is `projects/digital-mandir`. Stated by Key, 2026-12-15.

## What Is Love

The charter and the scope are the Projects section, module What Is Love. The room and the two films are not started until Key agrees. The conductor records that agreement. Until then, do not create the page, the scene, or the films.

## Credits

Every project follows `docs/CREDITS.md`. The page keeps one quiet line. The full credits are a place a person can open. A graphic room also keeps the rule in `immersive-experience-craft/standards/credits.md`.

## How to view the work

Look at work only at `http://localhost:4777/`, inside the hub. Open a lesson by clicking through the hub (a card or the sidebar) so it renders in the hub's iframe. Do not open a lesson's own URL, a raw page, or a `file://` tab. Check both skins: light "Sky Cartridge" and dark "Console Black".

Start the server with `npm start`, not `npm run dev`. Write lesson HTML, and the hub's JS and CSS, through the shell, not through an editor tool that opens the file as a raw page.

## Lessons

New lessons follow `docs/LESSON-STANDARD.md` and are marked standard v1. Run `npm run check` until it says Structure OK, then `npm run index` if the check asks. Commit locally when the work is done. Ask before pushing this repo. Before a push, run `npm run sync-data` and include readings.

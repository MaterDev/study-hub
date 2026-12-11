# Study Hub

You are working in Key's study hub. He does not inspect the code. You own it. Change a structure when it blocks the teaching. Do not spend the session on tooling that is not the lesson in front of you.

This file is how the hub itself is run. The craft of making immersive pages lives in a separate private repo, `immersive-web-craft`, next to this hub. Study Hub does not own those skills. Before you start an experience, read `../immersive-web-craft/AGENTS.md` and `../immersive-web-craft/conductor/STATUS.md`. New craft learnings go there. This hub keeps charters and scope, the things Key reads.

## This computer

New work stays in `/Users/key/Code/StudyHub`. Do not clone or copy any other Mater Dev repository, or any other software project, onto this machine unless Key names that item and allows it.

## What Is Love

The charter and the scope are the Projects section, module What Is Love. The room and the two films are not started until the conductor says Key has agreed.

## How the hub is taught

Look at work only at `http://localhost:4777/`, inside the hub, in both skins. Start the server with `npm start`, not `npm run dev`. Write lesson HTML, and the hub's JS and CSS, through the shell, not through an editor tool that opens the file as a raw page.

New lessons follow `docs/LESSON-STANDARD.md` and are marked standard v1. Run `npm run check` until it says Structure OK, then `npm run index` if the check asks. Commit locally when the work is done. Ask before pushing this repo. Before a push, run `npm run sync-data` and include readings.

Claude reads this file because `CLAUDE.md` imports it. The longer operating notes stay in `CLAUDE.md`.

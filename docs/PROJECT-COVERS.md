# Project covers

Every project module has one cover, drawn by the projects page from an id on the module. It is not an image file. A project about anything belongs in the hub. Graphic work is not the identity of the Projects shelf.

## The picture

- Relatively abstract, and tied to what **that** project is about.
- Beautiful enough to sit on a card. Not a logo, not a wordmark, and not the project title set in type.
- Cheap at about ten cards. One SVG, one slow CSS transform, no canvas loop, no heavy filter, no animation driven per card in JavaScript. `prefers-reduced-motion` holds it still.
- A project that has nothing to do with graphics still gets a plain drawn cover of its own, not a studio, a 3D room, or a graphics exercise.
- Graphic-experience craft lives in `immersive-experience-craft`. A cover is a hub drawing of the subject. It is not that repo's work, and it is not a screenshot of a build.

## Where it lives

On the project module in `sections/projects/manifest.js`:

```js
"cover": "winter-question"
```

`cover` is a graphic id. `shared/projects.html` draws it. An unknown id gets a plain set of bars. Do not hard-code one project in the page. An old PNG may still sit in `sections/projects/media/`. The shelf does not use it.

What Is Love uses `winter-question`: a dim field, a blue window built from panes, two short candle stacks, a table of units, and a linen letter. On the letter, a small pixel question, a pause, and a larger word, plus one small color unit. It stays a console plate. It hints at a room that was built. It is not a game skin and not a toy brick.

Covers stay in the Study Hub style, the console plates and the pixel rhythm, and they should still be expressive of that project's theme. A cover is not a second design system.

## The menu and the shelf

The PROJECTS menu shows at most three modules, newest first. Newest is the later of `dates.created` and `dates.updated`. If neither date is a day, the menu falls back to lesson dates. The shelf at `#/projects` orders by `dates.created`, newest first, so the oldest project sits at the bottom. Search highlights matches and dims the rest. It does not reorder. Filters come only from `buildStatus` and `category` on the modules. `kind` stays `module`, because the hub already uses that word for the tree.

## When a project is added

1. Choose a graphic id and draw it in `shared/projects.html`, under the same cheap rules.
2. Set `cover` on the new module to that id.
3. Set `dates.created` to the day the module is added.
4. Open `#/projects` in both skins and confirm the card draws that cover at full height.

## When the subject changes

Change the drawing for that id, or give the module a new id and update `cover` in the same edit. Add a `history` line. A restyle of the dashboard does not need a new drawing.

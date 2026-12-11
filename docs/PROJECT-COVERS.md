# Project covers

Every project module has one illustrated cover. The projects dashboard reads that picture from the module. A project about anything belongs in the hub. Graphic work is not the identity of the Projects shelf.

## The picture

- Relatively abstract, and tied to what **that** project is about.
- Beautiful enough to sit on a card. Not a logo, not a wordmark, and not the project title set in type.
- A project that has nothing to do with graphics still gets a cover of its own subject. Do not draw it as a studio, a 3D room, or a graphics exercise, and do not brand the Projects area as a graphics studio.
- Graphic-experience craft lives in the separate repo `immersive-web-craft` (`MaterDev/immersive-web-craft`), next to this hub. A cover is a hub picture of the subject. It is not that repo's work, and it is not a screenshot of a build unless the subject itself is a picture Key asked to show.

## Where it lives

Save the file with the project, in the hub:

`sections/projects/media/<module-id>-cover.png`

On the project module in `sections/projects/manifest.js`, set a hub-root path:

```js
"cover": "sections/projects/media/<module-id>-cover.png"
```

`shared/projects.html` (`#/projects`) reads `cover` on every project module and shows it on that module's card. Any other project card does the same. Do not hard-code one project's image in the page.

## When a project is added

1. Make the cover for that project's subject, using the rules above.
2. Save it at `sections/projects/media/<module-id>-cover.png`.
3. Set `cover` on the new module to that path.
4. Open `#/projects` in both skins and confirm the card shows that image.

## When the subject changes

Replace the file in place when it is the same project and the subject has shifted, so the path stays valid. Add a `history` line on the module that says the cover changed. If the filename has to change, update `cover` in the same edit and remove the old file from the manifest. A restyle of the dashboard does not need a new picture.

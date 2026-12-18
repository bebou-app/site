# bebou.app

Portfolio home page for the Bebou apps at **https://bebou.app**.

## Commands

| Command | Effect |
|---|---|
| `npm run build` | builds the static site into `out/` |
| `npm test` | checks built HTML, links, and local assets |
| `npm run ci` | runs build and tests |
| `npm run preview` | builds and runs `wrangler dev` |
| `npm run deploy` | builds and deploys to `bebou.app` |

## Adding a project

1. Add an entry to `src/projects.mjs`.
2. Copy the app icon to `public/icons/<id>.svg`.
3. Add a matching lofi `<canvas>` preview drawer in `src/previews.js`.

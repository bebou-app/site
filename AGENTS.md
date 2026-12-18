# Home: notes for agents

Portfolio home page for **https://bebou.app** and shared public brand marks (`brand/`).

## Bebou identity & style
- English only (UI text, docs, code comments, test names, commit messages).
- Palette from `brand/logo.svg`: sun yellow `#FFD23F` for the primary action, warm brown ink `#2B1A10`, pink accent `#D3336A`, light lavender-tinted page. Support light and dark mode; check 320 and 390 px mobile widths.
- Minimal, cute, not a joke: no decorative gradients, glows, stacked shadows, emoji, badges, or marketing hype.
- Animations advance by real elapsed time (`dt`, fixed-step physics where applicable).

- Plain static site built by `scripts/build.mjs` into `out/`.
- Project entries live in `src/projects.mjs`. Adding a Bebou app means adding an entry there, copying its `favicon.svg` to `public/icons/<id>.svg`, and adding its lofi `<canvas>` preview drawer in `src/previews.js` (advancing by real elapsed time `dt`, supporting light/dark mode and `prefers-reduced-motion`).
- Keep copy plain and user-facing: no hosting, framework, or infrastructure references.
- Check command: `npm run ci` (builds `out/` and runs `node --test`).

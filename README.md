# nasiri.online

Portfolio site of Ahmed Alnasiri, advertising producer, in English and Arabic. A static site served by GitHub Pages from the `master` branch; pushing to `master` publishes it.

## Editing content

All project and contact data lives in `portfolio.js`. The project pages (`projects/`, `ar/projects/`) and the work cards and contact links in `index.html` / `ar/index.html` are generated from it, so don't edit those by hand.

1. Edit `portfolio.js` (the comment at its top lists every field).
2. Run `node build.js` (Node 18 or later, no install needed).
3. Commit and push.

`node build.js --check` reports any generated page that is out of date without changing anything.

Everything else in the home pages (hero, about, services) is edited directly in `index.html` and `ar/index.html`.

## Adding a project

Add an entry to `projects` in `portfolio.js` with a new `slug`, the English fields and an `ar` block, then run `node build.js`. The list order is the order on the site. YouTube videos get their thumbnail automatically; for other videos (Facebook), add a still under `assets/` and point `image` at it.

## Fonts

Inter (English) and IBM Plex Sans Arabic are self-hosted in `assets/fonts`, under the SIL Open Font License (notices alongside).

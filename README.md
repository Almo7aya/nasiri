# nasiri.online

Portfolio site of Ahmed Alnasiri, advertising producer, in English and Arabic. A static site hosted on Cloudflare, configured in `wrangler.jsonc` as a Worker with static assets and no code. Cloudflare builds and publishes every push to `master`.

Pages are served without `.html`: `projects/<slug>.html` is at `/projects/<slug>`, and the `.html` address redirects there. Repository files that aren't part of the site (`build.js`, this README and so on) are listed in `.assetsignore` and are not served.

To preview locally exactly as it will be served, run `npx wrangler dev` and open http://localhost:8787.

## Editing content

All project and contact data lives in `portfolio.js`. The project pages (`projects/`, `ar/projects/`) and the work cards and contact links in `index.html` / `ar/index.html` are generated from it, so don't edit those by hand.

1. Edit `portfolio.js` (the comment at its top lists every field).
2. Run `node build.js` (Node 18 or later, no install needed).
3. Commit and push.

`node build.js --check` reports any generated page that is out of date without changing anything.

Everything else in the home pages (hero, about, services) is edited directly in `index.html` and `ar/index.html`.

## Adding a project

Add an entry to `projects` in `portfolio.js` with a new `slug`, the English fields and an `ar` block, then run `node build.js`. The list order is the order on the site. YouTube videos get their thumbnail automatically; for Facebook videos, add a still under `assets/stills/` and point `image` at it. Both play on the project page. For Facebook, use the video's own address (`…/videos/123…`, `/reel/123…` or `/watch/?v=123…`): share links (`/share/v/…`, `fb.watch`) can't be embedded, so `build.js` refuses them. Open the share link and copy the address it lands on.

## Fonts

Inter (English) and IBM Plex Sans Arabic are self-hosted in `assets/fonts`, under the SIL Open Font License (notices alongside).

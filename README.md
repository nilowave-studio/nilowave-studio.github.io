# Nilowave Studio — website

Source for the Nilowave Studio site.

- Live: https://nilowave.pages.dev/
- Mirror: https://nilowave-studio.github.io/

Static HTML, CSS and JavaScript with no build step. GitHub Pages serves this repo directly (`.nojekyll`), and Cloudflare Pages deploys the same files.

## What's in here

- `index.html` — the home page
- `catalog/`, `products/` — the studio's digital products
- `tools/` — free browser tools: rate calculator, platform-fee calculator, project cost and architect cost calculators, contract and bio generators, email signature builder, Egypt map, hieroglyph name, nilometer, wasted-time calculator
- `nilo-freelance/`, `nilo-finishes/`, `nilo-cars/`, `nilo-courses/` — the free apps, each installable on its own as a PWA
- `articles/`, `course/`, `docs/` — writing and course material
- `sitemap.xml`, `robots.txt`, `seo/` — search setup

## Related repositories

- [tracker-builder-skill](https://github.com/nilowave-studio/tracker-builder-skill) — a free Claude skill that turns a plain-English description into a working Excel tracker
- [arabic-claude-skills](https://github.com/nilowave-studio/arabic-claude-skills) — Arabic Claude skills: invoices, expense reports, contract review, formal letters
- [arabic-rtl-starter](https://github.com/nilowave-studio/arabic-rtl-starter) — Next.js + Tailwind starter built RTL-first
- [nilo-freelance](https://github.com/nilowave-studio/nilo-freelance) and [nilo-finishes](https://github.com/nilowave-studio/nilo-finishes) — the apps' own repositories

## Stores

- Gumroad: https://nilowave.gumroad.com/
- Payhip: https://payhip.com/Nilowave
- Ko-fi: https://ko-fi.com/nilowave

## Before you push

`.githooks/pre-push` runs the app's own checks when a push touches `nilo-freelance/`, and says
so when `nilo-freelance/node_modules` is not installed. Enable it once in your clone:

    git config core.hooksPath .githooks

## Framing: headers vs. the frame-buster

GitHub Pages cannot send `X-Frame-Options` or `frame-ancestors`, so the four apps and their two
landing pages (`nilo-cars/`, `nilo-courses/`, `nilo-finishes/`, `nilo-freelance/`, `apps/nilo-cars/`,
`apps/nilo-courses/`) carry `assets/js/frame-buster.js` instead. It is a substitute, not a fix:

- It only runs where JavaScript runs, and it only fires when the page is actually inside a frame.
- It first tries to move the top window to the page's own URL. If the browser refuses, it replaces
  the page with one line and a link that opens it outside the frame.
- It touches no service worker, no manifest and no local storage, so installed apps keep their
  identity and their saved data.

What it is not: a header. A browser that ignores JavaScript, or a client that renders the response
without running it, still sees the HTML. The real fix is a host that sends `frame-ancestors`; the
Cloudflare Pages move of the mirror is where that happens. Measured behaviour: all six pages escape
a same-origin frame, and framing a mirror page ends with the browser refusing the redirect target
(`nilowave.pages.dev` sends `frame-ancestors 'self'`).

### Known gap: the mirror is behind the repo on two app directories

> **Decision (30 Dec 2026): the mirror gets retired, not fixed.** `nilowave.pages.dev` on
> Cloudflare Pages is the site: it answers `server: cloudflare`, every push appears there in
> under a minute, every canonical points at it, no domain resolves to GitHub Pages, and no page
> links to `nilowave-studio.github.io`. The mirror is a stale copy nobody reaches. Retiring it
> needs repo admin (Settings → Pages → Unpublish); the deploy token returns 403 on
> `POST /pages/builds`. Until it is gone nothing is added to it, and `mirror-drift` is no longer
> in `gate.checks` — a check for a host that should not exist teaches people to ignore red.
> The measurement below stays as the record.

Measured on 27 December 2026. `/nilo-freelance/` and `/nilo-finishes/` on
`nilowave-studio.github.io` do not update. They are not a copy of the site and they are not a
backup: they are old pages that still answer 200.

| path | repo `index.html` | mirror serves | mirror `Last-Modified` |
| --- | --- | --- | --- |
| `/nilo-freelance/` | 31,072 bytes | 20,852 bytes | 19 Dec 2026 |
| `/nilo-finishes/` | 18,581 bytes | 6,350 bytes | 20 Dec 2026 |

Everything else on the mirror deploys normally: after commit `6c9389d5e` the Pages build reported
`built` for that exact commit and `/`, `/cookies/` and `/nilo-cars/` all came back stamped
`08:31:08Z`, while those two directories kept their December timestamps. A file added to
`nilo-finishes/` on 26 December returns 404 on the mirror. Requests with a cache-busting query
return `x-cache: MISS` with `age: 0`, so the origin itself is old; this is not a cache. Four pushes,
one of them empty, changed nothing, and neither did re-stamping the two files.

Why it matters more than the headers: the old copies carry no `host-redirect.js`, no `canonical` to
`nilowave.pages.dev`, no JSON-LD and no `tap-44.css`, so a reader who lands on the mirror sees an
older Nilowave with nothing on the page saying so. Nothing in the repository links to
`nilowave-studio.github.io` any more, and the site itself does not either, so the old copies are
reachable only by someone who types that host.

Headers are not an option on this host: GitHub Pages cannot send response headers, so there is no
`_headers` file and no `frame-ancestors` for any page on the mirror. The frame-buster is the only
cover the app pages have there, and it cannot reach these two directories because the files it lives
in are never published.

Only two levers exist and both need account access: rebuild Pages from the repository dashboard, or
switch the Pages source to a GitHub Actions deploy. `POST /repos/{owner}/{repo}/pages/builds` with the
publishing token returns 403 ("Resource not accessible by personal access token"). Deleting the
directories was considered and refused: a missing page is worse than an old one.

Severity, stated plainly: the apps have no sign-in and all of their data is local to the user's
device, so a framed or stale copy shows a page rather than a session. The live site is
`nilowave.pages.dev`, which sends `frame-ancestors 'self'` and `X-Frame-Options: SAMEORIGIN` on every
path, including these two.

The lag is now checked instead of remembered:

```
node scripts/check-mirror-drift.mjs      # exit 1 when the mirror is more than a day behind
```

## Outside this repo

Two things about the mirror are not handled from here and need account access:
booking the domain, and moving `nilowave-studio.github.io` to a host that can send real headers
(Cloudflare Pages). Until that move, GitHub Pages keeps serving without `frame-ancestors`, and the
frame-buster above is the only cover the apps have.

## Licence

Nilowave Studio Licence 1.0: free to use; no modification or redistribution without written permission. See [LICENSE](LICENSE).

From the land of the Nile to the world.

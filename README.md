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

## Outside this repo

Two things about the mirror are not handled from here and need account access:
booking the domain, and moving `nilowave-studio.github.io` to a host that can send real headers
(Cloudflare Pages). Until that move, GitHub Pages keeps serving without `frame-ancestors`, and the
frame-buster above is the only cover the apps have.

## Licence

Nilowave Studio Licence 1.0: free to use; no modification or redistribution without written permission. See [LICENSE](LICENSE).

From the land of the Nile to the world.

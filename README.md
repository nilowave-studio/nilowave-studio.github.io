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

## Licence

Nilowave Studio Licence 1.0: free to use; no modification or redistribution without written permission. See [LICENSE](LICENSE).

From the land of the Nile to the world.

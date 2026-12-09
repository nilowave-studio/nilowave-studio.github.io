# App sources: nilo-finishes and nilo-freelance

The folders `nilo-finishes/` and `nilo-freelance/` in this repo are **builds**, not sources.
The source of truth for each app is its own repo:

| Site folder | Source of truth |
| --- | --- |
| `nilo-finishes/` | https://github.com/nilowave-studio/nilo-finishes (`main`) |
| `nilo-freelance/` | https://github.com/nilowave-studio/nilo-freelance (`main`) |

They are published at `https://nilowave.pages.dev/<app>/` and also at
`https://nilowave-studio.github.io/<app>/`. Edit the app in its own repo, then copy the
build here. Never edit the copies here directly: the next copy overwrites them.

## Updating an app on the site

1. Copy the app's build over the folder, so the site copy is the app repo byte for byte:

   ```
   rsync -a --delete --exclude .git --exclude .gitignore /path/to/nilo-freelance/ nilo-freelance/
   ```

2. Re-apply the site-only edits to `index.html`. They are host-specific and must never be
   taken from the app repo:
   - delete `<meta name="robots" content="noindex">` (the app repo is the noindex copy)
   - rewrite `https://nilowave-studio.github.io` to `https://nilowave.pages.dev`
   - keep the site's own SEO tags: Arabic `title`, `description`, `og:title`,
     `og:description`, `twitter:title`, `twitter:description`, `title-ar`, `title-en`,
     the `hreflang` alternates, and the `SoftwareApplication` JSON-LD with the
     `nilowave.pages.dev` URL

3. Rebuild the service worker from what the page actually loads, then bump every cache:

   ```
   node scripts/build-app-sw.mjs
   node scripts/bump-cache.mjs
   ```

   `build-app-sw.mjs` exists because the app repos ship a hand-written `FILES` list that
   drifts: on 2026-12-09 `nilo-finishes/sw.js` listed 11 fonts that were not in the repo,
   so `addAll` rejected and the service worker never installed.

4. If the app's `index.html` gained or changed an inline `<script>`, its hash must be in the
   `script-src` list in `_headers`, or the CSP blocks it on `nilowave.pages.dev` and the app
   never boots. Print the hashes with:

   ```
   node -e "const c=require('crypto'),f=require('fs');for(const p of ['nilo-finishes/index.html','nilo-freelance/index.html']){const s=f.readFileSync(p,'utf8');for(const m of s.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)){if(m[1].includes('ld+json'))continue;console.log(p,'sha256-'+c.createHash('sha256').update(m[2]).digest('base64'))}}"
   ```

5. Commit, push, then open each app in a tab that already had the old version and reload
   once. The new build must appear on that single reload.

## Why a reload is enough now

All three service workers (the site's and both apps') call `self.skipWaiting()` on install
and `self.clients.claim()` on activate, and delete every cache whose name is not the current
one. The two app workers fetch navigations from the network first, falling back to the cache
when offline, so a plain reload picks up the new `index.html` even before the worker itself
has updated.

`scripts/bump-cache.mjs` moves a `-rN` build revision on each cache name. A publish that
does not change the cache name is invisible to a tab that is already open.

## The gates that keep this from drifting back

Both app repos carry `scripts/preflight.mjs`, which exits non-zero when the retired
github.io host appears in any shipped file or when their `sw.js` lists a path that is
not on disk. It runs as `npm run build`, on every push through `.githooks/pre-push`
(`git config core.hooksPath .githooks`), and in `.github/workflows/preflight.yml` in
the freelance repo (the finishes repo needs a token with the `workflow` scope before
its workflow file can be added).

This repo repeats the same two checks as `check_apps()` in `scripts/verify-release.py`,
so a copy that reintroduces either problem fails the release check before the push.

`scripts/bump-cache.mjs` reads the cache name from `git show HEAD:<file>` and only
increments when the working copy matches what is already published, so a publish
always lands with a cache name that differs from the live one.

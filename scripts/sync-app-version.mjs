/* One source for the app version. nilo-freelance/sw.js names the build; every
   other place the published app prints a version (the ?v= on its css and js,
   the footer, the about screen) is rewritten from it here. Run it after copying
   a build in, so a hand-typed number can never drift from the service worker.
   node scripts/sync-app-version.mjs */
import { readFileSync, writeFileSync } from 'node:fs';

const APP = 'nilo-freelance';
const sw = readFileSync(`${APP}/sw.js`, 'utf8');
const m = sw.match(/const CACHE = 'nilo-freelance-v([^']+)'/);
if (!m) { console.error('sync-app-version: no version in ' + APP + '/sw.js'); process.exit(1); }
const version = m[1].replace(/-r\d+$/, '');

const page = `${APP}/index.html`;
const before = readFileSync(page, 'utf8');
const after = before.replace(/\d+\.\d+\.\d+\+[a-z0-9]+/g, version);
const changed = (before.match(/\d+\.\d+\.\d+\+[a-z0-9]+/g) || []).filter(v => v !== version).length;
writeFileSync(page, after);
console.log(`sync-app-version: ${version} — ${changed} stale reference(s) rewritten in ${page}`);

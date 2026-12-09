/* Rebuilds the two app service workers from what the app page actually loads.
   The app repos ship their own sw.js with a hand-written FILES list that drifts
   from the files on disk (a missing entry makes addAll reject and the whole
   install fails, so the app never updates). This lists the page's own assets.
   Keeps the existing CACHE name; run scripts/bump-cache.mjs after it. */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, normalize } from 'node:path';

const APPS = ['nilo-finishes', 'nilo-freelance'];

const sw = (cache, files) => `/* Offline cache: app shell only. No data ever leaves the device. */
const CACHE = '${cache}';
const FILES = [${files.map((f) => `'${f}'`).join(', ')}];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.all(FILES.map(u => c.add(u).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request)
      .then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return res; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(m => m || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
`;

for (const app of APPS) {
  const dir = join(process.cwd(), app);
  const html = readFileSync(join(dir, 'index.html'), 'utf8');
  const cache = (readFileSync(join(dir, 'sw.js'), 'utf8').match(/const CACHE = '([^']+)';/) || [null, `${app}-v0`])[1];
  const files = ['./', 'index.html', 'manifest.webmanifest'];

  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(https?:|#|mailto:|data:)/.test(url)) continue;
    const p = url.split('?')[0].split('#')[0];
    if (/\.(js|css|webmanifest|png|svg|webp|jpg|ico)$/.test(p)) files.push(p);
  }
  const manifest = JSON.parse(readFileSync(join(dir, 'manifest.webmanifest'), 'utf8'));
  for (const icon of manifest.icons || []) files.push(icon.src);
  for (const css of readdirSync(join(dir, 'css')).filter((f) => f.endsWith('.css'))) {
    const text = readFileSync(join(dir, 'css', css), 'utf8');
    for (const m of text.matchAll(/url\(["']?([^"')]+\.woff2)/g)) files.push(normalize(join('css', m[1])));
  }

  const seen = new Set();
  const keep = [];
  for (const f of files) {
    if (seen.has(f)) continue;
    seen.add(f);
    if (existsSync(join(dir, f))) keep.push(f);
    else console.warn(`  ${app}: ${f} is listed by the page but not on disk, skipped`);
  }
  writeFileSync(join(dir, 'sw.js'), sw(cache, keep));
  console.log(`${app}/sw.js: ${cache}, ${keep.length} files`);
}

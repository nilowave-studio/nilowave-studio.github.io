/* Nilo Cars: offline app shell. All user data stays in localStorage. */
const CACHE = 'nilo-cars-v0.9.23-lic';
const PH = 'nilo-cars-photos', CAP = 150 * 1024 * 1024;
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'js/data.js', 'js/app.js', 'js/qr.js', 'icons/icon.svg', 'lib/s1/index.json', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable.svg', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'fonts/cairo-arabic-400-normal.woff2', 'fonts/cairo-arabic-600-normal.woff2', 'fonts/cairo-arabic-700-normal.woff2', 'fonts/cairo-latin-400-normal.woff2', 'fonts/cairo-latin-600-normal.woff2', 'fonts/cairo-latin-700-normal.woff2', 'fonts/cormorant-garamond-latin-500-normal.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== PH).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.url.indexOf('/lib/s1/img/') > -1) {
    e.respondWith(caches.open(PH).then(c => c.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) { c.put(e.request, n.clone()).then(() => trim(c)); } return n; }))));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});

async function trim(c) { try { const ks = await c.keys(); if (ks.length < 300) return; let tot = 0; const sz = []; for (const k of ks) { const r = await c.match(k); const b = await r.blob(); sz.push([k, b.size]); tot += b.size; } for (let i = 0; i < sz.length && tot > CAP; i++) { await c.delete(sz[i][0]); tot -= sz[i][1]; } } catch (e) {} }

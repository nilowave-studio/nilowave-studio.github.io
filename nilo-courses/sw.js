/* Offline cache: the landing page and its media only. No data ever leaves the device. */
const BUILD = 'dev'; // rewritten by scripts/stamp-sw.mjs at build time
const CACHE = 'nilo-courses-' + BUILD;
const FILES = ['./', 'index.html', 'manifest.webmanifest'];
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
const STATIC = /\.(woff2?|png|jpe?g|webp|avif|svg|mp4|ico|gif)$/i;
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req)
      .then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return res; })
      .catch(() => caches.match(req).then(m => m || caches.match('index.html'))));
    return;
  }
  if (STATIC.test(url.pathname)) {
    e.respondWith(caches.match(req, { ignoreSearch: true })
      .then(m => m || fetch(req).then(res => {
        if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
        return res;
      }).catch(() => m)));
  }
});

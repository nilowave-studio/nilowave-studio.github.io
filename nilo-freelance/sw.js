/* Offline cache: app shell only. No data ever leaves the device. */
const BUILD = 'd9f8cd143'; // rewritten by scripts/stamp-sw.mjs at build time
const CACHE = 'nilo-freelance-' + BUILD;
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon.svg', 'icons/apple-touch-icon.png', 'css/app.css', 'css/theme.css', 'js/bundle.min.js', 'js/pdfdoc.js', 'js/pdf-assets.js', 'js/vendor-jspdf.js', 'js/boot.js', 'js/fx-coins.js', 'js/langs.js', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'fonts/cairo-latin-ext-400-normal.woff2', 'fonts/cairo-latin-ext-600-normal.woff2', 'fonts/cairo-latin-ext-700-normal.woff2', 'fonts/noto-sans-devanagari-devanagari-400-normal.woff2', 'fonts/noto-sans-devanagari-devanagari-700-normal.woff2', 'fonts/cairo-arabic-400-normal.woff2', 'fonts/cairo-arabic-600-normal.woff2', 'fonts/cairo-arabic-700-normal.woff2', 'fonts/cairo-latin-400-normal.woff2', 'fonts/cairo-latin-600-normal.woff2', 'fonts/cairo-latin-700-normal.woff2', 'img/grain.png', 'fonts/cormorant-garamond-latin-500-normal.woff2', 'fonts/cormorant-garamond-latin-ext-500-normal.woff2', 'fonts/cormorant-garamond-latin-500-italic.woff2', 'fonts/cormorant-garamond-latin-ext-500-italic.woff2', 'sounds/ui-success.wav', 'sounds/ui-error.wav', 'sounds/ui-open.wav', 'sounds/ui-close.wav', 'img/seal-icon.webp', 'img/seal-mark.webp'];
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
const STATIC = /\.(woff2?|png|jpe?g|webp|svg|wav|mp3|ico|gif)$/i;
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
      })));
    return;
  }
  // Scripts, styles and everything else: the network first, the cache only offline.
  // A new deploy must reach a device that already has the old files cached.
  e.respondWith(fetch(req)
    .then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return res; })
    .catch(() => caches.match(req, { ignoreSearch: true })));
});

/* Offline cache: app shell only. No data ever leaves the device. */
const BUILD = 'd9f8cd143'; // rewritten by scripts/stamp-sw.mjs at build time
const CACHE = 'nilo-finishes-' + BUILD;
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon.svg', 'icons/apple-touch-icon.png', 'css/app.css', 'css/theme.css', 'css/finishes.css', 'js/data.js', 'js/data2.js', 'js/data3.js', 'js/data4.js', 'js/home.js', 'js/app.js', 'js/app3.js', 'js/vendor-qrcode.js', 'js/app4.js', 'js/app5.js', 'js/app6.js', 'js/app7.js', 'js/app8.js', 'js/app9.js', 'js/app10.js', 'js/app11.js', 'js/app12.js', 'js/app13.js', 'js/app14.js', 'js/app15.js', 'js/app16.js', 'js/app17.js', 'js/app18.js', 'js/app19.js', 'js/app20.js', 'js/app21.js', 'js/app22.js', 'js/app2.js', 'js/shell.js', 'js/paint.js', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'fonts/noto-sans-arabic-arabic-400-normal.woff2', 'fonts/noto-sans-arabic-latin-ext-400-normal.woff2', 'fonts/noto-sans-arabic-latin-400-normal.woff2', 'fonts/noto-sans-arabic-arabic-700-normal.woff2', 'fonts/noto-sans-arabic-latin-ext-700-normal.woff2', 'fonts/noto-sans-arabic-latin-700-normal.woff2', 'fonts/inter-latin-ext-300-normal.woff2', 'fonts/inter-latin-300-normal.woff2', 'fonts/inter-latin-ext-400-normal.woff2', 'fonts/inter-latin-400-normal.woff2', 'fonts/inter-latin-ext-500-normal.woff2', 'fonts/inter-latin-500-normal.woff2', 'fonts/inter-latin-ext-600-normal.woff2', 'fonts/inter-latin-600-normal.woff2', 'fonts/cormorant-garamond-latin-ext-600-italic.woff2', 'fonts/cormorant-garamond-latin-600-italic.woff2', 'fonts/cormorant-garamond-latin-ext-600-normal.woff2', 'fonts/cormorant-garamond-latin-600-normal.woff2'];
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

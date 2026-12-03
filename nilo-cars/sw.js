/* Nilo Cars: offline app shell. All user data stays in localStorage. */
const CACHE = 'nilo-cars-v0.4.1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'js/data.js', 'js/app.js', 'icons/icon.svg', 'lib/sample.json', 'lib/img/fiat-128.webp', 'lib/img/ford-model-t.webp', 'lib/img/lada-niva.webp', 'lib/img/mercedes-benz-300-sl.webp', 'lib/img/mini.webp', 'lib/img/porsche-911.webp', 'lib/img/toyota-corolla.webp', 'lib/img/volkswagen-beetle.webp', 'icons/icon-192.png', 'icons/icon-512.png',
  'fonts/cairo-arabic-400-normal.woff2', 'fonts/cairo-arabic-600-normal.woff2', 'fonts/cairo-arabic-700-normal.woff2', 'fonts/cairo-latin-400-normal.woff2', 'fonts/cairo-latin-600-normal.woff2', 'fonts/cairo-latin-700-normal.woff2', 'fonts/cormorant-garamond-latin-500-normal.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});

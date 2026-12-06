/* Offline app shell only. Videos stream from YouTube and need a connection. */
const CACHE = 'nilo-courses-v1.5.24';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'js/data.js', 'js/app.js', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable.svg', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'fonts/cairo-arabic-400-normal.woff2', 'fonts/cairo-arabic-600-normal.woff2', 'fonts/cairo-arabic-700-normal.woff2', 'fonts/cairo-latin-400-normal.woff2', 'fonts/cairo-latin-600-normal.woff2', 'fonts/cairo-latin-700-normal.woff2', 'fonts/cormorant-garamond-latin-500-normal.woff2', '/assets/fonts/notosansarabic-400-arabic.woff2', '/assets/fonts/notosansarabic-600-arabic.woff2', '/assets/fonts/notosansarabic-700-arabic.woff2', '/assets/fonts/inter-400-latin.woff2', '/assets/fonts/cormorantgaramond-600-latin.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});

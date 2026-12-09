/* SheetCount offline shell: the app is one page, one script, five fonts and one
   sample plan, so the whole thing is cached on install and served from the cache
   first. A newer copy is written to the cache whenever the network answers. */
var C = 'sheetcount-v1';
var ASSETS = ['./', './index.html', './app.js', './manifest.webmanifest', './sample-plan.png',
  './fonts/inter-400.woff2', './fonts/inter-500.woff2', './fonts/inter-600.woff2',
  './fonts/jetbrains-mono-400.woff2', './fonts/jetbrains-mono-500.woff2',
  './icon-192.png', './icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== C; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || r.url.indexOf(self.location.origin) !== 0) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(function (hit) {
    var net = fetch(r).then(function (res) {
      if (res && res.ok) { var cp = res.clone(); caches.open(C).then(function (c) { c.put(r, cp); }); }
      return res;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});

/* Fills every "how many pieces" number on the page from one file:
   /assets/data/catalog.json, which scripts/build-catalog.mjs writes from the
   catalog pages themselves. No surface states its own count. */
(function () {
  'use strict';
  var slots = document.querySelectorAll('[data-catalog-count]');
  if (!slots.length) return;
  fetch('/assets/data/catalog.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      var n = d && d.counts && d.counts.entries;
      if (!n) return;
      for (var i = 0; i < slots.length; i++) slots[i].textContent = String(n);
    })
    .catch(function () { /* the number already in the HTML is the last generated one */ });
})();

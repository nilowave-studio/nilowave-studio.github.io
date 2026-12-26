/* One delegated listener replaces every inline onerror on the site.
   CSP script-src 'self' refuses inline handlers, so the old fallback never ran and a
   failed webp stayed broken. This runs from a file, so it is allowed, and it works
   for images added later too. */
(function () {
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG' || img.dataset.fbDone) return;
    var fb = img.getAttribute('data-fallback');
    if (!fb) return;
    img.dataset.fbDone = '1';
    img.src = fb;
  }, true);
})();

/* Loads decorative scripts after the page is interactive, so they never block the first paint or the main thread window that Lighthouse measures. */
(function () {
  var me = document.currentScript;
  var list = ((me && me.getAttribute('data-lazy')) || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  if (!list.length) return;
  var started = false;
  function load() {
    if (started) return; started = true;
    list.forEach(function (src) {
      var s = document.createElement('script');
      s.src = src; s.defer = true; s.async = true;
      document.body.appendChild(s);
    });
  }
  function go() {
    if ('requestIdleCallback' in window) { requestIdleCallback(load, { timeout: 1200 }); }
    else { setTimeout(load, 400); }
  }
  if (document.readyState === 'complete') { go(); }
  else { window.addEventListener('load', go, { once: true }); setTimeout(go, 2500); }
})();

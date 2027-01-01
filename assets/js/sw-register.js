/* Registers the service worker named in this tag's data-sw attribute. An external file because
 * the site's CSP allows inline script only by hash, and a new inline block would be blocked
 * silently - the page would look fine and the app would never work offline. */
(function () {
  var src = document.currentScript && document.currentScript.getAttribute('data-sw');
  if (!src || !('serviceWorker' in navigator)) return;
  addEventListener('load', function () {
    navigator.serviceWorker.register(src).catch(function () {});
  });
})();

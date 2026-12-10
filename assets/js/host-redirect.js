/* One repo serves two hosts: GitHub Pages at nilowave-studio.github.io and
   Cloudflare Pages at nilowave.pages.dev. A static meta refresh would send the
   pages.dev reader away too, so this file does nothing unless the browser is on
   the retired GitHub host; there it forwards the same path, query and hash. */
(function () {
  var OLD = 'nilowave-studio.github.io', NEW = 'nilowave.pages.dev';
  var h = location.hostname;
  if (h !== OLD && h.slice(-(OLD.length + 1)) !== '.' + OLD) return;
  location.replace('https://' + NEW + location.pathname + location.search + location.hash);
})();

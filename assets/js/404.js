/* 404: one language per URL. Arabic under /ar/, English everywhere else. */
(function () {
  var p = location.pathname || "/";
  var ar = p === "/ar" || p.indexOf("/ar/") === 0;
  var d = document.documentElement;
  try {
    if (ar) {
      d.lang = "ar";
      d.dir = "rtl";
      d.className = "is-ar";
      document.title = "الصفحة غير موجودة — Nilowave";
    }
  } catch (e) {}
  function prune() {
    try {
      var want = ar ? "ar" : "en";
      var blocks = document.querySelectorAll("[data-lang]");
      for (var i = blocks.length - 1; i >= 0; i--) {
        if (blocks[i].getAttribute("data-lang") !== want && blocks[i].parentNode) {
          blocks[i].parentNode.removeChild(blocks[i]);
        }
      }
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", prune);
  else prune();
})();

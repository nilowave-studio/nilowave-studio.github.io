/* The story text ships inside the HTML so crawlers and screen readers get it.
   The moment the real pages mount it is removed, so the same sentences never
   exist twice in the DOM. If the reader never mounts, it stays readable. */
(function () {
  "use strict";
  function boot() {
  var el = document.getElementById("nw-static-text");
  if (!el) return;
  var SEL = ".nw-sheet, [data-nw-panel], #rd-canvas, .rd-panel, #rd-img";
  var tries = 0, timer = null;

  /* the block is only a duplicate if the mounted pages actually contain text.
     Where the reader paints pages as images/canvas (the live site), the hidden
     text is the only text on the page and must stay for crawlers.
     Counts real words in any script: Arabic letters, or Latin letters in words
     of three or more. An image element never counts. */
  function words(t) {
    var ar = (t.match(/[\u0600-\u06FF]/g) || []).length;
    var la = (t.match(/[A-Za-z\u00C0-\u024F]{3,}/g) || []).length;
    return ar + la;
  }

  function mounted() {
    var nodes = document.querySelectorAll(SEL);
    if (!nodes.length) return false;
    var text = "";
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].tagName === "IMG" || nodes[i].tagName === "CANVAS") continue;
      text += nodes[i].innerText || "";
    }
    return words(text) > 200;
  }

  function drop() {
    if (!el || !el.parentNode) { stop(); return; }
    if (!mounted()) return;
    el.parentNode.removeChild(el);
    stop();
  }
  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
    if (mo) { mo.disconnect(); mo = null; }
  }

  var mo = new MutationObserver(drop);
  mo.observe(document.documentElement, { childList: true, subtree: true });
  timer = setInterval(function () {
    tries++;
    drop();
    if (tries > 120) stop();     /* 120 x 120ms = ~15s, then leave it be */
  }, 120);
  drop();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

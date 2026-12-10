/* The story text ships inside the HTML so crawlers and screen readers get it.
   The moment the real pages mount it is removed, so the same sentences never
   exist twice in the DOM. If the reader never mounts, it stays readable. */
(function () {
  "use strict";
  function boot() {
  var el = document.getElementById("nw-static-text");
  if (!el) return;
  var SEL = ".nw-sheet, [data-nw-panel], #rd-canvas, .rd-panel";
  var tries = 0, timer = null;

  /* the block is only a duplicate if the mounted pages actually contain text.
     Where the reader paints pages as images/canvas (the live site), the hidden
     text is the only text on the page and must stay for crawlers. */
  function mounted() {
    var nodes = document.querySelectorAll(SEL);
    if (!nodes.length) return false;
    var text = "";
    for (var i = 0; i < nodes.length; i++) text += nodes[i].innerText || "";
    return (text.match(/[\u0600-\u06FF]/g) || []).length > 200;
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
    if (tries > 120) stop();     /* 120 × 120ms = ~15s, then leave it be */
  }, 120);
  drop();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

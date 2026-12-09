/* Draws the first page of every card cover on the stories index. Covers live in two
   grids, so this paints each [data-cover] canvas, not just the first one, and retries
   until the card has a laid-out box (at defer time the grid may still be measuring). */
(function () {
  "use strict";

  function covers() { return [].slice.call(document.querySelectorAll("[data-cover]")); }

  function paintOne(cover) {
    var ep = cover.getAttribute("data-ep");
    if (!ep) return;
    NwTiles.page(ep, 1).then(function (res) {
      var tries = 0;
      (function tick() {
        if (NwTiles.paint(cover, res.canvas, {})) return;
        if (tries++ < 80) setTimeout(tick, 120);
      })();
    }).catch(function () {});
  }

  function paintAll() { covers().forEach(paintOne); }

  if (document.readyState === "complete") paintAll();
  else window.addEventListener("load", paintAll);

  var rt = null;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(paintAll, 200);
  });
})();

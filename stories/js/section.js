(function () {
  "use strict";
  var cover = document.querySelector("[data-cover]");
  if (!cover) return;
  var ep = cover.getAttribute("data-ep");
  var pageCanvas = null, tries = 0;

  function draw() {
    if (!pageCanvas) return;
    var box = NwTiles.paint(cover, pageCanvas, {});
    if (!box && tries++ < 25) setTimeout(draw, 120);
  }

  NwTiles.page(ep, 1).then(function (res) {
    pageCanvas = res.canvas;
    draw();
    window.addEventListener("resize", function () { tries = 0; draw(); });
  }).catch(function () {});
})();

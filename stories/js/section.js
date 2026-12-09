(function () {
  "use strict";
  var cover = document.querySelector("[data-cover]");
  if (!cover) return;
  var ep = cover.getAttribute("data-ep");
  NwTiles.page(ep, 1).then(function (res) {
    NwTiles.paint(cover, res.canvas, {});
  }).catch(function () {});
})();

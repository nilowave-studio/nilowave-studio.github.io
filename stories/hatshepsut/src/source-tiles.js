/* ============================================================================
   source-tiles.js — LIVE page source.
   Plugs the existing tile reader (stories/js/tiles.js) into the paper layer
   without touching tiles.js: it only calls NwTiles.session / page / paint.
   The paper layer keeps ownership of paper, binding band, top edge, shadow.
   ========================================================================== */
(function () {
  "use strict";

  function source(ep) {
    return {
      fill: function (sheet, idx) {
        return window.NwTiles.page(ep, idx + 1).then(function (res) {
          var cv = res.canvas;
          cv.style.position = "absolute";
          cv.style.inset = "0";
          cv.style.width = "100%";
          cv.style.height = "100%";
          cv.style.objectFit = "cover";
          cv.style.display = "block";
          sheet.innerHTML = "";
          sheet.appendChild(cv);
        });
      }
    };
  }

  window.NwTilesSource = source;
})();

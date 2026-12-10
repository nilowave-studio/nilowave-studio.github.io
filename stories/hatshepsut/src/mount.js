(function () {
  var q = new URLSearchParams(location.search);
  var capture = q.has("capture");
  var useTiles = q.get("src") === "tiles";
  var ep = q.get("ep") || document.body.getAttribute("data-ep") || "hatshepsut";

  var source, pages;
  if (useTiles && window.NwTiles) {
    source = window.NwTilesSource(ep);
    pages = 13;                       /* replaced by NwTiles.session() */
    if (window.NwTiles.session) {
      window.NwTiles.session(ep).then(function (s) { pages = s.pages || pages; });
    }
  } else {
    source = window.NwDemoSource;
    pages = window.NW_CONTENT.pages.length;
  }

  document.documentElement.classList.toggle("is-capture", capture);

  window.NwPaper.mount({
    stage: document.getElementById("stage"),
    rowsEl: document.getElementById("rows"),
    viewportEl: document.getElementById("viewport"),
    source: source,
    pages: pages,
    capture: capture
  }).then(function (paper) {
    paper.hazeEl = document.getElementById("haze");
    paper.labelEl = document.getElementById("statusLabel");
    if (!capture) {
      setTimeout(function () {
        var l = document.getElementById("statusLabel");
        if (l) l.textContent = "";
      }, 2400);
    }
    if (capture) {
      /* wait for fonts + images before the first frame is grabbed */
      document.fonts.ready.then(function () {
        window.__ready = true;
        window.__seek(0);
      });
    }
  });
})();

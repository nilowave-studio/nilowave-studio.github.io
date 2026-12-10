(function () {
  var q = new URLSearchParams(location.search);
  var capture = q.has("capture");
  /* "" is the published book: pages are plain files under /stories/p/<ep>/.
     "demo" is the built-in demo pages, kept for design work and capture runs. */
  var mode = q.get("src") || "";
  var ep = q.get("ep") || document.body.getAttribute("data-ep") || "hatshepsut";

  document.documentElement.classList.toggle("is-capture", capture);

  function start(source, pages) {
    return window.NwPaper.mount({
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
      return paper;
    });
  }

  if (mode === "tiles" && window.NwTiles) {
    var pages = 13;                       /* replaced by NwTiles.session() */
    if (window.NwTiles.session) {
      window.NwTiles.session(ep).then(function (s) { pages = s.pages || pages; });
    }
    start(window.NwTilesSource(ep), pages);
  } else if (mode === "demo" || !window.NwStatic) {
    start(window.NwDemoSource, window.NW_CONTENT.pages.length);
  } else {
    window.NwStatic.load(ep).then(function (man) {
      return start(window.NwStatic.source(ep, man), man.count);
    }).catch(function () {
      var l = document.getElementById("statusLabel");
      if (l) l.textContent = "تعذّر تحميل القصة. حدّث الصفحة.";
    });
  }
})();

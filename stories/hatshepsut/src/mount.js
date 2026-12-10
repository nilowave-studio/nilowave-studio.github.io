/* Mounts the book reader. Kept as a file, not inline, because the site CSP
   allows self-hosted scripts and a fixed list of hashes. */
(function () {
  var q = new URLSearchParams(location.search);
  var capture = q.has("capture");
  var ep = q.get("ep") || document.body.getAttribute("data-ep") || "hatshepsut";

  document.documentElement.classList.toggle("is-capture", capture);

  /* the real site reads its pages from the signed tiles, the way the old reader
     did; the demo text is only a fallback for a page opened off the site */
  function mountWith(source, pages) {
    return window.NwPaper.mount({
      stage: document.getElementById("stage"),
      rowsEl: document.getElementById("rows"),
      viewportEl: document.getElementById("viewport"),
      source: source,
      pages: pages,
      capture: capture
    });
  }

  function after(paper) {
    paper.hazeEl = document.getElementById("haze");
    paper.labelEl = document.getElementById("statusLabel");
    if (!capture) {
      setTimeout(function () {
        var l = document.getElementById("statusLabel");
        if (l) l.textContent = "";
      }, 2400);
    }
    if (capture) {
      document.fonts.ready.then(function () {
        window.__ready = true;
        window.__seek(0);
      });
    }
  }

  var demo = q.get("src") === "demo" || !(window.NwTiles && window.NwTilesSource);
  if (demo) {
    mountWith(window.NwDemoSource, window.NW_CONTENT.pages.length).then(after);
  } else {
    window.NwTiles.session(ep).then(function (s) {
      return mountWith(window.NwTilesSource(ep), s.pages || 12);
    }).then(after).catch(function () {
      /* never show demo text to a real reader: say it failed instead */
      var l = document.getElementById("statusLabel");
      if (l) l.textContent = "تعذّر تحميل القصة. حدّث الصفحة.";
    });
  }
})();

(function(){
  var st=document.getElementById("stage");
  function k(){ var h=st.clientHeight||0; if(h>200) st.style.setProperty("--k",(h/768).toFixed(4)); }
  k(); requestAnimationFrame(k); window.addEventListener("load",k);
  window.addEventListener("resize",k);
})();

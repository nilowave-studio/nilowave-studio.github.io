/* ============================================================================
   text-layer.js — the real text of the book, set into the page's own lower
   band. PHONE ONLY (<820px). The panel is live: it paints over the burnt-in
   type of the artwork, so the same words are never on the page twice.

   Geometry comes from /stories/p/<ep>/panel.json, measured from the artwork
   itself: panel_band is the strip that must be painted over, bg is its colour.
   The panel grows upward from the real text, so it always covers that strip.
   ========================================================================== */
(function () {
  "use strict";

  var Q = new URLSearchParams(location.search);
  if (Q.has("capture")) return;                                  /* frame-exact renders stay untouched */
  if (!window.matchMedia("(max-width: 819px)").matches) return;  /* desktop untouched */
  if (!window.NwPaper || !window.NwPaper.mount) return;

  var ep = document.body.getAttribute("data-ep") || "hatshepsut";
  var data = null, geom = null, mounted = null;
  var FOOTER = 0.0508;  /* the printed footer bar starts at 490/512: the panel stops 4px above it */

  function band(n) {
    if (!geom || !geom.pages) return null;
    for (var i = 0; i < geom.pages.length; i++) if (geom.pages[i].page === n) return geom.pages[i];
    return null;
  }

  function place(sheet, el, n) {
    var h = sheet.clientHeight || 0;
    if (!h) return;
    var footer = Math.round(h * FOOTER);
    el.style.bottom = footer + "px";
    var g = band(n);
    if (g && g.panel_band) {
      /* top of the strip that must disappear, in page pixels */
      var stripTop = (g.panel_band.y / 1170) * h;
      var need = Math.round(h - footer - stripTop);
      el.style.minHeight = Math.max(0, need) + "px";
      el.style.background = g.bg || "#0b1320";
    }
  }

  function paint(paper) {
    if (!data || !paper || !paper.rowsEl) return;
    var rows = paper.rowsEl.querySelectorAll(".nw-row");
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var sheet = row.querySelector(".nw-sheet");
      if (!sheet) continue;
      var n = parseInt(sheet.getAttribute("data-page"), 10);
      if (!(n > 1)) continue;                     /* the cover carries its own title */
      var paras = data.pages && data.pages[n - 1];
      if (!paras || !paras.length) continue;

      var box = row.querySelector(".nw-page-text");
      if (!box) {
        box = document.createElement("div");
        box.className = "nw-page-text";
        box.setAttribute("dir", "rtl");
        box.setAttribute("lang", "ar");
        box.setAttribute("data-page", String(n));
        for (var p = 0; p < paras.length; p++) {
          var el = document.createElement("p");
          el.textContent = paras[p];              /* text, never markup */
          box.appendChild(el);
        }
        sheet.appendChild(box);
      }
      place(sheet, box, n);
    }
    document.documentElement.classList.add("has-page-text");
  }

  function relayout() {
    if (!mounted || !mounted.rowsEl) return;
    var boxes = mounted.rowsEl.querySelectorAll(".nw-page-text");
    for (var i = 0; i < boxes.length; i++) {
      var sheet = boxes[i].parentNode;
      place(sheet, boxes[i], parseInt(boxes[i].getAttribute("data-page"), 10));
    }
  }

  var orig = window.NwPaper.mount;
  window.NwPaper.mount = function (opts) {
    return orig.call(window.NwPaper, opts).then(function (paper) {
      mounted = paper;
      paint(paper);
      return paper;
    });
  };

  var got = 0;
  function ready() { if (++got === 2) paint(mounted || window.__paper); }

  fetch("/stories/p/" + ep + "/text.json", { cache: "force-cache" })
    .then(function (r) { if (!r.ok) throw new Error("text.json " + r.status); return r.json(); })
    .then(function (d) { data = d; ready(); })
    .catch(function (e) { console.warn("[text] no text layer", e); });

  fetch("/stories/p/" + ep + "/panel.json", { cache: "force-cache" })
    .then(function (r) { if (!r.ok) throw new Error("panel.json " + r.status); return r.json(); })
    .then(function (d) { geom = d; ready(); })
    .catch(function (e) { console.warn("[text] no panel geometry", e); });

  var t;
  window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(relayout, 150); });
})();

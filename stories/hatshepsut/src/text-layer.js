/* ============================================================================
   text-layer.js — the real text of the book, under each illustration.
   PHONE ONLY. The words come from /stories/p/<ep>/text.json, typed out from
   the book's own pages (not OCR), so they can be selected, copied and found.

   It adds one block per page inside the scrolling viewport, after the sheet:
     .nw-row > .nw-sheet (the artwork)  +  .nw-page-text (its text)
   Nothing here touches the paper layer's geometry, and on a desktop
   (>= 820px) or in capture mode this file does nothing at all.
   ========================================================================== */
(function () {
  "use strict";

  var Q = new URLSearchParams(location.search);
  if (Q.has("capture")) return;
  /* KILL SWITCH: the layer is only drawn when asked for (?tl=1). While the
     burnt-in text is still part of the artwork, a page that shows both is a
     page with the same words twice — so the public page draws neither. */
  if (Q.get("tl") !== "1") return;                          /* frame-exact renders stay untouched */
  if (!window.matchMedia("(max-width: 819px)").matches) return;  /* desktop untouched */
  if (!window.NwPaper || !window.NwPaper.mount) return;

  var ep = document.body.getAttribute("data-ep") || "hatshepsut";
  var data = null;
  var mounted = null;

  function paint(paper) {
    if (!data || !paper || !paper.rowsEl) return;
    var rows = paper.rowsEl.querySelectorAll(".nw-row");
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (row.querySelector(".nw-page-text")) continue;
      var sheet = row.querySelector(".nw-sheet");
      if (!sheet) continue;
      var n = parseInt(sheet.getAttribute("data-page"), 10);
      var paras = data.pages && data.pages[n - 1];
      if (!paras || !paras.length) continue;

      var box = document.createElement("div");
      box.className = "nw-page-text";
      box.setAttribute("dir", "rtl");
      box.setAttribute("lang", "ar");
      box.setAttribute("data-page", String(n));
      for (var p = 0; p < paras.length; p++) {
        var el = document.createElement("p");
        el.textContent = paras[p];       /* text, never markup */
        box.appendChild(el);
      }
      row.appendChild(box);
    }
    document.documentElement.classList.add("has-page-text");
  }

  /* hook the mount so the text lands with the pages, then again when the
     json arrives, whichever comes first */
  var orig = window.NwPaper.mount;
  window.NwPaper.mount = function (opts) {
    return orig.call(window.NwPaper, opts).then(function (paper) {
      mounted = paper;
      paint(paper);
      return paper;
    });
  };

  fetch("/stories/p/" + ep + "/text.json", { cache: "force-cache" })
    .then(function (r) {
      if (!r.ok) throw new Error("text.json " + r.status);
      return r.json();
    })
    .then(function (d) {
      data = d;
      paint(mounted || window.__paper);
    })
    .catch(function (e) {
      console.warn("[text] no text layer for this episode", e);
    });
})();

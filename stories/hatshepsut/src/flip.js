/* The page turns like paper, driven by the reader's own scroll position.
   No new timing: the scroll event is already at frame rate, so the turn
   starts the instant the finger moves.

   Two shapes, one rule: the sheet that leaves the binding turns about the
   binding and collapses to a line there.
   - A phone shows one sheet per row, so that sheet turns about its own
     bound edge: Arabic right, English left, 0 -> -90 / +90.
   - A spread shows two sheets side by side. Only the sheet on the binding
     side turns, and it turns about the gutter, so the other sheet keeps its
     place and the perspective has something to bend.

   A shadow crosses the sheet as it comes round, the sheet behind it dims,
   and only the front face shows. Nothing here runs in capture mode or when
   the reader asked for reduced motion. */
(function () {
  "use strict";
  if (new URLSearchParams(location.search).has("capture")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var vp = document.querySelector(".nw-viewport");
  if (!vp) return;
  var rtl = (document.documentElement.getAttribute("dir") || document.body.getAttribute("dir") || "rtl") === "rtl";
  var dir = rtl ? -1 : 1;

  document.documentElement.setAttribute("data-flip", "on");

  var raf = 0;

  function onePerRow() {
    return !window.matchMedia("(min-width: 820px)").matches;
  }

  /* the sheet of this row that turns, and the edge it turns about */
  function turner(row) {
    var sheets = row.querySelectorAll(".nw-sheet");
    if (!sheets.length) return null;
    if (onePerRow()) {
      return { sheet: sheets[0], origin: rtl ? "right center" : "left center" };
    }
    /* RTL: the bound sheet is the one on the right (the first in the row,
       because the row itself runs right to left); it turns about its left
       edge, which is the gutter. LTR is the mirror image. */
    return rtl
      ? { sheet: sheets[0], origin: "left center" }
      : { sheet: sheets[sheets.length - 1], origin: "right center" };
  }

  function dress(sheet) {
    if (sheet.__dressed) return;
    var back = document.createElement("div");
    back.className = "nw-flipback";
    var glow = document.createElement("div");
    glow.className = "nw-flipglow";
    sheet.appendChild(back);
    sheet.appendChild(glow);
    sheet.__dressed = true;
  }

  function paint() {
    raf = 0;
    var rowH = vp.clientHeight || 1;
    var rows = vp.querySelectorAll(".nw-row");
    for (var i = 0; i < rows.length; i++) {
      var t = turner(rows[i]);
      if (!t) continue;
      var sheet = t.sheet;
      dress(sheet);
      var back = sheet.querySelector(".nw-flipback");
      var glow = sheet.querySelector(".nw-flipglow");
      var off = rows[i].offsetTop - vp.scrollTop;
      var a = -off / rowH;
      if (a < 0) a = 0; else if (a > 1) a = 1;
      if (a === 0) {
        sheet.style.transform = ""; sheet.style.boxShadow = ""; sheet.style.willChange = "";
        sheet.style.transformOrigin = t.origin;
        back.style.opacity = "0"; glow.style.opacity = "0";
        continue;
      }
      var deg = a * 90 * dir;
      sheet.style.transformOrigin = t.origin;
      sheet.style.transform = "rotateY(" + deg.toFixed(2) + "deg) translateZ(8px)";
      sheet.style.backfaceVisibility = "hidden";
      sheet.style.willChange = "transform";
      back.style.opacity = a > 0.5 ? "1" : "0";
      glow.style.opacity = (Math.sin(Math.PI * a) * 0.9).toFixed(3);
    }
  }
  function onScroll() { if (!raf) raf = requestAnimationFrame(paint); }

  vp.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  setTimeout(paint, 400);
  setTimeout(paint, 1400);
})();

/* The page turns like paper, driven by the reader's own scroll position.
   No new timing: the scroll event is already at frame rate, so the turn
   starts the instant the finger moves.

   Arabic: binding on the right, the free edge swings towards the reader
   (0 -> -90deg). English: binding on the left, 0 -> +90deg. A shadow crosses
   the sheet as it comes round, and only the front face shows.
   Nothing here runs on a desktop (>=820px) or in capture mode. */
(function () {
  "use strict";
  if (new URLSearchParams(location.search).has("capture")) return;
  if (!window.matchMedia("(max-width: 819px)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var vp = document.querySelector(".nw-viewport");
  if (!vp) return;
  var rtl = (document.documentElement.getAttribute("dir") || document.body.getAttribute("dir") || "rtl") === "rtl";
  var dir = rtl ? -1 : 1;

  vp.style.perspective = "1100px";
  vp.style.perspectiveOrigin = "50% 50%";

  var raf = 0;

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
      var sheet = rows[i].querySelector(".nw-sheet");
      if (!sheet) continue;
      dress(sheet);
      var back = sheet.querySelector(".nw-flipback");
      var glow = sheet.querySelector(".nw-flipglow");
      var next = rows[i + 1] && rows[i + 1].querySelector(".nw-sheet");
      var off = rows[i].offsetTop - vp.scrollTop;
      var a = -off / rowH;
      if (a < 0) a = 0; else if (a > 1) a = 1;
      if (a === 0) {
        sheet.style.transform = ""; sheet.style.boxShadow = ""; sheet.style.willChange = "";
        back.style.opacity = "0"; glow.style.opacity = "0";
        if (next) next.style.filter = "";
        continue;
      }
      var deg = a * 90 * dir;
      sheet.style.transformOrigin = rtl ? "right center" : "left center";
      sheet.style.transform = "rotateY(" + deg.toFixed(2) + "deg) translateZ(8px)";
      sheet.style.backfaceVisibility = "hidden";
      sheet.style.willChange = "transform";
      back.style.opacity = a > 0.5 ? "1" : "0";
      glow.style.opacity = (Math.sin(Math.PI * a) * 0.9).toFixed(3);
      if (next) next.style.filter = "brightness(" + (1 - 0.16 * Math.sin(Math.PI * Math.min(1, a * 1.15))).toFixed(3) + ")";
    }
  }
  function onScroll() { if (!raf) raf = requestAnimationFrame(paint); }

  vp.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  setTimeout(paint, 400);
})();

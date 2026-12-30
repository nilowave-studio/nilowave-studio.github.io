/* English story reader: the English edition is a set of finished pages, one image per
   page, so the reader only turns pages. 13 pages: a cover, 11 of story and one of sources. */
(function () {
  "use strict";
  var EP = document.body.getAttribute("data-ep") || "";
  var img = document.getElementById("rd-img");
  var btnPrev = document.getElementById("rd-prev");
  var btnNext = document.getElementById("rd-next");
  var countEl = document.getElementById("rd-count");
  var msg = document.getElementById("rd-msg");
  var TOTAL = 13;
  var page = 1;
  var touchX = null;
  var stageEl = document.getElementById("rd-stage");
  var lamp = window.NwMotion ? NwMotion.lamp(stageEl) : null;

  function url(n) {
    return "/stories/pages-en/" + EP + "/p-" + (n < 10 ? "0" + n : "" + n) + ".jpg";
  }

  function preload(n) {
    if (n >= 1 && n <= TOTAL) { var i = new Image(); i.src = url(n); }
  }

  function show(n) {
    if (n < 1 || n > TOTAL) return;
    var from = page;
    page = n;
    countEl.textContent = "Page " + n + " of " + TOTAL;
    btnPrev.disabled = n <= 1;
    btnNext.disabled = n >= TOTAL;
    var leaving = (img.getAttribute("src") && window.NwMotion) ? NwMotion.snap(img) : null;
    var next = url(n);
    /* First paint: the page already points at this image. Re-assigning src asks
       the server for the file a second time, and if it is still in flight it can
       cancel the first request. Wait for the one already running instead. */
    if (img.getAttribute("src") === next) {
      if (img.complete && img.naturalWidth) {
        if (lamp) lamp.hide();
        img.alt = document.querySelector(".rd-title").textContent + ", page " + n;
        if (msg) msg.textContent = "";
        setTimeout(function () { preload(n + 1); }, 900);
        return;
      }
      img.onload = function () {
        img.onload = null;
        if (lamp) lamp.hide();
        img.alt = document.querySelector(".rd-title").textContent + ", page " + n;
        if (msg) msg.textContent = "";
        setTimeout(function () { preload(n + 1); }, 900);
      };
      return;
    }
    if (lamp) lamp.show(0, "Loading page " + n + "…");
    /* One request per page, not two: the visible image is the one that loads, and
       the turn runs when it is decoded. A separate Image() probe asked the server
       for the same file again before the page had even been shown. */
    img.onload = function () {
      img.onload = null; img.onerror = null;
      if (lamp) lamp.hide();
      img.alt = document.querySelector(".rd-title").textContent + ", page " + n;
      if (msg) msg.textContent = "";
      var dur = 0;
      if (leaving) dur = NwMotion.turn(stageEl, leaving, img, n < from ? "prev" : "next");
      setTimeout(function () { preload(n + 1); preload(n - 1); }, dur + 900);
    };
    img.onerror = function () {
      img.onload = null; img.onerror = null;
      if (lamp) lamp.hide();
      if (msg) msg.textContent = "This page did not load. Check the connection and try again.";
    };
    img.src = next;
  }

  btnPrev.addEventListener("click", function () { show(page - 1); });
  btnNext.addEventListener("click", function () { show(page + 1); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "PageDown") { show(page + 1); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { show(page - 1); }
  });

  var stage = document.getElementById("rd-stage");
  if (stage) {
    stage.addEventListener("touchstart", function (e) {
      touchX = e.changedTouches[0].clientX;
    }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) { show(dx < 0 ? page + 1 : page - 1); }
      touchX = null;
    }, { passive: true });
  }

  show(1);
})();

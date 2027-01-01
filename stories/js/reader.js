/* Story reader. Pages arrive as tile fragments, are composited on canvas with a
   session id on the element, and the canvas is wiped whenever the tab loses focus. */
(function () {
  "use strict";
  var EP = document.body.getAttribute("data-ep") || "";
  var stage = document.getElementById("rd-stage");
  var canvas = document.getElementById("rd-canvas");
  var blank = document.getElementById("rd-blank");
  var msg = document.getElementById("rd-msg");
  var btnPrev = document.getElementById("rd-prev");
  var btnNext = document.getElementById("rd-next");
  var countEl = document.getElementById("rd-count");
  var total = parseInt(document.body.getAttribute("data-pages") || "0", 10);
  var page = 1, current = null, busy = false;
  var lamp = window.NwMotion ? NwMotion.lamp(stage) : null;

  /* A reader who hits the rate limit must SEE why the page stopped, not only hear it.
     The status line is screen-reader only by design, so this draws its own banner. */
  function showBanner(text) {
    var el = document.getElementById("rd-rate");
    if (!el) {
      el = document.createElement("div");
      el.id = "rd-rate";
      el.setAttribute("role", "alert");
      el.style.cssText = "position:fixed;left:12px;right:12px;top:12px;z-index:50;" +
        "padding:12px 14px;border-radius:12px;font:600 14px/1.6 inherit;" +
        "background:#12263f;color:#f4e9cf;border:1px solid rgba(212,175,55,.45);" +
        "box-shadow:0 8px 24px rgba(0,0,0,.35);text-align:center";
      document.body.appendChild(el);
    }
    el.textContent = text;
  }

  function say(t) {
    if (!msg) return;
    msg.textContent = t || "";
    msg.classList.toggle("on", !!t);
  }

  function setCount() {
    if (!total) { countEl.textContent = ""; return; }
    countEl.textContent = "صفحة " + NwTiles.arNum(page) + " من " + NwTiles.arNum(total);
    btnPrev.disabled = page <= 1;
    btnNext.disabled = page >= total;
    /* Point the canvas at the text of the page on screen, so a screen reader reads
       that page and not page one. Pages without a text block fall back to the
       whole story, and a story with no text at all drops the reference. */
    var sr = document.getElementById("nw-p" + page) ? "nw-p" + page
           : (document.getElementById("nw-sr-only") ? "nw-sr-only" : "");
    if (sr) canvas.setAttribute("aria-describedby", sr);
    else canvas.removeAttribute("aria-describedby");
  }

  function render() {
    if (!current || blank.classList.contains("on")) return;
    NwTiles.paint(canvas, current);
  }

  function show(n) {
    if (busy || n < 1 || n > total) return;
    var from = page;
    busy = true;
    page = n;
    setCount();
    say("جارٍ تحميل الصفحة…");
    if (lamp) lamp.show(0, "جارٍ تحميل الصفحة…");
    NwTiles.page(EP, page, function (done, all) {
      var pct = Math.round((done / all) * 100);
      say("جارٍ تحميل الصفحة… " + NwTiles.arNum(pct) + "٪");
      if (lamp) lamp.progress(pct, "جارٍ تحميل الصفحة… " + NwTiles.arNum(pct) + "٪");
    }).then(function (res) {
      /* the copy of the page on screen has to be taken before the new one is drawn */
      var leaving = (current && window.NwMotion) ? NwMotion.snap(canvas) : null;
      current = res.canvas;
      /* the session id stays on the element for support, never on the page */
      if (canvas.dataset) { canvas.dataset.session = res.session.sid || ""; canvas.dataset.clock = res.session.clock || ""; }
      say("");
      if (lamp) lamp.hide();
      render();
      var dur = 0;
      if (leaving) dur = NwMotion.turn(stage, leaving, canvas, n < from ? "prev" : "next");
      if (dur) setTimeout(function () { busy = false; }, dur);
      else busy = false;
      if (page < total) NwTiles.page(EP, page + 1).catch(function () {});
    }).catch(function () {
      say("تعذّر تحميل الصفحة. جرّب تحديث الصفحة.");
      if (lamp) lamp.hide();
      busy = false;
    });
  }

  function wipe() {
    if (lamp) lamp.hide();
    NwTiles.clear(canvas);
    blank.classList.add("on");
    say("");
  }
  function restore() {
    blank.classList.remove("on");
    render();
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) wipe(); else restore();
  });
  window.addEventListener("blur", wipe);
  window.addEventListener("focus", function () {
    if (!document.hidden) restore();
  });

  btnPrev.addEventListener("click", function () { show(page - 1); });
  btnNext.addEventListener("click", function () { show(page + 1); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(page + 1);
    if (e.key === "ArrowRight") show(page - 1);
  });

  var sx = 0, sy = 0, tracking = false;
  stage.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; tracking = true;
  }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (!tracking) return;
    tracking = false;
    var t = e.changedTouches[0];
    var dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    if (dx < 0) show(page + 1); else show(page - 1);
  }, { passive: true });

  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(render, 120);
  });

  ["contextmenu", "dragstart", "selectstart"].forEach(function (ev) {
    document.addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false });
  });

  NwTiles.session(EP).then(function (s) {
    total = s.pages || total;
    setCount();
    show(1);
  }).catch(function (e) {
    if (e && e.rate) {
      say(e.message);
      showBanner(e.message);
      setTimeout(function () { location.reload(); }, (Number(e.retry) + 1) * 1000);
      return;
    }
    say("تعذّر بدء القارئ. حدّث الصفحة.");
  });
})();

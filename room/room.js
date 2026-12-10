/* Nilowave Room: the walk. External file because the site CSP forbids inline script. */
(function () {
  "use strict";
  var track = document.getElementById("track");
  var room = document.getElementById("room");
  var entry = document.getElementById("entry");
  var fill = document.getElementById("railfill");
  var ex = [].slice.call(document.querySelectorAll(".ex"));
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var centers = [], cam = 0, raf = 0;

  function measure() {
    centers = ex.map(function (el) { return el.offsetLeft + el.offsetWidth / 2; });
  }

  function ease(t) { return t * t * (3 - 2 * t); }

  function frame() {
    raf = 0;
    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var p = Math.min(1, Math.max(0, window.scrollY / max));
    var stops = centers.length - 1;
    var t = p * stops;
    var i = Math.min(stops, Math.floor(t));
    var f = t - i;
    var a = centers[i];
    var b = centers[Math.min(stops, i + 1)];
    var x = a + (b - a) * (reduce ? Math.round(f) : ease(f)) - window.innerWidth / 2;

    track.style.transform = "translate3d(" + (-x).toFixed(2) + "px,0,0)";
    room.style.transform = "translate3d(" + (-x * 0.18).toFixed(2) + "px,0,0) scale(1.06)";
    fill.style.height = (p * 100).toFixed(2) + "%";
    entry.classList.toggle("is-gone", p > 0.02);

    /* the plinth nearest the middle of the room is the one in the light */
    var mid = window.innerWidth / 2;
    for (var k = 0; k < ex.length; k++) {
      var d = Math.min(1, Math.abs(centers[k] - x - mid) / Math.max(window.innerWidth * 0.55, 420));
      var s = 1 - d * 0.14;
      ex[k].style.transform = "scale(" + s.toFixed(4) + ")";
      ex[k].style.filter = "brightness(" + (1 - d * 0.45).toFixed(3) + ")";
      ex[k].style.zIndex = String(100 - Math.round(d * 50));
    }
  }

  function onScroll() { if (!raf) raf = requestAnimationFrame(frame); }

  var door = document.getElementById("door");
  var MAPS = { ar: "/ar/tools/egypt-map/", en: "/tools/egypt-map/en/" };
  function doorHref(lang) { if (door) door.setAttribute("href", MAPS[lang] || MAPS.en); }
  doorHref(document.body.getAttribute("data-lang") || "en");

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.getAttribute("data-set");
      document.body.setAttribute("data-lang", lang);
      document.documentElement.setAttribute("lang", lang);
      document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
      document.querySelectorAll(".lang button").forEach(function (o) {
        o.setAttribute("aria-pressed", String(o === b));
      });
      doorHref(lang);
      measure(); frame();
    });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { measure(); frame(); });
  window.addEventListener("load", function () { measure(); frame(); });
  measure(); frame();
})();

/* English reader: the page turns.
   The English edition is a finished image per page, so this file does not
   navigate anything. It only watches the two buttons (and the arrow keys) in
   the capture phase, and the moment one is pressed it lays a copy of the page
   that is about to leave over the stage and turns that copy 0 -> 90 degrees in
   450 ms, with the cream back of a leaf and a shadow crossing it. The reader's
   own show() runs untouched underneath and swaps the image as usual.

   Nothing here runs when the reader asked for reduced motion: the page simply
   changes, exactly as it does today. */
(function () {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var stage = document.getElementById("rd-stage");
  var img = document.getElementById("rd-img");
  var prev = document.getElementById("rd-prev");
  var next = document.getElementById("rd-next");
  if (!stage || !img || (!prev && !next)) return;

  var DUR = 450;
  var busy = false;

  function leaf() {
    var r = img.getBoundingClientRect();
    var s = stage.getBoundingClientRect();
    var el = document.createElement("div");
    el.className = "fe-flip";
    el.style.left = (r.left - s.left) + "px";
    el.style.top = (r.top - s.top) + "px";
    el.style.width = r.width + "px";
    el.style.height = r.height + "px";

    var face = document.createElement("img");
    face.src = img.currentSrc || img.src;
    face.alt = "";
    el.appendChild(face);

    var back = document.createElement("div");
    back.className = "fe-flipback";
    var glow = document.createElement("div");
    glow.className = "fe-flipglow";
    el.appendChild(back);
    el.appendChild(glow);
    stage.appendChild(el);
    return { el: el, back: back, glow: glow };
  }

  function turn() {
    if (busy) return;
    busy = true;
    var o = leaf();
    var t0 = performance.now();

    function frame(now) {
      var a = Math.min(1, (now - t0) / DUR);
      o.el.style.transform = "rotateY(" + (a * 90).toFixed(2) + "deg)";
      o.back.style.opacity = a > 0.5 ? "1" : "0";
      o.glow.style.opacity = (Math.sin(Math.PI * a) * 0.9).toFixed(3);
      if (a >= 1) {
        if (o.el.parentNode) o.el.parentNode.removeChild(o.el);
        busy = false;
      } else {
        requestAnimationFrame(frame);
      }
    }
    requestAnimationFrame(frame);
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var btn = t.closest("#rd-prev, #rd-next");
    if (!btn || btn.disabled) return;
    turn();                                  /* read only: the reader's own handler still runs */
  }, true);

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "PageDown" || e.key === "PageUp") turn();
  }, true);
})();

/* The corridor ends at the door. Once the walk is nearly over, the door opens onto the
   map: a real, clickable way out instead of a dead end. */
(function () {
  "use strict";
  var panel = document.getElementById("gate-open");
  if (!panel) return;
  var shown = false;

  function progress() {
    var doc = document.documentElement;
    var max = (doc.scrollHeight - window.innerHeight) || 1;
    return (window.scrollY || doc.scrollTop || 0) / max;
  }

  function tick() {
    var p = progress();
    var near = p > 0.94;
    if (near !== shown) {
      shown = near;
      panel.classList.toggle("on", near);
      panel.setAttribute("aria-hidden", near ? "false" : "true");
    }
    requestAnimationFrame(tick);
  }

  if (document.readyState === "complete") tick();
  else window.addEventListener("load", tick);
})();

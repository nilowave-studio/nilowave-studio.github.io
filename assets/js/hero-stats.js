/* Nile numbers in the hero: the final value is already in the DOM; this only animates to it. */
(function () {
  'use strict';
  var nodes = document.querySelectorAll('.nstat-n[data-n]');
  if (!nodes.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var DUR = 900;
  Array.prototype.forEach.call(nodes, function (el) {
    var target = parseInt(el.getAttribute('data-n'), 10);
    if (isNaN(target)) return;
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / DUR);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = String(target);
    }
    el.textContent = '0';
    requestAnimationFrame(step);
  });
})();

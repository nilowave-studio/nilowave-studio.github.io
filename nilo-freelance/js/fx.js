/* Nilo Freelance FX: a soft gold coin-spark when something gets finished.
   Runs only where it is safe: motion allowed, a device that can hold it, not on a low battery.
   ?fx=force runs it anywhere (for checking), ?fx=off turns it off. */
(function () {
  'use strict';
  var fx = { on: false, why: 'default' };
  try {
    var q = (location.search.match(/[?&]fx=([a-z]+)/) || [])[1] || '';
    var rm = false;
    try { rm = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    var hc = navigator.hardwareConcurrency || 4;
    var dm = navigator.deviceMemory || 4;
    if (q === 'force') fx = { on: true, why: 'force' };
    else if (q === 'off') fx = { on: false, why: 'off' };
    else if (rm) fx = { on: false, why: 'reduced-motion' };
    else if (hc < 4 || dm < 4) fx = { on: false, why: 'weak-device' };
    else fx = { on: true, why: 'ok' };
  } catch (e) { fx = { on: false, why: 'error' }; }
  window.NiloFX = fx;

  function burst(x, y, n) {
    if (!fx.on || !isFinite(x) || !isFinite(y)) return;
    n = n || 14;
    var layer = document.createElement('div');
    layer.className = 'nilo-fx-layer';
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span');
      s.className = 'nilo-fx-p';
      var a = (-Math.PI / 2) + (Math.random() - 0.5) * 1.5;      /* mostly upward, a soft fan */
      var r = 32 + Math.random() * 56;
      var size = 3 + Math.random() * 3.4;
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      s.style.width = s.style.height = size.toFixed(1) + 'px';
      s.style.setProperty('--dx', (Math.cos(a) * r).toFixed(1) + 'px');
      s.style.setProperty('--dy', (Math.sin(a) * r).toFixed(1) + 'px');
      s.style.setProperty('--d', (620 + Math.random() * 460).toFixed(0) + 'ms');
      s.style.animationDelay = (Math.random() * 90).toFixed(0) + 'ms';
      layer.appendChild(s);
    }
    document.body.appendChild(layer);
    setTimeout(function () { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 1500);
  }
  fx.at = burst;
  fx.from = function (el) {
    if (!fx.on || !el || !el.getBoundingClientRect) return;
    var r = el.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2);
  };
  try {
    if (navigator.getBattery) navigator.getBattery().then(function (b) {
      if (b && !b.charging && b.level < 0.2 && fx.why !== 'force') { fx.on = false; fx.why = 'battery-low'; }
    });
  } catch (e) {}
})();

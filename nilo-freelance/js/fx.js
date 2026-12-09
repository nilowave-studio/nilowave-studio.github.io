/* Nilo Freelance FX: a soft gold coin-spark when something gets finished.
   The effect always runs where motion is allowed; only the number of particles and
   the distance scale with the device, so a weak phone gets a smaller burst, not none.
   ?fx=force runs it anywhere (for checking), ?fx=off turns it off. */
(function () {
  'use strict';
  var fx = { on: false, why: 'default' };
  try {
    var q = (location.search.match(/[?&]fx=([a-z]+)/) || [])[1] || '';
    var rm = false;
    try { rm = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (q === 'force') fx = { on: true, why: 'force' };
    else if (q === 'off') fx = { on: false, why: 'off' };
    else if (rm) fx = { on: false, why: 'reduced-motion' };
    else fx = { on: true, why: 'ok' };
    /* size of the burst follows the device: 14 on a strong machine, 8 mid, 4 weak */
    var hc = navigator.hardwareConcurrency || 4;
    var dm = navigator.deviceMemory || 4;
    if (hc <= 2 || dm <= 2) fx.tier = 'weak';
    else if (hc < 4 || dm < 4) fx.tier = 'mid';
    else fx.tier = 'full';
    fx.particles = fx.tier === 'weak' ? 4 : (fx.tier === 'mid' ? 8 : 14);
    fx.reach = fx.tier === 'weak' ? 0.6 : (fx.tier === 'mid' ? 0.8 : 1);
  } catch (e) { fx = { on: false, why: 'error' }; }
  window.NiloFX = fx;

  function burst(x, y, n) {
    if (!fx.on || !isFinite(x) || !isFinite(y)) return;
    n = n || fx.particles || 14;
    var reach = fx.reach || 1;
    var layer = document.createElement('div');
    layer.className = 'nilo-fx-layer';
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span');
      s.className = 'nilo-fx-p';
      var a = (-Math.PI / 2) + (Math.random() - 0.5) * 1.5;      /* mostly upward, a soft fan */
      var r = (32 + Math.random() * 56) * reach;
      var size = 3 + Math.random() * 3.4;
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      s.style.width = s.style.height = size.toFixed(1) + 'px';
      s.style.setProperty('--dx', (Math.cos(a) * r).toFixed(1) + 'px');
      s.style.setProperty('--dy', (Math.sin(a) * r).toFixed(1) + 'px');
      s.style.setProperty('--d', ((620 + Math.random() * 460) * (fx.tier === 'weak' ? 0.85 : 1)).toFixed(0) + 'ms');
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

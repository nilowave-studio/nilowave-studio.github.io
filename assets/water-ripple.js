/* Nilo pond ripple for nilowave.pages.dev. Concentric rings expanding from the
   touch/mouse point, navy/gold Nile theme. Canvas 2D, no dependencies.
   Guards: prefers-reduced-motion, weak devices, ?ripple=force to bypass for testing. */
(function () {
  'use strict';
  var force = /[?&]ripple=force/.test(location.search);
  if (!force) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var hc = navigator.hardwareConcurrency || 4, dm = navigator.deviceMemory || 4;
    if (hc <= 2 || dm <= 2) return;
  }
  var canvas = document.getElementById('nilo-ripple');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  if (!ctx) return;
  var DPR = Math.min(window.devicePixelRatio || 1, 1.25);
  var GOLD = [201, 162, 75], TEAL = [62, 124, 143], PAPYRUS = [232, 213, 163];
  var TINTS = [GOLD, TEAL, GOLD, PAPYRUS];
  var ripples = [], raf = 0, lastMove = 0, tintIx = 0;

  function resize() {
    canvas.width = Math.round(canvas.clientWidth * DPR);
    canvas.height = Math.round(canvas.clientHeight * DPR);
  }
  resize();
  addEventListener('resize', resize, {passive: true});

  function spawn(x, y, big) {
    ripples.push({x: x * DPR, y: y * DPR, t: 0, big: !!big, tint: TINTS[tintIx++ % TINTS.length]});
    if (ripples.length > 24) ripples.shift();
    kick();
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  var RINGS = [0, 0.16, 0.32]; // per-ring time offsets
  function frame() {
    raf = 0;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var alive = false;
    for (var i = 0; i < ripples.length; i++) {
      var r = ripples[i];
      r.t += 1 / 60;
      var life = r.big ? 2.6 : 1.5;
      if (r.t < life) alive = true;
      var maxR = (r.big ? 340 : 150) * DPR;
      for (var k = 0; k < RINGS.length; k++) {
        var rt = r.t - RINGS[k];
        if (rt <= 0 || rt >= life) continue;
        var p = rt / life;
        var ease = 1 - Math.pow(1 - p, 2.2);
        var rad = Math.max(0.1, ease * maxR * (1 - k * 0.18));
        var alpha = (1 - p) * (r.big ? 0.5 : 0.28) * (1 - k * 0.25);
        ctx.beginPath();
        ctx.arc(r.x, r.y, rad, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(' + r.tint[0] + ',' + r.tint[1] + ',' + r.tint[2] + ',' + alpha.toFixed(3) + ')';
        ctx.lineWidth = Math.max(1, (r.big ? 3 : 2) * (1 - p) * DPR);
        ctx.stroke();
      }
      // faint center shimmer at birth
      if (r.t < 0.35) {
        var q = r.t / 0.35, cr = 14 * DPR * (1 - q * 0.4);
        var g = ctx.createRadialGradient(r.x, r.y, 0, r.x, r.y, cr);
        g.addColorStop(0, 'rgba(' + r.tint.join(',') + ',' + (0.35 * (1 - q)).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + r.tint.join(',') + ',0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(r.x, r.y, cr, 0, Math.PI * 2); ctx.fill();
      }
    }
    ripples = ripples.filter(function (r) { return r.t < (r.big ? 2.6 : 1.5); });
    if (alive) kick();
  }

  addEventListener('pointerdown', function (e) { spawn(e.clientX, e.clientY, true); }, {passive: true});
  addEventListener('pointermove', function (e) {
    var now = performance.now();
    if (now - lastMove < 140) return;
    lastMove = now;
    spawn(e.clientX, e.clientY, false);
  }, {passive: true});
})();

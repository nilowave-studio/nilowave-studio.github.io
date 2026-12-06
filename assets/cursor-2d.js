/* Nilo 2D cursor trail: works on any device with a 2D canvas — no WebGL, no CPU/memory gate.
   Warm gold by day, cold lunar silver once the hero sky is dark. Respects reduced motion. */
(function () {
'use strict';
try {
  if (window.__niloCursor2d) return; window.__niloCursor2d = 1;
  var force = /[?&]liquid=force/.test(location.search);
  if (!force && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cv = document.createElement('canvas');
  cv.id = 'nilo-trail'; cv.setAttribute('aria-hidden', 'true');
  var cs = cv.style;
  cs.position = 'fixed'; cs.left = '0'; cs.top = '0'; cs.width = '100%'; cs.height = '100%';
  cs.pointerEvents = 'none'; cs.zIndex = '60';
  document.body.appendChild(cv);
  var ctx = cv.getContext('2d');
  if (!ctx) { cv.remove(); return; }
  var dpr = Math.min(window.devicePixelRatio || 1, 2), W = 0, H = 0, running = false, idle = 0;
  function size () {
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  addEventListener('resize', size, { passive: true });
  function night () { try { return document.documentElement.getAttribute('data-night') === '1' ? 1 : 0; } catch (e) { return 0; } }
  var lastX = -1, lastY = -1, MIN = 3.5;
  function paint (x, y) {
    if (lastX >= 0) {
      var d = Math.hypot(x - lastX, y - lastY);
      if (d < MIN) return;
      var steps = Math.min(6, Math.max(1, Math.round(d / 6))), k = night();
      var cr = Math.round(201 + 6 * k), cg = Math.round(162 + 62 * k), cb = Math.round(75 + 170 * k);
      var a = 0.42 * (1 - 0.35 * k);
      ctx.globalCompositeOperation = 'lighter';
      for (var i = 1; i <= steps; i++) {
        var px = lastX + (x - lastX) * i / steps, py = lastY + (y - lastY) * i / steps;
        var g = ctx.createRadialGradient(px, py, 0, px, py, 17);
        g.addColorStop(0, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + a.toFixed(3) + ')');
        g.addColorStop(0.55, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (a * 0.34).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + cr + ',' + cg + ',' + cb + ',0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(px, py, 17, 0, 6.2832); ctx.fill();
      }
    }
    lastX = x; lastY = y; idle = 0;
    if (!running) { running = true; requestAnimationFrame(frame); }
  }
  function frame () {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,0.085)';
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    idle++;
    if (idle > 90) { ctx.clearRect(0, 0, W, H); running = false; lastX = -1; lastY = -1; return; }
    requestAnimationFrame(frame);
  }
  addEventListener('mousemove', function (e) { paint(e.clientX, e.clientY); }, { passive: true });
  addEventListener('mousedown', function (e) { lastX = -1; paint(e.clientX, e.clientY); }, { passive: true });
  addEventListener('touchstart', function (e) {
    var t = e.changedTouches || [];
    for (var i = 0; i < t.length; i++) { lastX = -1; paint(t[i].clientX, t[i].clientY); }
  }, { passive: true });
  addEventListener('touchmove', function (e) {
    var t = e.changedTouches || [];
    for (var i = 0; i < t.length; i++) paint(t[i].clientX, t[i].clientY);
  }, { passive: true });
} catch (e) {}
})();

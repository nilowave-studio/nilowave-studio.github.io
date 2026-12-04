/* Nilo Courses — turning-page trail (preview). Small parchment leaves with a gold edge
   follow the pointer, flip and fade. Guards: reduced motion, weak devices, ?fx=off, print, fps watchdog. */
(function () {
  'use strict';
  try {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (/[?&]fx=off/.test(location.search)) return;
    var force = /[?&]fx=force/.test(location.search);
    var hc = navigator.hardwareConcurrency || 4, dm = navigator.deviceMemory || 4;
    if (!force && (hc < 4 || dm < 4)) return;
  } catch (e) { return; }

  var cv = document.getElementById('nilo-fx');
  if (!cv) {
    cv = document.createElement('canvas');
    cv.id = 'nilo-fx'; cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
  }
  var ctx = cv.getContext('2d');
  if (!ctx) return;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0;
  function size() {
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  window.addEventListener('resize', size);

  var leaves = [], last = 0, dead = false;
  function spawn(x, y, burst) {
    var n = burst ? 6 : 1;
    for (var i = 0; i < n; i++) {
      var w = 8 + Math.random() * 5;
      leaves.push({
        x: x + (burst ? (Math.random() - 0.5) * 30 : (Math.random() - 0.5) * 12),
        y: y + (burst ? (Math.random() - 0.5) * 30 : (Math.random() - 0.5) * 12),
        w: w, h: w * 1.34,
        vx: (Math.random() - 0.5) * (burst ? 2.2 : 0.7),
        vy: -0.35 - Math.random() * 0.55,
        rot: (Math.random() - 0.5) * 1.2,
        spin: (Math.random() - 0.5) * 0.12,
        flip: Math.random() * Math.PI,
        flips: 0.06 + Math.random() * 0.05,
        life: 1, ttl: 0.010 + Math.random() * 0.006
      });
    }
  }
  function onMove(e) {
    if (dead) return;
    var now = Date.now();
    if (now - last < 34) return;
    last = now;
    var t = e.touches ? e.touches[0] : e;
    spawn(t.clientX, t.clientY, false);
  }
  function onDown(e) {
    if (dead) return;
    var t = e.touches ? e.touches[0] : e;
    spawn(t.clientX, t.clientY, true);
  }
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerdown', onDown, { passive: true });

  var frames = 0, t0 = performance.now(), raf;
  function tick(now) {
    if (dead) return;
    frames++;
    if (now - t0 > 2500) {
      var fps = frames * 1000 / (now - t0);
      if (fps < 34) { dead = true; cv.remove(); return; }
      frames = 0; t0 = now;
    }
    ctx.clearRect(0, 0, W, H);
    for (var i = leaves.length - 1; i >= 0; i--) {
      var p = leaves[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.008; p.vx *= 0.994;
      p.rot += p.spin; p.flip += p.flips;
      p.life -= p.ttl;
      if (p.life <= 0) { leaves.splice(i, 1); continue; }
      var a = Math.max(0, Math.min(1, p.life));
      var sx = Math.abs(Math.cos(p.flip)) * 0.62 + 0.38;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(sx, 1);
      var hw = p.w / 2, hh = p.h / 2;
      // parchment leaf
      ctx.beginPath();
      ctx.moveTo(-hw, -hh);
      ctx.lineTo(hw, -hh + 2.2);
      ctx.quadraticCurveTo(hw + 1.4, 0, hw, hh - 2.2);
      ctx.lineTo(-hw, hh);
      ctx.quadraticCurveTo(-hw - 1.2, 0, -hw, -hh);
      ctx.closePath();
      ctx.fillStyle = 'rgba(244,236,218,' + (0.9 * a) + ')';
      ctx.shadowColor = 'rgba(201,162,75,' + (0.45 * a) + ')';
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.shadowBlur = 0;
      // gold edge on the turning side
      ctx.beginPath();
      ctx.moveTo(hw, -hh + 2.2);
      ctx.quadraticCurveTo(hw + 1.4, 0, hw, hh - 2.2);
      ctx.strokeStyle = 'rgba(201,162,75,' + (0.95 * a) + ')';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      // two text rules, like lines on a page
      ctx.strokeStyle = 'rgba(11,18,32,' + (0.28 * a) + ')';
      ctx.lineWidth = 0.7;
      for (var k = -1; k <= 1; k += 2) {
        ctx.beginPath();
        ctx.moveTo(-hw + 1.6, k * hh * 0.28);
        ctx.lineTo(hw - 2.4, k * hh * 0.28);
        ctx.stroke();
      }
      ctx.restore();
    }
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  window.addEventListener('beforeprint', function () { dead = true; cancelAnimationFrame(raf); if (cv.parentNode) cv.remove(); });
})();

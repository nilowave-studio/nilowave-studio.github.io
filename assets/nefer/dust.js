/* Dust in the light of the hall. Cheap 2D canvas: no WebGL, no libraries. */
(function () {
  'use strict';
  var cv = document.getElementById('nf-dust');
  if (!cv) return;
  var ctx = cv.getContext('2d');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var w = 0, h = 0, motes = [];
  var px = 0, py = 0, tx = 0, ty = 0;

  function size() {
    var r = cv.getBoundingClientRect();
    w = Math.max(1, Math.round(r.width));
    h = Math.max(1, Math.round(r.height));
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
  }

  function build() {
    var n = w < 640 ? 46 : 90;
    motes = [];
    for (var i = 0; i < n; i++) {
      motes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.4 + Math.random() * 1.7,
        vy: -(0.06 + Math.random() * 0.22),
        vx: (Math.random() - 0.5) * 0.12,
        a: 0.10 + Math.random() * 0.45,
        p: Math.random() * Math.PI * 2
      });
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < motes.length; i++) {
      var m = motes[i];
      var flick = 0.65 + 0.35 * Math.sin(t * 0.0011 + m.p);
      ctx.beginPath();
      ctx.arc(m.x + px * m.r * 2.2, m.y + py * m.r * 2.2, m.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,232,190,' + (m.a * flick).toFixed(3) + ')';
      ctx.fill();
    }
  }

  var last = 0;
  function loop(t) {
    var dt = Math.min(40, t - last || 16); last = t;
    px += (tx - px) * 0.04; py += (ty - py) * 0.04;
    for (var i = 0; i < motes.length; i++) {
      var m = motes[i];
      m.y += m.vy * dt * 0.06;
      m.x += (m.vx + Math.sin(t * 0.0004 + m.p) * 0.05) * dt * 0.06;
      if (m.y < -8) { m.y = h + 8; m.x = Math.random() * w; }
      if (m.x < -8) m.x = w + 8;
      if (m.x > w + 8) m.x = -8;
    }
    draw(t);
    requestAnimationFrame(loop);
  }

  window.addEventListener('pointermove', function (e) {
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(size, 150); });
  size();
  if (reduce) { draw(0); } else { requestAnimationFrame(loop); }
})();

/* Nilowave gate loader: the gate itself is the loader.
   Two stone leaves stand closed over the page, a thin line of light between them
   grows while the page loads, then the leaves swing open and the light pours over
   the content. Never longer than 1.5s. With prefers-reduced-motion it never shows. */
(function () {
  var el = document.getElementById('gate-load');
  if (!el) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { el.parentNode.removeChild(el); return; }

  var root = document.documentElement;
  var seam = el.querySelector('.gl-seam');
  var glow = el.querySelector('.gl-glow');
  var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
  /* recording aid: window.__gateScale slows every step for a screen recording */
  var S = (typeof window.__gateScale === 'number' && window.__gateScale > 0) ? window.__gateScale : 1;
  var CLOSED_MAX = 620 * S;   /* longest we hold the leaves shut */
  var CLOSED_MIN = 240 * S;   /* shortest, so the gate is seen */
  var OPEN = 430 * S;         /* the leaves swing */
  var FADE = 220 * S;         /* the light takes the overlay away */
  var done = false;

  /* every CSS transition is scaled by --gl-k, so a slowed recording keeps the same shape */
  if (S !== 1) { el.style.setProperty('--gl-k', String(S)); }

  root.classList.add('gl-lock');

  function now() { return (window.performance && performance.now) ? performance.now() : Date.now(); }

  function paint(p) {
    var v = Math.max(0.04, Math.min(1, p));
    if (seam) {
      /* the crack stays a thin line: 3px -> 12px, never wider. Light grows in
         brightness and in how far it bleeds onto the stone, not in width. */
      var w = 3 + 9 * v;
      seam.style.width = w.toFixed(1) + 'px';
      seam.style.marginLeft = (-w / 2).toFixed(1) + 'px';
      seam.style.opacity = String(0.35 + 0.65 * v);
      seam.style.transform = 'scaleY(' + (0.55 + 0.45 * v) + ')';
      seam.style.filter = 'blur(.4px) drop-shadow(0 0 ' + Math.round(15 + 45 * v) + 'px rgba(255,214,140,' + (0.45 + 0.45 * v).toFixed(2) + '))';
    }
    if (glow) { glow.style.opacity = String(0.10 + 0.55 * v); glow.style.transform = 'translate(-50%,-50%) scale(' + (0.35 + 0.5 * v) + ')'; }
  }

  var prog = 0;
  /* verification hooks: hold the loading state and paint an exact progress */
  window.__gatePaint = paint;
  if (typeof window.__gateHold !== 'boolean') window.__gateHold = false;

  (function tick() {
    if (done || window.__gateHold) return;
    prog = Math.min(0.92, prog + 0.045);
    paint(prog);
    var dt = now() - t0;
    if (dt < CLOSED_MAX) setTimeout(tick, 45);
  })();

  function open() {
    if (done) return;
    if (window.__gateHold) return;   /* verification: freeze the gate closed */
    done = true;
    var dt = now() - t0;
    var wait = Math.max(0, CLOSED_MIN - dt);
    setTimeout(function () {
      paint(1);
      /* the progress paint writes inline opacity/transform, which would beat the
         .is-open rules forever: drop them so the seam can fade and the glow can bloom */
      if (seam) { seam.style.opacity = ''; seam.style.transform = ''; }
      if (glow) { glow.style.opacity = ''; glow.style.transform = ''; }
      el.classList.add('is-open');
      window.__gateOpenAt = Math.round(now() - t0);
      setTimeout(function () {
        el.classList.add('is-gone');
        window.__gateGoneAt = Math.round(now() - t0);
        root.classList.remove('gl-lock');
        setTimeout(function () {
          if (el.parentNode) el.parentNode.removeChild(el);
          root.classList.add('gl-done');
          window.__gateMs = Math.round(now() - t0);
        }, FADE);
      }, OPEN);
    }, wait);
  }

  if (document.readyState === 'complete') { setTimeout(open, 60); }
  else { window.addEventListener('load', function () { setTimeout(open, 60); }, { once: true }); }
  /* if a slow image holds the load event, the gate still opens on time */
  setTimeout(open, CLOSED_MAX + 120);
})();

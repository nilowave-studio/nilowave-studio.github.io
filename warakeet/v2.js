/* Warakeet v2 — scroll story, hand-drawn parrot, layered depth.
   No libraries. Everything here drives CSS custom properties. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var parrot = document.getElementById('parrot');
  var layers = [].slice.call(document.querySelectorAll('[data-depth]'));

  /* ---------- reveals ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  [].forEach.call(document.querySelectorAll('.rv,.rule'), function (el) { io.observe(el); });

  if (reduce) return;

  /* ---------- parrot rig ---------- */
  var st = {
    wing: 0, wing2: 0, head: 0, tail: 0, breath: 0,
    blink: 0, beak: 0, crest: 0, py: 0, pRot: 0
  };
  var target = { wing: 0, head: 0, tail: 0, py: 0, pRot: 0 };
  var lastY = window.scrollY, vel = 0, t = 0;
  var blinkAt = 0, nextBlink = 1800 + Math.random() * 2200, chirpAt = 0, nextChirp = 5200 + Math.random() * 4000;

  function frame(now) {
    var y = window.scrollY;
    var dy = y - lastY; lastY = y;
    vel += (dy - vel) * 0.18;
    t += 16;

    /* parallax depth layers */
    for (var i = 0; i < layers.length; i++) {
      var el = layers[i], d = parseFloat(el.dataset.depth) || 0;
      el.style.transform = 'translate3d(0,' + (y * d).toFixed(2) + 'px,0)';
    }

    if (parrot) {
      /* the parrot leans into the scroll and flaps when you move fast */
      var v = Math.max(-60, Math.min(60, vel));
      target.wing = -Math.abs(v) * 0.85;
      target.wing2 = -Math.abs(v) * 0.45;
      target.head = -v * 0.12;
      target.tail = v * 0.10;
      target.py = Math.sin(t / 900) * 5 - Math.min(28, Math.abs(v) * 0.25);
      target.pRot = -v * 0.035;

      st.wing += (target.wing - st.wing) * 0.12;
      st.wing2 += (target.wing2 - st.wing2) * 0.10;
      st.head += (target.head - st.head) * 0.08;
      st.tail += (target.tail - st.tail) * 0.07;
      st.py += (target.py - st.py) * 0.10;
      st.pRot += (target.pRot - st.pRot) * 0.08;
      st.breath = Math.sin(t / 1400);

      /* blink */
      if (t > nextBlink) { blinkAt = t; nextBlink = t + 2200 + Math.random() * 3200; }
      var b = t - blinkAt;
      st.blink = b < 120 ? 1 - Math.abs(b - 60) / 60 : 0;
      if (st.blink < 0) st.blink = 0;

      /* the odd chirp: beak opens a moment, crest lifts */
      if (t > nextChirp) { chirpAt = t; nextChirp = t + 6000 + Math.random() * 6000; }
      var c = t - chirpAt;
      st.beak = c < 420 ? Math.sin(c / 420 * Math.PI) * 7 : 0;
      st.crest = c < 900 ? Math.sin(c / 900 * Math.PI) * 6 : Math.sin(t / 2600) * 1.4;

      parrot.style.setProperty('--wing', st.wing.toFixed(2));
      parrot.style.setProperty('--wing2', st.wing2.toFixed(2));
      parrot.style.setProperty('--head', st.head.toFixed(2));
      parrot.style.setProperty('--tail', st.tail.toFixed(2));
      parrot.style.setProperty('--py', st.py.toFixed(2));
      parrot.style.setProperty('--pRot', st.pRot.toFixed(3));
      parrot.style.setProperty('--breath', st.breath.toFixed(3));
      parrot.style.setProperty('--blink', st.blink.toFixed(2));
      parrot.style.setProperty('--beak', st.beak.toFixed(2));
      parrot.style.setProperty('--crest', st.crest.toFixed(2));
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- the gold rule under the hero draws itself in ---------- */
  var rule = document.querySelector('.rule');
  if (rule) setTimeout(function () { rule.classList.add('in'); }, 600);
})();

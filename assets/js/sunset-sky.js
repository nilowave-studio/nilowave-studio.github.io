/* Sunset sky for the home hero (preview). The hero sky moves with the scroll:
   navy -> amber glow at the horizon -> deep red -> navy night again.
   The glow is centred on the sun disc and tracks it. Pure CSS layers driven by
   a few variables. Night mode (tap on the sun) turns it off. Fails safe. */
(function () {
  try {
    var hero = document.querySelector('.hero'); if (!hero) return;
    var sun = hero.querySelector('.sun'); if (!sun) return;
    var sky = document.createElement('div'); sky.className = 'sunset-sky'; sky.setAttribute('aria-hidden', 'true');
    var st = document.createElement('style');
    st.textContent =
      '.hero>.sunset-sky{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;transition:opacity 1.2s ease;' +
      'background:radial-gradient(circle at var(--sx,50%) var(--sy,22%),rgba(var(--gc,240,170,70),var(--ga,0)) 0,rgba(var(--gc2,214,110,50),calc(var(--ga,0)*.5)) 30%,rgba(var(--gc2,214,110,50),0) 68%),' +
      'linear-gradient(180deg,rgba(var(--tc,11,18,32),0) 0,rgba(var(--tc,11,18,32),0) 42%,rgba(var(--hc,201,90,48),var(--ha,0)) 100%)}' +
      'html[data-night="1"] .hero>.sunset-sky{opacity:0}' +
      '.hero>.sunset-sky::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,18,32,0) 38%,rgba(11,18,32,var(--scrim,0)) 62%,rgba(11,18,32,var(--scrim,0)) 100%)}' +
      '.hero .sun{filter:hue-rotate(var(--sunhue,0deg)) saturate(var(--sunsat,1))}' +
      '@media(prefers-reduced-motion:reduce){.hero>.sunset-sky{display:none}.hero .sun{filter:none}}';
    document.head.appendChild(st);
    hero.insertBefore(sky, hero.firstChild);
    /* keyframes by progress p (0 = top, 1 = hero scrolled away):
       [p, glowAlpha, horizonAlpha, horizonRGB, glowRGB, glow2RGB, scrim, sunhue, sunsat] */
    var K = [
      [0.00, 0.10, 0.00, [201,118,59], [240,190,90], [201,140,60], 0.00,   0, 1.00],
      [0.30, 0.36, 0.22, [214,110,48], [247,170,70], [220,110,50], 0.18, -6, 1.10],
      [0.60, 0.46, 0.34, [168,52,40],  [236,120,56], [180,56,44],  0.34, -14, 1.20],
      [0.85, 0.24, 0.22, [96,30,46],   [190,70,58],  [96,30,46],   0.30, -18, 1.10],
      [1.00, 0.00, 0.00, [11,18,32],   [11,18,32],   [11,18,32],   0.00, -18, 1.00]
    ];
    function L(a, b, t) { return a + (b - a) * t; }
    function LC(a, b, t) { return [Math.round(L(a[0], b[0], t)), Math.round(L(a[1], b[1], t)), Math.round(L(a[2], b[2], t))]; }
    function sample(p) {
      var i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++;
      var a = K[i], b = K[i + 1], t = Math.min(1, Math.max(0, (p - a[0]) / (b[0] - a[0]))); t = t * t * (3 - 2 * t);
      return { ga: L(a[1], b[1], t), ha: L(a[2], b[2], t), hc: LC(a[3], b[3], t), gc: LC(a[4], b[4], t), gc2: LC(a[5], b[5], t), sc: L(a[6], b[6], t), sh: L(a[7], b[7], t), ss: L(a[8], b[8], t) };
    }
    var raf = 0;
    function draw() {
      raf = 0;
      var hr = hero.getBoundingClientRect(), sr = sun.getBoundingClientRect();
      var span = Math.max(1, hr.height * 0.95), p = Math.min(1, Math.max(0, -hr.top / span));
      var s = sample(p), cs = sky.style;
      cs.setProperty('--sx', (sr.left + sr.width / 2 - hr.left).toFixed(0) + 'px');
      cs.setProperty('--sy', (sr.top + sr.height / 2 - hr.top).toFixed(0) + 'px');
      cs.setProperty('--ga', s.ga.toFixed(3)); cs.setProperty('--ha', s.ha.toFixed(3));
      cs.setProperty('--hc', s.hc.join(',')); cs.setProperty('--gc', s.gc.join(',')); cs.setProperty('--gc2', s.gc2.join(','));
      cs.setProperty('--tc', '11,18,32'); cs.setProperty('--ta', (s.ha * 0.6).toFixed(3));
      cs.setProperty('--scrim', s.sc.toFixed(3));
      cs.setProperty('--sunhue', s.sh.toFixed(1) + 'deg'); cs.setProperty('--sunsat', s.ss.toFixed(2));
    }
    function on() { if (!raf) raf = requestAnimationFrame(draw); }
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on, { passive: true });
    draw();
  } catch (e) {}
})();

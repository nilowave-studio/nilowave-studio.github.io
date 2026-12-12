/* Preview only: Lenis smooth scroll + GSAP ScrollTrigger + one interactive hero
   element. Loaded by /preview/motion/ alone; no live page references it. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !window.Lenis || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  var lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.5 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
  gsap.ticker.lagSmoothing(0);
  window.__lenis = lenis;

  gsap.utils.toArray('section h1, section h2').forEach(function (el) {
    gsap.from(el, {
      y: 26, opacity: 0, duration: 0.7, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  var heroArt = document.querySelector('.hero svg, .hero img, .hero canvas');
  if (heroArt) {
    gsap.to(heroArt, {
      yPercent: -7, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
  }

  var hero = document.querySelector('.hero');
  if (!hero) return;
  var cv = document.createElement('canvas');
  cv.className = 'mv-water';
  cv.setAttribute('aria-hidden', 'true');
  hero.appendChild(cv);
  var ctx = cv.getContext('2d');
  var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var px = -1, py = -1, rings = [], t0 = performance.now();

  function size() {
    var r = hero.getBoundingClientRect();
    w = Math.max(1, Math.round(r.width)); h = Math.max(1, Math.round(r.height));
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    cv.style.width = w + 'px'; cv.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  window.addEventListener('resize', size, { passive: true });

  /* the hero answers the pointer: a warm light that follows it and rings that
     spread from it. Kept in the upper band so no line ever crosses the copy. */
  hero.addEventListener('pointermove', function (e) {
    var r = hero.getBoundingClientRect();
    px = e.clientX - r.left; py = e.clientY - r.top;
    if (py < h * 0.46 && Math.random() < 0.16) rings.push({ x: px, y: py, t: performance.now() });
    if (rings.length > 6) rings.shift();
  }, { passive: true });
  hero.addEventListener('pointerleave', function () { px = -1; py = -1; }, { passive: true });

  var raf = 0, visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(hero);
  }
  function draw(now) {
    raf = requestAnimationFrame(draw);
    if (!visible) return;
    ctx.clearRect(0, 0, w, h);
    if (px >= 0 && py < h * 0.5) {
      var g = ctx.createRadialGradient(px, py, 0, px, py, Math.min(w, h) * 0.22);
      g.addColorStop(0, 'rgba(201,162,75,.16)');
      g.addColorStop(1, 'rgba(201,162,75,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h * 0.5);
    }
    for (var i = rings.length - 1; i >= 0; i--) {
      var r = rings[i], age = (now - r.t) / 1100;
      if (age > 1) { rings.splice(i, 1); continue; }
      ctx.beginPath();
      ctx.arc(r.x, r.y, 8 + age * 90, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(201,162,75,' + (0.34 * (1 - age)) + ')';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }
  raf = requestAnimationFrame(draw);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(draw);
  });
})();

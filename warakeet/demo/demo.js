/* Warakeet motion demo. Lenis + GSAP/ScrollTrigger.
   RTL first: the headline splits per word (splitting Arabic per letter breaks the joins),
   the strip travels to the right, and the counter writes Arabic-Indic digits. */
(function () {
  'use strict';
  var reduce = false;
  try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var rtl = (document.documentElement.dir || 'rtl').toLowerCase() === 'rtl';
  var arDigits = function (n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[Number(d)]; });
  };
  function splitWords(el) {
    var text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.textContent = '';
    text.split(/\s+/).forEach(function (w, i, all) {
      var s = document.createElement('span');
      s.className = 'm-w'; s.textContent = w; s.setAttribute('aria-hidden', 'true');
      el.appendChild(s);
      if (i < all.length - 1) el.appendChild(document.createTextNode(' '));
    });
    return el.querySelectorAll('.m-w');
  }
  var title = document.querySelector('.wk-h1'), words = document.querySelector('.wk-words');
  var titleBits = title ? splitWords(title) : [];
  var wordBits = words ? splitWords(words) : [];
  if (reduce || !window.gsap || !window.ScrollTrigger) { window.WarakeetMotion = { ready: true, animated: false }; return; }
  gsap.registerPlugin(ScrollTrigger);
  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    window.WarakeetLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  gsap.from(titleBits, { yPercent: 115, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.08 });
  gsap.from('.wk-sub, .wk-rule, .wk-meta > span, .wk-kick', { y: 16, opacity: 0, duration: .8, ease: 'power2.out', stagger: .07, delay: .3 });
  gsap.to('.wk-hero', { yPercent: -7, opacity: .3, ease: 'none',
    scrollTrigger: { trigger: '.wk-hero', start: 'top top', end: 'bottom top', scrub: true } });
  var track = document.querySelector('.wk-track'), pin = document.querySelector('.wk-pin');
  if (track && pin) {
    var dist = function () { return Math.max(0, track.scrollWidth - pin.clientWidth + 40); };
    gsap.to(track, { x: function () { return rtl ? dist() : -dist(); }, ease: 'none',
      scrollTrigger: { trigger: '.wk-sticky', start: 'top top',
        end: function () { return '+=' + (dist() + window.innerHeight * 0.6); },
        pin: true, scrub: 1, invalidateOnRefresh: true } });
  }
  var out = document.querySelector('[data-count]');
  if (out) {
    var target = Number(out.getAttribute('data-count-to') || 4), st = { v: 0 };
    gsap.to(st, { v: target, ease: 'none', duration: 1.3,
      scrollTrigger: { trigger: '.wk-count', start: 'top 90%', once: true },
      onUpdate: function () { out.textContent = arDigits(Math.round(st.v)); } });
  }
  if (wordBits.length) {
    gsap.from(wordBits, { opacity: .16, y: 6, ease: 'none', stagger: .12,
      scrollTrigger: { trigger: '.wk-words', start: 'top 80%', end: 'bottom 58%', scrub: true } });
  }
  window.WarakeetMotion = { ready: true, animated: true, rtl: rtl, lenis: !!lenis, words: titleBits.length };
})();

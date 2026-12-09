/* Nilowave motion demo. Lenis smooth scroll + GSAP/ScrollTrigger.
   RTL first: Arabic splits per word (per character would break the joins), and the
   horizontal strip travels the other way when dir is rtl. */
(function () {
  'use strict';
  var reduce = false;
  try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var rtl = (document.documentElement.dir || 'rtl').toLowerCase() === 'rtl';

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

  var title = document.querySelector('.m-title');
  var words = document.querySelector('.m-words');
  var titleBits = title ? splitWords(title) : [];
  var wordBits = words ? splitWords(words) : [];

  if (reduce || !window.gsap || !window.ScrollTrigger) { window.NiloMotionState = { ready: true, animated: false }; return; }

  gsap.registerPlugin(ScrollTrigger);

  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1.2 });
    window.NiloLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  gsap.from(titleBits, { yPercent: 118, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.07 });
  gsap.from('.m-sub, .m-chips span, .m-cue', { y: 18, opacity: 0, duration: 0.7, ease: 'power2.out', stagger: 0.06, delay: 0.35 });
  gsap.to('.m-hero', { yPercent: -8, opacity: 0.25, ease: 'none',
    scrollTrigger: { trigger: '.m-hero', start: 'top top', end: 'bottom top', scrub: true } });

  var track = document.querySelector('.m-track'), pin = document.querySelector('.m-pin');
  if (track && pin) {
    var distance = function () { return Math.max(0, track.scrollWidth - pin.clientWidth + 48); };
    gsap.to(track, {
      x: function () { return rtl ? distance() : -distance(); }, ease: 'none',
      scrollTrigger: { trigger: '.m-sticky', start: 'top top',
        end: function () { return '+=' + (distance() + window.innerHeight * 0.6); },
        pin: true, scrub: 1, invalidateOnRefresh: true }
    });
  }

  var out = document.querySelector('[data-count]');
  if (out) {
    var target = Number(out.getAttribute('data-count-to') || 12), state = { v: 0 };
    gsap.to(state, { v: target, ease: 'none', duration: 1.4,
      scrollTrigger: { trigger: '.m-count', start: 'top 88%', once: true },
      onUpdate: function () { out.textContent = Math.round(state.v); } });
  }

  if (wordBits.length) {
    gsap.from(wordBits, { opacity: 0.12, y: 8, ease: 'none', stagger: 0.12,
      scrollTrigger: { trigger: '.m-words', start: 'top 78%', end: 'bottom 55%', scrub: true } });
  }

  window.NiloMotionState = { ready: true, animated: true, rtl: rtl, lenis: !!lenis, words: titleBits.length };
})();

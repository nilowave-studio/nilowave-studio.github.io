/* Nile scrollytelling: reveal each scene as it arrives, move its photograph with
   the scroll, and drive the progress line. No library, transform and opacity only. */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var scenes = [].slice.call(document.querySelectorAll('.nx-scene'));
  var bar = document.querySelector('.nx-bar i');

  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '-10% 0px -22% 0px', threshold: 0.01 });
    scenes.forEach(function (s) { io.observe(s); });
  } else {
    scenes.forEach(function (s) { s.classList.add('in'); });
  }

  var ticking = false;
  function frame() {
    ticking = false;
    var max = doc.scrollHeight - window.innerHeight;
    var y = window.scrollY || doc.scrollTop || 0;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0).toFixed(4) + ')';
    if (reduce) return;
    var vh = window.innerHeight;
    for (var i = 0; i < scenes.length; i++) {
      var r = scenes[i].getBoundingClientRect();
      var p = 1 - (r.top + r.height * 0.5) / (vh + r.height * 0.5);
      p = Math.min(1, Math.max(0, p));
      scenes[i].style.setProperty('--p', p.toFixed(3));
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frame();
})();

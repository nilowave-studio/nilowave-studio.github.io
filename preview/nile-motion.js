/* Two small motions for Nilowave. No libraries.
   Rules kept: only transform and opacity are written, nothing runs longer than
   240ms, hover behaviour is off where there is no pointer, and
   prefers-reduced-motion stops both. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)');

  var fill = document.getElementById('fill');
  var head = document.getElementById('head');
  var ticksBox = document.getElementById('ticks');
  var sunset = document.getElementById('sunset');

  var sections = [].slice.call(document.querySelectorAll('main section'));
  var ticks = [];

  /* ---- the notches: one per section, placed at its share of the page ---- */
  function buildTicks() {
    ticksBox.innerHTML = '';
    ticks = [];
    var total = document.documentElement.scrollHeight - window.innerHeight;
    if (total <= 0) return;
    sections.forEach(function (sec) {
      var label = sec.getAttribute('data-label') || '';
      var top = sec.offsetTop;
      var ratio = Math.min(1, Math.max(0, top / total));

      var b = document.createElement('button');
      b.className = 'tick';
      b.type = 'button';
      b.style.top = (ratio * 100) + '%';
      b.setAttribute('aria-label', label);

      var span = document.createElement('span');
      span.className = 'tick-label';
      span.textContent = label;
      b.appendChild(span);

      /* a notch is a shortcut, not a hover-only thing: it works on touch too */
      b.addEventListener('click', function () {
        sec.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
      });

      ticksBox.appendChild(b);
      ticks.push(b);
    });
  }

  /* ---- the gold column grows with the page ---- */
  var queued = false;
  function paint() {
    queued = false;
    var doc = document.documentElement;
    var total = doc.scrollHeight - window.innerHeight;
    var y = window.scrollY || doc.scrollTop || 0;
    var p = total > 0 ? Math.min(1, Math.max(0, y / total)) : 0;

    fill.style.transform = 'scaleY(' + p.toFixed(4) + ')';
    head.style.transform = 'translateY(' + (p * window.innerHeight).toFixed(1) + 'px)';
    head.style.opacity = p > 0.002 ? '1' : '0';

    /* ---- the sun goes down as the footer comes up ---- */
    if (sunset) {
      var rect = sunset.getBoundingClientRect();
      var vh = window.innerHeight;
      var seen = (vh - rect.top) / (rect.height + vh * 0.35);
      var sp = Math.min(1, Math.max(0, seen));
      sunset.style.setProperty('--p', sp.toFixed(4));
    }
  }

  function onScroll() {
    if (!queued) { queued = true; requestAnimationFrame(paint); }
  }

  buildTicks();
  paint();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { buildTicks(); paint(); }, { passive: true });

  /* the page can grow after fonts and images land */
  if ('ResizeObserver' in window) {
    new ResizeObserver(function () { buildTicks(); paint(); }).observe(document.body);
  }
  if (reduced.addEventListener) reduced.addEventListener('change', paint);
})();

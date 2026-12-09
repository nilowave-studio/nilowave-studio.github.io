/* Nilo Courses: ink reveal on the hero title.
   Runs once, after the app renders its hero. Off under reduced motion, ?fx=off to skip. */
(function () {
  'use strict';
  var RM = false;
  try { RM = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  if (RM) return;
  var q = (location.search.match(/[?&]fx=([a-z]+)/) || [])[1] || '';
  if (q === 'off') return;
  var done = false, mo = null;
  function run() {
    if (done) return;
    if (!document.querySelector('.nh-hero .nh-title')) return;
    done = true;
    document.documentElement.classList.add('ink-run');
    var hero = document.querySelector('.nh-hero'), ti = document.querySelector('.nh-hero .nh-title');
    if (hero && ti) {
      var nib = document.createElement('i');
      nib.className = 'ink-nib';
      nib.setAttribute('aria-hidden', 'true');
      hero.appendChild(nib);
      var tr = ti.getBoundingClientRect(), hr = hero.getBoundingClientRect();
      var w = tr.width;
      nib.style.top = (tr.top - hr.top).toFixed(0) + 'px';
      nib.style.height = tr.height.toFixed(0) + 'px';
      var ltr = (document.documentElement.dir || '').toLowerCase() === 'ltr';
      nib.style.setProperty('--nibrun', (ltr ? w : -w).toFixed(0) + 'px');
    }
    if (mo) mo.disconnect();
  }
  mo = new MutationObserver(run);
  mo.observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  setTimeout(function () { if (mo) mo.disconnect(); }, 5000);
})();

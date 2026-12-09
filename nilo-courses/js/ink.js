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
    if (mo) mo.disconnect();
  }
  mo = new MutationObserver(run);
  mo.observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  setTimeout(function () { if (mo) mo.disconnect(); }, 5000);
})();

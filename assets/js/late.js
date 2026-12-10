/* Loads the below-the-fold decoration modules after the page is interactive.
   Two ways in, both off the critical path:

     data-late          run in the first idle window (timeout 2000 ms), or on
                        load if requestIdleCallback is missing
     data-late-visible  run only once the selector next to it is on screen,
                        then in an idle window

   Nothing above the fold uses this file: nav, theme and the hero art stay
   plain deferred scripts in the page. Scripts inserted here keep their
   listed order (async = false). */
(function () {
  'use strict';
  var tag = document.currentScript;
  if (!tag) return;

  function list(name) {
    var v = tag.getAttribute(name) || '';
    return v.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function idle(fn) {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(fn, { timeout: 2000 });
    } else {
      setTimeout(fn, 200);
    }
  }

  function insert(srcs) {
    srcs.forEach(function (src) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      document.head.appendChild(s);
    });
  }

  var plain = list('data-late');
  var visible = list('data-late-visible');
  var visibleSel = tag.getAttribute('data-late-target') || '';

  if (plain.length) idle(function () { insert(plain); });

  if (visible.length) {
    var target = visibleSel ? document.querySelector(visibleSel) : null;
    if (!target || !('IntersectionObserver' in window)) {
      idle(function () { insert(visible); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          io.disconnect();
          idle(function () { insert(visible); });
          return;
        }
      }
    }, { rootMargin: '200px 0px' });
    io.observe(target);
  }
})();

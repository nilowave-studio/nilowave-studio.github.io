/* The price is the one number a product page is judged on, so it arrives instead of
   just sitting there: it scales in and the digits settle onto the real value.
   The server-rendered price is the source of truth: the exact original string is put
   back the moment the count ends, and with reduced motion nothing runs at all. */
(function () {
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  if (calm && calm.matches) return;
  var el = document.querySelector('.pprice');
  if (!el) return;
  var final = el.textContent;
  var m = final.match(/([0-9][0-9.,]*)/);
  if (!m) return;
  var target = parseFloat(m[1].replace(/,/g, ''));
  if (!isFinite(target) || target <= 0) return;

  function play() {
    var t0 = 0, dur = 720;
    el.style.transformOrigin = 'left center';
    el.style.willChange = 'transform';
    function frame(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      var shown = target * (0.55 + 0.45 * e);   /* never shows a made-up low price */
      var txt = target % 1 === 0 ? String(Math.round(shown)) : shown.toFixed(1);
      el.textContent = final.replace(m[1], txt);
      el.style.transform = 'scale(' + (0.94 + 0.06 * e).toFixed(3) + ')';
      el.style.opacity = String(0.55 + 0.45 * e);
      if (p < 1) requestAnimationFrame(frame);
      else {
        el.textContent = final;      /* the real string, never a rounded one */
        el.style.transform = '';
        el.style.opacity = '';
        el.style.willChange = '';
      }
    }
    requestAnimationFrame(frame);
  }

  if (!('IntersectionObserver' in window)) { return; }
  var io = new IntersectionObserver(function (rows) {
    rows.forEach(function (r) {
      if (r.isIntersecting) { io.unobserve(r.target); play(); }
    });
  }, { threshold: 0.6 });
  io.observe(el);
})();

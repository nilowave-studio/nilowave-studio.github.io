/* The price is the one number a product page is judged on, so it arrives instead of
   just sitting there: it settles in with scale and opacity. The digits never change:
   the number on the page is always the number the server wrote. With reduced motion
   nothing runs at all. */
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
      /* the digits never move: a price that counts up shows numbers that are not
         the price, and one screenshot mid-way is a wrong price on a selling page */
      el.style.transform = 'scale(' + (0.94 + 0.06 * e).toFixed(3) + ')';
      el.style.opacity = String(0.55 + 0.45 * e);
      if (p < 1) requestAnimationFrame(frame);
      else {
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

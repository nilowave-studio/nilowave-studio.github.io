/* PREVIEW — gold sparks on card tap. Light: a handful of gold points, no drawn shapes. */
(function () {
  var html = document.documentElement;
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (rm.matches) return;
  html.classList.add('fx-on');
  var layer = null;
  function getLayer() {
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'fx-spark-layer';
      layer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(layer);
    }
    return layer;
  }
  function burst(x, y) {
    var host = getLayer();
    var n = window.innerWidth < 640 ? 8 : 14;
    for (var i = 0; i < n; i++) {
      var s = document.createElement('i');
      s.className = 'fx-spark';
      var size = (2 + Math.random() * 3).toFixed(1);
      s.style.width = size + 'px';
      s.style.height = size + 'px';
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      host.appendChild(s);
      var a = Math.random() * Math.PI * 2;
      var d = 26 + Math.random() * 54;
      var dx = Math.cos(a) * d;
      var dy = Math.sin(a) * d - 18;
      var dur = 520 + Math.random() * 420;
      var anim = s.animate([
        { transform: 'translate(-50%,-50%) scale(.4)', opacity: 0 },
        { transform: 'translate(calc(-50% + ' + (dx * .35).toFixed(1) + 'px),calc(-50% + ' + (dy * .35).toFixed(1) + 'px)) scale(1)', opacity: 1, offset: .25 },
        { transform: 'translate(calc(-50% + ' + dx.toFixed(1) + 'px),calc(-50% + ' + (dy + 26).toFixed(1) + 'px)) scale(.2)', opacity: 0 }
      ], { duration: dur, easing: 'cubic-bezier(.2,.6,.3,1)' });
      anim.onfinish = (function (el) { return function () { el.remove(); }; })(s);
    }
  }
  document.addEventListener('pointerdown', function (e) {
    var card = e.target && e.target.closest ? e.target.closest('.card.click,.nh-card') : null;
    if (!card) return;
    burst(e.clientX, e.clientY);
  }, { passive: true });
})();

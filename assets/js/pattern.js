/* Nilowave: a drawn seal for each product. The geometry is generated from the
   product's own name, so no two products carry the same pattern, and nothing
   is stored or fetched. Gold line work, drawn once when it comes into view. */
(function () {
  'use strict';
  var els = document.querySelectorAll('[data-nv-pattern]');
  if (!els.length) return;
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var CSS =
    '.nv-pat{margin:1rem 0 1.15rem;color:#C9A24B;line-height:0}' +
    '.nv-pat svg{display:block;width:100%;height:46px;overflow:visible}' +
    '.nv-pat path,.nv-pat circle{fill:none;stroke:currentColor;stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round;opacity:.9}' +
    '.nv-pat .p-dim{opacity:.45}' +
    '[data-theme="light"] .nv-pat{color:#8a6a28}' +
    '@media(max-width:520px){.nv-pat svg{height:38px}}';

  function style() {
    if (document.getElementById('nv-pat-css')) return;
    var s = document.createElement('style');
    s.id = 'nv-pat-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h;
  }

  /* One motif: a star polygon of n points inside a ring, with a diamond between
     motifs. Sides, spacing and rotation all come from the name. */
  function build(name, width) {
    var h = hash(name);
    var sides = [8, 10, 12, 16][h % 4];
    var step = 104 + (h >> 3) % 30;         /* spacing between motifs */
    var rot = ((h >> 7) % 12) * (Math.PI / 12);
    var W = Math.max(240, Math.round(width || 600)), H = 46, cy = H / 2, R = 13, r = R * 0.55;
    var count = 0, cxT = 0;
    while ((cxT = count * step + step / 2) + R + 9 <= W) count++;
    var parts = [];
    var i, a, x0, y0, d, k;

    /* the spine */
    parts.push('<path class="p-dim" d="M0 ' + cy + 'H' + W + '"/>');

    for (i = 0; i < count; i++) {
      var cx = i * step + (step / 2);
      /* star polygon: n points, alternating outer and inner radius */
      d = '';
      for (k = 0; k < sides * 2; k++) {
        a = rot + k * Math.PI / sides;
        var rr = k % 2 === 0 ? R : r;
        var px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr;
        d += (k === 0 ? 'M' : 'L') + px.toFixed(2) + ' ' + py.toFixed(2);
      }
      d += 'Z';
      parts.push('<path d="' + d + '"/>');
      /* the ring around it, only on every other motif */
      if (i % 2 === 0) parts.push('<circle cx="' + cx.toFixed(2) + '" cy="' + cy + '" r="' + (R + 5).toFixed(2) + '"/>');
      /* the diamond between motifs */
      if (i < count - 1) {
        var mx = cx + step / 2;
        parts.push('<path class="p-dim" d="M' + mx + ' ' + (cy - 6) + 'l5 6-5 6-5-6z"/>');
      }
    }
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true" focusable="false">' + parts.join('') + '</svg>';
  }

  function draw(el) {
    var name = el.getAttribute('data-nv-pattern') || 'Nilowave';
    var w = el.clientWidth || 600;
    el.setAttribute('data-nv-w', w);
    el.innerHTML = build(name, w);
    if (calm) return;
    var paths = el.querySelectorAll('path, circle');
    for (var i = 0; i < paths.length; i++) {
      var p = paths[i];
      var len = 0;
      try { len = p.getTotalLength(); } catch (e) { len = 0; }
      if (!len) continue;
      p.style.strokeDasharray = len + ' ' + len;
      p.style.strokeDashoffset = len;
      p.style.transition = 'stroke-dashoffset .9s cubic-bezier(.3,.7,.2,1) ' + (i * 0.035).toFixed(2) + 's';
      (function (node) {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { node.style.strokeDashoffset = '0'; });
        });
      })(p);
    }
  }

  style();
  for (var i = 0; i < els.length; i++) draw(els[i]);

  /* one redraw when the column changes width, so the marks never stretch */
  var t = null;
  window.addEventListener('resize', function () {
    clearTimeout(t);
    t = setTimeout(function () {
      for (var j = 0; j < els.length; j++) {
        var w = els[j].clientWidth || 0;
        if (Math.abs(w - (+els[j].getAttribute('data-nv-w') || 0)) > 24) draw(els[j]);
      }
    }, 250);
  });
})();

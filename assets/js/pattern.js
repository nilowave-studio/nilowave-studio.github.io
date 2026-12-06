/* Nilowave: a drawn seal for each product. Eight clean geometric motifs, in the
   same thin-line language as the footer sun. The product's name picks the motif,
   how many times it repeats, the divider between repeats, and the spacing.
   Two products never carry the same motif: the whole catalogue is laid out here
   once, in a fixed order, and a name that lands on a taken motif moves to the
   next free one. Nothing is stored or fetched. */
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

  /* ---------- the eight motifs, drawn in a 24 x 24 box round (0,0) ---------- */
  var M = {};

  /* 1. sun: a disc with eight short rays */
  M.sun = function () {
    var s = '<circle cx="0" cy="0" r="5.4"/>', i, a, c = Math.cos, sn = Math.sin;
    for (i = 0; i < 8; i++) {
      a = i * Math.PI / 4;
      s += '<path d="M' + (c(a) * 7.4).toFixed(2) + ' ' + (sn(a) * 7.4).toFixed(2) +
           'L' + (c(a) * 10.2).toFixed(2) + ' ' + (sn(a) * 10.2).toFixed(2) + '"/>';
    }
    return s;
  };

  /* 2. lotus bud: a pointed bud between two open petals, on a short stem */
  M.lotus = function () {
    return '<path d="M0 -10C3.4 -6 4.2 -1.2 0 4.4C-4.2 -1.2 -3.4 -6 0 -10Z"/>' +
           '<path d="M0 4.4C-5.6 1.4 -7.4 -3.6 -5.4 -8.2C-2.6 -5.6 -0.8 -1.4 0 2.4"/>' +
           '<path d="M0 4.4C5.6 1.4 7.4 -3.6 5.4 -8.2C2.6 -5.6 0.8 -1.4 0 2.4"/>' +
           '<path d="M0 4.4V9.6"/>';
  };

  /* 3. water: one soft double wave */
  M.wave = function () {
    return '<path d="M-10.5 2.4C-7.6 -2.6 -2.4 -2.6 0 2.4C2.4 7.4 7.6 7.4 10.5 2.4"/>' +
           '<path class="p-dim" d="M-10.5 -2.4C-7.6 -7.4 -2.4 -7.4 0 -2.4C2.4 2.6 7.6 2.6 10.5 -2.4"/>';
  };

  /* 4. maat feather: a pointed oval with its spine */
  M.feather = function () {
    return '<path d="M0 -10.4C4.6 -6.2 5.2 2.2 0 9.4C-5.2 2.2 -4.6 -6.2 0 -10.4Z"/>' +
           '<path d="M0 -7.4V7.2"/>';
  };

  /* 5. djed pillar: a shaft crossed by four bars */
  M.djed = function () {
    return '<path d="M0 -10.4V10.4"/><path d="M-3.4 10.4H3.4"/>' +
           '<path d="M-5.6 -6.2H5.6"/><path d="M-5.6 -1.8H5.6"/><path d="M-5.6 2.6H5.6"/><path d="M-5.6 7H5.6"/>';
  };

  /* 6. winged sun: a small disc with a wing on each side */
  M.winged = function () {
    return '<circle cx="0" cy="0" r="3.4"/>' +
           '<path d="M-3.6 -1.2C-7 -5.4 -11.6 -5.6 -14 -2.6"/>' +
           '<path d="M-3.6 1.4C-7.4 0.2 -11.4 0.6 -13.6 2.4"/>' +
           '<path d="M-5 -3.4C-8.2 -4.6 -10.6 -4.6 -12.4 -3.8"/>' +
           '<path d="M3.6 -1.2C7 -5.4 11.6 -5.6 14 -2.6"/>' +
           '<path d="M3.6 1.4C7.4 0.2 11.4 0.6 13.6 2.4"/>' +
           '<path d="M5 -3.4C8.2 -4.6 10.6 -4.6 12.4 -3.8"/>';
  };

  /* 7. scarab: an oval body with a head and three legs a side */
  M.scarab = function () {
    return '<path d="M0 -6.4C2.1 -6.4 3.6 -4 3.6 -0.6C3.6 3.4 2.1 7.2 0 7.2C-2.1 7.2 -3.6 3.4 -3.6 -0.6C-3.6 -4 -2.1 -6.4 0 -6.4Z"/>' +
           '<path d="M-2.2 -6.8C-1.6 -8.6 1.6 -8.6 2.2 -6.8"/>' +
           '<path d="M-3.5 -3.6L-7.4 -5.4"/><path d="M-3.6 0.4L-7.8 0.4"/><path d="M-3.5 4.2L-7.2 6.4"/>' +
           '<path d="M3.5 -3.6L7.4 -5.4"/><path d="M3.6 0.4L7.8 0.4"/><path d="M3.5 4.2L7.2 6.4"/>';
  };

  /* 8. ankh: the loop, the shaft and the crossbar */
  M.ankh = function () {
    return '<circle cx="0" cy="-6.2" r="3.1"/>' +
           '<path d="M0 -3.1V10.4"/><path d="M-5.2 -0.2H5.2"/>';
  };

  var ORDER = ['sun', 'lotus', 'wave', 'feather', 'djed', 'winged', 'scarab', 'ankh'];

  /* The catalogue, in a fixed order. A name that lands on a motif already taken
     moves to the next free one, so no two products share a motif. */
  var CATALOGUE = [
    'arabic-social-media-kit', 'claude-skills-kit', 'claude-workbook', 'cv-cover-letter-pack',
    'etsy-seller-profit-tracker', 'rideshare-driver-tracker', 'wedding-budget-planner',
    'youtube-creator-income-tracker'
  ];

  function assignment() {
    var used = {}, out = {};
    CATALOGUE.forEach(function (name) {
      var h = hash(name), i = h % ORDER.length, guard = 0;
      while (used[ORDER[i]] && guard < ORDER.length) { i = (i + 1) % ORDER.length; guard++; }
      used[ORDER[i]] = 1;
      out[name] = ORDER[i];
    });
    return out;
  }
  var PICK = assignment();

  /* ---------- the strip ---------- */
  function build(name, width) {
    var h = hash(name);
    var motif = M[PICK[name] || ORDER[h % ORDER.length]];
    var repeat = 2 + ((h >>> 5) % 3);          /* 2, 3 or 4 */
    var step = 116 + ((h >>> 9) % 5) * 14;     /* spacing between motifs */
    var div = (h >>> 13) % 3;                  /* 0 diamond, 1 dot, 2 short bar */
    var W = Math.max(240, Math.round(width || 600)), H = 46, cy = H / 2, sc = 0.86;
    var need = repeat * 24 * sc + (repeat - 1) * 30;
    if (step * (repeat - 1) + 24 * sc + 12 > W) { repeat = Math.max(2, Math.floor((W - 24 * sc - 12) / step) + 1); }
    var span = step * (repeat - 1);
    var startX = (W - span) / 2;
    var parts = ['<path class="p-dim" d="M0 ' + cy + 'H' + W + '"/>'];
    var i, x;

    function divider(x) {
      if (div === 0) return '<path class="p-dim" d="M' + x + ' ' + (cy - 4.6) + 'l3.4 4.6-3.4 4.6-3.4-4.6z"/>';
      if (div === 1) return '<circle class="p-dim" cx="' + x + '" cy="' + cy + '" r="1.5"/>';
      return '<path class="p-dim" d="M' + x + ' ' + (cy - 5) + 'v10"/>';
    }

    for (i = 0; i < repeat; i++) {
      x = startX + i * step;
      parts.push('<g transform="translate(' + x.toFixed(1) + ' ' + cy + ') scale(' + sc + ')">' + motif() + '</g>');
      if (i < repeat - 1) parts.push(divider(startX + i * step + step / 2));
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
      try { len = p.getTotalLength ? p.getTotalLength() : 0; } catch (e) { len = 0; }
      if (!len) continue;
      p.style.strokeDasharray = len + ' ' + len;
      p.style.strokeDashoffset = len;
      p.style.transition = 'stroke-dashoffset .9s ease ' + (i * 0.045).toFixed(2) + 's';
    }
    var kick = function () {
      for (var j = 0; j < paths.length; j++) paths[j].style.strokeDashoffset = '0';
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { kick(); io.disconnect(); } });
      }, { rootMargin: '0px 0px -10% 0px' });
      io.observe(el);
    } else { kick(); }
  }

  function boot() {
    style();
    Array.prototype.forEach.call(els, draw);
    var t;
    window.addEventListener('resize', function () {
      clearTimeout(t);
      t = setTimeout(function () {
        Array.prototype.forEach.call(els, function (el) {
          if (el.clientWidth && el.clientWidth !== +el.getAttribute('data-nv-w')) draw(el);
        });
      }, 200);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

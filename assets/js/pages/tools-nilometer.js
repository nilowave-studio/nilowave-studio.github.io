/* Reading the Nile through time: the yearly lowest level of the Nile, 622-1284.
   One small JSON file, no chart library. Built to take more than one series
   (the flood peak will be added next to the lowest level) without a rebuild. */
(function () {
  'use strict';
  var root = document.getElementById('nt-root');
  if (!root) return;
  var AR = (document.documentElement.lang || 'en').indexOf('ar') === 0;
  var DATA_URL = '/assets/data/nile-minima.json';

  function arNum(s) { return String(s).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }); }
  function dec(n, d) { var s = n.toFixed(d); return AR ? arNum(s).replace('.', '٫') : s; }
  function int(n) { var s = String(Math.round(n)); return AR ? arNum(s) : s; }
  function pct(n) { return AR ? arNum(String(n)) + '٪' : n + '%'; }

  var D = null, keys = [], key = 'minima', S = null;
  var els = {};

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function fetchData() {
    if (window.fetch) {
      fetch(DATA_URL, { cache: 'force-cache' }).then(function (r) { return r.json(); }).then(boot).catch(fail);
    } else { fail(); }
  }
  function fail() {
    var box = root.querySelector('.nt-canvas');
    if (box) box.innerHTML = '<p class="nt-err">' + (AR ? 'لم يتم تحميل السلسلة.' : 'The series did not load.') + '</p>';
  }

  function boot(d) {
    D = d;
    keys = Object.keys(D.series).filter(function (k) { return D.series[k] && D.series[k].points && D.series[k].points.length; });
    if (!keys.length) return fail();
    if (keys.indexOf('minima') >= 0) key = 'minima'; else key = keys[0];
    els.year = root.querySelector('.nt-year');
    els.meters = root.querySelector('.nt-meters');
    els.vs = root.querySelector('.nt-vs');
    els.rank = root.querySelector('.nt-rank');
    els.range = root.querySelector('.nt-range');
    els.plot = root.querySelector('.nt-canvas');
    els.gauge = root.querySelector('.nt-gauge');
    els.legend = root.querySelector('.nt-legend');
    els.handle = document.createElement('div');
    els.handle.className = 'nt-handle';
    els.handle.setAttribute('aria-hidden', 'true');
    root.querySelector('.nt-plot').appendChild(els.handle);
    if (keys.length > 1) buildSwitch();
    drawGauge();
    setSeries(key);
  }

  function buildSwitch() {
    var box = el('div', 'nt-switch');
    keys.forEach(function (k) {
      var b = el('button', 'nt-sw', AR ? (D.series[k].label_ar || k) : (D.series[k].label_en || k));
      b.type = 'button';
      b.setAttribute('aria-pressed', k === key ? 'true' : 'false');
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(box.children, function (c) { c.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        setSeries(k);
      });
      box.appendChild(b);
    });
    root.insertBefore(box, root.querySelector('.nt-body'));
  }

  function setSeries(k) {
    key = k;
    S = D.series[k].points;
    var n = S.length, min = Infinity, max = -Infinity, sum = 0;
    for (var i = 0; i < n; i++) { var v = S[i][1]; if (v < min) min = v; if (v > max) max = v; sum += v; }
    S.min = min; S.max = max; S.mean = sum / n;
    S.sorted = S.map(function (p) { return p[1]; }).sort(function (a, b) { return a - b; });
    els.range.min = S[0][0];
    els.range.max = S[n - 1][0];
    els.range.step = 1;
    els.range.value = S[n - 1][0];
    drawSpark();
    update(+els.range.value);
    if (!els.range.dataset.wired) {
      els.range.dataset.wired = '1';
      els.range.addEventListener('input', function () { update(+els.range.value); });
      els.range.addEventListener('change', function () { update(+els.range.value); });
    }
  }

  function xOf(i) { var t = i / (S.length - 1); return AR ? (1 - t) : t; }
  function yOf(v) { return 1 - (v - S.min) / (S.max - S.min || 1); }

  function drawSpark() {
    var W = 1000, H = 150, pad = 8;
    var pts = S.map(function (p, i) {
      return (xOf(i) * W).toFixed(1) + ' ' + (pad + yOf(p[1]) * (H - 2 * pad)).toFixed(1);
    });
    var line = 'M' + pts.join('L');
    var area = line + 'L' + (AR ? 0 : W) + ' ' + H + 'L' + (AR ? W : 0) + ' ' + H + 'Z';
    var my = (pad + yOf(S.mean) * (H - 2 * pad)).toFixed(1);
    var ticks = [0, 0.25, 0.5, 0.75, 1].map(function (t) {
      var yr = Math.round(S[0][0] + t * (S[S.length - 1][0] - S[0][0]));
      return '<span>' + int(yr) + '</span>';
    }).join('');
    els.plot.innerHTML =
      '<svg class="nt-spark" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
        '<path class="nt-area" d="' + area + '"/>' +
        '<path class="nt-line" d="' + line + '"/>' +
        '<path class="nt-mean" d="M0 ' + my + 'H' + W + '"/>' +
      '</svg>' +
      '<div class="nt-ticks">' + ticks + '</div>';
  }

  function drawGauge() {
    var H = 168, w = 54, top = 10, bot = H - 10, x0 = 17, x1 = 37, i, y;
    var s = '<svg viewBox="0 0 ' + w + ' ' + H + '" aria-hidden="true" focusable="false">';
    s += '<path class="ntg-shaft" d="M' + x0 + ' ' + top + 'h' + (x1 - x0) + 'v' + (bot - top) + 'h-' + (x1 - x0) + 'z"/>';
    for (i = 1; i < 18; i++) {
      y = top + (bot - top) * (i / 18);
      s += '<path class="ntg-tick" d="M' + (i % 3 === 0 ? 11 : 13) + ' ' + y.toFixed(1) + 'H' + x1 + '"/>';
    }
    s += '<rect class="ntg-water" x="' + x0 + '" y="' + bot + '" width="' + (x1 - x0) + '" height="0"/>';
    s += '<path class="ntg-mean" d="M' + (x0 - 5) + ' ' + bot + 'h' + (x1 - x0 + 10) + '"/>';
    s += '<path class="ntg-mark" d="M' + (x0 - 5) + ' ' + bot + 'h' + (x1 - x0 + 10) + '"/>';
    s += '</svg>';
    els.gauge.innerHTML = s;
    els.gauge._top = top; els.gauge._bot = bot;
  }

  function paintGauge(v) {
    var top = els.gauge._top, bot = els.gauge._bot;
    var t = (v - S.min) / (S.max - S.min || 1);
    var h = (bot - top) * t, y = bot - h;
    var water = els.gauge.querySelector('.ntg-water');
    water.setAttribute('y', y.toFixed(1));
    water.setAttribute('height', h.toFixed(1));
    els.gauge.querySelector('.ntg-mark').setAttribute('d', 'M12 ' + y.toFixed(1) + 'h30');
    els.gauge.querySelector('.ntg-mean').setAttribute('d', 'M12 ' + (bot - (bot - top) * yOf(S.mean)).toFixed(1) + 'h30');
  }

  function rank(v) {
    var lo = 0, hi = S.sorted.length;
    while (lo < hi) { var m = (lo + hi) >> 1; if (S.sorted[m] < v) lo = m + 1; else hi = m; }
    return Math.round(lo / S.sorted.length * 100);
  }

  function update(year) {
    var i = Math.max(0, Math.min(S.length - 1, year - S[0][0]));
    var v = S[i][1], m = v / 100;
    var diff = v - S.mean;
    els.year.textContent = int(S[i][0]);
    els.meters.innerHTML = (AR ? 'أدنى منسوب: ' : 'Lowest level: ') + '<b>' + dec(m, 2) + (AR ? ' م' : ' m') + '</b>';
    var same = Math.abs(diff) < 0.5;
    els.vs.textContent = same
      ? (AR ? 'على متوسط ٦٦٣ سنة' : 'At the 663-year average')
      : (diff > 0
        ? (AR ? 'فوق متوسط ٦٦٣ سنة بـ' : 'Above the 663-year average by ') + dec(Math.abs(diff) / 100, 2) + (AR ? ' م' : ' m')
        : (AR ? 'تحت متوسط ٦٦٣ سنة بـ' : 'Below the 663-year average by ') + dec(Math.abs(diff) / 100, 2) + (AR ? ' م' : ' m'));
    if (els.range) els.range.setAttribute('aria-valuetext', int(S[i][0]) + ' · ' + dec(m, 2) + (AR ? ' م' : ' m'));
    var p = rank(v);
    els.rank.textContent = AR
      ? 'أعلى من ' + pct(p) + ' من السنين'
      : 'Higher than ' + pct(p) + ' of the years';
    paintGauge(v);
    if (els.handle) els.handle.style.left = (2 + xOf(i) * 96).toFixed(3) + '%';
    if (!root.dataset.hinted) {
      root.dataset.hinted = '1';
      var small = window.matchMedia && window.matchMedia('(max-width: 520px)').matches;
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (small && !calm && els.handle) {
        els.handle.classList.add('nt-hint');
        setTimeout(function () { els.handle.classList.remove('nt-hint'); }, 2400);
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fetchData);
  else fetchData();
})();

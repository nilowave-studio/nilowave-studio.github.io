/* Reading the Nile through time: two series from Toussoun's 1925 tables, the
   yearly lowest level (663 years, no gaps) and the flood peak (337 verified
   years out of 659). One small JSON file, no chart library. Years without a
   verified peak are named as such instead of being drawn as a value. */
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

  var D = null, keys = [], key = 'minima', S = null, Y0 = 0, Y1 = 0, TOTAL = 0;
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
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', AR ? 'اختيار السلسلة' : 'Choose the series');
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
    var def = D.series[k];
    S = def.points;
    var byYear = {}, n = S.length, min = Infinity, max = -Infinity, sum = 0;
    for (var i = 0; i < n; i++) { var v = S[i][1]; byYear[S[i][0]] = v; if (v < min) min = v; if (v > max) max = v; sum += v; }
    S.byYear = byYear; S.min = min; S.max = max; S.mean = sum / n;
    S.sorted = S.map(function (p) { return p[1]; }).sort(function (a, b) { return a - b; });
    Y0 = S[0][0]; Y1 = S[n - 1][0]; TOTAL = Y1 - Y0 + 1;

    var keep = +els.range.value;
    els.range.min = Y0;
    els.range.max = Y1;
    els.range.step = 1;
    els.range.value = (keep >= Y0 && keep <= Y1) ? keep : Y1;
    els.range.setAttribute('aria-label', (AR ? 'السنة، من ' : 'Year, ') + int(Y0) + (AR ? ' إلى ' : ' to ') + int(Y1));

    drawSpark();
    drawLegend(def);
    update(+els.range.value);
    if (!els.range.dataset.wired) {
      els.range.dataset.wired = '1';
      els.range.addEventListener('input', function () { update(+els.range.value); });
      els.range.addEventListener('change', function () { update(+els.range.value); });
    }
  }

  function drawLegend(def) {
    if (!els.legend) return;
    var mean = def.avg_en, meanAr = def.avg_ar;
    var dot = S.length < TOTAL ? ' lg-dot' : '';
    els.legend.innerHTML =
      '<span class="lg"><i class="' + dot + '"></i>' + (AR ? (def.label_ar || key) : (def.label_en || key)) + '</span>' +
      '<span class="lg"><i class="lg-mean"></i>' + (AR ? (meanAr || '') : (mean || '')) + '</span>';
  }

  function xOfYear(y) { var t = (y - Y0) / (Y1 - Y0 || 1); return AR ? (1 - t) : t; }
  function yOf(v) { return 1 - (v - S.min) / (S.max - S.min || 1); }

  function drawSpark() {
    var W = 1000, H = 150, pad = 8;
    function px(y) { return (xOfYear(y) * W).toFixed(1); }
    function py(v) { return (pad + yOf(v) * (H - 2 * pad)).toFixed(1); }

    /* contiguous runs, so a series with missing years is never joined across a gap */
    var runs = [], cur = [S[0]];
    for (var i = 1; i < S.length; i++) {
      if (S[i][0] - S[i - 1][0] > 1) { runs.push(cur); cur = [S[i]]; } else cur.push(S[i]);
    }
    runs.push(cur);

    var out = '', gappy = S.length < TOTAL;
    if (!gappy) {
      var line = 'M' + S.map(function (p) { return px(p[0]) + ' ' + py(p[1]); }).join('L');
      out += '<path class="nt-area" d="' + line + 'L' + px(Y1) + ' ' + H + 'L' + px(Y0) + ' ' + H + 'Z"/>';
      out += '<path class="nt-line" d="' + line + '"/>';
    } else {
      /* a series with missing years is never joined across a gap: one stroke per
         run of consecutive years, and a dot for every measured year */
      S.forEach(function (p) { out += '<circle class="nt-dot" cx="' + px(p[0]) + '" cy="' + py(p[1]) + '" r="1.7"/>'; });
    }
    var my = py(S.mean);
    out += '<path class="nt-mean" d="M0 ' + my + 'H' + W + '"/>';

    var ticks = [0, 0.25, 0.5, 0.75, 1].map(function (t) {
      return '<span>' + int(Math.round(Y0 + t * (Y1 - Y0))) + '</span>';
    }).join('');

    els.plot.innerHTML =
      '<svg class="nt-spark" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true" focusable="false">' + out + '</svg>' +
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
    var water = els.gauge.querySelector('.ntg-water');
    var mark = els.gauge.querySelector('.ntg-mark');
    var mean = els.gauge.querySelector('.ntg-mean');
    mean.setAttribute('d', 'M12 ' + (bot - (bot - top) * yOf(S.mean)).toFixed(1) + 'h30');
    if (v == null) { /* no verified value: nothing to draw on the gauge */
      water.setAttribute('height', '0');
      mark.setAttribute('d', 'M0 0');
      return;
    }
    var t = (v - S.min) / (S.max - S.min || 1);
    var h = (bot - top) * t, y = bot - h;
    water.setAttribute('y', y.toFixed(1));
    water.setAttribute('height', h.toFixed(1));
    mark.setAttribute('d', 'M12 ' + y.toFixed(1) + 'h30');
  }

  function rank(v) {
    var lo = 0, hi = S.sorted.length;
    while (lo < hi) { var m = (lo + hi) >> 1; if (S.sorted[m] < v) lo = m + 1; else hi = m; }
    return Math.round(lo / S.sorted.length * 100);
  }

  function update(year) {
    var def = D.series[key];
    var v = S.byYear[year];
    els.year.textContent = int(year);
    if (els.handle) els.handle.style.left = (2 + xOfYear(year) * 96).toFixed(3) + '%';

    if (v == null) {
      els.meters.textContent = AR ? (def.note_ar || 'القيمة مش متحققة في السنة دي') : (def.note_en || 'Not verified for this year');
      els.vs.textContent = '';
      els.rank.textContent = '';
      if (els.range) els.range.setAttribute('aria-valuetext', int(year) + ' · ' + els.meters.textContent);
      paintGauge(null);
      return;
    }

    var m = v / 100, diff = v - S.mean;
    var valueLabel = AR ? (def.value_ar || '') : (def.value_en || '');
    els.meters.innerHTML = valueLabel + (valueLabel ? (AR ? ': ' : ': ') : '') + '<b>' + dec(m, 2) + (AR ? ' م' : ' m') + '</b>';

    var avg = AR ? (def.avg_ar || '') : (def.avg_en || '');
    var same = Math.abs(diff) < 0.5;
    els.vs.textContent = same
      ? (AR ? 'على ' + avg : 'At the ' + avg)
      : (diff > 0
        ? (AR ? 'فوق ' + avg + ' بـ ' : 'Above the ' + avg + ' by ') + dec(Math.abs(diff) / 100, 2) + (AR ? ' م' : ' m')
        : (AR ? 'تحت ' + avg + ' بـ ' : 'Below the ' + avg + ' by ') + dec(Math.abs(diff) / 100, 2) + (AR ? ' م' : ' m'));

    if (els.range) els.range.setAttribute('aria-valuetext', int(year) + ' · ' + dec(m, 2) + (AR ? ' م' : ' m'));
    var p = rank(v);
    var partial = S.length < TOTAL;
    els.rank.textContent = AR
      ? 'أعلى من ' + pct(p) + (partial ? ' من السنين المتحققة' : ' من السنين')
      : 'Higher than ' + pct(p) + (partial ? ' of the measured years' : ' of the years');
    paintGauge(v);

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

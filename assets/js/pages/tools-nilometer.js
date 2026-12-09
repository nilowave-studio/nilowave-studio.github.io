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

  /* The Arabic page carries Arabic-Indic digits in its own prose, so every number
     this widget prints goes through here. Nothing is left in Latin digits. The
     decimal separator is a comma: the Arabic one (٫) is invisible at readout
     size in this face and a full stop reads as a speck, so 10.97 came out as 1097.
     A comma sits on the baseline and cannot be missed. */
  function arNum(s) {
    return String(s).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); })
                    .replace(/\./g, ',');
  }
  function dec(n, d) { var s = n.toFixed(d); return AR ? arNum(s) : s; }
  function int(n) { var s = String(Math.round(n)); return AR ? arNum(s) : s; }
  /* In Arabic the percent sign leads the number: ٪٢٥, not ٢٥٪ */
  function pct(n) { return AR ? '٪' + arNum(n) : String(n) + '%'; }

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
    els.axis = root.querySelector('.nt-axis');
    els.gauge = root.querySelector('.nt-gauge');
    els.legend = root.querySelector('.nt-legend');
    els.handle = document.createElement('div');
    els.handle.className = 'nt-handle';
    els.handle.setAttribute('aria-hidden', 'true');
    root.querySelector('.nt-strip').appendChild(els.handle);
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

    drawStrip();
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
      '<span class="lg"><i class="lg-mean"></i>' + (AR ? (meanAr || '') : (mean || '')) + '</span>' +
      '<span class="lg"><i class="lg-ramp"></i>' + (AR ? 'أدنى ← أعلى' : 'lower to higher') + '</span>';
  }

  function xOfYear(y) { return (y - Y0) / (Y1 - Y0 || 1); }
  function yOf(v) { return 1 - (v - S.min) / (S.max - S.min || 1); }

  var STRIP = { H: 236, pad: 10, base: 232 };

  function mix(a, b, t) {
    function r(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
    var A = r(a), B = r(b);
    return 'rgb(' + Math.round(A[0] + (B[0] - A[0]) * t) + ',' + Math.round(A[1] + (B[1] - A[1]) * t) + ',' + Math.round(A[2] + (B[2] - A[2]) * t) + ')';
  }

  /* One bar per year, oldest at the left: the strip is the timeline and the control.
     A series with missing years simply has no bar where the year is unverified. */
  function drawStrip() {
    var W = 1000, H = STRIP.H, pad = STRIP.pad, base = STRIP.base;
    var bw = Math.max(0.6, (W / TOTAL) * 0.66);
    var out = '';
    S.forEach(function (p) {
      var x = xOfYear(p[0]) * W;
      var y = pad + yOf(p[1]) * (base - pad);
      var t = (p[1] - S.min) / (S.max - S.min || 1);
      out += '<rect class="nt-bar" x="' + (x - bw / 2).toFixed(2) + '" y="' + y.toFixed(2) +
             '" width="' + bw.toFixed(2) + '" height="' + (base - y).toFixed(2) +
             '" fill="' + mix('#3F7D8C', '#C9A24B', Math.pow(t, 1.1)) + '"/>';
    });
    var marks = [700, 800, 900, 1000, 1100, 1200].filter(function (y) { return y > Y0 && y < Y1; });
    marks.forEach(function (y) {
      var x = xOfYear(y) * W;
      out += '<path class="nt-cent" d="M' + x.toFixed(1) + ' ' + pad + 'V' + base + '"/>';
    });
    var my = pad + yOf(S.mean) * (base - pad);
    out += '<path class="nt-mean" d="M0 ' + my.toFixed(1) + 'H' + W + '"/>';
    els.plot.innerHTML = '<svg class="nt-spark" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true" focusable="false">' + out + '</svg>';

    if (els.axis) {
      var labels = [Y0].concat(marks).concat([Y1]);
      els.axis.innerHTML = labels.map(function (y, i) {
        var cls = i === 0 ? 'first' : (i === labels.length - 1 ? 'last' : '');
        return '<span class="' + cls + '" style="left:' + (xOfYear(y) * 100).toFixed(2) + '%">' + int(y) + '</span>';
      }).join('');
    }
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
    if (els.handle) {
      els.handle.style.left = (2 + xOfYear(year) * 96).toFixed(3) + '%';
      var hy = (v == null) ? 0.5 : (STRIP.pad + yOf(v) * (STRIP.base - STRIP.pad)) / STRIP.H;
      els.handle.style.setProperty('--nt-y', (hy * 100).toFixed(1) + '%');
    }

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
    /* In Arabic the level is given in metres and centimetres, the way it is
       spoken: no decimal separator to misread, and nothing rounded away. */
    var cm = Math.round(Math.abs(m) * 100);
    var whole = Math.floor(cm / 100), rest = cm % 100;
    var levTxt = AR ? (int(whole) + ' م' + (rest ? ' و' + int(rest) + ' سم' : '')) : dec(m, 2) + ' m';
    els.meters.innerHTML = valueLabel + (valueLabel ? ': ' : '') + '<b>' + levTxt + '</b>';

    var avg = AR ? (def.avg_ar || '') : (def.avg_en || '');
    var same = Math.abs(diff) < 0.5;
    var dTxt = AR ? int(Math.round(Math.abs(diff))) + ' سم' : dec(Math.abs(diff) / 100, 2) + ' m';
    els.vs.textContent = same
      ? (AR ? 'على ' + avg : 'At the ' + avg)
      : (diff > 0
        ? (AR ? 'فوق ' + avg + ' بـ ' : 'Above the ' + avg + ' by ') + dTxt
        : (AR ? 'تحت ' + avg + ' بـ ' : 'Below the ' + avg + ' by ') + dTxt);

    if (els.range) els.range.setAttribute('aria-valuetext', int(year) + ' · ' + levTxt);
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

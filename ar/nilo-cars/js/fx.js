/* nilo-cars v0.9.1 preview fx: production-years rev gauge + card tilt with gold rim light.
   Gated: .fx-ok (capable device or ?fx=force), reduced-motion renders static final state. */
(function () {
  'use strict';
  var RM = false;
  try { RM = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  /* The gate is set here. Nothing else on the page ever added .fx-ok, so every
     gauge drew its final state and the tilt never ran. A device that allows motion
     gets it; ?fx=off opts out, ?fx=force opts in anywhere for checking. */
  var FXP = (location.search.match(/[?&]fx=([a-z]+)/) || [])[1] || '';
  var SAVE = false;
  try { SAVE = !!(navigator.connection && navigator.connection.saveData); } catch (e) {}
  if (!RM && !SAVE && FXP !== 'off') document.documentElement.classList.add('fx-ok');
  var OK = document.documentElement.classList.contains('fx-ok');

  /* ---------- shared svg gradient defs ---------- */
  function defs() {
    if (document.getElementById('fxdefs')) return;
    var d = document.createElement('div');
    d.id = 'fxdefs'; d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML = '<svg width="0" height="0"><defs><linearGradient id="fx-gold" x1="0" y1="1" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#8a6a24"/><stop offset=".55" stop-color="#c9a24b"/><stop offset="1" stop-color="#f0d693"/>' +
      '</linearGradient></defs></svg>';
    document.body.appendChild(d);
  }

  function isAr() { return (document.documentElement.lang || 'ar').indexOf('ar') === 0; }
  function fmtN(n) { return String(Math.round(n)); }

  /* ---------- gauge geometry: 240-degree tach arc ---------- */
  var CX = 100, CY = 104, R = 78, A0 = 150; // degrees, from lower-left, sweeping 240 to lower-right
  function pt(deg, r) { var a = deg * Math.PI / 180; return [CX + r * Math.cos(a), CY + r * Math.sin(a)]; }
  function arcPath(frac) {
    var a1 = A0 + 240 * Math.max(0.0001, Math.min(1, frac));
    var p0 = pt(A0, R), p1 = pt(a1, R);
    return 'M' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) + 'A' + R + ' ' + R + ' 0 ' + (frac > 0.5 ? 1 : 0) + ' 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2);
  }

  var MAXY = 60; // gauge full scale: 60 years in production

  function gauge(card, y0, y1) {
    var yrs = Math.max(1, y1 - y0);
    var frac = Math.min(1, yrs / MAXY);
    var g = document.createElement('div');
    g.className = 'fxgauge';
    var ticks = '';
    for (var t = 0; t <= 4; t++) {
      var pA = pt(A0 + 240 * t / 4, R + 6), pB = pt(A0 + 240 * t / 4, R + 12);
      ticks += '<line x1="' + pA[0].toFixed(1) + '" y1="' + pA[1].toFixed(1) + '" x2="' + pB[0].toFixed(1) + '" y2="' + pB[1].toFixed(1) + '"/>';
    }
    var needleStart = pt(A0, R - 14);
    g.innerHTML =
      '<svg viewBox="0 0 200 132" role="img" aria-label="' + (isAr() ? 'سنوات الإنتاج' : 'Years in production') + ': ' + yrs + '">' +
      '<g class="fxg-ticklines">' + ticks + '</g>' +
      '<path class="fxg-track" d="' + arcPath(1) + '"/>' +
      '<path class="fxg-fill" d="' + arcPath(1) + '"/>' +
      '<line class="fxg-needle" x1="' + CX + '" y1="' + CY + '" x2="' + needleStart[0].toFixed(1) + '" y2="' + needleStart[1].toFixed(1) + '"/>' +
      '<circle class="fxg-hub" cx="' + CX + '" cy="' + CY + '" r="5"/>' +
      '</svg>' +
      '<div class="fxg-num"><b>0</b><span>' + (isAr() ? 'سنوات إنتاج' : 'years in production') + '</span>' +
      '<small dir="ltr">' + y0 + '–' + (y1 === new Date().getFullYear() ? (isAr() ? 'اليوم' : 'now') : y1) + '</small></div>';
    var fill = g.querySelector('.fxg-fill'), needle = g.querySelector('.fxg-needle'), num = g.querySelector('.fxg-num b');
    var fracC = Math.min(1, yrs / MAXY);
    fill.setAttribute('pathLength', '100');
    fill.style.strokeDasharray = '100 100';
    fill.style.strokeDashoffset = '100';
    card.insertBefore(g, card.querySelector('table') || null);
    function finish() {
      fill.style.strokeDashoffset = String(100 - fracC * 100);
      needle.style.transform = 'rotate(' + (240 * fracC).toFixed(1) + 'deg)';
      num.textContent = fmtN(yrs);
    }
    if (!OK || RM) { finish(); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.disconnect();
        g.classList.add('on');
        fill.style.strokeDashoffset = String(100 - fracC * 100);
        needle.style.transform = 'rotate(' + (240 * fracC).toFixed(1) + 'deg)';
        var t0 = null;
        requestAnimationFrame(function step(ts) {
          if (t0 === null) t0 = ts;
          var k = Math.min(1, (ts - t0) / 1100);
          num.textContent = fmtN(yrs * (1 - Math.pow(1 - k, 2)));
          if (k < 1) requestAnimationFrame(step);
        });
      });
    }, {threshold: 0.35});
    io.observe(g);
  }

  function parseYears(txt) {
    if (!txt) return null;
    var m = txt.match(/(\d{4})/g);
    if (!m) return null;
    var now = new Date().getFullYear();
    var y0 = +m[0], y1 = m.length > 1 ? +m[m.length - 1] : now;
    if (y0 < 1880 || y1 > now || y1 <= y0) return null;
    return [y0, y1];
  }

  function enhance(card) {
    if (card.dataset.fx) return;
    card.dataset.fx = '1';
    var prodTxt = null;
    var cells = card.querySelectorAll('td,th');
    for (var i = 0; i < cells.length; i++) {
      var t = cells[i].textContent.trim();
      if (t === 'الإنتاج' || t === 'Production') {
        var row = cells[i].parentElement;
        prodTxt = row && row.cells[1] ? row.cells[1].textContent : null;
        break;
      }
    }
    var yrs = parseYears(prodTxt);
    if (yrs) { defs(); gauge(card, yrs[0], yrs[1]); }
  }

  new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) {
      var n = ms[i].addedNodes;
      for (var j = 0; j < n.length; j++) {
        var el = n[j];
        if (el.nodeType !== 1) continue;
        if (el.matches && el.matches('.card.libc')) enhance(el);
        if (el.querySelectorAll) { var cs = el.querySelectorAll('.card.libc'); for (var k = 0; k < cs.length; k++) enhance(cs[k]); }
      }
    }
  }).observe(document.documentElement, {childList: true, subtree: true});
  document.querySelectorAll('.card.libc').forEach(enhance);

  /* ---------- tilt + gold rim light (fine pointers) / tap glint (touch) ---------- */
  if (!OK || RM) return;
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    var c = e.target.closest && e.target.closest('.card.libc');
    if (!c) return;
    var r = c.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    c.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
    c.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    c.classList.add('fx-tilt');
    var ry = (px - 0.5) * 7, rx = (0.5 - py) * 5;
    c.style.transform = 'perspective(950px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
  }, {passive: true});
  document.addEventListener('pointerout', function (e) {
    var c = e.target.closest && e.target.closest('.card.libc');
    if (c && !c.contains(e.relatedTarget)) { c.classList.remove('fx-tilt'); c.style.transform = ''; }
  }, {passive: true});
  document.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    var c = e.target.closest && e.target.closest('.card.libc');
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
    c.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
    c.classList.remove('fx-tap'); void c.offsetWidth; c.classList.add('fx-tap');
  }, {passive: true});
})();

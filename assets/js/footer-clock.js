/* Nilowave footer: the winged sun carved into the footer surface (direction A),
   with Cairo time, the Gregorian date and the Coptic date in the disc, and a
   sun bead that rides the rim by the real hour. No storage, no requests. */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var MON_AR = ['توت','بابة','هاتور','كيهك','طوبة','أمشير','برمهات','برمودة','بشنس','بؤونة','أبيب','مسرى','النسيء'];
  var MON_EN = ['Tout','Baba','Hator','Kiahk','Toba','Amshir','Baramhat','Baramouda','Bashans','Paona','Abib','Mesra','Pi Kogi Nabat'];
  var GREG_AR = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var GREG_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  function jdn(y, m, d) {
    var a = y, mm = m;
    if (mm <= 2) { a -= 1; mm += 12; }
    var A = Math.floor(a / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (a + 4716)) + Math.floor(30.6001 * (mm + 1)) + d + B - 1524;
  }
  var EPOCH = 1825030, BASES = [0, 365, 730, 1096], LENS = [365, 365, 366, 365];
  function coptic(y, m, d) {
    var days = jdn(y, m, d) - EPOCH;
    var n = Math.floor(days / 1461), r = ((days % 1461) + 1461) % 1461, i = 0;
    for (i = 0; i < 4; i++) { if (r < BASES[i] + LENS[i]) break; }
    var yr = 4 * n + i + 1, doy = r - BASES[i];
    var mo = Math.floor(doy / 30) + 1, day = (doy % 30) + 1;
    if (mo > 13) { mo = 13; day = doy - 360 + 1; }
    return { day: day, mo: mo, year: yr };
  }
  function cairoParts() {
    try {
      var f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', hour12: false, year: 'numeric', month: '2-digit', day: '2-digit' });
      var o = {};
      f.formatToParts(new Date()).forEach(function (p) { if (p.type !== 'literal') o[p.type] = p.value; });
      return o;
    } catch (e) {
      var n = new Date();
      return { hour: n.getHours(), minute: n.getMinutes(), year: n.getFullYear(), month: n.getMonth() + 1, day: n.getDate() };
    }
  }

  var state = null;

  function build() {
    var art = document.querySelector('footer .f-art');
    if (!art) return;
    var W = art.clientWidth || art.getBoundingClientRect().width;
    if (!W) return;
    var mobile = W < 600;
    var H = art.clientHeight || (mobile ? 280 : 360);
    var cx = W / 2;
    var R = mobile ? Math.min(58, W * 0.15) : Math.min(112, W * 0.088);
    var yc = mobile ? H * 0.375 : H * 0.415;
    var margin = mobile ? 4 : 14;
    var wingLen = cx - R - margin;
    var P = function (x, y) { return x.toFixed(2) + ' ' + y.toFixed(2); };

    art.innerHTML = '';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'fa');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    var gMass = document.createElementNS(NS, 'g');
    var gLines = document.createElementNS(NS, 'g');
    gLines.setAttribute('id', 'fa-lines');
    gLines.setAttribute('fill', 'none');
    gLines.setAttribute('stroke-linecap', 'round');
    gLines.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(gMass); svg.appendChild(gLines);

    var bandK = mobile ? 1.22 : 1.0;
    var topEdge = function (u) { return (-0.60 * R + 0.46 * R * Math.pow(u, 2.2)) * bandK; };
    var botEdge = function (u) { return (0.60 * R - 0.48 * R * Math.pow(u, 2.6)) * bandK; };
    var rows = [
      { a: 0.00, b: 0.31, reach: 0.66, n: mobile ? 7 : 9 },
      { a: 0.355, b: 0.655, reach: 0.84, n: mobile ? 8 : 10 },
      { a: 0.70, b: 1.00, reach: 1.00, n: mobile ? 9 : 11 }
    ];

    function wing(s) {
      rows.forEach(function (row) {
        var Dr = (wingLen + R * 0.38) * row.reach;
        for (var k = 0; k < row.n; k++) {
          var fr = (k + 0.5) / row.n;
          var L = Dr * (0.86 + 0.14 * fr);
          var p = '', N = 26;
          var bandAt = function (u) {
            var uu = u * row.reach;
            var t = topEdge(uu), b = botEdge(uu);
            return [t + (b - t) * row.a, t + (b - t) * row.b];
          };
          var i, u, d, e, t0, b0, t, c, h, tp;
          for (i = 0; i <= N; i++) {
            u = i / N; d = L * u;
            e = bandAt(Math.min(1, u * 0.999)); t0 = e[0]; b0 = e[1];
            t = b0 - t0; c = t0 + (k + 0.5) / row.n * t; h = (t / row.n) * 0.46;
            tp = Math.pow(Math.max(0, 1 - Math.pow(u, 9)), 0.22);
            p += (i ? 'L' : 'M') + P(cx + s * (R * 0.62 + d), yc + c - h * tp) + ' ';
          }
          for (i = N; i >= 0; i--) {
            u = i / N; d = L * u;
            e = bandAt(Math.min(1, u * 0.999)); t0 = e[0]; b0 = e[1];
            t = b0 - t0; c = t0 + (k + 0.5) / row.n * t; h = (t / row.n) * 0.46;
            tp = Math.pow(Math.max(0, 1 - Math.pow(u, 9)), 0.22);
            p += 'L' + P(cx + s * (R * 0.62 + d), yc + c + h * tp) + ' ';
          }
          p += 'Z';
          var fe = document.createElementNS(NS, 'path');
          fe.setAttribute('d', p); fe.setAttribute('fill', 'var(--fa-mass)'); gMass.appendChild(fe);
          var fo = document.createElementNS(NS, 'path');
          fo.setAttribute('d', p); gLines.appendChild(fo);
        }
        var edgePath = function (frac) {
          var e2 = '';
          for (var i = 0; i <= 30; i++) {
            var u = (i / 30) * 0.955, d = Dr * u;
            var uu = Math.min(1, u * row.reach);
            var t = topEdge(uu), b = botEdge(uu);
            e2 += (i ? 'L' : 'M') + P(cx + s * (R * 0.62 + d), yc + t + (b - t) * frac) + ' ';
          }
          return e2;
        };
        var be = document.createElementNS(NS, 'path');
        be.setAttribute('d', edgePath(row.b));
        be.setAttribute('stroke-opacity', '.95');
        gLines.appendChild(be);
      });
    }
    wing(-1); wing(1);

    var passes = [
      { t: 'translate(1.2,1.3)', stroke: 'var(--fa-cut)', w: 1.65, op: null },
      { t: 'translate(0,0)', stroke: 'var(--fa-cut)', w: 1.0, op: '.42' },
      { t: 'translate(-1.0,-1.1)', stroke: 'var(--fa-lit)', w: 1.15, op: null }
    ];
    passes.forEach(function (ps) {
      var u = document.createElementNS(NS, 'use');
      u.setAttribute('href', '#fa-lines');
      u.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', '#fa-lines');
      u.setAttribute('transform', ps.t);
      u.setAttribute('stroke', ps.stroke);
      u.setAttribute('stroke-width', ps.w);
      u.setAttribute('fill', 'none');
      if (ps.op) u.setAttribute('stroke-opacity', ps.op);
      svg.appendChild(u);
    });

    var gTop = document.createElementNS(NS, 'g'); svg.appendChild(gTop);
    var apron = document.createElementNS(NS, 'circle');
    apron.setAttribute('cx', cx); apron.setAttribute('cy', yc); apron.setAttribute('r', R * (mobile ? 1.14 : 1.09));
    apron.setAttribute('fill', 'var(--fa-field)'); gTop.appendChild(apron);
    var disc = document.createElementNS(NS, 'circle');
    disc.setAttribute('cx', cx); disc.setAttribute('cy', yc); disc.setAttribute('r', R);
    disc.setAttribute('fill', 'var(--fa-disc1)'); gTop.appendChild(disc);
    var inner = document.createElementNS(NS, 'circle');
    inner.setAttribute('cx', cx); inner.setAttribute('cy', yc); inner.setAttribute('r', R * 0.90);
    inner.setAttribute('fill', 'var(--fa-disc2)'); inner.setAttribute('opacity', '.55'); gTop.appendChild(inner);
    var rimA = document.createElementNS(NS, 'circle');
    rimA.setAttribute('cx', cx); rimA.setAttribute('cy', yc); rimA.setAttribute('r', R - 0.9);
    rimA.setAttribute('fill', 'none'); rimA.setAttribute('stroke', 'var(--fa-cut)'); rimA.setAttribute('stroke-width', '1.1');
    gTop.appendChild(rimA);
    var rimB = document.createElementNS(NS, 'circle');
    rimB.setAttribute('cx', cx); rimB.setAttribute('cy', yc); rimB.setAttribute('r', R * 0.90);
    rimB.setAttribute('fill', 'none'); rimB.setAttribute('stroke', 'var(--fa-lit)'); rimB.setAttribute('stroke-width', '.9');
    gTop.appendChild(rimB);
    var bead = document.createElementNS(NS, 'circle');
    bead.setAttribute('r', mobile ? 3.6 : 5.2);
    bead.setAttribute('fill', 'var(--fa-gold)'); bead.setAttribute('opacity', '.9');
    svg.appendChild(bead);
    art.appendChild(svg);

    var ar = (document.documentElement.lang || 'en').indexOf('ar') === 0;
    var clock = document.createElement('div');
    clock.className = 'fa-clock';
    clock.setAttribute('role', 'group');
    clock.setAttribute('aria-label', ar ? 'توقيت القاهرة والتاريخ القبطي' : 'Cairo time and the Coptic date');
    clock.innerHTML =
      '<p class="fa-time"><span class="fa-hm">--:--</span><span class="fa-mer"></span></p>' +
      '<span class="fa-rule" aria-hidden="true"></span>' +
      '<p class="fa-dates"><span class="fa-greg"></span><span class="fa-cop"></span></p>';
    art.appendChild(clock);
    clock.style.top = yc.toFixed(1) + 'px';
    clock.style.fontFamily = ar ? "'Noto Sans Arabic',sans-serif" : "'Inter',sans-serif";
    var tEl = clock.querySelector('.fa-time');
    tEl.style.fontSize = (mobile ? (ar ? 24 : 28) : (ar ? 36 : 42)) + 'px';
    if (ar) tEl.style.fontFamily = "'Noto Sans Arabic',sans-serif";
    var dEl = clock.querySelector('.fa-dates');
    dEl.style.fontSize = (mobile ? 10 : 11.5) + 'px';
    dEl.style.fontFamily = ar ? "'Noto Sans Arabic',sans-serif" : "'Inter',sans-serif";

    state = { clock: clock, bead: bead, cx: cx, yc: yc, R: R - R * 0.037, ar: ar };
    paint();
  }

  function paint() {
    if (!state) return;
    var p = cairoParts();
    var h = parseInt(p.hour, 10), mi = String(p.minute);
    var h12 = h % 12; if (h12 === 0) h12 = 12;
    var c = state.clock;
    c.querySelector('.fa-hm').textContent = String(h12).padStart(2, '0') + ':' + (mi.length < 2 ? '0' + mi : mi);
    c.querySelector('.fa-mer').textContent = state.ar ? (h >= 12 ? 'م' : 'ص') : (h >= 12 ? 'pm' : 'am');
    var y = +p.year, m = +p.month, d = +p.day, cp = coptic(y, m, d);
    c.querySelector('.fa-greg').textContent = state.ar ? d + ' ' + GREG_AR[m - 1] + ' ' + y : d + ' ' + GREG_EN[m - 1] + ' ' + y;
    c.querySelector('.fa-cop').textContent = state.ar ? cp.day + ' ' + MON_AR[cp.mo - 1] + ' ' + cp.year : cp.day + ' ' + MON_EN[cp.mo - 1] + ' ' + cp.year;
    var a = Math.PI - ((h + (+p.minute) / 60) / 24) * Math.PI;
    state.bead.setAttribute('cx', (state.cx + state.R * Math.cos(a)).toFixed(2));
    state.bead.setAttribute('cy', (state.yc - state.R * Math.sin(a)).toFixed(2));
  }

  function start() {
    var foot = document.querySelector('footer');
    if (!foot) return;
    var old = foot.querySelector('.nv-clock');
    if (old) old.remove();
    build();
    if (!state) return;
    var lastW = window.innerWidth;
    window.addEventListener('resize', function () {
      if (Math.abs(window.innerWidth - lastW) < 2) return;
      lastW = window.innerWidth;
      build();
    });
    setInterval(paint, 30000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  window.nvCoptic = coptic;
})();

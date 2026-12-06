/* Nilowave footer clock: Cairo time, the Gregorian date and the Coptic date,
   in a carved cartouche, with a sun that rides an arc by the real hour.
   No storage, no requests, one timer a minute. */
(function () {
  'use strict';
  var COPTIC_EPOCH = 103605; /* RD of 29 August 284, the day 1 Thout 1 began */
  var COPTIC_AR = ['توت','بابة','هاتور','كيهك','طوبة','أمشير','برمهات','برمودة','بشنس','بؤونة','أبيب','مسرى','النسيء'];
  var COPTIC_EN = ['Tout','Baba','Hator','Kiahk','Toba','Amshir','Baramhat','Baramouda','Bashans','Paona','Abib','Mesra','Pi Kogi Nabat'];
  var GREG_AR = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var GREG_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  function rdFromParts(y, m, d) {
    /* RD day number, proleptic Gregorian: 1 = 1 January 1 CE */
    var a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
    var jdn = d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
    return jdn - 1721425; /* JDN 1721426 = RD 1 */
  }
  function copticStart(year) { return COPTIC_EPOCH + 365 * (year - 1) + Math.floor(year / 4); }
  function copticFromGregorian(y, m, d) {
    var date = rdFromParts(y, m, d);
    var year = Math.floor((4 * (date - COPTIC_EPOCH) + 3) / 1461) + 1;
    if (date < copticStart(year)) year -= 1;
    var month = Math.floor((date - copticStart(year)) / 30) + 1;
    if (month > 13) month = 13;
    var day = date - copticStart(year) - 30 * (month - 1) + 1;
    return { day: day, month: month, year: year };
  }

  var cairoParts = (function () {
    try {
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo' }).format(new Date());
      return function (now) {
        var f = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Cairo', year: 'numeric', month: 'numeric', day: 'numeric',
          hour: 'numeric', minute: 'numeric', hour12: false
        });
        var o = {};
        f.formatToParts(now).forEach(function (p) { if (p.type !== 'literal') o[p.type] = parseInt(p.value, 10); });
        if (o.hour === 24) o.hour = 0;
        return o;
      };
    } catch (e) {
      return function (now) {
        return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate(), hour: now.getHours(), minute: now.getMinutes() };
      };
    }
  })();

  var ARC = 'M14 46 A34 34 0 0 1 82 46';

  function build(ar) {
    var wrap = document.createElement('div');
    wrap.className = 'nv-clock';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', ar ? 'توقيت القاهرة والتاريخ القبطي' : 'Cairo time and the Coptic date');
    wrap.innerHTML =
      '<svg class="nvc-frame" viewBox="0 0 96 60" aria-hidden="true" focusable="false">' +
        '<path class="nvc-arc" d="' + ARC + '" fill="none"/>' +
        '<path class="nvc-tick" d="M14 46h68"/>' +
        '<circle class="nvc-sun" cx="48" cy="12" r="4.6"/>' +
      '</svg>' +
      '<p class="nvc-time"><span class="nvc-hm">--:--</span> <span class="nvc-suffix"></span></p>' +
      '<p class="nvc-date"></p>' +
      '<p class="nvc-coptic"></p>';
    return wrap;
  }

  function arNum(s) { return String(s).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }); }

  function paint(wrap, ar) {
    var p = cairoParts(new Date());
    var h12 = p.hour % 12; if (h12 === 0) h12 = 12;
    var hm = h12 + ':' + (p.minute < 10 ? '0' + p.minute : p.minute);
    var suffix = ar ? (p.hour < 12 ? 'ص' : 'م') : (p.hour < 12 ? 'am' : 'pm');
    var cop = copticFromGregorian(p.year, p.month, p.day);
    var months = ar ? COPTIC_AR : COPTIC_EN;
    var gmonths = ar ? GREG_AR : GREG_EN;
    wrap.querySelector('.nvc-hm').textContent = ar ? arNum(hm) : hm;
    wrap.querySelector('.nvc-suffix').textContent = suffix;
    wrap.querySelector('.nvc-date').textContent = (ar ? arNum(p.day) : p.day) + ' ' + gmonths[p.month - 1] + ' ' + (ar ? arNum(p.year) : p.year);
    wrap.querySelector('.nvc-coptic').textContent = (ar ? arNum(cop.day) : cop.day) + ' ' + months[cop.month - 1] + ' ' + (ar ? arNum(cop.year) : cop.year);
    var frac = (p.hour + p.minute / 60) / 24;
    var ang = Math.PI * (1 - frac);
    var cx = 48 + 34 * Math.cos(ang), cy = 46 - 34 * Math.sin(ang);
    var sun = wrap.querySelector('.nvc-sun');
    sun.setAttribute('cx', cx.toFixed(2));
    sun.setAttribute('cy', cy.toFixed(2));
    wrap.setAttribute('data-hour', String(p.hour));
  }

  function start() {
    var foot = document.querySelector('footer');
    if (!foot || foot.querySelector('.nv-clock')) return;
    var ar = (document.documentElement.lang || 'en').indexOf('ar') === 0;
    var wrap = build(ar);
    foot.appendChild(wrap);
    paint(wrap, ar);
    setInterval(function () { paint(wrap, ar); }, 30000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  window.nvCoptic = copticFromGregorian;
})();

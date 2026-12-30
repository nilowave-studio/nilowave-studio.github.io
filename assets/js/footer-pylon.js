/* Nilowave footer pylon: the photograph of the Luxor pylon, with the Cairo
   clock above it and the sun behind the clock.
   The sun never moves horizontally: it is pinned to the door axis. Only its
   height, size and warmth change with the hour. At night it goes out. */
(function () {
  'use strict';
  var COPTIC_EPOCH = 103605; /* RD of 29 August 284, the day 1 Thout 1 began */
  var COPTIC_AR = ['توت','بابة','هاتور','كيهك','طوبة','أمشير','برمهات','برمودة','بشنس','بؤونة','أبيب','مسرى','النسيء'];
  var COPTIC_EN = ['Tout','Baba','Hator','Kiahk','Toba','Amshir','Baramhat','Baramouda','Bashans','Paona','Abib','Mesra','Pi Kogi Nabat'];
  var GREG_AR = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var GREG_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  function rdFromParts(y, m, d) {
    var a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
    var jdn = d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
    return jdn - 1721425;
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

  function cairoParts(now) {
    try {
      var f = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Cairo', year: 'numeric', month: 'numeric', day: 'numeric',
        hour: 'numeric', minute: 'numeric', hour12: false
      });
      var o = {};
      f.formatToParts(now).forEach(function (p) { if (p.type !== 'literal') o[p.type] = parseInt(p.value, 10); });
      if (o.hour === 24) o.hour = 0;
      return o;
    } catch (e) {
      return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate(), hour: now.getHours(), minute: now.getMinutes() };
    }
  }

  /* Arabic pages carry Arabic-Indic digits: ٠١٢٣٤٥٦٧٨٩ */
  function arNum(v) { return String(v).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }); }

  function paint() {
    var band = document.querySelector('.f-pylon, .nf-clock');
    if (!band) return;
    var ar = (document.documentElement.lang || 'en').slice(0, 2) === 'ar';
    var p = cairoParts(new Date());
    var h12 = p.hour % 12; if (h12 === 0) h12 = 12;
    var hm = (h12 < 10 ? '0' + h12 : '' + h12) + ':' + (p.minute < 10 ? '0' + p.minute : p.minute);
    var mer = ar ? (p.hour < 12 ? 'ص' : 'م') : (p.hour < 12 ? 'am' : 'pm');
    var cop = copticFromGregorian(p.year, p.month, p.day);
    var gm = (ar ? GREG_AR : GREG_EN)[p.month - 1];
    var cm = (ar ? COPTIC_AR : COPTIC_EN)[cop.month - 1];

    var e = { hm: band.querySelector('.f-hm'), mer: band.querySelector('.f-mer'),
              dt: band.querySelector('.f-dt'), cop: band.querySelector('.f-cop') };
    if (e.hm) e.hm.textContent = ar ? arNum(hm) : hm;
    if (e.mer) e.mer.textContent = mer;
    if (e.dt) e.dt.textContent = (ar ? arNum(p.day) : p.day) + ' ' + gm + ' ' + (ar ? arNum(p.year) : p.year);
    if (e.cop) e.cop.textContent = (ar ? arNum(cop.day) : cop.day) + ' ' + cm + ' ' + (ar ? arNum(cop.year) : cop.year);

    /* the sun: horizontal position is fixed by CSS at the door axis.
       Only height, size and strength follow the hour. */
    var sun = band.querySelector('.f-sun');
    if (!sun) return;
    var h = p.hour + p.minute / 60;
    var day = h >= 5.5 && h <= 18.5;
    if (!day) { sun.style.opacity = '0'; return; }
    var t = Math.abs(h - 12.5) / 6.5;          /* 0 at noon, 1 at dawn/dusk */
    t = t < 0 ? 0 : (t > 1 ? 1 : t);
    var top = 11 + 20 * t;                      /* high at noon, low at the edges */
    var size = 92 - 26 * t;                     /* widest at noon */
    sun.style.top = top.toFixed(1) + '%';
    sun.style.width = size.toFixed(0) + '%';
    sun.style.height = (size * 0.68).toFixed(0) + '%';
    sun.style.opacity = (0.55 + 0.45 * (1 - t)).toFixed(2);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', paint);
  } else { paint(); }
  setInterval(paint, 20000);
})();

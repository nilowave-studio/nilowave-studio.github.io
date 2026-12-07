/* Nilowave — the flood-season strip: where today sits between 11 Paona
   (the Night of the Drop) and 9 Mesra (Wafaa El-Nil, 15 August).
   Computed from the real Cairo date, never stored, never fetched.
   The Coptic conversion is the same algorithm as the footer clock and gauge. */
(function () {
  'use strict';
  var COPTIC_EPOCH = 103605;
  var COPTIC_AR = ['توت', 'بابة', 'هاتور', 'كيهك', 'طوبة', 'أمشير', 'برمهات', 'برمودة', 'بشنس', 'بؤونة', 'أبيب', 'مسرى', 'النسيء'];
  var COPTIC_EN = ['Tout', 'Baba', 'Hator', 'Kiahk', 'Toba', 'Amshir', 'Baramhat', 'Baramouda', 'Bashans', 'Paona', 'Abib', 'Mesra', 'Pi Kogi Nabat'];
  var START = 30 * 9 + 11;   /* 11 Paona = day 281 */
  var END = 30 * 11 + 9;     /* 9 Mesra  = day 339 */
  var SPAN = END - START + 1;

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
    return { day: day, month: month, year: year, doy: date - copticStart(year) + 1 };
  }
  function cairoToday() {
    try {
      var f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', year: 'numeric', month: 'numeric', day: 'numeric' });
      var o = {};
      f.formatToParts(new Date()).forEach(function (p) { if (p.type !== 'literal') o[p.type] = parseInt(p.value, 10); });
      return o;
    } catch (e) {
      var n = new Date();
      return { year: n.getFullYear(), month: n.getMonth() + 1, day: n.getDate() };
    }
  }
  function arNum(s) { return String(s).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }); }

  var CSS =
    '.nse{--nse-gold:#C9A24B;--nse-line:rgba(201,162,75,.28);margin:2.4rem 0 1rem;color:#f4f1e8;' +
    'font-family:"Noto Sans Arabic",Inter,system-ui,sans-serif}' +
    '.nse-head{display:flex;flex-wrap:wrap;align-items:baseline;gap:.4rem 1rem;margin-bottom:2.3rem}' +
    '.nse-k{font-size:.78rem;letter-spacing:.16em;text-transform:uppercase;color:var(--nse-gold);opacity:.9}' +
    '.nse-d{font-size:.95rem;opacity:.78}' +
    '.nse-bar{position:relative;height:10px;border-radius:99px;background:rgba(255,255,255,.09);' +
    'box-shadow:inset 0 0 0 1px var(--nse-line)}' +
    '.nse-fill{position:absolute;inset-block:0;inset-inline-start:0;border-radius:99px;' +
    'background:linear-gradient(90deg,rgba(63,125,140,.85),var(--nse-gold));opacity:.55}' +
    '[dir=rtl] .nse-fill{background:linear-gradient(270deg,rgba(63,125,140,.85),var(--nse-gold))}' +
    '.nse-today{position:absolute;top:-6px;width:2px;height:22px;background:var(--nse-gold);' +
    'transform:translateX(-1px);border-radius:2px}' +
    '[dir=rtl] .nse-today{transform:translateX(1px)}' +
    '.nse-today b{position:absolute;top:-1.75rem;inset-inline-start:50%;transform:translateX(-50%);' +
    'font-size:.72rem;font-weight:600;letter-spacing:.04em;color:var(--nse-gold);white-space:nowrap;' +
    'background:#0b1220;padding:2px 7px;border-radius:99px;box-shadow:0 0 0 1px var(--nse-line)}' +
    '.nse-today[data-edge="start"] b{inset-inline-start:-2px;transform:none}' +
    '.nse-today[data-edge="end"] b{inset-inline-start:auto;inset-inline-end:-2px;transform:none}' +
    '.nse-ends{display:flex;justify-content:space-between;gap:1rem;margin-top:.55rem;font-size:.76rem;opacity:.62}' +
    '[dir=rtl] .nse-ends{flex-direction:row-reverse}' +
    '.nse-note{margin:.7rem 0 0;font-size:.85rem;opacity:.7}' +
    '@media(max-width:520px){.nse-ends{font-size:.7rem}.nse-d{font-size:.88rem}}';

  function injectCSS() {
    if (document.getElementById('nse-css')) return;
    var s = document.createElement('style');
    s.id = 'nse-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function render(el) {
    var ar = (el.getAttribute('data-lang') || document.documentElement.lang || 'en').indexOf('ar') === 0;
    var t = cairoToday();
    var c = copticFromGregorian(t.year, t.month, t.day);
    var names = ar ? COPTIC_AR : COPTIC_EN;
    var doy = c.doy;
    var pct, state, note, mark;
    if (doy < START) {
      pct = 0; state = 'before';
      note = ar ? ('يبدأ موسم الفيضان بعد ' + arNum(START - doy) + ' يومًا، في ١١ بؤونة.')
                : ('The flood season opens in ' + (START - doy) + ' day' + (START - doy === 1 ? '' : 's') + ', on 11 Paona.');
      mark = ar ? ('النهارده · بعد ' + arNum(START - doy) + ' يومًا') : ('Today · in ' + (START - doy) + ' days');
    } else if (doy > END) {
      pct = 100; state = 'after';
      note = ar ? ('انتهى موسم الفيضان من ' + arNum(doy - END) + ' يومًا، في ٩ مسرى.')
                : ('The flood season closed ' + (doy - END) + ' day' + (doy - END === 1 ? '' : 's') + ' ago, on 9 Mesra.');
      mark = ar ? 'النهارده · انتهى الموسم' : 'Today · season closed';
    } else {
      var n = doy - START + 1;
      pct = ((n - 1) / (SPAN - 1)) * 100;
      state = 'in';
      mark = todayLbl = ar ? 'النهارده' : 'Today';
      note = ar ? ('اليوم ' + arNum(n) + ' من ' + arNum(SPAN) + ' في موسم الفيضان.')
                : ('Day ' + n + ' of ' + SPAN + ' in the flood season.');
    }
    var copticDate = (ar ? arNum(c.day) : c.day) + ' ' + names[c.month - 1];
    var head = ar ? 'موسم الفيضان' : 'The flood season';

    var startLbl = ar ? '١١ بؤونة · ليلة القطر' : '11 Paona · the Night of the Drop';
    var endLbl = ar ? '٩ مسرى · وفاء النيل' : '9 Mesra · Wafaa El-Nil';
    el.innerHTML =
      '<div class="nse" role="img" aria-label="' + (ar ? 'موضع اليوم في موسم الفيضان: ' + copticDate : 'Where today sits in the flood season: ' + copticDate) + '">' +
        '<div class="nse-head"><span class="nse-k">' + head + '</span><span class="nse-d">' + copticDate + ' — ' + note + '</span></div>' +
        '<div class="nse-bar"><span class="nse-fill" style="width:' + pct.toFixed(2) + '%"></span>' +
          '<span class="nse-today" data-edge="' + (pct < 12 ? 'start' : (pct > 88 ? 'end' : 'mid')) + '" style="inset-inline-start:' + pct.toFixed(2) + '%"' + (state === 'in' ? '' : ' data-off="1"') + '><b>' + mark + '</b></span></div>' +
        '<div class="nse-ends"><span>' + startLbl + '</span><span>' + endLbl + '</span></div>' +
      '</div>';
  }

  function boot() {
    var els = document.querySelectorAll('[data-nile-season]');
    if (!els.length) return;
    injectCSS();
    for (var i = 0; i < els.length; i++) render(els[i]);
    /* the marker moves on its own: re-check every 20 minutes, and again when
       the tab comes back after being hidden (so a page left open overnight
       is correct in the morning without a reload). */
    setInterval(function () { for (var j = 0; j < els.length; j++) render(els[j]); }, 20 * 60 * 1000);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) for (var k = 0; k < els.length; k++) render(els[k]);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

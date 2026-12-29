/* Nilowave footer nilometer: where today sits in the Coptic year, and how far
   the flood season is. Computed from the real date, never stored, never fetched.
   The Coptic conversion is the same algorithm as the footer clock. */
(function () {
  'use strict';
  var COPTIC_EPOCH = 103605;
  var COPTIC_AR = ['توت', 'بابة', 'هاتور', 'كيهك', 'طوبة', 'أمشير', 'برمهات', 'برمودة', 'بشنس', 'بؤونة', 'أبيب', 'مسرى', 'النسيء'];
  var COPTIC_EN = ['Tout', 'Baba', 'Hator', 'Kiahk', 'Toba', 'Amshir', 'Baramhat', 'Baramouda', 'Bashans', 'Paona', 'Abib', 'Mesra', 'Pi Kogi Nabat'];
  /* Flood season in the Coptic calendar: 11 Paona (the Night of the Drop) to
     9 Mesra (Wafaa El-Nil, 15 August). Both are fixed Coptic days, so the
     Gregorian dates move with the Coptic leap year by themselves. */
  var START = 30 * 9 + 11;   /* 11 Paona  = day 281 of the Coptic year */
  var END = 30 * 11 + 9;     /* 9 Mesra   = day 339 of the Coptic year */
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
    return { day: day, month: month, year: year };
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
  function arNum(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); });
  }

  var CSS =
    '.nv-nilo{display:block;margin:1.6rem auto .7rem;max-width:22rem;' +
    'color:#C9A24B;font-family:"Noto Sans Arabic","Inter",system-ui,sans-serif;text-align:start}' +
    '.nvn-row{display:flex;align-items:center;gap:.9rem}' +
    '.nv-nilo svg{display:block;width:52px;height:120px;flex:0 0 auto}' +
    '.nvn-shaft{fill:none;stroke:currentColor;stroke-width:1.4;opacity:.85}' +
    '.nvn-tick{stroke:currentColor;stroke-width:1;opacity:.45}' +
    '.nvn-band{fill:currentColor;opacity:.14}' +
    '.nvn-tex{stroke:currentColor;stroke-width:.4;opacity:.07}' +
    '.nvn-water{fill:currentColor;opacity:.8}' +
    '.nvn-refl{opacity:.9}' +
    '.nvn-wave{fill:none;stroke:currentColor;stroke-width:1.7;opacity:1;animation:nvnWave 8s linear infinite}' +
    '@keyframes nvnWave{from{transform:translateX(0)}to{transform:translateX(16px)}}' +
    '@media(prefers-reduced-motion:reduce){.nvn-wave{animation:none}}' +
    '.nvn-mark{stroke:currentColor;stroke-width:1.6;opacity:.9}' +
    '.nvn-k{font-size:12px;letter-spacing:.18em;text-transform:uppercase;opacity:1;color:#C9A24B;margin:0 0 .25rem}' +
    '.nvn-big{font-family:"Noto Sans Arabic","Cormorant Garamond",Georgia,serif;font-size:1.9rem;line-height:1;margin:0;color:#E8C876}' +
    
    '.nvn-sub{font-size:12px;line-height:1.5;margin:.3rem 0 0;opacity:.85}' +
    '.nvn-src{font-size:12px;line-height:1.45;margin:.55rem 0 0;opacity:.66;max-width:19rem}' +
    '.nvn-src a{color:inherit;text-decoration:underline;text-decoration-color:rgba(201,162,75,.45);text-underline-offset:.2em}' +
    '.nvn-src a:hover{opacity:.9}' +
    '.nvn-more{font-size:12px;margin:.35rem 0 0}' +
    '.nvn-more a{color:inherit;text-decoration:underline;text-decoration-color:rgba(201,162,75,.45);text-decoration-thickness:1px;text-underline-offset:.2em;text-decoration-skip-ink:auto}' +
    '.nvn-more a:hover{text-decoration-color:currentColor}' +
    '.nvn-nowrap{white-space:nowrap}' +
    '[data-theme="light"] .nv-nilo{color:#8a6a28}' +
    '[data-theme="light"] .nvn-big{color:#6d5219}' +
    '[data-theme="light"] .nvn-k{color:#5f4410}' +
    '[data-theme="light"] .nvn-sub{opacity:1;color:#755a12}' +
    '@media(max-width:420px){.nv-nilo{max-width:19rem;gap:.7rem}.nv-nilo svg{width:44px;height:102px}}';

  function style() {
    if (document.getElementById('nv-nilo-css')) return;
    var s = document.createElement('style');
    s.id = 'nv-nilo-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function gauge(level, bandTop, bandH) {
    var H = 120, top = 8, bot = H - 8, w = 52;
    var x0 = 18, x1 = 36;
    var wh = (bot - top) * level, wy = bot - wh;
    var out = '<svg viewBox="0 0 ' + w + ' ' + H + '" aria-hidden="true" focusable="false">';
    out += '<defs><clipPath id="nvn-clip"><rect x="' + x0 + '" y="' + wy.toFixed(1) + '" width="' + (x1 - x0) + '" height="' + wh.toFixed(1) + '"/></clipPath>' +
           '<linearGradient id="nvn-refl-g" x1="0" y1="0" x2="0" y2="1">' +
           '<stop offset="0" stop-color="currentColor" stop-opacity=".7"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>';
    out += '<path class="nvn-shaft" d="M' + x0 + ' ' + top + 'h' + (x1 - x0) + 'v' + (bot - top) + 'h-' + (x1 - x0) + 'z"/>';
    var i;
    /* the stone of the shaft: fine horizontal courses, just enough to read as cut masonry */
    var course = 0;
    for (i = 8; i < bot - top; i += 8) {
      course++;
      var jx = (course % 2) ? 2 : 0.8;
      out += '<path class="nvn-tex" d="M' + (x0 + jx).toFixed(1) + ' ' + (top + i).toFixed(1) + 'H' + (x1 - (course % 2 ? 0.8 : 2)).toFixed(1) + '"/>';
    }
    for (i = 1; i < 16; i++) {
      var y = top + (bot - top) * (i / 16);
      var wide = i % 4 === 0;
      out += '<path class="nvn-tick" d="M' + (wide ? 9 : 11.5) + ' ' + y.toFixed(1) + 'H' + x0 + '"/>';
    }
    var bh = (bot - top) * bandH;
    out += '<rect class="nvn-band" x="' + x0 + '" y="' + (bot - (bot - top) * (bandTop + bandH)).toFixed(1) + '" width="' + (x1 - x0) + '" height="' + bh.toFixed(1) + '"/>';
    out += '<path class="nvn-mark" d="M' + (x0 - 4) + ' ' + wy.toFixed(1) + 'h' + (x1 - x0 + 8) + '"/>';
    out += '<g clip-path="url(#nvn-clip)">';
    out += '<rect class="nvn-water" x="' + x0 + '" y="' + wy.toFixed(1) + '" width="' + (x1 - x0) + '" height="' + wh.toFixed(1) + '"/>';
    /* a slow ripple on the surface, and a gold sheen just under it */
    out += '<path class="nvn-wave" d="M' + (x0 - 9) + ' ' + (wy + 0.6).toFixed(1) +
           'q4.5 -1.8 9 0t9 0t9 0t9 0"/>';
    out += '<rect class="nvn-refl" x="' + x0 + '" y="' + wy.toFixed(1) + '" width="' + (x1 - x0) + '" height="7" fill="url(#nvn-refl-g)"/>';
    out += '</g>';
    out += '</svg>';
    return out;
  }

  function level(yearDay) {
    /* Water in the shaft follows the cycle the sources describe, on dates only:
       it rises from 11 Paona to its top at 9 Mesra (Wafaa El-Nil, 15 August),
       drains over the next three months, sits at its lowest through the dry
       months, and starts climbing again in the last month before the Drop.
       No measured flood level is claimed; the shaft only shows the season. */
    var s = ((yearDay - START) + 365) % 365;   /* 0 at 11 Paona, 58 at 9 Mesra */
    var LOW = 0.10, LOWEST = 0.04, FALL = 90, HOLD_END = 336;
    if (s <= SPAN - 1) return LOW + (1 - LOW) * (s / (SPAN - 1));
    if (s <= SPAN - 1 + FALL) {
      var k = (s - (SPAN - 1)) / FALL;
      return 1 - (1 - 0.09) * k;
    }
    if (s <= HOLD_END) return 0.09 - 0.05 * ((s - (SPAN - 1 + FALL)) / (HOLD_END - (SPAN - 1 + FALL)));
    return LOWEST + (LOW - LOWEST) * ((s - HOLD_END) / (365 - HOLD_END));
  }

  function paint(el, ar) {
    var t = cairoToday();
    var cop = copticFromGregorian(t.year, t.month, t.day);
    var months = ar ? COPTIC_AR : COPTIC_EN;
    var yearDay = Math.min(365, 30 * (cop.month - 1) + cop.day);
    var inSeason = yearDay >= START && yearDay <= END;
    var dateStr = ar ? arNum(cop.day) + ' ' + months[cop.month - 1] : cop.day + ' ' + months[cop.month - 1];
    var big, sub;
    if (inSeason) {
      var n = yearDay - START + 1;
      big = ar ? 'يوم ' + arNum(n) + ' من ' + arNum(SPAN) : 'Day ' + n + ' of ' + SPAN;
      sub = dateStr + (ar ? ' · موسم الفيضان' : ' · the flood season');
    } else {
      var toStart = (START - yearDay + 365) % 365;
      big = ar ? 'باقي ' + arNum(toStart) + ' يوم' : 'In ' + toStart + ' days';
      sub = dateStr + (ar ? ' · على موسم الفيضان' : ' · to the flood season');
    }
    var src = ar
      ? 'موسم الفيضان في التقويم القبطي: ١١ بؤونة إلى ٩ مسرى'
      : 'Flood season in the Coptic calendar: 11 Paona to 9 Mesra';
    var srcHref = ar
      ? 'https://ar.wikipedia.org/wiki/%D9%81%D9%8A%D8%B6%D8%A7%D9%86_%D8%A7%D9%84%D9%86%D9%8A%D9%84'
      : 'https://en.wikipedia.org/wiki/Flooding_of_the_Nile';
    el.innerHTML =
      '<div class="nvn-row">' +
        '<div class="nvn-gauge">' + gauge(level(yearDay), (START - 1) / 365, SPAN / 365) + '</div>' +
        '<div class="nvn-txt">' +
          '<p class="nvn-k">' + (ar ? 'مقياس النيل' : 'Nilometer') + '</p>' +
          '<p class="nvn-big">' + big + '</p>' +
          '<p class="nvn-sub">' + sub + '</p>' +
        '</div>' +
      '</div>' +
      '<p class="nvn-src"><a href="' + srcHref + '" target="_blank" rel="noopener">' + src.replace(/: (.+)$/, ': <span class="nvn-nowrap">$1</span>') + '</a></p>' +
      '<p class="nvn-more"><a href="' + (ar ? '/ar/tools/nilometer/' : '/tools/nilometer/') + '">' +
        (ar ? 'السلسلة كاملة: ٦٦٣ سنة على خط واحد' : 'The full series: 663 years on one line') + '</a></p>';
  }

  function start() {
    var foot = document.querySelector('footer');
    if (!foot || foot.querySelector('.nv-nilo')) return;
    var ar = (document.documentElement.lang || 'en').indexOf('ar') === 0;
    style();
    var el = document.createElement('div');
    el.className = 'nv-nilo';
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', ar ? 'مقياس النيل: موضع اليوم في السنة القبطية وموسم الفيضان' : 'Nilometer: where today sits in the Coptic year and the flood season');
    var anchor = foot.querySelector('.f-tag') || foot.querySelector('.f-brand') || foot.querySelector('.nv-clock') || foot.firstElementChild;
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(el, anchor.nextSibling);
    else foot.appendChild(el);
    paint(el, ar);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

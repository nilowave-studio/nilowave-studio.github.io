/* Wasted-time calculator. Pure arithmetic, no storage, no requests. */
(function () {
  /* Arabic-Indic digits everywhere on the Arabic page: ٠١٢٣٤٥٦٧٨٩ */
  function arNum(s) { return String(s).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }); }
  function fmt(n) {
    /* results stay in Latin digits; only labels and counts use Arabic-Indic */
    return Math.round(n).toLocaleString('en-US').replace(/,/g, '٬');
  }
  function num(id) { var e = document.getElementById(id); var v = e ? parseFloat(e.value) : NaN; return isFinite(v) && v >= 0 ? v : 0; }
  window.wtCalc = function () {
    var ar = document.documentElement.lang === 'ar';
    var h = num('wt-hours'), r = num('wt-rate'), w = num('wt-weeks');
    var perYear = h * w, moneyYear = perYear * r, perMonth = moneyYear / 12;
    var out = document.getElementById('wt-out');
    if (!out) return;
    out.innerHTML = '<p class="wt-big">' + fmt(perYear) + ' ساعة في السنة</p>' +
      '<p class="wt-sub">يعني <span class="wt-num">' + fmt(moneyYear) + ' جنيه</span> في السنة، و<span class="wt-num">' + fmt(perMonth) + ' جنيه</span> في الشهر.</p>';
  };

  /* The result is worked out as soon as the page opens, with the numbers
     already in the fields, so nobody lands on a zero. */
  function bootCalc() { if (typeof window.wtCalc === 'function') window.wtCalc(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootCalc);
  else bootCalc();
})();

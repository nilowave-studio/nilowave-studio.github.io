/* Wasted-time calculator. Pure arithmetic, no storage, no requests. */
(function () {
  function money(n, lang) {
    var v = Math.round(n);
    return lang === 'ar' ? v.toLocaleString('ar-EG-u-nu-latn') + ' ج.م' : '$' + v.toLocaleString('en-US');
  }
  function num(id) { var e = document.getElementById(id); var v = e ? parseFloat(e.value) : NaN; return isFinite(v) && v >= 0 ? v : 0; }
  window.wtCalc = function () {
    var ar = document.documentElement.lang === 'ar';
    var h = num('wt-hours'), r = num('wt-rate'), w = num('wt-weeks');
    var perYear = h * w, moneyYear = perYear * r, perMonth = moneyYear / 12;
    var out = document.getElementById('wt-out');
    if (!out) return;
    out.innerHTML = '<p class="wt-big">' + (ar ? perYear.toLocaleString('ar-EG-u-nu-latn') : perYear.toLocaleString('en-US')) + (ar ? ' ساعة في السنة' : ' hours a year') + '</p>' +
      '<p class="wt-sub">' + (ar ? 'أي ما يعادل ' : 'which is ') + money(moneyYear, ar ? 'ar' : 'en') + (ar ? ' في السنة، و' : ' a year, and ') + money(perMonth, ar ? 'ar' : 'en') + (ar ? ' في الشهر.' : ' a month.') + '</p>';
  };

  /* The result is worked out as soon as the page opens, with the numbers
     already in the fields, so nobody lands on a zero. */
  function bootCalc() { if (typeof window.wtCalc === 'function') window.wtCalc(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootCalc);
  else bootCalc();
})();

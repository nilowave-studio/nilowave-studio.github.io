/* Language switch for the nile-mark preview. No animation logic lives here:
   every movement on the page is driven by the visitor's own scroll in CSS. */
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.lang');
  if (!btn) return;
  var KEY = 'nile-mark-lang';
  function apply(lang) {
    var ar = lang !== 'en';
    root.setAttribute('lang', ar ? 'ar' : 'en');
    root.setAttribute('dir', ar ? 'rtl' : 'ltr');
    btn.textContent = ar ? 'EN' : 'ع';
    btn.setAttribute('aria-label', ar ? 'Switch to English' : 'التبديل إلى العربية');
    document.title = ar ? 'العلامة والنيل — معاينة' : 'The mark and the Nile — preview';
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved === 'en' ? 'en' : 'ar');
  btn.addEventListener('click', function () {
    var next = root.getAttribute('lang') === 'ar' ? 'en' : 'ar';
    apply(next);
    try { localStorage.setItem(KEY, next); } catch (e) {}
  });
})();

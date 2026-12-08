/* Temple gate hero: language swap only. Images live in the page's CSS. */
(function () {
  var q = new URLSearchParams(location.search);
  if (q.get('lang') !== 'en') return;
  var d = document.documentElement;
  d.lang = 'en'; d.dir = 'ltr';
  var k = document.querySelector('.cap .k'), s = document.querySelector('.cap .s');
  if (k) k.textContent = 'Egypt starts at this gate';
  if (s) s.textContent = 'Five thousand years on one map';
  document.title = 'Nilowave - Egypt starts at this gate';
})();

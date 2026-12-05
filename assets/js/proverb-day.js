/* Proverb of the day: one of 60, chosen by the Cairo day of the year. No server, no storage. */
(function () {
  var EG = window.NW_EG, P = window.NW_PROVERBS;
  var box = document.getElementById('pv-text');
  if (!EG || !P || !box) return;

  function cairoDate() {
    var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
    var o = {};
    p.forEach(function (x) { o[x.type] = x.value; });
    return new Date(Date.UTC(+o.year, +o.month - 1, +o.day));
  }
  function dayOfYear(d) {
    var start = Date.UTC(d.getUTCFullYear(), 0, 1);
    return Math.floor((d.getTime() - start) / 86400000) + 1;
  }

  function cartouche(word) {
    var glyphs = [], i, ch, k, j;
    for (i = 0; i < word.length; i++) {
      ch = word.charAt(i);
      k = EG.ar[ch];
      if (k && EG.chars[k]) glyphs = glyphs.concat(Array.from(EG.chars[k]));
    }
    if (!glyphs.length) return '';
    glyphs.reverse();               /* first letter goes to the right */
    return glyphs.map(function (g) {
      return '<span class="eg" aria-hidden="true">' + g + '</span>';
    }).join('');
  }

  function toAr(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); });
  }

  var idx = dayOfYear(cairoDate()) % P.length;
  var row = P[idx];
  box.textContent = row[0];
  var lang = (document.documentElement.lang || 'en').slice(0, 2);
  var mean = document.getElementById('pv-mean');
  if (mean) mean.textContent = lang === 'ar' ? row[2] : row[3];
  var cart = document.getElementById('pv-cart');
  if (cart) {
    var inner = cart.querySelector('.pv-cart-in');
    inner.innerHTML = cartouche(row[1]);
    var maxW = Math.min((cart.clientWidth || 320) - 8, window.innerWidth - 32);
    var fs = window.innerWidth <= 600 ? 96 : 112;
    inner.style.fontSize = fs + 'px';
    while (inner.scrollWidth > maxW && fs > 26) { fs -= 2; inner.style.fontSize = fs + 'px'; }
  }
  var num = document.getElementById('pv-num');
  if (num) num.textContent = (lang === 'ar' ? 'مثل رقم ' + toAr(idx + 1) + ' من ' + toAr(60) : 'Proverb ' + (idx + 1) + ' of 60');
  box.setAttribute('data-keyword', row[1]);
})();

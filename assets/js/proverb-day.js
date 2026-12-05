/* Proverb of the day: one of 60, chosen by the Cairo day of the year. No server, no storage. */
(function () {
  var HG = window.NW_HG, P = window.NW_PROVERBS;
  var box = document.getElementById('pv-text');
  if (!HG || !P || !box) return;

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
    var keys = [], i, ch, k;
    for (i = 0; i < word.length; i++) {
      ch = word.charAt(i);
      k = HG.ar[ch];
      if (k && HG.signs[k]) keys.push(HG.signs[k]);
    }
    if (!keys.length) return '';
    var H = 110, MAXW = 115, gap = 18, x = gap * 1.2, parts = [];
    keys.forEach(function (s) {
      var b = s.b, w = b[2], h = b[3];
      var sc = Math.min(H / h, MAXW / w), dy = (H - h * sc) / 2;
      parts.push('<g transform="translate(' + x.toFixed(2) + ',' + dy.toFixed(2) + ') scale(' + sc.toFixed(4) + ') translate(' + (-b[0]).toFixed(2) + ',' + (-b[1]).toFixed(2) + ')"><path d="' + s.line + '"/></g>');
      x += w * sc + gap * 0.55;
    });
    var W = x + gap * 0.9;
    return '<svg viewBox="0 0 ' + W.toFixed(1) + ' ' + (H + 52).toFixed(1) + '" role="img" aria-label="' + word + '">' +
      '<rect x="3" y="3" width="' + (W - 6).toFixed(1) + '" height="' + (H + 46).toFixed(1) + '" rx="' + ((H + 46) / 2).toFixed(1) + '" fill="none" stroke="currentColor" stroke-width="4"/>' +
      '<g transform="translate(0,26)" fill="currentColor">' + parts.join('') + '</g></svg>';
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
  if (cart) cart.innerHTML = cartouche(row[1]);
  var num = document.getElementById('pv-num');
  if (num) num.textContent = (lang === 'ar' ? 'مثل رقم ' + toAr(idx + 1) + ' من ' + toAr(60) : 'Proverb ' + (idx + 1) + ' of 60');
  box.setAttribute('data-keyword', row[1]);
})();

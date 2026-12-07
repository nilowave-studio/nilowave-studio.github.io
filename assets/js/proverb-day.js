/* Proverb of the day: one of 60, chosen by the Cairo day of the year.
   No server, no storage, one timer that re-checks the Cairo date so the
   proverb turns over at midnight even if the tab stays open.
   The data (NW_PROVERBS, NW_EG) may load after this file, so it waits for it
   instead of silently giving up. */
(function () {
  'use strict';
  var box = document.getElementById('pv-text');
  if (!box) return;

  var shownDay = null;

  function cairoDate() {
    try {
      var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
      var o = {};
      p.forEach(function (x) { o[x.type] = x.value; });
      return new Date(Date.UTC(+o.year, +o.month - 1, +o.day));
    } catch (e) {
      var n = new Date();
      return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
    }
  }
  function dayOfYear(d) {
    var start = Date.UTC(d.getUTCFullYear(), 0, 1);
    return Math.floor((d.getTime() - start) / 86400000) + 1;
  }

  function cartouche(word) {
    var EG = window.NW_EG;
    if (!EG || !word) return '';
    var glyphs = [], i, ch, k;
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

  function fitCartouche(cart, inner) {
    if (!inner) return;
    var maxW = Math.min((cart.clientWidth || 320) - 8, window.innerWidth - 48);
    var fs = window.innerWidth <= 600 ? 44 : 58;
    inner.style.fontSize = fs + 'px';
    var guard = 0;
    while (inner.scrollWidth > maxW && fs > 22 && guard < 40) { fs -= 2; inner.style.fontSize = fs + 'px'; guard++; }
  }

  function render() {
    var P = window.NW_PROVERBS;
    if (!P || !P.length) return false;
    var d = cairoDate();
    var doy = dayOfYear(d);
    var idx = doy % P.length;
    var row = P[idx];
    if (!row) return false;

    var lang = (document.documentElement.lang || 'en').slice(0, 2);
    box.textContent = row[0];
    box.setAttribute('data-keyword', row[1] || '');

    var en = document.getElementById('pv-en');
    if (en) en.textContent = row[3] || '';

    var mean = document.getElementById('pv-mean');
    if (mean) mean.textContent = lang === 'ar' ? (row[2] || '') : '';

    var cart = document.getElementById('pv-cart');
    if (cart) {
      var inner = cart.querySelector('.pv-cart-in');
      if (inner) {
        inner.innerHTML = cartouche(row[1]);
        fitCartouche(cart, inner);
      }
    }

    var num = document.getElementById('pv-num');
    if (num) {
      num.textContent = lang === 'ar'
        ? 'مثل رقم ' + toAr(idx + 1) + ' من ' + toAr(P.length)
        : 'Proverb ' + (idx + 1) + ' of ' + P.length;
    }

    shownDay = d.getUTCFullYear() * 1000 + doy;
    return true;
  }

  /* the plate fades up once, quietly, and is visible from the start if the
     observer is missing or motion is reduced */
  function reveal() {
    var plate = document.getElementById('pv-plate');
    if (!plate) return;
    var reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches; } catch (e) {}
    if (reduce || !('IntersectionObserver' in window)) return;
    plate.classList.add('pv-pre');
    try {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { plate.classList.remove('pv-pre'); plate.classList.add('pv-in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.16 });
      io.observe(plate);
    } catch (e) {
      plate.classList.remove('pv-pre');
    }
  }

  function watch() {
    setInterval(function () {
      var d = cairoDate();
      var key = d.getUTCFullYear() * 1000 + dayOfYear(d);
      if (key !== shownDay) render();
    }, 60000);
    window.addEventListener('pageshow', function (e) { if (e.persisted) render(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) render(); });
    window.addEventListener('resize', function () {
      var cart = document.getElementById('pv-cart');
      if (cart) fitCartouche(cart, cart.querySelector('.pv-cart-in'));
    });
  }

  function boot() {
    if (render()) { reveal(); watch(); return; }
    /* the data scripts are deferred too and may run after this one */
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (render()) { clearInterval(iv); reveal(); watch(); }
      else if (tries > 40) { clearInterval(iv); }
    }, 100);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

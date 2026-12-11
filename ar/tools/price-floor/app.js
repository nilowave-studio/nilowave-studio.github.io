'use strict';
/* Price Floor — language-neutral: every word it prints comes from the page. */
(function () {
  var el = function (id) { return document.getElementById(id); };
  var keys = ['planned', 'direct', 'overhead', 'rate', 'fixed', 'target'];
  var defaults = { planned: '650', direct: '400', overhead: '40', rate: '3', fixed: '0.30', target: '25' };
  var msg = el('pf-msgs').dataset;

  /* Arabic-Indic (U+0660-0669) and Persian (U+06F0-06F9) digits are what an
     Arabic keyboard types. Normalise them to ASCII before the parser sees them,
     along with the Arabic decimal separator U+066B and the thousands separator
     U+066C. Anything else still fails the check below. */
  function normalise(s) {
    return String(s == null ? '' : s)
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); })
      .replace(/\u066B/g, '.')
      .replace(/\u066C/g, '')
      .replace(/\u200F|\u200E/g, '');
  }

  function parse(s) {
    s = normalise(s).trim();
    if (!/^(?:\d{1,7}(?:[.,]\d{0,2})?|[.,]\d{1,2})$/.test(s)) return null;
    var p = s.replace(',', '.').split('.');
    var whole = p[0] || '0';
    var frac = (p[1] || '').padEnd(2, '0');
    return BigInt(whole) * 100n + BigInt(frac);
  }
  var ceil = function (a, b) { return (a + b - 1n) / b; };

  function calc(v) {
    var cost = v.direct + v.overhead + v.fixed;
    var remaining = 10000n - v.rate;
    if (remaining <= v.target) throw new Error(msg.combined);
    return {
      required: ceil(cost * 10000n, remaining - v.target),
      be: ceil(cost * 10000n, remaining),
      profitScaled: v.planned * remaining - cost * 10000n,
      gap: null, planned: v.planned
    };
  }

  function label(k) {
    var input = el(k);
    var lab = input.closest('label');
    var span = lab && lab.querySelector('.pf-lbl');
    return span ? span.textContent.trim() : k;
  }

  function display() {
    var v = {}, bad = [], i, k;
    for (i = 0; i < keys.length; i++) {
      k = keys[i];
      v[k] = parse(el(k).value);
      el(k).setAttribute('aria-invalid', String(v[k] === null));
      if (v[k] === null) bad.push(label(k));
    }
    var a = null, error = '';
    if (bad.length) error = msg.invalid + ' ' + bad.join('، ');
    else { try { a = calc(v); } catch (e) { error = e.message; } }

    el('pf-error').hidden = !error;
    el('pf-error').textContent = error;
    if (error) {
      ['quote', 'breakeven', 'profit', 'margin', 'gap'].forEach(function (id) { el(id).textContent = '…'; });
      el('verdict').textContent = '';
      return;
    }
    a.gap = a.required > a.planned ? a.required - a.planned : 0n;
    var cur = el('currency').value;
    var money = new Intl.NumberFormat('en', { style: 'currency', currency: cur, currencyDisplay: 'code' });
    var fmt = function (c) { return money.format(Number(c) / 100); };
    el('quote').textContent = fmt(a.required);
    el('breakeven').textContent = fmt(a.be);
    el('profit').textContent = money.format(Number(a.profitScaled) / 1000000);
    el('margin').textContent = a.planned
      ? new Intl.NumberFormat('en', { style: 'percent', maximumFractionDigits: 2 }).format(Number(a.profitScaled) / Number(a.planned) / 10000)
      : msg.nomargin;
    el('gap').textContent = fmt(a.gap);
    el('verdict').textContent = a.gap ? msg.below : (a.planned ? msg.meets : msg.zero);
  }

  el('pf-form').addEventListener('input', display);
  el('pf-form').addEventListener('change', display);
  el('pf-form').addEventListener('submit', function (e) { e.preventDefault(); });
  el('pf-reset').addEventListener('click', function () {
    keys.forEach(function (k) { el(k).value = defaults[k]; });
    el('currency').value = 'USD';
    display();
  });
  display();
})();

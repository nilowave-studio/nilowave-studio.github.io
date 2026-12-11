'use strict';
/* Rent Floor — language-neutral: every word it prints comes from the page. */
(function () {
  var el = function (id) { return document.getElementById(id); };
  var money = ['price', 'rent', 'ins', 'other'];
  var percent = ['down', 'closing', 'rate', 'term', 'vacancy', 'tax', 'maint', 'mgmt'];
  var keys = money.concat(percent);
  var defaults = { price: '250000', down: '20', closing: '3', rate: '6.5', term: '30', rent: '1800',
                   vacancy: '8', tax: '1', ins: '900', maint: '1', mgmt: '8', other: '0' };
  var msg = el('rf-msgs').dataset;

  function parse(s) {
    s = (s || '').trim();
    if (!/^(?:\d{1,9}(?:[.,]\d{0,2})?|[.,]\d{1,2})$/.test(s)) return null;
    var p = s.replace(',', '.').split('.');
    return BigInt(p[0] || '0') * 100n + BigInt((p[1] || '').padEnd(2, '0'));
  }
  var d = function (c) { return Number(c) / 100; };
  var pct = function (c) { return Number(c) / 100; };
  var ceil = function (a, b) { return (a + b - 1n) / b; };

  function calc(v) {
    if (v.price <= 0n) throw new Error(msg.noprice);
    if (pct(v.down) > 100) throw new Error(msg.bigdown);
    if (pct(v.vacancy) >= 100) throw new Error(msg.bigvac);
    if (pct(v.mgmt) >= 100) throw new Error(msg.bigmgmt);
    if (pct(v.tax) + pct(v.maint) > 100) throw new Error(msg.bigcost);
    var termYears = pct(v.term);
    if (termYears * 12 < 1) throw new Error(msg.bigterm);

    var loan = v.price * (10000n - v.down) / 10000n;
    var P = d(loan), n = Math.round(termYears * 12), i = pct(v.rate) / 1200;
    var pay = P <= 0 ? 0 : (i === 0 ? P / n : P * i / (1 - Math.pow(1 + i, -n)));
    var M = BigInt(Math.round(pay * 100));

    var fixed = d(v.price) * pct(v.tax) / 100 / 12 + d(v.ins) / 12 + d(v.price) * pct(v.maint) / 100 / 12 + d(v.other);
    var fixedCents = BigInt(Math.round(fixed * 100));
    var kept = (1 - pct(v.vacancy) / 100) * (1 - pct(v.mgmt) / 100);
    var keptInt = BigInt(Math.round(kept * 1e6));

    var floor = keptInt <= 0n ? null : ceil((M + fixedCents) * 1000000n, keptInt);
    var noi = BigInt(Math.round((d(v.rent) * kept - fixed) * 100));
    var cash = noi - M;
    var invested = v.price * v.down / 10000n + v.price * v.closing / 10000n;
    return {
      floor: floor, M: M, noi: noi, cash: cash, invested: invested,
      cap: Number(noi) * 12 / Number(v.price),
      coc: invested > 0n ? Number(cash) * 12 / Number(invested) : null,
      dscr: M > 0n ? Number(noi) / Number(M) : null,
      occ: kept <= 0 || d(v.rent) <= 0 ? null : (d(M + fixedCents) / d(v.rent)) / (1 - pct(v.mgmt) / 100)
    };
  }

  function label(k) {
    var lab = el(k).closest('label');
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

    el('rf-error').hidden = !error;
    el('rf-error').textContent = error;
    if (error) {
      ['floor', 'cash', 'occ', 'cap', 'coc', 'dscr', 'invested'].forEach(function (id) { el(id).textContent = '…'; });
      el('verdict').textContent = '';
      return;
    }
    var cur = el('currency').value;
    var m = new Intl.NumberFormat('en', { style: 'currency', currency: cur, currencyDisplay: 'code', currencySign: 'accounting' });
    var p2 = new Intl.NumberFormat('en', { style: 'percent', maximumFractionDigits: 2, currencySign: 'accounting' });
    var num = new Intl.NumberFormat('en', { maximumFractionDigits: 2 });
    var sign = function (t) { return t.charAt(0) === '-' ? '\u2212' + t.slice(1) : t; };
    var pctFmt = function (x) { return sign(p2.format(x)); };
    var fmt = function (c) { return m.format(Number(c) / 100); };
    el('floor').textContent = fmt(a.floor);
    el('cash').textContent = fmt(a.cash);
    el('occ').textContent = a.occ === null ? msg.none : pctFmt(a.occ);
    el('cap').textContent = pctFmt(a.cap);
    el('coc').textContent = a.coc === null ? msg.none : pctFmt(a.coc);
    el('dscr').textContent = a.dscr === null ? msg.none : num.format(a.dscr);
    el('invested').textContent = fmt(a.invested);

    var diff = a.floor === null ? 0n : (v.rent > a.floor ? v.rent - a.floor : a.floor - v.rent);
    var iso = function (t) { return '\u2066' + t + '\u2069'; };
    el('verdict').textContent = a.floor === null ? '' :
      (v.rent >= a.floor ? msg.above.replace('{x}', iso(fmt(diff))) : msg.below.replace('{x}', iso(fmt(diff))));
  }

  el('rf-form').addEventListener('input', display);
  el('rf-form').addEventListener('change', display);
  el('rf-form').addEventListener('submit', function (e) { e.preventDefault(); });
  el('rf-reset').addEventListener('click', function () {
    keys.forEach(function (k) { el(k).value = defaults[k]; });
    el('currency').value = 'USD';
    display();
  });
  display();
})();

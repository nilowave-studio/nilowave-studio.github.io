'use strict';
/* Deal Analyzer — two decision tools in one page: price floor (a sale or
   project) and rent floor (a property). Every word it prints comes from the
   page; every amount is worked in whole cents with BigInt. */
(function () {
  var el = function (id) { return document.getElementById(id); };
  var msg = el('da-msgs').dataset;
  var hasRent = !!el('panel-rent');

  /* ---------- shared parsing ---------- */
  function parse(s) {
    s = (s || '').trim();
    if (!/^(?:\d{1,9}(?:[.,]\d{0,2})?|[.,]\d{1,2})$/.test(s)) return null;
    var p = s.replace(',', '.').split('.');
    return BigInt(p[0] || '0') * 100n + BigInt((p[1] || '').padEnd(2, '0'));
  }
  var d = function (c) { return Number(c) / 100; };
  var pct = function (c) { return Number(c) / 100; };
  var ceil = function (a, b) { return (a + b - 1n) / b; };
  var label = function (k) {
    var input = el(k);
    var lab = input && input.closest('label');
    var span = lab && lab.querySelector('.pf-lbl');
    return span ? span.textContent.trim() : k;
  };

  /* ---------- tab 1: price floor ---------- */
  var pKeys = ['planned', 'direct', 'overhead', 'rate', 'fixed', 'target'];
  var pDefaults = { planned: '650', direct: '400', overhead: '40', rate: '3', fixed: '0.30', target: '25' };

  function priceCalc(v) {
    var cost = v.direct + v.overhead + v.fixed;
    var remaining = 10000n - v.rate;
    if (remaining <= v.target) throw new Error(msg.combined);
    return {
      required: ceil(cost * 10000n, remaining - v.target),
      be: ceil(cost * 10000n, remaining),
      profitScaled: v.planned * remaining - cost * 10000n,
      planned: v.planned
    };
  }

  function priceRender() {
    var v = {}, bad = [], i, k;
    for (i = 0; i < pKeys.length; i++) {
      k = pKeys[i];
      v[k] = parse(el(k).value);
      el(k).setAttribute('aria-invalid', String(v[k] === null));
      if (v[k] === null) bad.push(label(k));
    }
    var a = null, error = '';
    if (bad.length) error = msg.invalid + ' ' + bad.join(', ');
    else { try { a = priceCalc(v); } catch (e) { error = e.message; } }

    el('pf-error').hidden = !error;
    el('pf-error').textContent = error;
    if (error) {
      ['quote', 'breakeven', 'profit', 'margin', 'gap'].forEach(function (id) { el(id).textContent = '\u2026'; });
      el('verdict-price').textContent = '';
      return;
    }
    var cur = el('currency').value;
    var money = new Intl.NumberFormat('en', { style: 'currency', currency: cur, currencyDisplay: 'code' });
    var fmt = function (c) { return money.format(Number(c) / 100); };
    var gap = a.required > a.planned ? a.required - a.planned : 0n;
    el('quote').textContent = fmt(a.required);
    el('breakeven').textContent = fmt(a.be);
    el('profit').textContent = money.format(Number(a.profitScaled) / 1000000);
    el('margin').textContent = a.planned
      ? new Intl.NumberFormat('en', { style: 'percent', maximumFractionDigits: 2 }).format(Number(a.profitScaled) / Number(a.planned) / 10000)
      : msg.nomargin;
    el('gap').textContent = fmt(gap);
    el('verdict-price').textContent = gap ? msg.below : (a.planned ? msg.meets : msg.zero);
  }

  /* ---------- tab 2: rent floor ---------- */
  var rKeys = ['price', 'down', 'closing', 'irate', 'term', 'rent', 'vacancy', 'tax', 'ins', 'maint', 'mgmt', 'other'];
  var rDefaults = { price: '250000', down: '20', closing: '3', rate: '6.5', term: '30', rent: '1800',
                    vacancy: '8', tax: '1', ins: '900', maint: '1', mgmt: '8', other: '0' };

  function rentCalc(v) {
    if (v.price <= 0n) throw new Error(msg.noprice);
    if (pct(v.down) > 100) throw new Error(msg.bigdown);
    if (pct(v.vacancy) >= 100) throw new Error(msg.bigvac);
    if (pct(v.mgmt) >= 100) throw new Error(msg.bigmgmt);
    if (pct(v.tax) + pct(v.maint) > 100) throw new Error(msg.bigcost);
    var termYears = pct(v.term);
    if (termYears * 12 < 1) throw new Error(msg.bigterm);

    var loan = v.price * (10000n - v.down) / 10000n;
    var P = d(loan), n = Math.round(termYears * 12), i = pct(v.irate) / 1200;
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

  function rentRender() {
    if (!hasRent) return;
    var v = {}, bad = [], i, k;
    for (i = 0; i < rKeys.length; i++) {
      k = rKeys[i];
      v[k] = parse(el(k).value);
      el(k).setAttribute('aria-invalid', String(v[k] === null));
      if (v[k] === null) bad.push(label(k));
    }
    var a = null, error = '';
    if (bad.length) error = msg.invalid + ' ' + bad.join(', ');
    else { try { a = rentCalc(v); } catch (e) { error = e.message; } }

    el('rf-error').hidden = !error;
    el('rf-error').textContent = error;
    if (error) {
      ['floor', 'cash', 'occ', 'cap', 'coc', 'dscr', 'invested'].forEach(function (id) { el(id).textContent = '\u2026'; });
      el('verdict-rent').textContent = '';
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
    el('verdict-rent').textContent = a.floor === null ? '' :
      (v.rent >= a.floor ? msg.rabove.replace('{x}', fmt(diff)) : msg.rbelow.replace('{x}', fmt(diff)));
  }

  /* ---------- tabs ---------- */
  function show(which) {
    var price = which === 'price' || !hasRent;
    el('tab-price').classList.toggle('is-on', price);
    el('tab-rent').classList.toggle('is-on', !price);
    el('tab-price').setAttribute('aria-selected', String(price));
    el('tab-rent').setAttribute('aria-selected', String(!price));
    el('panel-price').hidden = !price;
    el('panel-rent').hidden = price;
    el('metrics-price').hidden = !price;
    el('metrics-rent').hidden = price;
    el('res-h').textContent = el(price ? 'res-h-price' : 'res-h-rent').textContent;
    el('res-big').textContent = el(price ? 'quote' : 'floor').textContent;
    el('res-hint').textContent = el(price ? 'res-hint-price' : 'res-hint-rent').textContent;
    el('verdict').textContent = el(price ? 'verdict-price' : 'verdict-rent').textContent;
    document.body.setAttribute('data-da-tab', which);
    if (history.replaceState) history.replaceState(null, '', '#' + which);
  }

  el('tab-price').addEventListener('click', function () { show('price'); });
  if (hasRent) el('tab-rent').addEventListener('click', function () { show('rent'); });
  if (hasRent) ['tab-price', 'tab-rent'].forEach(function (id) {
    el(id).addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var next = document.body.getAttribute('data-da-tab') === 'price' ? 'rent' : 'price';
        show(next);
        el(next === 'price' ? 'tab-price' : 'tab-rent').focus();
      }
    });
  });

  ['panel-price', 'panel-rent'].filter(el).forEach(function (id) {
    el(id).addEventListener('input', function () { run(); });
    el(id).addEventListener('change', function () { run(); });
    el(id).addEventListener('submit', function (e) { e.preventDefault(); });
  });

  el('pf-reset').addEventListener('click', function () {
    pKeys.forEach(function (k) { el(k).value = pDefaults[k]; });
    el('currency').value = 'USD';
    run();
  });
  if (hasRent) el('rf-reset').addEventListener('click', function () {
    rKeys.forEach(function (k) { el(k).value = rDefaults[k]; });
    el('currency').value = 'USD';
    run();
  });
  el('da-print').addEventListener('click', function () { window.print(); });

  function run() {
    priceRender();
    if (hasRent) rentRender();
    show(document.body.getAttribute('data-da-tab') === 'rent' ? 'rent' : 'price');
  }

  var first = location.hash === '#rent' && hasRent ? 'rent' : 'price';
  document.body.setAttribute('data-da-tab', first);
  run();
  show(first);
  /* nothing in this page should grab focus on load: a focused field pops the
     keyboard on a phone and paints a gold ring in a screenshot. */
  var touched = false;
  ['pointerdown', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, function () { touched = true; }, { once: true, passive: true });
  });
  [0, 150, 450].forEach(function (ms) {
    setTimeout(function () {
      var ae = document.activeElement;
      if (!touched && ae && ae.closest && ae.closest('.da')) ae.blur();
    }, ms);
  });
})();

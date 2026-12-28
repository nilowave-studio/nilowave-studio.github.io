/* Quote and invoice checker. Everything runs on what is pasted into the page:
   no network calls, no storage, nothing sent anywhere. */
(function () {
  'use strict';

  var MONEY = /(?:\d[\d.,]*\s*(?:egp|usd|eur|gbp|sar|aed|kwd|qar|jod|mad|try|inr|pkr)\b)|(?:[$€£¥]\s?\d)|(?:\d[\d.,]*\s?(?:جنيه|ج\.م|ريال|درهم|دينار))/i;
  var DATE = /\b(?:\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{2,4}|20\d\d-\d\d-\d\d|\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{2,4}|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{1,2},?\s+\d{2,4}|\d{1,2}\s+(?:يناير|فبراير|مارس|أبريل|ابريل|مايو|يونيو|يوليو|أغسطس|اغسطس|سبتمبر|أكتوبر|اكتوبر|نوفمبر|ديسمبر)\s+\d{2,4})\b/i;

  /* Twelve rules. Each one is a question a client asks, not a style preference.
     kind 'missing' = something the document does not say; kind 'line' = wording inside it. */
  var RULES = [
    { id: 'ref', label: 'A reference number', kind: 'missing',
      ask: 'Which document is this? Put a number on it, or two versions of the same quote look the same in an inbox.',
      test: function (t) { return /\b(?:quo|q|inv|invoice|quote)[- ]?\d{1,6}\b/i.test(t) || /#\s*\w{2,}/.test(t) || /\bno\.?\s*\d{1,6}/i.test(t); },
      fix: { label: 'Make a numbered quote', href: '/quote/' } },

    { id: 'date', label: 'A date on the document', kind: 'missing',
      ask: 'When was this written? An undated price is a price from an unknown day.',
      test: function (t) { return DATE.test(t); },
      fix: { label: 'Add the date in the quote builder', href: '/quote/' } },

    { id: 'validity', label: 'How long the price holds', kind: 'missing', only: 'quote',
      ask: 'Is this still the price next month? Say it, or the client will assume it never changes.',
      test: function (t) { return /valid (?:until|for|till|through)|expires?|expiry|good for \d+|صلاحية|ساري|صالح حتى/i.test(t); },
      fix: { label: 'Set a validity date', href: '/quote/' } },

    { id: 'duedate', label: 'When the money is due', kind: 'missing', only: 'invoice',
      ask: 'On an invoice, "due on receipt" counts as a date. Leaving the line empty is an argument six weeks later.',
      test: function (t) { return /due (?:date|on|by|within)|payment due|payable (?:by|within|on)|يستحق|تاريخ الاستحقاق|الدفع خلال/i.test(t); },
      fix: { label: 'Add a due date', href: '/invoice/' } },

    { id: 'client', label: 'Who it is for', kind: 'missing',
      ask: 'A quote with no client name is a quote anyone can forward and nobody owns.',
      test: function (t) { return /(?:^|\n)\s*(?:client|customer|for|to|bill(?:ed)? to|attention)\s*[:\-]/i.test(t) || /العميل|السيد|السادة|إلى\s*[:\-]/i.test(t); },
      fix: { label: 'Fill in the client', href: '/quote/' } },

    { id: 'contact', label: 'How to reach you', kind: 'missing',
      ask: 'They agreed to the work. Now they need to find you without searching.',
      test: function (t) { return /[\w.+-]+@[\w-]+\.[a-z]{2,}/i.test(t) || /(?:\+?\d[\d\s().-]{7,})/.test(t) || /whatsapp|هاتف|موبايل|تليفون/i.test(t); },
      fix: { label: 'Add your details', href: '/quote/' } },

    { id: 'scope', label: 'What the work covers', kind: 'missing',
      ask: 'What exactly are they paying for? One sentence of scope prevents the first disagreement.',
      test: function (t) { return /scope|includes?|including|covering|covers|deliverables?|يشمل|نطاق العمل|تشمل/i.test(t); },
      fix: { label: 'Write the scope into the quote', href: '/quote/' } },

    { id: 'exclusions', label: 'What it does not cover', kind: 'missing',
      ask: 'The work everyone forgets to name is the work nobody wants to pay for twice.',
      test: function (t) { return /excludes?|excluding|not included|does not include|outside the scope|لا يشمل|غير مشمول|خارج النطاق/i.test(t); },
      fix: { label: 'Put the limits in writing', href: '/tools/contract-generator/' } },

    { id: 'items', label: 'A price with its lines', kind: 'missing',
      ask: 'A single total invites the question "why this number?". Two lines answer it before it is asked.',
      test: function (t, lines) { return lines.filter(function (l) { return MONEY.test(l); }).length >= 2; },
      fix: { label: 'Itemise the quote', href: '/quote/' } },

    { id: 'payment', label: 'How the payment is split', kind: 'missing',
      ask: 'All at the end, half up front, on delivery? Leave it blank and the project runs on your money instead of theirs.',
      test: function (t) { return /\b\d{1,3}\s?%|deposit|advance|up ?front|on delivery|on completion|bank transfer|instapay|vodafone cash|عربون|مقدم|دفعة مقدمة|تحويل|عند التسليم/i.test(t); },
      fix: { label: 'Write the payment terms', href: '/invoice/' } },

    { id: 'tax', label: 'Whether tax is included', kind: 'missing',
      ask: 'Is that number before or after tax? The answer changes the amount that arrives.',
      test: function (t) { return /\bvat\b|\btax\b|withholding|ضريبة|قيمة مضافة|ض\.ق\.م/i.test(t); },
      fix: { label: 'Show tax on the invoice', href: '/invoice/' } },

    { id: 'vague', label: 'Vague wording', kind: 'line',
      ask: 'Words like "as discussed" and "misc" are where the argument starts, because neither side can point at them.',
      pattern: /\bas discussed\b|\bas agreed\b|\btbd\b|\bvarious\b|\bmisc\.?\b|\betc\.?\b|\bapproximately\b|\bapprox\.?\b|\bsomething like\b|\baround \d|\bحسب الاتفاق\b|\bحوالى\b|\bتقريبا\b|\bإلى آخره\b|\bمتفرقات\b/i,
      fix: { label: 'Say the number or drop the line', href: '/quote/' } }
  ];

  var EXAMPLE = [
    'Quote QUO-014',
    'Client: Nour Interiors',
    'Kitchen finishing and painting, as discussed',
    'Misc materials',
    'Total: 18,000 EGP'
  ].join('\n');

  var $ = function (id) { return document.getElementById(id); };

  /* Arabic-Indic digits are what an Arabic keyboard produces; the patterns below
     are written in ASCII, so convert first. */
  function asciiDigits(s) {
    return s.replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
            .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
  }

  function lines(text) {
    return text.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
  }

  /* A checker that fires twelve findings at an ordinary email has taught the reader
     nothing. Decide first whether this is a quote or an invoice at all. */
  function looksLikeDocument(text) {
    var t = text.toLowerCase();
    if (/\bquote\b|\bquotation\b|\binvoice\b|\bproposal\b|عرض سعر|فاتورة|عرض\s*سعر/.test(t)) return true;
    var money = MONEY.test(text);
    var total = /\btotal\b|\bsubtotal\b|\bamount\b|الإجمالي|المجموع/.test(t);
    return money && (total || DATE.test(text));
  }

  function run(text) {
    text = asciiDigits(text);
    var t = text.toLowerCase(), ls = lines(text), missing = [], passed = [];

    var isInvoice = /invoice|فاتورة/i.test(t);

    RULES.forEach(function (rule) {
      // A due date belongs on an invoice, a validity date on a quote. Neither is missing
      // from the other kind of document, so neither is reported there.
      if (rule.only === 'invoice' && !isInvoice) return;
      if (rule.only === 'quote' && isInvoice) return;
      if (rule.kind === 'line') {
        var hits = ls.filter(function (l) { return rule.pattern.test(l); });
        if (hits.length) missing.push({ rule: rule, lines: hits });
        else passed.push(rule);
        return;
      }
      var ok = false;
      try { ok = !!rule.test(t, ls); } catch (e) { ok = false; }
      if (ok) passed.push(rule); else missing.push({ rule: rule });
    });
    return { missing: missing, passed: passed };
  }

  var isInvoiceDoc = false;

  function render(result) {
    var miss = $('qc-miss'), pass = $('qc-pass');
    miss.innerHTML = ''; pass.innerHTML = '';

    result.missing.forEach(function (item) {
      var li = document.createElement('li');
      var h = document.createElement('p'); h.className = 't'; h.textContent = item.rule.label;
      var q = document.createElement('p'); q.className = 'q'; q.textContent = item.rule.ask;
      li.appendChild(h); li.appendChild(q);
      if (item.lines) {
        item.lines.forEach(function (l) {
          var c = document.createElement('code'); c.textContent = l; li.appendChild(c);
        });
      }
      var f = document.createElement('p'); f.className = 'fix';
      var a = document.createElement('a'); a.href = item.rule.fix.href; a.textContent = item.rule.fix.label + ' →';
      f.appendChild(a); li.appendChild(f);
      miss.appendChild(li);
    });

    if (!result.missing.length) {
      var li = document.createElement('li');
      li.className = 'pass';
      var p = document.createElement('p'); p.className = 't';
      p.textContent = 'Nothing obvious missing.';
      var q = document.createElement('p'); q.className = 'q';
      q.textContent = 'Every one of the twelve checks found what it was looking for. Read it once more before you send it.';
      li.appendChild(p); li.appendChild(q);
      miss.appendChild(li);
    }

    result.passed.forEach(function (rule) {
      var li = document.createElement('li'); li.className = 'pass';
      var p = document.createElement('p'); p.className = 't'; p.textContent = rule.label;
      li.appendChild(p);
      pass.appendChild(li);
    });

    $('qc-count').textContent = String(result.missing.length);
    var total = RULES.filter(function (r) { return !(r.only === 'invoice' && !isInvoiceDoc) && !(r.only === 'quote' && isInvoiceDoc); }).length;
    $('qc-count-l').textContent = (result.missing.length === 1 ? 'check to look at' : 'checks to look at') + ' of ' + total;
    $('qc-h-miss').textContent = result.missing.length ? 'What a client will ask about' : 'Result';
    $('qc-h-pass').style.display = result.passed.length ? '' : 'none';
    pass.style.display = result.passed.length ? '' : 'none';
    $('qc-out').classList.remove('hid');
  }

  function check() {
    var text = $('qc-in').value;
    var msg = $('qc-msg');
    if (!text.trim()) {
      msg.textContent = 'Paste the text of a quote or an invoice first.';
      $('qc-out').classList.add('hid');
      return;
    }
    isInvoiceDoc = /invoice|فاتورة/i.test(text);
    if (!looksLikeDocument(text)) {
      msg.textContent = 'That does not look like a quote or an invoice. Paste the text of one and try again.';
      $('qc-out').classList.add('hid');
      return;
    }
    msg.textContent = 'Checked in this tab. Nothing was uploaded.';
    render(run(text));
  }

  document.addEventListener('DOMContentLoaded', function () {
    $('qc-run').addEventListener('click', check);
    $('qc-example').addEventListener('click', function () {
      $('qc-in').value = EXAMPLE; check();
    });
    $('qc-clear').addEventListener('click', function () {
      $('qc-in').value = ''; $('qc-msg').textContent = ''; $('qc-out').classList.add('hid');
    });
    $('qc-in').addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') check();
    });
  });
})();

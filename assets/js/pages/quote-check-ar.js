
/* فاحص عروض الأسعار والفواتير. كل شيء يعمل على النص الملصوق:
   لا اتصال بالشبكة، لا تخزين، ولا شيء يُرسل إلى أي مكان. */
(function () {
  'use strict';

  var MONEY = /(?:\d[\d.,]*\s*(?:egp|usd|eur|gbp|sar|aed|kwd|qar|jod|mad|try|inr|pkr)\b)|(?:[$€£¥]\s?\d)|(?:\d[\d.,]*\s?(?:جنيه|ج\.م|ريال|درهم|دينار))/i;
  var DATE = /\b(?:\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{2,4}|20\d\d-\d\d-\d\d|\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{2,4}|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{1,2},?\s+\d{2,4}|\d{1,2}\s+(?:يناير|فبراير|مارس|أبريل|ابريل|مايو|يونيو|يوليو|أغسطس|اغسطس|سبتمبر|أكتوبر|اكتوبر|نوفمبر|ديسمبر)\s+\d{2,4})\b/i;

  var RULES = [
    { id: 'ref', label: 'رقم مرجعي', kind: 'missing',
      ask: 'أي مستند هذا؟ ضع عليه رقمًا؛ فبدونه تبدو نسختان من العرض نفسه نسخة واحدة في البريد.',
      test: function (t) { return /\b(?:quo|q|inv|invoice|quote)[- ]?\d{1,6}\b/i.test(t) || /#\s*\w{2,}/.test(t) || /\bno\.?\s*\d{1,6}/i.test(t); },
      fix: { label: 'اعمل عرضًا مرقّمًا', href: '/ar/quote/' } },

    { id: 'date', label: 'تاريخ على المستند', kind: 'missing',
      ask: 'متى كُتب هذا؟ السعر بلا تاريخ سعر من يوم مجهول.',
      test: function (t) { return DATE.test(t); },
      fix: { label: 'أضف التاريخ', href: '/ar/quote/' } },

    { id: 'validity', label: 'مدة صلاحية السعر', kind: 'missing', only: 'quote',
      ask: 'هل هذا هو السعر الشهر القادم؟ قل ذلك، وإلا افترض العميل أنه لا يتغير أبدًا.',
      test: function (t) { return /valid (?:until|for|till|through)|expires?|expiry|good for \d+|صلاحية|ساري|صالح حتى/i.test(t); },
      fix: { label: 'حدّد تاريخ صلاحية', href: '/ar/quote/' } },

    { id: 'duedate', label: 'موعد الاستحقاق', kind: 'missing', only: 'invoice',
      ask: 'في الفاتورة، «الدفع فور الاستلام» تاريخ كافٍ. أما السطر الفارغ فجدال يبدأ بعد ستة أسابيع.',
      test: function (t) { return /due (?:date|on|by|within)|payment due|payable (?:by|within|on)|يستحق|تاريخ الاستحقاق|الدفع خلال/i.test(t); },
      fix: { label: 'أضف تاريخ استحقاق', href: '/ar/invoice/' } },

    { id: 'client', label: 'لمن هذا المستند', kind: 'missing',
      ask: 'عرض بلا اسم عميل هو عرض يمكن لأي أحد تحويله ولا يملكه أحد.',
      test: function (t) { return /(?:^|\n)\s*(?:client|customer|for|to|bill(?:ed)? to|attention)\s*[:\-]/i.test(t) || /العميل|السيد|السادة|إلى\s*[:\-]/i.test(t); },
      fix: { label: 'اكتب اسم العميل', href: '/ar/quote/' } },

    { id: 'contact', label: 'كيف يصلون إليك', kind: 'missing',
      ask: 'وافقوا على العمل. الآن يحتاجون للوصول إليك دون بحث.',
      test: function (t) { return /[\w.+-]+@[\w-]+\.[a-z]{2,}/i.test(t) || /(?:\+?\d[\d\s().-]{7,})/.test(t) || /whatsapp|هاتف|موبايل|تليفون/i.test(t); },
      fix: { label: 'أضف بياناتك', href: '/ar/quote/' } },

    { id: 'scope', label: 'ما يغطيه العمل', kind: 'missing',
      ask: 'ما الذي يدفعون مقابله بالضبط؟ سطر واحد من النطاق يمنع أول خلاف.',
      test: function (t) { return /scope|includes?|including|covering|covers|deliverables?|يشمل|نطاق العمل|تشمل/i.test(t); },
      fix: { label: 'اكتب النطاق في العرض', href: '/ar/quote/' } },

    { id: 'exclusions', label: 'ما لا يغطيه', kind: 'missing',
      ask: 'العمل الذي ينسى الجميع تسميته هو العمل الذي لا يريد أحد دفعه مرتين.',
      test: function (t) { return /excludes?|excluding|not included|does not include|outside the scope|لا يشمل|غير مشمول|خارج النطاق/i.test(t); },
      fix: { label: 'اكتب الحدود', href: '/ar/tools/contract-generator/' } },

    { id: 'items', label: 'سعر مع بنوده', kind: 'missing',
      ask: 'إجمالي واحد يستدعي سؤال «لماذا هذا الرقم؟». بندان يجيبان قبل أن يُسأل.',
      test: function (t, lines) { return lines.filter(function (l) { return MONEY.test(l); }).length >= 2; },
      fix: { label: 'فصّل بنود العرض', href: '/ar/quote/' } },

    { id: 'payment', label: 'كيف تُقسَّم الدفعات', kind: 'missing',
      ask: 'كل المبلغ في الآخر، أم نصفه مقدمًا؟ حدّد. السطر الفارغ معناه أن مشروعك يموّل نفسه من جيبك أنت، لا من جيبهم.',
      test: function (t) { return /\b\d{1,3}\s?%|deposit|advance|up ?front|on delivery|on completion|bank transfer|instapay|vodafone cash|عربون|مقدم|دفعة مقدمة|تحويل|عند التسليم/i.test(t); },
      fix: { label: 'اكتب شروط الدفع', href: '/ar/invoice/' } },

    { id: 'tax', label: 'هل الضريبة مشمولة', kind: 'missing',
      ask: 'هل هذا الرقم قبل الضريبة أم بعدها؟ الجواب يغيّر المبلغ الذي يصل.',
      test: function (t) { return /\bvat\b|\btax\b|withholding|ضريبة|قيمة مضافة|ض\.ق\.م/i.test(t); },
      fix: { label: 'أظهر الضريبة في الفاتورة', href: '/ar/invoice/' } },

    { id: 'vague', label: 'صياغة غير محددة', kind: 'line',
      ask: 'كلمات مثل «حسب الاتفاق» و«متفرقات» هي حيث يبدأ الخلاف، لأن لا أحد يستطيع الإشارة إليها.',
      pattern: /\bas discussed\b|\bas agreed\b|\btbd\b|\bvarious\b|\bmisc\.?\b|\betc\.?\b|\bapproximately\b|\bapprox\.?\b|\bsomething like\b|\baround \d|\bحسب الاتفاق\b|\bحوالى\b|\bتقريبا\b|\bإلى آخره\b|\bمتفرقات\b/i,
      fix: { label: 'قل الرقم أو احذف السطر', href: '/ar/quote/' } }
  ];

  var EXAMPLE = [
    'عرض سعر QUO-014',
    'العميل: نور للتصميم الداخلي',
    'تشطيب مطبخ 24 م² - 18000 جنيه، حسب الاتفاق',
    'متفرقات',
    'الإجمالي: 18000 جنيه'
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

  /* فاحص يرمي اثني عشر نتيجة على إيميل عادي لم يعلّم القارئ شيئًا.
     نقرر أولًا هل هذا عرض سعر أو فاتورة من الأصل. */
  function looksLikeDocument(text) {
    var t = text.toLowerCase();
    if (/quote|quotation|invoice|proposal|عرض سعر|فاتورة|عرض\s*سعر/.test(t)) return true;
    var money = MONEY.test(text);
    var total = /total|subtotal|amount|الإجمالي|المجموع/.test(t);
    return money && (total || DATE.test(text));
  }

  function run(text) {
    text = asciiDigits(text);
    var t = text.toLowerCase(), ls = lines(text), missing = [], passed = [];
    var isInvoice = /invoice|فاتورة/i.test(t);

    RULES.forEach(function (rule) {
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
      var a = document.createElement('a'); a.href = item.rule.fix.href; a.textContent = item.rule.fix.label + ' ←';
      f.appendChild(a); li.appendChild(f);
      miss.appendChild(li);
    });

    if (!result.missing.length) {
      var li = document.createElement('li');
      li.className = 'pass';
      var p = document.createElement('p'); p.className = 't';
      p.textContent = 'لا شيء ظاهر ناقص.';
      var q = document.createElement('p'); q.className = 'q';
      q.textContent = 'كل فحص من الاثني عشر وجد ما يبحث عنه. اقرأه مرة أخرى قبل أن ترسله.';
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
    $('qc-h-miss').textContent = result.missing.length ? 'ما سيسأل عنه العميل' : 'النتيجة';
    $('qc-h-pass').style.display = result.passed.length ? '' : 'none';
    pass.style.display = result.passed.length ? '' : 'none';
    $('qc-out').classList.remove('hid');
  }

  function check() {
    var text = $('qc-in').value;
    var msg = $('qc-msg');
    if (!text.trim()) {
      msg.textContent = 'الصق نص عرض سعر أو فاتورة أولاً.';
      $('qc-out').classList.add('hid');
      return;
    }
    if (!looksLikeDocument(text)) {
      msg.textContent = 'يبدو أن هذا ليس عرض سعر ولا فاتورة. الصق نص أحدهما وحاول مرة أخرى.';
      $('qc-out').classList.add('hid');
      return;
    }
    msg.textContent = 'تم الفحص في هذه النافذة. لم يُرفع شيء.';
    render(run(text));
  }

  document.addEventListener('DOMContentLoaded', function () {
    $('qc-run').addEventListener('click', check);
    $('qc-example').addEventListener('click', function () { $('qc-in').value = EXAMPLE; check(); });
    $('qc-clear').addEventListener('click', function () {
      $('qc-in').value = ''; $('qc-msg').textContent = ''; $('qc-out').classList.add('hid');
    });
    $('qc-in').addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') check();
    });
  });
})();

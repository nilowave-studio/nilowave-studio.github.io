

document.querySelectorAll('.sub-toggle').forEach(function(b){
  b.addEventListener('click', function(e){
    e.preventDefault(); e.stopPropagation();
    var p = b.parentElement;
    var open = p.classList.toggle('open');
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
});
document.addEventListener('click', function(e){
  document.querySelectorAll('.has-sub.open').forEach(function(p){
    if (!p.contains(e.target)){ p.classList.remove('open'); var b=p.querySelector('.sub-toggle'); if(b) b.setAttribute('aria-expanded','false'); }
  });
});

// ---------- تبديل التبويبات ----------
document.querySelectorAll('.tab').forEach(function(t){
  t.addEventListener('click', function(){
    document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('active')});
    document.querySelectorAll('.panel').forEach(function(x){x.classList.remove('active')});
    t.classList.add('active');
    document.getElementById(t.dataset.tab).classList.add('active');
    document.getElementById('back-title').textContent = t.querySelector('.c-title').textContent;
    document.querySelector('main.wrap').classList.add('picked');
    window.scrollTo(0, 0);
  });
});
function showList(){
  document.querySelector('main.wrap').classList.remove('picked');
  document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('active')});
  document.querySelectorAll('.panel').forEach(function(x){x.classList.remove('active')});
  window.scrollTo(0, 0);
}
document.getElementById('back-btn').addEventListener('click', showList);
window.addEventListener('hashchange', function(){
  if (/^#cat-/.test(location.hash) && document.querySelector('main.wrap').classList.contains('picked')){
    showList();
    var el = document.querySelector(location.hash); if (el) el.scrollIntoView();
  }
});

// بحث الحاسبات: يتجاهل التشكيل وهمزات الألف والتاء المربوطة والألف المقصورة
function normAr(s){
  return (s || '').toLowerCase()
    .replace(/[\u064B-\u0652\u0670]/g, '')
    .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
    .replace(/\u0649/g, '\u064A')
    .replace(/\u0629/g, '\u0647')
    .replace(/\u0624/g, '\u0648')
    .replace(/\u0626/g, '\u064A');
}
var SEARCH_EXTRA = {
  salary: 'مرتب راتب أجر وظيفة شغل صافي تأمينات حوافز بدلات مكافآت مكافأة',
  tax: 'ضريبة ضرائب دخل إعفاء شرائح حوافز بدلات مكافآت مكافأة',
  overtime: 'إضافي ساعات أوفر تايم عطلة ليلي',
  vat: 'قيمة مضافة ضريبة فاتورة سعر',
  mortgage: 'عقاري شقة عقار سكن تمويل قسط',
  car: 'عربية سيارة قسط مقدم فوائد',
  installment: 'أقساط قسط تمويل فائدة',
  business: 'مشروع أرباح تعادل تكاليف مبيعات خدمات مشاريع فريلانسر إيراد خسائر',
  apt: 'شقة تقسيط كاش عقار فرق سعر مقدم اقساط قسط زيادة سنوية وديعة صيانة استلام مطور',
  rentbuy: 'إيجار شراء شقة سكن تعادل استثمار عقار',
  certificate: 'شهادات شهادة بنك عائد ادخار ودائع',
  compound: 'مركب عائد فايدة استثمار نمو',
  deposit: 'وديعة بنك عائد استثمار صافي',
  goal: 'هدف توفير ادخار حوش شهري',
  gold: 'ذهب مصنعية دمغة سعر جرام',
  energy: 'كهرباء غاز فاتورة مرافق شرائح',
  gpa: 'معدل ثانوية جامعة نسبة تعليم تراكمي',
  hijri: 'هجري ميلادي تاريخ عمر سن تقويم',
  health: 'صحة وزن سعرات ماء كتلة جسم',
  discount: 'خصم خصومات تخفيض سعر',
  km: 'كيلومتر بنزين عربية سيارة صيانة استهلاك',
  inheritance: 'ميراث ورث مواريث تركة وارث ورثة قسمة'
};
var calcSearch = document.getElementById('calc-search');
calcSearch.addEventListener('input', function(){
  var words = normAr(this.value).split(/\s+/).filter(function(w){ return w.length > 0; });
  var anyVisible = false;
  document.querySelectorAll('.tab.card, .card-link').forEach(function(c){
    var text = normAr(c.textContent);
    var extra = c.dataset && c.dataset.tab && SEARCH_EXTRA[c.dataset.tab] ? SEARCH_EXTRA[c.dataset.tab] : '';
    if (extra) text += ' ' + normAr(extra);
    var showCard = words.every(function(w){ return text.indexOf(w) !== -1; });
    c.style.display = showCard ? '' : 'none';
    if (showCard) anyVisible = true;
  });
  document.querySelectorAll('.cat').forEach(function(cat){
    var any = false;
    cat.querySelectorAll('.tab.card, .card-link').forEach(function(c){ if (c.style.display !== 'none') any = true; });
    cat.style.display = any ? '' : 'none';
  });
  document.getElementById('search-none').classList.toggle('show', words.length > 0 && !anyVisible);
});
calcSearch.addEventListener('keydown', function(e){
  if (e.key !== 'Enter') return;
  var first = null;
  document.querySelectorAll('.tab.card, .card-link').forEach(function(c){ if (!first && c.style.display !== 'none') first = c; });
  if (first && normAr(this.value).trim()) first.click();
});

function fmt(n){
  return n.toLocaleString('en-US',{minimumFractionDigits:2, maximumFractionDigits:2});
}
function fmt0(n){ return Math.round(n).toLocaleString('en-US'); }
function money(n){ return '<span class="num">' + fmt(n) + '</span> جنيه'; }
function show(id, html){
  var el = document.getElementById(id);
  el.innerHTML = html;
  el.classList.add('show');
}
function val(id){
  var v = parseFloat(document.getElementById(id).value);
  return isNaN(v) ? 0 : v;
}

// ---------- 1) ضريبة الدخل — القانون 7 لسنة 2024 ----------
// جدول المادة 8: حسب إجمالي صافي الدخل تُطبق الشرائح أو تُسقط الدنيا منها.

function egyptTax(net){
  net = Math.floor(net / 10) * 10; // تقريب صافي الدخل السنوي لأقرب 10 جنيهات أقل
  var brackets; // [الحد الأعلى للشريحة, السعر]
  if (net <= 600000) {
    brackets = [[40000,0],[55000,0.10],[70000,0.15],[200000,0.20],[400000,0.225],[Infinity,0.25]];
  } else if (net <= 700000) {
    brackets = [[55000,0.10],[70000,0.15],[200000,0.20],[400000,0.225],[Infinity,0.25]];
  } else if (net <= 800000) {
    brackets = [[70000,0.15],[200000,0.20],[400000,0.225],[Infinity,0.25]];
  } else if (net <= 900000) {
    brackets = [[200000,0.20],[400000,0.225],[Infinity,0.25]];
  } else if (net <= 1200000) {
    brackets = [[400000,0.225],[Infinity,0.25]];
  } else {
    brackets = [[1200000,0.25],[Infinity,0.275]];
  }
  var tax = 0, rows = [], prev = 0;
  for (var i=0;i<brackets.length;i++){
    var cap = brackets[i][0], rate = brackets[i][1];
    if (net > prev){
      var slice = Math.min(net, cap) - prev;
      var t = slice * rate;
      tax += t;
      rows.push({from: prev, to: Math.min(net,cap), rate: rate, tax: t});
      prev = cap;
    }
    if (net <= cap) break;
  }
  return {net: net, tax: tax, rows: rows};
}

function calcTax(){
  var monthly = val('tax-monthly') + val('tax-extras');
  var ins = val('tax-ins');
  if (monthly <= 0){ show('tax-result','<p class="warn">أدخل المرتب الشهري أولاً.</p>'); return; }
  var grossYear = monthly * 12;
  var insYear = ins * 12;
  var personal = 20000;
  var net = grossYear - insYear - personal;
  var html = '';
  if (net <= 0){
    html = '<p>صافي دخلك السنوي بعد الإعفاء الشخصي والتأمينات صفر أو أقل — <span class="big">لا ضريبة مستحقة</span>.</p>';
    show('tax-result', html); return;
  }
  var r = egyptTax(net);
  var eff = (r.tax / grossYear) * 100;
  html += '<p>الضريبة السنوية المقدرة: <span class="big">' + money(r.tax) + '</span></p>';
  html += '<p>تعادل شهرياً: ' + money(r.tax/12) + ' · صافي دخلك الشهري بعد الضريبة: ' + money((grossYear - insYear - r.tax)/12) + ' · السعر الفعلي على إجمالي الدخل: <span class="num">' + eff.toFixed(1) + '%</span></p>';
  html += '<table><tr><th>الشريحة (جنيه/سنة)</th><th>السعر</th><th>ضريبة الشريحة</th></tr>';
  r.rows.forEach(function(row){
    var toTxt = (row.to === Infinity || row.to >= net && row.from >= 400000 && net > 1200000) ? 'الباقي' : fmt(row.to);
    html += '<tr><td><span class="num">' + fmt(row.from) + '</span> – <span class="num">' + toTxt + '</span></td><td><span class="num">' + (row.rate*100).toFixed(1).replace(/\.0$/,'') + '%</span></td><td>' + money(row.tax) + '</td></tr>';
  });
  html += '<tr><th>الإجمالي</th><th></th><th>' + money(r.tax) + '</th></tr></table>';
  html += '<p class="note">صافي الدخل الخاضع للضريبة: ' + money(r.net) + ' (إجمالي ' + money(grossYear) + ' − تأمينات ' + money(insYear) + ' − إعفاء شخصي 20,000).</p>';
  show('tax-result', html);
}

// ---------- 2 و 4) الأقساط ----------
function installment(P, annualRate, months, method){
  if (method === 'flat'){
    var years = months / 12;
    var totalInterest = P * (annualRate/100) * years;
    return {monthly: (P + totalInterest) / months, total: P + totalInterest, interest: totalInterest};
  }
  // متناقصة — قسط متساوٍ (annuity)
  var r = annualRate / 100 / 12;
  if (r === 0){ return {monthly: P/months, total: P, interest: 0}; }
  var m = P * r * Math.pow(1+r, months) / (Math.pow(1+r, months) - 1);
  return {monthly: m, total: m * months, interest: m * months - P};
}

function calcInstallment(prefix){
  var P = val(prefix+'-principal');
  var rate = val(prefix+'-rate');
  var months = Math.round(val(prefix+'-months'));
  var method = document.getElementById(prefix+'-method').value;
  if (P <= 0 || months <= 0){ show(prefix+'-result','<p class="warn">أدخل مبلغ التمويل والمدة.</p>'); return; }
  var r = installment(P, rate, months, method);
  var html = '<p>القسط الشهري: <span class="big">' + money(r.monthly) + '</span></p>';
  html += '<p>إجمالي الفوائد: ' + money(r.interest) + ' · إجمالي المدفوع: ' + money(r.total) + '</p>';
  if (method === 'flat' && rate > 0){
    // السعر المتناقص المعادل التقريبي
    var years = months/12;
    var approx = (2 * years * (rate/100)) / (years + 1) * 100;
    html += '<p class="note">الفائدة الثابتة ' + rate + '% تعادل تقريباً فائدة متناقصة <span class="num">' + approx.toFixed(1) + '%</span>.</p>';
  }
  show(prefix+'-result', html);
}

function calcCar(){
  var price = val('car-price');
  var downPct = val('car-down');
  var rate = val('car-rate');
  var months = Math.round(val('car-months'));
  var method = document.getElementById('car-method').value;
  if (price <= 0 || months <= 0){ show('car-result','<p class="warn">أدخل سعر السيارة والمدة.</p>'); return; }
  var down = price * downPct/100;
  var P = price - down;
  if (P <= 0){ show('car-result','<p class="warn">المقدم يغطي السعر كاملاً — لا حاجة لقرض.</p>'); return; }
  var r = installment(P, rate, months, method);
  var html = '<p>مبلغ التمويل: ' + money(P) + ' (بعد مقدم ' + money(down) + ')</p>';
  html += '<p>القسط الشهري: <span class="big">' + money(r.monthly) + '</span></p>';
  html += '<p>إجمالي الفوائد: ' + money(r.interest) + ' · إجمالي تكلفة السيارة مع المقدم: ' + money(r.total + down) + '</p>';
  if (method === 'flat' && rate > 0){
    var years = months/12;
    var approx = (2 * years * (rate/100)) / (years + 1) * 100;
    html += '<p class="note">الفائدة الثابتة ' + rate + '% تعادل تقريباً فائدة متناقصة <span class="num">' + approx.toFixed(1) + '%</span>.</p>';
  }
  show('car-result', html);
}

// ---------- 3) زكاة الذهب ----------
function calcZakat(){
  var grams = val('zakat-grams');
  var karat = parseFloat(document.getElementById('zakat-karat').value);
  var price = val('zakat-price');
  var hawl = document.getElementById('zakat-hawl').value;
  if (grams <= 0 || price <= 0){ show('zakat-result','<p class="warn">أدخل الوزن وسعر الجرام.</p>'); return; }
  var pure = grams * karat / 24;            // وزن الذهب الخالص
  var nisabPure = 85 * 21 / 24;             // نصاب دار الإفتاء: 85 جرام عيار 21 بالذهب الخالص
  var nisabInKarat = nisabPure * 24 / karat; // ما يعادل النصاب في عيارك
  var value = grams * price;
  var html = '';
  if (hawl === 'no'){
    html = '<p>لم يمرّ حول قمري كامل على الملكية — <span class="big">لا زكاة الآن</span>.</p>';
    html += '<p class="note">تجب الزكاة بعد مرور الحول إذا بقي الذهب بلوغاً النصاب.</p>';
  } else if (pure < nisabPure){
    html = '<p>لم يبلغ الذهب النصاب: النصاب لهذا العيار <span class="num">' + fmt(nisabInKarat) + '</span> جرام، وأنت تملك <span class="num">' + fmt(grams) + '</span> جرام — <span class="big">لا زكاة مستحقة</span>.</p>';
  } else {
    var z = value * 0.025;
    html = '<p>الذهب بالغٌ للنصاب (' + '<span class="num">' + fmt(nisabInKarat) + '</span> جرام لهذا العيار) ومكتمل الحول.</p>';
    html += '<p>قيمة الذهب الحالية: ' + money(value) + '</p>';
    html += '<p>الزكاة المستحقة (2.5%): <span class="big">' + money(z) + '</span></p>';
  }
  show('zakat-result', html);
}
// ---------- 5) صافي المرتب ----------
function calcSalary(){
  var basic = val('salary-gross');
  var incentives = val('salary-incentives');
  var allowances = val('salary-allowances');
  var bonuses = val('salary-bonuses');
  var gross = basic + incentives + allowances + bonuses;
  var other = val('salary-other');
  if (gross <= 0){ show('salary-result','<p class="warn">أدخل المرتب الشهري الأساسي أولاً.</p>'); return; }
  // أجر الاشتراك التأميني: حد أدنى 2700 وحد أقصى 16700 في 2026 (الهيئة القومية للتأمين الاجتماعي)
  var insBase = Math.min(Math.max(gross, 2700), 16700);
  var ins = insBase * 0.11;             // حصة العامل 11% — قانون 148 لسنة 2019
  var martyrs = gross * 0.0005;         // صندوق تكريم الشهداء 0.05% — قانون 16/2018 معدلاً بـ4/2021
  var taxable = (gross - ins) * 12 - 20000;
  var tax = 0;
  if (taxable > 0){ tax = egyptTax(taxable).tax; }
  var taxM = tax / 12;
  var net = gross - ins - martyrs - taxM - other;
  var html = '<p>صافي مرتبك الشهري التقريبي: <span class="big">' + money(net) + '</span></p>';
  html += '<table><tr><th>البند</th><th>شهرياً</th></tr>';
  html += '<tr><td>الأساسي</td><td>' + money(basic) + '</td></tr>';
  if (incentives > 0){ html += '<tr><td>الحوافز</td><td>' + money(incentives) + '</td></tr>'; }
  if (allowances > 0){ html += '<tr><td>البدلات</td><td>' + money(allowances) + '</td></tr>'; }
  if (bonuses > 0){ html += '<tr><td>المكافآت (متوسط شهري)</td><td>' + money(bonuses) + '</td></tr>'; }
  html += '<tr><th>الإجمالي</th><th>' + money(gross) + '</th></tr>';
  html += '<tr><td>حصة التأمينات 11% (على أجر اشتراك ' + '<span class="num">' + fmt(insBase) + '</span>)</td><td>− ' + money(ins) + '</td></tr>';
  html += '<tr><td>صندوق تكريم الشهداء 0.05%</td><td>− ' + money(martyrs) + '</td></tr>';
  html += '<tr><td>ضريبة الدخل (ق. 7 لسنة 2024)</td><td>− ' + money(taxM) + '</td></tr>';
  if (other > 0){ html += '<tr><td>خصومات أخرى</td><td>− ' + money(other) + '</td></tr>'; }
  html += '<tr><th>الصافي</th><th>' + money(net) + '</th></tr></table>';
  html += '<p class="note">الضريبة محسوبة سنوياً على: (الإجمالي − التأمينات) × 12 − إعفاء شخصي 20,000، ثم قُسّمت على 12 شهراً.</p>';
  show('salary-result', html);
}

// ---------- 6) ضريبة القيمة المضافة ----------
function calcVat(){
  var amount = val('vat-amount');
  var mode = document.getElementById('vat-mode').value;
  if (amount <= 0){ show('vat-result','<p class="warn">أدخل المبلغ أولاً.</p>'); return; }
  var html = '';
  if (mode === 'add'){
    var vat = amount * 0.14;
    html = '<p>الضريبة (14%): ' + money(vat) + '</p><p>السعر شامل الضريبة: <span class="big">' + money(amount + vat) + '</span></p>';
  } else {
    var vat2 = amount * 14 / 114;
    html = '<p>السعر قبل الضريبة: ' + money(amount - vat2) + '</p><p>قيمة الضريبة المضمنة: <span class="big">' + money(vat2) + '</span></p>';
  }
  show('vat-result', html);
}

// ---------- 7) القسط العقاري ----------
function calcMortgage(){
  var price = val('mort-price');
  var downPct = val('mort-down');
  var rate = val('mort-rate');
  var years = val('mort-years');
  var method = document.getElementById('mort-method').value;
  if (price <= 0 || years <= 0){ show('mort-result','<p class="warn">أدخل سعر الوحدة والمدة.</p>'); return; }
  var months = Math.round(years * 12);
  var down = price * downPct / 100;
  var P = price - down;
  if (P <= 0){ show('mort-result','<p class="warn">المقدم يغطي السعر كاملاً — لا حاجة لتمويل.</p>'); return; }
  var r = installment(P, rate, months, method);
  var html = '<p>مبلغ التمويل: ' + money(P) + ' (بعد مقدم ' + money(down) + ')</p>';
  html += '<p>القسط الشهري: <span class="big">' + money(r.monthly) + '</span></p>';
  html += '<p>إجمالي الفوائد على ' + '<span class="num">' + years + '</span>' + ' سنة: ' + money(r.interest) + '</p>';
  html += '<p>إجمالي تكلفة الوحدة مع المقدم والفوائد: ' + money(r.total + down) + '</p>';
  show('mort-result', html);
}

// ---------- 8) العائد المركب ----------
function calcCompound(){
  var P = val('comp-principal');
  var rate = val('comp-rate');
  var years = val('comp-years');
  var n = parseInt(document.getElementById('comp-freq').value);
  if (P <= 0 || years <= 0){ show('comp-result','<p class="warn">أدخل المبلغ والمدة.</p>'); return; }
  var r = rate / 100;
  var fv = P * Math.pow(1 + r / n, n * years);
  var html = '<p>القيمة بعد ' + '<span class="num">' + years + '</span>' + ' سنة: <span class="big">' + money(fv) + '</span></p>';
  html += '<p>إجمالي العائد المتراكم: ' + money(fv - P) + ' (نمو <span class="num">' + (((fv/P - 1)*100).toFixed(1)) + '%</span>)</p>';
  show('comp-result', html);
}

// ---------- 9) عائد الشهادات ----------
function calcCertificate(){
  var P = val('cert-principal');
  var rate = val('cert-rate');
  var years = val('cert-years');
  var payout = document.getElementById('cert-payout').value;
  if (P <= 0 || years <= 0){ show('cert-result','<p class="warn">أدخل المبلغ والمدة.</p>'); return; }
  var yearInterest = P * rate / 100;
  var total = yearInterest * years;
  var periodName, periodInterest;
  if (payout === 'monthly'){ periodName = 'شهرياً'; periodInterest = yearInterest / 12; }
  else if (payout === 'quarterly'){ periodName = 'كل 3 أشهر'; periodInterest = yearInterest / 4; }
  else if (payout === 'yearly'){ periodName = 'سنوياً'; periodInterest = yearInterest; }
  else { periodName = 'في نهاية المدة'; periodInterest = total; }
  var html = '<p>العائد ' + periodName + ': <span class="big">' + money(periodInterest) + '</span></p>';
  html += '<p>إجمالي العائد على كامل المدة (' + '<span class="num">' + years + '</span>' + ' سنة): ' + money(total) + '</p>';
  if (payout === 'maturity'){
    html += '<p>إجمالي ما تسترده في النهاية (الأصل + العائد): ' + money(P + total) + '</p>';
  } else {
    html += '<p class="note">تسترد أصل المبلغ ' + money(P) + ' في نهاية المدة، والعائد يُصرف لك دورياً.</p>';
  }
  show('cert-result', html);
}

// ---------- 10) الكهرباء والغاز ----------
function elecBill(kwh){
  // تعريفة أغسطس 2026 — وزارة الكهرباء
  var cost = 0, rows = [];
  function add(label, units, rate){
    if (units <= 0) return;
    var c = units * rate;
    cost += c;
    rows.push({label: label, units: units, rate: rate, cost: c});
  }
  if (kwh <= 0) return {cost:0, rows:[]};
  if (kwh <= 100){
    add('الشريحة 1 (0–50) بسعر 0.68', Math.min(kwh,50), 0.68);
    add('الشريحة 2 (51–100) بسعر 0.87', Math.max(0, kwh-50), 0.87);
  } else if (kwh <= 650){
    add('الشريحة 3 (0–200) بسعر 1.00', Math.min(kwh,200), 1.00);
    if (kwh > 200) add('الشريحة 4 (201–350) بسعر 1.73', Math.min(kwh,350)-200, 1.73);
    if (kwh > 350) add('الشريحة 5 (351–650) بسعر 2.18', kwh-350, 2.18);
  } else if (kwh <= 1000){
    add('كامل الاستهلاك بسعر 2.35 (تجاوز 650)', kwh, 2.35);
  } else {
    add('كامل الاستهلاك بسعر 2.89 (تجاوز 1000)', kwh, 2.89);
  }
  return {cost: cost, rows: rows};
}
function gasBill(m3){
  var cost = 0, rows = [];
  function add(label, units, rate){
    if (units <= 0) return;
    var c = units * rate; cost += c;
    rows.push({label: label, units: units, rate: rate, cost: c});
  }
  if (m3 <= 0) return {cost:0, rows:[]};
  add('0–30 م³ بسعر 3', Math.min(m3,30), 3);
  if (m3 > 30) add('31–60 م³ بسعر 4', Math.min(m3,60)-30, 4);
  if (m3 > 60) add('ما زاد على 60 م³ بسعر 5', m3-60, 5);
  return {cost: cost, rows: rows};
}
function calcEnergy(){
  var kwh = val('elec-kwh'), m3 = val('gas-m3');
  if (kwh <= 0 && m3 <= 0){ show('energy-result','<p class="warn">أدخل استهلاك الكهرباء أو الغاز أو كليهما.</p>'); return; }
  var html = '', total = 0;
  function render(title, r){
    html += '<p><strong>' + title + '</strong></p>';
    html += '<table><tr><th>الشريحة</th><th>الوحدات</th><th>التكلفة</th></tr>';
    r.rows.forEach(function(row){
      html += '<tr><td>' + row.label + '</td><td><span class="num">' + fmt(row.units) + '</span></td><td>' + money(row.cost) + '</td></tr>';
    });
    html += '<tr><th>الإجمالي</th><th></th><th>' + money(r.cost) + '</th></tr></table>';
  }
  if (kwh > 0){ var e = elecBill(kwh); render('الكهرباء (' + '<span class="num">' + fmt(kwh) + '</span>' + ' ك.و.س):', e); total += e.cost; }
  if (m3 > 0){ var g = gasBill(m3); render('الغاز (' + '<span class="num">' + fmt(m3) + '</span>' + ' م³):', g); total += g.cost; }
  html = '<p>إجمالي الفاتورتين التقريبي: <span class="big">' + money(total) + '</span></p>' + html;
  html += '<p class="note">قبل رسوم النظافة والدمغة وخدمة العملاء — أضفها من فاتورتك السابقة.</p>';
  show('energy-result', html);
}

// ---------- 11) الأجر الإضافي ----------
function calcOvertime(){
  var monthly = val('ot-monthly');
  var dayHours = val('ot-hours-day') || 8;
  if (monthly <= 0){ show('ot-result','<p class="warn">أدخل الأجر الشهري أولاً.</p>'); return; }
  var hourWage = monthly / 30 / dayHours;
  var dayWage = monthly / 30;
  var dH = val('ot-day'), nH = val('ot-night'), restD = val('ot-rest'), holD = val('ot-holiday');
  var html = '<p>أجر الساعة الأصلية: ' + money(hourWage) + ' · أجر اليوم: ' + money(dayWage) + '</p>';
  var total = 0;
  html += '<table><tr><th>البند</th><th>الحساب</th><th>المستحق</th></tr>';
  if (dH > 0){ var d1 = dH * hourWage * 1.35; total += d1; html += '<tr><td>إضافي نهاري (+35%)</td><td><span class="num">' + fmt(dH) + '</span> ساعة × ' + '<span class="num">' + fmt(hourWage*1.35) + '</span></td><td>' + money(d1) + '</td></tr>'; }
  if (nH > 0){ var d2 = nH * hourWage * 1.70; total += d2; html += '<tr><td>إضافي ليلي (+70%)</td><td><span class="num">' + fmt(nH) + '</span> ساعة × ' + '<span class="num">' + fmt(hourWage*1.70) + '</span></td><td>' + money(d2) + '</td></tr>'; }
  if (restD > 0){ var d3 = restD * dayWage; total += d3; html += '<tr><td>أيام راحة أسبوعية (أجر اليوم إضافياً)</td><td><span class="num">' + fmt(restD) + '</span> يوم × ' + '<span class="num">' + fmt(dayWage) + '</span></td><td>' + money(d3) + '</td></tr>'; }
  if (holD > 0){ var d4 = holD * dayWage * 2; total += d4; html += '<tr><td>عطلات رسمية (مثلا الأجر إضافيين)</td><td><span class="num">' + fmt(holD) + '</span> يوم × ' + '<span class="num">' + fmt(dayWage*2) + '</span></td><td>' + money(d4) + '</td></tr>'; }
  if (total === 0){ show('ot-result','<p class="warn">أدخل عدد الساعات أو الأيام الإضافية.</p>'); return; }
  html += '<tr><th>الإجمالي المستحق إضافياً</th><th></th><th>' + money(total) + '</th></tr></table>';
  if (restD > 0){ html += '<p class="note">يوم الراحة الأسبوعية يستحق أيضاً يوم راحة بديلاً في الأسبوع التالي بالإضافة للتعويض.</p>'; }
  show('ot-result', html);
}

// ---------- 12) GPA ونسبة الثانوية ----------
function calcSchool(){
  var score = val('school-score'), total = val('school-total');
  if (total <= 0){ show('school-result','<p class="warn">أدخل المجموع الكلي.</p>'); return; }
  var pct = score / total * 100;
  show('school-result', '<p>نسبتك: <span class="big"><span class="num">' + pct.toFixed(2) + '%</span></span></p><p>درجاتك ' + '<span class="num">' + fmt(score) + '</span>' + ' من ' + '<span class="num">' + fmt(total) + '</span></p>');
}
function calcGpa(){
  var text = document.getElementById('gpa-courses').value || '';
  var map = {'A+':4.0,'A':4.0,'A-':3.7,'B+':3.3,'B':3.0,'B-':2.7,'C+':2.3,'C':2.0,'C-':1.7,'D+':1.3,'D':1.0,'D-':0.7,'F':0};
  var lines = text.split('\n'), pts = 0, hrs = 0, bad = 0;
  lines.forEach(function(line){
    line = line.trim(); if (!line) return;
    var parts = line.split(',');
    var g = (parts[0]||'').trim().toUpperCase();
    var c = parseFloat((parts[1]||'').trim());
    if (map[g] === undefined || isNaN(c) || c <= 0){ bad++; return; }
    pts += map[g] * c; hrs += c;
  });
  if (hrs === 0){ show('gpa-result','<p class="warn">أدخل مواد صحيحة بالشكل: A,3 في كل سطر.</p>'); return; }
  var gpa = pts / hrs;
  var html = '<p>معدلك التراكمي: <span class="big"><span class="num">' + gpa.toFixed(2) + '</span> من 4</span></p>';
  html += '<p>إجمالي الساعات المحسوبة: <span class="num">' + fmt(hrs) + '</span></p>';
  if (bad > 0){ html += '<p class="note">تجاهلنا ' + bad + ' سطراً غير مفهوم — راجع صيغته.</p>'; }
  show('gpa-result', html);
}

// ---------- 13) هجري/ميلادي والعمر ----------
function hijriFmt(d){
  try{
    return new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura', {day:'numeric', month:'long', year:'numeric'}).format(d);
  }catch(e){ return null; }
}
function calcHijri(){
  var g = document.getElementById('hijri-greg').value;
  var h = document.getElementById('hijri-hij').value.trim();
  var html = '';
  if (g){
    var d = new Date(g + 'T12:00:00');
    if (isNaN(d)){ show('hijri-result','<p class="warn">تاريخ ميلادي غير صحيح.</p>'); return; }
    html = '<p>' + g + ' ميلادياً يوافق: <span class="big">' + (hijriFmt(d) || 'غير مدعوم في متصفحك') + '</span></p>';
    show('hijri-result', html); return;
  }
  if (h){
    var mm = h.match(/^(\d{3,4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);
    if (!mm){ show('hijri-result','<p class="warn">اكتب التاريخ الهجري بالشكل: 1447/06/12</p>'); return; }
    var hy = +mm[1], hm = +mm[2], hd = +mm[3];
    // تحويل هجري إلى ميلادي: بحث عددي باستخدام تقويم أم القرى في المتصفح
    var approx = new Date(Date.UTC(Math.round(622 + (hy - 1) * 354.366 / 365.2425), 0, 1));
    var target = hy * 10000 + hm * 100 + hd;
    var found = null;
    for (var i = -40; i < 800; i++){
      var d2 = new Date(approx.getTime() + i * 86400000);
      try{
        var parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {day:'numeric', month:'numeric', year:'numeric'}).formatToParts(d2);
        var pd = 0, pm = 0, py = 0;
        parts.forEach(function(pt){ if (pt.type==='day') pd=+pt.value; if (pt.type==='month') pm=+pt.value; if (pt.type==='year') py=+pt.value; });
        if (py * 10000 + pm * 100 + pd === target){ found = d2; break; }
        if (py * 10000 + pm * 100 + pd > target && i > 0) break;
      }catch(e){ break; }
    }
    if (!found){ show('hijri-result','<p class="warn">تعذر التحويل في متصفحك.</p>'); return; }
    var gtxt = found.toLocaleDateString('ar-EG', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'});
    html = '<p>' + hd + '/' + hm + '/' + hy + ' هجرياً يوافق: <span class="big">' + gtxt + '</span></p>';
    show('hijri-result', html); return;
  }
  show('hijri-result','<p class="warn">أدخل تاريخاً ميلادياً أو هجرياً.</p>');
}
function calcAge(){
  var v = document.getElementById('age-dob').value;
  if (!v){ show('age-result','<p class="warn">أدخل تاريخ ميلادك.</p>'); return; }
  var dob = new Date(v + 'T00:00:00');
  if (isNaN(dob)){ show('age-result','<p class="warn">تاريخ غير صحيح.</p>'); return; }
  var now = new Date();
  if (dob > now){ show('age-result','<p class="warn">تاريخ الميلاد في المستقبل!</p>'); return; }
  var y = now.getFullYear() - dob.getFullYear();
  var m = now.getMonth() - dob.getMonth();
  var d = now.getDate() - dob.getDate();
  if (d < 0){ m--; var prev = new Date(now.getFullYear(), now.getMonth(), 0); d += prev.getDate(); }
  if (m < 0){ y--; m += 12; }
  var daysTotal = Math.floor((now - dob) / 86400000);
  var next = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
  if (next <= now) next = new Date(now.getFullYear() + 1, dob.getMonth(), dob.getDate());
  var toBday = Math.ceil((next - now) / 86400000);
  var html = '<p>عمرك: <span class="big">' + y + ' سنة و' + m + ' شهر و' + d + ' يوم</span></p>';
  html += '<p>إجمالي الأيام المعاشة: <span class="num">' + daysTotal.toLocaleString('en-US') + '</span> يوم · باقي على عيد ميلادك القادم: ' + toBday + ' يوم</p>';
  show('age-result', html);
}

// ---------- 14) BMI وسعرات وماء ----------
function calcHealth(){
  var w = val('hl-weight'), h = val('hl-height'), age = val('hl-age');
  var sex = document.getElementById('hl-sex').value;
  var act = parseFloat(document.getElementById('hl-activity').value);
  if (w <= 0 || h <= 0){ show('hl-result','<p class="warn">أدخل الوزن والطول.</p>'); return; }
  var hm = h / 100;
  var bmi = w / (hm * hm);
  var cat = bmi < 18.5 ? 'نحافة' : bmi < 25 ? 'وزن طبيعي' : bmi < 30 ? 'زيادة وزن' : 'سمنة';
  var html = '<p>مؤشر كتلة الجسم: <span class="big"><span class="num">' + bmi.toFixed(1) + '</span></span> — ' + cat + '</p>';
  var water = w * 35 / 1000;
  html += '<p>احتياجك الإرشادي من الماء: نحو <span class="num">' + water.toFixed(1) + '</span> لتر يومياً</p>';
  if (age > 0){
    var bmr = sex === 'm' ? (10 * w + 6.25 * h - 5 * age + 5) : (10 * w + 6.25 * h - 5 * age - 161);
    var tdee = bmr * act;
    html += '<p>سعرات الحفاظ على وزنك: <span class="big"><span class="num">' + Math.round(tdee).toLocaleString('en-US') + '</span> سعر/يوم</span></p>';
    html += '<p>لخسارة نحو نصف كجم أسبوعياً: <span class="num">' + Math.round(tdee - 500).toLocaleString('en-US') + '</span> · ولزيادة نحو نصف كجم: <span class="num">' + Math.round(tdee + 500).toLocaleString('en-US') + '</span> سعر/يوم</p>';
  } else {
    html += '<p class="note">أدخل عمرك لحساب السعرات اليومية أيضاً.</p>';
  }
  show('hl-result', html);
}

// ---------- 15) أرباح ونقطة تعادل ----------
function bizModeChanged(){
  var m = document.getElementById('biz-mode').value;
  var labels = {
    units:    ['سعر بيع الوحدة (جنيه)', 'التكلفة المتغيرة للوحدة (جنيه)', 'المبيعات الفعلية الشهرية (وحدة — اختياري)', true],
    services: ['سعر الخدمة أو المشروع (جنيه)', 'تكلفة تنفيذ الخدمة أو المشروع (جنيه)', 'عدد الخدمات أو المشاريع شهرياً (اختياري)', true],
    monthly:  ['الإيراد الشهري الإجمالي (جنيه)', 'التكاليف المتغيرة الشهرية (جنيه — خامات، عمولات...)', '', false]
  };
  var L = labels[m];
  document.getElementById('biz-price-label').textContent = L[0];
  document.getElementById('biz-var-label').textContent = L[1];
  document.getElementById('biz-sales-field').style.display = L[3] ? '' : 'none';
  if (L[3]) document.getElementById('biz-sales-label').textContent = L[2];
}
function calcBusiness(){
  var mode = document.getElementById('biz-mode').value;
  var F = val('biz-fixed'), price = val('biz-price'), vc = val('biz-var'), sales = val('biz-sales');
  var feePct = val('biz-fees');
  var feeRate = feePct > 0 ? feePct / 100 : 0;
  if (mode === 'monthly'){
    if (price <= 0){ show('biz-result','<p class="warn">أدخل الإيراد الشهري أولاً.</p>'); return; }
    var cm = price * (1 - feeRate) - vc;
    if (cm <= 0){ show('biz-result','<p class="warn">التكاليف المتغيرة والرسوم تساوي أو تتجاوز الإيراد — النشاط خاسر مهما كان حجمه.</p>'); return; }
    var ratio = cm / price;
    var profitM = cm - F;
    var htmlM = '';
    if (feeRate > 0){ htmlM += '<p>الرسوم على الإيراد (' + '<span class="num">' + feePct + '%</span>' + '): − ' + money(price * feeRate) + ' شهرياً</p>'; }
    htmlM += '<p>هامش المساهمة بعد الرسوم: ' + money(cm) + ' شهرياً (<span class="num">' + (ratio*100).toFixed(1) + '%</span> من الإيراد)</p>';
    htmlM += '<p>' + (profitM >= 0 ? 'صافي الربح الشهري' : 'صافي الخسارة الشهرية') + ': <span class="big">' + money(Math.abs(profitM)) + '</span> (سنوياً تقريباً ' + money(Math.abs(profitM) * 12) + ')</p>';
    htmlM += '<p>نقطة التعادل: إيراد شهري <span class="big">' + money(F / ratio) + '</span>' + (profitM >= 0 ? ' — أنت فوقها بـ' + money(price - F / ratio) + '.' : ' — أنت تحتها بـ' + money(F / ratio - price) + '.') + '</p>';
    show('biz-result', htmlM);
    return;
  }
  var unitWord = mode === 'services' ? 'خدمة' : 'وحدة';
  if (price <= 0){ show('biz-result','<p class="warn">أدخل ' + (mode === 'services' ? 'سعر الخدمة أو المشروع' : 'سعر بيع الوحدة') + '.</p>'); return; }
  var margin = price * (1 - feeRate) - vc;
  if (margin <= 0){ show('biz-result','<p class="warn">التكلفة المتغيرة والرسوم تساوي أو تتجاوز سعر البيع — خسارة لكل ' + unitWord + ' مهما بعت.</p>'); return; }
  var bep = F / margin;
  var html = '<p>هامش المساهمة لكل ' + unitWord + (feeRate > 0 ? ' بعد الرسوم' : '') + ': ' + money(margin) + '</p>';
  html += '<p>نقطة التعادل: <span class="big"><span class="num">' + Math.ceil(bep).toLocaleString('en-US') + '</span> ' + unitWord + ' شهرياً</span> (مبيعات ' + money(Math.ceil(bep) * price) + ')</p>';
  if (sales > 0){
    var profit = sales * margin - F;
    var word = profit >= 0 ? 'ربح شهري' : 'خسارة شهرية';
    html += '<p>عند ' + (mode === 'services' ? 'تنفيذ' : 'بيع') + ' <span class="num">' + fmt(sales) + '</span> ' + unitWord + ': ' + word + ' <span class="big">' + money(Math.abs(profit)) + '</span> (سنوياً تقريباً ' + money(Math.abs(profit) * 12) + ')</p>';
    html += '<p>' + (profit >= 0 ? 'أنت فوق نقطة التعادل بـ' + '<span class="num">' + fmt(sales - bep) + '</span>' + ' ' + unitWord + '.' : 'أنت تحت نقطة التعادل بـ' + '<span class="num">' + fmt(bep - sales) + '</span>' + ' ' + unitWord + '.') + '</p>';
  }
  show('biz-result', html);
}

// ---------- 16) الميراث الشرعي ----------
// Evidence registry for the Nilowave inheritance calculator.
// Every entry's `text` was copied from the fetched source named in `url` (see CITATIONS.md).
(function (root) {
  var E = {
    q4_11_children: { type: 'quran', ref: 'النساء 11', url: 'https://api.alquran.cloud/v1/ayah/4:11/quran-simple',
      text: 'يُوصِيكُمُ اللَّهُ فِي أَوْلَادِكُمْ ۖ لِلذَّكَرِ مِثْلُ حَظِّ الْأُنْثَيَيْنِ' },
    q4_11_daughters: { type: 'quran', ref: 'النساء 11', url: 'https://api.alquran.cloud/v1/ayah/4:11/quran-simple',
      text: 'فَإِنْ كُنَّ نِسَاءً فَوْقَ اثْنَتَيْنِ فَلَهُنَّ ثُلُثَا مَا تَرَكَ ۖ وَإِنْ كَانَتْ وَاحِدَةً فَلَهَا النِّصْفُ' },
    q4_11_parents: { type: 'quran', ref: 'النساء 11', url: 'https://api.alquran.cloud/v1/ayah/4:11/quran-simple',
      text: 'وَلِأَبَوَيْهِ لِكُلِّ وَاحِدٍ مِنْهُمَا السُّدُسُ مِمَّا تَرَكَ إِنْ كَانَ لَهُ وَلَدٌ' },
    q4_11_mother_third: { type: 'quran', ref: 'النساء 11', url: 'https://api.alquran.cloud/v1/ayah/4:11/quran-simple',
      text: 'فَإِنْ لَمْ يَكُنْ لَهُ وَلَدٌ وَوَرِثَهُ أَبَوَاهُ فَلِأُمِّهِ الثُّلُثُ' },
    q4_11_mother_sixth: { type: 'quran', ref: 'النساء 11', url: 'https://api.alquran.cloud/v1/ayah/4:11/quran-simple',
      text: 'فَإِنْ كَانَ لَهُ إِخْوَةٌ فَلِأُمِّهِ السُّدُسُ' },
    q4_12_husband: { type: 'quran', ref: 'النساء 12', url: 'https://api.alquran.cloud/v1/ayah/4:12/quran-simple',
      text: 'وَلَكُمْ نِصْفُ مَا تَرَكَ أَزْوَاجُكُمْ إِنْ لَمْ يَكُنْ لَهُنَّ وَلَدٌ ۚ فَإِنْ كَانَ لَهُنَّ وَلَدٌ فَلَكُمُ الرُّبُعُ مِمَّا تَرَكْنَ' },
    q4_12_wife: { type: 'quran', ref: 'النساء 12', url: 'https://api.alquran.cloud/v1/ayah/4:12/quran-simple',
      text: 'وَلَهُنَّ الرُّبُعُ مِمَّا تَرَكْتُمْ إِنْ لَمْ يَكُنْ لَكُمْ وَلَدٌ ۚ فَإِنْ كَانَ لَكُمْ وَلَدٌ فَلَهُنَّ الثُّمُنُ مِمَّا تَرَكْتُمْ' },
    q4_12_maternal: { type: 'quran', ref: 'النساء 12', url: 'https://api.alquran.cloud/v1/ayah/4:12/quran-simple',
      text: 'وَإِنْ كَانَ رَجُلٌ يُورَثُ كَلَالَةً أَوِ امْرَأَةٌ وَلَهُ أَخٌ أَوْ أُخْتٌ فَلِكُلِّ وَاحِدٍ مِنْهُمَا السُّدُسُ ۚ فَإِنْ كَانُوا أَكْثَرَ مِنْ ذَٰلِكَ فَهُمْ شُرَكَاءُ فِي الثُّلُثِ' },
    q4_176_sisters: { type: 'quran', ref: 'النساء 176', url: 'https://api.alquran.cloud/v1/ayah/4:176/quran-simple',
      text: 'إِنِ امْرُؤٌ هَلَكَ لَيْسَ لَهُ وَلَدٌ وَلَهُ أُخْتٌ فَلَهَا نِصْفُ مَا تَرَكَ' },
    q4_176_two_sisters: { type: 'quran', ref: 'النساء 176', url: 'https://api.alquran.cloud/v1/ayah/4:176/quran-simple',
      text: 'فَإِنْ كَانَتَا اثْنَتَيْنِ فَلَهُمَا الثُّلُثَانِ مِمَّا تَرَكَ ۚ وَإِنْ كَانُوا إِخْوَةً رِجَالًا وَنِسَاءً فَلِلذَّكَرِ مِثْلُ حَظِّ الْأُنْثَيَيْنِ' },

    h_bukhari_6732: { type: 'hadith', ref: 'صحيح البخاري 6732 (ابن عباس)', url: 'https://sunnah.com/bukhari:6732',
      text: 'أَلْحِقُوا الْفَرَائِضَ بِأَهْلِهَا، فَمَا بَقِيَ فَهْوَ لأَوْلَى رَجُلٍ ذَكَرٍ' },
    h_bukhari_6736: { type: 'hadith', ref: 'صحيح البخاري 6736 (ابن مسعود)', url: 'https://sunnah.com/bukhari:6736',
      text: 'لِلاِبْنَةِ النِّصْفُ، وَلاِبْنَةِ ابْنٍ السُّدُسُ تَكْمِلَةَ الثُّلُثَيْنِ، وَمَا بَقِيَ فَلِلأُخْتِ' },
    h_abudawud_2891: { type: 'hadith', ref: 'سنن أبي داود 2891 (جابر) — حسّنه الألباني', url: 'https://sunnah.com/abudawud:2891',
      text: 'قصة ابنتي سعد بن الربيع: أعطى النبي ﷺ البنتين الثلثين والأم الثمن والباقي للعم (نزول آية المواريث).' },
    h_abudawud_2895: { type: 'hadith', ref: 'سنن أبي داود 2895 (بريدة) — ضعّفه الألباني، والعمل به مُجمع عليه عند الفقهاء', url: 'https://sunnah.com/abudawud:2895',
      text: 'أَنَّ النَّبِيَّ صلى الله عليه وسلم جَعَلَ لِلْجَدَّةِ السُّدُسَ إِذَا لَمْ تَكُنْ دُونَهَا أُمٌّ' },
    h_bukhari_6738: { type: 'hadith', ref: 'صحيح البخاري 6738 (ابن عباس في الجد)', url: 'https://sunnah.com/bukhari:6738',
      text: 'فَإِنَّهُ أَنْزَلَهُ أَبًا — أي أنزل أبو بكر رضي الله عنه الجدَّ منزلة الأب (وعليه أبو حنيفة في حجب الإخوة)' },

    law_8: { type: 'law', ref: 'قانون المواريث 77 لسنة 1943، م 8', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'أصحاب الفروض: الأب، الجد الصحيح وإن علا، الأخ لأم، الأخت لأم، الزوج، الزوجة، البنات، بنات الابن وإن نزل، الأخوات لأب وأم، الأخوات لأب، الأم، الجدة الصحيحة وإن علت.' },
    law_9: { type: 'law', ref: 'قانون المواريث، م 9', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'للأب فرض السدس إذا وجد للميت ولد أو ولد ابن وإن نزل. والجد الصحيح هو الذي لا يدخل في نسبته إلى الميت أنثى، وله فرض السدس.' },
    law_10: { type: 'law', ref: 'قانون المواريث، م 10', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'لأولاد الأم فرض السدس للواحد، والثلث للاثنين فأكثر، ذكورهم وإناثهم في القسمة سواء. وإذا استغرقت الفروض التركة يشارك أولاد الأم الأخ الشقيق أو الإخوة الأشقاء بالانفراد أو مع أخت شقيقة أو أكثر، ويقسم الثلث بينهم جميعا.' },
    law_11: { type: 'law', ref: 'قانون المواريث، م 11', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'للزوج النصف عند عدم الولد وولد الابن، والربع مع الولد أو ولد الابن. وللزوجة أو الزوجات الربع عند عدم الولد وولد الابن، والثمن مع الولد أو ولد الابن.' },
    law_12: { type: 'law', ref: 'قانون المواريث، م 12', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'للواحدة من البنات النصف وللاثنتين فأكثر الثلثان. ولبنات الابن الفرض نفسه عند عدم وجود بنت أو بنت ابن أعلى منهن درجة، ولهن واحدة أو أكثر السدس مع البنت.' },
    law_13: { type: 'law', ref: 'قانون المواريث، م 13', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'للواحدة من الأخوات الشقيقات النصف وللاثنتين فأكثر الثلثان. وللأخوات لأب الفرض نفسه عند عدم وجود أخت شقيقة، ولهن السدس مع الأخت الشقيقة.' },
    law_14: { type: 'law', ref: 'قانون المواريث، م 14', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'للأم فرض السدس مع الولد أو ولد الابن أو مع اثنين أو أكثر من الإخوة والأخوات، ولها الثلث في غير ذلك. وإذا اجتمعت مع أحد الزوجين والأب فقط كان لها ثلث ما بقي بعد فرض الزوج. وللجدة أو الجدات السدس، ويقسم بينهن بالسوية.' },
    law_15: { type: 'law', ref: 'قانون المواريث، م 15 (العول)', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'إذا زادت أنصباء أصحاب الفروض على التركة قسمت بينهم بنسبة أنصبائهم في الإرث.' },
    law_17_18: { type: 'law', ref: 'قانون المواريث، م 17 و18 (ترتيب العصبات)', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'جهات العصبة بالنفس مرتبة: البنوة، ثم الأبوة، ثم الإخوة وأبناؤهم، ثم العمومة. وإذا اتحدت الجهة فالأقرب درجة، ثم الأقوى قرابة (الشقيق قبل لأب).' },
    law_19: { type: 'law', ref: 'قانون المواريث، م 19 (العصبة بالغير)', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'العصبة بالغير: البنات مع الأبناء، وبنات الابن مع أبناء الابن، والأخوات لأبوين مع الإخوة لأبوين والأخوات لأب مع الإخوة لأب، للذكر مثل حظ الأنثيين.' },
    law_20: { type: 'law', ref: 'قانون المواريث، م 20 (العصبة مع الغير)', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'الأخوات لأبوين أو لأب مع البنات أو بنات الابن لهن الباقي من التركة بعد الفروض، ويعتبرن كالإخوة في التقديم.' },
    law_21: { type: 'law', ref: 'قانون المواريث، م 21', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'إذا اجتمع الأب أو الجد مع البنت أو بنت الابن استحق السدس فرضاً والباقي بطريق التعصيب.' },
    law_22: { type: 'law', ref: 'قانون المواريث، م 22 (الجد مع الإخوة)', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'إذا اجتمع الجد مع الإخوة والأخوات لأبوين أو لأب كانت له حالتان: أن يقاسمهم كأخ، أو أن يأخذ الباقي بعد أصحاب الفروض بطريق التعصيب. وإذا نقصته المقاسمة أو التعصيب عن السدس اعتبر صاحب فرض بالسدس. ولا يعتبر في المقاسمة من كان محجوباً من الإخوة أو الأخوات لأب.' },
    law_25: { type: 'law', ref: 'قانون المواريث، م 25 و26 (الحجب)', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'تحجب الأم الجدة الصحيحة مطلقاً، ويحجب الأب الجدة لأب. ويحجب أولاد الأم كل من الأب والجد الصحيح والولد وولد الابن.' },
    law_27_29: { type: 'law', ref: 'قانون المواريث، م 27 إلى 29 (الحجب)', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'يحجب الابن بنت الابن الأنزل منه. ويحجب الأخت لأبوين الابن وابن الابن والأب، ويحجب الأخت لأب هؤلاء والأخ لأبوين والأخت لأبوين إذا كانت عصبة مع غيرها، والأختان لأبوين إذا لم يوجد أخ لأب.' },
    law_30: { type: 'law', ref: 'قانون المواريث، م 30 (الرد)', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'إذا لم تستغرق الفروض التركة ولم توجد عصبة رُدّ الباقي على غير الزوجين من أصحاب الفروض بنسبة فروضهم، ويُرد على أحد الزوجين إذا لم يوجد عصبة ولا صاحب فرض نسبي ولا ذوو أرحام.' },
    law_4: { type: 'law', ref: 'قانون المواريث، م 4', url: 'https://alhasswalawfirm.com/law-library/law-77-1943',
      text: 'يؤدى من التركة بالترتيب: تجهيز الميت، ثم الديون، ثم الوصية في حدود الثلث، ويوزع ما بقي على الورثة.' },
    law_wasiya_76: { type: 'law', ref: 'قانون الوصية 71 لسنة 1946، م 76 (الوصية الواجبة)', url: 'https://alhasswalawfirm.com/law-library/law-71-1946',
      text: 'إذا لم يوص الميت لفرع ولده الذي مات في حياته بمثل ما كان يستحقه ولده ميراثاً لو كان حياً، وجبت للفرع وصية بقدر هذا النصيب في حدود الثلث.' },

    f_14045: { type: 'fatwa', ref: 'دار الإفتاء المصرية، فتوى 14045 (2017): أب وأم وإخوة أشقاء', url: 'https://www.dar-alifta.org/ar/fatwa/details/14045/',
      text: 'للأم السدس لوجود جمع من الإخوة، وللأب الباقي تعصيباً، ولا شيء للإخوة الأشقاء لحجبهم بالأب.' },
    f_14595: { type: 'fatwa', ref: 'دار الإفتاء المصرية، فتوى 14595 (2018): أب وجدة لأم', url: 'https://www.dar-alifta.org/ar/fatwa/details/14595/',
      text: 'للجدة لأم سدس التركة فرضاً لعدم وجود الأم، وللأب الباقي تعصيباً.' },
    f_13930: { type: 'fatwa', ref: 'دار الإفتاء المصرية، فتوى 13930 (2017): زوج وبنت وأم وأب (العول)', url: 'https://www.dar-alifta.org/ar/fatwa/details/13930/',
      text: 'المسألة من 12 سهماً وتعول إلى 13: للزوج 3 وللبنت 6 وللأم 2 وللأب 2.' },
    f_17317: { type: 'fatwa', ref: 'دار الإفتاء المصرية، فتوى 17317 (2006): أخ شقيق وأولاد إخوة وأعمام', url: 'https://www.dar-alifta.org/ar/fatwa/details/17317/',
      text: 'التركة كاملة للأخ الشقيق، ولا شيء لأبناء الإخوة لحجبهم بالأخ الأقرب درجة.' },
    f_13984: { type: 'fatwa', ref: 'دار الإفتاء المصرية، فتوى 13984 (2017): أولاد إخوة لأب مع ابن الأخ الشقيق', url: 'https://www.dar-alifta.org/ar/fatwa/details/13984/',
      text: 'لابن الأخ الشقيق كل التركة تعصيباً، ولا شيء لأبناء الإخوة لأب لحجبهم بابن الأخ الشقيق الأقوى قرابة.' },
    f_12380: { type: 'fatwa', ref: 'دار الإفتاء المصرية، فتوى 12380 (2007): ميراث من ماتوا في وقت واحد (الجزء الأول: ثلاث بنات وأخت شقيقة وأولاد أخ)', url: 'https://www.dar-alifta.org/ar/Fatwa/Details/12380/',
      text: 'للبنات الثلاث الثلثان، وللأخت الشقيقة الباقي تعصيباً مع البنات، ولا شيء لأولاد الأخ الشقيق.' },
    f_11269: { type: 'fatwa', ref: 'دار الإفتاء المصرية، فتوى 11269 (1948): ابن أخ شقيق وأبناء عم', url: 'https://www.dar-alifta.org/ar/fatwa/details/11269/',
      text: 'لابن الأخ الشقيق جميع التركة تعصيباً، ولا شيء لأبناء العم لحجبهم بابن الأخ.' }
  };
  var out = { EVIDENCE: E };
  if (typeof module !== 'undefined' && module.exports) module.exports = out; else root.InhEvidence = out;
})(typeof window !== 'undefined' ? window : this);

// Nilowave inheritance engine, follows Egyptian Law 77/1943 (Hanafi base, Art. 22 for grandfather with siblings).
// Pure functions, no DOM. compute(input) -> {heirs, notes, warnings, awl, radd, evidence}
(function (root) {
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function fr(n, d) { d = d === undefined ? 1 : d; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
  function add(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
  function sub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
  function mul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
  function div(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
  function cmp(a, b) { return a[0] * b[1] - b[0] * a[1]; }
  function isZero(a) { return a[0] === 0; }
  function min(a, b) { return cmp(a, b) <= 0 ? a : b; }
  function max(a, b) { return cmp(a, b) >= 0 ? a : b; }
  var ZERO = fr(0), ONE = fr(1);
  function num(f) { return f[0] / f[1]; }
  function txt(f) { return f[1] === 1 ? String(f[0]) : f[0] + '/' + f[1]; }

  function compute(inp) {
    var n = function (k) { var v = Math.floor(Number(inp[k]) || 0); return v < 0 ? 0 : v; };
    var sex = inp.sex === 'f' ? 'f' : 'm';
    var spouseN = sex === 'm' ? Math.min(n('spouse'), 4) : Math.min(n('spouse'), 1);
    var father = n('father') > 0, mother = n('mother') > 0;
    var gfIn = n('grandfather') > 0;
    var gmM = n('grandmotherM') > 0, gmP = n('grandmotherP') > 0;
    var sons = n('sons'), dau = n('daughters'), ss = n('sonsSons'), sd = n('sonsDaughters');
    var fb = n('fullBrothers'), fs = n('fullSisters'), pb = n('paternalBrothers'), ps = n('paternalSisters');
    var mb = n('maternalBrothers'), ms = n('maternalSisters');
    var nephF = n('nephewsFull'), nephP = n('nephewsPaternal');
    var uncF = n('unclesFull'), uncP = n('unclesPaternal'), cousF = n('cousinsFull');

    var notes = [], warnings = [];
    var heirs = []; // {key,name,count,fard,asaba,basis[],why[],ev[],subs[]}
    function H(key, name, count) {
      var h = { key: key, name: name, count: count, fard: ZERO, asaba: ZERO, why: [], ev: [], subs: null };
      heirs.push(h); return h;
    }
    function find(k) { for (var i = 0; i < heirs.length; i++) if (heirs[i].key === k) return heirs[i]; return null; }
    function addEv(h) { for (var i = 1; i < arguments.length; i++) if (h.ev.indexOf(arguments[i]) < 0) h.ev.push(arguments[i]); }

    var desc = sons + dau + ss + sd > 0;
    var maleDesc = sons + ss > 0;
    var femaleDescPresent = (dau + sd) > 0;
    var gf = gfIn && !father;
    if (gfIn && father) notes.push('الجد محجوب بالأب (م 9 و25 من القانون).');
    var sibsAll = fb + fs + pb + ps + mb + ms;

    // ---- eligibility of siblings ----
    var mat = (mb + ms) > 0 && !father && !gf && !desc;
    var fbA = fb > 0 && !father && !maleDesc;
    var fsA = fs > 0 && !father && !maleDesc;
    var pbA = pb > 0 && !father && !maleDesc && fb === 0 && !(fs > 0 && femaleDescPresent);
    var psA = ps > 0 && !father && !maleDesc && fb === 0 && !(fs > 0 && femaleDescPresent) && !(fs >= 2 && pb === 0);
    var sibCase = gf && (fbA || fsA || pbA || psA);

    // ---- fards ----
    var estateFards = ZERO; // for informational use
    var husbandShare = null;
    if (spouseN > 0) {
      var sp = sex === 'm' ? H('wife', spouseN > 1 ? 'الزوجات' : 'الزوجة', spouseN) : H('husband', 'الزوج', 1);
      if (sex === 'm') {
        sp.fard = desc ? fr(1, 8) : fr(1, 4);
        sp.why.push(desc ? 'الثمن لوجود الفرع الوارث' : 'الربع لعدم وجود فرع وارث');
        addEv(sp, 'q4_12_wife', 'law_11');
        if (spouseN > 1) sp.subs = [{ label: 'لكل زوجة', count: spouseN, frac: div(sp.fard, fr(spouseN)) }];
      } else {
        sp.fard = desc ? fr(1, 4) : fr(1, 2);
        sp.why.push(desc ? 'الربع لوجود الفرع الوارث' : 'النصف لعدم وجود فرع وارث');
        addEv(sp, 'q4_12_husband', 'law_11');
      }
      husbandShare = sp.fard;
    }
    if (mother) {
      var m = H('mother', 'الأم', 1);
      if (desc) { m.fard = fr(1, 6); m.why.push('السدس لوجود الفرع الوارث'); addEv(m, 'q4_11_parents', 'law_14'); }
      else if (sibsAll >= 2) { m.fard = fr(1, 6); m.why.push('السدس لوجود اثنين أو أكثر من الإخوة والأخوات'); addEv(m, 'q4_11_mother_sixth', 'law_14'); if (father) addEv(m, 'f_14045'); }
      else if (spouseN > 0 && father) {
        m.fard = div(sub(ONE, husbandShare), fr(3)); m.why.push('ثلث الباقي بعد فرض الزوج/الزوجة (الأم مع أحد الزوجين والأب فقط)'); addEv(m, 'law_14', 'q4_11_mother_third');
      } else { m.fard = fr(1, 3); m.why.push('الثلث لعدم الفرع الوارث وعدم تعدد الإخوة'); addEv(m, 'q4_11_mother_third', 'law_14'); }
    }
    // grandmothers
    var gmAct = [];
    if (gmM && !mother) gmAct.push('أم الأم');
    if (gmP && !mother && !father) gmAct.push('أم الأب');
    if (gmM && mother) notes.push('أم الأم محجوبة بالأم (م 25).');
    if (gmP && (mother || father)) notes.push('أم الأب محجوبة ' + (mother ? 'بالأم' : 'بالأب') + ' (م 25).');
    if (gmAct.length) {
      var g = H('grandmothers', gmAct.length > 1 ? 'الجدتان' : (gmAct[0] === 'أم الأم' ? 'الجدة (أم الأم)' : 'الجدة (أم الأب)'), gmAct.length);
      g.fard = fr(1, 6); g.why.push('السدس للجدة أو الجدات بالتساوي'); addEv(g, 'h_abudawud_2895', 'law_14', 'f_14595');
      if (gmAct.length > 1) g.subs = [{ label: 'لكل جدة', count: 2, frac: fr(1, 12) }];
    }
    // father fard
    if (father) {
      var f = H('father', 'الأب', 1);
      if (desc) { f.fard = fr(1, 6); f.why.push('السدس فرضاً لوجود الفرع الوارث'); addEv(f, 'q4_11_parents', 'law_9'); }
    }
    // grandfather acting as father (no active siblings)
    if (gf && !sibCase) {
      var gg = H('grandfather', 'الجد (أبو الأب)', 1);
      if (desc) { gg.fard = fr(1, 6); gg.why.push('السدس فرضاً لوجود الفرع الوارث'); addEv(gg, 'law_9', 'law_21'); }
    }
    // daughters
    var dFard = null;
    if (dau > 0) {
      var d = H('daughters', dau > 1 ? 'البنات' : 'البنت', dau);
      if (sons === 0) {
        d.fard = dau === 1 ? fr(1, 2) : fr(2, 3);
        d.why.push(dau === 1 ? 'النصف للواحدة' : 'الثلثان للاثنتين فأكثر');
        addEv(d, 'q4_11_daughters', 'law_12');
        if (dau > 1) { addEv(d, 'h_abudawud_2891'); d.subs = [{ label: 'لكل بنت', count: dau, frac: div(d.fard, fr(dau)) }]; }
      }
    }
    // son's daughters
    var sdAsabaWithSS = false;
    if (sd > 0 && sons === 0) {
      var s2 = H('sonsDaughters', sd > 1 ? 'بنات الابن' : 'بنت الابن', sd);
      if (ss > 0) { sdAsabaWithSS = true; }
      else if (dau === 0) { s2.fard = sd === 1 ? fr(1, 2) : fr(2, 3); s2.why.push(sd === 1 ? 'النصف للواحدة (لعدم البنت)' : 'الثلثان للاثنتين فأكثر (لعدم البنت)'); addEv(s2, 'q4_11_daughters', 'law_12'); }
      else if (dau === 1) { s2.fard = fr(1, 6); s2.why.push('السدس تكملة الثلثين مع البنت'); addEv(s2, 'h_bukhari_6736', 'law_12'); }
      else { s2.why.push('محجوبة ببنتين فأكثر ما لم يكن معها ابن ابن يعصّبها'); addEv(s2, 'law_27_29'); }
      if (!sdAsabaWithSS && sd > 1 && !isZero(s2.fard)) s2.subs = [{ label: 'لكل بنت ابن', count: sd, frac: div(s2.fard, fr(sd)) }];
    }
    if (sd > 0 && sons > 0) notes.push('بنات الابن محجوبات بالابن (م 27).');
    if (ss > 0 && sons > 0) notes.push('أبناء الابن محجوبون بالابن (م 17 و18).');

    // maternal siblings
    var mFard = null;
    if (mat) {
      var mm = H('maternal', (mb + ms) > 1 ? 'الإخوة والأخوات لأم' : (mb ? 'الأخ لأم' : 'الأخت لأم'), mb + ms);
      mm.fard = (mb + ms) === 1 ? fr(1, 6) : fr(1, 3);
      mm.why.push((mb + ms) === 1 ? 'السدس للواحد' : 'الثلث للاثنين فأكثر، ذكورهم وإناثهم سواء');
      addEv(mm, 'q4_12_maternal', 'law_10');
      if ((mb + ms) > 1) mm.subs = [{ label: 'لكل واحد', count: mb + ms, frac: div(mm.fard, fr(mb + ms)) }];
    } else if (mb + ms > 0) {
      notes.push('الإخوة والأخوات لأم محجوبون ' + (father ? 'بالأب' : gf ? 'بالجد' : 'بوجود الفرع الوارث') + ' (م 26).');
    }

    // siblings' fard (not in grandfather case)
    var fsFard = false, psFard = false;
    if (!sibCase) {
      if (fsA && fb === 0 && !femaleDescPresent) {
        var sh = H('fullSisters', fs > 1 ? 'الأخوات الشقيقات' : 'الأخت الشقيقة', fs);
        sh.fard = fs === 1 ? fr(1, 2) : fr(2, 3);
        sh.why.push(fs === 1 ? 'النصف للواحدة' : 'الثلثان للاثنتين فأكثر'); addEv(sh, 'q4_176_sisters', 'q4_176_two_sisters', 'law_13');
        if (fs > 1) sh.subs = [{ label: 'لكل أخت', count: fs, frac: div(sh.fard, fr(fs)) }];
        fsFard = true;
      }
      if (psA && pb === 0 && !femaleDescPresent) {
        var ph = H('paternalSisters', ps > 1 ? 'الأخوات لأب' : 'الأخت لأب', ps);
        if (fs === 0) { ph.fard = ps === 1 ? fr(1, 2) : fr(2, 3); ph.why.push(ps === 1 ? 'النصف للواحدة (لعدم الأخت الشقيقة)' : 'الثلثان للاثنتين فأكثر (لعدم الأخت الشقيقة)'); addEv(ph, 'q4_176_sisters', 'law_13'); }
        else if (fs === 1) { ph.fard = fr(1, 6); ph.why.push('السدس تكملة الثلثين مع الأخت الشقيقة'); addEv(ph, 'law_13'); }
        if (ps > 1 && !isZero(ph.fard)) ph.subs = [{ label: 'لكل أخت', count: ps, frac: div(ph.fard, fr(ps)) }];
        psFard = true;
      }
    }

    // ---- sum of fards, awl ----
    var gfFardForced = false;
    var S = ZERO; heirs.forEach(function (h) { S = add(S, h.fard); });
    var R = cmp(S, ONE) < 0 ? sub(ONE, S) : ZERO;
    var flags = { awl: false, radd: false };

    // grandfather with siblings (Art. 22)
    var sibResult = null;
    if (sibCase) {
      var G = H('grandfather', 'الجد (أبو الأب)', 1);
      var units = (fbA ? 2 * fb : 0) + (fsA ? fs : 0) + (pbA ? 2 * pb : 0) + (psA ? ps : 0);
      var mq = mul(R, fr(2, 2 + units)), third = div(R, fr(3)), sixth = fr(1, 6);
      var share, how;
      if (cmp(R, sixth) < 0) { // remaining < 1/6 -> sixth as fard, estate over-subscribed (awl)
        G.fard = sixth; G.why.push('السدس فرضاً لأن الباقي بعد أصحاب الفروض أقل من السدس (م 22)'); how = 'fard'; share = ZERO;
        S = add(S, sixth); R = ZERO;
      } else {
        share = max(mq, max(third, sixth));
        if (cmp(share, sixth) === 0 && cmp(mq, sixth) < 0 && cmp(third, sixth) < 0) { G.fard = sixth; G.why.push('السدس فرضاً لأنه أحظّ له من المقاسمة (م 22)'); how = 'fard'; }
        else if (cmp(share, mq) === 0) { G.asaba = share; G.why.push('يقاسم الإخوة كأخ (م 22)'); how = 'mq'; }
        else if (cmp(share, third) === 0 && !isZero(S)) { G.asaba = share; G.why.push('ثلث الباقي بعد أصحاب الفروض لأنه أحظّ له من المقاسمة (م 22)'); how = 'third'; }
        else if (cmp(share, third) === 0) { G.asaba = share; G.why.push('ثلث التركة لأنه أحظّ له من المقاسمة (م 22)'); how = 'third'; }
        else { G.fard = sixth; G.why.push('السدس فرضاً (م 22)'); how = 'fard'; }
        if (how === 'fard') { S = add(S, sixth); R = sub(R, sixth); if (cmp(R, ZERO) < 0) R = ZERO; share = ZERO; }
        else { R = sub(R, share); }
      }
      addEv(G, 'law_22', 'h_bukhari_6732', 'h_bukhari_6738');
      // pool for siblings
      var pool = R;
      var rest = pool;
      function give(key, name, cnt, gender, cap) {
        // gender: {m: males, f: females}; share 2:1
        var take = cap ? min(rest, cap) : rest;
        if (isZero(take)) return ZERO;
        var h = H(key, name, gender.m + gender.f);
        h.asaba = take; rest = sub(rest, take);
        var u = 2 * gender.m + gender.f;
        h.subs = [];
        if (gender.m) h.subs.push({ label: 'لكل ' + (key === 'fullSibs' ? 'أخ شقيق' : 'أخ لأب'), count: gender.m, frac: mul(div(take, fr(u)), fr(2)) });
        if (gender.f) h.subs.push({ label: 'لكل ' + (key === 'fullSibs' ? 'أخت شقيقة' : 'أخت لأب'), count: gender.f, frac: div(take, fr(u)) });
        return take;
      }
      var fullNames = (fbA && fsA) ? 'الإخوة والأخوات الأشقاء' : fbA ? 'الإخوة الأشقاء' : 'الأخوات الشقيقات';
      var fullCap = null;
      if (fbA) fullCap = null;
      else if (fsA && femaleDescPresent) fullCap = null;
      else if (fsA) fullCap = fs === 1 ? fr(1, 2) : fr(2, 3);
      if (fbA || fsA) {
        var tk = give('fullSibs', fullNames, fb + fs, { m: fbA ? fb : 0, f: fsA ? fs : 0 }, fullCap);
        var hh = find('fullSibs'); if (hh) { hh.why.push(fbA ? 'للذكر مثل حظ الأنثيين فيما بقي بعد الجد' : (femaleDescPresent ? 'الباقي عصبة مع البنات (م 20)' : 'نصيبهن من الباقي بعد الجد')); addEv(hh, 'q4_176_two_sisters', 'law_19', 'law_20', 'law_22'); }
      }
      if ((pbA || psA) && !isZero(rest)) {
        var pcap = null;
        if (!pbA) { if (fsA && fs === 1 && !femaleDescPresent) pcap = fr(1, 6); else if (fsA && fs >= 2 && !femaleDescPresent) pcap = ZERO; else if (!fsA && !femaleDescPresent) pcap = ps === 1 ? fr(1, 2) : fr(2, 3); }
        if (!(pcap && isZero(pcap))) {
          give('paternalSibs', pbA && psA ? 'الإخوة والأخوات لأب' : pbA ? 'الإخوة لأب' : 'الأخوات لأب', pb + ps, { m: pbA ? pb : 0, f: psA ? ps : 0 }, pcap);
          var ph2 = find('paternalSibs'); if (ph2) { ph2.why.push('ما بقي بعد الجد والأشقاء'); addEv(ph2, 'law_22', 'law_19'); }
        }
      }
      if (!isZero(rest)) { // leftover goes back to the grandfather as asaba
        G.asaba = add(G.asaba, rest); G.why.push('ويأخذ ما بقي بالتعصيب'); rest = ZERO;
      }
      R = ZERO;
      if ((fb > 0 && !fbA) || false) {}
      if (pb > 0 && !pbA) notes.push('الإخوة لأب محجوبون بالأخ الشقيق أو بالأخت الشقيقة العصبة مع البنات، فلا يُعتدّ بهم في المقاسمة (آخر م 22).');
      if (ps > 0 && !psA) notes.push('الأخوات لأب محجوبات فلا يُعتدّ بهن في المقاسمة (م 22 و29).');
      if (mb + ms > 0) {}
    }

    // awl
    S = ZERO; heirs.forEach(function (h) { S = add(S, h.fard); });
    var awl = cmp(S, ONE) > 0;
    // if grandfather-sib case took asaba plus fards > 1 cannot happen since R>=0
    if (awl) {
      heirs.forEach(function (h) { h.fard = div(h.fard, S); h.asaba = div(h.asaba, S); if (h.subs) h.subs.forEach(function (s) { s.frac = div(s.frac, S); }); });
      flags.awl = true;
      notes.push('زادت الفروض على التركة فطُبّق العول: تُخفَّض الأنصبة بنسبة واحدة (م 15). مجموع الفروض قبل العول = ' + txt(S) + '.');
      var af = find('daughters') || find('mother');
    }
    R = cmp(S, ONE) < 0 ? sub(ONE, S) : ZERO;
    // asaba already assigned in sibCase
    if (sibCase) R = ZERO;

    // Mushtaraka (Art. 10 second case)
    var musharaka = false;
    if (!sibCase && mat && (mb + ms) >= 2 && fbA && isZero(R) && !awl) {
      musharaka = true;
      var mh = find('maternal');
      var all = mb + ms + fb + fs;
      var each = div(mh.fard, fr(mb + ms));
      mh.fard = mul(each, fr(mb + ms));
      // everybody shares the third equally
      var third3 = fr(1, 3);
      mh.fard = div(mul(third3, fr(mb + ms)), fr(all));
      mh.subs = [{ label: 'لكل واحد (المشتركة)', count: mb + ms, frac: div(third3, fr(all)) }];
      mh.why = ['الثلث بين الإخوة والأخوات لأم والإخوة الأشقاء بالتساوي (المسألة المشتركة، م 10)'];
      mh.count = mb + ms;
      var fh = H('fullSibs', fs > 0 ? 'الإخوة والأخوات الأشقاء' : 'الإخوة الأشقاء', fb + fs);
      fh.fard = div(mul(third3, fr(fb + fs)), fr(all)); fh.why.push('يشاركون أولاد الأم في الثلث لأن الفروض استغرقت التركة (م 10)');
      fh.subs = [{ label: 'لكل واحد (المشتركة)', count: fb + fs, frac: div(third3, fr(all)) }];
      addEv(fh, 'law_10'); addEv(mh, 'law_10');
      R = ZERO;
      notes.push('مسألة مشتركة: استغرقت الفروض التركة، فيشارك الإخوة الأشقاء الإخوة لأم في الثلث بالتساوي (م 10).');
    }

    // asaba waterfall (non-grandfather-sibling case)
    var asabaTaken = sibCase || musharaka;
    if (!asabaTaken && !isZero(R)) {
      if (sons > 0) {
        var dh = find('daughters'); var sonsHeir = H('sons', sons > 1 ? 'الأبناء' : 'الابن', sons);
        var uu = 2 * sons + dau;
        // children share the remainder 2:1; daughters displayed separately
        sonsHeir.asaba = mul(R, fr(2 * sons, uu)); sonsHeir.why.push('الباقي تعصيباً: للذكر مثل حظ الأنثيين'); addEv(sonsHeir, 'q4_11_children', 'law_17_18', 'law_19', 'h_bukhari_6732');
        if (sons > 1) sonsHeir.subs = [{ label: 'لكل ابن', count: sons, frac: mul(div(R, fr(uu)), fr(2)) }];
        if (dau > 0) {
          if (!dh) dh = H('daughters', dau > 1 ? 'البنات' : 'البنت', dau);
          dh.asaba = mul(R, fr(dau, uu)); dh.why.push('عصبة بأخيها: للذكر مثل حظ الأنثيين'); addEv(dh, 'q4_11_children', 'law_19');
          dh.subs = dau > 1 ? [{ label: 'لكل بنت', count: dau, frac: div(R, fr(uu)) }] : null;
        }
        // father/mother fards remain; father gets no extra
        R = ZERO; asabaTaken = true;
      } else if (ss > 0) {
        var ssH = H('sonsSons', ss > 1 ? 'أبناء الابن' : 'ابن الابن', ss);
        var u3 = 2 * ss + sd;
        ssH.asaba = mul(R, fr(2 * ss, u3)); ssH.why.push('الباقي تعصيباً لأنهم أقرب العصبات (م 17) ويعصّبون بنات الابن'); addEv(ssH, 'law_17_18', 'law_19', 'h_bukhari_6732');
        if (ss > 1) ssH.subs = [{ label: 'لكل ابن ابن', count: ss, frac: mul(div(R, fr(u3)), fr(2)) }];
        if (sd > 0) {
          var sdH = find('sonsDaughters') || H('sonsDaughters', sd > 1 ? 'بنات الابن' : 'بنت الابن', sd);
          sdH.asaba = mul(R, fr(sd, u3)); sdH.why.push('عصبة بأخيها ابن الابن: للذكر مثل حظ الأنثيين'); addEv(sdH, 'law_19');
          sdH.subs = sd > 1 ? [{ label: 'لكل بنت ابن', count: sd, frac: div(R, fr(u3)) }] : null;
        }
        R = ZERO; asabaTaken = true;
      } else if (father) {
        var fh2 = find('father');
        fh2.asaba = R;
        fh2.why.push(desc ? 'ثم الباقي تعصيباً (م 21)' : 'الباقي تعصيباً لعدم وجود فرع وارث');
        addEv(fh2, 'h_bukhari_6732', 'law_17_18', 'law_21', 'f_14045', 'f_14595'); R = ZERO; asabaTaken = true;
      } else if (gf && !sibCase) {
        var gh = find('grandfather');
        gh.asaba = R; gh.why.push(desc ? 'ثم الباقي تعصيباً (م 21)' : 'الباقي تعصيباً لعدم وجود فرع وارث'); addEv(gh, 'h_bukhari_6732', 'law_17_18'); R = ZERO; asabaTaken = true;
      } else if (fbA) {
        var tot = 2 * fb + (fsA ? fs : 0);
        var fh3 = H('fullSibs', fsA ? 'الإخوة والأخوات الأشقاء' : 'الإخوة الأشقاء', fb + (fsA ? fs : 0));
        fh3.asaba = R; fh3.why.push('الباقي تعصيباً' + (fsA ? '، للذكر مثل حظ الأنثيين' : '')); addEv(fh3, 'law_17_18', 'law_19', 'q4_176_two_sisters', 'f_17317');
        fh3.subs = [{ label: 'لكل أخ شقيق', count: fb, frac: mul(div(R, fr(tot)), fr(2)) }];
        if (fsA) fh3.subs.push({ label: 'لكل أخت شقيقة', count: fs, frac: div(R, fr(tot)) });
        R = ZERO; asabaTaken = true;
      } else if (fsA && femaleDescPresent) {
        var fh4 = H('fullSisters', fs > 1 ? 'الأخوات الشقيقات' : 'الأخت الشقيقة', fs);
        fh4.asaba = R; fh4.why.push('الباقي عصبة مع البنات أو بنات الابن (م 20)'); addEv(fh4, 'h_bukhari_6736', 'law_20', 'f_12380');
        if (fs > 1) fh4.subs = [{ label: 'لكل أخت', count: fs, frac: div(R, fr(fs)) }];
        R = ZERO; asabaTaken = true;
      } else if (pbA) {
        var tot2 = 2 * pb + (psA ? ps : 0);
        var ph3 = H('paternalSibs', psA ? 'الإخوة والأخوات لأب' : 'الإخوة لأب', pb + (psA ? ps : 0));
        ph3.asaba = R; ph3.why.push('الباقي تعصيباً' + (psA ? '، للذكر مثل حظ الأنثيين' : '')); addEv(ph3, 'law_17_18', 'law_19', 'q4_176_two_sisters');
        ph3.subs = [{ label: 'لكل أخ لأب', count: pb, frac: mul(div(R, fr(tot2)), fr(2)) }];
        if (psA) ph3.subs.push({ label: 'لكل أخت لأب', count: ps, frac: div(R, fr(tot2)) });
        R = ZERO; asabaTaken = true;
      } else if (psA && femaleDescPresent && fs === 0) {
        var ph4 = H('paternalSisters', ps > 1 ? 'الأخوات لأب' : 'الأخت لأب', ps);
        ph4.asaba = R; ph4.why.push('الباقي عصبة مع البنات أو بنات الابن (م 20)'); addEv(ph4, 'law_20', 'h_bukhari_6736');
        if (ps > 1) ph4.subs = [{ label: 'لكل أخت', count: ps, frac: div(R, fr(ps)) }];
        R = ZERO; asabaTaken = true;
      } else if (nephF > 0) {
        var nh = H('nephewsFull', nephF > 1 ? 'أبناء الأخ الشقيق' : 'ابن الأخ الشقيق', nephF);
        nh.asaba = R; nh.why.push('الباقي تعصيباً (جهة الإخوة، م 17)'); addEv(nh, 'law_17_18', 'h_bukhari_6732', 'f_17317', 'f_11269');
        if (nephF > 1) nh.subs = [{ label: 'لكل ابن أخ', count: nephF, frac: div(R, fr(nephF)) }];
        R = ZERO; asabaTaken = true;
      } else if (nephP > 0) {
        var nh2 = H('nephewsPaternal', nephP > 1 ? 'أبناء الأخ لأب' : 'ابن الأخ لأب', nephP);
        nh2.asaba = R; nh2.why.push('الباقي تعصيباً (جهة الإخوة، م 17)'); addEv(nh2, 'law_17_18', 'h_bukhari_6732', 'f_13984');
        if (nephP > 1) nh2.subs = [{ label: 'لكل ابن أخ', count: nephP, frac: div(R, fr(nephP)) }];
        R = ZERO; asabaTaken = true;
      } else if (uncF > 0) {
        var uh = H('unclesFull', uncF > 1 ? 'الأعمام الأشقاء (أعمام الميت)' : 'العم الشقيق', uncF);
        uh.asaba = R; uh.why.push('الباقي تعصيباً (جهة العمومة، م 17)'); addEv(uh, 'law_17_18', 'h_bukhari_6732');
        if (uncF > 1) uh.subs = [{ label: 'لكل عم', count: uncF, frac: div(R, fr(uncF)) }];
        R = ZERO; asabaTaken = true;
      } else if (uncP > 0) {
        var uh2 = H('unclesPaternal', uncP > 1 ? 'الأعمام لأب' : 'العم لأب', uncP);
        uh2.asaba = R; uh2.why.push('الباقي تعصيباً (جهة العمومة، م 17)'); addEv(uh2, 'law_17_18', 'h_bukhari_6732');
        if (uncP > 1) uh2.subs = [{ label: 'لكل عم', count: uncP, frac: div(R, fr(uncP)) }];
        R = ZERO; asabaTaken = true;
      } else if (cousF > 0) {
        var ch = H('cousinsFull', cousF > 1 ? 'أبناء العم الشقيق' : 'ابن العم الشقيق', cousF);
        ch.asaba = R; ch.why.push('الباقي تعصيباً (جهة العمومة، م 17)'); addEv(ch, 'law_17_18', 'h_bukhari_6732', 'f_11269');
        if (cousF > 1) ch.subs = [{ label: 'لكل ابن عم', count: cousF, frac: div(R, fr(cousF)) }];
        R = ZERO; asabaTaken = true;
      }
    }

    // radd (Art. 30)
    if (!isZero(R)) {
      var nonSpouse = heirs.filter(function (h) { return h.key !== 'wife' && h.key !== 'husband' && cmp(h.fard, ZERO) > 0; });
      if (nonSpouse.length) {
        var tot3 = ZERO; nonSpouse.forEach(function (h) { tot3 = add(tot3, h.fard); });
        nonSpouse.forEach(function (h) {
          var extra = mul(R, div(h.fard, tot3));
          h.fard = add(h.fard, extra); h.why.push('+ الرد (م 30)'); addEv(h, 'law_30');
          if (h.subs) { h.subs.forEach(function (s) { s.frac = mul(s.frac, div(h.fard, sub(h.fard, extra))); }); }
        });
        flags.radd = true;
        notes.push('بقي من التركة جزء بعد الفروض ولا يوجد عاصب، فرُدّ على أصحاب الفروض غير الزوجين بنسبة فروضهم (م 30).');
        warnings.push('لو في ذوو أرحام (زي أولاد البنات أو الأخوال والعمات) هما بيسبقوا الزوج في الرد لكن بعد أصحاب الفروض النسبيين.');
      } else if (spouseN > 0) {
        var spH = find('wife') || find('husband');
        spH.fard = add(spH.fard, R); spH.why.push('+ الرد على الزوج/الزوجة لعدم وجود وارث آخر (م 30)'); addEv(spH, 'law_30');
        if (spH.subs) spH.subs[0].frac = div(spH.fard, fr(spH.count));
        flags.radd = true;
        warnings.push('الرد على أحد الزوجين مشروط بعدم وجود ذوي أرحام (أولاد البنات، الأخوال، العمات... إلخ)؛ لو في أي منهم يتغير التوزيع، اسأل دار الإفتاء.');
      } else {
        warnings.push('لا يوجد وارث من المدخلين. التركة تؤول لذوي الأرحام إن وُجدوا، وإلا فللخزانة العامة (م 4 و31).');
      }
    }

    // validate the sum
    var total = ZERO; heirs.forEach(function (h) { total = add(total, add(h.fard, h.asaba)); });
    var out = [];
    heirs.forEach(function (h) {
      var sh = add(h.fard, h.asaba);
      if (isZero(sh)) return;
      var basis = !isZero(h.fard) && !isZero(h.asaba) ? 'both' : !isZero(h.fard) ? 'fard' : 'asaba';
      out.push({ key: h.key, name: h.name, count: h.count, share: sh, shareText: txt(sh), percent: num(sh) * 100, basis: basis, why: h.why, evidence: h.ev, subs: h.subs });
    });
    // blocked list for display
    var blocked = [];
    function blk(cond, name, reason) { if (cond) blocked.push({ name: name, reason: reason }); }
    blk(fb > 0 && !fbA, 'الإخوة الأشقاء', father ? 'محجوبون بالأب' : 'محجوبون بالابن أو ابن الابن');
    blk(fs > 0 && !fsA, 'الأخوات الشقيقات', father ? 'محجوبات بالأب' : 'محجوبات بالابن أو ابن الابن');
    blk(pb > 0 && !pbA && !sibCase, 'الإخوة لأب', 'محجوبون (بالأب أو الابن أو الأخ الشقيق أو الأخت الشقيقة العصبة مع البنات)');
    blk(ps > 0 && !psA && !sibCase, 'الأخوات لأب', 'محجوبات (بالأب أو الابن أو الأخ الشقيق أو أختين شقيقتين أو أخت شقيقة عصبة مع البنات)');
    var inheritedKeys = out.map(function (o) { return o.key; });
    function chk(key, cond, name, reason) { if (cond && inheritedKeys.indexOf(key) < 0) blocked.push({ name: name, reason: reason }); }
    if ((fsA && !find('fullSisters') && !find('fullSibs')) ) blocked.push({ name: 'الأخوات الشقيقات', reason: 'لم يبق لهن شيء بعد الفروض' });
    if (fbA && !find('fullSibs')) blocked.push({ name: 'الإخوة الأشقاء', reason: 'لم يبق لهم شيء بعد الفروض' });
    chk('nephewsFull', nephF > 0, 'أبناء الأخ الشقيق', 'محجوبون بعاصب أقرب (الأب أو الجد أو الابن أو الإخوة أو الأخوات العصبة مع البنات)');
    chk('nephewsPaternal', nephP > 0, 'أبناء الأخ لأب', 'محجوبون بعاصب أقرب أو أقوى');
    chk('unclesFull', uncF > 0, 'الأعمام الأشقاء', 'محجوبون بعاصب أقرب');
    chk('unclesPaternal', uncP > 0, 'الأعمام لأب', 'محجوبون بعاصب أقرب أو أقوى');
    chk('cousinsFull', cousF > 0, 'أبناء العم الشقيق', 'محجوبون بعاصب أقرب');
    chk('sonsSons', ss > 0 && sons === 0, 'أبناء الابن', 'لم يبق لهم شيء');
    if (ss > 0 && sons > 0) blocked.push({ name: 'أبناء الابن', reason: 'محجوبون بالابن' });
    if (sd > 0 && sons > 0) blocked.push({ name: 'بنات الابن', reason: 'محجوبات بالابن' });
    if (gmM && mother) blocked.push({ name: 'أم الأم', reason: 'محجوبة بالأم' });
    if (gmP && (mother || father)) blocked.push({ name: 'أم الأب', reason: mother ? 'محجوبة بالأم' : 'محجوبة بالأب' });
    if (gfIn && father) blocked.push({ name: 'الجد', reason: 'محجوب بالأب' });
    if (mb + ms > 0 && !mat) blocked.push({ name: 'الإخوة والأخوات لأم', reason: father ? 'محجوبون بالأب' : gf ? 'محجوبون بالجد' : 'محجوبون بالفرع الوارث' });

    // warnings
    if (gf && sibCase) warnings.push('خلاف المذاهب: عند أبي حنيفة الجد يحجب الإخوة كالأب، وعند الصاحبين والجمهور (ومنه القانون المصري م 22) يرث الإخوة معه. الحاسبة تتبع القانون المصري.');
    if (mother && (sibsAll >= 2) && (father || desc)) notes.push('الإخوة المحجوبون بالأب أو الفرع الوارث ما زالوا يُنقصون الأم من الثلث إلى السدس.');
    warnings.push('لا تشمل الحاسبة: أولاد البنات وذوي الأرحام عموماً (الأخوال، العمات...)، والحمل، والمفقود، والخنثى، وموانع الإرث (القتل واختلاف الدين)، والعصبة السببية.');
    if (desc === false) {}
    warnings.push('الوصية الواجبة: لو أحد أبناء المتوفى مات في حياته وترك أولاداً، يستحق أولاده وصية واجبة بقدر نصيب أبيهم في حدود الثلث (قانون الوصية م 76) وتُخرج قبل القسمة. الحاسبة لا تحسبها.');

    var evIds = [];
    out.forEach(function (o) { o.evidence.forEach(function (e) { if (evIds.indexOf(e) < 0) evIds.push(e); }); });
    ['law_4'].forEach(function (e) { evIds.push(e); });
    return { heirs: out, blocked: blocked, notes: notes, warnings: warnings, awl: flags.awl, radd: flags.radd, musharaka: musharaka, total: total, totalOk: cmp(total, ONE) === 0, evidenceIds: evIds };
  }

  var api = { compute: compute, frac: { fr: fr, add: add, sub: sub, mul: mul, div: div, txt: txt, num: num } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.InhEngine = api;
})(typeof window !== 'undefined' ? window : this);

// UI glue for the inheritance panel. Needs engine.js + evidence.js loaded first, and the page helpers val(), show(), money().
var INH_FIELDS = ['spouse','father','mother','grandfather','grandmotherM','grandmotherP','sons','daughters','sonsSons','sonsDaughters','fullBrothers','fullSisters','paternalBrothers','paternalSisters','maternalBrothers','maternalSisters','nephewsFull','nephewsPaternal','unclesFull','unclesPaternal','cousinsFull'];
var INH_TYPE_LABEL = { quran: 'قرآن', hadith: 'سنة', law: 'القانون', fatwa: 'فتوى' };
function inhSexChanged(){
  var f = document.getElementById('inh-sex').value === 'f';
  var sel = document.getElementById('inh-spouse');
  document.getElementById('inh-spouse-label').textContent = f ? 'الزوج حي؟' : 'عدد الزوجات';
  var opts = f ? [['0','لا'],['1','نعم']] : [['0','بدون زوجة'],['1','1'],['2','2'],['3','3'],['4','4']];
  sel.innerHTML = '';
  opts.forEach(function(o){ var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; sel.appendChild(op); });
}
function inhEsc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function inhBasis(b){ return b === 'fard' ? 'فرض' : b === 'asaba' ? 'تعصيب' : 'فرض وتعصيب'; }
function inhEvidenceHtml(ids){
  var E = InhEvidence.EVIDENCE, out = '';
  ids.forEach(function(id){
    var e = E[id]; if (!e) return;
    var summary = (e.type === 'law' || e.type === 'fatwa');
    out += '<li><span class="inh-tag inh-' + e.type + '">' + INH_TYPE_LABEL[e.type] + '</span> <a href="' + inhEsc(e.url) + '" rel="noopener" target="_blank">' + inhEsc(e.ref) + '</a><br><span class="inh-q">' + (summary ? 'ملخص: ' : '') + (e.type === 'quran' ? '﴿' + inhEsc(e.text) + '﴾' : inhEsc(e.text)) + '</span></li>';
  });
  return out ? '<details class="inh-ev"><summary>الدليل</summary><ul>' + out + '</ul></details>' : '';
}
function calcInheritance(){
  var estate = val('inh-estate');
  if (estate <= 0){ show('inh-result','<p class="warn">أدخل قيمة التركة.</p>'); return; }
  var inp = { sex: document.getElementById('inh-sex').value };
  INH_FIELDS.forEach(function(k){ inp[k] = val('inh-' + k); });
  var r = InhEngine.compute(inp);
  var html = '';
  if (!r.heirs.length){
    html += '<p class="warn">لا يوجد وارث من المدخلين.</p>';
  } else {
    html += '<table><tr><th>الوارث</th><th>النصيب</th><th>النسبة</th><th>من التركة</th></tr>';
    var total = 0;
    r.heirs.forEach(function(h){
      var amount = estate * h.share[0] / h.share[1]; total += amount;
      html += '<tr><td>' + inhEsc(h.name) + (h.count > 1 ? ' (' + h.count + ')' : '') + '<br><span class="inh-q">' + inhBasis(h.basis) + '</span></td><td><span class="num">' + h.shareText + '</span></td><td><span class="num">' + h.percent.toFixed(2) + '%</span></td><td>' + money(amount) + '</td></tr>';
      var det = h.why.length ? '<div class="note" style="margin:0">' + h.why.map(inhEsc).join(' · ') + '</div>' : '';
      var subs = '';
      if (h.subs) subs = h.subs.map(function(s){ return inhEsc(s.label) + ': ' + money(estate * s.frac[0] / s.frac[1]); }).join(' · ');
      html += '<tr class="inh-detail"><td colspan="4">' + det + (subs ? '<div class="note" style="margin:4px 0 0">' + subs + '</div>' : '') + inhEvidenceHtml(h.evidence) + '</td></tr>';
    });
    html += '<tr><th>الإجمالي</th><th></th><th></th><th>' + money(total) + '</th></tr></table>';
  }
  if (r.blocked.length){
    html += '<p class="note"><strong>محجوبون ولا يرثون:</strong> ' + r.blocked.map(function(b){ return inhEsc(b.name) + ' (' + inhEsc(b.reason) + ')'; }).join('، ') + '</p>';
  }
  r.notes.forEach(function(n){ html += '<p class="note">' + inhEsc(n) + '</p>'; });
  r.warnings.forEach(function(w){ html += '<p class="note warn">' + inhEsc(w) + '</p>'; });
  html += '<details class="inh-ev"><summary>أدلة عامة: ترتيب العصبات وتأدية التركة</summary><ul>' + (function(){ var E = InhEvidence.EVIDENCE; return ['h_bukhari_6732','law_17_18','law_4'].map(function(id){ var e = E[id]; return '<li><span class="inh-tag inh-' + e.type + '">' + INH_TYPE_LABEL[e.type] + '</span> <a href="' + inhEsc(e.url) + '" rel="noopener" target="_blank">' + inhEsc(e.ref) + '</a><br><span class="inh-q">' + inhEsc(e.text) + '</span></li>'; }).join(''); })() + '</ul></details>';
  show('inh-result', html);
}

// ---------- 17) صافي عائد الوديعة ----------
function calcDeposit(){
  var P = val('dep-principal'), rate = val('dep-rate');
  var type = document.getElementById('dep-type').value;
  if (P <= 0){ show('dep-result','<p class="warn">أدخل المبلغ.</p>'); return; }
  var gross = P * rate / 100;
  var taxRate = type === 'tbill' ? 0.20 : 0;
  var tax = gross * taxRate;
  var net = gross - tax;
  var html = '<p>العائد السنوي قبل الضريبة: ' + money(gross) + '</p>';
  if (taxRate > 0){
    html += '<p>الضريبة (20% من العائد): − ' + money(tax) + '</p>';
    html += '<p>صافي العائد السنوي: <span class="big">' + money(net) + '</span> · شهرياً ' + money(net/12) + '</p>';
    html += '<p>السعر الصافي المعادل: <span class="num">' + (rate*0.8).toFixed(2) + '%</span></p>';
  } else {
    html += '<p>عوائد الودائع البنكية للأفراد معفاة — <span class="big">لا ضريبة</span></p>';
    html += '<p>صافي العائد السنوي: <span class="big">' + money(net) + '</span> · شهرياً ' + money(net/12) + '</p>';
  }
  show('dep-result', html);
}

// ---------- 18) التوفير لهدف ----------
function calcGoal(){
  var target = val('goal-target'), cur = val('goal-current'), monthly = val('goal-monthly'), rate = val('goal-rate');
  if (target <= 0 || monthly <= 0){ show('goal-result','<p class="warn">أدخل الهدف والتحويش الشهري.</p>'); return; }
  if (cur >= target){ show('goal-result','<p>مبروك — مدخرك الحالي يغطي الهدف بالفعل.</p>'); return; }
  var r = rate / 100 / 12, balance = cur, months = 0;
  while (balance < target && months < 1200){
    balance = balance * (1 + r) + monthly;
    months++;
  }
  if (months >= 1200){ show('goal-result','<p class="warn">بهذا المعدل لن تصل للهدف خلال 100 سنة — زوّد التحويش.</p>'); return; }
  var years = Math.floor(months/12), rem = months % 12;
  var html = '<p>توصل لهدفك بعد: <span class="big">' + months + ' شهر</span>' + (years > 0 ? ' (' + years + ' سنة و' + rem + ' شهر)' : '') + '</p>';
  html += '<p>إجمالي ما حوشته من جيبك: ' + money(cur + monthly * months) + (rate > 0 ? ' · والباقي جاي من العائد المتراكم' : '') + '</p>';
  html += '<table><tr><th>للوصول في</th><th>المطلوب شهرياً</th></tr>';
  [12, 24, 36, 60].forEach(function(n){
    var need;
    if (r > 0){ need = (target - cur * Math.pow(1+r, n)) * r / (Math.pow(1+r, n) - 1); }
    else { need = (target - cur) / n; }
    if (need > 0){ html += '<tr><td><span class="num">' + n + '</span> شهر</td><td>' + money(need) + '</td></tr>'; }
  });
  html += '</table>';
  show('goal-result', html);
}

// ---------- 19) سعر الذهب الحقيقي ----------
function calcGold(){
  var price = val('gold-price'), grams = val('gold-grams'), making = val('gold-making'), stamp = val('gold-stamp');
  if (price <= 0 || grams <= 0){ show('gold-result','<p class="warn">أدخل سعر الجرام والوزن.</p>'); return; }
  var goldValue = price * grams;
  var makingTotal = making * grams;
  var stampTotal = stamp * grams;
  var vat = (makingTotal + stampTotal) * 0.14;
  var buyTotal = goldValue + makingTotal + stampTotal + vat;
  var html = '<p><strong>عند الشراء:</strong></p>';
  html += '<table><tr><th>البند</th><th>القيمة</th></tr>';
  html += '<tr><td>قيمة الذهب (' + '<span class="num">' + fmt(grams) + '</span> جم × ' + '<span class="num">' + fmt(price) + '</span>)</td><td>' + money(goldValue) + '</td></tr>';
  html += '<tr><td>المصنعية</td><td>' + money(makingTotal) + '</td></tr>';
  html += '<tr><td>الدمغة</td><td>' + money(stampTotal) + '</td></tr>';
  html += '<tr><td>ض.ق.م 14% على المصنعية والدمغة</td><td>' + money(vat) + '</td></tr>';
  html += '<tr><th>إجمالي ما تدفعه</th><th>' + money(buyTotal) + '</th></tr></table>';
  html += '<p><strong>عند البيع بنفس سعر اليوم:</strong> تسترد قيمة الذهب فقط = <span class="big">' + money(goldValue) + '</span></p>';
  var loss = buyTotal - goldValue;
  html += '<p>الفرق (تكلفة الاقتناء غير المستردة): ' + money(loss) + ' — يعادل <span class="num">' + (loss/goldValue*100).toFixed(1) + '%</span> من قيمة الذهب</p>';
  var breakeven = price * (1 + loss/goldValue);
  html += '<p class="note">لتخرج متعادلاً عند البيع يجب أن يصل سعر الجرام إلى <span class="num">' + fmt(breakeven) + '</span> جنيه.</p>';
  show('gold-result', html);
}

// ---------- 20) تقسيط مقابل كاش ----------
function calcApt(){
  var raw = {};
  ['apt-cash','apt-down','apt-inst','apt-inc','apt-maint','apt-years'].forEach(function(id){ raw[id] = document.getElementById(id).value.trim(); });
  var cash = val('apt-cash'), down = val('apt-down'), inst = val('apt-inst');
  var freq = parseInt(document.getElementById('apt-freq').value, 10);
  var years = Math.round(val('apt-years'));
  var inc = val('apt-inc') / 100;
  var maint = val('apt-maint');
  var delivery = parseInt(document.getElementById('apt-delivery').value, 10);
  if (inst <= 0 || years <= 0){ show('apt-result','<p class="warn">أدخل على الأقل قيمة القسط ومدة التقسيط — باقي الخانات اختيارية.</p>'); return; }
  if (years > 15){ show('apt-result','<p class="warn">أقصى مدة للحساب 15 سنة.</p>'); return; }
  var missing = [];
  if (raw['apt-cash'] === '' || cash <= 0) missing.push('سعر الكاش — مقارنة التقسيط بالكاش مش متاحة');
  if (raw['apt-down'] === ''){ missing.push('المقدم — حُسب صفر'); down = 0; }
  var freqName = {12:'شهرياً', 4:'كل 3 شهور', 2:'كل 6 شهور', 1:'سنوياً'}[freq];
  var perYear = freq;
  var rows = [], totalInst = 0, paidByDelivery = down;
  for (var y = 0; y < years; y++){
    var instY = inst * Math.pow(1 + inc, y);
    var yearTotal = instY * perYear;
    totalInst += yearTotal;
    if (y < delivery) paidByDelivery += yearTotal;
    rows.push({year: y + 1, inst: instY, total: yearTotal, cum: down + totalInst});
  }
  var grand = down + totalInst + maint;
  var html = '';
  if (missing.length) html += '<p class="note warn">غير مدخل: ' + missing.join(' · ') + '.</p>';
  if (down > 0 || raw['apt-down'] !== '') html += '<p><strong>الخطوة 1: عند التعاقد:</strong> تدفع المقدم <span class="big">' + money(down) + '</span></p>';
  html += '<p><strong>' + (down > 0 || raw['apt-down'] !== '' ? 'خطوة 2 — الأقساط' : 'الأقساط') + ':</strong> تدفع ' + money(rows[0].inst) + ' ' + freqName;
  if (inc > 0){ html += '، والقسط يزيد <span class="num">' + (inc*100).toFixed(1).replace(/\.0$/,'') + '%</span> كل سنة (في آخر سنة: ' + money(rows[rows.length-1].inst) + ')'; }
  html += '، لمدة ' + '<span class="num">' + years + '</span> ' + (years > 2 ? 'سنوات' : years === 2 ? 'سنتين' : 'سنة') + ' — إجمالي الأقساط ' + money(totalInst) + '.</p>';
  if (delivery > 0 && delivery < years){
    html += '<p><strong>عند الاستلام:</strong> ستكون قد دفعت ' + money(paidByDelivery) + (maint > 0 ? '، وتدفع وديعة الصيانة ' + money(maint) : '') + '.</p>';
  } else if (maint > 0){
    html += '<p><strong>وديعة الصيانة:</strong> ' + money(maint) + ' عند الاستلام.</p>';
  }
  html += '<p><strong>إجمالي ما ستدفعه لآخر قسط:</strong> <span class="big">' + money(grand) + '</span></p>';
  if (raw['apt-cash'] !== '' && cash > 0){
    var diff = grand - cash;
    html += '<p>مقابل سعر الكاش: ' + money(cash) + '</p>';
    if (diff > 0){
      var flatRate = diff / Math.max(cash - down, 1) / years * 100;
      html += '<p>تكلفة التقسيط فوق الكاش: <span class="big">' + money(diff) + '</span> (<span class="num">' + (diff/cash*100).toFixed(1) + '%</span> زيادة)</p>';
      html += '<p class="note">تعادل تقريباً فائدة ثابتة <span class="num">' + flatRate.toFixed(1) + '%</span> سنوياً على المبلغ المموّل (' + money(cash - down) + ') — قارنها بعائد شهادة أو تمويل بنكي.</p>';
    } else {
      html += '<p>التقسيط أرخص من الكاش أو مساوٍ له بفرق ' + money(-diff) + ' — ممتاز رقمياً، وراجع شروط التعاقد بعناية.</p>';
    }
  }
  html += '<p><strong>جدول الأقساط سنة بسنة</strong> (كل الأرقام بالجنيه):</p>';
  html += '<table><tr><th>السنة</th><th>القسط</th><th>إجمالي السنة</th><th>التراكمي</th></tr>';
  rows.forEach(function(r){
    html += '<tr><td><span class="num">' + r.year + '</span></td><td><span class="num">' + fmt0(r.inst) + '</span></td><td><span class="num">' + fmt0(r.total) + '</span></td><td><span class="num">' + fmt0(r.cum) + '</span></td></tr>';
  });
  html += '</table>';
  show('apt-result', html);
}

// ---------- 21) إيجار مقابل شراء ----------
function calcRentBuy(){
  var rent = val('rb-rent'), rentInc = val('rb-rentinc')/100, price = val('rb-price'), app = val('rb-app')/100, years = Math.round(val('rb-years')), inv = val('rb-inv')/100;
  var need = [];
  if (rent <= 0) need.push('الإيجار الشهري');
  if (price <= 0) need.push('سعر الشراء');
  if (need.length){ show('rb-result','<p class="warn">أدخل: ' + need.join(' و') + ' — باقي الخانات لها قيم افتراضية مكتوبة وتقدر تغيرها.</p>'); return; }
  if (years <= 0){ years = 10; }
  if (years > 30){ show('rb-result','<p class="warn">أقصى مدة للمقارنة 30 سنة.</p>'); return; }
  var rows = [], cumRent = 0, breakEven = 0;
  for (var y = 1; y <= years; y++){
    var rentY = rent * 12 * Math.pow(1 + rentInc, y - 1);
    cumRent += rentY;
    var investFv = price * Math.pow(1 + inv, y);
    var rentNW = investFv - cumRent;
    var propV = price * Math.pow(1 + app, y);
    if (!breakEven && propV > rentNW) breakEven = y;
    rows.push({year: y, rentY: rentY, cum: cumRent, rentNW: rentNW, propV: propV});
  }
  var last = rows[rows.length - 1];
  var winner = last.propV > last.rentNW ? 'الشراء' : 'الإيجار مع الاستثمار';
  var diffW = Math.abs(last.propV - last.rentNW);
  var html = '<p><strong>الافتراضات:</strong> إيجار يزيد <span class="num">' + (rentInc*100).toFixed(0) + '%</span> سنوياً، والعقار يزيد <span class="num">' + (app*100).toFixed(0) + '%</span> سنوياً، والاستثمار البديل يعطي <span class="num">' + (inv*100).toFixed(0) + '%</span> سنوياً، والشراء كاش.</p>';
  html += '<p><strong>مسار الإيجار:</strong> إجمالي الإيجار على ' + '<span class="num">' + years + '</span> سنة ' + money(last.cum) + '، ومبلغ الشراء (' + money(price) + ') مستثمر يصبح ' + money(last.rentNW + last.cum) + ' — صافي المسار بعد خصم الإيجار: <span class="big">' + money(last.rentNW) + '</span></p>';
  html += '<p><strong>مسار الشراء:</strong> تدفع ' + money(price) + ' الآن، وبعد <span class="num">' + years + '</span> سنة العقار قيمته <span class="big">' + money(last.propV) + '</span></p>';
  html += '<p>تكلفة الفرصة (لو اشتريت): العائد البديل اللي كان هيكسبه مبلغ الشراء يوصل ' + money(price * Math.pow(1 + inv, years) - price) + ' على المدة.</p>';
  html += '<p>سنة التعادل: ' + (breakEven ? '<span class="big">السنة <span class="num">' + breakEven + '</span></span> (أول سنة يتفوق فيها الشراء)' : '<span class="big">لا يتفوق الشراء خلال المدة</span>') + '</p>';
  html += '<p><strong>الخلاصة رقمياً بهذه الافتراضات:</strong> <span class="big">' + winner + '</span> أفضل بفرق نحو ' + money(diffW) + ' بعد <span class="num">' + years + '</span> سنة.</p>';
  html += '<p><strong>المقارنة سنة بسنة</strong> (كل الأرقام بالجنيه):</p>';
  html += '<table><tr><th>السنة</th><th>إجمالي الإيجار</th><th>صافي الإيجار</th><th>قيمة العقار</th></tr>';
  rows.forEach(function(r){
    html += '<tr><td><span class="num">' + r.year + '</span></td><td><span class="num">' + fmt0(r.cum) + '</span></td><td><span class="num">' + fmt0(r.rentNW) + '</span></td><td><span class="num">' + fmt0(r.propV) + '</span></td></tr>';
  });
  html += '</table>';
  html += '<p class="note">الخلاصة رقمية فقط ولا تشمل الصيانة والضريبة العقارية وأمن السكن؛ غيّر النسب ولاحظ كيف تتغير النتيجة قبل أن تقرر.</p>';
  show('rb-result', html);
}

// ---------- 22) الخصومات المتتالية ----------
function calcDiscount(){
  var price = val('disc-price');
  if (price <= 0){ show('disc-result','<p class="warn">أدخل السعر.</p>'); return; }
  var ds = [val('disc-1'), val('disc-2'), val('disc-3')].filter(function(x){ return x > 0; });
  if (ds.length === 0){ show('disc-result','<p class="warn">أدخل خصماً واحداً على الأقل.</p>'); return; }
  var cur = price, rows = '';
  ds.forEach(function(d){
    var cut = cur * d / 100;
    cur -= cut;
    rows += '<tr><td>خصم ' + '<span class="num">' + d + '%</span>' + '</td><td>− ' + money(cut) + '</td><td>' + money(cur) + '</td></tr>';
  });
  var eff = (1 - cur / price) * 100;
  var naive = ds.reduce(function(a,b){return a+b;}, 0);
  var html = '<table><tr><th>الخصم</th><th>قيمته</th><th>السعر بعده</th></tr>' + rows;
  html += '<tr><th>السعر النهائي</th><th></th><th>' + money(cur) + '</th></tr></table>';
  html += '<p>الخصم الفعلي الإجمالي: <span class="big"><span class="num">' + eff.toFixed(1) + '%</span></span>' + (ds.length > 1 ? ' — وليس ' + naive + '% كما يوحي جمع النسب' : '') + '</p>';
  show('disc-result', html);
}

// ---------- 23) تكلفة الكيلومتر ----------
function calcKm(){
  var fuel = val('km-fuel'), cons = val('km-cons'), yearly = val('km-year'), maint = val('km-maint');
  if (fuel <= 0 || cons <= 0 || yearly <= 0){ show('km-result','<p class="warn">أدخل سعر اللتر والاستهلاك والكيلومترات السنوية.</p>'); return; }
  var fuelPerKm = fuel * cons / 100;
  var maintPerKm = maint / yearly;
  var totalPerKm = fuelPerKm + maintPerKm;
  var html = '<p>تكلفة الكيلومتر: <span class="big">' + money(totalPerKm) + '</span></p>';
  html += '<table><tr><th>البند</th><th>للكيلومتر</th><th>سنوياً (' + '<span class="num">' + fmt(yearly) + '</span> كم)</th></tr>';
  html += '<tr><td>الوقود</td><td>' + money(fuelPerKm) + '</td><td>' + money(fuelPerKm * yearly) + '</td></tr>';
  html += '<tr><td>صيانة وتأمين وإطارات</td><td>' + money(maintPerKm) + '</td><td>' + money(maint) + '</td></tr>';
  html += '<tr><th>الإجمالي</th><th>' + money(totalPerKm) + '</th><th>' + money(totalPerKm * yearly) + '</th></tr></table>';
  show('km-result', html);
}

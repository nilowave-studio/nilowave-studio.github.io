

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

document.querySelectorAll('.tab').forEach(function(t){
  t.addEventListener('click', function(){
    document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('active')});
    document.querySelectorAll('.panel').forEach(function(x){x.classList.remove('active')});
    t.classList.add('active');
    document.getElementById(t.dataset.tab).classList.add('active');
  });
});
document.getElementById('s-type').addEventListener('change', function(){
  var t = this.value;
  document.getElementById('s-trading-fields').style.display = t==='trading' ? 'block' : 'none';
  document.getElementById('s-yield-fields').style.display = t==='yield' ? 'block' : 'none';
});

function fmt(n){ return n.toLocaleString('en-US',{minimumFractionDigits:2, maximumFractionDigits:2}).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.charAt(+d)}).replace(/,/g,'٬').replace(/\./g,'٫'); }
function fmtL(n){ return Number(n).toLocaleString('en-US',{minimumFractionDigits:2, maximumFractionDigits:2}); }
function money(n){ var s = fmtL(n), c = 'num' + (s.length > 14 ? ' zk-long' : ''); return '<span class="zk-val"><span class="' + c + '" dir="ltr">' + s + '</span> جنيه</span>'; }
function pct(x){ var n = Math.round(x*1000)/1000; return '\u2066' + String(n).replace(/\.0+$/,'') + '%\u2069'; }
function show(id, html){ var el=document.getElementById(id); el.innerHTML=html; el.classList.add('show'); }
function ar2en(raw){ return String(raw||'').replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)}).replace(/[٬,\s]/g,'').replace(/[٫]/g,'.'); }
function val(id){ var v=parseFloat(ar2en(document.getElementById(id).value)); return isNaN(v)?0:v; }

function nisabEGP(){
  var p = val('gold-price');
  return p > 0 ? p * 85 : null;
}
function updateNisab(){
  var n = nisabEGP();
  document.getElementById('nisab-now').innerHTML = n ? '<span class="num" dir="ltr">' + fmtL(n) + '</span> جنيه' : 'أدخل السعر أولاً';
}
function needPrice(id){
  if (!nisabEGP()){ show(id,'<p class="warn">أدخل سعر جرام الذهب عيار 21 في الأعلى أولاً ليُحسب النصاب.</p>'); return true; }
  return false;
}

function calcMoney(){
  if (needPrice('m-result')) return;
  var total = val('m-cash') + val('m-lent') - val('m-debt');
  var rate = document.getElementById('m-hawltype').value === 'solar' ? 0.02577 : 0.025;
  var n = nisabEGP();
  var html = '';
  if (total <= 0){ show('m-result','<p class="warn">أدخل أرقامًا صحيحة.</p>'); return; }
  if (total < n){
    html = '<p>الوعاء الزكوي (' + money(total) + ') أقل من النصاب (' + money(n) + ') — <span class="big">لا زكاة مستحقة</span>.</p>';
  } else {
    var z = total * rate;
    html = '<p class="zk-line">الوعاء الزكوي: ' + money(total) + '</p>';
    html += '<p class="zk-sub">(النصاب: ' + money(n) + ')</p>';
    html += '<p class="zk-line">الزكاة المستحقة (' + pct(rate*100) + ')</p>';
    html += '<p class="zk-amount">' + money(z) + '</p>';
  }
  show('m-result', html);
}

function calcMetals(){
  var grams = val('mt-gold-g');
  var karat = parseFloat(ar2en(document.getElementById('mt-karat').value));
  var goldP = val('mt-gold-p');
  var silver = val('mt-silver');
  var hawl = document.getElementById('mt-hawl').value;
  var goldValue = grams * goldP;
  var pure = grams * karat / 24;
  var nisabPure = 85 * 21 / 24; // 85 جرام عيار 21 بالذهب الخالص
  var totalValue = goldValue + silver;
  var html = '';
  if (hawl === 'no'){
    show('mt-result','<p>لم يتم الحول القمري — <span class="big">لا زكاة الآن</span>.</p><p class="note">تجب بعد تمام الحول مع بلوغ النصاب.</p>');
    return;
  }
  if (grams <= 0 && silver <= 0){ show('mt-result','<p class="warn">أدخل وزن الذهب أو قيمة الفضة.</p>'); return; }
  var parts = [];
  if (grams > 0 && pure >= nisabPure) parts.push('الذهب بالغ للنصاب');
  var n = nisabEGP();
  if (silver > 0 && n && totalValue >= n) parts.push('القيمة الإجمالية بالغة للنصاب النقدي');
  if (grams > 0 && pure >= nisabPure){
    html += '<p>زكاة الذهب (2.5% من ' + money(goldValue) + '): <span class="big">' + money(goldValue*0.025) + '</span></p>';
    if (silver > 0) html += '<p>زكاة الفضة (2.5% من ' + money(silver) + '): <span class="big">' + money(silver*0.025) + '</span></p>';
  } else if (silver > 0 && n && totalValue >= n){
    html += '<p>قيمة معدنيك (' + money(totalValue) + ') بالغة للنصاب النقدي (' + money(n) + ').</p>';
    html += '<p>الزكاة (2.5%): <span class="big">' + money(totalValue*0.025) + '</span></p>';
  } else {
    html = '<p>لم يبلغ ما تملكه النصاب (نصاب الذهب الخالص <span class="num">' + fmt(nisabPure) + '</span> جم' + (n ? '، والنصاب النقدي ' + money(n) : '') + ') — <span class="big">لا زكاة مستحقة</span>.</p>';
  }
  show('mt-result', html);
}

function calcTrade(){
  if (needPrice('t-result')) return;
  var w = val('t-goods') + val('t-cash') - val('t-debt');
  var rate = document.getElementById('t-hawltype').value === 'solar' ? 0.02577 : 0.025;
  var n = nisabEGP();
  var html = '';
  if (w <= 0){ show('t-result','<p class="warn">أدخل أرقامًا صحيحة.</p>'); return; }
  if (w < n){
    html = '<p>وعاء التجارة (' + money(w) + ') أقل من النصاب (' + money(n) + ') — <span class="big">لا زكاة</span>.</p>';
  } else {
    html = '<p>وعاء التجارة: ' + money(w) + '</p><p>الزكاة (' + pct(rate*100) + '): <span class="big">' + money(w*rate) + '</span></p>';
  }
  show('t-result', html);
}

function calcStocks(){
  var t = document.getElementById('s-type').value;
  var html = '';
  if (t === 'trading'){
    if (needPrice('s-result')) return;
    var w = val('s-value') + val('s-profit');
    var n = nisabEGP();
    if (w <= 0){ show('s-result','<p class="warn">أدخل القيمة السوقية للأسهم.</p>'); return; }
    if (w < n){
      html = '<p>القيمة (' + money(w) + ') أقل من النصاب (' + money(n) + ') — <span class="big">لا زكاة في الأصل</span>، وتُزكَّى الأرباح المقبوضة مع نقودك.</p>';
    } else {
      html = '<p>أسهم تجارية بغرض البيع: تُزكَّى زكاة عروض تجارة.</p><p>الزكاة (2.5% من ' + money(w) + '): <span class="big">' + money(w*0.025) + '</span></p>';
    }
  } else {
    var y = val('s-yield');
    if (y <= 0){ show('s-result','<p class="warn">أدخل العائد المقبوض.</p>'); return; }
    html = '<p>أسهم للاحتفاظ والعائد: لا زكاة في أصل الأسهم.</p><p>زكاة العائد (10% من ' + money(y) + '): <span class="big">' + money(y*0.10) + '</span></p>';
    html += '<p class="note">تُخرج كلما قبضت العائد، حسب فتوى دار الإفتاء.</p>';
  }
  show('s-result', html);
}

function calcLivestock(){
  var cows = Math.floor(val('l-cows'));
  var sheep = Math.floor(val('l-sheep'));
  var html = '';
  if (cows <= 0 && sheep <= 0){ show('l-result','<p class="warn">أدخل عدد الأنعام.</p>'); return; }
  if (cows > 0){
    if (cows < 30){
      html += '<p>البقر: ' + cows + ' رأس — دون النصاب (30) — <strong>لا زكاة</strong>.</p>';
    } else {
      // في كل 40 مسنة وفي كل 30 تبيع: نبحث عن تجزئة n = 40a + 30b
      var musinna = 0, tabi = 0;
      for (var a = Math.floor(cows / 40); a >= 0; a--){
        var rem = cows - 40 * a;
        if (rem % 30 === 0){ musinna = a; tabi = rem / 30; break; }
      }
      var parts = [];
      if (musinna > 0) parts.push(musinna + ' مُسِنّة');
      if (tabi > 0) parts.push(tabi + ' تبيع');
      html += '<p>البقر: ' + cows + ' رأس — الواجب: <span class="big">' + parts.join(' + ') + '</span></p>';
      html += '<p class="note">في كل 30 تبيع وفي كل 40 مسنة (فتوى دار الإفتاء).</p>';
    }
  }
  if (sheep > 0){
    var sh = 0;
    if (sheep < 40) sh = 0;
    else if (sheep <= 120) sh = 1;
    else if (sheep <= 200) sh = 2;
    else if (sheep <= 300) sh = 3;
    else sh = 3 + Math.ceil((sheep - 300) / 100);
    if (sh === 0) html += '<p>الغنم: ' + sheep + ' — دون النصاب (40) — <strong>لا زكاة</strong>.</p>';
    else html += '<p>الغنم/الماعز: ' + sheep + ' — الواجب: <span class="big">' + sh + ' شاة</span></p>';
  }
  show('l-result', html);
}

function calcCrops(){
  var kg = val('c-kg');
  var price = val('c-price');
  var water = document.getElementById('c-water').value;
  var kind = document.getElementById('c-kind').value;
  if (kg <= 0){ show('c-result','<p class="warn">أدخل كمية المحصول.</p>'); return; }
  var html = '';
  if (kind === 'veg'){
    show('c-result','<p>الخضروات والفواكه (غير التمر والعنب): <span class="big">لا زكاة فيها</span> على المفتى به في دار الإفتاء.</p>');
    return;
  }
  if (kg < 612){
    html = '<p>المحصول (' + fmt(kg) + ' كجم) دون النصاب (612 كجم = خمسة أوسق) — <span class="big">لا زكاة</span>.</p>';
    show('c-result', html); return;
  }
  var rate = water === 'free' ? 0.10 : 0.05;
  var zkg = kg * rate;
  html = '<p>النسبة: ' + pct(rate*100) + ' (' + (water==='free' ? 'سقي بلا كلفة' : 'سقي بكلفة') + ')</p>';
  html += '<p>الزكاة عينًا: <span class="big"><span class="num">' + fmt(zkg) + '</span> كجم</span></p>';
  if (price > 0) html += '<p>أو قيمتها نقدًا: <span class="big">' + money(zkg*price) + '</span></p>';
  html += '<p class="note">تُخرج يوم الحصاد، ويجوز إخراج القيمة (رأي الإمام أبي حنيفة) كما في صدر الفتوى.</p>';
  show('c-result', html);
}

function calcFitr(){
  var count = Math.floor(val('f-count'));
  var per = val('f-per');
  if (count <= 0){ show('f-result','<p class="warn">أدخل عدد الأفراد.</p>'); return; }
  if (per < 35){ show('f-result','<p class="warn">الحد الأدنى المعلن من دار الإفتاء لعام 1447هـ هو 35 جنيهًا عن الفرد.</p>'); return; }
  var html = '<p>زكاة الفطر عن ' + count + ' أفراد × <span class="num" dir="ltr">' + fmtL(per) + '</span> جنيه:</p>';
  html += '<p><span class="big">' + money(count*per) + '</span></p>';
  html += '<p class="note">تُخرج قبل صلاة العيد، والزيادة عن الحد الأدنى مستحبة.</p>';
  show('f-result', html);
}

function calcDebt(){
  var good = val('d-good');
  var bad = val('d-bad');
  if (good <= 0 && bad <= 0){ show('d-result','<p class="warn">أدخل مبلغ دين واحد على الأقل.</p>'); return; }
  var html = '';
  if (good > 0){
    html += '<p>الدين المرجو أداؤه: يُزكَّى مع مالك كل حول. زكاته هذا العام (2.5%): <span class="big">' + money(good*0.025) + '</span></p>';
  }
  if (bad > 0){
    html += '<p>الدين غير المرجو الذي قبضته: يُزكَّى عن سنة واحدة عند القبض (2.5%): <span class="big">' + money(bad*0.025) + '</span></p>';
  }
  show('d-result', html);
}

function calcHawl(){
  var d = document.getElementById('h-start').value;
  if (!d){ show('h-result','<p class="warn">اختر تاريخ بداية اكتمال النصاب.</p>'); return; }
  var days = document.getElementById('h-type').value === 'solar' ? 365 : 354;
  var start = new Date(d + 'T00:00:00');
  var end = new Date(start.getTime() + days*86400000);
  var today = new Date(); today.setHours(0,0,0,0);
  var opts = {year:'numeric', month:'long', day:'numeric'};
  var endStr = end.toLocaleDateString('ar-EG', opts);
  var html = '';
  if (end <= today){
    html = '<p>الحول تمّ في <span class="big">' + endStr + '</span> — الزكاة مستحقة الآن إن كان مالك لا يزال بالغًا للنصاب.</p>';
  } else {
    var remDays = Math.ceil((end - today) / 86400000);
    html = '<p>يتم الحول في <span class="big">' + endStr + '</span> (بعد <span class="num">' + remDays + '</span> يومًا تقريبًا).</p>';
  }
  html += '<p class="note">يُزكَّى المال كله (الأصل + ما استُفيد أثناء الحول) في ذلك اليوم بنسبة ' + (days===365 ? '2.577' : '2.5') + '٪.</p>';
  show('h-result', html);
}

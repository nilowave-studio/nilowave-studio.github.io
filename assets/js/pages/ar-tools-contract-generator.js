const $=id=>document.getElementById(id);const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
$('dt').value=new Date().toISOString().slice(0,10);
function up(){const A0=esc($('pa').value),B0=esc($('pb').value),S0=esc($('sc').value),A=A0||'[Service provider]',Bc=B0||'[Client]',sc=S0||'[Scope of work]',AA=A0||'[مقدّم الخدمة]',BA=B0||'[العميل]',SA=S0||'[نطاق العمل]',pr=+$('pr').value||0,cu=esc($('cu').value.toUpperCase()),dp=+$('dp').value||0,dl=+$('dl').value||0,rv=+$('rv').value||0,nt=+$('nt').value||0,d=esc($('dt').value);
const dep=(pr*dp/100).toFixed(2),rest=(pr-pr*dp/100).toFixed(2);
const en=['<h3>Service Agreement</h3><p>Date: '+d+'</p><p>Between <b>'+A+'</b> (the "Provider") and <b>'+Bc+'</b> (the "Client").</p><ol>',
'<li><b>Scope.</b> The Provider will deliver: '+sc+'. Work outside this scope is agreed and priced separately in writing.</li>',
'<li><b>Fee.</b> The total fee is '+pr.toFixed(2)+' '+cu+'.</li>',
'<li><b>Payment.</b> A deposit of '+dp+'% ('+dep+' '+cu+') is due before work starts. The balance ('+rest+' '+cu+') is due on delivery. Payments more than '+nt+' days late may pause further work.</li>',
'<li><b>Timeline.</b> Delivery within '+dl+' days of receiving the deposit and the materials the Provider needs from the Client.</li>',
'<li><b>Revisions.</b> '+rv+' round(s) of revisions are included. Extra rounds are priced separately.</li>',
'<li><b>Ownership.</b> Ownership of the final deliverables passes to the Client once payment is received in full. The Provider may show the work in a portfolio unless the Client objects in writing.</li>',
'<li><b>Confidentiality.</b> Each party keeps the other\'s non-public information confidential.</li>',
'<li><b>Ending the agreement.</b> Either party may end it with written notice. Work completed up to that point is paid for, and the deposit is not refunded for work already done.</li></ol>',
'<p style="margin-top:28px">Provider: ____________________ &nbsp; Client: ____________________</p>'].join('');
const ar=['<h3>اتفاقية تقديم خدمة</h3><p>التاريخ: '+d+'</p><p>بين <b>'+AA+'</b> ("مقدّم الخدمة") و<b>'+BA+'</b> ("العميل").</p><ol>',
'<li><b>نطاق العمل.</b> يلتزم مقدّم الخدمة بتسليم: '+SA+'. أي عمل خارج هذا النطاق يُتفق عليه ويُسعَّر كتابةً على حدة.</li>',
'<li><b>الأتعاب.</b> إجمالي الأتعاب '+pr.toFixed(2)+' '+cu+'.</li>',
'<li><b>الدفع.</b> تُدفع دفعة مقدمة بنسبة '+dp+'% ('+dep+' '+cu+') قبل بدء العمل، ويُسدَّد الباقي ('+rest+' '+cu+') عند التسليم. يجوز إيقاف العمل إذا تأخر الدفع أكثر من '+nt+' أيام.</li>',
'<li><b>المدة.</b> التسليم خلال '+dl+' يومًا من استلام الدفعة المقدمة والمواد التي يحتاجها مقدّم الخدمة من العميل.</li>',
'<li><b>التعديلات.</b> تشمل الأتعاب '+rv+' جولة تعديل، وتُسعَّر الجولات الإضافية على حدة.</li>',
'<li><b>الملكية.</b> تنتقل ملكية المخرجات النهائية إلى العميل بعد سداد كامل الأتعاب. يحق لمقدّم الخدمة عرض العمل ضمن أعماله السابقة ما لم يعترض العميل كتابةً.</li>',
'<li><b>السرية.</b> يلتزم كل طرف بسرية المعلومات غير المعلنة الخاصة بالطرف الآخر.</li>',
'<li><b>إنهاء الاتفاقية.</b> يجوز لأي طرف إنهاؤها بإشعار كتابي، ويُسدَّد مقابل العمل المنجز حتى تاريخه، ولا تُسترد الدفعة المقدمة عن العمل الذي تم.</li></ol>',
'<p style="margin-top:28px">مقدّم الخدمة: ____________________ &nbsp; العميل: ____________________</p>'].join('');
$('doc').innerHTML='<div class="cl"><div class="ar">'+ar+'</div><div class="en">'+en+'</div></div>'}
document.querySelectorAll('input,textarea').forEach(i=>i.addEventListener('input',up));up();
$('pr_btn').onclick=()=>window.print();

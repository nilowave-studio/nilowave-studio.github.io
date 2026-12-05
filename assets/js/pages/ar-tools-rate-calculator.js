
const $=id=>document.getElementById(id),n=id=>parseFloat($(id).value)||0;
const m=v=>'$'+v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
function calc(){
 const inc=n('inc'),exp=n('exp'),hrs=n('hrs'),off=n('off'),tax=Math.min(n('tax'),90),buf=n('buf');
 const weeks=52-off,hours=hrs*weeks,r=$('res');
 if(hours<=0||weeks<=0){r.innerHTML='<div class="err">أدخل ساعات العمل المدفوعة وأسابيع إجازة أقل من 52 لتظهر النتيجة.</div>';return}
 const gross=(inc*12)/(1-tax/100)+exp*12;
 const min=gross/hours,sug=min*(1+buf/100);
 r.innerHTML='<div class="lab">سعر الساعة المقترح</div><div class="big">'+m(sug)+'</div>'+
 '<div class="lab">الحد الأدنى لسعر الساعة</div><div class="min">'+m(min)+'</div>'+
 '<div class="meta"><div><span>الإيراد المطلوب في السنة</span><span>'+m(gross)+'</span></div>'+
 '<div><span>ساعات العمل المدفوعة في السنة</span><span>'+Math.round(hours).toLocaleString('en-US')+'</span></div>'+
 '<div><span>أسابيع العمل</span><span>'+weeks+'</span></div></div>';
}
document.querySelectorAll('input').forEach(i=>i.addEventListener('input',calc));calc();

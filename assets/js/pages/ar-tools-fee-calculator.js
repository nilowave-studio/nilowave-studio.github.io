
const $=id=>document.getElementById(id),n=id=>parseFloat($(id).value)||0;
const m=v=>'$'+v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
function calc(){
 const p=n('price'),k=$('plat').value,intl=$('intl').checked;
 $('intlw').style.display=(k==='ph'||k==='kf'||k==='pp')?'flex':'none';
 const r=$('res');
 if(p<=0){r.innerHTML='<div class="err">أدخل سعر البيع لتظهر الرسوم.</div>';return}
 const pay=(p*(0.0349+(intl?0.015:0))+0.49);
 let rows=[],fee=0;
 if(k==='gr'){const a=p*.10+.5,b=p*.029+.3;rows=[['رسوم Gumroad (10% + 0.50$)',a],['معالجة البطاقة (2.9% + 0.30$)',b]];fee=a+b}
 else if(k==='gd'){fee=p*.30;rows=[['رسوم Discover (30% شاملة)',fee]]}
 else if(k==='ph'){const a=p*.05;rows=[['رسوم Payhip (5%)',a],['رسوم PayPal ('+(intl?'5.00':'3.49')+'% + 0.49$)',pay]];fee=a+pay}
 else if(k==='kf'){const a=p*.05;rows=[['رسوم Ko-fi (5%)',a],['رسوم PayPal ('+(intl?'5.00':'3.49')+'% + 0.49$)',pay]];fee=a+pay}
 else{rows=[['رسوم PayPal ('+(intl?'5.00':'3.49')+'% + 0.49$)',pay]];fee=pay}
 fee=Math.min(fee,p);const net=p-fee,pct=net/p*100;
 let h='<div class="lab">صافي ما تستلمه</div><div class="big">'+m(net)+'</div><div class="min">'+pct.toFixed(1)+'% من السعر</div>'+
 '<div class="meta"><div><span><b>إجمالي الرسوم</b></span><span><b>'+m(fee)+'</b></span></div>'+rows.map(x=>'<div><span>'+x[0]+'</span><span>'+m(x[1])+'</span></div>').join('');
 const rt=n('rate');
 if(rt>0){const sp=Math.min(n('spr'),20),loc=net*rt*(1-sp/100),c=($('cur').value||'').toUpperCase().trim()||'محلي';
  h+='<div style="display:block;margin-top:8px;padding-top:8px;border-top:1px solid var(--kb-243049)"><span>بعد التحويل بسعر '+rt+' '+c+' لكل 1$ وهامش '+sp+'%</span><div style="color:var(--kt-c9a24b);font-family:\'Cormorant Garamond\',serif;font-size:26px;font-weight:700">'+loc.toLocaleString('en-US',{maximumFractionDigits:2})+' '+c+'</div></div>'}
 r.innerHTML=h+'</div>';
}
document.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',calc));calc();

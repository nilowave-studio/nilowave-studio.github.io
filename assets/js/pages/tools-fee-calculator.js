
const $=id=>document.getElementById(id),n=id=>parseFloat($(id).value)||0;
const m=v=>'$'+v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
function calc(){
 const p=n('price'),k=$('plat').value,intl=$('intl').checked;
 $('intlw').style.display=(k==='ph'||k==='kf'||k==='pp')?'flex':'none';
 const r=$('res');
 if(p<=0){r.innerHTML='<div class="err">Enter a sale price to see the fees.</div>';return}
 const pay=(p*(0.0349+(intl?0.015:0))+0.49);
 let rows=[],fee=0;
 if(k==='gr'){const a=p*.10+.5,b=p*.029+.3;rows=[['Gumroad fee (10% + $0.50)',a],['Card processing (2.9% + $0.30)',b]];fee=a+b}
 else if(k==='gd'){fee=p*.30;rows=[['Discover fee (30%, all-in)',fee]]}
 else if(k==='ph'){const a=p*.05;rows=[['Payhip fee (5%)',a],['PayPal fee ('+(intl?'5.00':'3.49')+'% + $0.49)',pay]];fee=a+pay}
 else if(k==='kf'){const a=p*.05;rows=[['Ko-fi fee (5%)',a],['PayPal fee ('+(intl?'5.00':'3.49')+'% + $0.49)',pay]];fee=a+pay}
 else{rows=[['PayPal fee ('+(intl?'5.00':'3.49')+'% + $0.49)',pay]];fee=pay}
 fee=Math.min(fee,p);const net=p-fee,pct=net/p*100;
 let h='<div class="lab">You keep</div><div class="big">'+m(net)+'</div><div class="min">'+pct.toFixed(1)+'% of the price</div>'+
 '<div class="meta"><div><span><b>Total fees</b></span><span><b>'+m(fee)+'</b></span></div>'+rows.map(x=>'<div><span>'+x[0]+'</span><span>'+m(x[1])+'</span></div>').join('');
 const rt=n('rate');
 if(rt>0){const sp=Math.min(n('spr'),20),loc=net*rt*(1-sp/100),c=($('cur').value||'').toUpperCase().trim()||'local';
  h+='<div style="display:block;margin-top:8px;padding-top:8px;border-top:1px solid var(--kb-243049)"><span>After conversion at '+rt+' '+c+' per $1 and '+sp+'% spread</span><div style="color:var(--kt-c9a24b);font-family:\'Cormorant Garamond\',serif;font-size:26px;font-weight:700">'+loc.toLocaleString('en-US',{maximumFractionDigits:2})+' '+c+'</div></div>'}
 r.innerHTML=h+'</div>';
}
document.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',calc));calc();

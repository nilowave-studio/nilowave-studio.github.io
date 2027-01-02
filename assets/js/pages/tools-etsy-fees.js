const $=id=>document.getElementById(id),n=id=>parseFloat($(id).value)||0;
const m=v=>'$'+v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
function calc(){
 const price=n('price'),ship=Math.max(n('ship'),0),pp=Math.max(n('pp'),0),ppf=Math.max(n('ppf'),0);
 const ads=parseFloat($('ads').value)||0,reg=Math.max(n('reg'),0);
 const r=$('res');
 if(price<=0){r.innerHTML='<div class="err">Enter a sale price to see the fees.</div>';return}
 const base=price+ship;
 const tx=base*0.065;
 const proc=base*pp/100+ppf;
 const adsFee=Math.min(base*ads/100,100);
 const regFee=base*reg/100;
 let fee=tx+proc+adsFee+regFee;
 fee=Math.min(fee,base);
 const net=base-fee, pct=base>0?(net/base*100):0;
 let rows=[['Transaction fee (6.5%)',tx]];
 if(pp>0||ppf>0) rows.push(['Payment processing ('+pp+'% + '+m(ppf)+')',proc]);
 if(ads>0) rows.push(['Offsite Ads ('+ads+'%)',adsFee]);
 if(reg>0) rows.push(['Regulatory operating fee ('+reg+'%)',regFee]);
 let h='<div class="lab">You keep</div><div class="big">'+m(net)+'</div>'+
 '<div class="min">'+pct.toFixed(1)+'% of '+m(base)+' collected</div>'+
 '<div class="meta"><div><span><b>Total fees</b></span><span><b>'+m(fee)+'</b></span></div>'+
 rows.map(x=>'<div><span>'+x[0]+'</span><span>'+m(x[1])+'</span></div>').join('')+
 '<div style="display:block;margin-top:8px;padding-top:8px;border-top:1px solid var(--kb-243049)"><span>Listing fee, per listing and not per sale</span><span>'+m(0.20)+'</span></div>';
 r.innerHTML=h+'</div>';
}
document.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',calc));calc();

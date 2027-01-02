const $=id=>document.getElementById(id),n=id=>parseFloat($(id).value)||0;
const m=v=>'$'+v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
function calc(){
 const inc=n('income'),rate=Math.min(Math.max(n('rate'),0),100),put=Math.max(n('put'),0);
 const r=$('res');
 if(inc<=0){r.innerHTML='<div class="err">Enter an amount to see what to set aside.</div>';return}
 const tax=inc*rate/100, left=Math.max(tax-put,0), pct=inc>0?(tax/inc*100):0;
 let h='<div class="lab">Set aside</div><div class="big">'+m(left)+'</div>'+
 '<div class="min">'+pct.toFixed(1)+'% of what you entered'+(left<=0?' · already covered':'')+'</div>'+
 '<div class="meta"><div><span><b>Tax on this amount</b></span><span><b>'+m(tax)+'</b></span></div>'+
 '<div><span>Rate you entered</span><span>'+rate+'%</span></div>'+
 '<div><span>Already set aside</span><span>'+m(put)+'</span></div>'+
 '<div><span>Still to set aside</span><span>'+m(left)+'</span></div>';
 r.innerHTML=h+'</div>';
}
document.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',calc));calc();

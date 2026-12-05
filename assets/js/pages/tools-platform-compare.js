const $=id=>document.getElementById(id),n=id=>parseFloat($(id).value)||0;const m=v=>'$'+v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
function calc(){const p=n('price'),intl=$('intl').checked,r=$('res');if(p<=0){r.innerHTML='Enter a sale price.';return}
const pay=p*(0.0349+(intl?0.015:0))+0.49;
const rows=[['Gumroad, direct',p*.10+.5+p*.029+.3],['Gumroad, Discover',p*.30],['Payhip Free',p*.05+pay],['Ko-fi shop',p*.05+pay],['PayPal only',pay]].map(x=>{const f=Math.min(x[1],p);return [x[0],f,p-f]}).sort((a,b)=>b[2]-a[2]);
r.innerHTML='<div class="lab">Best net payout</div><div class="big">'+m(rows[0][2])+'</div><div class="min">'+rows[0][0]+'</div><table class="tbl"><tr><th>Platform</th><th>Fees</th><th>You keep</th></tr>'+rows.map((x,i)=>'<tr'+(i==0?' class="best"':'')+'><td>'+x[0]+'</td><td>'+m(x[1])+'</td><td>'+m(x[2])+'</td></tr>').join('')+'</table>'}
document.querySelectorAll('input').forEach(i=>i.addEventListener('input',calc));calc();

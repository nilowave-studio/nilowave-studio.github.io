
const DEF='en';
const T={en:{h1:'Make a <em>clean invoice</em> in a minute.',sub:'Fill in the form, watch the invoice build as you type, then save it as a PDF. Works in English and Arabic. Free, no sign-up, and nothing leaves your browser.',details:'Invoice details',invno:'Invoice number',cur:'Currency',issued:'Issue date',due:'Due date',from:'From (you)',name:'Name or business',email:'Email',addr:'Address',logo:'Logo (optional)',to:'Bill to',client:'Client name',items:'Items',tax:'Tax %',disc:'Discount %',notes:'Notes or payment details',add:'+ Add item',desc:'Description',qty:'Qty',rate:'Rate',rm:'Remove',pdf:'Save as PDF',hint:'In the print window, choose "Save as PDF" as the destination. Turn off headers and footers for the cleanest result.',inv:'INVOICE',no:'No.',iss:'Issued',dueL:'Due',nameP:'Your name',clientP:'Client name',dsc:'Description',q:'Qty',r:'Rate',a:'Amount',sub2:'Subtotal',disc2:'Discount',tax2:'Tax',total:'Total due',nl:'Notes',cta:'Pricing your work first? The <a href="https://nilowave.gumroad.com/" target="_blank" rel="noopener">Invoice &amp; Payment Tracker</a> by Nilowave keeps every invoice in one sheet.',thanks:'Thank you for your business.',itemP:'Service or product',notesP:'Bank details, PayPal email, payment terms',fmtA4:'A4',fmtA5:'A5',fmtRc:'Receipt'},
ar:{h1:'أنشئ <em>فاتورة احترافية</em> في دقيقة.',sub:'املأ البيانات وشاهد الفاتورة تتكوّن أمامك، ثم احفظها بصيغة PDF. بالعربية والإنجليزية. مجانية وبلا تسجيل، ولا يغادر شيء متصفحك.',details:'بيانات الفاتورة',invno:'رقم الفاتورة',cur:'العملة',issued:'تاريخ الإصدار',due:'تاريخ الاستحقاق',from:'من (أنت)',name:'الاسم أو اسم النشاط',email:'البريد الإلكتروني',addr:'العنوان',logo:'الشعار (اختياري)',to:'فاتورة إلى',client:'اسم العميل',items:'البنود',tax:'الضريبة %',disc:'الخصم %',notes:'ملاحظات أو بيانات الدفع',add:'+ إضافة بند',desc:'الوصف',qty:'الكمية',rate:'السعر',rm:'حذف',pdf:'حفظ كملف PDF',hint:'في نافذة الطباعة اختر «حفظ بصيغة PDF» وعطّل الترويسة والتذييل ليظهر الناتج بأفضل شكل.',inv:'فاتورة',no:'رقم',iss:'الإصدار',dueL:'الاستحقاق',nameP:'اسمك',clientP:'اسم العميل',dsc:'الوصف',q:'الكمية',r:'السعر',a:'المبلغ',sub2:'الإجمالي الفرعي',disc2:'الخصم',tax2:'الضريبة',total:'المبلغ المستحق',nl:'ملاحظات',cta:'تريد تسعير عملك أولًا؟ يجمع <a href="https://nilowave.gumroad.com/" target="_blank" rel="noopener">Invoice &amp; Payment Tracker</a> من Nilowave كل فواتيرك في جدول واحد.',thanks:'شكرًا لتعاملكم معنا.',itemP:'خدمة أو منتج',notesP:'بيانات البنك، بريد PayPal، شروط الدفع',fmtA4:'A4',fmtA5:'A5',fmtRc:'إيصال'}};
const $=id=>document.getElementById(id);
let L=DEF,logo='',items=[{d:'',q:1,r:0}];
let F='a4';
const loc=()=>L==='ar'?'ar-EG-u-nu-latn':'en-US';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const money=v=>{try{return new Intl.NumberFormat(loc(),{style:'currency',currency:$('cur').value}).format(v)}catch(e){return v.toFixed(2)}};
const dt=v=>{if(!v)return '';const d=new Date(v+'T00:00:00');return d.toLocaleDateString(loc(),{year:'numeric',month:'long',day:'numeric'})};
function setLang(l){L=l;const t=T[l];document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';
 $('bEn').classList.toggle('on',l==='en');$('bAr').classList.toggle('on',l==='ar');
 $('h1').innerHTML=t.h1;$('sub').textContent=t.sub;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);
 $('add').textContent=t.add;$('pdf').textContent=t.pdf;$('hint').textContent=t.hint;$('cta').innerHTML=t.cta;
 $('fn').placeholder=t.nameP;$('tn').placeholder=t.clientP;$('nt').placeholder=t.notesP;
 $('fA4').textContent=t.fmtA4;$('fA5').textContent=t.fmtA5;$('fRc').textContent=t.fmtRc;
 drawItems();render()}
function drawItems(){const t=T[L],c=$('items');c.innerHTML='';
 items.forEach((it,i)=>{const d=document.createElement('div');d.className='item';
  d.innerHTML='<input data-k="d" data-i="'+i+'" placeholder="'+esc(t.itemP)+'" aria-label="'+esc(t.desc)+'" value="'+esc(it.d)+'"><div class="r3"><div><label>'+esc(t.qty)+'</label><input data-k="q" data-i="'+i+'" aria-label="'+esc(t.qty)+'" type="number" inputmode="decimal" min="0" value="'+it.q+'"></div><div><label>'+esc(t.rate)+'</label><input data-k="r" data-i="'+i+'" aria-label="'+esc(t.rate)+'" type="number" inputmode="decimal" min="0" value="'+(it.r||'')+'"></div><div class="amt" id="am'+i+'"></div></div>'+(items.length>1?'<button class="x" type="button" data-rm="'+i+'">'+esc(t.rm)+'</button>':'');
  c.appendChild(d)});updAmts()}
function updAmts(){items.forEach((it,i)=>{const e=$('am'+i);if(e)e.textContent=money((+it.q||0)*(+it.r||0))})}
function render(){$('paper').className='paper'+(F==='rc'?' rc':F==='a5'?' a5':'');if(F==='rc'){renderRc();updAmts();return}const t=T[L],cur=$('cur').value;
 const sub=items.reduce((s,i)=>s+(+i.q||0)*(+i.r||0),0),dp=Math.min(Math.max(+$('dc').value||0,0),100),dsc=sub*dp/100,tp=Math.max(+$('tx').value||0,0),tax=(sub-dsc)*tp/100,tot=sub-dsc+tax;
 const ph=(v,p)=>v?esc(v):'<span class="muted">'+esc(p)+'</span>';
 let h='<div class="hd"><div>'+(logo?'<img class="logo" src="'+logo+'" alt="">':'')+'<div class="pn">'+ph($('fn').value,t.nameP)+'</div><div class="pa">'+esc($('fe').value)+(($('fe').value&&$('fa').value)?'\n':'')+esc($('fa').value)+'</div></div>'+
 '<div class="meta"><h2>'+t.inv+'</h2><div><b>'+t.no+'</b> '+esc($('no').value)+'</div>'+($('d1').value?'<div><b>'+t.iss+'</b> '+dt($('d1').value)+'</div>':'')+($('d2').value?'<div><b>'+t.dueL+'</b> '+dt($('d2').value)+'</div>':'')+'</div></div>'+
 '<div class="parties"><div><div class="pl">'+t.to+'</div><div class="pn">'+ph($('tn').value,t.clientP)+'</div><div class="pa">'+esc($('ta').value)+'</div></div></div>'+
 '<table><thead><tr><th>'+t.dsc+'</th><th class="n">'+t.q+'</th><th class="n">'+t.r+'</th><th class="n">'+t.a+'</th></tr></thead><tbody>'+
 items.map(i=>'<tr><td>'+ph(i.d,t.itemP)+'</td><td class="n">'+(+i.q||0).toLocaleString(loc())+'</td><td class="n">'+money(+i.r||0)+'</td><td class="n">'+money((+i.q||0)*(+i.r||0))+'</td></tr>').join('')+'</tbody></table>'+
 '<div class="tot"><div><span>'+t.sub2+'</span><span>'+money(sub)+'</span></div>'+(dp?'<div><span>'+t.disc2+' ('+dp.toLocaleString(loc())+'%)</span><span>'+money(-dsc)+'</span></div>':'')+(tp?'<div><span>'+t.tax2+' ('+tp.toLocaleString(loc())+'%)</span><span>'+money(tax)+'</span></div>':'')+'<div class="g"><span>'+t.total+'</span><span>'+money(tot)+'</span></div></div>'+
 ($('nt').value?'<div class="nt"><b>'+t.nl+'</b>'+esc($('nt').value)+'</div>':'')+'<div class="ft">'+t.thanks+'</div>';
 $('paper').innerHTML=h;updAmts()}
function renderRc(){const t=T[L];
 const sub=items.reduce((s,i)=>s+(+i.q||0)*(+i.r||0),0),dp=Math.min(Math.max(+$('dc').value||0,0),100),dsc=sub*dp/100,tp=Math.max(+$('tx').value||0,0),tax=(sub-dsc)*tp/100,tot=sub-dsc+tax;
 const ph=(v,p)=>v?esc(v):'<span class="muted">'+esc(p)+'</span>';
 let h='<div class="rc-c">'+(logo?'<img class="rc-logo" src="'+logo+'" alt="">':'')+'<div class="rc-name">'+ph($('fn').value,t.nameP)+'</div>'+(($('fe').value||$('fa').value)?'<div class="rc-sub">'+esc($('fe').value)+(($('fe').value&&$('fa').value)?'\n':'')+esc($('fa').value)+'</div>':'')+'</div>'+
 '<div class="rc-line"></div><div class="rc-row"><span><b>'+t.inv+'</b></span><span class="a">'+esc($('no').value)+'</span></div>'+
 ($('d1').value?'<div class="rc-row"><span>'+t.iss+'</span><span class="a">'+dt($('d1').value)+'</span></div>':'')+
 ($('d2').value?'<div class="rc-row"><span>'+t.dueL+'</span><span class="a">'+dt($('d2').value)+'</span></div>':'')+
 '<div class="rc-line"></div><div class="pl">'+t.to+'</div><div>'+ph($('tn').value,t.clientP)+'</div>'+($('ta').value?'<div class="rc-sub">'+esc($('ta').value)+'</div>':'')+
 '<div class="rc-line"></div>'+
 items.map(i=>'<div class="rc-it"><div class="rc-row"><span>'+ph(i.d,t.itemP)+'</span><span class="a">'+money((+i.q||0)*(+i.r||0))+'</span></div><div class="rc-q">'+(+i.q||0).toLocaleString(loc())+' \u00d7 '+money(+i.r||0)+'</div></div>').join('')+
 '<div class="rc-line"></div><div class="rc-row"><span>'+t.sub2+'</span><span class="a">'+money(sub)+'</span></div>'+
 (dp?'<div class="rc-row"><span>'+t.disc2+' '+dp.toLocaleString(loc())+'%</span><span class="a">'+money(-dsc)+'</span></div>':'')+
 (tp?'<div class="rc-row"><span>'+t.tax2+' '+tp.toLocaleString(loc())+'%</span><span class="a">'+money(tax)+'</span></div>':'')+
 '<div class="rc-row rc-total"><span>'+t.total+'</span><span class="a">'+money(tot)+'</span></div>'+
 ($('nt').value?'<div class="rc-line"></div><div class="rc-sub"><b>'+t.nl+':</b> '+esc($('nt').value)+'</div>':'')+
 '<div class="rc-line"></div><div class="rc-th">'+t.thanks+'</div>';
 $('paper').innerHTML=h}
const PG=$('pg');
function setFmt(f){F=f;['fA4','fA5','fRc'].forEach(id=>$(id).classList.toggle('on',$(id).dataset.f===f));
 PG.textContent=f==='rc'?'@page{size:80mm 297mm;margin:4mm 3mm}':f==='a5'?'@page{size:A5;margin:10mm}':'@page{size:A4;margin:12mm}';render()}
$('fA4').onclick=()=>setFmt('a4');$('fA5').onclick=()=>setFmt('a5');$('fRc').onclick=()=>setFmt('rc');
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k){items[+e.target.dataset.i][k]=e.target.value;render();return}if(e.target.closest('.fm'))render()});
document.addEventListener('change',e=>{if(e.target.id==='cur'){drawItems();render()}});
document.addEventListener('click',e=>{const r=e.target.dataset&&e.target.dataset.rm;if(r!==undefined&&r!==''){items.splice(+r,1);drawItems();render()}});
$('add').onclick=()=>{items.push({d:'',q:1,r:0});drawItems();render()};
$('lg').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{logo=r.result;$('lgp').src=logo;$('lgp').style.display='block';render()};r.readAsDataURL(f)};
$('pdf').onclick=()=>window.print();
$('bEn').onclick=()=>setLang('en');$('bAr').onclick=()=>setLang('ar');
const today=new Date(),iso=d=>d.toISOString().slice(0,10);$('d1').value=iso(today);const d2=new Date(today);d2.setDate(d2.getDate()+14);$('d2').value=iso(d2);
if(location.hash==='#ar'||/^\/ar\/invoice\/?$/.test(location.pathname))L='ar';
if(location.hash.indexOf('receipt')>-1)F='rc';else if(location.hash.indexOf('a5')>-1)F='a5';
setLang(L);setFmt(F);

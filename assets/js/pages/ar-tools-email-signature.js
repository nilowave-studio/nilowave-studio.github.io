const $=id=>document.getElementById(id);const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function build(){const n=esc($('nm').value||'اسمك'),r=esc($('rl').value),e=esc($('em').value),p=esc($('ph').value),w=esc($('web').value.replace(/^https?:\/\//,'')),c=/^#[0-9a-fA-F]{6}$/.test($('ac').value)?$('ac').value:'#C9A24B';
const l=[];if(e)l.push('<a href="mailto:'+e+'" style="color:var(--kt-555);text-decoration:none">'+e+'</a>');if(p)l.push(p);if(w)l.push('<a href="https://'+w+'" style="color:'+c+';text-decoration:none">'+w+'</a>');
const html='<table dir="rtl" cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;font-size:14px;color:#222"><tr><td style="border-right:3px solid '+c+';padding-right:12px"><div style="font-size:16px;font-weight:bold">'+n+'</div>'+(r?'<div style="color:var(--kt-666)">'+r+'</div>':'')+(l.length?'<div style="margin-top:6px;color:var(--kt-555)">'+l.join(' &nbsp;|&nbsp; ')+'</div>':'')+'</td></tr></table>';
const txt=[ $('nm').value||'اسمك',$('rl').value,[ $('em').value,$('ph').value,$('web').value].filter(Boolean).join(' | ')].filter(Boolean).join('\n');return{html,txt}}
function up(){$('pv').innerHTML=build().html}
document.querySelectorAll('input').forEach(i=>i.addEventListener('input',up));up();
function cp(t){navigator.clipboard.writeText(t).then(()=>{$('ok').textContent='تم النسخ.'},()=>{$('ok').textContent='تعذّر النسخ، حدّد النص وانسخه يدويًا.'})}
$('cph').onclick=()=>cp(build().html);$('cpt').onclick=()=>cp(build().txt);

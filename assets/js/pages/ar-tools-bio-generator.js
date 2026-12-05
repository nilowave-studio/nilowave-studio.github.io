const $=id=>document.getElementById(id);
function up(){const n=$('nm').value.trim(),job=$('job').value.trim(),who=$('who').value.trim(),res=$('res').value.trim(),loc=$('loc').value.trim();
const nm=$('nm').value.trim();
if(!job){$('out').innerHTML='<div class="box">أضف ما تعمله لتظهر النبذة.</div>';return}
const s=(nm?nm+'، ':'')+'أنا '+job+(loc?' في '+loc:'')+(who?' وأساعد '+who:'')+'.';
const m=s+(res?' '+res+'.':'');
const l=m+' تواصل معي لنناقش مشروعك.';
const c=t=>'<div class="box">'+t.replace(/</g,'&lt;')+'</div><button class="btn" data-copy-prev>نسخ</button>';
$('out').innerHTML='<p class="lab" style="margin-top:20px">جملة واحدة</p>'+c(s)+'<p class="lab" style="margin-top:20px">نسخة قصيرة</p>'+c(m)+'<p class="lab" style="margin-top:20px">مع دعوة للتواصل</p>'+c(l)}
document.querySelectorAll('input').forEach(i=>i.addEventListener('input',up));up();

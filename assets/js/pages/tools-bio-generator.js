const $=id=>document.getElementById(id);
function up(){const n=$('nm').value.trim()||'I',job=$('job').value.trim(),who=$('who').value.trim(),res=$('res').value.trim(),loc=$('loc').value.trim();
const nm=$('nm').value.trim();const first=nm?nm+' is':'I am';const me=nm?nm:'I';
if(!job){$('out').innerHTML='<div class="box">Add what you do to see your bio.</div>';return}
const s=(nm?nm+' is a ':'I am a ')+job+(loc?' based in '+loc:'')+(who?' who helps '+who:'')+'.';
const m=s+(res?' '+(nm?nm+' has ':'I have ')+res+'.':'');
const l=m+' '+(nm?'Get in touch to talk about your project.':'Get in touch to talk about your project.');
const c=t=>'<div class="box">'+t.replace(/</g,'&lt;')+'</div><button class="btn" data-copy-prev>Copy</button>';
$('out').innerHTML='<p class="lab" style="margin-top:20px">One line</p>'+c(s)+'<p class="lab" style="margin-top:20px">Short</p>'+c(m)+'<p class="lab" style="margin-top:20px">With a call to action</p>'+c(l)}
document.querySelectorAll('input').forEach(i=>i.addEventListener('input',up));up();


const $=id=>document.getElementById(id);
const P=[['Instagram bio','instagram','social','bio_link'],['TikTok bio','tiktok','social','bio_link'],['YouTube description','youtube','video','description'],['Newsletter','newsletter','email','newsletter'],['Pinterest pin','pinterest','social','pin'],['LinkedIn post','linkedin','social','post'],['X / Twitter','twitter','social','post'],['WhatsApp','whatsapp','messaging','share']];
const ch=$('chips');P.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=p[0];b.onclick=()=>{$('s').value=p[1];$('m').value=p[2];$('n').value=p[3];$('extra').classList.remove('hid');document.querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');build()};ch.appendChild(b)});
$('more').onclick=()=>{$('extra').classList.toggle('hid')};
const cl=(v,on)=>{v=v.trim();return on?v.toLowerCase().replace(/\s+/g,'_').replace(/[^\p{L}\p{N}_\-.]/gu,''):v};
let cur='';
function build(){
 const on=$('clean').checked,raw=$('u').value.trim(),m=$('msg');m.className='msg';m.textContent='';
 const vals={utm_source:cl($('s').value,on),utm_medium:cl($('m').value,on),utm_campaign:cl($('c').value,on),utm_term:cl($('t').value,on),utm_content:cl($('n').value,on)};
 cur='';$('copy').disabled=$('save').disabled=true;
 if(!raw||!vals.utm_source||!vals.utm_medium||!vals.utm_campaign){$('o').textContent='Fill in the URL, source, medium and campaign.';return}
 let u;try{u=new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(raw)?raw:'https://'+raw)}catch(e){u=null}
 if(!u||!/^https?:$/.test(u.protocol)||!u.hostname.includes('.')){$('o').textContent='That does not look like a valid web address.';m.className='msg err';m.textContent='Check the URL, for example https://yourstore.com/page';return}
 const had=[...u.searchParams.keys()].some(k=>k.startsWith('utm_'));
 Object.keys(vals).forEach(k=>{u.searchParams.delete(k);if(vals[k])u.searchParams.set(k,vals[k])});
 cur=u.toString();
 const base=cur.split('?')[0],q=cur.slice(base.length).replace(/#.*$/,''),h=u.hash;
 const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
 $('o').innerHTML='<span class="b">'+esc(base)+'</span>'+q.replace(/([?&])([^=]+)=([^&]*)/g,(a,s,k,v)=>'<span class="q">'+s+'</span><span class="k">'+esc(k)+'</span>=<span class="b">'+esc(v)+'</span>')+(h?'<span class="b">'+esc(h)+'</span>':'');
 $('copy').disabled=$('save').disabled=false;
 if(had){m.textContent='This URL already had UTM tags. They were replaced.'}
}
['u','s','m','c','t','n','clean'].forEach(i=>$(i).addEventListener('input',build));
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(cur)}catch(e){const t=document.createElement('textarea');t.value=cur;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}$('msg').className='msg';$('msg').textContent='Copied.'};
let H=[];try{H=JSON.parse(localStorage.getItem('nw_utm')||'[]')}catch(e){}
function draw(){$('hist').style.display=H.length?'block':'none';$('hl').innerHTML='';H.forEach((x,i)=>{const d=document.createElement('div');d.className='h';const t=document.createElement('div');const b=document.createElement('b');b.textContent=x.l;const s=document.createElement('small');s.textContent=x.u;t.append(b,s);const c=document.createElement('button');c.textContent='Copy';c.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(x.u);c.textContent='Copied';setTimeout(()=>c.textContent='Copy',1200)};const r=document.createElement('button');r.className='x';r.textContent='\u00d7';r.setAttribute('aria-label','Remove');r.onclick=()=>{H.splice(i,1);sv();draw()};d.append(t,c,r);$('hl').appendChild(d)})}
function sv(){try{localStorage.setItem('nw_utm',JSON.stringify(H))}catch(e){}}
$('save').onclick=()=>{if(!cur)return;H=H.filter(x=>x.u!==cur);H.unshift({u:cur,l:$('c').value.trim()+' / '+$('s').value.trim()});H=H.slice(0,15);sv();draw();$('msg').className='msg';$('msg').textContent='Saved.'};
$('clr').onclick=()=>{H=[];sv();draw()};
draw();build();

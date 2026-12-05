(function(){
var d=document,de=d.documentElement,q=function(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))};
var ar=de.lang==='ar',sp=location.search;
if(/[?&]lang=en/.test(sp)&&ar){location.replace('en/'+location.hash);return}
if(/[?&]lang=ar/.test(sp)&&!ar){location.replace('../'+location.hash);return}
var atlas=d.getElementById('atlas'),abEra=d.getElementById('abEra'),cur=4;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function setEra(n){
 cur=n;
 q('.era').forEach(function(e){e.classList.toggle('on',+e.getAttribute('data-era')===n)});
 q('.era-tab').forEach(function(a){if(+a.getAttribute('data-era')===n)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
 q('.lb').forEach(function(g){g.classList.toggle('on',+g.getAttribute('data-era')===n)});
 q('.m').forEach(function(m){m.classList.toggle('act',+m.getAttribute('data-era')===n);m.classList.remove('sel')});
 var t=d.querySelector('.era-tab[data-era="'+n+'"] .t');if(t&&abEra)abEra.textContent=t.textContent;
}
function showSite(k,scroll){
 var el=d.getElementById('s-'+k);if(!el)return;
 var m=d.querySelector('.era .site#s-'+k);var era=+el.closest('.era').getAttribute('data-era');
 setEra(era);
 q('details.site').forEach(function(x){x.open=(x===el)});
 q('.m').forEach(function(x){x.classList.toggle('sel',x.getAttribute('data-k')===k)});
 if(scroll)el.scrollIntoView({block:'start',behavior:reduce?'auto':'smooth'});
}
de.className=de.className.replace('nojs','js');
q('.era-tab').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();setEra(+a.getAttribute('data-era'));history.replaceState(null,'','#era-'+a.getAttribute('data-era'))})});
q('.m').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();showSite(a.getAttribute('data-k'),true)})});
q('details.site').forEach(function(x){x.addEventListener('toggle',function(){var k=x.id.slice(2);q('.m').forEach(function(m){m.classList.toggle('sel',x.open&&m.getAttribute('data-k')===k)})})});
q('.tomap').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();atlas.scrollIntoView({block:'start',behavior:reduce?'auto':'smooth'})})});
var h=location.hash;
if(/^#s-/.test(h))showSite(h.slice(3),false);
else if(/^#era-\d$/.test(h))setEra(+h.slice(5));
else if(/[?&]era=[1-6]/.test(sp))setEra(+sp.match(/[?&]era=(\d)/)[1]);else setEra(4);
var srcs=d.getElementById('sources');if(/^#sources/.test(location.hash)||/[?&]src=1/.test(sp)){srcs.open=true;if(/src=1/.test(sp))q('details.srcd').forEach(function(x){x.open=true})}q('a[href="#sources"]').forEach(function(a){a.addEventListener('click',function(){srcs.open=true})});
})();

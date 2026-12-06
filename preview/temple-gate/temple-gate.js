/* Temple gates: before big sections, two carved pylon towers slide apart as you scroll and light pours from the doorway. Fails safe. */
(function(){
 try{
  if(window.__templeGate) return; window.__templeGate=1;
  var ids=['museum','about','stores'];
  var css=document.createElement('style');
  css.textContent='.tg{position:relative;height:132px;max-width:600px;margin:12px auto 0;pointer-events:none;overflow:hidden}'+
  '.tg svg{position:absolute;inset:0;width:100%;height:100%}'+
  '.tg .tg-l{transform:translateX(calc(var(--tg-o,0)*-1px))}'+
  '.tg .tg-r{transform:translateX(calc(var(--tg-o,0)*1px))}'+
  '.tg .tg-light{opacity:calc(.55 + var(--tg-p,0)*.45)}'+
  '.tg .tg-bloom{opacity:calc(.25 + var(--tg-p,0)*.75)}'+
  '.tg .tg-rays{opacity:calc(var(--tg-p,0)*.8)}'+
  '.tg .tg-gl{fill:none;stroke:#e8c870;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}'+
  '.tg .tg-gs{fill:#e8c870}'+
  'html[data-theme=light] .tg .tg-gl{stroke:#7a5c1c}html[data-theme=light] .tg .tg-gs{fill:#7a5c1c}'+
  '@media(prefers-reduced-motion:reduce){.tg .tg-l{transform:translateX(-62px)!important}.tg .tg-r{transform:translateX(62px)!important}.tg .tg-light,.tg .tg-bloom,.tg .tg-rays{opacity:1!important}}';
  document.head.appendChild(css);
  var items=[];
  function defs(k){
    var th=document.documentElement.getAttribute('data-theme')==='light';
    var a=th?['#f3e9d0','#e2d3ad','#bfa56a']:['#1b2a4a','#0f1a33','#070d1c'];
    return '<defs>'+
     '<linearGradient id="tgb'+k+'" x1="0" x2="1"><stop offset="0" stop-color="'+a[0]+'"/><stop offset=".55" stop-color="'+a[1]+'"/><stop offset="1" stop-color="'+a[2]+'"/></linearGradient>'+
     '<linearGradient id="tgs'+k+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>'+
     '<linearGradient id="tgc'+k+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e2a8"/><stop offset="1" stop-color="#9c7a2e"/></linearGradient>'+
     '<linearGradient id="tgL'+k+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset=".35" stop-color="#ffe9a6"/><stop offset="1" stop-color="#e0b04a"/></linearGradient>'+
     '<radialGradient id="tgR'+k+'"><stop offset="0" stop-color="#ffe9a6" stop-opacity=".55"/><stop offset=".55" stop-color="#e8c870" stop-opacity=".22"/><stop offset="1" stop-color="#c9a24b" stop-opacity="0"/></radialGradient>'+
     '<radialGradient id="tgC'+k+'" cx=".5" cy=".92" r=".95"><stop offset="0" stop-color="#fffdf4" stop-opacity=".95"/><stop offset=".4" stop-color="#ffe9a6" stop-opacity=".62"/><stop offset=".78" stop-color="#e0b04a" stop-opacity=".16"/><stop offset="1" stop-color="#e0b04a" stop-opacity="0"/></radialGradient>'+
     '<radialGradient id="tgF'+k+'" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffdf4" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9a6" stop-opacity="0"/></radialGradient>'+
     '<g id="tga'+k+'" fill="none" stroke="#e8c870" stroke-width="1.5" stroke-linecap="round"><circle cx="0" cy="-4" r="3.2"/><path d="M0 -.8V9M-4 3H4"/></g>'+
     '<g id="tge'+k+'" fill="none" stroke="#e8c870" stroke-width="1.5" stroke-linecap="round"><path d="M-7 0Q0-6 7 0Q0 6-7 0z"/><circle cx="0" cy="0" r="1.8" fill="#e8c870" stroke="none"/><path d="M-3 5Q-4 8-7 9M2 5l1 5"/></g>'+
     '<g id="tgw'+k+'" fill="none" stroke="#e8c870" stroke-width="1.5" stroke-linecap="round"><path d="M-8 -3q2.5-3 4 0t4 0 4 0 4 0M-8 2q2.5-3 4 0t4 0 4 0 4 0M-8 7q2.5-3 4 0t4 0 4 0 4 0"/></g>'+
     '<g id="tgf'+k+'" fill="none" stroke="#e8c870" stroke-width="1.5" stroke-linecap="round"><path d="M0 -8V9"/><path d="M0 -7Q7-3 0 3Q-7-3 0-7M0 3Q6 6 0 9"/></g>'+
     '<g id="tgk'+k+'" fill="none" stroke="#e8c870" stroke-width="1.6" stroke-linecap="round"><rect x="-11" y="-19" width="22" height="38" rx="11"/><path d="M-5 -9h10M-5 -3h10M-5 3h10M-5 9h10"/><path d="M-11 19h22"/></g>'+
    '</defs>';
  }
  function tower(side,k){
    var g=side==='l'?-1:1, c=280, inner=c+g*26, outer=c+g*226, oTop=c+g*204;
    var body='M'+inner+' 120L'+inner+' 24L'+oTop+' 24L'+outer+' 120Z';
    var s='<g class="tg-'+side+'">';
    s+='<path d="'+body+'" fill="url(#tgb'+k+')" stroke="#c9a24b" stroke-width="1.6"/>';
    s+='<path d="'+body+'" fill="url(#tgs'+k+')"/>';
    /* torus rolls on the edges */
    s+='<path d="M'+(inner+g*5)+' 120L'+(inner+g*5)+' 26" stroke="#c9a24b" stroke-width="1" opacity=".7"/>';
    s+='<path d="M'+(outer-g*7)+' 120L'+(oTop-g*5)+' 26" stroke="#c9a24b" stroke-width="1" opacity=".7"/>';
    /* cavetto cornice */
    var cx0=inner-g*4, cx1=oTop+g*10;
    s+='<path d="M'+cx0+' 25L'+cx0+' 14Q'+((cx0+cx1)/2)+' 4 '+cx1+' 14L'+cx1+' 25Z" fill="url(#tgc'+k+')" stroke="#7a5c1c" stroke-width=".8"/>';
    s+='<path d="M'+cx0+' 25H'+cx1+'" stroke="#7a5c1c" stroke-width="1.2"/>';
    /* carved rows */
    var rows=[38,56,74,92,110], cols=[40,64,88,112,136], gl=['a','e','w','f'];
    s+='<path d="M'+(inner+g*14)+' 33H'+(oTop-g*14)+'" stroke="#c9a24b" stroke-width=".8" opacity=".6"/>';
    rows.forEach(function(y,ri){cols.forEach(function(dx,ci){
      if(dx>=118 && ri>=1 && ri<=4) return; /* room for the cartouche */
      s+='<use href="#tg'+gl[(ri+ci)%4]+k+'" transform="translate('+(c+g*(26+dx*.82))+' '+y+') scale(1.15)"/>';
    });});
    s+='<use href="#tgk'+k+'" transform="translate('+(c+g*162)+' 74) scale(1.25)"/>';
    s+='<path d="M'+inner+' 120L'+inner+' 24" stroke="#fff3c8" stroke-width="1.4" opacity=".55"/>';
    return s+'</g>';
  }
  ids.forEach(function(id,i){
    var s=document.getElementById(id); if(!s||!s.parentNode) return;
    var k=id, d=document.createElement('div'); d.className='tg'; d.setAttribute('aria-hidden','true');
    d.innerHTML='<svg viewBox="0 0 560 132" preserveAspectRatio="xMidYMax meet">'+defs(k)+
      '<ellipse class="tg-bloom" cx="280" cy="86" rx="120" ry="56" fill="url(#tgR'+k+')"/>'+
      '<ellipse class="tg-light" cx="280" cy="62" rx="40" ry="66" fill="url(#tgC'+k+')"/>'+
      '<ellipse class="tg-light" cx="280" cy="110" rx="30" ry="16" fill="url(#tgF'+k+')"/>'+
      tower('l',k)+tower('r',k)+
      '<rect x="0" y="120" width="560" height="12" fill="url(#tgs'+k+')" opacity=".5"/>'+
      '<path d="M0 120H560" stroke="#c9a24b" stroke-width="1.4" opacity=".7"/></svg>';
    s.parentNode.insertBefore(d,s); items.push(d);
  });
  function upd(){
    var vh=innerHeight;
    items.forEach(function(d){
      var r=d.getBoundingClientRect(); if(r.bottom<0||r.top>vh) return;
      var p=1-(r.top-vh*.3)/(vh*.55); p=Math.max(0,Math.min(1,p));
      d.style.setProperty('--tg-p',p.toFixed(3)); d.style.setProperty('--tg-o',(p*84).toFixed(1));
    });
  }
  var t=false; addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(function(){t=false;try{upd()}catch(e){}});}},{passive:true});
  addEventListener('resize',upd); upd();
 }catch(e){ document.querySelectorAll('.tg').forEach(function(n){n.remove();}); }
})();

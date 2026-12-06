/* Temple gate v3: one gate, above the map section ("Egypt, era by era").
   Two carved pylons, cavetto cornices, a winged sun disc over the doorway and light pouring through.
   The pylons slide apart as the section scrolls into view. Fails safe. */
(function(){
 try{
  if(window.__templeGate) return; window.__templeGate=1;
  var target=document.getElementById('map-feature'); if(!target||!target.parentNode) return;
  var ar=(document.documentElement.getAttribute('lang')||'').indexOf('ar')===0||document.documentElement.getAttribute('dir')==='rtl';
  var T1=ar?'\u0627\u0644\u062e\u0631\u064a\u0637\u0629 \u0628\u0648\u0627\u0628\u0629':'The map is a gate';
  var T2=ar?'\u0627\u062f\u062e\u0644 \u0645\u0646\u0647\u0627 \u0625\u0644\u0649 \u0645\u0635\u0631 \u0639\u0628\u0631 \u0627\u0644\u0639\u0635\u0648\u0631.':'Step through to Egypt, era by era.';
  var css=document.createElement('style');
  css.textContent='.tg{position:relative;max-width:600px;margin:18px auto 6px;pointer-events:none;text-align:center}'+
  '.tg svg{display:block;width:100%;height:auto;overflow:hidden}'+
  '.tg .tg-l{transform:translateX(calc(var(--tg-o,0)*-1px))}'+
  '.tg .tg-r{transform:translateX(calc(var(--tg-o,0)*1px))}'+
  '.tg .tg-light{opacity:calc(.5 + var(--tg-p,0)*.5)}'+
  '.tg .tg-bloom{opacity:calc(.25 + var(--tg-p,0)*.75)}'+
  '.tg .tg-gl{fill:none;stroke:#e8c870;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}'+
  '.tg-cap{margin:2px 0 0;padding:0 18px;opacity:calc(.35 + var(--tg-p,0)*.65)}'+
  '.tg-t1{font-family:"Cormorant Garamond",Georgia,serif;font-size:1.35rem;font-weight:600;letter-spacing:.04em;color:#e8c870;margin:0}'+
  '.tg-t2{font-size:.9rem;line-height:1.5;color:#b8c0d0;margin:4px 0 0}'+
  '[dir=rtl] .tg-t1{font-family:"Noto Sans Arabic","Cormorant Garamond",serif;letter-spacing:0}'+
  'html[data-theme=light] .tg-t1{color:#7a5c1c}html[data-theme=light] .tg-t2{color:#4a5568}'+
  '@media(max-width:640px){body .tg{margin-left:-30px;margin-right:0;width:calc(100% + 30px);max-width:none;box-sizing:border-box}body .tg svg{margin:0 24px;width:calc(100% - 48px)}body .tg-cap{padding:0 54px 0 24px}}'+
  '@media(prefers-reduced-motion:reduce){.tg .tg-l{transform:translateX(-30px)!important}.tg .tg-r{transform:translateX(30px)!important}.tg .tg-light,.tg .tg-bloom,.tg-cap{opacity:1!important}}';
  document.head.appendChild(css);
  var th=document.documentElement.getAttribute('data-theme')==='light';
  var A=th?['#f3e9d0','#e2d3ad','#bfa56a']:['#22345c','#142243','#080f22'];
  function defs(){return '<defs>'+
   '<linearGradient id="gb" x1="0" x2="1"><stop offset="0" stop-color="'+A[0]+'"/><stop offset=".5" stop-color="'+A[1]+'"/><stop offset="1" stop-color="'+A[2]+'"/></linearGradient>'+
   '<linearGradient id="gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>'+
   '<linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e2a8"/><stop offset=".5" stop-color="#d9b25a"/><stop offset="1" stop-color="#8f6d25"/></linearGradient>'+
   '<linearGradient id="gr" x1="0" x2="1"><stop offset="0" stop-color="#050a18" stop-opacity=".85"/><stop offset="1" stop-color="#050a18" stop-opacity="0"/></linearGradient>'+
   '<radialGradient id="gd" cx=".5" cy=".95" r="1"><stop offset="0" stop-color="#fffdf4"/><stop offset=".35" stop-color="#ffe9a6" stop-opacity=".8"/><stop offset=".75" stop-color="#e0b04a" stop-opacity=".25"/><stop offset="1" stop-color="#c9a24b" stop-opacity="0"/></radialGradient>'+
   '<radialGradient id="gm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a6" stop-opacity=".55"/><stop offset="1" stop-color="#c9a24b" stop-opacity="0"/></radialGradient>'+
   '<linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a6" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a6" stop-opacity="0"/></linearGradient>'+
   '<g id="ga" class="tg-gl"><circle cx="0" cy="-4" r="3.4"/><path d="M0 -.6V9M-4 3.2H4"/></g>'+
   '<g id="ge" class="tg-gl"><path d="M-7 0Q0-6 7 0Q0 6-7 0z"/><circle r="1.8" fill="#e8c870" stroke="none"/><path d="M-3 5Q-4 8-7 9M2 5l1 5"/></g>'+
   '<g id="gw" class="tg-gl"><path d="M-8 -3q2-3 4 0t4 0 4 0 4 0M-8 2q2-3 4 0t4 0 4 0 4 0M-8 7q2-3 4 0t4 0 4 0 4 0"/></g>'+
   '<g id="gf2" class="tg-gl"><path d="M0 -8V9M0 -7Q7-3 0 3Q-7-3 0-7M0 3Q6 6 0 9"/></g>'+
   '<g id="gj" class="tg-gl"><path d="M0 -9V9M-5 -5H5M-4.5 -1H4.5M-4 3H4M-6 9H6"/></g>'+
   '</defs>';}
  function tower(s){
    var g=s==='l'?-1:1,c=280,inner=c+g*46,outer=c+g*236,topO=c+g*214,top=40,bot=176;
    var body='M'+inner+' '+bot+'L'+inner+' '+top+'L'+topO+' '+top+'L'+outer+' '+bot+'Z';
    var o='<g class="tg-'+s+'">';
    o+='<path d="'+body+'" fill="url(#gb)" stroke="#c9a24b" stroke-width="1.6"/><path d="'+body+'" fill="url(#gv)"/>';
    /* doorway reveal: dark inner face for depth */
    var rv=g*14; o+='<path d="M'+inner+' '+bot+'L'+inner+' '+top+'L'+(inner+rv)+' '+(top+2)+'L'+(inner+rv)+' '+bot+'Z" fill="#050a18" opacity=".55"/>';
    o+='<path d="M'+inner+' '+bot+'L'+inner+' '+top+'" stroke="#fff3c8" stroke-width="1.5" opacity=".7"/>';
    /* torus rolls */
    o+='<path d="M'+(inner+g*7)+' '+bot+'L'+(inner+g*7)+' '+(top+4)+'" stroke="#c9a24b" stroke-width="1.1" stroke-dasharray="2 2.4" opacity=".8"/>';
    o+='<path d="M'+(outer-g*8)+' '+bot+'L'+(topO-g*6)+' '+(top+4)+'" stroke="#c9a24b" stroke-width="1.1" stroke-dasharray="2 2.4" opacity=".8"/>';
    /* cavetto cornice, two steps */
    var x0=inner-g*5,x1=topO+g*9,m=(x0+x1)/2;
    o+='<path d="M'+x0+' '+(top+1)+'L'+x0+' '+(top-12)+'Q'+m+' '+(top-26)+' '+x1+' '+(top-12)+'L'+x1+' '+(top+1)+'Z" fill="url(#gg)" stroke="#7a5c1c" stroke-width=".8"/>';
    o+='<path d="M'+x0+' '+(top-5)+'Q'+m+' '+(top-17)+' '+x1+' '+(top-5)+'" stroke="#7a5c1c" stroke-width=".7" fill="none"/>';
    /* relief registers: frame, columns of signs, cartouche */
    var fx0=inner+g*20,fx1=topO-g*14, fl=Math.min(fx0,fx1), fw=Math.abs(fx1-fx0);
    o+='<rect x="'+(fl)+'" y="58" width="'+fw+'" height="104" rx="2" fill="none" stroke="#c9a24b" stroke-width=".9" opacity=".75"/>';
    o+='<path d="M'+fl+' 74H'+(fl+fw)+'M'+fl+' 146H'+(fl+fw)+'" stroke="#c9a24b" stroke-width=".7" opacity=".5"/>';
    var gl=['ga','ge','gw','gf2','gj'], cols=[0.14,0.34,0.54], ci=0;
    cols.forEach(function(t,ci2){ for(var r=0;r<5;r++){ var y=88+r*15.5, x=fx0+g*(fw*t); o+='<use href="#'+gl[(r+ci2*2)%5]+'" transform="translate('+x.toFixed(1)+' '+y+') scale(1.15)"/>'; } });
    var cx=fx0+g*(fw*.82);
    o+='<rect x="'+(cx-9)+'" y="84" width="18" height="60" rx="9" fill="none" stroke="#e8c870" stroke-width="1.5"/>'+
       '<path d="M'+(cx-5)+' 96h10M'+(cx-5)+' 106h10M'+(cx-5)+' 116h10M'+(cx-5)+' 126h10" stroke="#e8c870" stroke-width="1.4" stroke-linecap="round"/>'+
       '<path d="M'+(cx-9)+' 144h18" stroke="#e8c870" stroke-width="1.5"/>';
    o+='<rect x="'+Math.min(inner,outer)+'" y="'+(bot-8)+'" width="190" height="8" fill="url(#gv)" opacity=".5"/>';
    return o+'</g>';
  }
  var d=document.createElement('div'); d.className='tg'; d.setAttribute('aria-hidden','true');
  d.innerHTML='<svg viewBox="0 0 560 190" preserveAspectRatio="xMidYMax meet">'+defs()+
    '<ellipse class="tg-bloom" cx="280" cy="124" rx="150" ry="62" fill="url(#gm)"/>'+
    '<path class="tg-light" d="M244 60H316L350 176H210Z" fill="url(#gd)"/>'+
    '<path class="tg-light" d="M210 176H350L430 190H130Z" fill="url(#gf)"/>'+
    tower('l')+tower('r')+
    /* lintel with winged sun disc, fixed above the doorway */
    '<rect x="228" y="52" width="104" height="9" rx="1.5" fill="url(#gg)" stroke="#7a5c1c" stroke-width=".8"/>'+
    '<g class="tg-gl" stroke="#f6e2a8" stroke-width="1.3"><circle cx="280" cy="40" r="8" fill="#e8c870" stroke="#7a5c1c" stroke-width=".8"/>'+
    '<path d="M272 41Q250 34 232 42M272 44Q252 40 236 48M272 47Q256 46 242 54" fill="none"/><path d="M288 41Q310 34 328 42M288 44Q308 40 324 48M288 47Q304 46 318 54" fill="none"/></g>'+
    '<rect x="0" y="176" width="560" height="14" fill="url(#gv)" opacity=".5"/>'+
    '<path d="M0 176H560" stroke="#c9a24b" stroke-width="1.5" opacity=".75"/></svg>'+
    '<div class="tg-cap"><p class="tg-t1"></p><p class="tg-t2"></p></div>';
  d.querySelector('.tg-t1').textContent=T1; d.querySelector('.tg-t2').textContent=T2;
  target.parentNode.insertBefore(d,target);
  function upd(){
    var vh=innerHeight,r=d.getBoundingClientRect(); if(r.bottom<-50||r.top>vh+50) return;
    var p=1-(r.top-vh*.3)/(vh*.5); p=Math.max(0,Math.min(1,p));
    d.style.setProperty('--tg-p',p.toFixed(3)); d.style.setProperty('--tg-o',(p*34).toFixed(1));
  }
  var t=false; addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(function(){t=false;try{upd()}catch(e){}});}},{passive:true});
  addEventListener('resize',upd); upd();
 }catch(e){ var n=document.querySelector('.tg'); if(n) n.remove(); }
})();

/* Nile river bar: a thin river down the side of the page fills as you read; a felucca sails down it. Fails safe. */
(function(){
 try{
  if(window.__nileThread) return; window.__nileThread=1;
  var NS='http://www.w3.org/2000/svg';
  var bar=document.createElement('div'); bar.id='nile-river'; bar.setAttribute('aria-hidden','true');
  var css=document.createElement('style');
  css.textContent='#nile-river{position:fixed;left:0;top:64px;bottom:0;width:40px;z-index:40;pointer-events:none;background:linear-gradient(90deg,rgba(11,18,32,.92),rgba(11,18,32,.42));border-right:1px solid rgba(201,162,75,.22)}'+
  'html[data-theme=light] #nile-river{background:linear-gradient(90deg,rgba(247,243,232,.94),rgba(247,243,232,.5))}'+
  '#nile-river svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}'+
  '#nile-river .nr-bed{fill:none;stroke:rgba(201,162,75,.35);stroke-width:2;stroke-linecap:round}'+
  '#nile-river .nr-flow{fill:none;stroke:#3f9fb4;stroke-width:5;stroke-linecap:round;filter:drop-shadow(0 0 4px rgba(63,159,180,.7))}'+
  '#nile-river .nr-glint{fill:none;stroke:#f6e2a8;stroke-width:1.6;stroke-linecap:round;stroke-dasharray:3 12;opacity:.55;animation:nrg 2.4s linear infinite}'+
  '@keyframes nrg{to{stroke-dashoffset:-30}}'+
  '#nile-river .nr-yard{stroke-width:1.7;stroke:#f0d489;fill:none;stroke-linecap:round}'+
  '#nile-river .nr-mast{stroke-width:1.5;stroke:#f0d489;fill:none;stroke-linecap:round}'+
  '#nile-river .nr-hull{fill:#e3c068;stroke:none}'+
  '#nile-river .nr-sail{fill:#f6e2a8;fill-opacity:.88;stroke:#e3c068;stroke-width:.9}'+
  '@media(max-width:640px){#nile-river{width:30px}body{padding-left:30px}}'+
  '@media(prefers-reduced-motion:reduce){#nile-river .nr-glint{animation:none}}'+
  '@media(prefers-reduced-motion:no-preference){#nile-river .nr-bob{animation:nrs 5.98s linear infinite}}'+
  '@keyframes nrs{0%{transform:translateX(0) rotate(3deg)}25%{transform:translateX(1.6px) rotate(0)}50%{transform:translateX(0) rotate(-3deg)}75%{transform:translateX(-1.6px) rotate(0)}100%{transform:translateX(0) rotate(3deg)}}'+
  '';
  document.head.appendChild(css);
  var svg=document.createElementNS(NS,'svg'); bar.appendChild(svg); document.body.appendChild(bar);
  var flow,boat,bob,art,len=0,W=0,H=0,off=0,cur=.03,tgt=.03,t0=performance.now(),rm=matchMedia('(prefers-reduced-motion:reduce)').matches,loop=0;
  function el(t,c,a){var e=document.createElementNS(NS,t); if(c)e.setAttribute('class',c); for(var k in a)e.setAttribute(k,a[k]); svg.appendChild(e); return e;}
  function build(){
    var hd=document.querySelector('header.nv'); var top=hd?Math.round(hd.getBoundingClientRect().bottom):64;
    if(top>0) bar.style.top=top+'px';
    W=bar.clientWidth||40; H=bar.clientHeight||innerHeight-64;
    svg.setAttribute('viewBox','0 0 '+W+' '+H); svg.innerHTML='';
    var cx=W<34?W*0.66:W/2, n=Math.max(6,Math.round(H/90)), seg=H/n, d='M'+cx+' 0';
    for(var i=0;i<n;i++){var s=i%2?-1:1; d+=' Q'+(cx+s*5)+' '+(i*seg+seg/2)+' '+cx+' '+((i+1)*seg);}
    el('path','nr-bed',{d:d}); flow=el('path','nr-flow',{d:d}); el('path','nr-glint',{d:d});
    boat=el('g','nr-boat',{});
    svg.insertAdjacentHTML('afterbegin','<defs><radialGradient id="nrsm"><stop offset="0" stop-color="#e3c068" stop-opacity=".30"/><stop offset="1" stop-color="#e3c068" stop-opacity="0"/></radialGradient></defs>');
    art='<path class="nr-sail" d="M4 -38L12 -5H-20Z"/>'+
      '<path class="nr-hull" d="M-26 -5C-22 2 -12 4 0 4C14 4 24 -2 30 -13C24 -8 12 -5 0 -5C-10 -5 -20 -4 -26 -5Z"/>'+
      '<path class="nr-mast" d="M4 -38L12 -5"/>'+
      '<path class="nr-yard" d="M2.2 -40.5L15 1"/>';
    var sc=W<34?.3:.48; off=0;
    /* bow points down the river; sail sits on the left, inside the bar */
    boat.innerHTML='<g class="nr-bob"><g transform="rotate(90) scale('+sc+' '+(-sc)+')">'+art+'</g></g>';
    bob=boat.querySelector('.nr-bob');
    len=flow.getTotalLength(); flow.style.strokeDasharray=len; update();
  }
  function update(){
    var de=document.documentElement, max=de.scrollHeight-innerHeight, p=max>0?Math.min(1,Math.max(0,scrollY/max)):0;
    tgt=.03+.94*p; if(!loop) loop=requestAnimationFrame(tick);
  }
  function tick(now){
    cur+=(tgt-cur)*.1; if(Math.abs(tgt-cur)<.0004) cur=tgt;
    flow.style.strokeDashoffset=len*(1-cur);
    var pt=flow.getPointAtLength(len*cur);
    var by=Math.max(pt.y,12+(W<34?9:14)); /* keep the sail clear of the header at the very top */
    boat.setAttribute('transform','translate('+(pt.x+off).toFixed(1)+' '+(by-1).toFixed(1)+')');
    /* the boat's sway is a CSS animation on .nr-bob, so it costs nothing here */
    if(cur!==tgt) loop=requestAnimationFrame(tick); else loop=0;
  }
  var t=false; addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(function(){t=false;try{update()}catch(e){}});}},{passive:true});
  addEventListener('resize',function(){try{build()}catch(e){}});
  build();
 }catch(e){ var n=document.getElementById('nile-river'); if(n) n.remove(); }
})();

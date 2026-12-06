/* Nile river bar: a river under the header fills as you read; a felucca sails along it. Fails safe. */
(function(){
 try{
  if(window.__nileThread) return; window.__nileThread=1;
  var NS='http://www.w3.org/2000/svg', H=48;
  var bar=document.createElement('div'); bar.id='nile-river'; bar.setAttribute('aria-hidden','true');
  var css=document.createElement('style');
  css.textContent='#nile-river{position:fixed;left:0;right:0;top:64px;height:'+H+'px;z-index:40;pointer-events:none;background:linear-gradient(180deg,rgba(11,18,32,.92),rgba(11,18,32,.55));border-bottom:1px solid rgba(201,162,75,.28)}'+
  'html[data-theme=light] #nile-river{background:linear-gradient(180deg,rgba(247,243,232,.94),rgba(247,243,232,.6))}'+
  '#nile-river svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}'+
  '#nile-river .nr-bed{fill:none;stroke:rgba(201,162,75,.35);stroke-width:2;stroke-linecap:round}'+
  '#nile-river .nr-flow{fill:none;stroke:#3f9fb4;stroke-width:5;stroke-linecap:round;filter:drop-shadow(0 0 4px rgba(63,159,180,.7))}'+
  '#nile-river .nr-glint{fill:none;stroke:#f6e2a8;stroke-width:1.6;stroke-linecap:round;stroke-dasharray:3 12;opacity:.55}'+
  '#nile-river .nr-ln{fill:none;stroke:#e3c068;stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round}'+
  '#nile-river .nr-yard{stroke-width:1.7;stroke:#f0d489}'+
  '#nile-river .nr-mast{stroke-width:1.5;stroke:#f0d489}'+
  '#nile-river .nr-hull{fill:#e3c068;stroke:none}'+
  '#nile-river .nr-sail{fill:#f6e2a8;fill-opacity:.88;stroke:#e3c068;stroke-width:.9}'+
  '#nile-river .nr-rf{opacity:.28}'+
  'html[dir=rtl] #nile-river svg{transform:scaleX(-1)}'+
  '';
  document.head.appendChild(css);
  var svg=document.createElementNS(NS,'svg'); bar.appendChild(svg); document.body.appendChild(bar);
  var flow,boat,bob,len=0,W=0,cur=.05,tgt=.05,t0=performance.now(),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function el(t,c,a){var e=document.createElementNS(NS,t); if(c)e.setAttribute('class',c); for(var k in a)e.setAttribute(k,a[k]); svg.appendChild(e); return e;}
  function build(){
    var hd=document.querySelector('header.nv'); var top=hd?Math.round(hd.getBoundingClientRect().bottom):64;
    if(top>0) bar.style.top=top+'px';
    W=bar.clientWidth||390; svg.setAttribute('viewBox','0 0 '+W+' '+H); svg.innerHTML='';
    var y=H-10, n=Math.max(4,Math.round(W/60)), seg=W/n, d='M0 '+y;
    for(var i=0;i<n;i++){var s=i%2?-1:1; d+=' Q'+(i*seg+seg/2)+' '+(y+s*5)+' '+((i+1)*seg)+' '+y;}
    el('path','nr-bed',{d:d}); flow=el('path','nr-flow',{d:d}); el('path','nr-glint',{d:d});
    boat=el('g','nr-boat',{});
    svg.insertAdjacentHTML('afterbegin','<defs><radialGradient id="nrsm"><stop offset="0" stop-color="#e3c068" stop-opacity=".30"/><stop offset="1" stop-color="#e3c068" stop-opacity="0"/></radialGradient></defs>');
    var art='<path class="nr-sail" d="M4 -38L12 -5H-20Z"/>'+
      '<path class="nr-hull" d="M-26 -5C-22 2 -12 4 0 4C14 4 24 -2 30 -13C24 -8 12 -5 0 -5C-10 -5 -20 -4 -26 -5Z"/>'+
      '<path class="nr-mast" d="M4 -38L12 -5"/>'+
      '<path class="nr-yard" d="M2.2 -40.5L15 1"/>';
    boat.innerHTML='<ellipse cx="2" cy="9" rx="25" ry="2.4" fill="url(#nrsm)"/><g class="nr-bob"><g transform="scale(.78)">'+art+'</g></g>';
    bob=boat.querySelector('.nr-bob');
    len=flow.getTotalLength(); flow.style.strokeDasharray=len; update();
  }
  function update(){
    var de=document.documentElement, max=de.scrollHeight-innerHeight, p=max>0?Math.min(1,Math.max(0,scrollY/max)):0;
    tgt=.05+.9*p; if(!loop) loop=requestAnimationFrame(tick);
  }
  var loop=0;
  function tick(now){
    cur+=(tgt-cur)*.1; if(Math.abs(tgt-cur)<.0004) cur=tgt;
    flow.style.strokeDashoffset=len*(1-cur);
    var pt=flow.getPointAtLength(len*cur);
    boat.setAttribute('transform','translate('+pt.x.toFixed(1)+' '+(pt.y-2.1).toFixed(1)+')');
    var dy=rm?0:Math.sin((now-t0)/1000*1.05)*.9; /* slow, even bob: +-0.9px, hull stays in the water */
    bob.setAttribute('transform','translate(0 '+dy.toFixed(2)+') ');
    loop=requestAnimationFrame(tick);
  }
  var t=false; addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(function(){t=false;try{update()}catch(e){}});}},{passive:true});
  addEventListener('resize',function(){try{build()}catch(e){}});
  build();
 }catch(e){ var n=document.getElementById('nile-river'); if(n) n.remove(); }
})();

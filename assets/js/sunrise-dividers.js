/* Sunrise dividers: at each section boundary a small sun rises over a horizon line as it scrolls into view. */
(function(){
  if(window.__sunriseDiv) return; window.__sunriseDiv=1;
  var ids=['map-feature','proverb','museum','about','stores'];
  var css=document.createElement('style');
  css.textContent='.sr-div{position:relative;height:84px;max-width:560px;margin:6px auto 0;overflow:hidden;pointer-events:none}'+
  '.sr-div svg{position:absolute;inset:0;width:100%;height:100%}'+
  '.sr-sun{transform:translateY(var(--sr-y,46px));will-change:transform}'+
  '.sr-glow{opacity:var(--sr-o,0)}'+
  '.sr-line{stroke:#c9a24b;stroke-width:1.3;fill:none;stroke-linecap:round;stroke-dasharray:600;stroke-dashoffset:calc(600 - 600*var(--sr-p,0))}'+
  '.sr-wave{stroke:#3f7d8c;stroke-width:1.4;fill:none;opacity:.55;stroke-linecap:round}'+
  'html[data-theme=light] .sr-line{stroke:#a8863c}'+
  '@media(prefers-reduced-motion:reduce){.sr-sun{transform:translateY(8px)!important}.sr-glow{opacity:.6!important}.sr-line{stroke-dashoffset:0!important}}';
  document.head.appendChild(css);
  var items=[];
  ids.forEach(function(id){
    var s=document.getElementById(id); if(!s||!s.parentNode) return;
    var d=document.createElement('div'); d.className='sr-div'; d.setAttribute('aria-hidden','true');
    d.innerHTML='<svg viewBox="0 0 560 84" preserveAspectRatio="xMidYMax meet"><defs><clipPath id="src'+id+'"><rect width="560" height="66"/></clipPath><radialGradient id="srg'+id+'"><stop offset="0" stop-color="#f6e2a8"/><stop offset=".6" stop-color="#c9a24b"/><stop offset="1" stop-color="#a8863c"/></radialGradient><radialGradient id="srh'+id+'"><stop offset="0" stop-color="#c9a24b" stop-opacity=".45"/><stop offset="1" stop-color="#c9a24b" stop-opacity="0"/></radialGradient></defs>'+
    '<circle class="sr-glow" cx="280" cy="66" r="52" fill="url(#srh'+id+')" clip-path="url(#src'+id+')"/>'+
    '<g clip-path="url(#src'+id+')"><g class="sr-sun"><circle cx="280" cy="52" r="20" fill="url(#srg'+id+')"/></g></g>'+
        '<path class="sr-line" d="M0 66H245M315 66H560"/>'+
    '<path class="sr-wave" d="M250 69c8-4 14-4 20 0s14 4 20 0 14-4 20 0"/></svg>';
    s.parentNode.insertBefore(d,s); items.push(d);
  });
  function upd(){
    var vh=innerHeight;
    items.forEach(function(d){
      var r=d.getBoundingClientRect(); if(r.bottom<0||r.top>vh) return;
      var p=1-(r.top-vh*.35)/(vh*.55); p=Math.max(0,Math.min(1,p));
      d.style.setProperty('--sr-p',p.toFixed(3));
      d.style.setProperty('--sr-y',(46-46*p).toFixed(1)+'px');
      d.style.setProperty('--sr-o',(p*p).toFixed(3));
    });
  }
  var t=false; addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(function(){t=false;upd();});}},{passive:true});
  addEventListener('resize',upd); upd();
})();

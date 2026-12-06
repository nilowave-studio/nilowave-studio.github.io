/* Hero depth: the obelisk, sun, horizon and waves sit on different layers and shift as the phone tilts (or the pointer moves). Fails safe. */
(function(){
 try{
  if(window.__heroTilt) return; window.__heroTilt=1;
  var hero=document.querySelector('.hero'); if(!hero) return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var L=[['.ob',-14],['.sun-btn',10],['.moon-btn',10],['.horizon',18],['.waves',26],['.stars',-6]].map(function(a){return {el:hero.querySelector(a[0]),k:a[1]};}).filter(function(o){return o.el;});
  var tx=0,ty=0,cx=0,cy=0,raf=0,active=false;
  function frame(){
    cx+=(tx-cx)*.12; cy+=(ty-cy)*.12;
    L.forEach(function(o){o.el.style.translate=(cx*o.k).toFixed(2)+'px '+(cy*o.k*.6).toFixed(2)+'px';});
    raf=(Math.abs(tx-cx)>.002||Math.abs(ty-cy)>.002)?requestAnimationFrame(frame):0;
  }
  function set(x,y){tx=Math.max(-1,Math.min(1,x));ty=Math.max(-1,Math.min(1,y));if(!raf)raf=requestAnimationFrame(frame);}
  function onOri(e){ if(e.gamma==null) return; active=true; set((e.gamma||0)/25,((e.beta||0)-45)/30); }
  addEventListener('deviceorientation',onOri,true);
  /* iOS needs one tap to allow motion; nothing is shown. */
  if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function'){
    var ask=function(){removeEventListener('touchend',ask,true);try{DeviceOrientationEvent.requestPermission().catch(function(){});}catch(e){}};
    addEventListener('touchend',ask,true);
  }
  addEventListener('pointermove',function(e){ if(active||e.pointerType==='touch') return; set((e.clientX/innerWidth-.5)*2,(e.clientY/innerHeight-.5)*2); },{passive:true});
 }catch(e){}
})();

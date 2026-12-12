(function(){
var de=document.documentElement,KEY='nw-theme';
function get(){try{return localStorage.getItem(KEY)==='light'?'light':'dark'}catch(e){return 'dark'}}
function set(t){try{localStorage.setItem(KEY,t)}catch(e){}}
function apply(t){
 if(t==='light')de.setAttribute('data-theme','light');else de.removeAttribute('data-theme');
 var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',t==='light'?'#f6f1e6':'#0B1220');
 if(btn){btn.setAttribute('aria-checked',t==='light'?'true':'false')}
 var mb=document.querySelectorAll('#map-feature details.mf');
 for(var i=0;i<mb.length;i++){if(t==='light')mb[i].setAttribute('open','');else mb[i].removeAttribute('open')}
}
var ar=(de.lang||'').indexOf('ar')===0,btn,cord;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function build(){
 cord=document.createElement('div');cord.className='nw-cord';cord.setAttribute('data-nw-cord','');
 cord.innerHTML='<span class="nw-thread"></span><button class="nw-pull" type="button" role="switch" aria-checked="false"><span class="nw-bead"></span></button>';
 btn=cord.querySelector('button');
 btn.setAttribute('aria-label',ar?'الوضع الفاتح':'Light mode');
 btn.setAttribute('title',ar?'اسحب الحبل لتبديل الوضع':'Pull the cord to switch theme');
 document.body.appendChild(cord);
 var h=document.querySelector('header.nv')||document.querySelector('header.top');
 function pos(){var top=0;if(h){top=getComputedStyle(h).position==='fixed'?h.offsetHeight:(h.offsetTop+h.offsetHeight)}cord.style.setProperty('--cord-top',top+'px')}
 pos();addEventListener('resize',pos);
 if(!h)cord.style.setProperty('--cord-end','96px');
 apply(get());
 // spring
 var pull=0,vel=0,run=false,last=0;
 function paint(){cord.style.setProperty('--pull',pull.toFixed(1)+'px');cord.style.setProperty('--swing',(Math.max(-9,Math.min(9,vel*0.012))).toFixed(2)+'deg')}
 function step(t){var dt=Math.min(.032,(t-last)/1000||.016);last=t;var k=190,c=8.5;var a=-k*pull-c*vel;vel+=a*dt;pull+=vel*dt;paint();
  if(Math.abs(pull)<.2&&Math.abs(vel)<4){pull=0;vel=0;paint();run=false;return}requestAnimationFrame(step)}
 function go(){if(!run){run=true;last=performance.now();requestAnimationFrame(step)}}
 function toggle(){var t=get()==='light'?'dark':'light';set(t);
  if(!reduce){de.classList.add('nw-anim');setTimeout(function(){de.classList.remove('nw-anim')},450)}
  reveal(t);
  apply(t)}
 /* the new theme opens out of the switch itself: the old background is laid
    back over the page and pulled away in a circle from the point that was
    pressed. The theme is already applied underneath, so an interrupted or
    reduced-motion switch still lands on the right colours. */
 function reveal(t){
  if(reduce||!btn||!document.body||!document.body.animate)return;
  var from=t==='light'?'#0B1220':'#f6f1e6';
  var r=btn.getBoundingClientRect();
  var x=r.left+r.width/2,y=r.top+r.height/2;
  var rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  var v=document.createElement('div');
  v.setAttribute('aria-hidden','true');
  v.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:9998;background:'+from+';will-change:clip-path';
  document.body.appendChild(v);
  var a=v.animate([{clipPath:'circle('+rad+'px at '+x+'px '+y+'px)'},{clipPath:'circle(0px at '+x+'px '+y+'px)'}],
    {duration:560,easing:'cubic-bezier(.16,1,.3,1)',fill:'forwards'});
  a.finished.then(function(){v.remove()},function(){v.remove()});
 }
 function pullIt(){toggle();if(!reduce){pull=24;vel=0;paint();go()}}
 var drag=null;
 btn.addEventListener('pointerdown',function(e){drag={y:e.clientY,moved:false,id:e.pointerId};try{btn.setPointerCapture(e.pointerId)}catch(x){}run=false;});
 btn.addEventListener('pointermove',function(e){if(!drag)return;var dy=e.clientY-drag.y;if(Math.abs(dy)>3)drag.moved=true;if(drag.moved&&!reduce){pull=Math.max(0,Math.min(44,dy));vel=0;paint()}});
 function end(e){if(!drag)return;var d=drag;drag=null;try{btn.releasePointerCapture(d.id)}catch(x){}
  if(d.moved){if(pull>18)toggle();vel=Math.max(vel,0);go()}else{pullIt()} d.handled=true;btn.__skip=true;setTimeout(function(){btn.__skip=false},50)}
 btn.addEventListener('pointerup',end);btn.addEventListener('pointercancel',function(){drag=null;go()});
 btn.addEventListener('click',function(e){if(btn.__skip)return;pullIt()}); // keyboard Enter / Space
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

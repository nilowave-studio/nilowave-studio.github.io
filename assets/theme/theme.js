(function(){
var de=document.documentElement,KEY='nw-theme';
function get(){try{return localStorage.getItem(KEY)==='light'?'light':'dark'}catch(e){return 'dark'}}
function set(t){try{localStorage.setItem(KEY,t)}catch(e){}}
function apply(t){
 appliedTheme=t;
 if(t==='light')de.setAttribute('data-theme','light');else de.removeAttribute('data-theme');
 var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',t==='light'?'#f6f1e6':'#0B1220');
 if(btn){btn.setAttribute('aria-checked',t==='light'?'true':'false')}
 var rows=document.querySelectorAll('.nvbot-theme');
 for(var j=0;j<rows.length;j++){rows[j].textContent=(t==='light')?(ar?'الوضع الليلي':'Dark mode'):(ar?'الوضع الفاتح':'Light mode');rows[j].setAttribute('aria-pressed',t==='light'?'true':'false')}
 var mb=document.querySelectorAll('#map-feature details.mf');
 for(var i=0;i<mb.length;i++){if(t==='light')mb[i].setAttribute('open','');else mb[i].removeAttribute('open')}
}
var ar=(de.lang||'').indexOf('ar')===0,btn,cord,appliedTheme=null,vtBusy=false;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function vtCss(){try{if(!('adoptedStyleSheets' in document)||typeof CSSStyleSheet!=='function')return;var ss=new CSSStyleSheet();ss.replaceSync('::view-transition-old(root),::view-transition-new(root){animation:none!important;mix-blend-mode:normal!important}::view-transition-old(root){z-index:1}::view-transition-new(root){z-index:2}html.nw-revealing,html.nw-revealing body,html.nw-revealing body *{transition:none!important}');document.adoptedStyleSheets=document.adoptedStyleSheets.concat([ss])}catch(e){}}
function build(){
vtCss();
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
  var vt=!reduce&&document.startViewTransition&&btn&&document.documentElement.animate&&!vtBusy;
  if(!vt){apply(t);if(!reduce){de.classList.add('nw-anim');setTimeout(function(){de.classList.remove('nw-anim')},450)}return}
  /* the old page stays exactly as it was, solid, until the new one is opened
     out of the switch in a circle. Nothing fades: the two layers are separate
     snapshots, so no element is ever seen mid-way between two themes. */
  var r=btn.getBoundingClientRect();
  var x=r.left+r.width/2,y=r.top+r.height/2;
  var rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  de.classList.add('nw-revealing','nw-vt');
  var tr=document.startViewTransition(function(){apply(t)});
  vtBusy=true;
  function done(){vtBusy=false;de.classList.remove('nw-revealing','nw-vt');var cur=get();if(cur!==appliedTheme)apply(cur)}
  tr.ready.then(function(){
   document.documentElement.animate(
    [{clipPath:'circle(0px at '+x+'px '+y+'px)'},{clipPath:'circle('+rad+'px at '+x+'px '+y+'px)'}],
    {duration:560,easing:'cubic-bezier(.16,1,.3,1)',pseudoElement:'::view-transition-new(root)'});
  },function(){});
  tr.finished.then(done,done);
 }
 function pullIt(){toggle();if(!reduce){pull=24;vel=0;paint();go()}}
 window.__nwThemeToggle=pullIt;
 var drag=null;
 btn.addEventListener('pointerdown',function(e){drag={y:e.clientY,moved:false,id:e.pointerId};try{btn.setPointerCapture(e.pointerId)}catch(x){}run=false;});
 btn.addEventListener('pointermove',function(e){if(!drag)return;var dy=e.clientY-drag.y;if(Math.abs(dy)>3)drag.moved=true;if(drag.moved&&!reduce){pull=Math.max(0,Math.min(44,dy));vel=0;paint()}});
 function end(e){if(!drag)return;var d=drag;drag=null;try{btn.releasePointerCapture(d.id)}catch(x){}
  if(d.moved){if(pull>18)toggle();vel=Math.max(vel,0);go()}else{pullIt()} d.handled=true;btn.__skip=true;setTimeout(function(){btn.__skip=false},50)}
 btn.addEventListener('pointerup',end);btn.addEventListener('pointercancel',function(){drag=null;go()});
 btn.addEventListener('click',function(e){if(e.detail)return;pullIt()}); // keyboard Enter / Space only; pointer presses are handled on pointerup
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

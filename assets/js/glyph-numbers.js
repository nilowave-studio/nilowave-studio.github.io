/* Chapter numerals: each big section gets an Egyptian numeral (stroke counts) that lights up as you reach it. Fails safe. */
(function(){
 try{
  if(window.__glyphNums) return; window.__glyphNums=1;
  var ids=['map-feature','proverb','museum','about','stores'];
  var css=document.createElement('style');
  css.textContent='.ch-num{max-width:600px;margin:0 auto;padding:0 20px;display:flex;align-items:center;gap:10px;height:40px;opacity:.42;transition:opacity .5s ease}'+
  '.ch-num svg{flex:none;overflow:visible}'+
  '.ch-num .cn-t{stroke:#c9a24b;stroke-width:2;stroke-linecap:round;transition:stroke .5s ease,filter .5s ease}'+
  '.ch-num .cn-rule{flex:1;height:1px;background:linear-gradient(90deg,rgba(201,162,75,.45),rgba(201,162,75,0))}'+
  'html[dir=rtl] .ch-num{flex-direction:row-reverse}html[dir=rtl] .ch-num .cn-rule{background:linear-gradient(270deg,rgba(201,162,75,.45),rgba(201,162,75,0))}'+
  'html[data-theme=light] .ch-num .cn-t{stroke:#a8863c}'+
  '.ch-num.on{opacity:1}.ch-num.on .cn-t{stroke:#f0d489;filter:drop-shadow(0 0 4px rgba(240,212,137,.75))}'+
  'html[data-theme=light] .ch-num.on .cn-t{stroke:#8a6a1e;filter:drop-shadow(0 0 3px rgba(201,162,75,.55))}'+
  '@media(prefers-reduced-motion:reduce){.ch-num,.ch-num .cn-t{transition:none}}';
  document.head.appendChild(css);
  var made=[];
  ids.forEach(function(id,i){
    var s=document.getElementById(id); if(!s||!s.parentNode) return;
    var n=i+1, d='';
    for(var k=0;k<n;k++){var x=6+k*7; d+='<path class="cn-t" d="M'+x+' 4V20"/>';}
    var w=n*7+4;
    var el=document.createElement('div'); el.className='ch-num'; el.setAttribute('aria-hidden','true');
    el.innerHTML='<svg width="'+w+'" height="24" viewBox="0 0 '+w+' 24">'+d+'</svg><span class="cn-rule"></span>';
    s.parentNode.insertBefore(el,s); made.push({el:el,sec:s});
  });
  if(!made.length) return;
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){var m=made.filter(function(x){return x.sec===e.target;})[0]; if(m) m.el.classList.toggle('on',e.isIntersecting);});},{rootMargin:'-25% 0px -55% 0px'});
    made.forEach(function(m){io.observe(m.sec);});
  }else{ made.forEach(function(m){m.el.classList.add('on');}); }
 }catch(e){ document.querySelectorAll('.ch-num').forEach(function(n){n.remove();}); }
})();

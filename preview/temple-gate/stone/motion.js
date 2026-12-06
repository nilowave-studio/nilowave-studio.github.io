(function(){
  var frames=[].slice.call(document.querySelectorAll('.frame'));
  if(!frames.length) return;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){
    frames.forEach(function(f){f.classList.add('in');});
    return;
  }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:0.2});
  frames.forEach(function(f){io.observe(f);});

  var ticking=false;
  function clamp(v,a,b){return v<a?a:(v>b?b:v);}
  function update(){
    ticking=false;
    var vh=window.innerHeight||1;
    for(var i=0;i<frames.length;i++){
      var f=frames[i], r=f.getBoundingClientRect();
      if(r.bottom<-120||r.top>vh+120) continue;
      var p=(r.top+r.height/2-vh/2)/vh;
      var stone=clamp(-p*12,-6,6);
      var light=clamp(-p*22,-12,12);
      f.style.setProperty('--py',stone.toFixed(2)+'px');
      f.style.setProperty('--pg',light.toFixed(2)+'px');
    }
  }
  function onScroll(){ if(!ticking){ ticking=true; requestAnimationFrame(update); } }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll,{passive:true});
  update();
})();

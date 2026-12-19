(function(){
  var footer=document.querySelector('footer');
  if(!footer)return;
  var candidates=[];
  var ro=window.ResizeObserver?new ResizeObserver(schedule):null;
  var queued=false;
  function hasContent(el){
    if(el.matches('a,button,input,select,textarea,[role=button],[aria-label],[title]'))return true;
    return !!el.querySelector('a,button,input,select,textarea,[role=button],[aria-label],[title]') || !!(el.childElementCount===0 && (el.textContent||'').trim());
  }
  function scan(){
    candidates=[];
    var all=document.body?document.body.querySelectorAll('*'):[];
    for(var i=0;i<all.length;i++){
      var el=all[i];
      if(el===footer||footer.contains(el)||!hasContent(el))continue;
      var s=getComputedStyle(el);
      if(s.position!=='fixed'&&s.position!=='sticky')continue;
      candidates.push(el);
      if(ro)ro.observe(el);
    }
    update();
  }
  function update(){
    queued=false;
    var h=window.innerHeight||document.documentElement.clientHeight||0;
    var max=0;
    for(var i=0;i<candidates.length;i++){
      var el=candidates[i];
      if(!el.isConnected)continue;
      var s=getComputedStyle(el),r=el.getBoundingClientRect();
      if(s.display==='none'||s.visibility==='hidden'||Number(s.opacity)<.05||r.width<1||r.height<1)continue;
      if(r.bottom<=h*.5||r.top>=h)continue;
      max=Math.max(max,h-Math.max(0,r.top));
    }
    footer.style.setProperty('--footer-cta-clearance',max?(Math.min(200,max+4)+'px'):'0px');
  }
  function schedule(){if(queued)return;queued=true;requestAnimationFrame(update)}
  scan();
  window.addEventListener('resize',schedule,{passive:true});
  window.addEventListener('scroll',schedule,{passive:true});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(schedule);
  if(window.MutationObserver&&document.body){
    var mo=new MutationObserver(function(records){
      if(records.some(function(r){return r.target!==footer;}))scan();
    });
    mo.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style','hidden','aria-hidden']});
  }
})();

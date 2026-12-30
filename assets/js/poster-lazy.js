/* Give a video its poster only when it is near the viewport, so a page with
   several videos does not fetch every poster up front. */
(function(){
  var vids=[].slice.call(document.querySelectorAll('video[data-poster]'));
  if(!vids.length) return;
  function give(v){ var p=v.getAttribute('data-poster'); if(p){ v.setAttribute('poster',p); v.removeAttribute('data-poster'); } }
  if(!('IntersectionObserver' in window)){ vids.forEach(give); return; }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ give(e.target); io.unobserve(e.target); } });
  },{rootMargin:'300px'});
  vids.forEach(function(v){ io.observe(v); });
})();

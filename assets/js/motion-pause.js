/* Pause the decorative animations while their section is off screen. No visual change: they resume at the same point. */
(function(){
  if(!('IntersectionObserver' in window)) return;
  var zones=document.querySelectorAll('.hero, #map-feature, footer');
  if(!zones.length) return;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ e.target.classList.toggle('motion-off', !e.isIntersecting); });
  },{rootMargin:'120px'});
  for(var i=0;i<zones.length;i++) io.observe(zones[i]);
})();

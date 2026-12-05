(function(){var b=document.getElementById('nilo-boot');window.__niloBootDone=function(){if(!b||b.classList.contains('is-gone'))return;b.classList.add('is-gone');setTimeout(function(){b.parentNode&&b.parentNode.removeChild(b)},420)};window.addEventListener('load',function(){setTimeout(window.__niloBootDone,900)});setTimeout(window.__niloBootDone,4200);})();


document.querySelectorAll('.sub-toggle').forEach(function(b){
  b.addEventListener('click', function(e){
    e.preventDefault(); e.stopPropagation();
    var p = b.parentElement;
    var open = p.classList.toggle('open');
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
});
document.addEventListener('click', function(e){
  document.querySelectorAll('.has-sub.open').forEach(function(p){
    if (!p.contains(e.target)){ p.classList.remove('open'); var b=p.querySelector('.sub-toggle'); if(b) b.setAttribute('aria-expanded','false'); }
  });
});

(function(){
  var els=document.querySelectorAll('.reveal');
  function showAll(){els.forEach(function(e){e.classList.add('in')})}
  setTimeout(showAll,2600);
  if(!('IntersectionObserver' in window)){showAll();return}
  var io;
  try{io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}
    });
  },{threshold:.12});}catch(err){showAll();return}
  els.forEach(function(e){io.observe(e)});
})();


(function(){var box=document.querySelector("[data-tf]");if(!box)return;
var items=[].slice.call(box.querySelectorAll("[data-cat]")),chips=[].slice.call(document.querySelectorAll(".tf-chip")),more=document.querySelector(".tf-more"),cat="all",open=false,LIM=3;
function render(){var vis=items.filter(function(i){return cat==="all"||i.getAttribute("data-cat")===cat});
items.forEach(function(i){i.classList.add("tf-hide")});
vis.forEach(function(i,n){if(open||n<LIM)i.classList.remove("tf-hide")});
var rest=vis.length-LIM;if(rest>0){more.style.display="";more.textContent=open?more.getAttribute("data-less"):more.getAttribute("data-more")+" ("+rest+")"}else more.style.display="none";
chips.forEach(function(c){c.setAttribute("aria-pressed",c.getAttribute("data-f")===cat?"true":"false")})}
chips.forEach(function(c){c.addEventListener("click",function(){cat=c.getAttribute("data-f");open=false;render()})});
more.addEventListener("click",function(){open=!open;render()});render()})();

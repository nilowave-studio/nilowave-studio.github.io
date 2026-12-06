
(function(){
  var els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}
    });
  },{threshold:0,rootMargin:'0px 0px -30px 0px'});
  els.forEach(function(e){io.observe(e)});
  setTimeout(function(){els.forEach(function(e){e.classList.add('in')})},900);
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

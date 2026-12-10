(function(){
  var st=document.getElementById("stage");
  function k(){ var h=st.clientHeight||0; if(h>200) st.style.setProperty("--k",(h/768).toFixed(4)); }
  k(); requestAnimationFrame(k); window.addEventListener("load",k);
  window.addEventListener("resize",k);
})();

/* The hint goes away on scroll only: scrolling means the reader has started
   reading, so the cue has done its job. A tap still opens the book, but it does
   not remove the cue, so nobody loses it before they have read it. The element
   collapses with its own height, so no empty band is left above the book. */
(function(){
  var hint=document.getElementById("rd-hint"), stage=document.getElementById("stage"), vp=document.getElementById("viewport");
  if(!hint) return;
  var gone=false;
  function hide(){
    if(gone) return; gone=true;
    hint.classList.add("is-gone");
  }
  function tap(){
    if(window.__paper && window.__paper.open) window.__paper.open();
  }
  stage.addEventListener("click", tap);
  stage.addEventListener("touchstart", tap, {passive:true});
  if(vp) vp.addEventListener("scroll", hide, {passive:true, once:true});
  window.addEventListener("wheel", hide, {passive:true, once:true});
  window.addEventListener("touchmove", hide, {passive:true, once:true});
  stage.addEventListener("keydown", hide, {once:true});
  setTimeout(function(){ if(window.__paper && window.__paper.open) window.__paper.open(); }, 1600);
})();

(function(){
  var st=document.getElementById("stage");
  function k(){ var h=st.clientHeight||0; if(h>200) st.style.setProperty("--k",(h/768).toFixed(4)); }
  k(); requestAnimationFrame(k); window.addEventListener("load",k);
  window.addEventListener("resize",k);
})();

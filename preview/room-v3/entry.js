/* Entry screen: one button, nothing else on it. External file because the site CSP blocks inline scripts. */
(function(){
  var e=document.getElementById('entry'),b=document.getElementById('entry-go');
  if(!b)return;
  b.addEventListener('click',function(){
    document.body.classList.remove('locked');
    e.classList.add('gone');
    setTimeout(function(){ e.style.display='none'; },900);
    try{ window.scrollTo(0,0); }catch(err){}
  });
})();

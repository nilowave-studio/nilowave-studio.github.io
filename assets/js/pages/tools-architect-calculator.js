/* Architect calculator: the code is checked on the server, and the app arrives only after it passes. */
(function(){
  var f=document.getElementById('f'),m=document.getElementById('m'),box=document.getElementById('app'),inp=document.getElementById('code');
  if(!f)return;
  f.addEventListener('submit',async function(e){
    e.preventDefault();
    var code=(inp&&inp.value)||'';
    m.textContent='Checking code...';
    try{
      var r=await fetch('/api/architect-unlock',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:code,lang:'en'})});
      var d={};try{d=await r.json()}catch(err){}
      if(r.status===429){m.textContent='Too many tries from this connection. Wait ten minutes and try again.';return}
      if(!r.ok||!d.ok||!d.html){m.textContent='That code did not work. Check it and try again.';return}
      box.srcdoc=d.html;box.style.display='block';document.body.style.overflow='hidden';
    }catch(err){m.textContent='Could not reach the server. Check your connection and try again.'}
  });
})();

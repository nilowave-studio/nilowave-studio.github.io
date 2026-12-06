/* حاسبة المعماري: الكود بيتأكد منه على السيرفر، والتطبيق بيوصل بعد ما يعدي بس. */
(function(){
  var f=document.getElementById('f'),m=document.getElementById('m'),box=document.getElementById('app'),inp=document.getElementById('code');
  if(!f)return;
  f.addEventListener('submit',async function(e){
    e.preventDefault();
    var code=(inp&&inp.value)||'';
    m.textContent='جاري فحص الكود...';
    try{
      var r=await fetch('/api/architect-unlock',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:code,lang:'ar'})});
      var d={};try{d=await r.json()}catch(err){}
      if(r.status===429){m.textContent='محاولات كتير من الاتصال ده. استنى عشر دقايق وجرّب تاني.';return}
      if(!r.ok||!d.ok||!d.html){m.textContent='الكود مش شغال. اتأكد منه وجرّب تاني.';return}
      box.srcdoc=d.html;box.style.display='block';document.body.style.overflow='hidden';
    }catch(err){m.textContent='مش قادر أوصل للسيرفر. اتأكد من الاتصال وجرّب تاني.'}
  });
})();

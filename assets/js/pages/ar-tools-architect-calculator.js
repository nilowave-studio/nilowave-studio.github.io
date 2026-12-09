/* حاسبة المعماري: الكود بيتحول لمفاتيح هنا، والسيرفر بيتأكد منها، والتطبيق بيفتح كصفحة لوحده. */
(function(){
  var SALTS=["+WyyNHZJDPia/fc0B8KeEw==","aUISToZBgGBUunwPRBGOBg==","xC+UC97KXanURiUr4urT3g==","FubcxE09dN3BSIy727WI0Q==","oXQwgHkqnoIfME4h+usxzQ=="];
  var ITER=400000;
  var f=document.getElementById('f'),m=document.getElementById('m'),box=document.getElementById('app'),inp=document.getElementById('code');
  if(!f)return;
  var b=function(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})};
  var norm=function(c){return String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'')};
  async function keysFor(code){
    var base=await crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveBits']);
    var out=[];
    for(var i=0;i<SALTS.length;i++){
      var bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:b(SALTS[i]),iterations:ITER,hash:'SHA-256'},base,256);
      out.push(btoa(String.fromCharCode.apply(null,new Uint8Array(bits))));
    }
    return out;
  }
  f.addEventListener('submit',async function(e){
    e.preventDefault();
    m.textContent='جاري فحص الكود...';
    try{
      var keys=await keysFor(norm(inp&&inp.value));
      var r=await fetch('/api/architect-unlock',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({keys:keys,lang:'ar'})});
      var d={};try{d=await r.json()}catch(err){}
      if(r.status===429){
        var wait=Math.max(1,Math.ceil(((d&&d.retry_after_seconds)||60)/60));
        m.textContent=wait>60
          ? 'محاولات غلط كتير من الشبكة دي النهاردة. جرّب تاني بكرة.'
          : 'محاولات غلط كتير من الاتصال ده. جرّب تاني بعد '+wait+(wait===1?' دقيقة':' دقايق')+'.';
        return;
      }
      if(!r.ok||!d.ok||!d.app){m.textContent='الكود مش شغال. اتأكد منه وجرّب تاني.';return}
      Array.prototype.forEach.call(document.querySelectorAll('.nw-box'),function(el){el.remove()});
      document.documentElement.classList.add('nw-app-open');
      box.src=d.app+'&lang=ar';
      box.style.display='block';
      document.body.style.overflow='hidden';
      m.textContent='';
    }catch(err){m.textContent='مش قادر أوصل للسيرفر. اتأكد من الاتصال وجرّب تاني.'}
  });
})();

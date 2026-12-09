/* Architect calculator: the code is turned into keys here, the server checks them, the app opens as its own page. */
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
    m.textContent='Checking code...';
    try{
      var keys=await keysFor(norm(inp&&inp.value));
      var r=await fetch('/api/architect-unlock',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({keys:keys,lang:'en'})});
      var d={};try{d=await r.json()}catch(err){}
      if(r.status===429){
        var wait=Math.max(1,Math.ceil(((d&&d.retry_after_seconds)||60)/60));
        m.textContent=wait>60
          ? 'Too many wrong codes from this network today. Try again tomorrow.'
          : 'Too many wrong codes from this connection. Try again in '+wait+(wait===1?' minute':' minutes')+'.';
        return;
      }
      if(!r.ok||!d.ok||!d.app){m.textContent='That code did not work. Check it and try again.';return}
      Array.prototype.forEach.call(document.querySelectorAll('.nw-box'),function(el){el.remove()});
      document.documentElement.classList.add('nw-app-open');
      box.src=d.app+'&lang=en';
      box.style.display='block';
      document.body.style.overflow='hidden';
      m.textContent='';
    }catch(err){m.textContent='Could not reach the server. Check your connection and try again.'}
  });
})();

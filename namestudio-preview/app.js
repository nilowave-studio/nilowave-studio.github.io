(function(){
  var ar=document.getElementById('ar'), en=document.getElementById('en');
  var pAr=document.getElementById('p-ar'), pEn=document.getElementById('p-en');
  var card=document.getElementById('card'), back=document.getElementById('back');
  var copyBtn=document.getElementById('copy');
  function paint(){ pAr.textContent=ar.value; pEn.textContent=en.value; sync(); }
  function sync(){
    var u=new URL(location.href);
    if(ar.value){u.searchParams.set('n',ar.value);}else{u.searchParams.delete('n');}
    if(en.value){u.searchParams.set('e',en.value);}else{u.searchParams.delete('e');}
    u.searchParams.set('v',card.dataset.v);
    history.replaceState(null,'',u.toString());
  }
  var t;
  ar.addEventListener('input',function(){pAr.textContent=ar.value;clearTimeout(t);t=setTimeout(sync,400);});
  en.addEventListener('input',function(){pEn.textContent=en.value;clearTimeout(t);t=setTimeout(sync,400);});
  document.querySelectorAll('.sw').forEach(function(s){
    s.addEventListener('click',function(){
      document.querySelectorAll('.sw').forEach(function(x){x.classList.remove('on');});
      s.classList.add('on');
      card.dataset.v=s.dataset.v; back.dataset.v=s.dataset.v; sync();
    });
  });
  document.getElementById('dl').addEventListener('click',function(){window.print();});
  copyBtn.addEventListener('click',function(){
    var url=location.href, done=copyBtn.dataset.ar, other=copyBtn.dataset.en;
    var ok=function(){copyBtn.textContent=(document.documentElement.lang==='en'?other:done);
      setTimeout(function(){copyBtn.textContent=(document.documentElement.lang==='en'?'Copy name link':'انسخ رابط الاسم');},1600);};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(ok);}
    else{var i=document.createElement('input');i.value=url;document.body.appendChild(i);i.select();document.execCommand('copy');i.remove();ok();}
  });
  // language switch
  function setLang(l){
    document.documentElement.lang=l;
    document.documentElement.dir=(l==='en'?'ltr':'rtl');
    document.querySelectorAll('[data-ar][data-en]').forEach(function(n){n.textContent=n.dataset[l==='en'?'en':'ar'];});
    document.getElementById('lar').classList.toggle('on',l!=='en');
    document.getElementById('len').classList.toggle('on',l==='en');
    document.title=(l==='en'?'Name Studio':'استوديو الاسم')+' · Nilowave';
  }
  document.getElementById('lar').addEventListener('click',function(){setLang('ar');});
  document.getElementById('len').addEventListener('click',function(){setLang('en');});
  // read shared link
  var q=new URLSearchParams(location.search);
  if(q.get('n')!==null&&q.get('n')!==''){ar.value=q.get('n');}
  if(q.get('e')!==null&&q.get('e')!==''){en.value=q.get('e');}
  var v=q.get('v');
  if(v){document.querySelectorAll('.sw').forEach(function(s){
    var on=s.dataset.v===v; s.classList.toggle('on',on);
    if(on){card.dataset.v=v; back.dataset.v=v;}
  });}
  paint();
  if(q.get('lang')==='en'){setLang('en');}
})();

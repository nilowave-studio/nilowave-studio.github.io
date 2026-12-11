
(()=>{
  const f=document.querySelector('.cf-filter');
  if(f){const glow=f.querySelector('.cf-glow');
    const move=b=>{glow.style.left=b.offsetLeft+'px';glow.style.width=b.offsetWidth+'px'};
    const pick=b=>{f.querySelectorAll('button').forEach(x=>x.classList.toggle('is-on',x===b));move(b);
      const k=b.dataset.f;
      document.querySelectorAll('.cf-card').forEach(c=>{c.hidden=!(k==='all'||(c.dataset.cat||'').split(' ').includes(k))})};
    f.querySelectorAll('button').forEach(b=>{b.addEventListener('click',()=>pick(b));b.addEventListener('pointerenter',()=>move(b))});
    requestAnimationFrame(()=>pick(f.querySelector('button')));
  }
  const st=document.getElementById('decStage');
  if(st){const set=(x,y)=>{st.style.setProperty('--mx',x+'px');st.style.setProperty('--my',y+'px')};
    let live=false, t=0;
    st.addEventListener('pointermove',e=>{live=true;const r=st.getBoundingClientRect();set(e.clientX-r.left,e.clientY-r.top)});
    st.addEventListener('pointerleave',()=>live=false);
    st.addEventListener('pointerdown',e=>{live=true;const r=st.getBoundingClientRect();set(e.clientX-r.left,e.clientY-r.top)});
    ['pointerup','pointercancel'].forEach(ev=>st.addEventListener(ev,()=>{clearTimeout(st._dl);st._dl=setTimeout(()=>live=false,2200)}));
    setInterval(()=>{if(live)return;t+=0.012;
      set(st.clientWidth*(0.5+0.26*Math.cos(t)),st.clientHeight*(0.5+0.2*Math.sin(t*1.25)))},40);
  }
  const T={"ar": {"cf.eyebrow": "02 — ملفات العمل", "cf.h2": "ثلاثة ملفات. المهم فيها كيف فكرنا، لا عدد الجوائز.", "cf.all": "الكل", "cf.brand": "علامة", "cf.content": "محتوى", "cf.launch": "إطلاق", "cf.tag": "نموذج", "cf.tbrand": "علامة", "cf.tlaunch": "إطلاق", "cf.tcontent": "محتوى", "cf.n1": "ملف 01", "cf.n2": "ملف 02", "cf.n3": "ملف 03", "cf.nilo": "كحلي وذهبي، والموقع، و19 صفحة منتج، وأدوات مجانية.", "cf.wara": "علامة كتب عربية وإنجليزية من الصفر: الاسم، والهوية، والمتجر.", "cf.menage": "إنستجرام وتيك توك، وإعلانات الوحدات، وليستنجات Airbnb وBooking.", "cf.k1": "براند · موقع", "cf.k2": "براند · إطلاق", "cf.k3": "محتوى", "dec.eyebrow": "03 — القرار", "dec.h2": "كل علامة قرار. والضوء هو الفرق.", "dec.before": "الإجابة الآمنة", "dec.after": "ما اخترناه", "dec.hint": "حرّك الضوء"}, "fr": {"cf.eyebrow": "02 \u2014 Dossiers", "cf.h2": "Trois dossiers. Ce qui compte, c'est la r\u00e9flexion, pas l'\u00e9tag\u00e8re \u00e0 troph\u00e9es.", "cf.all": "Tout", "cf.brand": "Marque", "cf.content": "Contenu", "cf.launch": "Lancement", "cf.tag": "Concept", "cf.tbrand": "Marque", "cf.tlaunch": "Lancement", "cf.tcontent": "Contenu", "cf.n1": "Dossier 01", "cf.n2": "Dossier 02", "cf.n3": "Dossier 03", "cf.nilo": "Bleu marine et or, le site, 19 pages produit et les outils gratuits.", "cf.wara": "Une marque de livres arabe et anglaise b\u00e2tie de z\u00e9ro : nom, identit\u00e9, boutique.", "cf.menage": "Instagram et TikTok, publicit\u00e9s pour les unit\u00e9s, et les annonces Airbnb et Booking.", "cf.k1": "Marque \u00b7 Site", "cf.k2": "Marque \u00b7 Lancement", "cf.k3": "Contenu", "dec.eyebrow": "03 \u2014 La d\u00e9cision", "dec.h2": "Chaque marque est une d\u00e9cision. La lumi\u00e8re fait la diff\u00e9rence.", "dec.before": "La r\u00e9ponse s\u00fbre", "dec.after": "Ce qu'on a choisi", "dec.hint": "D\u00e9placez la lumi\u00e8re"}};
  document.querySelectorAll('[data-t]').forEach(el=>{el.dataset.en=el.textContent});
  const apply=()=>{const l=document.documentElement.lang||'en';
    document.querySelectorAll('[data-t]').forEach(el=>{const v=(T[l]||{})[el.dataset.t];el.textContent=v||el.dataset.en})};
  const PH={ar:['ابحث في الكون','بحث'],fr:['Chercher dans l’univers','Rechercher'],en:['Search the universe','Search']};
  const setPh=()=>{const si=document.getElementById('searchInput');if(!si)return;const l=document.documentElement.lang||'en';const p=PH[l]||PH.en;si.placeholder=p[0];si.setAttribute('aria-label',p[1])};
  new MutationObserver(()=>{apply();setPh()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  apply();setPh();
})();

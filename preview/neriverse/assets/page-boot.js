(()=>{
  const T={ "fr": {"dec.eyebrow": "03 — La décision", "dec.h2": "Chaque marque est une décision. La lumière fait la différence.", "dec.before": "La réponse sûre", "dec.after": "Ce qu'on a choisi", "dec.hint": "Déplacez la lumière"}};
  document.querySelectorAll('[data-t]').forEach(el=>{el.dataset.en=el.textContent});
  const apply=()=>{const l=document.documentElement.lang||'en';
    document.querySelectorAll('[data-t]').forEach(el=>{const v=(T[l]||{})[el.dataset.t];el.textContent=v||el.dataset.en})};
  const PH={fr:['Chercher dans l’univers','Rechercher'],en:['Search the universe','Search']};
  const setPh=()=>{const si=document.getElementById('searchInput');if(!si)return;const l=document.documentElement.lang||'en';const p=PH[l]||PH.en;si.placeholder=p[0];si.setAttribute('aria-label',p[1])};
  new MutationObserver(()=>{apply();setPh()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  apply();setPh();
})();

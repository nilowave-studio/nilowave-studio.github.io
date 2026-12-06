/* Night constellations: when the sun sets, Orion and Sirius draw themselves in the sky; each star opens a section. Fails safe. */
(function(){
 try{
  if(window.__nightCon) return; window.__nightCon=1;
  var ar=document.documentElement.lang==='ar'||document.documentElement.dir==='rtl', P=ar?'/ar':'';
  var sky=document.querySelector('.hero .sky'); if(!sky) return;
  var css=document.createElement('style');
  css.textContent='#night-con{position:absolute;inset:0;z-index:1;pointer-events:none;opacity:0;transition:opacity 1s .5s}'+
  'html[data-night="1"] #night-con{opacity:1}'+
  '#night-con svg{width:100%;height:100%;overflow:visible}'+
  '#night-con .nc-line{stroke:#c9a24b;stroke-width:1;fill:none;opacity:.55;stroke-dasharray:var(--l,200);stroke-dashoffset:var(--l,200);transition:stroke-dashoffset 2.2s ease 1s}'+
  'html[data-night="1"] #night-con .nc-line{stroke-dashoffset:0}'+
  '#night-con .nc-star{fill:#f6e2a8;filter:drop-shadow(0 0 4px rgba(246,226,168,.9));transform-box:fill-box;transform-origin:center;animation:nct var(--nt,3.2s) ease-in-out infinite;animation-delay:var(--nd,0s)}'+
  '#night-con .nc-star-link{fill:#fff8de;filter:drop-shadow(0 0 8px rgba(246,226,168,1)) drop-shadow(0 0 16px rgba(246,226,168,.55));animation-name:nctl;animation-duration:4.6s}'+
  '#night-con a{pointer-events:auto;cursor:pointer}'+
  '#night-con a:focus-visible .nc-hit{stroke:#c9a24b;stroke-width:1.5}'+
  '#night-con .nc-hit{fill:transparent}'+
  '#night-con text{fill:#e8d5a3;font:600 9.5px Inter,system-ui,sans-serif;letter-spacing:.06em;paint-order:stroke;stroke:rgba(11,18,32,.8);stroke-width:3px}'+
  '@keyframes nct{0%,100%{opacity:.42;transform:scale(.78)}45%,55%{opacity:1;transform:scale(1.32)}}'+
  '@keyframes nctl{0%,100%{opacity:.72;transform:scale(1)}50%{opacity:1;transform:scale(1.6)}}'+
  '@media(prefers-reduced-motion:reduce){#night-con .nc-star{animation:none}#night-con .nc-line{transition:none}}';
  document.head.appendChild(css);
  var L={prod:ar?'المنتجات':'Products',tools:ar?'الأدوات المجانية':'Free tools',course:ar?'الكورسات':'Courses'};
  /* Orion on the right (clear of the moon), Sirius upper left. viewBox 300x172 */
  var S={a:[190,26],b:[272,22],c:[205,80],d:[232,76],e:[259,72],f:[196,142],g:[272,144],s:[62,46]};
  var lines=[['a','c'],['c','f'],['b','e'],['e','g'],['c','d'],['d','e'],['a','b']];
  var h='<svg viewBox="0 0 300 172" preserveAspectRatio="xMidYMid meet" aria-label="'+(ar?'كوكبة أوريون ونجم سيريوس':'Orion and Sirius')+'">';
  lines.forEach(function(l){var p=S[l[0]],q=S[l[1]],len=Math.round(Math.hypot(p[0]-q[0],p[1]-q[1]))+2;h+='<path class="nc-line" style="--l:'+len+'" d="M'+p+'L'+q+'"/>';});
  var ni=0;
  function star(k,r,href,label,dx,dy,anchor){var p=S[k];var nd='-'+((ni++*0.73)%3.6).toFixed(2)+'s';var cl='nc-star'+(href?' nc-star-link':'');var at=' style="--nd:'+nd+'"';
  var t=href?'<a href="'+href+'" aria-label="'+label+'"><circle class="nc-hit" cx="'+p[0]+'" cy="'+p[1]+'" r="16"/><circle class="'+cl+'" cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'"'+at+'/><text x="'+(p[0]+dx)+'" y="'+(p[1]+dy)+'" text-anchor="'+anchor+'">'+label+'</text></a>':'<circle class="'+cl+'" cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'"'+at+'/>';return t;}
  h+=star('a',2.6)+star('b',2.6)+star('c',2.4)+star('f',2.6)+star('g',2.6);
  h+=star('d',3.2,'/course/',L.course,0,-12,'middle');
  h+=star('e',3.2,P+'/catalog/',L.prod,0,17,'middle');
  h+=star('s',4.6,P+'/tools/',L.tools,0,-13,'middle');
  h+='</svg>';
  var box=document.createElement('div'); box.id='night-con'; box.innerHTML=h; sky.appendChild(box);
 }catch(e){ var n=document.getElementById('night-con'); if(n) n.remove(); }
})();

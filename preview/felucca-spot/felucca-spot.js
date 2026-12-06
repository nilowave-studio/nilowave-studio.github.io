/* Felucca, moved out of the hero: the fixed left rail becomes a thin progress line,
   and the boat sails in a quiet river band after the map section. Fails safe. */
(function(){
 try{
  if(window.__fvSpot) return; window.__fvSpot=1;
  var css=document.createElement('style');
  css.textContent=
   '#nile-river{width:3px!important;background:linear-gradient(180deg,rgba(201,162,75,.10),rgba(201,162,75,.45))!important;border-right:0!important}'+
   '#nile-river .nr-boat,#nile-river .nr-bed,#nile-river .nr-glint{display:none!important}'+
   'body{padding-left:0!important}'+
   '@media(max-width:640px){.hero{margin-left:0!important;padding-left:2vw!important;padding-right:2vw!important}}'+
   '#nile-river .nr-flow{stroke:#c9a24b!important;stroke-width:3!important;filter:none!important;opacity:.85}'+
   '.fv-band{position:relative;margin:0;padding:0;background:transparent;overflow:hidden;line-height:0}'+
   '.fv-band svg{display:block;width:100%;height:auto}'+
   '.fv-band .fv-boat{transform-box:fill-box;transform-origin:50% 100%;animation:fvBob 5.2s ease-in-out infinite alternate}'+
   '@keyframes fvBob{from{transform:translate(-3px,1px) rotate(-1.1deg)}to{transform:translate(3px,-1.5px) rotate(1.1deg)}}'+
   '@media(prefers-reduced-motion:reduce){.fv-band .fv-boat{animation:none}}'+
   '@media(min-width:641px){.fv-band svg{max-width:1100px;margin:0 auto}}';
  document.head.appendChild(css);

  var band=document.createElement('div');
  band.className='fv-band'; band.setAttribute('aria-hidden','true');
  band.innerHTML=
   '<svg viewBox="0 0 390 118" preserveAspectRatio="xMidYMax meet">'+
     '<defs>'+
       '<radialGradient id="fvGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffdf94" stop-opacity=".18"/><stop offset="1" stop-color="#c9a24b" stop-opacity="0"/></radialGradient>'+
       '<linearGradient id="fvSail" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8e8bd"/><stop offset="1" stop-color="#d8b464"/></linearGradient>'+
     '</defs>'+
     '<ellipse cx="195" cy="70" rx="120" ry="40" fill="url(#fvGlow)"/>'+
     '<path d="M-10 88C40 82 70 92 110 88S190 80 230 86s80 8 170 2" fill="none" stroke="#c9a24b" stroke-width=".8" opacity=".22"/>'+
     '<path d="M-10 98C50 94 90 100 130 97s90-6 130 0 80 6 150 1" fill="none" stroke="#c9a24b" stroke-width=".8" opacity=".3"/>'+
     '<path d="M-10 108C60 105 100 110 150 108s90-4 130 1 70 3 130 1" fill="none" stroke="#c9a24b" stroke-width=".9" opacity=".4"/>'+
     '<g transform="translate(195 92)"><g class="fv-boat" transform="scale(1.15)">'+
       '<path d="M-26 -5C-22 2 -12 4 0 4C14 4 24 -2 30 -13C24 -8 12 -5 0 -5C-10 -5 -20 -4 -26 -5Z" fill="#e3c068"/>'+
       '<path d="M4 -38L12 -5H-20Z" fill="url(#fvSail)" stroke="#e3c068" stroke-width=".9" stroke-linejoin="round"/>'+
       '<path d="M4 -38L12 -5" fill="none" stroke="#c9a24b" stroke-width="1.2"/>'+
       '<path d="M2.2 -40.5L15 1" fill="none" stroke="#f0d489" stroke-width="1.4" stroke-linecap="round"/>'+
     '</g></g>'+
     '<path d="M169 94C173 99 183 101 195 101C209 101 219 96 225 86C219 91 207 94 195 94C185 94 175 93 169 94Z" fill="#e3c068" opacity=".12"/>'+
   '</svg>';

  function place(){
    var anchor=document.getElementById('map-feature');
    if(!anchor||!anchor.parentNode) return false;
    if(!band.parentNode) anchor.parentNode.insertBefore(band,anchor.nextSibling);
    return true;
  }
  if(!place()) document.addEventListener('DOMContentLoaded',place);
 }catch(e){}
})();

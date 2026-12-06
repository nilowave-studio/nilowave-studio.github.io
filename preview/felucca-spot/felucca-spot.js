/* Felucca, moved out of the hero: the fixed left rail becomes a thin progress line,
   and the boat sails in a quiet river band after the map section. Fails safe. */
(function(){
 try{
  if(window.__fvSpot) return; window.__fvSpot=1;
  var css=document.createElement('style');
  css.textContent=
   '#nile-river{display:none!important}'+
   'body{padding-left:0!important}'+
   '@media(max-width:640px){.hero{margin-left:0!important;padding-left:2vw!important;padding-right:2vw!important}}'+
   '#nile-river .nr-flow{stroke:#c9a24b!important;stroke-width:3!important;filter:none!important;opacity:.85}'+
   '.fv-band{position:relative;margin:0;padding:0;background:transparent;overflow:hidden;line-height:0}'+
   '.fv-band svg{display:block;width:100%;height:auto}'+
   '.fv-band .fv-drift{animation:fvDrift 46s linear infinite}'+
   '.fv-band .fv-boat{transform-box:fill-box;transform-origin:50% 100%;animation:fvBob 5.2s ease-in-out infinite alternate}'+
   '@keyframes fvDrift{0%{transform:translateX(-120px);opacity:0}6%{opacity:1}92%{opacity:1}100%{transform:translateX(120px);opacity:0}}'+
   '@keyframes fvBob{from{transform:translateY(1px) rotate(-1.1deg)}to{transform:translateY(-1.5px) rotate(1.1deg)}}'+
   '@media(prefers-reduced-motion:reduce){.fv-band .fv-drift,.fv-band .fv-boat{animation:none}}'+
   '@media(min-width:641px){.fv-band svg{max-width:1100px;margin:0 auto}}';
  document.head.appendChild(css);

  var band=document.createElement('div');
  band.className='fv-band'; band.setAttribute('aria-hidden','true');
  band.innerHTML=
   '<svg viewBox="0 0 390 132" preserveAspectRatio="xMidYMax meet">'+
     '<defs>'+
       '<linearGradient id="fvWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2b3d" stop-opacity="0"/><stop offset=".22" stop-color="#0b2b3d" stop-opacity=".95"/><stop offset=".55" stop-color="#0e3b4e"/><stop offset="1" stop-color="#071b27"/></linearGradient>'+
       '<linearGradient id="fvSail" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8e8bd"/><stop offset="1" stop-color="#d8b464"/></linearGradient>'+
       '<radialGradient id="fvGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7fd0e8" stop-opacity=".16"/><stop offset="1" stop-color="#0b2b3d" stop-opacity="0"/></radialGradient>'+
     '</defs>'+
     '<rect x="0" y="72" width="390" height="60" fill="url(#fvWater)"/>'+
     '<ellipse cx="195" cy="96" rx="150" ry="34" fill="url(#fvGlow)"/>'+
     '<path d="M-10 88C40 84 70 92 110 88S190 82 230 87s80 7 170 2" fill="none" stroke="#3f9fb4" stroke-width="1" opacity=".45"/>'+
     '<path d="M-10 100C50 97 90 103 130 100s90-5 130 0 80 5 150 1" fill="none" stroke="#3f9fb4" stroke-width="1" opacity=".32"/>'+
     '<path d="M-10 114C60 112 100 116 150 114s90-3 130 1 70 2 130 1" fill="none" stroke="#2b7e94" stroke-width="1" opacity=".4"/>'+
     '<g transform="translate(195 96)">'+
       '<g class="fv-drift"><g class="fv-boat" transform="scale(1.15)">'+
         '<path d="M-26 -5C-22 2 -12 4 0 4C14 4 24 -2 30 -13C24 -8 12 -5 0 -5C-10 -5 -20 -4 -26 -5Z" fill="#e3c068"/>'+
         '<path d="M4 -38L12 -5H-20Z" fill="url(#fvSail)" stroke="#e3c068" stroke-width=".9" stroke-linejoin="round"/>'+
         '<path d="M4 -38L12 -5" fill="none" stroke="#c9a24b" stroke-width="1.2"/>'+
         '<path d="M2.2 -40.5L15 1" fill="none" stroke="#f0d489" stroke-width="1.4" stroke-linecap="round"/>'+
         '<path d="M-24 6C-16 10 -6 11 4 10C16 9 24 6 30 1" fill="none" stroke="#7fd0e8" stroke-width="1.1" opacity=".35"/>'+
       '</g></g>'+
     '</g>'+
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

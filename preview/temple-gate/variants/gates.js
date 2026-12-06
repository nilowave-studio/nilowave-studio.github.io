/* Temple gate: three takes (A, B, C) on one preview page.
   Built from geometry plus artwork we already own: the eight motifs from
   assets/js/pattern.js, and a 24-glyph subset of the Noto Sans Egyptian
   Hieroglyphs face that ships in assets/fonts. */
(function(){
  'use strict';
  var GOLD='#C9A24B';
  var GL='\u13000\u13079\u13080\u130C0\u1313F\u13153\u13171\u13191\u131A3\u131CB\u131F3\u13216\u13217\u13254\u1327F\u132AA\u132F9\u133A1\u1339F\u133CF\u1320D\u130A7\u130ED\u13379';
  function n(v){return Math.round(v*10)/10;}

  /* the eight motifs from pattern.js, 24x24 box round (0,0) */
  var M={};
  M.sun=function(){var s='<circle cx="0" cy="0" r="5.4"/>',i,a;
    for(i=0;i<8;i++){a=i*Math.PI/4;s+='<path d="M'+n(Math.cos(a)*7.4)+' '+n(Math.sin(a)*7.4)+'L'+n(Math.cos(a)*10.2)+' '+n(Math.sin(a)*10.2)+'"/>';}return s;};
  M.lotus=function(){return '<path d="M0 -10C3.4 -6 4.2 -1.2 0 4.4C-4.2 -1.2 -3.4 -6 0 -10Z"/><path d="M0 4.4C-5.6 1.4 -7.4 -3.6 -5.4 -8.2C-2.6 -5.6 -0.8 -1.4 0 2.4"/><path d="M0 4.4C5.6 1.4 7.4 -3.6 5.4 -8.2C2.6 -5.6 0.8 -1.4 0 2.4"/><path d="M0 4.4V9.6"/>';};
  M.wave=function(){return '<path d="M-10.5 2.4C-7.6 -2.6 -2.4 -2.6 0 2.4C2.4 7.4 7.6 7.4 10.5 2.4"/><path d="M-10.5 -2.4C-7.6 -7.4 -2.4 -7.4 0 -2.4C2.4 2.6 7.6 2.6 10.5 -2.4"/>';};
  M.feather=function(){return '<path d="M0 -10.4C4.6 -6.2 5.2 2.2 0 9.4C-5.2 2.2 -4.6 -6.2 0 -10.4Z"/><path d="M0 -7.4V7.2"/>';};
  M.djed=function(){return '<path d="M0 -10.4V10.4"/><path d="M-3.4 10.4H3.4"/><path d="M-5.6 -6.2H5.6"/><path d="M-5.6 -1.8H5.6"/><path d="M-5.6 2.6H5.6"/><path d="M-5.6 7H5.6"/>';};
  M.winged=function(){return '<circle cx="0" cy="0" r="3.4"/><path d="M-3.6 -1.2C-7 -5.4 -11.6 -5.6 -14 -2.6"/><path d="M-3.6 1.4C-7.4 0.2 -11.4 0.6 -13.6 2.4"/><path d="M-5 -3.4C-8.2 -4.6 -10.6 -4.6 -12.4 -3.8"/><path d="M3.6 -1.2C7 -5.4 11.6 -5.6 14 -2.6"/><path d="M3.6 1.4C7.4 0.2 11.4 0.6 13.6 2.4"/><path d="M5 -3.4C8.2 -4.6 10.6 -4.6 12.4 -3.8"/>';};
  M.scarab=function(){return '<path d="M0 -6.4C2.1 -6.4 3.6 -4 3.6 -0.6C3.6 3.4 2.1 7.2 0 7.2C-2.1 7.2 -3.6 3.4 -3.6 -0.6C-3.6 -4 -2.1 -6.4 0 -6.4Z"/><path d="M-2.2 -6.8C-1.6 -8.6 1.6 -8.6 2.2 -6.8"/><path d="M-3.5 -3.6L-7.4 -5.4"/><path d="M-3.6 0.4L-7.8 0.4"/><path d="M-3.5 4.2L-7.2 6.4"/><path d="M3.5 -3.6L7.4 -5.4"/><path d="M3.6 0.4L7.8 0.4"/><path d="M3.5 4.2L7.2 6.4"/>';};
  M.ankh=function(){return '<circle cx="0" cy="-6.2" r="3.1"/><path d="M0 -3.1V10.4"/><path d="M-5.2 -0.2H5.2"/>';};
  var ORDER=['sun','lotus','wave','feather','djed','winged','scarab','ankh'];

  function defs(){
    var o='<defs>';
    o+='<linearGradient id="face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#233760"/><stop offset=".5" stop-color="#152443"/><stop offset="1" stop-color="#0a1226"/></linearGradient>';
    o+='<linearGradient id="side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".1"/><stop offset=".55" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity=".35"/></linearGradient>';
    o+='<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbeec8"/><stop offset=".38" stop-color="#dcb765"/><stop offset=".72" stop-color="#b98f3a"/><stop offset="1" stop-color="#7d5f1e"/></linearGradient>';
    o+='<linearGradient id="goldH" x1="0" x2="1"><stop offset="0" stop-color="#7d5f1e"/><stop offset=".3" stop-color="#f6e2a8"/><stop offset=".7" stop-color="#c9a24b"/><stop offset="1" stop-color="#7d5f1e"/></linearGradient>';
    o+='<linearGradient id="door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#01030a"/><stop offset=".55" stop-color="#060c1a"/><stop offset="1" stop-color="#141d33"/></linearGradient>';
    o+='<radialGradient id="glow" cx=".5" cy=".85" r=".75"><stop offset="0" stop-color="#ffe7a1" stop-opacity=".55"/><stop offset=".45" stop-color="#e0b04a" stop-opacity=".2"/><stop offset="1" stop-color="#c9a24b" stop-opacity="0"/></radialGradient>';
    o+='<radialGradient id="pool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe7a1" stop-opacity=".5"/><stop offset="1" stop-color="#c9a24b" stop-opacity="0"/></radialGradient>';
    o+='<radialGradient id="halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffdf94" stop-opacity=".22"/><stop offset="1" stop-color="#c9a24b" stop-opacity="0"/></radialGradient>';
    o+='<filter id="soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="7"/></filter>';
    o+='<pattern id="motifs" width="60" height="60" patternUnits="userSpaceOnUse">';
    for(var r=0;r<2;r++)for(var c=0;c<2;c++){
      var k=ORDER[(r*2+c)%8];
      o+='<g transform="translate('+(15+c*30)+' '+(15+r*30)+') scale(.52)" fill="none" stroke="#e8c870" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity=".5">'+M[k]()+'</g>';
    }
    o+='</pattern></defs>';
    return o;
  }

  /* a winged sun: disc with a cobra, three solid feather bands a side, tips turned up */
  function winged(cx,cy,half){
    var o='';
    [1,-1].forEach(function(s){
      for(var k=0;k<3;k++){
        var y0=cy-7+k*6.4, th=3.6;
        o+='<path d="M'+(cx+s*12)+' '+n(y0)+'C'+(cx+s*half*.42)+' '+n(y0-8)+' '+(cx+s*half*.74)+' '+n(y0-7)+' '+(cx+s*half)+' '+n(y0-15)+
           'L'+(cx+s*half)+' '+n(y0-15+th)+'C'+(cx+s*half*.74)+' '+n(y0-7+th+1)+' '+(cx+s*half*.42)+' '+n(y0-8+th)+' '+(cx+s*12)+' '+n(y0+th)+'Z" fill="url(#gold)" stroke="#6f5318" stroke-width=".5"/>';
      }
      o+='<path d="M'+(cx+s*20)+' '+n(cy-2)+'C'+(cx+s*half*.55)+' '+n(cy-6)+' '+(cx+s*half*.8)+' '+n(cy-6)+' '+(cx+s*half)+' '+n(cy-9)+'" fill="none" stroke="#fff3c8" stroke-width=".8" opacity=".55"/>';
    });
    o+='<circle cx="'+cx+'" cy="'+cy+'" r="11" fill="url(#gold)" stroke="#6f5318" stroke-width=".7"/>';
    o+='<circle cx="'+cx+'" cy="'+cy+'" r="7.4" fill="none" stroke="#fff3c8" stroke-width=".7" opacity=".5"/>';
    o+='<path d="M'+(cx-3.4)+' '+(cy-10)+'q3.4-6 6.8 0" fill="none" stroke="url(#gold)" stroke-width="2.4" stroke-linecap="round"/>';
    return o;
  }

  function cornice(sgn){
    var obt=195+sgn*143, ibt=195+sgn*43;
    var b0=obt+sgn*2, b1=ibt-sgn*2, t0=b0+sgn*11, t1=b1-sgn*5;
    var o='<path d="M'+b0+' 62L'+b0+' 51C'+b0+' 43 '+t0+' 41 '+t0+' 34L'+t1+' 34C'+t1+' 41 '+b1+' 43 '+b1+' 51L'+b1+' 62Z" fill="url(#gold)" stroke="#5e4512" stroke-width=".8"/>';
    o+='<path d="M'+t0+' 36.5H'+t1+'" stroke="#fff3c8" stroke-width="1.2" opacity=".65"/>';
    o+='<path d="M'+b0+' 60H'+b1+'" stroke="#5e4512" stroke-width=".8" opacity=".7"/>';
    return o;
  }

  function pylon(sgn,face,id){
    var ib=195+sgn*37, ob=195+sgn*179, ibt=195+sgn*43, obt=195+sgn*143;
    var poly='M'+ib+' 214L'+ibt+' 62L'+obt+' 62L'+ob+' 214Z';
    var o='';
    if(face) o+='<clipPath id="cp'+id+'"><path d="'+poly+'"/></clipPath>';
    o+='<path d="'+poly+'" fill="url(#face)"/>';
    if(face) o+='<g clip-path="url(#cp'+id+')"><path d="'+poly+'" fill="url(#motifs)"/></g>';
    o+='<path d="'+poly+'" fill="url(#side)" opacity=".9"/>';
    o+='<path d="'+poly+'" fill="none" stroke="'+GOLD+'" stroke-width="1.6" stroke-linejoin="round"/>';
    /* the inner face turned from the light: dark reveal, then a bright edge */
    var rx=sgn*13;
    o+='<path d="M'+ib+' 214L'+ibt+' 62L'+(ibt+rx)+' 66L'+(ib+rx)+' 214Z" fill="#03060f" opacity=".6"/>';
    o+='<path d="M'+ib+' 214L'+ibt+' 62" stroke="#fff3c8" stroke-width="1.8" opacity=".85"/>';
    /* torus roll on the outer edge */
    o+='<path d="M'+(ob-sgn*7)+' 212L'+(obt-sgn*7)+' 64" stroke="'+GOLD+'" stroke-width="1.2" opacity=".5"/>';
    o+=cornice(sgn);
    return o;
  }

  /* columns of real hieroglyphs, ruled like a temple wall */
  function glyphs(sgn){
    var ibt=195+sgn*43, o='';
    var xs=[0,1,2].map(function(i){return ibt+sgn*(15+i*19);});
    o+='<path d="M'+(ibt+sgn*5)+' 84V212M'+(ibt+sgn*5)+' 84H'+(ibt+sgn*53)+'" stroke="'+GOLD+'" stroke-width=".7" opacity=".4" fill="none"/>';
    o+='<path d="M'+(ibt+sgn*24.5)+' 84V212M'+(ibt+sgn*43.5)+' 84V212" stroke="'+GOLD+'" stroke-width=".5" opacity=".3"/>';
    xs.forEach(function(x,ci){
      for(var r=0;r<8;r++){
        var ch=GL[(ci*8+r)%GL.length];
        o+='<text x="'+x+'" y="'+(97+r*15)+'" font-family="Noto Sans Egyptian Hieroglyphs" font-size="13" fill="#f0d79a" fill-opacity=".9" text-anchor="middle">'+ch+'</text>';
      }
    });
    return o;
  }

  function doorway(w,top){
    var o='';
    o+='<rect x="'+(195-w/2)+'" y="'+top+'" width="'+w+'" height="'+(214-top)+'" fill="url(#door)"/>';
    o+='<ellipse cx="195" cy="'+(214-26)+'" rx="'+(w*.55)+'" ry="26" fill="url(#glow)"/>';
    return o;
  }

  function gateA(){
    var o='';
    o+='<ellipse cx="195" cy="120" rx="160" ry="96" fill="url(#halo)"/>';
    o+=doorway(76,98);
    o+=pylon(-1,false,'A1')+pylon(1,false,'A2');
    o+=glyphs(-1)+glyphs(1);
    o+='<rect x="150" y="90" width="90" height="9" fill="url(#gold)" stroke="#5e4512" stroke-width=".8"/>';
    o+=winged(195,76,74);
    o+='<ellipse cx="195" cy="214" rx="86" ry="11" fill="url(#pool)" filter="url(#soft)"/>';
    o+='<path d="M8 214H382" stroke="'+GOLD+'" stroke-width="1.2" opacity=".55"/>';
    return o;
  }

  function gateB(){
    var o='';
    o+='<ellipse cx="195" cy="130" rx="150" ry="90" fill="url(#halo)"/>';
    o+='<rect x="48" y="54" width="294" height="160" fill="url(#face)" stroke="'+GOLD+'" stroke-width="1.8"/>';
    o+='<rect x="48" y="54" width="294" height="160" fill="url(#side)" opacity=".8"/>';
    o+='<rect x="55" y="61" width="280" height="146" fill="none" stroke="'+GOLD+'" stroke-width=".7" opacity=".4"/>';
    o+='<path d="M48 54H342" stroke="#fff3c8" stroke-width="1.2" opacity=".45"/>';
    o+='<path d="M162 214V146A33 33 0 0 1 228 146V214Z" fill="url(#door)"/>';
    o+='<ellipse cx="195" cy="190" rx="34" ry="22" fill="url(#glow)"/>';
    o+='<path d="M162 214V146A33 33 0 0 1 228 146V214" fill="none" stroke="url(#goldH)" stroke-width="1.7"/>';
    o+='<path d="M155 214V146A40 40 0 0 1 235 146V214" fill="none" stroke="#e8c870" stroke-width=".9" opacity=".75"/>';
    o+=winged(195,90,36);
    o+='<ellipse cx="195" cy="214" rx="74" ry="10" fill="url(#pool)" filter="url(#soft)"/>';
    o+='<path d="M8 214H382" stroke="'+GOLD+'" stroke-width="1.2" opacity=".55"/>';
    return o;
  }

  function gateC(){
    var o='';
    o+='<ellipse cx="195" cy="120" rx="160" ry="96" fill="url(#halo)"/>';
    o+=doorway(76,98);
    o+=pylon(-1,true,'C1')+pylon(1,true,'C2');
    o+='<rect x="150" y="90" width="90" height="9" fill="url(#gold)" stroke="#5e4512" stroke-width=".8"/>';
    o+=winged(195,76,74);
    o+='<ellipse cx="195" cy="214" rx="86" ry="11" fill="url(#pool)" filter="url(#soft)"/>';
    o+='<path d="M8 214H382" stroke="'+GOLD+'" stroke-width="1.2" opacity=".55"/>';
    return o;
  }

  var BUILD={A:gateA,B:gateB,C:gateC};
  function run(){
    var ar=(document.documentElement.getAttribute('lang')||'').indexOf('ar')===0;
    var css=document.createElement('style');
    css.textContent=
      '@font-face{font-family:"Noto Sans Egyptian Hieroglyphs";src:url(/preview/temple-gate/variants/hiero.ttf) format("truetype");font-display:block}'+
      '.vg{max-width:430px;margin:0 auto 30px;padding:0 20px}'+
      '.vg svg{display:block;width:100%;height:auto;max-width:390px;margin:0 auto}'+
      '.vg .lbl{font:600 12px/1 Inter,sans-serif;letter-spacing:.22em;color:#C9A24B;margin:0 0 8px}'+
      '.vg h2{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:1.55rem;line-height:1.2;color:#f1e9d6;margin:0 0 4px}'+
      '.vg .line{font-size:.95rem;line-height:1.5;color:#aab3c6;margin:0 0 10px}'+
      '[dir=rtl] .vg h2{font-family:"Noto Sans Arabic","Cormorant Garamond",serif;font-size:1.45rem}';
    document.head.appendChild(css);
    var T={t:ar?'\u0645\u0646 \u0627\u0644\u0628\u0648\u0627\u0628\u0629 \u062f\u064a \u062a\u0628\u062f\u0623 \u0645\u0635\u0631':'Egypt starts at this gate',
           s:ar?'\u062e\u0645\u0633\u0629 \u0622\u0644\u0627\u0641 \u0633\u0646\u0629 \u0639\u0644\u0649 \u062e\u0631\u064a\u0637\u0629 \u0648\u0627\u062d\u062f\u0629':'Five thousand years on one map'};
    var boxes=document.querySelectorAll('.gate[data-v]');
    for(var i=0;i<boxes.length;i++){
      (function(el){
        var v=el.getAttribute('data-v');
        var w=document.createElement('div'); w.className='vg';
        w.innerHTML='<p class="lbl">'+v+'</p><h2></h2><p class="line"></p>'+
          '<svg viewBox="0 0 390 250" preserveAspectRatio="xMidYMax meet" role="img">'+defs()+BUILD[v]()+'</svg>';
        w.querySelector('h2').textContent=T.t;
        w.querySelector('.line').textContent=T.s;
        el.appendChild(w);
      })(boxes[i]);
    }
    try{ if(document.fonts&&document.fonts.load) document.fonts.load('13px "Noto Sans Egyptian Hieroglyphs"'); }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();

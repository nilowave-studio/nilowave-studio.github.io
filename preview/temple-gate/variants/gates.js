/* Temple gate: three takes (A, B, C) on one preview page.
   Gold on navy, built from geometry and from artwork we already own:
   the eight pattern motifs in assets/js/pattern.js and the Noto Sans
   Egyptian Hieroglyphs face that ships in assets/fonts. */
(function(){
  'use strict';
  var GOLD='#C9A24B';
  var GL='\u132F9\u131F3\u131A3\u13080\u132B9\u133CF\u13153\u13216\u1339F\u1313F\u131CB\u132AA\u13079\u13171\u130C0\u13254\u13191\u1339B\u13217\u130ED';
  function n(v){return Math.round(v*10)/10;}

  /* the eight motifs, 24x24 box round (0,0), same paths as pattern.js */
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
    o+='<linearGradient id="face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22345c"/><stop offset=".55" stop-color="#14213d"/><stop offset="1" stop-color="#0a1226"/></linearGradient>';
    o+='<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e6b4"/><stop offset=".45" stop-color="#d9b25a"/><stop offset="1" stop-color="#8f6d25"/></linearGradient>';
    o+='<linearGradient id="goldH" x1="0" x2="1"><stop offset="0" stop-color="#8f6d25"/><stop offset=".35" stop-color="#f2d99a"/><stop offset=".65" stop-color="#c9a24b"/><stop offset="1" stop-color="#7a5c1c"/></linearGradient>';
    o+='<linearGradient id="door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02050e"/><stop offset=".6" stop-color="#0a1020"/><stop offset="1" stop-color="#1b2440"/></linearGradient>';
    o+='<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a6" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a6" stop-opacity="0"/></linearGradient>';
    o+='<radialGradient id="bloom" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a6" stop-opacity=".3"/><stop offset="1" stop-color="#c9a24b" stop-opacity="0"/></radialGradient>';
    o+='<radialGradient id="floor" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a6" stop-opacity=".45"/><stop offset="1" stop-color="#c9a24b" stop-opacity="0"/></radialGradient>';
    o+='<pattern id="motifs" width="128" height="64" patternUnits="userSpaceOnUse">';
    for(var r=0;r<2;r++)for(var c=0;c<4;c++){
      var k=ORDER[(r*4+c)%8],x=16+c*32,y=16+r*32;
      o+='<g transform="translate('+x+' '+y+') scale(.62)" fill="none" stroke="#e8c870" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity=".62">'+M[k]()+'</g>';
      o+='<path d="M'+(x+16)+' '+(y+16)+'l3 3-3 3-3-3z" fill="#c9a24b" opacity=".35"/>';
    }
    return o+'</pattern></defs>';
  }

  /* a pylon: battered walls, torus roll, cavetto cornice */
  function pylon(sgn,face){
    var ib=195+sgn*37, ob=195+sgn*179, it=195+sgn*43, ot=195+sgn*143, top=66, bot=210;
    var poly='M'+ib+' '+bot+'L'+it+' '+top+'L'+ot+' '+top+'L'+ob+' '+bot+'Z';
    var o='<path d="'+poly+'" fill="url(#face)"/>';
    o+='<path d="'+poly+'" fill="'+(face?'url(#motifs)':'none')+'"/>';
    o+='<path d="'+poly+'" fill="none" stroke="'+GOLD+'" stroke-width="1.5" stroke-linejoin="round"/>';
    /* the inner face turned away from the light: a narrow dark reveal and a bright edge */
    var rx=sgn*13;
    o+='<path d="M'+ib+' '+bot+'L'+it+' '+top+'L'+(it+rx)+' '+(top+3)+'L'+(ib+rx)+' '+bot+'Z" fill="#050a18" opacity=".55"/>';
    o+='<path d="M'+ib+' '+bot+'L'+it+' '+top+'" stroke="#fff3c8" stroke-width="1.8" opacity=".8"/>';
    /* torus roll down the outer edge */
    o+='<path d="M'+(ob-sgn*6)+' '+bot+'L'+(ot-sgn*6)+' '+(top+2)+'" stroke="'+GOLD+'" stroke-width="1.1" opacity=".55"/>';
    /* cavetto cornice: concave flare, wider at the top */
    var x0=ot-sgn*7, x1=it+sgn*7, x0t=x0-sgn*9, x1t=x1+sgn*9;
    o+='<path d="M'+x0t+' 44C'+x0t+' 53 '+x0+' 59 '+x0+' '+top+'L'+x1+' '+top+'C'+x1+' 59 '+x1t+' 53 '+x1t+' 44Z" fill="url(#gold)" stroke="#6f5318" stroke-width=".8"/>';
    o+='<path d="M'+x0+' '+(top-1)+'H'+x1+'" stroke="#6f5318" stroke-width=".8" opacity=".8"/>';
    o+='<path d="M'+x0t+' 47H'+x1t+'" stroke="#fff3c8" stroke-width="1" opacity=".5"/>';
    return o;
  }

  /* rows of real hieroglyphs, in columns, inside a ruled panel */
  function glyphs(sgn){
    var it=195+sgn*43, o='';
    var xs=[0,1,2].map(function(i){return it+sgn*(15+i*20);});
    o+='<path d="M'+(xs[0]+sgn*10)+' 78V204M'+(xs[1]+sgn*10)+' 78V204" stroke="'+GOLD+'" stroke-width=".5" opacity=".35"/>';
    xs.forEach(function(x,ci){
      for(var r=0;r<9;r++){
        var ch=GL[(ci*9+r)%GL.length];
        o+='<text x="'+x+'" y="'+(88+r*13)+'" font-family="Noto Sans Egyptian Hieroglyphs" font-size="11" fill="#e8c870" fill-opacity=".85" text-anchor="middle">'+ch+'</text>';
      }
    });
    return o;
  }

  /* a winged sun: disc with a cobra, four curved feather rows a side, tips turned up */
  function winged(cx,cy,w){
    var half=w/2,o='';
    for(var k=0;k<4;k++){
      var dy=-7+k*4.2, tip=cy+dy-8;
      [1,-1].forEach(function(s){
        o+='<path d="M'+(cx+s*10)+' '+(cy+dy)+'C'+(cx+s*half*.45)+' '+(cy+dy-5)+' '+(cx+s*half*.72)+' '+(cy+dy-3)+' '+(cx+s*half)+' '+tip+'" fill="none" stroke="url(#goldH)" stroke-width="1.5" stroke-linecap="round"/>';
        o+='<path d="M'+(cx+s*half*.62)+' '+(cy+dy-3.4)+'l'+(s*3)+' 2.2M'+(cx+s*half*.74)+' '+(cy+dy-4.6)+'l'+(s*3)+' 2.2" stroke="#e8c870" stroke-width=".9" opacity=".7" fill="none"/>';
      });
    }
    o+='<circle cx="'+cx+'" cy="'+cy+'" r="10" fill="url(#gold)" stroke="#6f5318" stroke-width=".8"/>';
    o+='<path d="M'+(cx-3)+' '+(cy-9)+'q3-5 6 0" fill="none" stroke="url(#gold)" stroke-width="2" stroke-linecap="round"/>';
    return o;
  }

  function gateA(){ /* two real pylons with real hieroglyphs */
    var o='';
    o+='<ellipse cx="195" cy="188" rx="152" ry="52" fill="url(#bloom)"/>';
    o+='<path d="M158 100H232V210H158Z" fill="url(#door)"/>';
    o+='<path d="M158 104H232L262 210H128Z" fill="url(#beam)"/>';
    o+=pylon(-1,false)+pylon(1,false);
    o+='<path d="M152 96H238V104H152Z" fill="url(#gold)" stroke="#6f5318" stroke-width=".8"/>';
    o+=glyphs(-1)+glyphs(1);
    o+=winged(195,80,86);
    o+='<ellipse cx="195" cy="210" rx="90" ry="10" fill="url(#floor)"/>';
    o+='<path d="M0 210H390" stroke="'+GOLD+'" stroke-width="1.2" opacity=".6"/>';
    return o;
  }

  function gateB(){ /* one quiet block, arched opening, thin double frame */
    var o='';
    o+='<ellipse cx="195" cy="190" rx="140" ry="46" fill="url(#bloom)"/>';
    o+='<rect x="46" y="58" width="298" height="152" fill="url(#face)" stroke="'+GOLD+'" stroke-width="1.6"/>';
    o+='<rect x="53" y="65" width="284" height="145" fill="none" stroke="'+GOLD+'" stroke-width=".7" opacity=".45"/>';
    o+='<path d="M160 210V138A35 35 0 0 1 230 138V210Z" fill="url(#door)"/>';
    o+='<path d="M162 210V140A33 33 0 0 1 228 140V210" fill="none" stroke="url(#goldH)" stroke-width="1.6"/>';
    o+='<path d="M168 210V142A27 27 0 0 1 222 142V210" fill="none" stroke="#e8c870" stroke-width="1" opacity=".8"/>';
    o+='<path d="M160 150H230L258 210H132Z" fill="url(#beam)"/>';
    o+=winged(195,92,62);
    o+='<ellipse cx="195" cy="210" rx="80" ry="9" fill="url(#floor)"/>';
    o+='<path d="M0 210H390" stroke="'+GOLD+'" stroke-width="1.2" opacity=".6"/>';
    return o;
  }

  function gateC(){ /* the same gate, faced with our own motifs */
    var o='';
    o+='<ellipse cx="195" cy="188" rx="152" ry="52" fill="url(#bloom)"/>';
    o+='<path d="M158 100H232V210H158Z" fill="url(#door)"/>';
    o+='<path d="M158 104H232L262 210H128Z" fill="url(#beam)"/>';
    o+=pylon(-1,true)+pylon(1,true);
    o+='<path d="M152 96H238V104H152Z" fill="url(#gold)" stroke="#6f5318" stroke-width=".8"/>';
    o+=winged(195,80,86);
    o+='<ellipse cx="195" cy="210" rx="90" ry="10" fill="url(#floor)"/>';
    o+='<path d="M0 210H390" stroke="'+GOLD+'" stroke-width="1.2" opacity=".6"/>';
    return o;
  }

  var BUILD={A:gateA,B:gateB,C:gateC};
  function run(){
    var ar=(document.documentElement.getAttribute('lang')||'').indexOf('ar')===0;
    var css=document.createElement('style');
    css.textContent=
      '@font-face{font-family:"Noto Sans Egyptian Hieroglyphs";src:url(/assets/fonts/NotoSansEgyptianHieroglyphs-Regular.ttf) format("truetype");font-display:block}'+
      '.vg{max-width:430px;margin:0 auto 34px;padding:0 20px}'+
      '.vg svg{display:block;width:100%;height:auto;max-width:390px;margin:0 auto}'+
      '.vg .lbl{font:600 12px/1 Inter,sans-serif;letter-spacing:.22em;color:#C9A24B;margin:0 0 6px;text-transform:uppercase}'+
      '.vg h2{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:1.5rem;line-height:1.2;color:#f1e9d6;margin:0 0 4px}'+
      '.vg .line{font-size:.95rem;line-height:1.5;color:#aab3c6;margin:0 0 12px}'+
      '[dir=rtl] .vg h2{font-family:"Noto Sans Arabic",serif}'+
      '[dir=rtl] .vg .lbl{font-family:Inter,sans-serif;letter-spacing:.14em}';
    document.head.appendChild(css);
    var ar2=ar;
    var TXT={
      A:{t:ar2?'\u0645\u0646 \u0627\u0644\u0628\u0648\u0627\u0628\u0629 \u062f\u064a \u062a\u0628\u062f\u0623 \u0645\u0635\u0631':'Egypt starts at this gate',
         s:ar2?'\u062e\u0645\u0633\u0629 \u0622\u0644\u0627\u0641 \u0633\u0646\u0629 \u0639\u0644\u0649 \u062e\u0631\u064a\u0637\u0629 \u0648\u0627\u062d\u062f\u0629':'Five thousand years on one map',
         d:ar2?'\u0628\u0631\u062c\u0627\u0646 \u0628\u062c\u0633\u0645 \u0645\u0627\u0626\u0644 \u0648\u0643\u0631\u0646\u064a\u0628\u0633 \u0645\u0642\u0639\u0651\u0631\u060c \u0648\u0634\u0645\u0633 \u0645\u062c\u0646\u0651\u062d\u0629 \u0641\u0648\u0642 \u0627\u0644\u0639\u062a\u0628\u0629\u060c \u0648\u0635\u0641\u0648\u0641 \u0647\u064a\u0631\u0648\u063a\u0644\u064a\u0641\u064a\u0629 \u062d\u0642\u064a\u0642\u064a\u0629.':'\u0050\u0079\u006c\u006f\u006e\u0073 \u0077\u0069\u0074\u0068 \u0062\u0061\u0074\u0074\u0065\u0072\u0065\u0064 \u0077\u0061\u006c\u006c\u0073 \u0061\u006e\u0064 \u0061 \u0063\u0061\u0076\u0065\u0074\u0074\u006f \u0063\u006f\u0072\u006e\u0069\u0063\u0065\u002c \u0061 \u0077\u0069\u006e\u0067\u0065\u0064 \u0073\u0075\u006e \u006f\u0076\u0065\u0072 \u0074\u0068\u0065 \u006c\u0069\u006e\u0074\u0065\u006c\u002c \u0061\u006e\u0064 \u0072\u006f\u0077\u0073 \u006f\u0066 \u0072\u0065\u0061\u006c \u0068\u0069\u0065\u0072\u006f\u0067\u006c\u0079\u0070\u0068\u0073\u002e'},
      B:{t:ar2?'\u0645\u0646 \u0627\u0644\u0628\u0648\u0627\u0628\u0629 \u062f\u064a \u062a\u0628\u062f\u0623 \u0645\u0635\u0631':'Egypt starts at this gate',
         s:ar2?'\u062e\u0645\u0633\u0629 \u0622\u0644\u0627\u0641 \u0633\u0646\u0629 \u0639\u0644\u0649 \u062e\u0631\u064a\u0637\u0629 \u0648\u0627\u062d\u062f\u0629':'Five thousand years on one map',
         d:ar2?'\u0643\u062a\u0644\u0629 \u0648\u0627\u062d\u062f\u0629 \u0647\u0627\u062f\u064a\u0629\u060c \u0641\u062a\u062d\u0629 \u0645\u0642\u0648\u0651\u0633\u0629\u060c \u0625\u0637\u0627\u0631 \u0630\u0647\u0628\u064a \u0645\u0632\u062f\u0648\u062c \u0631\u0641\u064a\u0639\u060c \u0648\u0634\u0645\u0633 \u0645\u062c\u0646\u0651\u062d\u0629 \u0635\u063a\u064a\u0631\u0629 \u0641\u0648\u0642 \u0627\u0644\u0641\u062a\u062d\u0629.':'\u004f\u006e\u0065 \u0071\u0075\u0069\u0065\u0074 \u0062\u006c\u006f\u0063\u006b\u003a \u0061\u006e \u0061\u0072\u0063\u0068\u0065\u0064 \u006f\u0070\u0065\u006e\u0069\u006e\u0067\u002c \u0061 \u0074\u0068\u0069\u006e \u0064\u006f\u0075\u0062\u006c\u0065 \u0067\u006f\u006c\u0064 \u0066\u0072\u0061\u006d\u0065\u002c \u0061 \u0073\u006d\u0061\u006c\u006c \u0077\u0069\u006e\u0067\u0065\u0064 \u0073\u0075\u006e\u002e'},
      C:{t:ar2?'\u0645\u0646 \u0627\u0644\u0628\u0648\u0627\u0628\u0629 \u062f\u064a \u062a\u0628\u062f\u0623 \u0645\u0635\u0631':'Egypt starts at this gate',
         s:ar2?'\u062e\u0645\u0633\u0629 \u0622\u0644\u0627\u0641 \u0633\u0646\u0629 \u0639\u0644\u0649 \u062e\u0631\u064a\u0637\u0629 \u0648\u0627\u062d\u062f\u0629':'Five thousand years on one map',
         d:ar2?'\u0646\u0641\u0633 \u0627\u0644\u0628\u0648\u0627\u0628\u0629\u060c \u0648\u062c\u0647\u0647\u0627 \u0645\u063a\u0637\u0651\u0649 \u0628\u0632\u062e\u0627\u0631\u0641\u0646\u0627: \u0627\u0644\u0634\u0645\u0633\u060c \u0627\u0644\u0644\u0648\u062a\u0633\u060c \u0627\u0644\u0631\u064a\u0634\u0629\u060c \u0627\u0644\u0639\u0645\u0648\u062f\u060c \u0627\u0644\u062c\u0639\u0631\u0627\u0646\u060c \u0627\u0644\u0639\u0642\u062f\u0629\u060c \u0627\u0644\u0645\u0648\u062c\u0629\u060c \u0648\u0627\u0644\u0634\u0645\u0633 \u0627\u0644\u0645\u062c\u0646\u0651\u062d\u0629.':'\u0054\u0068\u0065 \u0073\u0061\u006d\u0065 \u0067\u0061\u0074\u0065\u002c \u0069\u0074\u0073 \u0066\u0061\u0063\u0065 \u0063\u006f\u0076\u0065\u0072\u0065\u0064 \u0077\u0069\u0074\u0068 \u006f\u0075\u0072 \u006f\u0077\u006e \u006d\u006f\u0074\u0069\u0066\u0073\u003a \u0073\u0075\u006e\u002c \u006c\u006f\u0074\u0075\u0073\u002c \u0066\u0065\u0061\u0074\u0068\u0065\u0072\u002c \u0064\u006a\u0065\u0064\u002c \u0073\u0063\u0061\u0072\u0061\u0062\u002c \u0061\u006e\u006b\u0068\u002c \u0077\u0061\u0076\u0065\u002c \u0077\u0069\u006e\u0067\u0065\u0064 \u0073\u0075\u006e\u002e'}
    };
    var boxes=document.querySelectorAll('.gate[data-v]');
    for(var i=0;i<boxes.length;i++){
      (function(el){
        var v=el.getAttribute('data-v'),t=TXT[v];
        var w=document.createElement('div'); w.className='vg';
        w.innerHTML='<p class="lbl">'+v+'</p><h2></h2>'+
          '<svg viewBox="0 0 390 250" preserveAspectRatio="xMidYMax meet" role="img">'+defs()+BUILD[v]()+'</svg>';
        w.querySelector('h2').textContent=t.t;
        w.querySelector('h2').insertAdjacentHTML('afterend','<p class="line"></p>');
        w.querySelector('.line').textContent=t.s;
        el.appendChild(w);
      })(boxes[i]);
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();

const P=[{"k": "eid", "cuts": ["img/cut-eid-book-rev2.png"], "en": "The Eid Pack", "ar": "\u0647\u062f\u064a\u0629 \u0627\u0644\u0639\u064a\u062f", "d": "Thirty-six A4 pages, printed and folded at home. Greeting cards, lanterns, a banner, star strips and gift tags.", "p": "$8", "img": "img/eid-600.jpg"}, {"k": "namecards", "cuts": ["img/cut-namecards-navy-rev2.png","img/cut-namecards-cream-rev2.png"], "en": "Name Cards", "ar": "\u0643\u0631\u0648\u062a \u0627\u0644\u0627\u0633\u0645", "d": "Four card designs on A4, the name left blank with a guide rule, written in by hand.", "p": "$12", "img": "img/namecards-600.jpg"}, {"k": "planner", "cuts": ["img/cut-planner-book-6fc3db3e.png"], "en": "Ramadan Planner 1448", "ar": "\u0645\u062e\u0637\u0637 \u0631\u0645\u0636\u0627\u0646", "d": "Fifty pages: thirty daily pages with Cairo timings, a timetable, goals and duas.", "p": "$8", "img": "img/planner-600.jpg"}, {"k": "col", "cuts": ["img/cut-col-book-502158f8.png"], "en": "Colouring Book", "ar": "\u0643\u062a\u0627\u0628 \u0627\u0644\u062a\u0644\u0648\u064a\u0646", "d": "Thirty-four Egyptian ornament pages in navy line on cream, for pencil or ink.", "p": "$6", "img": "img/col-600.jpg"}, {"k": "smp", "cuts": ["img/cut-sample-sheet-96f2c711.png"], "en": "Free Sample", "ar": "\u0639\u064a\u0651\u0646\u0629 \u0645\u062c\u0627\u0646\u064a\u0629", "d": "One sheet, four cards, free. A look at the pack before you buy it.", "p": "$0", "img": "img/smp-600.jpg"}];

const corridor=document.getElementById('corridor');
const grid=document.getElementById('grid');
P.forEach((it,i)=>{
  const a=document.createElement('section');a.className='alcove';
  a.innerHTML='<span class="col l"></span><span class="col r"></span>'+
   '<div class="stage"><div class="niche"><span class="plinth"><span class="cast"></span><span class="contact"></span></span><div class="artefact"><span class="glow"></span>'+(it.cuts.length>1?'<span class="pair">'+it.cuts.map(c=>'<img src="'+c+'" alt="'+it.en+'">').join('')+'</span>':'<img src="'+it.cuts[0]+'" alt="'+it.en+'">')+'</div></div></div>'+
   '<div class="copy"><div class="no">'+String(i+1).padStart(2,'0')+' / 10</div><h2>'+it.en+'</h2><div class="ar">'+it.ar+'</div>'+
   '<p>'+it.d+'</p><div class="row"><span class="price">'+it.p+'</span><a class="buy" href="https://nilowave.gumroad.com" target="_blank" rel="noopener">Buy</a></div></div>';
  corridor.appendChild(a);
  const c=document.createElement('a');c.className='card';c.href='https://nilowave.gumroad.com';c.target='_blank';c.rel='noopener';
  c.innerHTML='<img src="'+it.img+'" alt="'+it.en+'"><h3>'+it.en+'</h3><div class="p">'+it.p+'</div>';
  grid.appendChild(c);
});
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// sand
if(!reduce){
  const cv=document.getElementById('sandcanvas'),ctx=cv.getContext('2d');
  let w,h,parts=[];
  function size(){w=cv.width=innerWidth*devicePixelRatio;h=cv.height=innerHeight*devicePixelRatio;}
  function seed(){parts=[];const n=Math.round(innerWidth/12);for(let i=0;i<n;i++)parts.push({x:Math.random()*w,y:Math.random()*h,r:(Math.random()*1.4+.4)*devicePixelRatio,vx:(Math.random()-.5)*.18*devicePixelRatio,vy:(Math.random()*.22+.05)*devicePixelRatio,a:Math.random()*.5+.15});}
  size();seed();addEventListener('resize',()=>{size();seed();});
  (function loop(){ctx.clearRect(0,0,w,h);
    for(const p of parts){p.x+=p.vx;p.y+=p.vy;if(p.y>h){p.y=-4;p.x=Math.random()*w;}if(p.x<0)p.x=w;if(p.x>w)p.x=0;
      ctx.beginPath();ctx.fillStyle='rgba(224,196,140,'+p.a+')';ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();}
    requestAnimationFrame(loop);})();
}
// parallax
const layers=[['#pylons',.22],['#stars',.06],['#sky',.03]];
let ticking=false;
function frame(){ticking=false;const y=scrollY;
  for(const [sel,f] of layers){const el=document.querySelector(sel);if(el)el.style.transform='translate3d(0,'+(y*f*-1)+'px,0)';}
  document.querySelectorAll('.alcove').forEach(sec=>{
    const r=sec.getBoundingClientRect();const c=(r.top+r.height/2-innerHeight/2)/innerHeight;
    const d=Math.min(1,Math.max(0,(Math.abs(c)-0.34)/0.30));
    sec.style.opacity=(1-d).toFixed(3);
  });
  document.querySelectorAll('.artefact img').forEach(im=>{
    const r=im.getBoundingClientRect();const c=(r.top+r.height/2-innerHeight/2)/innerHeight;
    if(!reduce) im.style.transform='perspective(900px) rotateY(16deg) translate3d(0,'+(c*18)+'px,0) scale('+(1-c*0.02)+')';
  });
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(frame);}},{passive:true});
frame();
// doorway: gesture-gated audio
const btn=document.getElementById('enter');
btn.addEventListener('click',()=>{
  document.querySelector('.gate').style.transition='opacity .9s';document.querySelector('.gate').style.opacity='0';
  setTimeout(()=>{document.getElementById('corridor').scrollIntoView({behavior:reduce?'auto':'smooth'});},450);
  // audio: no track licensed yet, so nothing is played
});

if(location.hash.indexOf('#close')===0){
  const n=Math.max(0,parseInt((location.hash.split('-')[1]||'1'),10)-1);
  const secs=[...document.querySelectorAll('.alcove')];
  document.body.classList.add('closeup');
  secs.forEach((s,i)=>{if(i!==n)s.style.display='none';});
  if(secs[n])secs[n].classList.add('close');
  window.scrollTo(0,0);
}

(function(){
'use strict';
const $=(s,r)=> (r||document).querySelector(s);
const cv=$('#cv'), ctx=cv.getContext('2d'), stage=$('#stage');
const KEY='sheetcount-v2';
const PLAN_KEY='sheetcount-plan';
const MONO='"JetBrains Mono",monospace';

const DEF_RATES=[
  {id:'r1',name:'Drywall 5/8" sheet',basis:'area',per:32,waste:10,price:16.50,unit:'sheet',manual:0},
  {id:'r2',name:'Joint tape',basis:'area',per:1/1.2,waste:10,price:0.03,unit:'ft',manual:0},
  {id:'r3',name:'Corner bead',basis:'length',per:1,waste:5,price:0.45,unit:'ft',manual:0},
  {id:'r4',name:'Drywall screws 1-5/8"',basis:'area',per:1,waste:5,price:0.04,unit:'ea',manual:0},
  {id:'r5',name:'Joint compound',basis:'manual',per:1,waste:0,price:18.00,unit:'bucket',manual:9},
  {id:'r6',name:'Hang & finish labour',basis:'area',per:1,waste:0,price:1.85,unit:'sf',manual:0}
];

const S={
  img:null, iw:0, ih:0,
  z:1, ox:0, oy:0,
  mode:'wall',
  scale:null, unit:'ft',
  cal:{a:null,b:null,px:0},
  walls:[],
  chain:null,
  rates:JSON.parse(JSON.stringify(DEF_RATES)),
  markup:0,
  sel:-1, openRate:null,
  job:{name:'Untitled job',client:'',addr:'',no:'',notes:''},
  pointer:null,
  showEmpty:false
};

/* ---------------- persistence ---------------- */
function save(){
  try{
    localStorage.setItem(KEY,JSON.stringify({
      walls:S.walls, scale:S.scale, unit:S.unit, calpx:S.cal.px,
      rates:S.rates, markup:S.markup, job:S.job
    }));
  }catch(e){}
}
function load(){
  let j=null;
  try{ j=JSON.parse(localStorage.getItem(KEY)||'null'); }catch(e){}
  if(!j) return false;
  S.walls=Array.isArray(j.walls)?j.walls:[];
  S.scale=j.scale||null;
  S.unit=j.unit||'ft';
  S.cal.px=j.calpx||0;
  if(Array.isArray(j.rates)&&j.rates.length) S.rates=j.rates;
  S.markup=j.markup||0;
  if(j.job) S.job=Object.assign(S.job,j.job);
  return true;
}

/* ---------------- numbers ---------------- */
function f2(n){ n=Number(n)||0; return n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}); }
function f1(n){ n=Number(n)||0; return n.toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1}); }
function money(n){ n=Number(n)||0; return '$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}); }
function areaUnit(){ return S.unit==='m'?'m²':'sf'; }
function lenUnit(){ return S.unit==='m'?'m':'ft'; }
function prime(){ return S.unit==='m'?'m':'\u2032'; }

/* ---------------- geometry ---------------- */
function dist(a,b){ const dx=b.x-a.x,dy=b.y-a.y; return Math.sqrt(dx*dx+dy*dy); }
function wallLen(w){ return S.scale? dist({x:w.ax,y:w.ay},{x:w.bx,y:w.by})*S.scale : 0; }
function wallArea(w){ return wallLen(w)*(Number(w.h)||0); }
function totLen(){ return S.walls.reduce((t,w)=>t+wallLen(w),0); }
function totArea(){ return S.walls.reduce((t,w)=>t+wallArea(w),0); }
function rateQty(r){
  if(r.basis==='manual') return Number(r.manual)||0;
  const base=r.basis==='length'?totLen():totArea();
  return r.per>0? base/r.per : 0;
}
function rateCost(r){ return rateQty(r)*(1+(Number(r.waste)||0)/100)*(Number(r.price)||0); }
function matTotal(){ return S.rates.reduce((t,r)=>t+rateCost(r),0); }
function totals(){
  const sub=matTotal(), mk=sub*(Number(S.markup)||0)/100;
  return {sub:sub, markup:mk, total:sub+mk};
}

/* ---------------- view ---------------- */
function scr(x,y){ return {x:S.ox+x*S.z, y:S.oy+y*S.z}; }
function imgPt(ev){
  const r=cv.getBoundingClientRect();
  return {x:(ev.clientX-r.left-S.ox)/S.z, y:(ev.clientY-r.top-S.oy)/S.z};
}
function fit(){
  if(!S.img) return;
  const w=cv.clientWidth,h=cv.clientHeight;
  S.z=Math.min(w/S.iw,h/S.ih)*0.90;
  S.ox=(w-S.iw*S.z)/2; S.oy=(h-S.ih*S.z)/2;
  draw();
}
function zoomAt(k,cx,cy){
  cx=cx==null?cv.clientWidth/2:cx; cy=cy==null?cv.clientHeight/2:cy;
  const ix=(cx-S.ox)/S.z, iy=(cy-S.oy)/S.z;
  S.z=Math.max(0.05,Math.min(12,S.z*k));
  S.ox=cx-ix*S.z; S.oy=cy-iy*S.z;
  draw();
}

/* ---------------- canvas ---------------- */
function draw(){
  const w=cv.clientWidth,h=cv.clientHeight,dpr=window.devicePixelRatio||1;
  if(!w||!h) return;
  if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){ cv.width=Math.round(w*dpr); cv.height=Math.round(h*dpr); }
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,w,h);
  const g=ctx.createRadialGradient(w*0.44,h*0.40,40,w*0.5,h*0.5,Math.max(w,h)*0.82);
  g.addColorStop(0,'#0C1724'); g.addColorStop(1,'#080F18');
  ctx.fillStyle=g; ctx.fillRect(0,0,w,h);
  grid(w,h);
  if(S.img) plan(w,h);
  dims();
  walls();
  chips();
  scalebar();
  rubber();
  $('#zval').textContent=Math.round(S.z*100)+'%';
  callout();
}

function grid(w,h){
  const mn=24,mj=120;
  const ox=((S.ox%mn)+mn)%mn, oy=((S.oy%mn)+mn)%mn;
  ctx.lineWidth=1;
  ctx.strokeStyle='rgba(234,217,174,.028)';
  ctx.beginPath();
  for(let x=ox;x<w;x+=mn){ const X=Math.round(x)+.5; ctx.moveTo(X,0); ctx.lineTo(X,h); }
  for(let y=oy;y<h;y+=mn){ const Y=Math.round(y)+.5; ctx.moveTo(0,Y); ctx.lineTo(w,Y); }
  ctx.stroke();
  const mx=((S.ox%mj)+mj)%mj, my=((S.oy%mj)+mj)%mj;
  ctx.strokeStyle='rgba(234,217,174,.055)';
  ctx.beginPath();
  for(let x=mx;x<w;x+=mj){ const X=Math.round(x)+.5; ctx.moveTo(X,0); ctx.lineTo(X,h); }
  for(let y=my;y<h;y+=mj){ const Y=Math.round(y)+.5; ctx.moveTo(0,Y); ctx.lineTo(w,Y); }
  ctx.stroke();
}

function plan(w,h){
  const x=S.ox,y=S.oy,pw=S.iw*S.z,ph=S.ih*S.z;
  ctx.save();
  ctx.globalCompositeOperation='screen';
  ctx.globalAlpha=0.92;
  try{ ctx.filter='invert(1) grayscale(1) brightness(1.35) contrast(2.1)'; }catch(e){}
  ctx.drawImage(S.img,x,y,pw,ph);
  ctx.restore();
  ctx.strokeStyle='rgba(233,240,247,.09)';
  ctx.lineWidth=1;
  ctx.strokeRect(x+.5,y+.5,pw-1,ph-1);
}

function dims(){
  if(!S.walls.length) return;
  let minX=1e9,minY=1e9,maxX=-1e9,maxY=-1e9;
  S.walls.forEach(function(w){ minX=Math.min(minX,w.ax,w.bx); maxX=Math.max(maxX,w.ax,w.bx); minY=Math.min(minY,w.ay,w.by); maxY=Math.max(maxY,w.ay,w.by); });
  const a=scr(minX,minY), b=scr(maxX,maxY);
  if(S.sel>=0&&S.walls[S.sel]){
    const wl=S.walls[S.sel];
    const p=scr(wl.ax,wl.ay), q=scr(wl.bx,wl.by);
    const dx=q.x-p.x, dy=q.y-p.y, L=Math.hypot(dx,dy)||1;
    let nx=-dy/L, ny=dx/L;
    const mx=(p.x+q.x)/2, my=(p.y+q.y)/2;
    const cx=(a.x+b.x)/2, cy=(a.y+b.y)/2;
    if(nx*(mx-cx)+ny*(my-cy)>0){ nx=-nx; ny=-ny; }
    const off=28;
    dimLine({x:p.x+nx*off,y:p.y+ny*off},{x:q.x+nx*off,y:q.y+ny*off},f2(wallLen(wl))+prime(),true);
  }
}

function dimLine(a,b,text,strong){
  const dx=b.x-a.x, dy=b.y-a.y, L=Math.hypot(dx,dy);
  if(L<40) return;
  const ux=dx/L, uy=dy/L, nx=-uy, ny=ux;
  ctx.save();
  ctx.strokeStyle=strong?'rgba(201,162,75,.75)':'rgba(63,125,140,.8)';
  ctx.lineWidth=1;
  ctx.beginPath();
  ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
  ctx.moveTo(a.x-nx*4,a.y-ny*4); ctx.lineTo(a.x+nx*4,a.y+ny*4);
  ctx.moveTo(b.x-nx*4,b.y-ny*4); ctx.lineTo(b.x+nx*4,b.y+ny*4);
  ctx.stroke();
  let rot=Math.atan2(dy,dx);
  if(rot>Math.PI/2||rot<-Math.PI/2) rot+=Math.PI;
  ctx.translate((a.x+b.x)/2+nx*9,(a.y+b.y)/2+ny*9);
  ctx.rotate(rot);
  ctx.font='500 11.5px '+MONO;
  ctx.fillStyle=strong?'#C9A24B':'#8FA3B8';
  ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillText(text,0,0);
  ctx.restore();
}

function walls(){
  S.walls.forEach(function(wl,i){
    const a=scr(wl.ax,wl.ay), b=scr(wl.bx,wl.by), on=(i===S.sel);
    ctx.lineCap='butt'; ctx.lineJoin='miter';
    ctx.strokeStyle=on?'#C9A24B':'#E9E1CF';
    ctx.lineWidth=on?11:13;
    ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
    if(on){
      [a,b].forEach(function(p){
        ctx.save(); ctx.translate(p.x,p.y);
        ctx.fillStyle='#0B1420'; ctx.strokeStyle='#C9A24B'; ctx.lineWidth=2;
        ctx.beginPath(); ctx.rect(-5,-5,10,10); ctx.fill(); ctx.stroke();
        ctx.restore();
      });
    }
  });
}

function rrect(x,y,w,h,r){
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);
  ctx.arcTo(x,y,x+w,y,r);
  ctx.closePath();
}

function chips(){
  S.walls.forEach(function(wl,i){
    const a=scr(wl.ax,wl.ay), b=scr(wl.bx,wl.by);
    const m={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
    const on=(i===S.sel);
    const txt='W'+(i+1);
    ctx.font='500 9.5px '+MONO;
    const w=Math.max(22,ctx.measureText(txt).width+12), h=15;
    ctx.save();
    rrect(m.x-w/2,m.y-h/2,w,h,3);
    ctx.fillStyle=on?'#12212B':'#0B1420'; ctx.fill();
    ctx.strokeStyle=on?'rgba(201,162,75,.6)':'rgba(233,240,247,.18)'; ctx.lineWidth=1; ctx.stroke();
    ctx.fillStyle=on?'#C9A24B':'#7E8FA3';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(txt,m.x,m.y+0.5);
    ctx.restore();
  });
}

function scalebar(){
  if(!S.scale) return;
  const perUnit=S.z/S.scale;
  const steps=[1,2,5,10,20,50,100,200];
  let len=steps[0];
  for(const s of steps){ if(s*perUnit<=170) len=s; }
  const px=len*perUnit;
  const x0=24,y0=28;
  ctx.save();
  ctx.strokeStyle='#4B5A6C'; ctx.lineWidth=1;
  ctx.beginPath();
  ctx.moveTo(x0+.5,y0+.5); ctx.lineTo(x0+px+.5,y0+.5);
  ctx.moveTo(x0+.5,y0-4); ctx.lineTo(x0+.5,y0+4);
  ctx.moveTo(x0+px/2+.5,y0-3); ctx.lineTo(x0+px/2+.5,y0+3);
  ctx.moveTo(x0+px+.5,y0-4); ctx.lineTo(x0+px+.5,y0+4);
  ctx.stroke();
  ctx.font='500 9.5px '+MONO;
  ctx.fillStyle='#5E6E80';
  ctx.textAlign='center'; ctx.textBaseline='bottom';
  ctx.fillText('0',x0,y0-6);
  ctx.fillText(String(len/2),x0+px/2,y0-6);
  ctx.fillText(len+' '+lenUnit(),x0+px,y0-6);
  ctx.restore();
}

function rubber(){
  if(!S.chain||!S.pointer) return;
  const a=scr(S.chain.x,S.chain.y), b=scr(S.pointer.x,S.pointer.y);
  ctx.save();
  ctx.strokeStyle='rgba(201,162,75,.9)'; ctx.lineWidth=1.5; ctx.setLineDash([5,4]);
  ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
  ctx.setLineDash([]);
  const len=dist(S.chain,S.pointer)*S.scale;
  const mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
  ctx.font='500 11px '+MONO; ctx.fillStyle='#C9A24B';
  ctx.textAlign='center'; ctx.textBaseline='bottom';
  ctx.fillText(f2(len)+prime(),mx,my-6);
  ctx.restore();
  const p=scr(S.chain.x,S.chain.y);
  ctx.fillStyle='#C9A24B';
  ctx.beginPath(); ctx.arc(p.x,p.y,3.5,0,7); ctx.fill();
}

function callout(){
  const el=$('#callout');
  if(S.sel<0||!S.walls[S.sel]){ el.hidden=true; return; }
  const wl=S.walls[S.sel];
  const a=scr(wl.ax,wl.ay), b=scr(wl.bx,wl.by);
  const dx=b.x-a.x, dy=b.y-a.y, L=Math.hypot(dx,dy)||1;
  const nx=-dy/L, ny=dx/L;
  const m={x:(a.x+b.x)/2 - nx*62, y:(a.y+b.y)/2 - ny*62};
  el.hidden=false;
  el.style.left=Math.round(m.x)+'px';
  el.style.top=Math.round(m.y)+'px';
  $('#ctTitle').textContent=(wl.name||('Wall '+(S.sel+1)))+' — selected';
  $('#ctMeas').innerHTML=f2(wallLen(wl))+prime()+' × '+f2(wl.h)+prime()+' · <b>'+f2(wallArea(wl))+' '+areaUnit()+'</b>';
}

/* ---------------- plan loading ---------------- */
function loadImage(src,cb,keep){
  const im=new Image();
  im.onload=function(){
    S.img=im; S.iw=im.naturalWidth; S.ih=im.naturalHeight;
    if(keep){
      try{ if(src.length<3500000) localStorage.setItem(PLAN_KEY,src); }catch(e){}
    }
    S.showEmpty=false; $('#empty').hidden=true;
    fit(); render();
    if(cb) cb();
  };
  im.src=src;
}

function workedExample(){
  loadImage('sample-plan.png',function(){
    S.job={name:'Riverside Retail — Unit 4',client:'Riverside Retail LLC',addr:'418 Mill Street\nUnit 4, Springfield',no:'SC-1042',notes:'Price excludes paint and ceiling. Site access 7am–3pm.'};
    S.unit='ft'; $('#unit').value='ft';
    S.cal={a:{x:224,y:216},b:{x:1376,y:216},px:1152};
    S.scale=24/1152;
    S.walls=[
      {ax:224,ay:216,bx:1376,by:216,h:9,name:'Wall 1'},
      {ax:224,ay:984,bx:1376,by:984,h:9,name:'Wall 2'},
      {ax:224,ay:216,bx:224,by:984,h:9,name:'Wall 3'},
      {ax:1376,ay:216,bx:1376,by:984,h:9,name:'Wall 4'},
      {ax:800,ay:216,bx:800,by:984,h:9,name:'Wall 5'}
    ];
    S.sel=2; S.chain=null;
    save(); render(); fit(); hint();
  },true);
}

/* ---------------- panel ---------------- */
function render(){
  const t=totals();
  $('#jobName').textContent=S.job.name||'Untitled job';
  $('#scaleMeta').textContent=S.scale? (S.scale.toFixed(5)+' '+lenUnit()+' / px') : 'not set';
  $('#unitH').textContent=lenUnit();
  $('#calNote').textContent=S.scale
    ? ('Calibrated from '+f1(S.cal.px)+' px on the drawing.')
    : 'Click two points on a dimension you know the length of.';
  $('#whead').lastElementChild.textContent='Area '+areaUnit();

  /* walls */
  const body=$('#wbody');
  body.innerHTML=S.walls.map(function(w,i){
    const bad=(Number(w.h)<=0);
    return '<div class="wrow'+(i===S.sel?' sel':'')+(bad?' errrow':'')+'" data-i="'+i+'">'
      +'<input class="cell nm" data-k="name" data-i="'+i+'" value="'+esc(w.name)+'" aria-label="Wall name">'
      +'<span class="cell">'+f2(wallLen(w))+'</span>'
      +'<input class="cell'+(bad?' bad':'')+'" data-k="h" data-i="'+i+'" value="'+f2(w.h)+'" aria-label="Wall height">'
      +'<span class="cell">'+f2(wallArea(w))+'</span>'
      +'</div>';
  }).join('');
  $('#wempty').hidden=S.walls.length>0;
  $('#wallCount').textContent=S.walls.length+(S.walls.length===1?' run':' runs');
  $('#tots').hidden=!S.walls.length;
  $('#totLen').textContent=f2(totLen());
  $('#totArea').textContent=f2(totArea());
  $('#tots').querySelectorAll('small')[0].textContent=lenUnit();
  $('#tots').querySelectorAll('small')[1].textContent=areaUnit();

  /* rate book */
  const rb=$('#rbody');
  if(!S.rates.length){
    rb.innerHTML='<div class="rempty">No rate items yet — add one to price this job.</div>';
  }else{
    rb.innerHTML=S.rates.map(function(r){
      const q=rateQty(r), cost=rateCost(r);
      const sub=f2(q)+' '+esc(r.unit)+' · waste '+(Number(r.waste)||0)+'% · '+money(r.price);
      let html='<div class="rrow'+(S.openRate===r.id?' open':'')+'" data-rate="'+r.id+'">'
        +'<div style="min-width:0"><div class="rn">'+esc(r.name)+'</div><div class="rs">'+sub+'</div></div>'
        +'<div class="ra">'+money(cost)+'</div></div>';
      if(S.openRate===r.id) html+=rateEditor(r);
      return html;
    }).join('');
  }
  $('#rateCount').textContent=S.rates.length+(S.rates.length===1?' item':' items');

  /* total */
  $('#estTotal').innerHTML='<sup>$</sup>'+(t.total).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  $('#estSub').textContent=(Number(S.markup)>0? 'Materials + labour + '+S.markup+'% markup · excl. tax':'Materials + labour · excl. tax');
  $('#quoteBtn').disabled=!S.walls.length;
  hint();
}

function rateEditor(r){
  const basis=[['area','Area ×'],['length','Length ×'],['manual','Manual qty']].map(function(o){
    return '<option value="'+o[0]+'"'+(r.basis===o[0]?' selected':'')+'>'+o[1]+'</option>';
  }).join('');
  return '<div class="redit" data-edit="'+r.id+'">'
    +'<div class="eg"><label>Item</label><input class="inp tx" data-k="name" value="'+esc(r.name)+'"></div>'
    +'<div class="eg"><label>Quantity from</label><select class="sel" data-k="basis">'+basis+'</select></div>'
    +(r.basis==='manual'
      ? '<div class="eg"><label>Quantity</label><input class="inp" type="number" step="0.1" data-k="manual" value="'+(Number(r.manual)||0)+'"></div>'
      : '<div class="eg"><label>Coverage per '+esc(r.unit)+'</label><input class="inp" type="number" step="0.01" data-k="per" value="'+r.per+'"></div>')
    +'<div class="eg"><label>Waste %</label><input class="inp" type="number" step="1" data-k="waste" value="'+(Number(r.waste)||0)+'"></div>'
    +'<div class="eg"><label>Unit price</label><input class="inp" type="number" step="0.01" data-k="price" value="'+(Number(r.price)||0)+'"></div>'
    +'<div class="eg"><label>Unit</label><input class="inp tx" data-k="unit" value="'+esc(r.unit)+'"></div>'
    +'<div class="edel"><button class="tbtn dgr" data-delrate="'+r.id+'">Remove item</button></div>'
    +'</div>';
}

function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

function hint(){
  let t;
  if(!S.img) t='Upload a plan, then <b>Scale</b>: click the two ends of a known dimension.';
  else if(S.mode==='cal') t=S.cal.a? 'Now click the other end of that dimension.' : 'Click one end of a dimension you know the length of.';
  else if(S.mode==='pan') t='Drag to move the plan. Scroll to zoom.';
  else if(S.mode==='sel') t='Click a wall to select it. Delete removes it.';
  else if(!S.scale) t='Set the scale first: <b>Scale</b>, two points, then the real length.';
  else if(S.chain) t='Click the next corner. Each click closes a wall and starts the next. Esc ends the run.';
  else t='Click point to point along a wall. Esc ends the run.';
  $('#sbHint').innerHTML=t;
}

/* ---------------- interaction ---------------- */
function setMode(m){
  S.mode=m; S.chain=null;
  ['sel','wall','cal','pan'].forEach(function(k){ $('#t-'+k).classList.toggle('on',k===m); });
  cv.style.cursor=m==='pan'?'grab':(m==='cal'?'cell':(m==='sel'?'default':'crosshair'));
  draw(); hint();
}

let drag=null;
cv.addEventListener('pointerdown',function(ev){
  try{ cv.setPointerCapture(ev.pointerId); }catch(e){}
  if(S.mode==='pan'||ev.button===1){ drag={x:ev.clientX,y:ev.clientY}; cv.style.cursor='grabbing'; return; }
  if(ev.button!==0) return;
  const p=imgPt(ev);
  if(S.mode==='cal'){
    if(!S.cal.a){ S.cal.a=p; S.cal.b=null; }
    else{
      S.cal.b=p; S.cal.px=dist(S.cal.a,p);
      applyScale();
    }
    draw(); hint(); return;
  }
  if(!S.img) return;
  if(S.mode==='sel'){
    const hit=hitWall(p);
    S.sel=hit; S.chain=null; render(); draw(); return;
  }
  if(!S.scale){ setMode('cal'); S.cal.a=p; S.cal.b=null; draw(); hint(); return; }
  if(!S.chain){ S.chain={x:p.x,y:p.y}; S.sel=-1; }
  else{
    const len=dist(S.chain,p)*S.scale;
    if(len>0.05){
      S.walls.push({ax:S.chain.x,ay:S.chain.y,bx:p.x,by:p.y,h:Number($('#defH').value)||0,name:'Wall '+(S.walls.length+1)});
      S.chain={x:p.x,y:p.y};
      S.sel=S.walls.length-1;
      save(); render();
    }
  }
  draw();
});

cv.addEventListener('pointermove',function(ev){
  if(drag){
    S.ox+=ev.clientX-drag.x; S.oy+=ev.clientY-drag.y;
    drag={x:ev.clientX,y:ev.clientY};
    draw(); return;
  }
  if(S.chain){ S.pointer=imgPt(ev); draw(); }
});
window.addEventListener('pointerup',function(){
  if(drag){ drag=null; cv.style.cursor=S.mode==='pan'?'grab':(S.mode==='cal'?'cell':(S.mode==='sel'?'default':'crosshair')); }
});
cv.addEventListener('wheel',function(ev){
  ev.preventDefault();
  const r=cv.getBoundingClientRect();
  zoomAt(ev.deltaY<0?1.12:1/1.12,ev.clientX-r.left,ev.clientY-r.top);
},{passive:false});
cv.addEventListener('contextmenu',function(ev){ ev.preventDefault(); S.chain=null; draw(); hint(); });

function hitWall(p){
  let best=-1,bd=1e9;
  S.walls.forEach(function(w,i){
    const a={x:w.ax,y:w.ay},b={x:w.bx,y:w.by};
    const dx=b.x-a.x,dy=b.y-a.y,L2=dx*dx+dy*dy;
    let t=L2? ((p.x-a.x)*dx+(p.y-a.y)*dy)/L2 : 0;
    t=Math.max(0,Math.min(1,t));
    const q={x:a.x+t*dx,y:a.y+t*dy};
    const d=dist(p,q)*S.z;
    if(d<9&&d<bd){ bd=d; best=i; }
  });
  return best;
}

function applyScale(){
  const known=Number($('#calLen').value);
  S.unit=$('#unit').value;
  if(S.cal.px>0&&known>0){
    S.scale=known/S.cal.px;
    save(); render();
  }
}

/* ---------------- panel wiring ---------------- */
$('#open').onclick=function(){ $('#file').click(); };
$('#emptyUp').onclick=function(){ $('#file').click(); };
$('#emptySample').onclick=workedExample;
$('#file').onchange=function(ev){
  const f=ev.target.files&&ev.target.files[0];
  if(!f) return;
  if(/\.pdf$/i.test(f.name)||f.type==='application/pdf'){
    $('#calNote').textContent='This build reads images, not PDFs. Export the plan page as PNG or JPG and upload that.';
    $('#calNote').classList.add('err');
    ev.target.value='';
    return;
  }
  $('#calNote').classList.remove('err');
  const rd=new FileReader();
  rd.onload=function(){
    loadImage(rd.result,function(){
      S.walls=[]; S.scale=null; S.cal={a:null,b:null,px:0}; S.sel=-1; S.chain=null;
      S.job.name=f.name.replace(/\.[^.]+$/,'');
      save(); render(); setMode('cal');
    },true);
  };
  rd.readAsDataURL(f);
};

$('#t-sel').onclick=function(){ setMode('sel'); };
$('#t-wall').onclick=function(){ setMode('wall'); };
$('#t-cal').onclick=function(){ setMode('cal'); S.cal.a=null; S.cal.b=null; draw(); };
$('#t-pan').onclick=function(){ setMode('pan'); };
$('#undo').onclick=function(){
  if(S.chain){ S.chain=null; draw(); return; }
  if(S.walls.length){ S.walls.pop(); S.sel=-1; save(); render(); draw(); }
};
$('#fit').onclick=fit;
$('#clear').onclick=function(){
  if(!S.walls.length) return;
  if(confirm('Clear all '+S.walls.length+' traced walls?')){ S.walls=[]; S.chain=null; S.sel=-1; save(); render(); draw(); }
};
$('#zi').onclick=function(){ zoomAt(1.25); };
$('#zo').onclick=function(){ zoomAt(1/1.25); };

$('#calLen').oninput=function(){ if(S.cal.px) applyScale(); };
$('#unit').onchange=function(){ S.unit=this.value; save(); render(); draw(); };
$('#defH').onchange=function(){};

$('#jobBtn').onclick=function(){
  const cur=S.job.name||'Untitled job';
  const v=prompt('Job name',cur);
  if(v!=null&&v.trim()){ S.job.name=v.trim(); save(); render(); }
};

$('#wbody').addEventListener('input',function(ev){
  const t=ev.target, i=+t.dataset.i, k=t.dataset.k;
  if(isNaN(i)||!k||!S.walls[i]) return;
  if(k==='name') S.walls[i].name=t.value;
  if(k==='h') S.walls[i].h=Number(t.value)||0;
  save(); render(); draw();
});
$('#wbody').addEventListener('click',function(ev){
  const row=ev.target.closest('.wrow');
  if(!row||ev.target.tagName==='INPUT') return;
  S.sel=+row.dataset.i; render(); draw();
});
$('#ctDel').onclick=function(){
  if(S.sel>=0){ S.walls.splice(S.sel,1); S.sel=-1; save(); render(); draw(); }
};

$('#rbody').addEventListener('click',function(ev){
  const del=ev.target.closest('[data-delrate]');
  if(del){
    S.rates=S.rates.filter(function(r){ return r.id!==del.dataset.delrate; });
    S.openRate=null; save(); render(); return;
  }
  const row=ev.target.closest('.rrow');
  if(row){ S.openRate=(S.openRate===row.dataset.rate?null:row.dataset.rate); render(); }
});
$('#rbody').addEventListener('input',function(ev){
  const t=ev.target, k=t.dataset.k;
  const ed=t.closest('[data-edit]');
  if(!k||!ed) return;
  const r=S.rates.find(function(x){ return x.id===ed.dataset.edit; });
  if(!r) return;
  if(k==='name'||k==='unit') r[k]=t.value;
  else if(k==='basis'){ r.basis=t.value; }
  else r[k]=Number(t.value)||0;
  save(); render();
});
$('#addRate').onclick=function(){
  const id='r'+(Date.now()%100000);
  S.rates.push({id:id,name:'New item',basis:'area',per:1,waste:0,price:0,unit:'sf',manual:0});
  S.openRate=id; save(); render();
};

/* ---------------- quote ---------------- */
$('#quoteBtn').onclick=function(){
  if(!S.walls.length) return;
  $('#dClient').value=S.job.client||'';
  $('#dAddr').value=S.job.addr||'';
  $('#dNo').value=S.job.no||'SC-'+(1000+S.walls.length);
  $('#dMarkup').value=Number(S.markup)||0;
  $('#dNotes').value=S.job.notes||'';
  $('#dlg').hidden=false;
  $('#dClient').focus();
};
$('#dCancel').onclick=function(){ $('#dlg').hidden=true; };
$('#dlg').addEventListener('click',function(ev){ if(ev.target===$('#dlg')) $('#dlg').hidden=true; });
$('#dSave').onclick=function(){
  S.job.client=$('#dClient').value;
  S.job.addr=$('#dAddr').value;
  S.job.no=$('#dNo').value||'SC-0001';
  S.markup=Number($('#dMarkup').value)||0;
  S.job.notes=$('#dNotes').value;
  save(); render();
  buildQuote();
  $('#dlg').hidden=true;
  setTimeout(function(){ window.print(); },60);
};

function buildQuote(){
  const t=totals();
  const d=new Date();
  const date=d.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});
  const rows=S.rates.map(function(r){
    const q=rateQty(r);
    const note=(r.basis==='manual'?'entered quantity':'measured '+(r.basis==='length'?f2(totLen())+' '+lenUnit():f2(totArea())+' '+areaUnit())+' ÷ '+f2(r.per))+' · waste '+(Number(r.waste)||0)+'%';
    return '<tr>'
      +'<td><div class="dn">'+esc(r.name)+'</div><div class="dsub">'+note+'</div></td>'
      +'<td>'+f2(q)+'</td>'
      +'<td>'+esc(r.unit)+'</td>'
      +'<td>'+money(r.price)+'</td>'
      +'<td class="amt">'+money(rateCost(r))+'</td>'
      +'</tr>';
  }).join('');
  const notes=(S.job.notes? '<b>Notes.</b> '+esc(S.job.notes)+'<br>' : '')
    +'<b>Basis.</b> Measured '+S.walls.length+' wall runs on the plan: '+f2(totLen())+' '+lenUnit()+' of wall, '+f2(totArea())+' '+areaUnit()+' of wall area at '+f2($('#defH').value)+prime()+' height. Quantities are measured area or length divided by each item\'s coverage, plus the waste shown. Prices are the figures entered in the rate book, not list prices.';
  const html='<div class="sheet">'
    +'<div class="sh-top">'
      +'<div class="sh-brand"><span class="sh-mark"></span><div><div class="sh-nm">SheetCount</div><div class="sh-ds">Wall takeoff and estimate</div></div></div>'
      +'<div class="sh-est"><div class="k">ESTIMATE</div><div class="n">'+esc(S.job.no)+'</div></div>'
    +'</div>'
    +'<div class="sh-rule"></div>'
    +'<div class="sh-parties">'
      +'<div><div class="sh-lbl">Prepared for</div><div class="sh-client">'+esc(S.job.client||'—')+'</div><div class="sh-addr">'+esc(S.job.addr||'')+'</div></div>'
      +'<div><div class="sh-lbl">Job</div><div class="sh-job">'
        +'<span class="k">Job</span><span class="v">'+esc(S.job.name||'')+'</span>'
        +'<span class="k">Date</span><span class="v">'+date+'</span>'
        +'<span class="k">Wall runs</span><span class="v">'+S.walls.length+'</span>'
        +'<span class="k">Total length</span><span class="v">'+f2(totLen())+' '+lenUnit()+'</span>'
        +'<span class="k">Wall area</span><span class="v">'+f2(totArea())+' '+areaUnit()+'</span>'
      +'</div></div>'
    +'</div>'
    +'<table class="sh-tab"><thead><tr><th>Description</th><th>Qty</th><th>Unit</th><th>Rate</th><th>Amount</th></tr></thead><tbody>'+rows+'</tbody></table>'
    +'<div class="sh-tots">'
      +'<div class="sh-trow"><span>Subtotal</span><span>'+money(t.sub)+'</span></div>'
      +(Number(S.markup)>0? '<div class="sh-trow"><span>Markup '+S.markup+'%</span><span>'+money(t.markup)+'</span></div>':'')
      +'<div class="sh-tbig"><span class="k">Estimate total</span><span class="v">'+money(t.total)+'</span></div>'
    +'</div>'
    +'<div class="sh-notes">'+notes+'</div>'
    +'<div class="sh-sig"><div><div class="line"></div><div class="lab">Accepted by</div></div><div style="flex:.6"><div class="line"></div><div class="lab">Date</div></div><div><div class="line"></div><div class="lab">Prepared by</div></div></div>'
    +'<div class="sh-foot"><span>SheetCount by Nilowave · nilowave.pages.dev</span><span>'+esc(S.job.no)+' · Page 1 of 1</span></div>'
    +'</div>';
  $('#qsheet').innerHTML=html;
  return html;
}

/* ---------------- keys ---------------- */
window.addEventListener('keydown',function(ev){
  const typing=/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName);
  if(ev.key==='Escape'){
    if(!$('#dlg').hidden){ $('#dlg').hidden=true; return; }
    S.chain=null; S.cal.a=null; S.cal.b=null; S.sel=-1; render(); draw(); return;
  }
  if(typing) return;
  if(ev.key==='v'||ev.key==='V') setMode('sel');
  if(ev.key==='w'||ev.key==='W') setMode('wall');
  if(ev.key==='c'||ev.key==='C') setMode('cal');
  if(ev.key==='f'||ev.key==='F') fit();
  if((ev.key==='Delete'||ev.key==='Backspace')&&S.sel>=0){
    S.walls.splice(S.sel,1); S.sel=-1; save(); render(); draw();
  }
  if((ev.ctrlKey||ev.metaKey)&&(ev.key==='z'||ev.key==='Z')){ ev.preventDefault(); $('#undo').click(); }
});

/* ---------------- boot ---------------- */
window.addEventListener('resize',draw);
const had=load();
let savedPlan=null;
try{ savedPlan=localStorage.getItem(PLAN_KEY); }catch(e){}
if(had){
  render(); draw();
  if(savedPlan){ loadImage(savedPlan); }
  else if(!S.walls.length&&!S.scale){ S.showEmpty=true; $('#empty').hidden=false; }
}else{
  render(); draw(); workedExample();
}
if(location.hash==='#print'){ setTimeout(function(){ buildQuote(); },300); }
if(location.hash==='#sample'){ workedExample(); }

if('serviceWorker' in navigator){ window.addEventListener('load',function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); }); }

window.SC={
  state:S, totals:totals, render:render, draw:draw, fit:fit, buildQuote:buildQuote,
  workedExample:workedExample, loadImage:loadImage,
  wallLen:wallLen, wallArea:wallArea, totLen:totLen, totArea:totArea,
  rateQty:rateQty, rateCost:rateCost, matTotal:matTotal,
  scr:scr, applyScale:applyScale
};
})();

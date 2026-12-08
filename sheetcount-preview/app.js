(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var cv=$('#cv'), ctx=cv.getContext('2d'), stage=$('#stage');
var S={
  img:null, iw:0, ih:0,
  z:1, ox:0, oy:0,
  mode:'wall',
  scale:null,            /* units (ft) per image pixel */
  unit:'ft',
  cal:{a:null,b:null,px:0},
  walls:[],              /* {ax,ay,bx,by,len,height,name} */
  chain:null,            /* {x,y} last point while tracing */
  rates:[
    {id:'board5', name:'Drywall 5/8" sheet (4x8)', basis:'area', per:32,  waste:10, price:16.50, unit:'sheet'},
    {id:'tape',   name:'Joint tape',               basis:'area', per:1/1.2, waste:10, price:0.03, unit:'ft'},
    {id:'bead',   name:'Corner bead',              basis:'length', per:1, waste:5,  price:0.45, unit:'ft'},
    {id:'ceil',   name:'Ceiling board',            basis:'manual', per:1, waste:10, price:16.50, unit:'sheet'},
    {id:'primer', name:'Primer',                   basis:'area', per:350, waste:5,  price:28.00, unit:'gal'},
    {id:'paint',  name:'Paint (2 coats)',          basis:'area', per:350, waste:5,  price:42.00, unit:'gal'}
  ],
  manual:{ceil:0},
  labor:{rate:65, perSq:0.02, hours:null},
  markup:35,
  proj:'Untitled job',
  sel:-1
};
var K='sheetcount-v1';
function save(){ try{ localStorage.setItem(K, JSON.stringify({walls:S.walls,scale:S.scale,unit:S.unit,rates:S.rates,manual:S.manual,labor:S.labor,markup:S.markup,proj:S.proj})); }catch(e){} }
function load(){ try{ var j=JSON.parse(localStorage.getItem(K)); if(!j) return; S.walls=j.walls||[]; S.scale=j.scale||null; S.unit=j.unit||'ft'; S.rates=j.rates||S.rates; S.manual=j.manual||S.manual; S.labor=j.labor||S.labor; S.markup=j.markup==null?35:j.markup; S.proj=j.proj||S.proj; $('#proj').value=S.proj; $('#markup').value=S.markup; $('#labR').value=S.labor.rate; $('#hPerSq').value=S.labor.perSq; }catch(e){} }

/* ---------- geometry ---------- */
function dist(a,b){ var dx=b.x-a.x, dy=b.y-a.y; return Math.sqrt(dx*dx+dy*dy); }
function wallLen(w){ if(!S.scale) return 0; return dist({x:w.ax,y:w.ay},{x:w.bx,y:w.by})*S.scale; }
function area(w){ return wallLen(w)*w.height; }
function totLen(){ var t=0; S.walls.forEach(function(w){ t+=wallLen(w); }); return t; }
function totArea(){ var t=0; S.walls.forEach(function(w){ t+=area(w); }); return t; }
function rateQty(r){
  if(r.basis==='manual') return Number(S.manual[r.id]||0);
  var base = r.basis==='length' ? totLen() : totArea();
  return r.per>0 ? base/r.per : 0;
}
function rateCost(r){ return rateQty(r)*(1+r.waste/100)*r.price; }
function matTotal(){ var t=0; S.rates.forEach(function(r){ t+=rateCost(r); }); return t; }
function laborHours(){ if(S.labor.hours!=null) return S.labor.hours; return totArea()*S.labor.perSq; }
function totals(){
  var m=matTotal(), h=laborHours(), l=h*S.labor.rate, c=m+l, q=c*(1+S.markup/100);
  return {mat:m,lh:h,lab:l,cost:c,quote:q};
}
function money(n){ return '$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}); }
function f2(n){ return n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}); }

/* ---------- view ---------- */
function fit(){
  if(!S.img){ return; }
  var cw=cv.clientWidth, ch=cv.clientHeight;
  S.z=Math.min(cw/S.iw, ch/S.ih)*0.94;
  S.ox=(cw-S.iw*S.z)/2; S.oy=(ch-S.ih*S.z)/2;
  draw();
}
function resize(){
  var dpr=window.devicePixelRatio||1;
  cv.width=Math.round(cv.clientWidth*dpr); cv.height=Math.round(cv.clientHeight*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  draw();
}
function toImg(ev){
  var r=cv.getBoundingClientRect();
  return {x:(ev.clientX-r.left-S.ox)/S.z, y:(ev.clientY-r.top-S.oy)/S.z};
}
function toScreen(p){ return {x:S.ox+p.x*S.z, y:S.oy+p.y*S.z}; }

function draw(){
  var cw=cv.clientWidth, ch=cv.clientHeight;
  ctx.clearRect(0,0,cw,ch);
  ctx.fillStyle='#e9edf4'; ctx.fillRect(0,0,cw,ch);
  if(S.img){ ctx.drawImage(S.img, S.ox, S.oy, S.iw*S.z, S.ih*S.z); }
  /* calibration line */
  if(S.cal.a&&S.cal.b){
    var a=toScreen(S.cal.a), b=toScreen(S.cal.b);
    ctx.strokeStyle='#3F7D8C'; ctx.lineWidth=2; ctx.setLineDash([6,4]);
    ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); ctx.setLineDash([]);
    [a,b].forEach(function(p){ ctx.fillStyle='#3F7D8C'; ctx.beginPath(); ctx.arc(p.x,p.y,4,0,7); ctx.fill(); });
  }
  /* walls */
  S.walls.forEach(function(w,i){
    var a=toScreen({x:w.ax,y:w.ay}), b=toScreen({x:w.bx,y:w.by});
    ctx.strokeStyle = i===S.sel ? '#C9A24B' : '#0B1220';
    ctx.lineWidth = i===S.sel ? 4 : 3;
    ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
    ctx.fillStyle=ctx.strokeStyle;
    [a,b].forEach(function(p){ ctx.beginPath(); ctx.arc(p.x,p.y,3.5,0,7); ctx.fill(); });
    var mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
    var txt=f2(wallLen(w))+' '+S.unit;
    ctx.font='600 12px Inter,Helvetica,Arial,sans-serif';
    var tw=ctx.measureText(txt).width+12;
    ctx.fillStyle='rgba(255,255,255,.94)'; ctx.fillRect(mx-tw/2,my-9,tw,18);
    ctx.strokeStyle=i===S.sel?'#C9A24B':'#c9d2e0'; ctx.lineWidth=1; ctx.strokeRect(mx-tw/2,my-9,tw,18);
    ctx.fillStyle='#0B1220'; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(txt,mx,my); ctx.textAlign='start'; ctx.textBaseline='alphabetic';
  });
  /* chain preview */
  if(S.chain){
    var p=toScreen(S.chain);
    ctx.strokeStyle='#C9A24B'; ctx.lineWidth=2; ctx.setLineDash([5,4]);
    ctx.beginPath(); ctx.arc(p.x,p.y,6,0,7); ctx.stroke(); ctx.setLineDash([]);
  }
  if(S.cal.a&&!S.cal.b){
    var q=toScreen(S.cal.a);
    ctx.strokeStyle='#3F7D8C'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.arc(q.x,q.y,6,0,7); ctx.stroke();
  }
}

/* ---------- image load ---------- */
function loadImage(src){
  var im=new Image();
  im.onload=function(){ S.img=im; S.iw=im.naturalWidth; S.ih=im.naturalHeight; fit(); };
  im.src=src;
}
$('#open').onclick=function(){ $('#file').click(); };
$('#file').onchange=function(e){
  var f=e.target.files&&e.target.files[0]; if(!f) return;
  if(/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name)){
    $('#hint').innerHTML='This build reads images, not PDFs. Open the plan in any viewer, export the page as PNG or JPG, and upload that.';
    e.target.value=''; return;
  }
  var rd=new FileReader();
  rd.onload=function(){ loadImage(rd.result); };
  rd.readAsDataURL(f);
};

/* ---------- tools ---------- */
function setMode(m){
  S.mode=m; S.chain=null;
  ['wall','cal','pan'].forEach(function(k){ $('#t-'+k).classList.toggle('on',k===m); });
  cv.style.cursor = m==='pan'?'grab':(m==='cal'?'cell':'crosshair');
  hintFor();
}
function hintFor(){
  var t = !S.img ? 'Upload a plan, then <b>Scale</b>: click the two ends of a known dimension.'
    : S.mode==='cal' ? (S.cal.a?'Now click the other end of that dimension.':'Click one end of a dimension you know the length of.')
    : S.mode==='pan' ? 'Drag to move the plan. Scroll to zoom.'
    : (S.scale? 'Click along a wall, point to point. Each click ends a wall and starts the next. Press Esc to stop the run.'
              : 'Set the scale first: <b>Scale</b>, two points, then the real length.');
  $('#hint').innerHTML=t;
}
$('#t-wall').onclick=function(){ setMode('wall'); };
$('#t-cal').onclick=function(){ setMode('cal'); S.cal.a=null; S.cal.b=null; draw(); };
$('#t-pan').onclick=function(){ setMode('pan'); };
$('#undo').onclick=function(){ if(S.chain){ S.chain=null; draw(); return; } if(S.walls.length){ S.walls.pop(); S.sel=-1; save(); render(); draw(); } };
$('#fit').onclick=fit;
$('#clear').onclick=function(){ if(!S.walls.length) return; if(confirm('Clear all traced walls?')){ S.walls=[]; S.chain=null; S.sel=-1; save(); render(); draw(); } };
$('#zi').onclick=function(){ zoomAt(1.25); };
$('#zo').onclick=function(){ zoomAt(1/1.25); };
function zoomAt(k){
  var cx=cv.clientWidth/2, cy=cv.clientHeight/2;
  var ix=(cx-S.ox)/S.z, iy=(cy-S.oy)/S.z;
  S.z*=k; S.ox=cx-ix*S.z; S.oy=cy-iy*S.z; draw();
}

/* ---------- pointer ---------- */
var panning=false, last=null;
cv.addEventListener('mousedown', function(ev){
  if(S.mode==='pan'||ev.button===1){ panning=true; last={x:ev.clientX,y:ev.clientY}; cv.style.cursor='grabbing'; return; }
  if(ev.button===2) return;
  var p=toImg(ev);
  if(S.mode==='cal'){
    if(!S.cal.a){ S.cal.a=p; S.cal.b=null; }
    else { S.cal.b=p; S.cal.px=dist(S.cal.a,S.cal.b); applyScale(); }
    draw(); hintFor(); return;
  }
  if(S.mode==='wall'){
    if(!S.scale){ setMode('cal'); S.cal.a=p; draw(); hintFor(); return; }
    if(!S.chain){ S.chain={x:p.x,y:p.y}; }
    else {
      var len=dist(S.chain,p)*S.scale;
      if(len>0.01){
        S.walls.push({ax:S.chain.x, ay:S.chain.y, bx:p.x, by:p.y, height:Number($('#defH').value)||0, name:'Wall '+(S.walls.length+1)});
        S.chain={x:p.x,y:p.y};
      }
      save(); render(); 
    }
    draw(); return;
  }
});
cv.addEventListener('mousemove', function(ev){
  if(panning&&last){ S.ox+=ev.clientX-last.x; S.oy+=ev.clientY-last.y; last={x:ev.clientX,y:ev.clientY}; draw(); }
});
window.addEventListener('mouseup', function(){ if(panning){ panning=false; cv.style.cursor=S.mode==='pan'?'grab':'crosshair'; } });
cv.addEventListener('wheel', function(ev){ ev.preventDefault(); zoomAt(ev.deltaY<0?1.12:1/1.12); }, {passive:false});
cv.addEventListener('contextmenu', function(ev){ ev.preventDefault(); S.chain=null; draw(); });
window.addEventListener('keydown', function(ev){
  if(ev.key==='Escape'){ S.chain=null; S.cal.a=null; S.cal.b=null; draw(); hintFor(); }
  if(ev.key==='w'||ev.key==='W'){ setMode('wall'); }
  if(ev.key==='c'||ev.key==='C'){ setMode('cal'); }
  if((ev.ctrlKey||ev.metaKey)&&ev.key==='z'){ ev.preventDefault(); $('#undo').click(); }
});

function applyScale(){
  var known=Number($('#calLen').value);
  S.unit=$('#unit').value;
  if(S.cal.px>0 && known>0){ S.scale=known/S.cal.px; save(); render(); }
}

/* ---------- render panel ---------- */
function render(){
  /* scale */
  $('#calState').textContent = S.scale ? (S.scale.toFixed(5)+' '+S.unit+' / px  ('+S.cal.px.toFixed(1)+' px = '+$('#calLen').value+' '+S.unit+')') : 'not set';
  /* walls */
  var tb=$('#wt tbody'); tb.innerHTML='';
  S.walls.forEach(function(w,i){
    var tr=document.createElement('tr'); tr.className='wallrow'+(i===S.sel?' sel':'');
    tr.innerHTML='<td class="name"><input data-i="'+i+'" data-k="name" value="'+w.name+'"></td>'
      +'<td>'+f2(wallLen(w))+'</td>'
      +'<td><input type="number" step="0.01" data-i="'+i+'" data-k="height" value="'+w.height+'"></td>'
      +'<td>'+f2(area(w))+'</td>'
      +'<td><button data-del="'+i+'" style="border:0;background:none;cursor:pointer;color:#a33">✕</button></td>';
    tb.appendChild(tr);
  });
  $('#kLen').textContent=f2(totLen());
  $('#kArea').textContent=f2(totArea());
  $('#wallNote').textContent = S.walls.length? (S.walls.length+' walls · lengths in '+S.unit+' · area = length × height') : 'No walls traced yet.';
  /* rates */
  var rb=$('#rt'); rb.innerHTML='';
  S.rates.forEach(function(r){
    var q=rateQty(r), cost=rateCost(r);
    var qtyCell = r.basis==='manual'
      ? '<input type="number" step="0.1" data-man="'+r.id+'" value="'+Number(S.manual[r.id]||0)+'">'
      : '<span class="q">'+f2(q)+' '+r.unit+'</span>';
    rb.innerHTML += '<div class="rate">'
      + '<div class="rate-top"><input data-rn="'+r.id+'" value="'+r.name+'"><span class="c">'+money(cost)+'</span></div>'
      + '<div class="rate-grid">'
      +   '<div><label>Quantity</label>'+qtyCell+'</div>'
      +   '<div><label>Waste %</label><input type="number" step="1" data-w="'+r.id+'" value="'+r.waste+'"></div>'
      +   '<div><label>Unit $</label><input type="number" step="0.01" data-p="'+r.id+'" value="'+r.price+'"></div>'
      + '</div></div>';
  });
  /* totals */
  var t=totals();
  if(S.labor.hours==null) S.labor.hours=null;
  $('#labH').value = f2(t.lh);
  $('#totals').innerHTML =
      '<div class="r"><span>Materials</span><b>'+money(t.mat)+'</b></div>'
    + '<div class="r"><span>Labour '+f2(t.lh)+' h × '+money(S.labor.rate)+'</span><b>'+money(t.lab)+'</b></div>'
    + '<div class="r"><span>Cost</span><b>'+money(t.cost)+'</b></div>'
    + '<div class="r"><span>Markup '+S.markup+'%</span><b>'+money(t.quote-t.cost)+'</b></div>';
  $('#quote').textContent=money(t.quote);
}
function bindPanel(){
  $('#proj').oninput=function(){ S.proj=this.value; save(); };
  $('#calLen').oninput=function(){ if(S.cal.px) applyScale(); };
  $('#unit').onchange=function(){ S.unit=this.value; save(); render(); draw(); };
  $('#defH').oninput=function(){};
  document.addEventListener('input', function(ev){
    var t=ev.target;
    if(t.dataset.k){ var w=S.walls[+t.dataset.i]; if(t.dataset.k==='height') w.height=Number(t.value)||0; else w.name=t.value; save(); render(); draw(); }
    else if(t.dataset.del!=null){}
    else if(t.dataset.man){ S.manual[t.dataset.man]=Number(t.value)||0; save(); render(); }
    else if(t.dataset.w){ var r=byId(t.dataset.w); r.waste=Number(t.value)||0; save(); render(); }
    else if(t.dataset.p){ var r2=byId(t.dataset.p); r2.price=Number(t.value)||0; save(); render(); }
    else if(t.dataset.rn){ var r3=byId(t.dataset.rn); r3.name=t.value; save(); }
  });
  document.addEventListener('click', function(ev){
    if(ev.target.dataset.del!=null){ S.walls.splice(+ev.target.dataset.del,1); S.sel=-1; save(); render(); draw(); }
  });
  $('#labH').oninput=function(){ S.labor.hours=Number(this.value)||0; save(); render(); };
  $('#hPerSq').oninput=function(){ S.labor.perSq=Number(this.value)||0; S.labor.hours=null; save(); render(); };
  $('#labR').oninput=function(){ S.labor.rate=Number(this.value)||0; save(); render(); };
  $('#markup').oninput=function(){ S.markup=Number(this.value)||0; save(); render(); };
  $('#reset').onclick=function(){ if(confirm('Clear this job and start again?')){ localStorage.removeItem(K); location.reload(); } };
  $('#exp').onclick=$('#exp2').onclick=function(){ buildQuote(); window.print(); };
}
function byId(id){ for(var i=0;i<S.rates.length;i++) if(S.rates[i].id===id) return S.rates[i]; return null; }

function buildQuote(){
  var t=totals(), d=new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});
  var rows=S.walls.map(function(w,i){
    return '<tr><td>'+(i+1)+'</td><td>'+w.name+'</td><td>'+f2(wallLen(w))+' '+S.unit+'</td><td>'+f2(w.height)+' '+S.unit+'</td><td>'+f2(area(w))+' sq '+S.unit+'</td></tr>';
  }).join('');
  var rr=S.rates.map(function(r){
    var q=rateQty(r), wq=q*(1+r.waste/100);
    return '<tr><td>'+r.name+'</td><td>'+f2(q)+' '+r.unit+'</td><td>'+r.waste+'%</td><td>'+f2(wq)+' '+r.unit+'</td><td>'+money(r.price)+'</td><td>'+money(rateCost(r))+'</td></tr>';
  }).join('');
  $('#qsheet').innerHTML =
    '<div class="qhead"><div><h1>'+S.proj+'</h1><div style="color:#555">Wall takeoff and price · '+d+'</div></div>'
    + '<div style="text-align:right;color:#555">SheetCount<br>Scale 1 px = '+S.scale.toFixed(5)+' '+S.unit+'</div></div>'
    + '<h2 style="font-size:12pt;margin:0 0 2mm">Measured walls</h2>'
    + '<table><thead><tr><th>#</th><th>Wall</th><th>Length</th><th>Height</th><th>Area</th></tr></thead><tbody>'+rows
    + '</tbody><tfoot><tr><th colspan="2">Total</th><th>'+f2(totLen())+' '+S.unit+'</th><th></th><th>'+f2(totArea())+' sq '+S.unit+'</th></tr></tfoot></table>'
    + '<h2 style="font-size:12pt;margin:6mm 0 2mm">Materials</h2>'
    + '<table><thead><tr><th>Item</th><th>Quantity</th><th>Waste</th><th>With waste</th><th>Unit</th><th>Cost</th></tr></thead><tbody>'+rr+'</tbody></table>'
    + '<div class="qsum"><div><span>Materials</span><span>'+money(t.mat)+'</span></div>'
    + '<div><span>Labour '+f2(t.lh)+' h × '+money(S.labor.rate)+'</span><span>'+money(t.lab)+'</span></div>'
    + '<div><span>Cost</span><span>'+money(t.cost)+'</span></div>'
    + '<div><span>Markup '+S.markup+'%</span><span>'+money(t.quote-t.cost)+'</span></div>'
    + '<div class="g"><span>Quote</span><span>'+money(t.quote)+'</span></div></div>'
    + '<div class="foot">Areas are length × height for every wall traced on the plan. Quantities are measured area divided by each item\'s coverage, plus the waste percentage shown. Labour is hours × rate. Prices and waste are the figures entered in the rate book, not list prices.</div>';
}

/* ---------- boot ---------- */
load();
bindPanel();
setMode('wall');
window.addEventListener('resize', resize);
resize();
render();
if(S.walls.length){ hintFor(); }
/* test hooks: the same code paths the UI uses */
window.SC={state:S, loadImage:loadImage, buildQuote:buildQuote, fit:fit, draw:draw, render:render, applyScale:applyScale,
  addWall:function(ax,ay,bx,by,h){ S.walls.push({ax:ax,ay:ay,bx:bx,by:by,height:h,name:'Wall '+(S.walls.length+1)}); save(); render(); draw(); },
  setScaleFrom:function(px,known){ S.cal.px=px; $('#calLen').value=known; applyScale(); },
  totals:totals, toScreen:toScreen};
})();

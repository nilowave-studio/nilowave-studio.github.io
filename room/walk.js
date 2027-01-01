(function(){
'use strict';
var canvas=document.getElementById('gl');
var renderer;
try {
  renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,powerPreference:'high-performance'});
} catch (err) {
  /* No WebGL (old phone, hardware acceleration off, a locked-down browser): this used to throw
     an uncaught error that took the rest of the hall with it. Draw a still plate instead and
     stop here. Anyone with WebGL sees exactly what they saw before. */
  console.warn('room: no WebGL context, showing the static plate', err);
  (function(){
    var ctx = canvas.getContext('2d'); if (!ctx) return;
    var w = window.innerWidth, h = window.innerHeight;
    canvas.width = w; canvas.height = h;
    var g = ctx.createLinearGradient(0,0,0,h);
    g.addColorStop(0,'#0d1626'); g.addColorStop(0.55,'#16233a'); g.addColorStop(1,'#3a3220');
    ctx.fillStyle = g; ctx.fillRect(0,0,w,h);
    var sun = ctx.createRadialGradient(w*0.62,h*0.30,6,w*0.62,h*0.30,Math.max(w,h)*0.45);
    sun.addColorStop(0,'rgba(232,200,118,.55)'); sun.addColorStop(1,'rgba(232,200,118,0)');
    ctx.fillStyle = sun; ctx.fillRect(0,0,w,h);
    ctx.fillStyle = 'rgba(12,18,30,.92)';
    ctx.fillRect(0, h*0.70, w, h*0.30);
    ctx.fillStyle = 'rgba(201,162,75,.20)';
    ctx.fillRect(w*0.08, h*0.34, w*0.10, h*0.40);
    ctx.fillRect(w*0.82, h*0.34, w*0.10, h*0.40);
  })();
  return;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
renderer.setSize(window.innerWidth,window.innerHeight,false);
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=2.45;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
/* the sun and every shadow caster in this hall are static, and moving the camera does not
   change a light-space map. So the shadow pass runs for the first few frames and is then
   frozen: one whole pass less per frame, and the picture is identical. */
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
var shadowWarm=0;

var scene=new THREE.Scene();
scene.fog=new THREE.FogExp2(0x0d0806,0.010);
var camera=new THREE.PerspectiveCamera(50,window.innerWidth/window.innerHeight,0.1,400);
camera.position.set(0,1.62,8.8);
camera.lookAt(0,2.5,0);

function stone(size,base,contrast,seed){
  var c=document.createElement('canvas');c.width=c.height=size;var g=c.getContext('2d');
  g.fillStyle=base;g.fillRect(0,0,size,size);
  var img=g.getImageData(0,0,size,size),d=img.data,rnd=seed;
  function r(){rnd=(rnd*16807)%2147483647;return rnd/2147483647;}
  for(var i=0;i<d.length;i+=4){var n=(r()-0.5)*contrast;d[i]+=n;d[i+1]+=n*0.92;d[i+2]+=n*0.8;}
  g.putImageData(img,0,0);
  for(var k=0;k<size*1.4;k++){var x=r()*size,y=r()*size,rr=r()*2.4+0.3;
    g.fillStyle='rgba(0,0,0,'+(0.04+r()*0.15)+')';g.beginPath();g.arc(x,y,rr,0,6.283);g.fill();}
  for(var j=0;j<size*0.35;j++){var x2=r()*size,y2=r()*size;
    g.fillStyle='rgba(255,232,190,'+(0.02+r()*0.06)+')';g.beginPath();g.arc(x2,y2,r()*1.2,0,6.283);g.fill();}
  var t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;
}
function ashlar(size,base,seed){
  var c=document.createElement('canvas');c.width=c.height=size;var g=c.getContext('2d');
  g.fillStyle=base;g.fillRect(0,0,size,size);
  var rnd=seed;function r(){rnd=(rnd*16807)%2147483647;return rnd/2147483647;}
  var y=0,rows=[];
  while(y<size){var rh=size*(0.075+0.085*r());rows.push([y,rh]);y+=rh;}
  var blocks=[];
  rows.forEach(function(row,ri){
    var x=-size*(0.1+0.6*r());
    while(x<size){
      var cw=size*(0.13+0.22*r());
      var v=(r()-0.5)*22,w2=(r()-0.5)*9;
      var bx=x,by=row[0],bw=cw,bh=row[1];
      g.fillStyle='rgb('+((92+v)|0)+','+((78+v*0.95+w2)|0)+','+((56+v*0.85)|0)+')';
      g.fillRect(bx,by,bw,bh);
      /* grain direction inside the block */
      for(var q=0;q<26;q++){
        var gx=bx+r()*bw,gy=by+r()*bh,gl=bw*(0.06+r()*0.2);
        g.strokeStyle='rgba('+(r()<0.5?'20,15,10':'240,226,196')+','+(0.018+r()*0.03)+')';
        g.lineWidth=0.6+r()*1.2;g.beginPath();g.moveTo(gx,gy);
        g.lineTo(gx+gl,gy+(r()-0.5)*1.6);g.stroke();
      }
      /* lit top lip, shaded underside = relief */
      g.fillStyle='rgba(255,242,214,0.05)';g.fillRect(bx,by,bw,1.6);
      g.fillStyle='rgba(10,7,4,0.16)';g.fillRect(bx,by+bh-2.2,bw,2.2);
      blocks.push([bx,by,bw,bh]);
      x+=cw;
    }
  });
  /* joints: uneven width, some deeper, dust settled in the recess */
  blocks.forEach(function(bl){
    var bx=bl[0],by=bl[1],bw=bl[2],bh=bl[3];
    var deep=r()<0.4, jw=1.4+r()*2.6;
    g.strokeStyle=deep?'rgba(10,7,4,0.8)':'rgba(24,17,11,0.42)';
    g.lineWidth=jw;g.strokeRect(bx+jw*0.5,by+jw*0.5,bw-jw,bh-jw);
    if(deep){
      g.strokeStyle='rgba(255,240,210,0.07)';g.lineWidth=1.1;
      g.strokeRect(bx+jw+1.2,by+jw+1.2,bw-jw-2.4,bh-jw-2.4);
    }
  });
  /* chipped edges */
  for(var ci=0;ci<90;ci++){
    var bl=blocks[(r()*blocks.length)|0];if(!bl)continue;
    var side=r()<0.5,px=bl[0]+r()*bl[2],py=bl[1]+(side?0:bl[3]);
    var s2=1.5+r()*4.5;
    g.fillStyle='rgba('+(r()<0.5?'30,22,14':'190,176,146')+','+(0.25+r()*0.4)+')';
    g.beginPath();g.moveTo(px-s2,py);g.lineTo(px+s2,py);g.lineTo(px+(r()-0.5)*3,py+(side?s2:-s2));g.closePath();g.fill();
  }
  /* chisel marks */
  for(var ti=0;ti<520;ti++){
    var tx=r()*size,ty=r()*size,tl=2+r()*7;
    g.strokeStyle='rgba('+(r()<0.6?'16,12,8':'250,236,208')+','+(0.012+r()*0.028)+')';
    g.lineWidth=0.5+r()*0.9;
    g.beginPath();g.moveTo(tx,ty);g.lineTo(tx+tl*0.86,ty-tl*0.5);g.stroke();
  }
  /* cracks and old repairs */
  for(var ki=0;ki<3;ki++){
    var cx=r()*size,cy=r()*size;
    g.strokeStyle='rgba(12,9,6,0.5)';g.lineWidth=0.8+r()*1.1;
    g.beginPath();g.moveTo(cx,cy);
    for(var st=0;st<9;st++){cx+=(r()-0.5)*26;cy+=8+r()*16;g.lineTo(cx,cy);}
    g.stroke();
  }
  /* overall grain */
  var img=g.getImageData(0,0,size,size),d=img.data;
  for(var k=0;k<d.length;k+=4){var n=(r()-0.5)*16;d[k]+=n;d[k+1]+=n*0.93;d[k+2]+=n*0.82;}
  g.putImageData(img,0,0);
  var t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t;
}
function khekerTex(w,h,seed){
  var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');
  var rnd=seed;function r(){rnd=(rnd*16807)%2147483647;return rnd/2147483647;}
  g.fillStyle='#4a3b28';g.fillRect(0,0,w,h);
  var n=8,step=w/n;
  for(var i=0;i<n;i++){
    var x=i*step+step*0.5,cw=step*0.62;
    /* kheker: a bound bundle with a flared top */
    g.fillStyle='rgba(20,14,9,0.55)';
    g.fillRect(x-cw*0.5,h*0.42,cw,h*0.58);
    g.beginPath();g.moveTo(x-cw*0.5,h*0.42);g.lineTo(x-cw*0.78,h*0.16);
    g.lineTo(x+cw*0.78,h*0.16);g.lineTo(x+cw*0.5,h*0.42);g.closePath();g.fill();
    g.fillStyle='rgba(255,240,210,0.10)';
    g.fillRect(x-cw*0.5,h*0.40,cw,2.4);
    g.beginPath();g.moveTo(x-cw*0.78,h*0.16);g.lineTo(x+cw*0.78,h*0.16);g.lineTo(x+cw*0.74,h*0.20);g.lineTo(x-cw*0.74,h*0.20);g.closePath();g.fill();
    g.fillStyle='rgba(255,240,210,0.07)';
    for(var b=0;b<3;b++)g.fillRect(x-cw*0.55,h*(0.56+b*0.11),cw*1.1,2.0);
  }
  g.fillStyle='rgba(255,240,210,0.06)';g.fillRect(0,0,w,2.2);g.fillRect(0,h-3,w,3);
  var t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;t.anisotropy=8;return t;
}
function normalFrom(src,strength){
  var s=src.width,w=s,h=s;
  var c=document.createElement('canvas');c.width=w;c.height=h;
  var g=c.getContext('2d');g.drawImage(src,0,0);
  var d=g.getImageData(0,0,w,h).data;
  var out=g.createImageData(w,h),o=out.data;
  function L(x,y){x=(x+w)%w;y=(y+h)%h;var i=(y*w+x)*4;return (d[i]*0.299+d[i+1]*0.587+d[i+2]*0.114)/255;}
  for(var y=0;y<h;y++)for(var x=0;x<w;x++){
    var dx=(L(x+1,y)-L(x-1,y))*strength,dy=(L(x,y+1)-L(x,y-1))*strength;
    var nx=-dx,ny=-dy,nz=1.0,len=Math.sqrt(nx*nx+ny*ny+nz*nz);
    var i2=(y*w+x)*4;
    o[i2]=((nx/len)*0.5+0.5)*255;o[i2+1]=((ny/len)*0.5+0.5)*255;o[i2+2]=((nz/len)*0.5+0.5)*255;o[i2+3]=255;
  }
  g.putImageData(out,0,0);
  var t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t;
}
var fTex=stone(512,'#3b2d1f',24,1011);fTex.repeat.set(3,14);
var wTex2=stone(512,'#453625',22,29);
var cTex=stone(256,'#6a5335',16,53);cTex.repeat.set(1,4);

var floorMat=new THREE.MeshStandardMaterial({map:fTex,color:0x8a7355,roughness:0.95,metalness:0,emissive:0x7a6146,emissiveMap:fTex,emissiveIntensity:1.0});
var aSide=ashlar(1024,'#5b4a33',5);var aVest=ashlar(1024,'#604e36',91);
var aSideN=normalFrom(aSide.image,7.0);aSideN.repeat.copy(aSide.repeat);
var aVestN=normalFrom(aVest.image,7.0);aVestN.repeat.copy(aVest.repeat);
aSide.repeat.set(24,1.5);aVest.repeat.set(1.15,1.5);
aSideN.repeat.copy(aSide.repeat);aVestN.repeat.copy(aVest.repeat);
var wallMat=new THREE.MeshStandardMaterial({map:aSide,normalMap:aSideN,normalScale:new THREE.Vector2(1.6,1.6),color:0x8b7752,roughness:0.94,metalness:0});
var vestMat=new THREE.MeshStandardMaterial({map:aVest,normalMap:aVestN,normalScale:new THREE.Vector2(1.5,1.5),color:0x9c8760,roughness:0.92,metalness:0});
var colMat=new THREE.MeshStandardMaterial({map:cTex,color:0xa88d64,roughness:0.88,metalness:0});

var W=9,H=10.4;
var vest=new THREE.Mesh(new THREE.PlaneGeometry(W,16),floorMat);
vest.rotation.x=-Math.PI/2;vest.position.set(0,0,1);vest.receiveShadow=true;scene.add(vest);
var corr=new THREE.Mesh(new THREE.PlaneGeometry(W,150),floorMat);
corr.rotation.x=-Math.PI/2;corr.position.set(0,0,-75);corr.receiveShadow=true;scene.add(corr);
function sideWall(x){var m=new THREE.Mesh(new THREE.PlaneGeometry(170,H),wallMat);
  m.rotation.y=x>0?-Math.PI/2:Math.PI/2;m.position.set(x,H/2,-70);m.receiveShadow=true;scene.add(m);return m;}
sideWall(-W/2);sideWall(W/2);
var ceil=new THREE.Mesh(new THREE.PlaneGeometry(W,170),wallMat);
ceil.rotation.x=Math.PI/2;ceil.position.set(0,H,-70);scene.add(ceil);
var back=new THREE.Mesh(new THREE.PlaneGeometry(W,H),wallMat);
back.rotation.y=Math.PI;back.position.set(0,H/2,9.6);scene.add(back);

var DW=3.2,DH=6.6,T=0.9;
function blk(w,h,d,x,y,z,mat){
  var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat||wallMat);
  m.position.set(x,y,z);scene.add(m);return m;
}
var leftW=(W-DW)/2;
blk(leftW,H,T,-(DW/2+leftW/2),H/2,0,vestMat);
blk(leftW,H,T,(DW/2+leftW/2),H/2,0,vestMat);
blk(DW,H-DH,T,0,DH+(H-DH)/2,0,vestMat);
var jambMat=new THREE.MeshStandardMaterial({map:cTex,color:0x9a8058,roughness:0.8,metalness:0});
blk(0.5,DH+0.4,1.25,-(DW/2+0.15),DH/2,0,jambMat);
blk(0.5,DH+0.4,1.25,(DW/2+0.15),DH/2,0,jambMat);
blk(DW+1.3,0.5,1.25,0,DH+0.15,0,jambMat);
blk(DW+1.0,0.14,1.6,0,0.07,0,jambMat);
var cornMat=new THREE.MeshStandardMaterial({map:aVest,color:0x9a8158,roughness:0.88,metalness:0});
blk(DW+1.9,0.16,1.5,0,DH+0.5,0,cornMat);
blk(DW+1.5,0.2,1.4,0,DH+0.72,0,cornMat);
blk(DW+1.05,0.3,1.3,0,DH+1.0,0,cornMat);
blk(0.16,DH+1.0,1.35,-(DW/2+0.05),(DH+1.0)/2,0,cornMat);
blk(0.16,DH+1.0,1.35,(DW/2+0.05),(DH+1.0)/2,0,cornMat);

var glow=new THREE.PointLight(0xffd9a0,90,60,2);
glow.position.set(0,3.4,-7);scene.add(glow);


scene.add(new THREE.HemisphereLight(0x3a4356,0x14100c,2.0));
/* one high light so the ceiling is not a black void */
var ceiling=new THREE.PointLight(0xffd9b0,26,18,2);ceiling.position.set(0,5.2,-22);ceiling.castShadow=false;scene.add(ceiling);

var pilMat=new THREE.MeshStandardMaterial({map:aVest,color:0x9c8258,roughness:0.9,metalness:0});
[7.6,4.6].forEach(function(pz){
  [-1,1].forEach(function(s){
    var p=new THREE.Mesh(new THREE.BoxGeometry(0.62,H,0.78),pilMat);
    p.position.set(s*(W/2-0.24),H/2,pz);scene.add(p);
    var cap=new THREE.Mesh(new THREE.BoxGeometry(0.78,0.26,0.94),pilMat);
    cap.position.set(s*(W/2-0.24),H-1.9,pz);scene.add(cap);
  });
});
function wash(x,z,i){
  var l=new THREE.PointLight(0xffc287,i,20,2);l.castShadow=false;l.position.set(x,3.6,z);scene.add(l);return l;
}
wash(0,4.6,14);
/* the corridor goes dark past the entrance; these sit on the centre line so one
   light reaches both walls and the carving stays readable while you walk */
wash(0,-14,7);wash(0,-28,6.2);wash(0,-42,5.5);
/* low warm torches: stone reads from light raking up from the floor, not from above */
function torch(x,z,i){var l=new THREE.PointLight(0xffb877,i,18,2);l.castShadow=false;l.position.set(x,0.55,z);scene.add(l);return l;}
torch(-1.9,-12,24);torch(1.9,-26,24);torch(-1.9,-40,22);
/* grazers: low lights hugging the side walls so the relief casts its own shadows */
function graze(x,z,i){var l=new THREE.PointLight(0xffc79a,i,11,2);l.castShadow=false;l.position.set(x,1.1,z);scene.add(l);return l;}
graze(-3.9,-18,14);graze(3.9,-24,14);graze(-3.9,-34,14);graze(3.9,-40,14);
/* vestibule: you stand here before you enter. Warm light on the door surround,
   the near floor and the carved jambs. Short range on purpose so none of it
   reaches the hall, the door glow or the fog. */
function vestLight(x,y,z,i,d){var l=new THREE.PointLight(0xffcf9c,i,d,2);l.castShadow=false;l.position.set(x,y,z);scene.add(l);return l;}
vestLight(0,4.2,6.6,40,16);
vestLight(0,5.4,4.4,26,14);
vestLight(0,0.75,5.2,14,8);
vestLight(0,0.55,7.8,12,7);
vestLight(-4.1,1.7,4.6,26,8);
vestLight(4.1,1.7,4.6,26,8);


var sun=new THREE.SpotLight(0xffdcae,150,90,0.62,0.92,1.5);
sun.position.set(-3.6,9.4,-13);sun.target.position.set(1.6,0,-21);
sun.castShadow=true;sun.shadow.mapSize.width=1024;sun.shadow.mapSize.height=1024;
sun.shadow.camera.near=1;sun.shadow.camera.far=70;sun.shadow.bias=-0.0035;sun.shadow.normalBias=0.045;
scene.add(sun);scene.add(sun.target);

function radialTex(inner,outer,size){
  var c=document.createElement('canvas');c.width=c.height=size||256;var g=c.getContext('2d');
  var gr=g.createRadialGradient(c.width/2,c.height/2,0,c.width/2,c.height/2,c.width/2);
  gr.addColorStop(0,inner);gr.addColorStop(1,outer);
  g.fillStyle=gr;g.fillRect(0,0,c.width,c.height);
  return new THREE.CanvasTexture(c);
}
var glowTex=radialTex('rgba(255,236,196,1)','rgba(255,190,110,0)',256);


function mergeGeos(parts){
  var total=0,list=[];
  parts.forEach(function(pt){
    var g=pt.geo.toNonIndexed();if(pt.m)g.applyMatrix4(pt.m);list.push(g);total+=g.attributes.position.count;
  });
  var pos=new Float32Array(total*3),nor=new Float32Array(total*3),uv=new Float32Array(total*2),o=0;
  list.forEach(function(g){
    pos.set(g.attributes.position.array,o*3);nor.set(g.attributes.normal.array,o*3);
    if(g.attributes.uv)uv.set(g.attributes.uv.array,o*2);
    o+=g.attributes.position.count;
  });
  var geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));
  geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));
  return geo;
}
function fluteColumn(){
  var shaftH=H-1.45;
  var shaft=new THREE.CylinderGeometry(0.40,0.47,shaftH,44,1,true);
  var p=shaft.attributes.position;
  for(var i=0;i<p.count;i++){
    var x=p.getX(i),z=p.getZ(i),th=Math.atan2(z,x),r=Math.sqrt(x*x+z*z);
    var f=1+0.06*Math.cos(th*11);
    p.setX(i,Math.cos(th)*r*f);p.setZ(i,Math.sin(th)*r*f);
  }
  shaft.computeVertexNormals();
  var M=function(x,y,z){return new THREE.Matrix4().makeTranslation(x,y,z);};
  var capA=new THREE.CylinderGeometry(0.66,0.44,0.42,28);      // flared capital
  var capB=new THREE.BoxGeometry(1.34,0.2,1.34);                // abacus
  var neck=new THREE.CylinderGeometry(0.42,0.42,0.12,28);
  var baseA=new THREE.CylinderGeometry(0.6,0.66,0.34,28);       // torus base
  var baseB=new THREE.BoxGeometry(1.2,0.22,1.2);                // plinth
  return mergeGeos([
    {geo:shaft,m:M(0,shaftH/2+0.56,0)},
    {geo:capA,m:M(0,shaftH+0.56+0.21,0)},
    {geo:capB,m:M(0,shaftH+0.56+0.42+0.1,0)},
    {geo:neck,m:M(0,shaftH+0.5,0)}
  ]);
}
/* the base gets its own plain stone: the carved map stretched across a 0.34 m torus read as a colour band */
function columnBase(){
  var M=function(x,y,z){return new THREE.Matrix4().makeTranslation(x,y,z);};
  var baseA=new THREE.CylinderGeometry(0.6,0.66,0.34,28);
  var baseB=new THREE.BoxGeometry(1.2,0.22,1.2);
  return mergeGeos([
    {geo:baseA,m:M(0,0.73,0)},
    {geo:baseB,m:M(0,0.11,0)}
  ]);
}
var fluteMat=new THREE.MeshStandardMaterial({map:cTex,color:0x9a7f57,roughness:0.88,metalness:0});
var colGeo=fluteColumn();
var colCount=18;
var colInst=new THREE.InstancedMesh(colGeo,fluteMat,colCount);
var baseMat=new THREE.MeshStandardMaterial({color:0x4a3c28,roughness:1,metalness:0});
var baseInst=new THREE.InstancedMesh(columnBase(),baseMat,colCount);
var tmpM=new THREE.Matrix4(),ci=0;
for(var i=0;i<9;i++){
  var z=-6-i*7;
  tmpM.makeTranslation(-3.1,0,z);colInst.setMatrixAt(ci,tmpM);baseInst.setMatrixAt(ci++,tmpM);
  tmpM.makeTranslation(3.1,0,z);colInst.setMatrixAt(ci,tmpM);baseInst.setMatrixAt(ci++,tmpM);
}
colInst.instanceMatrix.needsUpdate=true;colInst.frustumCulled=false;colInst.castShadow=true;colInst.receiveShadow=true;scene.add(colInst);
baseInst.instanceMatrix.needsUpdate=true;baseInst.frustumCulled=false;baseInst.castShadow=true;baseInst.receiveShadow=true;scene.add(baseInst);
var beamTex=(function(){
  var c=document.createElement('canvas');c.width=128;c.height=256;var g=c.getContext('2d');
  var gr=g.createLinearGradient(0,0,0,256);
  gr.addColorStop(0,'rgba(255,226,170,0.55)');
  gr.addColorStop(0.55,'rgba(255,210,150,0.16)');
  gr.addColorStop(1,'rgba(255,200,140,0)');
  g.fillStyle=gr;g.fillRect(0,0,128,256);
  return new THREE.CanvasTexture(c);
})();
var beamMat=new THREE.MeshBasicMaterial({map:beamTex,transparent:true,opacity:0.26,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});


function dust(count,spread,centerY,centerZ,opacity,size){
  var g=new THREE.BufferGeometry(),pos=new Float32Array(count*3),spd=new Float32Array(count);
  for(var i=0;i<count;i++){
    pos[i*3]=(Math.random()-0.5)*spread;
    pos[i*3+1]=centerY+(Math.random()-0.5)*spread*0.7;
    pos[i*3+2]=centerZ+(Math.random()-0.5)*spread*1.2;
    spd[i]=0.15+Math.random()*0.5;
  }
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  var m=new THREE.PointsMaterial({color:0xe0b47a,size:size,transparent:true,opacity:opacity,
    blending:THREE.NormalBlending,depthWrite:false,sizeAttenuation:true});
  var p=new THREE.Points(g,m);p.userData.spd=spd;scene.add(p);return p;
}
var dustInBeam=dust(140,3.4,2.4,3.0,0.16,0.006);
var dustRoom=dust(55,12,3.4,6.5,0.05,0.005);

/* ---- light shafts: real volumes, spreading, soft edges ---- */
var shaftShaderV='varying vec3 vN;varying vec3 vV;varying vec3 vW;varying vec3 vP;void main(){vec4 wp=modelMatrix*vec4(position,1.0);vW=wp.xyz;vP=position;vec4 mv=viewMatrix*wp;vV=normalize(-mv.xyz);vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*mv;}';
var shaftShaderF=[
'varying vec3 vN;varying vec3 vV;varying vec3 vW;varying vec3 vP;',
'uniform vec3 uColor;uniform float uOp;uniform float uTime;uniform float uLen;',
'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
'float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);',
' return mix(mix(h(i),h(i+vec2(1.0,0.0)),f.x),mix(h(i+vec2(0.0,1.0)),h(i+vec2(1.0,1.0)),f.x),f.y);}',
'void main(){',
' float facing=abs(dot(normalize(vN),normalize(vV)));',
' float core=pow(facing,1.35);',
' float t=clamp((vP.y+uLen*0.5)/uLen,0.0,1.0);',
' float fall=mix(1.0,0.28,t);',
' float ends=smoothstep(0.0,0.22,t)*smoothstep(1.0,0.9,t);',
' float f=fract((vW.z+6.0)/7.0);',
' float band=smoothstep(0.02,0.17,min(f,1.0-f));',
' float occl=mix(0.22,1.0,band);',
' float d=n2(vec2(vW.x*1.7,vW.z*0.7+uTime*0.05));',
' float a=core*fall*ends*occl*(0.62+0.55*d)*uOp;',
' gl_FragColor=vec4(uColor*a,a);',
'}'].join('\n');
var shaftUnis=[];
function shaft(A,B,rSource,rFloor,op,col){
  var dir=new THREE.Vector3().subVectors(B,A),len=dir.length();
  var geo=new THREE.CylinderGeometry(rFloor,rSource,len,26,1,true);
  var uni={uTime:{value:0},uColor:{value:new THREE.Color(col||0xffdda8)},uOp:{value:op},uLen:{value:len}};
  var mat=new THREE.ShaderMaterial({uniforms:uni,vertexShader:shaftShaderV,fragmentShader:shaftShaderF,
    transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
  var mesh=new THREE.Mesh(geo,mat);
  mesh.position.copy(A).add(B).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());
  mesh.renderOrder=3;mesh.frustumCulled=false;scene.add(mesh);
  shaftUnis.push(uni);return mesh;
}
shaft(new THREE.Vector3(-3.3,9.9,-9.5),  new THREE.Vector3(-0.5,0,-15.5), 0.30,1.9,0.34);
shaft(new THREE.Vector3(3.4,9.9,-20.0),  new THREE.Vector3(1.3,0,-25.0), 0.28,1.7,0.30);
shaft(new THREE.Vector3(-3.0,9.9,-33.0), new THREE.Vector3(-0.9,0,-37.0), 0.26,1.4,0.24);
shaft(new THREE.Vector3(0,3.2,-0.4), new THREE.Vector3(0,0.7,5.6), 1.35,2.4,0.2,0xffcf96);

var bloomMat=new THREE.MeshBasicMaterial({map:glowTex,transparent:true,opacity:0.3,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
var bloom=new THREE.Mesh(new THREE.PlaneGeometry(7.2,6.6),bloomMat);
bloom.position.set(0,2.9,-0.6);scene.add(bloom);

/* ---- far portal: the walk has a destination, and the door is a door ----
   A recess half a metre deep, a carved architrave in front, two leaves that meet on a
   dark seam, and light that only comes through that seam and the gap around the leaves. */
var portalW=3.0,portalH=5.4;
blk((W-portalW)/2,H,0.7,-(portalW/2+(W-portalW)/4),H/2,-50,vestMat);
blk((W-portalW)/2,H,0.7,(portalW/2+(W-portalW)/4),H/2,-50,vestMat);
blk(portalW,H-portalH,0.7,0,portalH+(H-portalH)/2,-50,vestMat);

/* light behind the leaves: it has nowhere to go but the seam and the edges */
/* the light behind the leaves: strongest at the floor, thinning as it climbs, so the seam
   reads as light escaping under and through a door rather than as a neon outline */
var seamTex=(function(){
  var c=document.createElement('canvas');c.width=8;c.height=256;var g=c.getContext('2d');
  var gr=g.createLinearGradient(0,256,0,0);
  gr.addColorStop(0.00,'#fff2dc');
  gr.addColorStop(0.10,'#ffe6c0');
  gr.addColorStop(0.42,'#e0b483');
  gr.addColorStop(0.78,'#b98c5d');
  gr.addColorStop(1.00,'#a97c50');
  g.fillStyle=gr;g.fillRect(0,0,8,256);
  var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
})();
var portalLight=new THREE.Mesh(new THREE.PlaneGeometry(portalW+0.4,portalH+0.4),
  new THREE.MeshBasicMaterial({map:seamTex,color:0xffc48a,fog:false}));
portalLight.position.set(0,portalH/2,-51.2);scene.add(portalLight);

/* the light that escapes pools on the floor in front of the threshold */
var poolTex=(function(){
  var c=document.createElement('canvas');c.width=128;c.height=128;var g=c.getContext('2d');
  var gr=g.createRadialGradient(64,64,4,64,64,64);
  gr.addColorStop(0,'rgba(255,206,150,0.55)');gr.addColorStop(0.45,'rgba(255,196,138,0.20)');gr.addColorStop(1,'rgba(255,190,130,0)');
  g.fillStyle=gr;g.fillRect(0,0,128,128);
  return new THREE.CanvasTexture(c);
})();
var floorPool=new THREE.Mesh(new THREE.PlaneGeometry(portalW+1.8,2.6),
  new THREE.MeshBasicMaterial({map:poolTex,transparent:true,opacity:0.9,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
floorPool.rotation.x=-Math.PI/2;floorPool.position.set(0,0.012,-49.1);scene.add(floorPool);

/* the recess: two reveals and a soffit, so the opening has depth instead of being a hole in a plane */
var revealMat=new THREE.MeshStandardMaterial({color:0x3b2e1d,roughness:0.96,metalness:0});
var REVEAL=0.9, REV_Z=-50.05;
[[-(portalW/2+0.09),0],[(portalW/2+0.09),0]].forEach(function (r) {
  var m=new THREE.Mesh(new THREE.BoxGeometry(0.18,portalH+0.18,REVEAL),revealMat);
  m.position.set(r[0],portalH/2,REV_Z); m.receiveShadow=true; scene.add(m);
});
var soffit=new THREE.Mesh(new THREE.BoxGeometry(portalW+0.36,0.18,REVEAL),revealMat);
soffit.position.set(0,portalH+0.09,REV_Z); soffit.receiveShadow=true; scene.add(soffit);

/* the architrave: a stone frame that stands proud of the wall, with a shadow under it */
var archMat=new THREE.MeshStandardMaterial({color:0x8a6f47,roughness:0.88,metalness:0});
[[-(portalW/2+0.26),portalH/2+0.1,0.5,portalH+0.2],[(portalW/2+0.26),portalH/2+0.1,0.5,portalH+0.2]].forEach(function (a) {
  var m=new THREE.Mesh(new THREE.BoxGeometry(a[2],a[3],0.22),archMat);
  m.position.set(a[0],a[1],-49.56); m.castShadow=true; m.receiveShadow=true; scene.add(m);
});

/* two leaves of dark wood, meeting on a seam */
function woodTexture() {
  var c=document.createElement('canvas'); c.width=192; c.height=512;
  var g=c.getContext('2d');
  g.fillStyle='#3d2b1a'; g.fillRect(0,0,192,512);
  var rnd=9137;
  function r(){rnd=(rnd*16807)%2147483647;return rnd/2147483647;}
  for (var i=0;i<190;i++) {
    var x=r()*192, w=0.6+r()*2.4, a=0.05+r()*0.16;
    g.strokeStyle='rgba('+(96+Math.floor(r()*70))+','+(68+Math.floor(r()*46))+','+(40+Math.floor(r()*30))+','+a.toFixed(3)+')';
    g.lineWidth=w; g.beginPath(); g.moveTo(x,0);
    for (var y=0;y<=512;y+=32) g.lineTo(x+Math.sin((y/512)*6.2+r()*0.6)*2.2,y);
    g.stroke();
  }
  for (var k=0;k<26;k++) {
    g.strokeStyle='rgba(12,8,5,'+(0.10+r()*0.22).toFixed(3)+')'; g.lineWidth=0.8+r()*1.4;
    var xx=r()*192; g.beginPath(); g.moveTo(xx,0); g.lineTo(xx+(r()-0.5)*10,512); g.stroke();
  }
  var t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace;
  t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(1,1); return t;
}
var woodTex=woodTexture();
var leafMat=new THREE.MeshStandardMaterial({map:woodTex,color:0xffffff,roughness:0.86,metalness:0});
var bronze=new THREE.MeshStandardMaterial({color:0xc9a24b,roughness:0.36,metalness:0.85,emissive:0x1d1408,emissiveIntensity:1});

var LEAF_W=(portalW-0.42)/2, LEAF_H=portalH-0.42, LEAF_Z=-50.12, SEAM=0.07;
[-1,1].forEach(function (side) {
  var x=side*(LEAF_W/2+SEAM/2);
  var leaf=new THREE.Mesh(new THREE.BoxGeometry(LEAF_W,LEAF_H,0.12),leafMat);
  leaf.position.set(x,LEAF_H/2+0.12,LEAF_Z);
  leaf.castShadow=true; leaf.receiveShadow=true; scene.add(leaf);

  /* raised panels, two per leaf, so the face is not a flat board */
  [[0.30,0.30,LEAF_W*0.62,LEAF_H*0.34],[0.30,0.68,LEAF_W*0.62,LEAF_H*0.34]].forEach(function (q) {
    var panel=new THREE.Mesh(new THREE.BoxGeometry(q[2],q[3],0.05),leafMat);
    panel.position.set(x,LEAF_H*q[1]+0.12,LEAF_Z+0.085);
    panel.castShadow=true; scene.add(panel);
  });

  /* bronze studs down the seam side, and three hinges on the outer edge */
  for (var i=0;i<5;i++) {
    var stud=new THREE.Mesh(new THREE.SphereGeometry(0.045,12,10),bronze);
    stud.position.set(x-side*(LEAF_W/2-0.13), 0.9+i*0.62, LEAF_Z+0.075);
    scene.add(stud);
  }
  for (var j=0;j<3;j++) {
    var hinge=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.1,0.07),bronze);
    hinge.position.set(x+side*(LEAF_W/2-0.05), 0.75+j*1.55, LEAF_Z+0.075);
    scene.add(hinge);
  }
});

/* a ring handle on the right leaf, beside the seam */
var ring=new THREE.Mesh(new THREE.TorusGeometry(0.1,0.017,10,26),bronze);
ring.position.set(LEAF_W/2+SEAM/2-0.22,1.42,LEAF_Z+0.1); scene.add(ring);

/* the threshold: a step you cross, with the door's shadow falling in front of it */
var step=new THREE.Mesh(new THREE.BoxGeometry(portalW+0.5,0.17,0.62),
  new THREE.MeshStandardMaterial({color:0x7d6440,roughness:0.95,metalness:0}));
step.position.set(0,0.085,-49.5); step.castShadow=true; step.receiveShadow=true; scene.add(step);

/* a thin warm kicker on the leaves only, so the panels read without lighting the seam */
var doorKick=new THREE.PointLight(0xffc98a,7,6,2);doorKick.position.set(0,2.2,-48.4);scene.add(doorKick);
var portalSoft=new THREE.Mesh(new THREE.PlaneGeometry(11,10),
  new THREE.MeshBasicMaterial({map:glowTex,color:0xffc98a,transparent:true,opacity:0.13,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
portalSoft.position.set(0,3.4,-49.60);scene.add(portalSoft);
var portalPt=new THREE.PointLight(0xffcf96,20,34,2);
portalPt.position.set(0,1.5,-48.6);scene.add(portalPt);



var ptr=new THREE.PointLight(0xffc98a,6,7,2);
ptr.position.set(0,1.1,3);ptr.castShadow=false;scene.add(ptr);
/* small screens: the entry frame is the first impression, lift the exposure there only */
if(window.innerWidth<640){scene.traverse(function(o){if(o.isPointLight||o.isSpotLight)o.intensity*=1.3;});}
var mouse={x:0,y:0};
window.addEventListener('pointermove',function(e){
  mouse.x=(e.clientX/window.innerWidth)*2-1;
  mouse.y=(e.clientY/window.innerHeight)*2-1;
},{passive:true});

var docH=1;
function measure(){docH=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);}
measure();
/* the mobile address bar changes only the height; re-measuring on that makes the walk jump */
var lastW=window.innerWidth;
function remeasure(){lastW=window.innerWidth;measure();}
window.addEventListener('resize',function(){if(window.innerWidth!==lastW)remeasure();});
window.addEventListener('orientationchange',remeasure);
var gate=document.getElementById('gate'),hint=document.getElementById('hint');
var prog=0,progT=0,focusSmooth=-1;
function onScroll(){
  progT=Math.min(1,Math.max(0,window.scrollY/docH));
  if(gate)gate.style.opacity=String(Math.max(0,1-progT*4));
  if(hint){hint.style.opacity=String(Math.max(0,1-progT*6));hint.style.display=progT>0.12?'none':'';}
}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ---------- post: depth of field, halation, grade, grain ---------- */
var PR=Math.min(window.devicePixelRatio||1,1.5);
var rtSize=new THREE.Vector2();
var depthTex=new THREE.DepthTexture(1,1);
depthTex.type=THREE.UnsignedIntType;
var rt=new THREE.WebGLRenderTarget(1,1,{depthTexture:depthTex,depthBuffer:true,
  minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,type:THREE.HalfFloatType});
var postScene=new THREE.Scene();
var postCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
var postUni={
  tColor:{value:rt.texture},tDepth:{value:depthTex},
  uNear:{value:camera.near},uFar:{value:camera.far},
  uFocus:{value:50.0},uRange:{value:22.0},uAp:{value:0.34},
  uTime:{value:0},uRes:{value:new THREE.Vector2(1,1)},
  uGrain:{value:0.032},uVig:{value:0.2},uBloom:{value:0.16},uMaxBlur:{value:0.0034}
};
var postMat=new THREE.ShaderMaterial({
  uniforms:postUni,depthTest:false,depthWrite:false,toneMapped:false,
  defines:{TAPS:8},
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}',
  fragmentShader:[
  'varying vec2 vUv;',
  'uniform sampler2D tColor;uniform sampler2D tDepth;',
  'uniform float uNear;uniform float uFar;uniform float uFocus;uniform float uRange;uniform float uAp;',
  'uniform float uTime;uniform vec2 uRes;uniform float uGrain;uniform float uVig;uniform float uBloom;uniform float uMaxBlur;',
  'float h21(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}',
  'float linZ(vec2 uv){float z=texture2D(tDepth,uv).x;return (2.0*uNear*uFar)/(uFar+uNear-(z*2.0-1.0)*(uFar-uNear));}',
  'void main(){',
  ' vec2 uv=vUv;',
  ' vec3 c=texture2D(tColor,uv).rgb;',
  ' float z=linZ(uv);',
  ' float coc=clamp(abs(z-uFocus)/uRange,0.0,1.0)*uAp;',
  ' coc=pow(coc,1.25);',
  ' vec3 acc=c;float w=1.0;',
  '#if TAPS > 0',
  ' if(coc>0.004){',
  ' for(int i=0;i<TAPS;i++){',
  '   float fi=float(i);',
  '   float ang=fi*2.39996+0.7;',
  '   float rr=sqrt((fi+0.5)/float(TAPS));',
  '   vec2 off=vec2(cos(ang),sin(ang))*rr*coc*uMaxBlur*(uRes.y/uRes.x*1.6);',
  '   vec3 s=texture2D(tColor,uv+off).rgb;',
  '   acc+=s;w+=1.0;',
  ' }',
  ' }',
  '#endif',
  ' vec3 col=acc/w;',
  ' vec3 bl=vec3(0.0);',
  ' for(int j=0;j<6;j++){',
  '   float fj=float(j);',
  '   float a2=fj*1.2566+0.3;',
  '   vec2 o2=vec2(cos(a2),sin(a2))*(0.006+0.004*fj);',
  '   vec3 s2=texture2D(tColor,uv+o2).rgb;',
  '   float l2=max(0.0,dot(s2,vec3(0.32,0.58,0.10))-0.86);',
  '   bl+=s2*l2;',
  ' }',
  ' col+=bl*vec3(1.0,0.60,0.30)*uBloom;',
  ' col=pow(max(col,0.0),vec3(0.94));',
  ' float l=dot(col,vec3(0.299,0.587,0.114));',
  ' col=mix(col*vec3(0.95,0.98,1.05),col*vec3(1.03,1.0,0.95),smoothstep(0.10,0.62,l));',
  ' col=col*1.01+vec3(0.003,0.003,0.005);',
  ' float n=h21(uv*uRes+fract(uTime)*137.0);',
  ' col+=(n-0.5)*uGrain*(1.0-0.65*clamp(l,0.0,1.0));',
  ' float vg=length((uv-0.5)*vec2(1.06,1.0));',
  ' col*=1.0-uVig*vg*vg;',
  ' gl_FragColor=vec4(col,1.0);',
  '}'].join('\n')
});
var postQuad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),postMat);
postQuad.frustumCulled=false;postScene.add(postQuad);
function sizeRT(){
  var w=Math.max(2,Math.floor(window.innerWidth*PR*Q.scale));
  var h=Math.max(2,Math.floor(window.innerHeight*PR*Q.scale));
  rt.setSize(w,h);postUni.uRes.value.set(w,h);
}
var Q={scale:1.0,taps:8,bloom:0.5,grain:0.055,shadow:2048};
function setTier(n){
  if(n===0){Q.scale=Math.min(PR,1.35);Q.taps=14;Q.bloom=0.6;Q.grain=0.05;}
  else if(n===1){Q.scale=Math.min(PR,1.0);Q.taps=8;Q.bloom=0.45;Q.grain=0.055;}
  else{Q.scale=0.8;Q.taps=0;Q.bloom=0.0;Q.grain=0.05;}
  postMat.defines.TAPS=Q.taps;postMat.needsUpdate=true;
  postUni.uBloom.value=Q.bloom;postUni.uGrain.value=Q.grain;
  sizeRT();
}
setTier(1);
sizeRT();
window.__tier=function(n){setTier(n);window.__tierNow=n;};
window.__jumpScroll=function(){prog=progT=Math.min(1,Math.max(0,window.scrollY/docH));};

/* ---------- directed camera: a shot, not a translation ---------- */
function easeInOut(x){return x<0.5?2*x*x:1-Math.pow(-2*x+2,2)/2;}
/* one constant speed for the whole walk, then a calculated dwell into the door: the last
   stretch of the scroll covers a few metres at a third of the speed, so you arrive at the
   door instead of being stopped by it. No easing curve and no slow start. */
var WALK_Z0=8.8,WALK_Z1=-39.5,WALK_D=WALK_Z0-WALK_Z1;
var DWELL_FROM=0.86,DWELL_V=0.28;
var DWELL_AREA=(1-DWELL_FROM)*(1+DWELL_V)/2;
var WALK_TOTAL=DWELL_FROM+DWELL_AREA;
function walkCurve(p){
  p=Math.min(1,Math.max(0,p));
  if(p<=DWELL_FROM)return p/WALK_TOTAL;
  var q=(p-DWELL_FROM)/(1-DWELL_FROM);
  var f=DWELL_V*q+(1-DWELL_V)*(q-q*q*q+q*q*q*q/2);
  return (DWELL_FROM+(1-DWELL_FROM)*f)/WALK_TOTAL;
}
function shotZ(p){return WALK_Z0-WALK_D*walkCurve(p);}
var focusNear=1.2;
var STILL=null;
try{var mS=/[?&]still=([a-z]+)/.exec(location.search);if(mS)STILL=mS[1];}catch(e){}
var STILLS={
  wall:[[-0.35,1.66,-8.2],[-4.35,7.4,-13.0]],
  col:[[-0.9,1.60,-8.2],[-3.05,4.6,-12.2]],
  wall2:[[0.9,1.75,-16.0],[4.4,2.3,-19.5]],
  col2:[[0.6,1.7,-13.6],[3.05,2.6,-19.9]]
};
var clock=new THREE.Clock();

/* ---------- ?fps=1: a small frame-rate readout, for measuring only ---------- */
var FPSBOX=null,fpsLast=0,fpsWin=0,fpsFrames=0,fpsWorst=0;
try{
  if(/[?&]fps=1(&|$)/.test(location.search)){
    FPSBOX=document.createElement('div');
    FPSBOX.id='fps-readout';
    FPSBOX.style.cssText='position:fixed;left:10px;bottom:10px;z-index:60;pointer-events:none;'+
      'font:600 15px/1.4 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#F6EFDF;'+
      'background:rgba(7,5,10,.74);border:1px solid rgba(201,162,75,.55);border-radius:6px;'+
      'padding:7px 10px;white-space:pre;text-align:left;direction:ltr';
    FPSBOX.textContent='fps …';
    (document.body||document.documentElement).appendChild(FPSBOX);
    fpsWin=performance.now();
  }
}catch(e){}
function fpsTick(){
  if(!FPSBOX)return;
  var n=performance.now();
  if(!fpsLast){fpsLast=n;return;}
  var d=n-fpsLast;fpsLast=n;fpsFrames++;
  if(d>fpsWorst)fpsWorst=d;
  if(n-fpsWin>=600){
    var span=n-fpsWin,f=fpsFrames*1000/span;
    FPSBOX.textContent='fps '+Math.round(f)+'   '+Math.round(span/fpsFrames)+' ms\n'+
      'worst '+Math.round(fpsWorst)+' ms   tier '+(window.__tierNow===undefined?1:window.__tierNow);
    fpsWin=n;fpsFrames=0;fpsWorst=0;
  }
}
/* one call that answers "how heavy is this frame": render cost, draw calls, triangles */
window.__stats=function(){
  var i=renderer.info.render,lc=0;
  scene.traverse(function(o){if(o.isLight)lc++;});
  return {bench_ms:window.__bench(8),calls:i.calls,tris:i.triangles,lights:lc,
    pr:renderer.getPixelRatio(),rt:[rt.width,rt.height],
    tier:window.__tierNow===undefined?1:window.__tierNow,
    shadowAuto:renderer.shadowMap.autoUpdate};
};
var fpsAcc=0,fpsN=0,tierChecked=0;
window.__bench=function(n){
  n=n||10;var gl=renderer.getContext();
  renderer.setRenderTarget(rt);renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.render(postScene,postCam);gl.finish();
  var t0=performance.now();
  for(var i=0;i<n;i++){renderer.setRenderTarget(rt);renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.render(postScene,postCam);}
  gl.finish();
  renderer.setRenderTarget(null);
  return +((performance.now()-t0)/n).toFixed(2);
};
window.__lights=function(){var c=0;scene.traverse(function(o){if(o.isLight)c++;});return c;};
function frame(){
  var dt=Math.min(0.05,clock.getDelta()),t=clock.elapsedTime;
  if(shadowWarm<4){shadowWarm++;renderer.shadowMap.needsUpdate=true;}
  if(STILL){
    if(gate)gate.style.display='none';
    if(!window.__lamp){window.__lamp=new THREE.PointLight(0xffd8a8,26,9,2);scene.add(window.__lamp);}
    window.__lamp.position.copy(camera.position);
    if(hint)hint.style.display='none';
    var S=STILLS[STILL]||STILLS.wall;
    camera.position.set(S[0][0],S[0][1],S[0][2]);
    camera.lookAt(S[1][0],S[1][1],S[1][2]);
    postUni.uFocus.value=Math.abs(S[0][2]-S[1][2])*0.9+1.4;
    postUni.uRange.value=2.2;
    postUni.uAp.value=0.5;
    postUni.uTime.value=t;
    renderer.setRenderTarget(rt);renderer.render(scene,camera);renderer.setRenderTarget(null);
    renderer.render(postScene,postCam);
    fpsTick();
    requestAnimationFrame(frame);return;
  }
  var pk=1-Math.exp(-dt*6.5);
  prog+=(progT-prog)*pk;
  if(Math.abs(progT-prog)<0.0002)prog=progT;
  var cz=shotZ(prog);
  /* hand-held drift, always alive */
  var hx=Math.sin(t*0.63)*0.013+Math.sin(t*1.47+1.7)*0.006;
  var hy=Math.sin(t*0.51+0.9)*0.009+Math.sin(t*1.11+2.3)*0.004;
  var rise=0.14*Math.min(1,Math.max(0,(prog-0.02)/0.16));
  camera.position.z=cz;
  /* the dwell ends with a slow lens push, so the door grows without the camera
     walking into it: 50 deg to 41 deg over the last stretch */
  var dq=Math.min(1,Math.max(0,(prog-DWELL_FROM)/(1-DWELL_FROM)));
  var fovNow=50-9*(dq*dq*(3-2*dq));
  if(Math.abs(camera.fov-fovNow)>0.01){camera.fov=fovNow;camera.updateProjectionMatrix();}
  camera.position.x=THREE.MathUtils.lerp(mouse.x*0.22,0,0.0)+hx;
  camera.position.y=1.62+rise+mouse.y*-0.06+hy;
  camera.lookAt(mouse.x*0.45,2.02-rise*0.4-mouse.y*0.12,cz-6);
  camera.rotation.z+=Math.sin(t*0.37+2.1)*0.0045;
  /* focus pull: the portal sharpens as you walk to it */
  var distPortal=Math.abs(cz+50);
  var fTarget=window.__focusFor?window.__focusFor(cz):Math.min(distPortal,60.0);
  if(focusSmooth<0)focusSmooth=fTarget;
  focusSmooth+=(fTarget-focusSmooth)*(1-Math.exp(-dt*4.5));
  postUni.uFocus.value=focusSmooth;
  postUni.uRange.value=THREE.MathUtils.lerp(16.0,30.0,Math.min(1,prog*1.4));
  postUni.uAp.value=THREE.MathUtils.lerp(0.42,0.30,Math.min(1,prog));
  postUni.uTime.value=t;
  ptr.position.set(mouse.x*3.4,1.15,cz-2.4);
  [dustInBeam,dustRoom].forEach(function(p){
    var a=p.geometry.attributes.position,arr=a.array,sp=p.userData.spd;
    for(var i=0;i<sp.length;i++){
      arr[i*3+1]+=dt*sp[i]*0.22;
      arr[i*3]+=Math.sin(t*0.3+i)*dt*0.05;
      if(arr[i*3+1]>6)arr[i*3+1]=-0.2;
    }
    a.needsUpdate=true;
  });
  for(var bi=0;bi<shaftUnis.length;bi++)shaftUnis[bi].uTime.value=t;
  renderer.setRenderTarget(rt);
  renderer.render(scene,camera);
  renderer.setRenderTarget(null);
  renderer.render(postScene,postCam);
  fpsTick();
  if(!window.__perf)window.__perf={n:0,ms:0,min:1e9,max:0};
  var _p=window.__perf;_p.n++;_p.ms+=dt*1000;if(dt*1000<_p.min)_p.min=dt*1000;if(dt*1000>_p.max)_p.max=dt*1000;
  window.__ri=renderer.info.render;
  if(t>1.5&&tierChecked<2){
    fpsAcc+=dt*1000;fpsN++;
    if(fpsN>=45){
      var avg=fpsAcc/fpsN;
      if(avg>21&&window.__tierNow!==2){setTier(2);window.__tierNow=2;}
      else if(avg<12.5&&window.__tierNow!==0){setTier(0);window.__tierNow=0;}
      tierChecked++;fpsAcc=0;fpsN=0;
    }
  }
  requestAnimationFrame(frame);
}
window.addEventListener('resize',function(){
  camera.aspect=window.innerWidth/window.innerHeight;camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth,window.innerHeight,false);
  sizeRT();
});
window.__tw={scene:scene,camera:camera,renderer:renderer,mat:{floor:floorMat,wall:wallMat,vest:vestMat,col:colMat,jamb:jambMat,corn:cornMat,pil:pilMat,flute:fluteMat}};
frame();
})();

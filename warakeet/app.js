const W=innerWidth,H=innerHeight;
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setSize(W,H);
document.getElementById('bg').appendChild(renderer.domElement);
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(34,W/H,0.1,100);
const L=new THREE.TextureLoader();
function plane(tex,w,h,z,x,y,op,rot){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,opacity:op,depthWrite:false}));
  m.position.set(x,y,z); m.rotation.z=rot||0; scene.add(m); return m;
}
const cv=document.createElement('canvas'); cv.width=cv.height=128;
const c2=cv.getContext('2d'); const gr=c2.createRadialGradient(64,64,4,64,64,62);
gr.addColorStop(0,'rgba(22,38,28,.55)'); gr.addColorStop(.55,'rgba(22,38,28,.2)'); gr.addColorStop(1,'rgba(22,38,28,0)');
c2.fillStyle=gr; c2.fillRect(0,0,128,128);
const shTex=new THREE.CanvasTexture(cv);
function shadow(x,y,w,h,z,op){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:shTex,transparent:true,opacity:op,depthWrite:false}));m.position.set(x,y,z);scene.add(m);}
L.load('garden_far.png',t=>{t.minFilter=THREE.LinearFilter;plane(t,30,16.9,-5.2,0,0.35,0.9);});
const portrait=W/H<0.95;
L.load('parrot_ink.png',t=>{t.minFilter=THREE.LinearFilter;plane(t,portrait?0.95:2.05,portrait?1.28:2.77,-1.0,portrait?0.0:2.12,portrait?1.42:0.42,1);});
L.load(portrait?'garden_near_m.png':'garden_near.png',t=>{t.minFilter=THREE.LinearFilter;
  if(portrait){plane(t,12,1.75,1.7,0,-1.28,1);}else{plane(t,20,6.6,1.7,0,-2.75,1);}});
L.load('cover1.png',t=>{t.minFilter=THREE.LinearFilter;const m=plane(t,portrait?0.72:1.02,portrait?0.90:1.28,0.35,portrait?1.28:1.86,portrait?-1.95:-0.74,1,0.05);if(portrait)m.visible=false;});
L.load('paper.png',t=>{t.minFilter=THREE.LinearFilter;plane(t,34,19,-7.0,0,0,1);});
shadow(1.86,-1.46,1.3,0.26,0.30,0.85);
shadow(2.12,0.02,1.5,0.28,-1.05,0.40);
let mx=0,my=0,scrollP=0;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
addEventListener('mousemove',e=>{mx=Math.max(-1,Math.min(1,(e.clientX/W-0.5)*2)); my=Math.max(-1,Math.min(1,(e.clientY/H-0.5)*2));});
addEventListener('scroll',()=>{scrollP=Math.min(1,scrollY/Math.max(1,innerHeight*3));});
function frame(){
  const t=performance.now()/1000, drift=Math.sin(t*0.5)*0.05;
  cam.position.x=0.55+(reduce?0:mx*0.28)+scrollP*0.22+(reduce?0:drift);
  cam.position.y=0.18-(reduce?0:my*0.14)+scrollP*0.42;
  cam.position.z=(portrait?7.2:6.0)-scrollP*1.2;
  cam.lookAt(-0.15,-0.05+scrollP*0.2,0);
  renderer.render(scene,cam);
  requestAnimationFrame(frame);
}
frame();
const q=new URLSearchParams(location.search);
if(q.has('y')) scrollTo(0,parseInt(q.get('y')));
setTimeout(()=>{window.__ready=true;},900);

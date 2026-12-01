import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const stage = document.querySelector('#stage');
const status = document.querySelector('#stats');
const hint = document.querySelector('#hint');
try {
const scene=new T.Scene();const camera=new T.PerspectiveCamera(32,stage.clientWidth/stage.clientHeight,.1,50);camera.position.set(3.6,4.5,5.6);const renderer=new T.WebGLRenderer({antialias:true,alpha:true});renderer.setSize(stage.clientWidth,stage.clientHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.03;stage.appendChild(renderer.domElement);const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,.52,0);controls.enableDamping=true;controls.enableZoom=false;controls.enablePan=false;controls.update();
// Procedural photographic softboxes, baked into an environment map.
const studio=new T.Scene();studio.background=new T.Color(0x77716b);function panel(w,h,x,y,z,power){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(1,.94,.82).multiplyScalar(power),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);studio.add(m)}panel(4,3,-3,5,3,4);panel(1.2,4,4,3,-2,2);panel(3,1,0,4,-4,2.5);const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(studio,.035).texture;pm.dispose();scene.environmentIntensity=.8;scene.add(new T.HemisphereLight(0xfff4db,0x8a5a2c,.55));const key=new T.DirectionalLight(0xffedce,1.7);key.position.set(-3,6,4);scene.add(key);
const root=new T.Group();scene.add(root);const C=x=>new T.Color(x);const tau=Math.PI*2;const high=false;
function material(rough,coat=0){return new T.MeshPhysicalMaterial({vertexColors:true,roughness:rough,clearcoat:coat,clearcoatRoughness:.19,side:T.DoubleSide})}
const crust=material(.39,.15),curd=material(.16,.85),cream=material(.43,.12),leaf=material(.32,.25);
// Closed rotational profiles, smooth periodic scallops and baked vertex shading.
function surface(profile,mat,color,n=160,steps=64){const p=[],c=[],idx=[];for(let j=0;j<=steps;j++){const t=j/steps;for(let i=0;i<n;i++){const a=i/n*tau;const v=profile(t,a);p.push(v[0],v[1],v[2]);const col=color(t,a,v);c.push(col.r,col.g,col.b)}}for(let j=0;j<steps;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;idx.push(a,a+n,b,b,a+n,b+n)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(idx);g.computeVertexNormals();const mesh=new T.Mesh(g,mat);root.add(mesh);return mesh}
function lat(points){const curve=new T.SplineCurve(points.map(p=>new T.Vector2(...p)));return t=>curve.getPoint(t)}
function build(){for(const m of [...root.children]){m.geometry.dispose();root.remove(m)}const n=high?192:128,s=high?72:32;
const shell=lat([[.001,.055],[.95,.055],[1.23,.065],[1.36,.11],[1.43,.20],[1.47,.34],[1.52,.59],[1.50,.79],[1.46,.88],[1.40,.91],[1.34,.88],[1.29,.81],[1.25,.63],[1.20,.38],[1.10,.27],[.001,.27]]);surface((t,a)=>{const q=shell(t),f=T.MathUtils.smoothstep(q.x,1.05,1.45)*T.MathUtils.smoothstep(q.y,.09,.36);const wave=Math.cos(14*a);const r=q.x+f*.085*wave;const y=q.y+f*.042*wave*T.MathUtils.smoothstep(q.y,.55,.88);return [r*Math.cos(a),y,r*Math.sin(a)]},crust,(t,a,v)=>{const w=(Math.cos(14*a)+1)/2;return C('#a75b19').lerp(C('#ffd17a'),T.MathUtils.clamp(.24+v[1]*.63+w*.12,0,1))},n,s);
const fill=lat([[.001,.28],[1.02,.28],[1.22,.39],[1.31,.60],[1.32,.79],[1.28,.94],[1.18,1.035],[.98,1.095],[.65,1.125],[.30,1.14],[.001,1.145]]);surface((t,a)=>{const q=fill(t);return [q.x*Math.cos(a),(.79+ (q.y-.79)*.76),q.x*Math.sin(a)]},curd,(t,a,v)=>C('#ed8c00').lerp(C('#ffcf13'),T.MathUtils.clamp((v[1]-.55)*1.45,0,1)),high?n:64,high?s:16);
const dollop=lat([[.001,1.10],[.38,1.10],[.53,1.14],[.57,1.24],[.54,1.36],[.45,1.47],[.33,1.55],[.19,1.61],[.07,1.65],[.001,1.68]]);surface((t,a)=>{const q=dollop(t),twist=(q.y-1.1)*2.4;const r=q.x*(1+.13*Math.cos(8*a+twist));return [r*Math.cos(a)-.12,q.y-.085,r*Math.sin(a)-.04]},cream,(t,a,v)=>C('#e4bc69').lerp(C('#fff2c6'),.55+.35*(Math.cos(8*a+(v[1]-1.1)*2.4)+1)/2),high?n/2:64,high?s:32);
// Leaf: a curved, tapered surface with a raised central ridge and color-defined veins.
const p=[],co=[],ix=[],N=high?64:32,M=high?40:16;for(let i=0;i<=N;i++){const u=i/N;const shape=Math.max(.0001,Math.sin(Math.PI*u));for(let j=0;j<M;j++){const a=j/M*tau;const w=.255*Math.pow(shape,.85)*Math.cos(a),th=.075*Math.pow(shape,.8)*Math.sin(a);const x=.02+.76*u-.48*w+.46*th;const y=1.525-.40*u+.12*shape+.88*th;const z=.04+.41*u+.88*w+.25*th;p.push(x,y,z);const ridge=Math.exp(-Math.abs(Math.cos(a))*32)*Math.max(0,Math.sin(a));const col=C('#347c0b').lerp(C('#a0d82d'),.30+.30*Math.max(0,Math.sin(a))+.25*ridge);co.push(col.r,col.g,col.b);if(i<N){const k=i*M+j,l=i*M+(j+1)%M;ix.push(k,k+M,l,l,k+M,l+M)}}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(co,3));g.setIndex(ix);g.computeVertexNormals();root.add(new T.Mesh(g,leaf));}

build();const cv=document.createElement('canvas');cv.width=cv.height=128;const ctx=cv.getContext('2d');const grad=ctx.createRadialGradient(64,64,12,64,64,64);grad.addColorStop(0,'rgba(76,43,12,.34)');grad.addColorStop(.6,'rgba(76,43,12,.19)');grad.addColorStop(1,'rgba(76,43,12,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);const shadow=new T.Mesh(new T.PlaneGeometry(4.4,4.4),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;scene.add(shadow);
// Circular bite masks in object space; exposed cross sections are generated only on interaction.
const bites=[], masks=Array.from({length:12},()=>new T.Vector4(0,0,0,0)), walls=new T.Group();scene.add(walls);
function maskMaterial(mat,own=-1){mat.onBeforeCompile=sh=>{sh.uniforms.bites={value:masks};sh.uniforms.own={value:own};sh.vertexShader='varying vec3 foodPos;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n foodPos=position;');sh.fragmentShader='varying vec3 foodPos; uniform vec4 bites[12]; uniform float own;\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
for(int i=0;i<12;i++){if(float(i)==own)continue;vec2 d=foodPos.xz-bites[i].xy;float a=atan(d.y,d.x);float r=bites[i].z*(1.0+0.035*cos(a*9.0)+0.018*sin(a*17.0));if(length(d)<r)discard;}`);};mat.customProgramCacheKey=()=> 'bite-'+own;mat.needsUpdate=true;}
[crust,curd,cream,leaf].forEach(m=>maskMaterial(m));
// Intersect the existing mesh triangles with a vertical line to find actual interior intervals.
const ray=new T.Raycaster();function intervals(mesh,x,z){ray.set(new T.Vector3(x,3,z),new T.Vector3(0,-1,0));const hits=ray.intersectObject(mesh,false).map(h=>h.point.y).sort((a,b)=>a-b);const unique=hits.filter((y,i)=>!i||y-hits[i-1]>.0001);const out=[];for(let i=0;i+1<unique.length;i+=2)out.push([unique[i],unique[i+1]]);return out;}
function refresh(){for(const m of [...walls.children]){m.geometry.dispose();m.material.dispose();walls.remove(m)}masks.forEach((m,i)=>{const b=bites[i];m.set(b?.x||0,b?.z||0,b?.r||0,0)});root.updateMatrixWorld(true);const colors=[0xd49a49,0xffbd17,0xffe7b4,0x71ad23];bites.forEach((b,bi)=>{const N=112;const points=Array.from({length:N+1},(_,i)=>{const a=i/N*tau,r=b.r*(1+.035*Math.cos(a*9)+.018*Math.sin(a*17));return [b.x+r*Math.cos(a),b.z+r*Math.sin(a)]});root.children.forEach((mesh,mi)=>{const samples=points.map(([x,z])=>intervals(mesh,x,z));const p=[],co=[];const col=new T.Color(colors[mi]);function vertex(pt,y,k){p.push(pt[0],y,pt[1]);const f=mi===0?.82+.18*Math.sin(k*12.989+y*91)**2:.91+.09*Math.sin(k*7+y*13)**2;co.push(col.r*f,col.g*f,col.b*f)}for(let i=0;i<N;i++){const A=samples[i],B=samples[i+1];for(let j=0;j<Math.min(A.length,B.length);j++){const a=A[j],c=B[j];vertex(points[i],a[0],i);vertex(points[i+1],c[0],i+1);vertex(points[i],a[1],i);vertex(points[i],a[1],i);vertex(points[i+1],c[0],i+1);vertex(points[i+1],c[1],i+1)}}if(!p.length)return;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(co,3));g.computeVertexNormals();const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:mi===1?.32:.85,side:T.DoubleSide});maskMaterial(mat,bi);walls.add(new T.Mesh(g,mat));});});}
const crumbs=new T.Group();scene.add(crumbs);const cg=new T.IcosahedronGeometry(.045,0),cm=new T.MeshStandardMaterial({color:0xd6a052,roughness:.85});function addBite(x,z){if(bites.length>=12)return;const a=Math.atan2(z,x),r=Math.hypot(x,z);const d=Math.max(.2,Math.min(1.48,r));bites.push({x:Math.cos(a)*d,z:Math.sin(a)*d,r:.57});refresh();for(let i=0;i<12;i++){const m=new T.Mesh(cg,cm);m.position.set(x,.65,z);m.userData={vx:(Math.random()-.5)*1.6,vy:.6+Math.random(),vz:(Math.random()-.5)*1.6,life:1};crumbs.add(m)}}
const canvas = renderer.domElement;
const hintText = hint.querySelector('span');
canvas.tabIndex = 0;
canvas.setAttribute('role', 'button');
canvas.setAttribute('aria-label', 'Take a bite of the lemon tart');
canvas.setAttribute('aria-describedby', 'hint');
canvas.setAttribute('aria-keyshortcuts', 'Enter Space');

function resetTart() {
  bites.length = 0;
  refresh();
  crumbs.clear();
  hintText.textContent = 'drag to rotate or tap to take a bite';
  canvas.setAttribute('aria-label', 'Take a bite of the lemon tart');
}

function takeBite(x, z) {
  addBite(x, z);
  if (bites.length === masks.length) {
    hintText.textContent = 'Tap to start with a fresh tart.';
    canvas.setAttribute('aria-label', 'Start with a fresh lemon tart');
  }
}

let down;
canvas.addEventListener('pointerdown', event => {
  if (event.isPrimary && event.button === 0) down = [event.clientX, event.clientY];
});
canvas.addEventListener('pointercancel', () => { down = undefined; });
canvas.addEventListener('pointerup', event => {
  if (!event.isPrimary || event.button !== 0 || !down) return;
  const moved = Math.hypot(event.clientX - down[0], event.clientY - down[1]);
  down = undefined;
  if (moved > 5) return;
  if (bites.length === masks.length) {
    resetTart();
    return;
  }
  const rect = canvas.getBoundingClientRect();
  const pointer = new T.Vector2(
    (event.clientX - rect.left) / rect.width * 2 - 1,
    1 - (event.clientY - rect.top) / rect.height * 2,
  );
  const pick = new T.Raycaster();
  pick.setFromCamera(pointer, camera);
  const hit = pick.intersectObjects(root.children, false).find(({point}) =>
    !bites.some(bite => Math.hypot(point.x - bite.x, point.z - bite.z) < bite.r),
  );
  if (hit) takeBite(hit.point.x, hit.point.z);
});
canvas.addEventListener('keydown', event => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  if (event.repeat) return;
  if (bites.length === masks.length) {
    resetTart();
    return;
  }
  const angle = .8 + bites.length * .65;
  takeBite(1.43 * Math.cos(angle), 1.43 * Math.sin(angle));
});

const resize = () => {
  const {clientWidth: width, clientHeight: height} = stage;
  if (!width || !height) return;
  camera.zoom = Math.min(1, width / height / .99);
  // Raise the model within the canvas so it sits closer to the hint.
  const verticalOffset = Math.min(28, Math.round(height * .08));
  camera.setViewOffset(width, height, 0, verticalOffset, width, height);
  renderer.setSize(width, height);
};
new ResizeObserver(resize).observe(stage);
status.hidden = true;
hint.hidden = false;
resize();
renderer.setAnimationLoop(()=>{controls.update();for(const m of [...crumbs.children]){const d=m.userData;d.life-=.016;d.vy-=.045;m.position.x+=d.vx*.016;m.position.y+=d.vy*.016;m.position.z+=d.vz*.016;if(d.life<=0||m.position.y<.03)crumbs.remove(m)}renderer.render(scene,camera);});
} catch (error) {
  status.textContent = 'The interactive tart is unavailable on this device.';
  console.error(error);
}

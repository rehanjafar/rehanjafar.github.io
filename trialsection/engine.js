import * as T from './three.module.js';
const $=s=>document.querySelector(s), canvas=$('#world'), panel=$('#panel'), action=$('#action'), loading=$('#loading');
const names={neighborhood:'My Neighborhood',brampton:'Downtown Brampton',santa:'Santa Monica',dc:'Washington, DC',dallas:'Dallas',room:'My Room','neighborhood-two':'My Neighborhood two'};
const mobile=matchMedia('(pointer: coarse)').matches;
const clamp=T.MathUtils.clamp,V=T.Vector3;
let renderer;
try{renderer=new T.WebGLRenderer({canvas,antialias:!mobile,powerPreference:'high-performance'})}
catch(e){loading.textContent='This walk needs WebGL 2. ';loading.append(link('../','Back to portfolio'));throw e}
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;
let current,revision=0,near,bike=false,joy=null,jx=0,jy=0,elapsed=0;
const keys=new Set(), touches=new Map(), stick=$('#stick'), knob=$('#stick i');
function stop(){
 keys.clear();touches.clear();jx=jy=0;joy=null;knob.style.transform='';
}
window.addEventListener('blur',stop);document.addEventListener('visibilitychange',stop);
function resize(){
 const w=canvas.clientWidth,h=Math.max(1,canvas.clientHeight);
 const pixelRatio=Math.min(devicePixelRatio,mobile?1.45:1.75,Math.sqrt(2800000/(w*h)));
 renderer.setPixelRatio(current?.id==='room'?Math.min(pixelRatio,mobile?.90:.72):pixelRatio);
 renderer.setSize(w,h,false);
 if(current){current.camera.aspect=w/h;current.camera.updateProjectionMatrix()}
}
window.addEventListener('resize',resize);resize();
function link(href,name){const a=document.createElement('a');a.href=href;a.textContent=name;return a}
function button(text,click){const b=document.createElement('button');b.textContent=text;b.onclick=click;return b}
function message(title,body=''){
 stop();$('#title').textContent=title;$('section').textContent=body;
 if(!panel.open)panel.showModal();
 return $('section');
}
$('#close').onclick=()=>panel.close();
panel.onclose=()=>canvas.focus({preventScroll:true});
panel.onclick=e=>{if(e.target===panel){
 const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()
}};
$('#places').onclick=()=>{
 const menu=message('Places');
 Object.entries(names).forEach(([id,name],i)=>{
   const b=button(name,()=>go(id)),index=document.createElement('small');index.textContent='0'+(i+1);b.append(index);
   if(id===current?.id)b.setAttribute('aria-current','true');menu.append(b)
 });
 menu.append(link('../','Rehan Jafar ↗'));
};
$('#help').onclick=()=>{
 const menu=message('How to explore','Walk with WASD, the arrow keys or the thumbstick. Drag the view to turn. Pinch or scroll to zoom, and press R to recenter.\n\nUse Bike or hold Shift to ride outdoors. Near an object, tap its name or press E. Select the place name to travel.\n\n');
 menu.append(button('Restart this walk',()=>go(current.id)),link('../','Back to portfolio ↗'));
};
function toggle(){bike=!bike;$('#ride').setAttribute('aria-pressed',String(bike));$('#ride').textContent=bike?'Walk':'Bike';canvas.focus()}
$('#ride').onclick=toggle;
$('#journal').onclick=()=>{
 let notes={};try{notes=JSON.parse(localStorage.getItem('flower:journal')||'{}')}catch{}
 const memories=Object.values(notes), list=message('Field notes',memories.length?'Things you found on the walk.':'Find small objects in each place and inspect them to collect a memory.');
 for(const entry of memories)list.append(button(entry.title,()=>message(entry.title,entry.body)));
};
function dispose(s){
 if(!s)return;
 const resources=new Set();
 s.scene.traverse(o=>{
   if(o.geometry)resources.add(o.geometry);
   if(o.isInstancedMesh||o.isLight&&o.dispose)resources.add(o);
   for(const m of [].concat(o.material||[])){
    resources.add(m);for(const t of Object.values(m))if(t?.isTexture)resources.add(t)
   }
 });
 resources.forEach(r=>r.dispose());s.cleanup.forEach(f=>f());
}
function build(id){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(49,1,.045,2200),player=new T.Group();
 const s={id,scene,renderer,camera,player,entries:[],blocks:[],ticks:[],cleanup:[],ground:()=>0,bounds:[-2000,2000,-2000,2000],
 yaw:0,pitch:id==='room'?.48:.38,distance:id==='room'?4:10,pan:new V(),spawn:[0,0,0],defaults:null};
 scene.background=new T.Color(0xffddbd);scene.fog=new T.Fog(0xffddbd,90,460);
 const sky=new T.Mesh(new T.SphereGeometry(1800,32,24),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir;
 void main(){vec3 d=normalize(dir);float f=smoothstep(0.,.68,d.y);
 vec3 c=mix(vec3(1.,.715,.51),vec3(.21,.43,.69),pow(f,.45));
 float l=max(dot(d,normalize(vec3(-1.,.365,-1.))),0.);
 gl_FragColor=vec4(c+vec3(1.,.57,.18)*pow(l,18.)+vec3(1.,.9,.5)*smoothstep(.99966,.9998,l),1.);
 #include <colorspace_fragment>
 }`
 }));sky.renderOrder=-100;sky.frustumCulled=false;s.sky=sky;
 const sun=new T.DirectionalLight(0xffd3a0,2.12);
 sun.castShadow=true;sun.shadow.mapSize.setScalar(mobile?1024:2048);
 Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:.1,far:240});sun.shadow.camera.updateProjectionMatrix();
 sun.shadow.bias=-.00025;sun.shadow.normalBias=.035;
 scene.add(sky,sun,sun.target,new T.HemisphereLight(0xfff4ed,0xb6a7b2,1.65),player);s.sun=sun;
 s.animate=avatar(player);
 function teleport(x,z,yaw=s.yaw,y){
  player.position.set(x,y??s.ground(x,z,player.position.y),z);player.rotation.y=-yaw;s.yaw=yaw;s.pan.setScalar(0);
 }
 s.teleport=teleport;
 function interact(x,z,title,body,radius=3,y=0){
   const entry={x,z,title,body,radius,y};s.entries.push(entry);return entry;
 }
 s.ctx={THREE:T,player,camera,scene,renderer,go,teleport,interact,message,
  block(x,z,w,d,height=8,base=0){
   const box=new T.Box3(new V(x-w/2,base,z-d/2),new V(x+w/2,base+height,z+d/2));
   s.blocks.push(box);return box;
  },
  collect(x,y,z,id,title,body){return interact(x,z,title,()=>{
   try{const notes=JSON.parse(localStorage.getItem('flower:journal')||'{}');notes[id]={title,body:typeof body==='string'?body:''};localStorage.setItem('flower:journal',JSON.stringify(notes));}catch{}
   if(typeof body==='function')body();else message(title,body)
  },2.6,y)},
  update:fn=>s.ticks.push(fn),onDispose:fn=>s.cleanup.push(fn),key:code=>keys.has(code),
  setSpawn(x,z,yaw=0,y){s.spawn=[x,z,yaw,y];s.yaw=yaw},
  setView(distance,pitch=s.pitch,yaw=s.yaw){Object.assign(s,{distance,pitch,yaw});s.pan.setScalar(0)},
  setGround(fn){s.ground=fn},setBounds(...b){s.bounds=b},setAvatarVisible(visible){s.avatarHidden=!visible},
 };
 return s;
}
async function go(id){
 if(!Object.hasOwn(names,id))id='santa';
 if(id==='neighborhood'||id==='neighborhood-two'){location.assign('./'+id+'/');return}
 const token=++revision;stop();if(panel.open)panel.close();
 loading.hidden=false;loading.textContent='Opening '+names[id]+'…';near=null;action.hidden=true;
 let s;
 try{
  const mod=await import(id==='room'?'./scenes/room.js?v=room-ambience':'./scenes/'+id+'.js');if(token!==revision)return;
  s=build(id);await mod.default(s.ctx);
  if(token!==revision){dispose(s);return}
  dispose(current);current=s;document.body.dataset.place=id;resize();s.teleport(s.spawn[0],s.spawn[1],s.yaw,s.spawn[3]);
  s.defaults=[s.distance,s.pitch,s.yaw];
  if(bike)toggle();$('#ride').hidden=id==='room';
  $('#place').textContent=names[id];$('#num').textContent='0'+(Object.keys(names).indexOf(id)+1);
  history.replaceState(null,'','#'+id);document.title=names[id]+' · Flower City';
  cameraStep(s);renderer.render(s.scene,s.camera);loading.hidden=true;canvas.focus();
 }catch(err){
  console.error(err);loading.hidden=true;if(s!==current)dispose(s);
  message('Could not open '+names[id],'Check your connection and try again.').append(button('Retry',()=>go(id)),button('Other places',$('#places').onclick));
 }
}
function avatar(player){
 const body=new T.Group(),bike=new T.Group(),legs=[];
 player.add(body,bike);
 const box=(p,x,y,z,w,h,d,color,geo=new T.BoxGeometry(w,h,d))=>{
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({color}));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m};
 box(body,0,1.03,0,.47,.57,.3,0xc55833);
 box(body,0,1.51,0,.38,.4,.36,0xb97853);
 box(body,0,1.71,.02,.45,.19,.42,0x291f23);
 box(body,0,1.59,.16,.44,.18,.15,0x291f23);
 box(body,0,1.53,-.18,.28,.075,.03,0x222333);
 box(body,0,1.02,.22,.34,.45,.2,0x254450);
 box(body,0,.97,.32,.23,.16,.035,0x3e6275);
 for(const i of [-1,1]){
  const leg=new T.Group();body.add(leg);leg.position.set(i*.12,.76,0);legs.push(leg);
  box(leg,0,-.33,0,.19,.68,.21,0x28344b);box(leg,0,-.69,-.045,.2,.13,.32,0xfbf0d8);
  box(body,i*.3,1,-.065,.14,.52,.17,0xc55833).rotation.x=.24;
  box(body,i*.3,.72,-.14,.13,.14,.14,0xb97853);
  box(bike,0,.33,.58*i,0,0,0,0x262630,new T.TorusGeometry(.3,.035,6,20)).rotation.y=Math.PI/2;
  box(bike,0,.57,.4*i,.055,.67,.065,0x1475da).rotation.x=-i*.62;
 }
 box(bike,0,.67,0,.07,.08,.95,0x1475da);
 box(bike,0,.91,-.49,.055,.46,.06,0x1475da);
 box(bike,0,1.12,-.49,.58,.04,.06,0x252936);
 let phase=0;
 return(dt,speed,riding)=>{
  phase+=dt*speed*2.6;bike.visible=riding;
  body.position.y=riding?.11:.02*Math.abs(Math.sin(phase));
  body.rotation.x=riding?-.16:0;
  legs.forEach((l,i)=>l.rotation.x=(riding?.38:0)+(speed?(i?-1:1)*Math.sin(phase)*(riding?.29:.57):0));
 };
}
const ray=new T.Ray(),center=new V(),hit=new V(),direction=new V();
function cameraStep(s){
 const {player,camera,yaw,pitch,pan,distance,sun,sky}=s;
 center.copy(player.position);center.y+=1.13;
 direction.set(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
 camera.position.copy(center).add(pan).addScaledVector(direction,distance);
 ray.origin.copy(center);ray.direction.subVectors(camera.position,center);let len=ray.direction.length();ray.direction.normalize();
 for(const box of s.blocks){
  if(ray.intersectBox(box,hit)&&!box.containsPoint(center))len=Math.min(len,Math.max(.14,center.distanceTo(hit)-.23));
 }
 camera.position.copy(center).addScaledVector(ray.direction,len);
 if(len<distance-.3)camera.lookAt(center);else camera.lookAt(center.add(pan));
 player.visible=!s.avatarHidden&&len>.72;
 sky.position.copy(camera.position);
 sun.target.position.copy(player.position).round();sun.position.set(-74,27,-74).add(sun.target.position);
}
function zoom(factor,x=innerWidth/2,y=innerHeight/2){
 const s=current;if(!s||panel.open)return;
 const r=canvas.getBoundingClientRect(),next=clamp(s.distance*factor,.8,s.id==='room'?12:46);
 const h=Math.tan(s.camera.fov*Math.PI/360)*(s.distance-next);
 const delta=new V(((x-r.left)/r.width*2-1)*h*s.camera.aspect,(1-2*(y-r.top)/r.height)*h,0);
 s.pan.add(delta.applyQuaternion(s.camera.quaternion)).clampLength(0,Math.min(4,next*.7));
 s.distance=next;cameraStep(s);
}
$('#plus').onclick=()=>zoom(.78);$('#minus').onclick=()=>zoom(1/.78);
$('#reset').onclick=()=>{if(current){current.ctx.setView(...current.defaults);canvas.focus()}};
canvas.addEventListener('wheel',e=>{
 e.preventDefault();zoom(Math.exp(clamp(e.deltaY*(e.deltaMode?16:1)*(e.ctrlKey?.012:.00185),-.52,.52)),e.clientX,e.clientY)
},{passive:false});
let scale=1;
for(const name of ['gesturestart','gesturechange','gestureend'])canvas.addEventListener(name,e=>{
 e.preventDefault();if(name==='gesturestart')scale=1;
 if(name==='gesturechange'&&touches.size<2){zoom(scale/e.scale,e.clientX,e.clientY);scale=e.scale}
},{passive:false});
const gap=()=>{const [a,b]=touches.values();return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
canvas.onpointerdown=e=>{
 if(!current||touches.size>=2)return;
 canvas.setPointerCapture(e.pointerId);touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
};
canvas.onpointermove=e=>{
 const p=touches.get(e.pointerId);if(!p||!current)return;
 const x=e.clientX,y=e.clientY;
 if(touches.size===2){
  const old=gap();Object.assign(p,{x,y});const [a,b]=touches.values();
  zoom(old/gap(),(a.x+b.x)/2,(a.y+b.y)/2);
 }else{
  current.yaw-=(x-p.x)*.007;
  current.pitch=clamp(current.pitch-(y-p.y)*.004,-.065,1.37);
  Object.assign(p,{x,y});current.pan.setScalar(0)
 }
};
canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>touches.delete(e.pointerId);
stick.onpointerdown=e=>{if(joy!==null)return;joy=e.pointerId;stick.setPointerCapture(joy);stick.onpointermove(e)};
stick.onpointermove=e=>{
 if(joy!==e.pointerId)return;
 const r=stick.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2,k=Math.max(32,Math.hypot(x,y));
 jx=x/k;jy=y/k;knob.style.transform='translate('+jx*30+'px,'+jy*30+'px)';
};
stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{if(joy===e.pointerId){joy=null;jx=jy=0;knob.style.transform=''}};
action.onclick=()=>{
 if(!near||panel.open)return;
 const {body,title}=near;
 if(typeof body==='function')body();else message(title,body);
};
window.addEventListener('keydown',e=>{
 if(e.metaKey||e.altKey||e.ctrlKey||panel.open||!current)return;
 keys.add(e.code);if(e.code.startsWith('Arrow'))e.preventDefault();
 if(e.repeat)return;
 if(e.code==='KeyE')action.click();
 if(e.code==='KeyR')$('#reset').click();
 if(e.code==='KeyM')$('#places').click();
 if(e.code==='Equal')zoom(.8);
 if(e.code==='Minus')zoom(1.25);
});
window.addEventListener('keyup',e=>keys.delete(e.code));
function step(s,x,z){
 const {bounds:[l,r,u,d],player,blocks}=s;
 if(x<l||x>r||z<u||z>d)return;
 const y=s.ground(x,z,player.position.y);
 if(!Number.isFinite(y)||Math.abs(y-player.position.y)>.68)return;
 for(const {min,max} of blocks)if(x>min.x-.24&&x<max.x+.24&&z>min.z-.24&&z<max.z+.24&&y<max.y-.05&&y+1.65>min.y)return;
 player.position.set(x,y,z);
}
function walk(s,dt){
 const held=(...k)=>Number(k.some(c=>keys.has(c)));
 const x=jx+held('KeyD','ArrowRight')-held('KeyA','ArrowLeft'),z=jy+held('KeyS','ArrowDown')-held('KeyW','ArrowUp');
 const n=Math.hypot(x,z),p=s.player.position;
 const riding=s.id!=='room'&&(bike||!!held('ShiftLeft','ShiftRight')),speed=(riding?9:3.9)*Math.min(1,n);
 if(n>.04){
  s.avatarHidden=false;$('#hint').hidden=true;s.pan.multiplyScalar(Math.exp(-dt*8));
  const a=Math.atan2(x,-z)+s.yaw;s.player.rotation.y=-a;
  const steps=Math.ceil(speed*dt/.13),d=speed*dt/steps;
  for(let i=0;i<steps;i++){step(s,p.x+d*Math.sin(a),p.z);step(s,p.x,p.z-d*Math.cos(a))}
 }
 s.animate(dt,speed,riding);
}
function prompts(s){
 const p=s.player.position;let nearest=null,best=Infinity;
 for(const e of s.entries){
  const dist=Math.hypot(p.x-e.x,p.z-e.z);
  if(dist<=e.radius&&dist<best&&Math.abs(p.y-e.y)<3){nearest=e;best=dist}
 }
 near=nearest;action.hidden=!near;
 if(near){$('#hint').hidden=true;const label=(mobile?'':'E　')+near.title;if(action.textContent!==label)action.textContent=label}
}
let then=performance.now();
function frame(now){
 const dt=clamp((now-then)/1000,0,.06);then=now;
 const s=current;
 if(s&&loading.hidden&&!document.hidden&&!panel.open){
  elapsed+=dt;walk(s,dt);for(const f of s.ticks)f(dt,elapsed);prompts(s);cameraStep(s);renderer.render(s.scene,s.camera);
 }
 requestAnimationFrame(frame);
}
if(new URLSearchParams(location.search).has('qa'))window.flower={go,get state(){return current}};
window.addEventListener('hashchange',()=>go(location.hash.slice(1)));
go(location.hash.slice(1));requestAnimationFrame(frame);

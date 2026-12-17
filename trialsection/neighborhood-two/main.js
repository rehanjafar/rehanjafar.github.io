const $=q=>document.querySelector(q),canvas=$('canvas'),modal=$('dialog'),scene=new Q.Scene(),cam=new Q.OrthographicCamera(-1,1,1,-1,.1,220);
let intro=0,photo=false,renderer,lastShadow=-1
try{renderer=new Q.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})}catch(e){$('#msg').innerHTML='WebGL unavailable. <a href="https://rehanjafar.github.io/professional/">View portfolio</a>';throw e}
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.enabled=true;renderer.shadowMap.type=Q.PCFSoftShadowMap
const sun=new Q.DirectionalLight(0xffe0ac,2.08),hemi=new Q.HemisphereLight(0xfff4e7,0xf3d0cd,1.68)
sun.position.set(-24,37,16);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-44,right:44,top:36,bottom:-36,near:.1,far:110})
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.023;sun.shadow.bias=-.00016
scene.add(sun,hemi);const daylight=new Q.Color('#f5debc'), sunset=makeSunset();
const hero=G(scene),pose=avatar(hero);shade(hero,0,0,1.34,1.06,.021)
const zones=[],names=[document.documentElement.dataset.neighborhood||'My Neighborhood two','Santa Monica','Childhood home'],home=[[0,0],[7,0],[0,2.8]],keys=new Set(),stick={x:0,y:0},center=v3()
let px=0,pz=0,yaw=.7,zoom=30,width=30,speed=0,path=[],prev=0,press=false,pan=false,timer,activity=null,nearby=null
function note(s,ms=3000){clearTimeout(timer);let n=$('#msg');n.textContent=s;n.hidden=!s;if(ms)timer=setTimeout(()=>n.hidden=true,ms)}
function valid(x,z){
 if(!Number.isFinite(x+z))return false
 if(active===0&&(Math.abs(x)>26.4||Math.abs(z)>22.25))return false
 if(active===1&&(x<-47||x>27.3||Math.abs(z)>(x<-26.7?20:12.8)))return false
 if(active===2&&(Math.abs(x)>7.56||Math.abs(z)>4.54))return false
 return !walls.some(a=>x>a[0]&&x<a[1]&&z>a[2]&&z<a[3])
}
function route(x,z,cb){
 const round=a=>Math.round(a*2)/2,start=[round(px),round(pz),null],queue=[start],used=new Set(),id=(a,b)=>a*1000+b
 let best=start,dist=Infinity
 for(let j=0;j<queue.length;j++){
 let n=queue[j],[a,b]=n,d=(x-a)**2+(z-b)**2
 if(d<dist){dist=d;best=n;if(d<.11)break}
 for(let [u,v] of [[.5,0],[-.5,0],[0,.5],[0,-.5],[.5,.5],[.5,-.5],[-.5,.5],[-.5,-.5]]){
 let k=id(a+u,b+v)
 if(used.has(k)||!valid(a+u,b+v)||u*v&&(!valid(a+u,b)||!valid(a,b+v)))continue
 used.add(k);queue.push([a+u,b+v,n])
 }
 }
 path=[]
 for(let n=best;n;n=n[2])path.push(n)
 if(cb&&dist<5)path[0].cb=cb
 else if(dist>5)note('That spot is out of reach.')
}
function reset(){keys.clear();stick.x=stick.y=0;press=false;path=[];speed=0;$('#pad i').style.transform=''}
function go(i,x=home[i][0],z=home[i][1]){
 stopGame();reset();modal.close();activity=null;active=i;nearby=null
 setNeighborhoodLight(i===0,sun,hemi,scene,sunset,daylight)
 if(world)scene.remove(world)
 if(!zones[i]){
 walls=[];ticks=[];world=new Q.Group();[garden,beach,interior][i](world);optimize(world)
 zones[i]={world,walls,ticks}
 }
 ;({world,walls,ticks}=zones[i]);scene.add(world)
 intro=i===0&&x===0&&z===0&&!matchMedia("(prefers-reduced-motion: reduce)").matches?2.4:0;lastShadow=-1;angle=angleView=Math.PI/4;px=x;pz=z;yaw=.72;center.set(x,1,z);pan=false;zoom=i===2?23:i===1?53:innerWidth<720?32:43;width=intro?70:zoom
 $('#place').innerHTML=names[i]+'<span>Rehan Jafar</span>';$('#ride').hidden=i===2
 mountMarkers()
 note(i===2?'Explore the bedroom, table and kitchen':i?'Try the midway or head west to the sand':'Walk with WASD or tap a path · Hold Shift to ride',3300)
}
function frame(now){
 const t=now/1000,dt=Math.min(.066,t-prev||.016);prev=t
 let bike=(press||keys.has('shift'))&&active!==2&&!modal.open&&!activity
 $('#ride').classList.toggle('on',!!bike)
 const key=(a,b)=>Number(keys.has(a)||keys.has(b))
 let sx=key('d','arrowright')-key('a','arrowleft')+stick.x,sy=key('s','arrowdown')-key('w','arrowup')+stick.y
 let dx=sx*Math.cos(angle)+sy*Math.sin(angle),dz=sy*Math.cos(angle)-sx*Math.sin(angle)
 if(dx||dz){path=[];pan=false}
 let waypoint=path.at(-1)
 if(waypoint){dx=waypoint[0]-px;dz=waypoint[1]-pz}
 let len=Math.hypot(dx,dz)
 if(activity?.lock||modal.open){len=0;if(!modal.open)activity?.strafe?.(sx,dt)}
 if(len){
 let diff=Math.atan2(dx,dz)-yaw;yaw+=Math.atan2(Math.sin(diff),Math.cos(diff))*Math.min(1,dt*17)
 speed=Math.min(bike?8.5:3.55,speed+dt*24)
 let step=Math.min(speed*dt,waypoint?len:Infinity)/len
 if(valid(px+dx*step,pz))px+=dx*step
 if(valid(px,pz+dz*step))pz+=dz*step
 }else speed=0
 if(waypoint&&Math.hypot(px-waypoint[0],pz-waypoint[1])<.06){path.pop();waypoint.cb?.()}
 let y=.044
 if(!active&&Math.abs(px-12)<1.3&&Math.abs(pz+11.5)<7.5)y=.1+.67*Math.cos((pz+11.5)*Math.PI/15)
 hero.position.set(px,y,pz);pose(t,speed,bike,yaw)
 for(const tick of ticks)tick(t,dt)
 activity?.tick?.(dt,t)
 lift+=((activity?.lift??50)-lift)*(1-Math.exp(-dt*10))
 angleView+=(angle-angleView)*(1-Math.exp(-dt*10))
 intro=(len||path.length||activity||pan)?0:Math.max(0,intro-dt)
 const aspect=innerWidth/innerHeight,smooth=1-Math.exp(-dt*8)
 let dest=activity?.look|| (pan?v3(active===1?-9:0,1,0):hero.position.clone().add(v3(0,active===1?3.65:1.22,0)))
 center.lerp(dest,smooth)
 width+=((activity?.zoom||(pan?(active===1?87:76):zoom+(bike?4:0)+(70-zoom)*(.5-.5*Math.cos(Math.PI*intro/2.4))))-width)*smooth
 let size=width/2*(pan?Math.max(1,aspect*.75):Math.min(1.6,Math.max(.62,aspect*.65)))
 cam.left=-size;cam.right=size;cam.top=size/aspect;cam.bottom=-cam.top
 cam.position.copy(center).add(v3(68*Math.sin(angleView),lift,68*Math.cos(angleView)));cam.lookAt(center);cam.updateProjectionMatrix();cam.updateMatrixWorld()
 updateMarkers();world.userData.updateHolidayGift?.()
 if(active!==0)hideHolidayGift()
 if(t-lastShadow>.075||lastShadow<0){renderer.shadowMap.needsUpdate=true;lastShadow=t}
 renderer.render(scene,cam)
 if(photo){
 photo=false
 const a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download=names[active]+'.png';a.click()
 }
 requestAnimationFrame(frame)
}
function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(innerWidth,innerHeight)}
resize();addEventListener('resize',resize)
addEventListener('keydown',e=>{
 if(modal.open||e.metaKey||e.ctrlKey||e.altKey)return
 let k=e.key.toLowerCase();keys.add(k)
 if(e.repeat)return
 if(k==='escape'){stopGame();return}
 if(k===' '&&document.activeElement.tagName==='BUTTON'&&(!activity||document.activeElement.id==='leaveMatch'))return
 if(k==='e'||k===' '){e.preventDefault();$('#act').click()}
 if(k==='m')$('#map').click()
 if(k==='j')$('#book').click()
})
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
addEventListener('blur',reset)
$('#ride').onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId);press=true}
$('#ride').onlostpointercapture=()=>press=false
const pad=$('#pad')
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);pad.onpointermove(e)}
pad.onpointermove=e=>{if(!pad.hasPointerCapture(e.pointerId))return
let r=pad.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2,f=Math.max(23,Math.hypot(x,y));stick.x=x/f;stick.y=y/f;$('#pad i').style.transform='translate('+stick.x*23+'px,'+stick.y*23+'px)'}
pad.onlostpointercapture=()=>{stick.x=stick.y=0;$('#pad i').style.transform=''}
canvas.onclick=e=>{
 if(activity?.lock){if(activity.strafe){activity.act();return}if(activity.label.includes("Rally")||activity.label.includes("Hit"))activity.act();return}
 let ray=new Q.Raycaster();ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam)
 let p=ray.ray.intersectPlane(new Q.Plane(v3(0,1,0),0),v3())
 pan=false;route(p.x,p.z)
}
function lens(v){intro=0;zoom=Q.MathUtils.clamp(zoom*v,9,67);pan=false}
canvas.addEventListener('wheel', e=>{e.preventDefault();if(modal.open)return;const units=e.deltaMode===1?16:e.deltaMode===2?innerHeight:1;lens(Math.exp(Math.max(-.18,Math.min(.18,e.deltaY*units*.0025))));},{passive:false});
let priorPinch=0,gestureScale=1;
const pinchSpan=e=>e.touches.length===2?Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY):0;
canvas.addEventListener('touchstart',e=>{priorPinch=pinchSpan(e);if(priorPinch)e.preventDefault();},{passive:false});
canvas.addEventListener('touchmove',e=>{const next=pinchSpan(e);if(!next||!priorPinch)return;e.preventDefault();lens(priorPinch/next);priorPinch=next;},{passive:false});
for(const type of ['touchend','touchcancel'])canvas.addEventListener(type,()=>{priorPinch=0;});
canvas.addEventListener('gesturestart',e=>{e.preventDefault();gestureScale=1;},{passive:false});
canvas.addEventListener('gesturechange',e=>{if(priorPinch)return;e.preventDefault();if(e.scale>0){lens(gestureScale/e.scale);gestureScale=e.scale;}},{passive:false});
$('#plus').onclick=()=>lens(.78);$('#minus').onclick=()=>lens(1.28);$('#focusCam').onclick=()=>{pan=!pan;zoom=active===2?22:36}

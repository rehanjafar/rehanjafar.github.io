// A fictional personal room; geometry and textures are original, not a surveyed home.
import {pixelTexture,surface,poster,rugTexture,displayTexture,skyline,times} from './room-art.js';
export default function build({THREE:T,scene,player,block,collect,setSpawn,setView,setBounds,update,onDispose,teleport,setAvatarVisible}) {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 setBounds(-5.45,5.45,-4.18,4.35);setSpawn(0,-.72,0);setView(5.6,.08,.10);setAvatarVisible(false);
 player.traverse(o=>{if(o.isMesh)o.castShadow=false});
 const cube=new T.BoxGeometry(), sphere=new T.SphereGeometry(1,10,7), cylinder=new T.CylinderGeometry(1,1,1,12), palette=new Map();
 const mat=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.92,...extra});
 const solid=(color)=>{if(!palette.has(color))palette.set(color,mat(color));return palette.get(color)};
 const texmat=(map,extra={})=>mat(0xffffff,{map,...extra});
 const basic=(map)=>new T.MeshBasicMaterial({map});
 const m=(x,y,z,w,h,d,color,geometry=cube,parent=scene)=>{const p=new T.Mesh(geometry,typeof color==='number'?solid(color):color);p.position.set(x,y,z);p.scale.set(w,h,d);p.castShadow=p.receiveShadow=true;parent.add(p);return p};
 const woodTex=surface(T,'wood'),clothTex=surface(T,'fabric'),paperTex=surface(T,'paper'),wallTex=surface(T,'wall');
 woodTex.repeat.set(3,1);clothTex.repeat.set(2,3);wallTex.repeat.set(4,4);
 const floor=texmat(woodTex),fabric=texmat(clothTex,{color:0xced4d0}),paper=texmat(paperTex),wall=texmat(wallTex,{color:0xe6ddd4}),cream=0xe1d6bf,dark=0x34363d,oak=0x98704b,teal=0x46656a,ink=0x242a30;
 // Renderer-wide outdoor lights and sky are neutralized only in this independent room.
 const outsideSun=scene.children.find(o=>o.isDirectionalLight);
 if(outsideSun){outsideSun.intensity=0;outsideSun.castShadow=false;}
 const ambient=scene.children.find(o=>o.isHemisphereLight);
 const sky=scene.children.find(o=>o.material?.isShaderMaterial&&o.renderOrder===-100);if(sky)sky.visible=false;
 scene.background=new T.Color(0x454952);scene.fog=null;
 m(0,-.25,0,12,.44,10,oak);
 for(let i=0;i<20;i++){const plank=m(0,-.027,-4.75+i*.5,11.96,.055,.49,floor);plank.receiveShadow=true;}
 m(-5.96,2.15,0,.16,4.3,10,wall);m(5.96,2.15,-1.85,.16,4.3,6.3,wall);
 // Long, offset window and balcony, with a fictional skyline of pixel art.
 const left=-3.5,right=2.45,mid=(left+right)/2;
 m(-4.76,2.15,-4.94,2.5,4.3,.15,wall);m(4.22,2.15,-4.94,3.55,4.3,.15,wall);
 m(mid,.15,-4.94,right-left,.3,.15,wall);m(mid,4.0,-4.94,right-left,.6,.15,wall);
 m(mid,.14,-5.5,6.2,.15,1.25,0x9c958c);
 for(const x of [left,mid,right])m(x,2.02,-4.89,.09,3.6,.10,0xc4bcb3);
 m(mid,3.78,-4.88,6.05,.10,.13,0xd9d4c8);m(mid,.31,-4.86,6.05,.10,.13,0xc1b3a2);
 for(const x of [left+.09,right-.09])m(x,2.06,-4.79,.22,3.6,.1,0x44464b);
 m(mid,1.0,-5.3,5.94,.075,.07,0x978b7b);
 for(let i=0;i<40;i++)m(left+i*.15,.61,-5.31,.037,.78,.038,0x9d9287);
 const backdrop=times.map(t=>skyline(T,t)), plane=new T.PlaneGeometry(9.8,5.2);
 const sky1=new T.Mesh(plane,basic(backdrop[0]));sky1.position.set(mid,2.25,-6.25);scene.add(sky1);
 const sky2=new T.Mesh(plane,new T.MeshBasicMaterial({map:backdrop[1],transparent:true,opacity:0,depthWrite:false}));sky2.position.set(mid,2.25,-6.23);sky2.renderOrder=1;scene.add(sky2);
 // Curtains are folds instead of featureless bars; no view-facing front wall.
 for(let i=0;i<7;i++)for(const x of [left-.40+i*.105,right-.07+i*.105])m(x,2.04,-4.53-i%2*.08,.13,3.58,.19,i%2?0x665c63:0x82727a);
 m(mid,3.94,-4.51,7.5,.06,.06,dark);
 m(0,4.20,-3.12,12,.14,3.6,wall);
 // Shallow ceiling track light, kept out of the camera's path.
 m(-.25,4.06,-3,4.2,.08,.11,dark);
 for(let i=0;i<4;i++){const fixture=m(-1.76+i,3.91,-3,.14,.29,.14,cream,cylinder);fixture.rotation.z=(i%2?.35:-.25);m(-1.76+i,3.77,-3,.11,.045,.11,0xf6deb5,cylinder)}
 m(mid,3.65,-4.55,2.32,.35,.32,cream);m(mid,3.58,-4.37,2.1,.035,.02,dark);
 // Wall trim / original poster art, not copied photographs or anime frames.
 for(const [x,z,w,d] of [[0,-4.80,11.8,.09],[-5.83,0,.09,9.7],[5.83,-1.8,.09,6.0]])m(x,.14,z,w,.21,d,cream);
 const frame=(x,y,z,w,h,kind,side=false)=>{
   const f=m(x,y,z,side?.09:w,h,side?w:.08,dark);
   const p=new T.Mesh(new T.PlaneGeometry(w-.07,h-.08),basic(poster(T,kind)));p.position.set(x+(side?.052:0),y,z+(side?0:.049));if(side)p.rotation.y=Math.PI/2;scene.add(p);return f
 };
 frame(-4.72,2.85,-4.78,1.43,1.85,0);frame(3.4,3.0,-4.78,1.2,1.52,1);frame(4.79,3.0,-4.78,1.13,1.47,2);frame(-5.82,2.4,-.42,1.45,1.95,2,true);
 // Original bed, quilt and childhood iPad memory, with seam and textured folds.
 block(-4.18,-1.55,2.7,5.45);
 m(-4.18,.22,-1.55,2.7,.40,5.45,oak);m(-4.18,.54,-1.55,2.66,.30,5.35,cream);
 m(-4.18,.78,-.62,2.72,.21,3.8,fabric);
 for(let i=0;i<6;i++)m(-4.18,.899,-2.25+i*.36,2.70,.018,.045,i%2?0xb0bdb2:0x567c7b);
 for(const x of [-4.78,-3.67])m(x,.91,-3.58,.98,.22,.72,cream,sphere);
 m(-4.22,.93,-2.37,2.73,.13,.43,0x789393);
 m(-2.11,.40,-1.85,.95,.77,1.06,oak);block(-2.11,-1.85,.95,1.06);
 m(-2.11,.82,-1.85,.95,.08,1.06,cream);
 m(-2.11,.88,-1.85,.74,.055,.88,ink);m(-2.11,.916,-1.85,.64,.012,.77,basic(displayTexture(T,1)));
 collect(-2.04,.92,-1.48,'ipad','Childhood iPad','Playing games with my brother.');
 // Books, framed sketches, desk, working monitor and keyboard.
 const books=[0x965649,0x596f87,0xe0be89,0x44675f,0xa685a6,0xd8cec0];
 function book(x,y,z,w,d,color,turn=0){
   const g=new T.Group();g.position.set(x,y,z);g.rotation.y=turn;scene.add(g);
   m(0,0,0,w,.06,d,color,cube,g);m(0,.011,.025,w-.035,.045,d-.06,paper,cube,g);
   m(0,.043,0,w,.012,d,color,cube,g);
   for(let i=0;i<3;i++)m(-w*.15,.051,-d*.28+i*.07,w*.56,.008,.018,i===0?cream:0xc8b9a0,cube,g);
   return g
 }
 m(3.82,1.08,-3.64,3.72,.16,1.57,oak);block(3.82,-3.64,3.72,1.57);
 for(const x of [2.11,5.52])for(const z of [-4.27,-3.04])m(x,.53,z,.11,1.07,.11,dark);
 m(3.67,1.43,-4.10,.14,.52,.14,ink);m(3.67,2.0,-4.07,2.18,1.32,.14,ink);
 const monitorMap=displayTexture(T,0),mono=new T.MeshBasicMaterial({map:monitorMap});
 m(3.67,2.0,-3.984,2.06,1.18,.035,mono);
 const deskGlow=new T.PointLight(0x99e6cd,.40,2.8,2);deskGlow.position.set(3.67,2.0,-3.7);scene.add(deskGlow);
 m(3.7,1.18,-3.22,1.42,.067,.45,ink);for(let i=0;i<6;i++)for(let j=0;j<13;j++)m(3.08+j*.102,1.229,-3.40+i*.068,.081,.016,.049,0x8d9395);
 m(4.83,1.19,-3.16,.32,.07,.43,cream,sphere);
 for(let i=0;i<3;i++)book(2.32,1.20+i*.075,-3.49,.67,.57,books[i],.06*i);
 // Nerf dart remains a personal collectible on the floor in front of the desk.
 m(2.18,.09,-2.63,.66,.17,.17,0x306bd8);m(2.50,.09,-2.63,.14,.18,.18,0xff6119);
 collect(2.28,.18,-2.61,'dart','Nerf dart','Given to me by a friend in university.');
 // Fabric desk chair and small table with playing cards and original laptop screen.
 m(4.0,.54,-2.33,.73,.14,.72,teal);m(4,1.02,-2.05,.74,.84,.11,teal);
 for(const x of [3.7,4.29])for(const z of [-2.61,-2.08])m(x,.26,z,.08,.53,.08,dark);
 block(4,-2.33,.74,.72);
 const rugmap=rugTexture(T),rugmat=texmat(rugmap);
 const rg=new T.Mesh(new T.CircleGeometry(2.5,48),rugmat);rg.rotation.x=-Math.PI/2;rg.position.set(.1,.03,2.23);rg.receiveShadow=true;scene.add(rg);
 const lowX=.73,lowZ=.6;
 m(lowX,.63,lowZ,2.0,.15,1.48,cream);block(lowX,lowZ,2,1.48,.83);
 for(const x of [-.13,1.59])for(const z of [.02,1.18])m(x,.31,z,.105,.63,.105,oak);
 const laptop=new T.Group();laptop.position.set(.84,.73,.27);laptop.rotation.y=-.18;scene.add(laptop);
 m(0,.025,0,.94,.052,.65,0x82858b,cube,laptop);m(0,.061,.045,.82,.013,.39,ink,cube,laptop);
 for(let i=0;i<5;i++)for(let j=0;j<10;j++)m(-.36+j*.08,.073,-.10+i*.058,.056,.01,.041,0xb0afb0,cube,laptop);
 const lid=new T.Group();lid.position.set(0,.04,-.31);lid.rotation.x=-.16;laptop.add(lid);
 m(0,.36,0,.94,.72,.06,dark,cube,lid);m(0,.36,.04,.86,.64,.022,basic(displayTexture(T,1)),cube,lid);
 for(let i=0;i<3;i++){
   const x=.0+i*.14,z=.96+i*.06,card=m(x,.73+i*.012,z,.26,.025,.36,cream);card.rotation.y=-.18+i*.32;
   m(x,.75+i*.012,z,.065,.01,.10,i===1?ink:0xbd4b4e).rotation.y=card.rotation.y
 }
 collect(.6,.8,1.38,'cards','Playing cards','Family get-togethers.');
 // Small dish, coffee mug, fan. Low-frequency motion and authentic local light.
 m(1.41,.77,.08,.28,.13,.28,0x748a83,cylinder);m(1.41,.84,.08,.22,.012,.22,0x4d3226,cylinder);
 const fan=new T.Group();fan.position.set(-2.34,.94,-3.19);scene.add(fan);
 m(0,.01,0,.25,.08,.25,cream,cylinder,fan);m(0,.30,0,.065,.55,.065,dark,cube,fan);
 const blades=new T.Group();blades.position.set(0,.57,.03);fan.add(blades);
 for(let i=0;i<3;i++){const blade=m(0,0,0,.13,.34,.025,0x9daaab,sphere,blades);blade.rotation.z=i*Math.PI*2/3;blade.position.set(-Math.sin(blade.rotation.z)*.13,Math.cos(blade.rotation.z)*.13,0)}
 const cage=new T.Mesh(new T.TorusGeometry(.305,.023,6,20),solid(dark));cage.position.set(0,.57,.06);fan.add(cage);
 // Narrow open media shelf, CRT and tiny console, books in irregular stacks.
 const sx=-1.25,sz=-3.75;
 m(sx,.30,sz,1.65,.10,.75,cream);m(sx,.97,sz,1.65,.10,.75,cream);
 for(const x of [sx-.78,sx+.78])m(x,.49,sz,.15,.98,.75,cream);
 m(sx,1.60,sz,1.49,1.19,.72,0xc8c2b1);m(sx,1.66,sz+.373,1.27,.83,.024,ink);
 const crtMap=displayTexture(T,1),crt=m(sx,1.69,sz+.394,1.13,.68,.024,basic(crtMap));
 for(let i=0;i<7;i++)m(sx-.54+i*.045,1.18,sz+.389,.024,.035,.013,0x616568);
 m(sx+.49,1.18,sz+.389,.045,.035,.012,0xa8e5b4);
 m(sx-.32,.49,sz+.10,.58,.18,.46,0x8b8b82);m(sx+.39,.49,sz+.10,.62,.18,.45,0x99968d);
 for(let i=0;i<8;i++)book(sx-.60+i*.17,.12,sz+.1,.12,.48,books[i%books.length]).rotation.x=.12;
 block(sx,sz,1.65,.8);
 const crtGlow=new T.PointLight(0x8fa9ff,.7,3.1,2);crtGlow.position.set(sx,1.7,sz+.55);scene.add(crtGlow);
 // Dresser, records and lamp with no branded/copyrighted covers.
 const dx=-4.67,dz=2.34;
 m(dx,.68,dz,1.94,1.25,1.03,cream);block(dx,dz,1.94,1.03);
 for(let i=0;i<3;i++){m(dx,.29+i*.38,dz+.53,1.79,.30,.053,0xd3c6b2);m(dx,.30+i*.38,dz+.57,.28,.055,.05,oak)}
 for(let i=0;i<5;i++)book(dx-.48,1.35+i*.07,dz,.71,.62,books[i],i*.03);
 m(dx+.40,1.42,dz,.77,.18,.65,oak);
 const disk=m(dx+.40,1.54,dz,.27,.025,.27,0x252b30,cylinder);
 m(dx+.40,1.56,dz,.07,.014,.07,0xcc9365,cylinder);
 m(dx+.55,1.57,dz+.13,.05,.055,.05,ink);m(dx+.45,1.56,dz+.05,.36,.027,.025,ink).rotation.y=.48;
 const lampPos=[-5.1,1.46,1.38];m(...lampPos,.24,.07,.24,oak,cylinder);
 m(lampPos[0],lampPos[1]+.25,lampPos[2],.048,.48,.048,dark);
 const lampShade=mat(0xdabb85,{emissive:0xe4ac66,emissiveIntensity:.35});
 m(lampPos[0],lampPos[1]+.54,lampPos[2],.36,.31,.36,lampShade,new T.CylinderGeometry(.68,1,1,12));
 const lamp=new T.PointLight(0xffbd73,1.6,4.2,2);lamp.position.set(lampPos[0],lampPos[1]+.51,lampPos[2]);scene.add(lamp);

 // A compact shelf on the right, with original books, stationery and a woven floor cushion.
 m(5.40,.38,.52,.80,.11,1.58,oak);m(5.40,1.10,.52,.80,.11,1.58,oak);
 m(5.40,1.58,.52,.80,.09,1.58,cream);
 for(const z of [-.23,1.27])m(5.4,.80,z,.80,1.6,.08,oak);
 block(5.4,.52,.8,1.58);
 for(let i=0;i<7;i++){
  const bk=m(5.35,.60,-.13+i*.18,.45,.34,.135,books[i%books.length]);bk.rotation.x=i%3===0?.12:0;
  m(5.10,.60,-.13+i*.18,.015,.29,.12,paper);
 }
 for(let i=0;i<4;i++)book(5.40,1.2+i*.07,.82,.62,.65,books[(i+2)%books.length],i*.047);
 m(5.42,1.71,-.05,.28,.20,.28,teal,cylinder);m(5.42,1.83,-.05,.23,.035,.23,cream,cylinder);
 m(3.74,.18,3.29,1.21,.36,.97,fabric,sphere);

 // Houseplants, dense but restrained clutter, painted pot shapes.
 for(const [x,z] of [[5.05,3.65],[-5.05,-4.1]]){
   m(x,.33,z,.35,.66,.35,0xc37b59,cylinder);block(x,z,.75,.75);m(x,.67,z,.41,.09,.41,oak,cylinder);
   for(let i=0;i<7;i++){const a=i*2.399;const lf=m(x+.24*Math.cos(a),.95+i%3*.12,z+.24*Math.sin(a),.15,.54,.11,i%2?0x53835f:0x6e936b,sphere);lf.rotation.set(.5*Math.sin(a),0,-.5*Math.cos(a))}
 }
 // Four time-of-day configurations and smoothly blended light. A directional
 // source just outside the window casts real interior shadows.
 const daylight=new T.DirectionalLight(times[0].light,times[0].energy);daylight.position.set(-4.9,5.3,-7.1);daylight.target.position.set(.6,.1,1.5);
 daylight.castShadow=true;daylight.shadow.mapSize.set(1024,1024);daylight.shadow.autoUpdate=false;daylight.shadow.needsUpdate=true;
 Object.assign(daylight.shadow.camera,{left:-8,right:8,top:7,bottom:-7,near:.1,far:24});daylight.shadow.camera.updateProjectionMatrix();daylight.shadow.normalBias=.03;daylight.shadow.bias=-.00015;scene.add(daylight,daylight.target);
 const purple=new T.PointLight(0x8977da,.1,5,2);purple.position.set(3.4,3.5,-1.6);scene.add(purple);
 const warm=new T.PointLight(0xf4b36e,.14,7,2);warm.position.set(-.25,3.6,-2.5);scene.add(warm);
 const windowFill=new T.PointLight(0xffe5ca,6,12,1.55);windowFill.position.set(-2.45,2.9,-3.65);scene.add(windowFill);
 const controls=document.createElement('aside');controls.id='room-ambience';controls.setAttribute('aria-label','Room atmosphere and camera views');
 const mood=document.createElement('button'),view=document.createElement('button');mood.type=view.type='button';mood.setAttribute('aria-label','Change room time of day');view.setAttribute('aria-label','Cycle room camera view');controls.append(mood,view);document.body.append(controls);
 let mode=reduced?0:-1,phase=0,life=0,shot=0;const shots=[
  {label:'Overview',pos:[0,-.72,.10],camera:[5.6,.08,.10]},
  {label:'Desk',pos:[2.08,-1.95,-.6,undefined],camera:[2.6,.06,-.6]},
  {label:'Window',pos:[.16,-2.37,.10,undefined],camera:[2.7,.03,.1]},
  {label:'Media',pos:[-.03,-2.30,.75,undefined],camera:[2.4,.08,.75]},
  {label:'Bed',pos:[-2.05,.08,-.85,undefined],camera:[2.5,.12,-.85]}
 ];
 const colorA=new T.Color(),colorB=new T.Color(),col=(a,b,t)=>colorA.setHex(a).lerp(colorB.setHex(b),t);
 const mix=T.MathUtils.lerp;
 function style(a,b,t){
   const A=times[a],B=times[b];daylight.color.copy(col(A.light,B.light,t));daylight.intensity=mix(A.energy,B.energy,t);
   if(ambient){ambient.color.copy(col(A.fill,B.fill,t));ambient.groundColor.copy(col(A.ground,B.ground,t));ambient.intensity=mix(A.ambient,B.ambient,t)*1.25}
   windowFill.color.copy(col(A.light,B.light,t));windowFill.intensity=mix([7.5,9,4,1.8][a],[7.5,9,4,1.8][b],t);
   scene.background.copy(col([0xaab9c3,0x845e4a,0x62536d,0x242b49][a],[0xaab9c3,0x845e4a,0x62536d,0x242b49][b],t));
   lamp.intensity=mix(A.lamp,B.lamp,t);lampShade.emissiveIntensity=.2+lamp.intensity*.20;purple.intensity=mix(a>=2?1.15:.08,b>=2?1.15:.08,t);warm.intensity=mix(a===1?.8:.15,b===1?.8:.15,t);
   crtGlow.intensity=mix(a>=2?1.05:.22,b>=2?1.05:.22,t);deskGlow.intensity=mix(a>=2?.8:.25,b>=2?.8:.25,t);
   if(sky1.material.map!==backdrop[a]){sky1.material.map=backdrop[a];sky1.material.needsUpdate=true}
   if(sky2.material.map!==backdrop[b]){sky2.material.map=backdrop[b];sky2.material.needsUpdate=true}
   sky2.material.opacity=t;
 }
 function labels(){mood.textContent=mode===-1?'Auto · '+times[Math.floor(phase)%4].name:times[mode].name;view.textContent=shots[shot].label}
 mood.onclick=()=>{mode=(mode+2)%5-1;if(mode!==-1){phase=mode;style(mode,mode,0)}labels()};
 view.onclick=()=>{shot=(shot+1)%shots.length;const s=shots[shot];teleport(...s.pos);setView(...s.camera);setAvatarVisible(false);labels()};
 style(0,0,0);labels();
 onDispose(()=>{controls.remove();for(const texture of backdrop)texture.dispose()});
 update((dt,time)=>{
   life+=dt;if(!reduced){blades.rotation.z-=dt*5.4;disk.rotation.y+=dt*.7;crt.material.color.setScalar(.93+.07*Math.sin(time*8));}
   if(mode===-1){
     // Hold each lighting state for 12 s, blend over 5 s instead of flashing.
     const segment=life/17,i=Math.floor(segment)%4,f=segment%1,t=T.MathUtils.smoothstep(f,12/17,1);phase=i+t;style(i,(i+1)%4,t);labels()
   }
 });
}

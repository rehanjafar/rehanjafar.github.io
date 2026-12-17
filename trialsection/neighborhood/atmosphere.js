// A low sun across the park, with warm highlights and cooler open shadows.
function makeSunset(){
 const sky=document.createElement('canvas');sky.width=1024;sky.height=512;
 const c=sky.getContext('2d'),base=c.createLinearGradient(0,0,0,512);
 for(const [stop,color] of [[0,'#615878'],[.29,'#a77489'],[.58,'#df927f'],[.85,'#ffd59b'],[1,'#ebad90']])base.addColorStop(stop,color);
 c.fillStyle=base;c.fillRect(0,0,1024,512);
 const glow=c.createRadialGradient(190,282,0,190,282,341);
 glow.addColorStop(0,'rgba(255,220,151,.88)');glow.addColorStop(.45,'rgba(255,177,121,.26)');glow.addColorStop(1,'rgba(255,177,121,0)');
 c.fillStyle=glow;c.fillRect(0,0,1024,512);
 const tex=new Q.CanvasTexture(sky);tex.encoding=Q.sRGBEncoding;return tex;
}

function setNeighborhoodLight(isPark,sun,hemi,scene,sunset,daylight){
 sun.position.set(...(isPark?[-41,17,28]:[-24,37,16]));
 sun.intensity=isPark?2.26:2.08;sun.color.setHex(isPark?0xffb478:0xffe0ac);
 hemi.intensity=isPark?1.18:1.68;hemi.color.setHex(isPark?0xe1cae9:0xfff4e7);
 hemi.groundColor.setHex(isPark?0xb994b0:0xf3d0cd);
 scene.background=isPark?sunset:daylight;
}

function addBlossomDrift(park,crowns){
 if(!crowns.length||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const root=G(park);root.userData.dynamic=true;
 const shape=new Q.Shape();
 shape.moveTo(0,-.09);shape.quadraticCurveTo(-.087,-.01,-.073,.055);
 shape.quadraticCurveTo(-.049,.11,0,.081);shape.quadraticCurveTo(.04,.116,.069,.062);
 shape.quadraticCurveTo(.084,.009,0,-.09);
 const geo=new Q.ShapeGeometry(shape,7), count=crowns.length*11;
 const cloth=new Q.MeshStandardMaterial({color:0xffffff,side:Q.DoubleSide,roughness:.92,emissive:0x3c1724,emissiveIntensity:.35});
 const petals=new Q.InstancedMesh(geo,cloth,count), o=new Q.Object3D(), random=rng(731);
 const palette=['#ffc6db','#ffacc9','#ffe3e8','#ee93b0'].map(c=>new Q.Color(c));petals.frustumCulled=false;root.add(petals);
 const samples=crowns.flatMap(crown=>{
  crown.updateMatrix();
  const buds=crown.children.filter(m=>m.position.y>=3.05&&m.position.y<=4.35&&m.scale.x>=.3&&m.scale.x<1&&m.geometry?.type==='SphereGeometry');
  return Array.from({length:11},()=>{
   const bud=buds[Math.floor(random()*buds.length)];
   const origin=bud?bud.position.clone().add(v3((random()-.5)*.41,-bud.scale.y*.64,(random()-.5)*.41)):v3(0,3.5,0);
   origin.applyMatrix4(crown.matrix);
   return {origin,phase:random()*7,wind:.31+random()*.31,fall:.48+random()*.39,twist:.65+random()*1.1,size:.55+random()*.62};
  });
 });
 for(let i=0;i<count;i++)petals.setColorAt(i,palette[i%palette.length]);
 anim(t=>{
  for(let i=0;i<count;i++){
   const {origin,phase,wind,fall,twist,size}=samples[i],duration=(origin.y-.075)/fall;
   const rally=activity?.strafe;
   const age=(t+phase)%(duration+1.15),sway=Math.sin(age*2.1+phase)-Math.sin(phase);
   o.position.set(origin.x+age*wind+.23*sway,Math.max(.07,origin.y-age*fall),origin.z-age*.22+.19*sway);
   o.rotation.set(age*twist+phase,phase+age*.81,-age*twist*.7);
   o.scale.setScalar(size*(rally?(i%3===0?.76:0):1.28)*Math.max(0,Math.min(1,age*6,(duration-age)*3)));
   o.updateMatrix();petals.setMatrixAt(i,o.matrix);
  }
  petals.instanceMatrix.needsUpdate=true;
 });
}

// The isometric camera looks down onto water rather than at the horizon.
// Reflect the sunset in that backdrop without tinting the pond or the coast.
function neighborhoodWater(p,level){
 sea(p,level,false);
 const water=p.children.at(-1), shader=water.material;
 shader.fragmentShader=shader.fragmentShader
  .replace('vec3(.047,.238,.30),vec3(.2,.53,.48)', 'vec3(.105,.092,.185),vec3(.41,.255,.265)')
  .replace('col+=.14*smoothstep(13.,58.,length(q));', `
   vec2 axis=normalize(vec2(-41.,28.));
   float along=dot(q,axis), across=dot(q,vec2(-axis.y,axis.x));
   float reflection=exp(-pow((across+4.*sin(q.x*.06))/25.,2.))*smoothstep(-11.,67.,along);
   col+=vec3(.56,.26,.102)*reflection*(.26+.74*n);
   col+=vec3(.064,.043,.051)*smoothstep(13.,75.,length(q));
  `);
}

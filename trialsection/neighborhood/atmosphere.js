// A low sun across the park, with warm highlights and cooler open shadows.
function makeSunset(){
 const sky=document.createElement('canvas');sky.width=1024;sky.height=512;
 const c=sky.getContext('2d'),base=c.createLinearGradient(0,0,0,512);
 for(const [stop,color] of [[0,'#756981'],[.29,'#bd876c'],[.58,'#df927f'],[.85,'#ffd59b'],[1,'#ebad90']])base.addColorStop(stop,color);
 c.fillStyle=base;c.fillRect(0,0,1024,512);
 const glow=c.createRadialGradient(190,282,0,190,282,341);
 glow.addColorStop(0,'rgba(255,220,151,.88)');glow.addColorStop(.45,'rgba(255,177,121,.26)');glow.addColorStop(1,'rgba(255,177,121,0)');
 c.fillStyle=glow;c.fillRect(0,0,1024,512);
 const tex=new Q.CanvasTexture(sky);tex.colorSpace=Q.SRGBColorSpace;return tex;
}

function setNeighborhoodLight(isPark,sun,hemi,scene,sunset,daylight){
 sun.position.set(...(isPark?[-41,17,28]:[-24,37,16]));
 sun.intensity=isPark?2.26:2.08;sun.color.setHex(isPark?0xffba79:0xffe0ac);
 hemi.intensity=isPark?1.33:1.68;hemi.color.setHex(isPark?0xffe1be:0xfff4e7);
 hemi.groundColor.setHex(isPark?0xc5a080:0xf3d0cd);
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

// Preserve the cooler glass in shade. Only the exposed façades pick up
// the warm sky gradient; frames and walls keep their original materials.
function reflectNeighborhoodWindows(houses){
 const glass=[mat('#46647a'),mat('#acccce')];
 function finish(exposure,pane){
  const tile=document.createElement('canvas');tile.width=64;tile.height=64;
  const c=tile.getContext('2d'),sky=c.createLinearGradient(3,0,51,64);
  const colors=exposure?
   (pane?['#f4d3a0','#efaa71','#bd7655']:['#bd8f72','#cf9361','#6b6466']):
   (pane?['#bacaC6','#a3ac9f','#738181']:['#56727b','#77837e','#3f5967']);
  colors.forEach((co,i)=>sky.addColorStop(i*.5,co));
  c.fillStyle=sky;c.fillRect(0,0,64,64);
  c.fillStyle=exposure?'#fff0ca5c':'#d7ead320';
  c.beginPath();c.moveTo(0,25);c.lineTo(64,6);c.lineTo(64,11);c.lineTo(0,34);c.fill();
  const map=new Q.CanvasTexture(tile);map.colorSpace=Q.SRGBColorSpace;
  return new Q.MeshStandardMaterial({map,roughness:.27,metalness:.08,emissive:exposure?0xe39955:0x8eaead,emissiveMap:map,emissiveIntensity:exposure?.33:.09});
 }
 const finishes=[0,1].map(exposure=>[0,1].map(pane=>finish(exposure,pane)));
 const direction=v3(-41,0,28).normalize();
 for(const home of houses){
  home.updateMatrixWorld(true);
  home.traverse(mesh=>{
   const pane=glass.indexOf(mesh.material);
   if(pane<0)return;
   const normal=v3(0,0,1).applyQuaternion(mesh.getWorldQuaternion(new Q.Quaternion()));
   mesh.material=finishes[Number(normal.dot(direction)>.32)][pane];mesh.castShadow=false;
  });
 }
}

// The warm reflection is restricted to the existing pond polygons. Keep
// the cool shoreline and ripple highlights while the koi remain visible.
function reflectNeighborhoodPond(pondGroup){
 const surfaces=pondGroup.children.slice(0,6);
 if(surfaces.length!==6||!surfaces.every(m=>m.geometry?.type==='ShapeGeometry'))return;
 const time={value:0};
 anim(t=>{time.value=t});
 surfaces.forEach((surface,i)=>{
  const m=surface.material;
  m.roughness=.57;
  const amount=[.065,.108,.147,.185,.22,.25][i];
  m.onBeforeCompile=shader=>{
   shader.uniforms.sunsetTime=time;shader.uniforms.sunsetAmount={value:amount};
   shader.vertexShader='varying vec2 pondPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npondPoint = position.xy;');
   shader.fragmentShader='varying vec2 pondPoint;\nuniform float sunsetTime,sunsetAmount;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 axis=normalize(vec2(-41.,-28.));
    float along=dot(pondPoint,axis), across=dot(pondPoint,vec2(-axis.y,axis.x));
    float waves=sin(along*7.2+sin(across*3.8-sunsetTime*.64)*1.28-sunsetTime*1.18);
    float beam=exp(-pow((across+.45*waves)/2.72,2.));
    float flecks=pow(.5+.5*waves,4.);
    outgoingLight=mix(outgoingLight,vec3(.94,.40,.105),sunsetAmount*(.33+beam*(.66+.62*flecks)));
    #include <opaque_fragment>
   `);
  };
  m.customProgramCacheKey=()=> 'neighborhood-pond-golden-hour';
 });
}

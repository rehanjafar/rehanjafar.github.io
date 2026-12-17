// Original, walk-scale interpretation. Street distances and silhouettes compressed.
// https://reuniontower.com/about/ (470 ft deck, 259 exterior lights)
// https://dallascityhall.com/departments/sustainabledevelopment/historicpreservation/HP%20Documents/Districts%20Page/Dealey%20Plaza%20National%20Register%20Form.pdf
// https://npgallery.nps.gov/NRHP/GetAsset/88315def-c6a9-408b-ac2a-b44b473f0de8
export default function build(ctx) {
  const {THREE:T,scene,camera,player,block,interact,collect,teleport,setBounds,setGround,setSpawn,setView,update}=ctx
  const H=143.26, tau=2*Math.PI, {sin,cos}=Math
  const batches=new Map(), crown=new T.Group(), jewel=new T.Group()
  scene.add(crown,jewel)
  const geometry={
    box:new T.BoxGeometry(), drum:new T.CylinderGeometry(1,1,1,40),
    pole:new T.CylinderGeometry(1,1,1,8), leaf:new T.DodecahedronGeometry(1),
    tip:new T.CylinderGeometry(.01,1,1,8), hex:new T.CylinderGeometry(1,1,1,6)
  }
  function part(kind,c,x,y,z,w,h,d,ry=0,parent=scene,q){
    const key=kind+parent.id+(c[0]==='!'?'lit':'')
    if(!batches.has(key)) batches.set(key,{parent,kind,lit:c[0]==='!',items:[]})
    const o=new T.Object3D()
    o.position.set(x,y,z);o.scale.set(w,h,d)
    if(q)o.quaternion.copy(q);else o.rotation.y=ry
    o.updateMatrix()
    batches.get(key).items.push([o.matrix,new T.Color(c.replace('!',''))])
  }
  const box=(...a)=>part('box',...a)
  const drum=(c,x,y,z,r,h,parent)=>part('drum',c,x,y,z,r,h,r,0,parent)
  const pole=(c,x,y,z,r,h)=>part('pole',c,x,y,z,r,h,r)
  const rod=(c,a,b,r,parent)=>{
    const v=new T.Vector3(...b).sub(new T.Vector3(...a)),len=v.length()
    const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
    part('pole',c,...a.map((t,i)=>(t+b[i])/2),r,len,r,0,parent,q)
  }
  const cream='#f5dfbd',stone='#c6ab93',iron='#334452',glass='#477085',gold='!#ffd38a',white='!#fff2de'
  let seed=4547
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  function tree(x,z,s=1){
    pole('#765147',x,2*s,z,.19*s,4*s)
    for(let i=0;i<5;i++)part('leaf',['#60784a','#71834b','#95a258','#a2a356','#7d974e'][i],x+cos(i*2)*s, (4+i*.33)*s,z+sin(i*2)*s,1.8*s,1.7*s,1.8*s)
  }
  function lamp(x,z){
    pole(iron,x,1.95,z,.07,3.9);pole(iron,x,.32,z,.17,.64)
    pole(gold,x,4,z,.19,.5);part('tip',iron,x,4.42,z,.35,.35,.35)
  }
  function bench(x,z){
    for(let i=0;i<4;i++)box('#a96644',x,.47,z+i*.15,2.2,.09,.13)
    for(const s of [-.85,.85]){
      box(iron,x+s,.23,z+.22,.1,.46,.52);box(iron,x+s,.72,z+.47,.08,.61,.08)
    }
    for(const y of [.75,.95])box('#a96644',x,y,z+.47,2.2,.15,.06)
  }
  function road(x,z,x2,z2,w){
    const len=Math.hypot(x2-x,z2-z),angle=Math.atan2(x2-x,z2-z)
    box('#55586a',(x+x2)/2,.005,(z+z2)/2,w,.028,len,angle)
    for(let i=0;i<len-3;i+=6)box('#efe3bc',x+sin(angle)*(i+1),.025,z+cos(angle)*(i+1),.12,.01,2,angle)
  }
  box('#c4a883',0,-.47,0,1500,.85,1500)
  box('#dfc7a8',0,-.08,-53,210,.15,170)
  for(let i=-6;i<=6;i++){
    road(-380,-88+i*72,445,-88+i*72,10)
    road(-56+i*72,-475,-56+i*72,360,10)
  }
  // Downtown glass towers and gridded street walls northeast of the deck.
  function office(x,z,w,h,d,c,style=''){
    box(c,x,h/2,z,w,h,d)
    box(iron,x,h+1,z,w*.64,2,d*.66)
    for(let y=3;y<h;y+=4.8){
      box('#384d60',x,y,z,w+.27,.52,d+.27)
      for(let i=-2;i<=2;i++) if(rnd()<.38)box(rnd()<.4?gold:'#b9c1bf',x+i*w*.18,y-1.23,z+d/2+.02,w*.125,1.65,.08)
    }
    for(let i=-3;i<=3;i++){
      const edge='#889497'
      box(edge,x+i*w/6,h/2,z,.45,h,d+.28)
      box(edge,x,h/2,z+i*d/6,w+.28,h,.45)
    }
    if(style==='bank'){
      const glow='!#58c890';
      for(const sx of [-1,1])for(const sz of [-1,1])box(glow,x+sx*(w/2+.17),h/2,z+sz*(d/2+.17),.32,h,.32);
      for(const sx of [-1,1])box(glow,x+sx*w/2,h+.19,z,.28,.33,d+.34);
      for(const sz of [-1,1])box(glow,x,h+.19,z+sz*d/2,w+.34,.33,.28);
    }
    if(style==='x'){
      for(let i=0;i<4;i++)for(const s of [-1,1])rod(cream,[x+s*w/2,i*h/4,z+d/2+.5],[x-s*w/2,(i+1)*h/4,z+d/2+.5],.7)
      for(let i=0;i<4;i++)pole(iron,x+i*3-6,h+9,z,.44,18+i*4)
    }
    if(style==='spire'){
      drum('#45728b',x,h+3,z,11,6);drum('#7794ab',x,h+9,z,8,7)
      pole(iron,x,h+25,z,.55,28);pole(gold,x,h+39,z,.95,1.2)
    }
  }
  for(let i=-4;i<=6;i++)for(let j=-5;j<=4;j++){
    const x=-20+i*72,z=-52+j*72
    if(x<95&&x>-130&&z>-181&&z<83||i===3&&j===-1||i===4&&j===-2||i===5&&j===-3)continue
    office(x,z,23+rnd()*24,10+rnd()**2*(x>100&&z<0?117:31),23+rnd()*23,['#747d8b','#af7965','#6e8791','#a59891'][Math.floor(rnd()*4)])
  }
  office(196,-124,43,220,42,'#396179','bank')
  office(268,-196,46,194,40,'#697f91','x')
  office(340,-268,41,187,41,'#537087','spire')
  // Concrete shaft, lobby opening to the north, glass elevator and brass call panel.
  drum(stone,0,H/2+2,0,3.4,H-5)
  for(const a of [0,tau/3,2*tau/3]){
    drum('#d3c5b4',sin(a)*4.45,H/2+2,cos(a)*4.45,1.55,H-5)
  }
  box(glass,0,H/2,-3.45,2.6,H,1)
  for(const s of [-1,1]){
    box(cream,s*1.42,H/2,-3.94,.16,H,.16)
    box(glass,s*5.2,2.18,0,.3,4.36,10);block(s*5.2,0,.3,10)
    box(glass,s*3.46,2.18,-5,3.55,4.36,.3);block(s*3.46,-5,3.55,.3)
    box(iron,s*1.72,2.2,-5,.19,4.4,.4)
    box('#a79b8f',s*.64,1.62,-1.92,1.24,3.15,.13)
    for(let i=-4;i<=4;i++)box(cream,s*5.38,2,i,.13,4,.08)
  }
  box(iron,0,2,1.5,10,4,6.6);block(0,1.5,10,6.6)
  box(gold,1.6,1.4,-1.94,.23,.42,.1)
  drum(cream,0,4.36,0,8.6,.56)
  for(let i=0;i<12;i++)pole(gold,7*sin(tau*i/12),4,7*cos(tau*i/12),.15,.24)
  // A transparent, triangulated globe with 259 nodes. Hide upper shell on arrival
  // to allow a third-person orbit without cutting through the roof.
  drum(iron,0,H-1,0,16.2,1.92)
  drum(cream,0,H-.16,0,16.5,.32)
  drum(glass,0,H+6,0,16,11,crown)
  for(const h of [3,7,11])drum(cream,0,H+h,0,16.4,.64,crown)
  const counts=[1,9,16,21,27,34,43,34,27,21,16,9,1]
  let prev=[]
  counts.forEach((count,k)=>{
    const lat=Math.PI*(k/12-.5),ring=[]
    for(let i=0;i<count;i++){
      const a=tau*(i+.5*(k%2))/count,r=19*cos(lat)
      const p=[r*sin(a),H+4+19*sin(lat),r*cos(a)]
      ring.push(p)
      part('leaf',k%3?white:gold,...p,.4,.4,.4,0,crown)
      if(prev.length)for(let j=0;j<2;j++)rod(cream,p,prev[(Math.floor(i*prev.length/count)+j)%prev.length],.094,crown)
    }
    if(count>1)ring.forEach((p,i)=>rod(cream,p,ring[(i+1)%count],.115,crown))
    prev=ring
  })
  drum(glass,0,H+1.55,0,3.35,3.1)
  block(0,0,5.9,5.9,3.2,H)
  for(let i=0;i<48;i++){
    const a=tau*i/48,b=tau*(i+1)/48
    pole(iron,15.7*sin(a),H+.55,15.7*cos(a),.05,1.1)
    for(const y of [.24,1.1])rod(iron,[15.7*sin(a),H+y,15.7*cos(a)],[15.7*sin(b),H+y,15.7*cos(b)],.042)
    block(15.28*sin(a),15.28*cos(a),2.22,2.22,3,H)
  }
  for(const s of [-1,1])box(stone,s*.65,H+1.37,-3.36,1.24,2.74,.17)
  const street=()=>setBounds(-74,71,-145,22)
  street();setSpawn(0,-13,Math.PI)
  setGround((x,z,last)=>last>100?H:0)
  camera.far=Math.max(1400,camera.far);camera.updateProjectionMatrix()
  if(scene.fog?.isFogExp2)scene.fog.density=.0023
  else if(scene.fog){scene.fog.near=80;scene.fog.far=700}
  interact(0,-3.7,'Ride to the GeO-Deck',()=>{
    setBounds(-15,15,-15,15);crown.visible=false
    teleport(0,-6,.98,H);setView(5,.17,.98)
  },3.5)
  interact(0,-5,'Elevator · return to street',()=>{
    street();crown.visible=true;teleport(0,-6,0,0);setView(8,.39,0)
  },3.5,H)
  interact(11,-7,'Downtown · 470 feet up','The green outline belongs to Bank of America Plaza. Turn toward the cross-braced façade to find Renaissance Tower.',3,H)
  update(()=>{if(player.position.y<100&&!crown.visible){street();crown.visible=true}})
  // Houston Street at the eastern edge; Elm, Main and Commerce fan east.
  road(32,16,32,-149,8)
  for(const s of [-1,1]){
    const z=-88+s*16
    box('#8eaa68',-7,.019,z,43,.038,19)
    road(-68,-88,-22,-88+24*s,8);road(-22,-88+24*s,76,-88+24*s,8)
    box(cream,16,.08,z-4*s,9,.16,14);block(16,z-4*s,8.5,13.5,1)
    box('#65a5aa',16,.166,z-4*s,7.9,.05,13)
    for(let i=0;i<11;i++)box('#c4ddd2',14+4*rnd(),.198,z-10*s+s*i,1.4*rnd(),.016,.08)
    for(let i=0;i<=8;i++){
      const t=-.75+i*.1875,x=20+4*cos(t),zz=z-4*s+9*sin(t)
      box(cream,x,1.8,zz,.54,3.6,.54);block(x,zz,.54,.54)
      box(stone,x,.25,zz,.89,.5,.89);box(cream,x,3.74,zz,1,.45,2.1,t*.5)
    }
    for(let i=0;i<7;i++)tree(-26+i*5,-88+s*(18+rnd()*1.8),.7+rnd()*.4)
    bench(7,z);lamp(10,z);lamp(25,z)
    for(let i=0;i<7;i++)box(cream,27+i*1.6,.055,-88+s*5.9,.87,.04,2.6)
  }
  for(let i=0;i<9;i++){
    tree(i%2?10:-11,-10-i*5.4,.94)
    lamp(-5,-8-i*6);lamp(5,-8-i*6)
    box('#d0bba3',0,.004,-8-i*6,7,.028,5.89)
  }
  for(let i=0;i<3;i++){
    const z=-88+i*12-12
    box(iron,-64,5.3,z,14,1.5,12)
    for(const s of [-1,1]){box(stone,-64,2.4,z+s*5.6,14,4.8,.77);block(-64,z+s*5.6,14,.77)}
  }
  for(let i=0;i<2;i++)box(iron,-64+i*2,6.24,-88,.27,.42,176)
  // Brick warehouse with repeated sash windows and parapet.
  box('#984e39',12,12,-132,31,24,26);block(12,-132,31,26,25)
  for(let i=0;i<7;i++)for(let j=0;j<9;j++){
    const x=-1+3.25*j,y=1.9+i*3.35
    box('#3a4756',x,y,-118.94,1.86,2.1,.18)
    box(cream,x,y-1.08,-118.77,2.14,.16,.36)
    box(stone,x,y,-118.81,.09,2.1,.07)
  }
  box(cream,12,24,-132,32,.42,27)
  interact(8,-76,'Dealey Plaza','The paired pools sit beside Houston Street. Pause here, then follow the lawns west toward the triple underpass.',4)
  interact(2,-100,'November 22, 1963','President John F. Kennedy was assassinated here in Dealey Plaza. This walk is a place to pause and remember.',5)
  interact(0,-41,'North to Dealey Plaza','Continue between the lamps to the lawns. The reflecting pools and curved colonnades are on the right.',4)
  // Segmented mirror lapel pin, 18 gold hexagons on a dark backing.
  jewel.position.set(2.35,.19,-10)
  part('drum',iron,0,0,0,.55,.085,.55,0,jewel)
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(Math.max(Math.abs(i),Math.abs(j),Math.abs(i+j))<=2&&(i||j)){
    part('hex',(i+j)%2?gold:'#db9328',.189*(i+j*.5),.07,j*.164,.104,.055,.104,0,jewel)
  }
  jewel.rotation.x=.48
  collect(2.35,.19,-10,'webb','James Webb pin','A small piece of the Texas trip. Eighteen gold mirrors, small enough to fit in a pocket.')
  update((dt,t)=>{jewel.rotation.y+=dt*.42})
  for(const {kind,lit,parent,items} of batches.values()){
    const mat=lit?new T.MeshBasicMaterial():new T.MeshStandardMaterial({roughness:.8})
    const m=new T.InstancedMesh(geometry[kind],mat,items.length)
    items.forEach(([matrix,color],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,color)})
    m.receiveShadow=!lit;m.castShadow=!lit;parent.add(m)
  }
}

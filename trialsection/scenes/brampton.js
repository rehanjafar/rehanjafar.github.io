// A compressed walking map, not a survey. Main and Queen define local axes.
// References: Brampton Downtown Heritage Walking Tour, UDAwards2017 p.17,
// experiencebrampton.com/venue/garden-square/ (24 x 14 ft screen).
// The DQ-to-playground connection is a memory, not a claim of exact adjacency.
export default function build(ctx) {
  const {THREE:T,scene,block,interact,collect,setBounds,setSpawn,update,message}=ctx
  const cream=0xffe6bc, iron=0x293a41, brick=0xa6513b, wood=0xa46342, glass=0x476979
  const cube=new T.BoxGeometry(),orb=new T.DodecahedronGeometry(1),drum=new T.CylinderGeometry(1,1,1,8), roof=new T.CylinderGeometry(.08,1,1,8)
  const batches=new Map()
  function put(g,x,y,z,w,h,d,color,ry=0,rx=0){
    const q=new T.Object3D()
    q.position.set(x,y,z); q.scale.set(w,h,d); q.rotation.set(rx,ry,0); q.updateMatrix()
    if(!batches.has(g)) batches.set(g,[])
    batches.get(g).push([q.matrix,color])
  }
  const b=(...args)=>put(cube,...args),s=(...args)=>put(orb,...args),c=(...args)=>put(drum,...args)
  function sign(x,y,z,w,h,text,bg='#233643',fg='#fff0ce',ry=0){
    const a=document.createElement('canvas'); a.width=768; a.height=Math.round(768*h/w)
    const pen=a.getContext('2d'); pen.fillStyle=bg; pen.fillRect(0,0,a.width,a.height)
    pen.fillStyle=fg; pen.font='bold '+Math.round(a.height*.61)+'px sans-serif'
    pen.textAlign='center';pen.textBaseline='middle';pen.fillText(text,384,a.height*.54,703)
    const map=new T.CanvasTexture(a); map.colorSpace=T.SRGBColorSpace
    const obj=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
    obj.position.set(x,y,z);obj.rotation.y=ry;scene.add(obj)
  }
  function tree(x,z,i){
    const k=.8+.19*Math.sin(i*83)
    c(x,2,z,.23,4,.23,0x654431)
    for(let j=0;j<4;j++)s(x+1.3*Math.cos(j*2),4+j*.57,z+Math.sin(j*2)*1.5,2.6*k,2.3*k,2.5*k,[0x60884f,0x849947,0xb88039,0x476e51,0x8fae5c][(i+j)%5])
    block(x,z,.5,.5,3)
  }
  function lamp(x,z){
    c(x,1.65,z,.063,3.3,.063,iron); c(x,.25,z,.17,.5,.17,iron)
    s(x,3.47,z,.21,.34,.21,0xffc674);put(roof,x,3.84,z,.32,.27,.32,iron)
  }
  function bench(x,z){
    for(let i=0;i<4;i++)b(x,.48,z+i*.13,2,.07,.11,wood)
    for(let i=0;i<3;i++)b(x,.67+i*.13,z,2,.105,.07,wood)
    for(const dx of [-.8,.8])b(x+dx,.24,z+.2,.09,.48,.45,iron)
  }
  function building(x,z,w,d,h,color){
    b(x,h/2,z,w,h,d,color);block(x,z,w,d,h)
    b(x,h,z,w+.3,.32,d+.3,iron)
    for(let j=1.75;j<h-1;j+=3.2)for(let v=-w/2+1.45;v<w/2-.65;v+=2.7){
      b(x+v,j,z+d/2,1.48,1.95,.14,glass)
      b(x+v,j-.99,z+d/2,1.73,.14,.42,cream)
      b(x+v,j,z+d/2+.09,.07,1.9,.06,iron)
    }
  }
  setBounds(-32,108,-64,62);setSpawn(1,6)
  b(38,-.37,0,150,.6,138,0x94ad67)
  // Main Street, Queen Street East and a short crossing into the park
  b(-13,-.055,0,14,.045,138,0xd7c7b5); b(-13,-.032,0,9,.03,138,0x515763)
  b(38,-.015,12,150,.025,14,0xd7c7b5);b(38,0,12,150,.02,9,0x505764)
  for(let x=-32;x<108;x+=4)b(x,.017,12,2,.01,.11,0xffcc72)
  for(let z=-64;z<62;z+=4)if(Math.abs(z-12)>6)b(-13,-.009,z,.11,.01,2,0xffcc72)
  for(let i=-4;i<5;i++)b(2,.022,12+i,3,.012,.47,cream)
  for(let i=0;i<8;i++){
    building(-26,-56+i*15,11,13,7+i%3*3,[brick,0xc99569,0xb87257][i%3])
    lamp(-7,i*15-54);lamp(24+i*11,18)
    tree(22+i*11,56,i);tree(23+i*11,-61,8+i)
  }
  // Rose Theatre: curved brick tower, glazed atrium and striped cornices.
  b(5,-.04,-4,22,.09,18,0xc99b7b)
  for(let i=0;i<13;i++)b(5,.012,-12+i*1.36,22,.008,.04,0xe6c7a1)
  building(7,-18,25,12,10,brick)
  c(-3,6,-13,3,12,3,0xb45943);block(-3,-13,5.2,5.2,12)
  for(const y of [10.5,11.5,12])c(-3,y,-13,3.13,.25,3.13,iron)
  b(5,5,-11.5,10,10,1,glass);block(5,-11.5,10,1,10)
  for(let i=0;i<=10;i++)b(i,5,-10.94,.085,10,.1,0x93adb2)
  for(let y=0;y<=10;y+=2)b(5,y,-10.9,10,.075,.1,0xb5c4bd)
  b(5,3.34,-10,11,.26,3,iron)
  sign(5,3.9,-8.46,6,1,'T H E   R O S E','#863433')
  b(13,4,-10,7.67,4.64,.32,iron)
  for(const x of [10,16])b(x,1,-10,.25,2,.26,iron)
  sign(13,4,-9.81,7.3152,4.2672,'MOVIE NIGHT','#352746','#f9ab72')
  for(let i=0;i<3;i++){bench(12,-3+i*2.7);bench(-3,-5+i*3);lamp(-5,-5+i*4)}
  interact(12,-6,'Garden Square','Movie nights on a 24-foot screen outside the Rose. Cross Queen Street for Gage Park, or head east to the Dairy Queen.',4)
  sign(1,1.65,2,5,.62,'← MAIN    •    DQ & TENNIS →')
  for(const x of [-1,3])b(x,.7,2,.08,1.5,.08,iron)
  // Gage Park gates, octagonal bandstand and planted promenade
  b(2,-.035,38,4,.08,38,0xe3c297); b(3,-.04,44,37,.08,4,0xe3c297)
  for(const dir of [-1,1]){
    const x=2+dir*2.4
    b(x,1.5,21,.62,3,.62,cream);b(x,3,21,.82,.25,.82,cream);s(x,3.4,21,.29,.29,.29,cream)
    for(let j=1;j<=12;j++)b(x+dir*j*.31,.8,21,.12,1.6,.12,cream)
    b(x+dir*2,1.39,21,4,.16,.17,cream)
    for(let j=0;j<6;j++){tree(2+dir*(8+2*Math.sin(j*9)),25+j*6,j);lamp(2+dir*3.7,24+j*5)}
    for(let j=0;j<38;j++)s(2+dir*(2.5+.18*Math.sin(j)),.19,24+j*.36,.26,.26,.24,[0xc34441,0xffbd59,0xfb8763][j%3])
  }
  sign(2,3.1,21.36,4.5,.72,'GAGE PARK','#345447','#ffeccf',Math.PI)
  c(2,.27,44,4,.54,4,cream);block(2,44,7,7,.54)
  for(let i=0;i<8;i++){
    const a=(i+.5)*Math.PI/4
    c(2+Math.cos(a)*3.57,2.24,44+Math.sin(a)*3.57,.13,3.5,.13,cream)
    if(i!==6)for(const y of [.71,1.42])b(2+3.3*Math.cos(a-.393),y,44+3.3*Math.sin(a-.393),.13,.12,2.77,cream,.393-a)
  }
  c(2,4,44,4.55,.26,4.55,cream);put(roof,2,5.36,44,4.64,2.5,4.64,0x476064)
  c(2,6.6,44,.63,1,.63,cream);put(roof,2,7.46,44,.91,.95,.91,iron)
  for(let i=0;i<3;i++)b(2,.07+i*.12,39+i*.36,2.5,.15,.38,0xd0b99e)
  interact(2,37,'Gage Park','Manhunt with friends. The gazebo is the easiest place to meet back up.',3.8)
  // East of the square: Queen St storefront, high school and basketball
  for(let i=0;i<3;i++)building(24+i*8,-5,7.8,14,7+i%2*3,[0xc87a54,brick,0xc9a376][i])
  sign(24,3.3,2.13,6,.9,'COFFEE')
  b(50,-.036,-30,19,.08,69,0xcfbeac)
  b(59,-.015,-25,5,.06,61,0xc7b598)
  building(55,-50,35,13,8.4,0xc68556)
  b(55,2,-43,9,4,1.2,glass);b(55,3.6,-42.3,10,.36,2,cream)
  sign(55,4.48,-42.35,11,1.1,'CENTRAL PEEL S.S.','#184253')
  interact(55,-40,'Central Peel','Basketball with friends at lunch and after school.',4)
  b(77,-.024,-28,16,.1,27,0xcb8562)
  for(const z of [-39,-17]){
    b(77,1.91,z,.13,3.82,.13,iron); b(77,3.6,z,1.86,1.04,.15,cream)
    c(77,3.05,z+(z===-39?.41:-.41),.28,.08,.28,0xed582e)
    b(77,.039,z,14,.014,.08,cream)
  }
  for(const x of [70,84])b(x,.039,-28,.08,.014,22,cream)
  b(77,.039,-28,14,.014,.08,cream)
  for(let i=0;i<7;i++)tree(65,-40+i*6,i)
  building(49,-3,12,10,3.65,0xf1d59c)
  b(49,3.44,2.45,13,.62,1.5,0xdb3537)
  sign(49,3.46,3.23,5,.59,'DAIRY QUEEN','#bc2727')
  c(41.8,2.45,3,.13,4.9,.13,iron)
  sign(41.8,5,3,2,1.22,'DQ','#dc3131')
  bench(51,4)
  interact(46,4,'133 Queen Street East','The last day of high school with my calculus class. The park is across the road in this condensed version of the walk.',4)
  for(let i=-4;i<=4;i++)b(47,.025,12+i,3,.016,.48,cream)
  // Stylized pedestrian bridge and playground
  b(51,-.02,24,36,.08,4,0x6897a0)
  for(const x of [39,57])block(x,24,14,4,1)
  for(let i=0;i<18;i++)b(48,.06,21+i*.35,4,.1,.33,wood)
  for(const x of [46,50]){
    for(let i=0;i<5;i++)b(x,.6,21+i*1.52,.11,1.2,.11,iron)
    b(x,1.18,24,.12,.1,6.3,iron);block(x,24,.12,6.3,1.18)
  }
  b(48,-.02,38,4,.08,22,0xe2c08b)
  b(54,-.023,43,12,.08,3,0xe2c08b)
  b(38,-.04,36,12,.08,14,0xc69573)
  for(const x of [35,41])for(const dz of [-1,1])b(x,1.45,34+dz*.62,.14,3.2,.14,0xbc4632,0,-dz*.4)
  b(38,2.9,34,6.35,.18,.18,0x29678a)
  for(const x of [36.5,39.5]){
    for(const dx of [-.36,.36])b(x+dx,1.75,34,.035,2.24,.035,iron)
    b(x,.62,34,.85,.1,.41,iron)
  }
  b(38,1.4,38,1,.15,4,0xf1ad34,0,.63);bench(33,41)
  // Three outdoor courts; ITF regulation doubles markings in metres.
  b(80,-.02,32,45,.09,31,0x427864)
  for(const x of [65,80,95]){
    b(x,.035,32,10.97,.018,23.77,0x397d94)
    for(const dx of [-5.485,-4.115,4.115,5.485])b(x+dx,.055,32,.065,.018,23.77,cream)
    for(const dz of [-11.885,-6.4,6.4,11.885])b(x,.055,32+dz,Math.abs(dz)>7?11.03:8.23,.018,.065,cream)
    b(x,.055,32,.055,.018,12.8,cream)
    for(let j=1;j<9;j++)b(x,j*.105,32,12.75,.021,.03,iron)
    for(let j=-35;j<=35;j++)b(x+j*.18,.5,32,.025,.93,.03,iron)
    b(x,.98,32,12.75,.075,.06,cream);block(x,32,12.75,.09,1)
    for(const dx of [-6.38,6.38])c(x+dx,.55,32,.067,1.1,.067,iron)
    bench(x,49)
  }
  for(const z of [16.5,47.5]){
    for(let i=0;i<16;i++)c(57.5+3*i,1.4,z,.05,2.8,.05,iron)
    b(80,2.8,z,45,.075,.075,iron)
  }
  for(let i=0;i<9;i++){tree(26,21+i*4,i);tree(106,15+i*5,i)}
  const lime=0xdbea47
  s(52,.18,43,.18,.18,.18,lime)
  collect(52,.18,43,'brampton-ball','Tennis ball','Past the bridge, a playground and the courts. This is how I remember the walk from Dairy Queen.')
  const ball=new T.Mesh(new T.SphereGeometry(.17,12,8),new T.MeshBasicMaterial({color:lime}))
  scene.add(ball)
  let outbound=false,phase=0,hits=0,playing=false
  const reset=()=>{outbound=false;phase=0;ball.position.set(65,1,21)}
  reset()
  interact(65,44,'Return the serve',()=>{
    if(!playing){reset();playing=true;hits=0;return}
    if(phase<.84||phase>1.08){playing=false;reset();message('Early swing','Let the ball reach the baseline first.');return}
    outbound=true;hits++;phase=1.09
  },4)
  update(dt=>{
    if(!playing)return
    phase+=Math.min(dt,.085)*(.4+Math.min(hits,5)*.028)
    if(phase>2){phase-=2;outbound=false}
    if(phase>1.08&&phase<1.13&&!outbound){playing=false;reset();message('Rally over',hits+' returned. Swing again when the ball reaches your baseline.');return}
    const u=1-Math.abs(1-phase)
    ball.position.set(65,.82+1.65*Math.sin(u*Math.PI),21+22*u)
  })
  for(const [geometry,list] of batches){
    const mesh=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({roughness:.88,flatShading:true}),list.length)
    list.forEach(([m,tint],index)=>{mesh.setMatrixAt(index,m);mesh.setColorAt(index,new T.Color(tint))})
    mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)
  }
}


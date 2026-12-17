// A cutaway bedroom vignette, not a floor plan of the actual home.
export default function build({THREE:T,scene,block,collect,setSpawn,setView,setBounds,update}) {
  setBounds(-5.45,5.45,-4.4,4.4)
  setSpawn(0,2.1,0)
  setView(10,.71,.25)
  const cube=new T.BoxGeometry(), round=new T.SphereGeometry(1,12,8), palette=new Map()
  const wood=0xb7714c, oak=0xe7ab73, cream=0xffecc8, ink=0x243043, teal=0x37616a, red=0xc55143
  function shape(x,y,z,w,h,d,color,geo=cube) {
    if(!palette.has(color)) palette.set(color,new T.MeshStandardMaterial({color,roughness:.8}))
    const m=new T.Mesh(geo,palette.get(color))
    m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=m.receiveShadow=true;scene.add(m);return m
  }
  const b=shape
  b(0,-.26,0,12,.4,10,wood)
  for(let i=0;i<20;i++) b(0,-.033,-4.75+i*.5,12,.065,.49,[0xd79768,0xe0a173,0xd09261][i%3])
  b(-5.95,2,0,.15,4,10,0x84a19b)
  b(-5.8,.12,0,.15,.24,10,cream)
  // Open west-facing light well and sill, framed with staggered curtains.
  for(const [x,y,w,h] of [[-4.5,2,3,4],[3.5,2,5,4],[-1,.68,4,1.36],[-1,3.8,4,.4]]) b(x,y,-4.93,w,h,.15,0xf5d9b3)
  b(0,.12,-4.82,12,.24,.15,cream)
  b(-1,1.36,-4.75,4.38,.12,.52,oak)
  for(const x of [-3,-1,1]) b(x,2.48,-4.87,.09,2.22,.12,cream)
  b(-1,2.65,-4.87,4,.09,.12,cream)
  b(-1,3.74,-4.48,5,.065,.08,ink)
  for(let i=0;i<8;i++) b((i<4?-3.46:.83)+i%4*.22,2.15,-4.49+i%2*.09,.24,3.1,.13,i%2?0xb16044:0xd7805d)
  // Quilt and bolster
  block(-4.23,-1.56,2.75,5.68)
  b(-4.23,.31,-1.56,2.75,.56,5.68,wood)
  b(-4.23,1,-4.31,2.85,2,.16,oak)
  b(-4.23,.74,-1.56,2.68,.39,5.45,cream)
  b(-4.23,1.03,-3.47,1.07,.24,.62,0xfff6e5,round)
  b(-4.23,.92,-.72,2.78,.35,3.93,teal)
  for(let i=0;i<4;i++) b(-4.23,1.102,.35+i*.19,2.78,.02,.06,cream)
  b(-4.23,1.15,-2.5,2.79,.17,.51,0x609295)
  // Bedside tablet
  b(-2.19,.31,-1.55,1,.62,1.24,oak);block(-2.19,-1.55,1,1.24)
  b(-2.19,.67,-1.55,.77,.09,1.04,ink)
  b(-2.19,.72,-1.55,.68,.02,.85,0x6495b3)
  for(let i=0;i<4;i++) b(-2.34+i%2*.29,.74,-1.76+Math.floor(i/2)*.36,.24,.02,.29,[red,cream,0x8fcb9e,0xf9c84c][i])
  collect(-2.19,.78,-1.55,'ipad','Childhood iPad','Playing games with my brother.')
  // Workbench and metro diagram
  b(3.54,1.09,-3.65,4.1,.15,1.55,oak);block(3.54,-3.65,4.1,1.43)
  for(const x of [1.65,5.4]) for(const z of [-4.27,-3.04]) b(x,.52,z,.13,1.04,.13,wood)
  b(3.7,1.42,-4.03,.16,.5,.15,ink)
  b(3.7,2.02,-4.04,2.39,1.32,.15,ink)
  b(3.7,2.02,-3.95,2.22,1.14,.04,0x315366)
  for(let i=0;i<7;i++) b(3.12+i%3*.12,2.42-i*.119,-3.92,.4+i%4*.18,.044,.02,i%2?0x97cfc6:0xfbc185)
  b(3.69,1.21,-3.24,1.41,.08,.47,ink)
  for(let i=0;i<3;i++) b(3.69,1.26,-3.37+i*.13,1.28,.025,.07,0x779097)
  b(1.96,2.76,-4.78,1.25,1.82,.09,wood);b(1.96,2.76,-4.72,1.14,1.7,.04,cream)
  for(let i=0;i<3;i++) {
    const x=1.69+i*.27
    b(x,2.76,-4.68,.05,1.44,.02,[red,teal,0xe6aa36][i]).rotation.z=i===1?.42:0
    for(let j=0;j<4;j++) b(x+(i===1?(.51-j*.34)*.44:0),2.25+j*.34,-4.65,.055,.055,.035,ink,round)
  }
  b(2.14,.09,-2.99,.65,.17,.17,0x306bd8)
  b(2.53,.09,-2.99,.14,.18,.18,0xff6119)
  collect(2.23,.2,-2.99,'dart','Nerf dart','Given to me by a friend in university.')
  // A tea table and playing cards on a woven rug
  b(.83,.025,1.32,5.56,.045,4.59,red)
  b(.83,.056,1.32,5.27,.024,4.32,cream)
  b(.83,.078,1.32,5.08,.023,4.12,0xbf6654)
  for(const x of [2.1,3.54]) for(const z of [.55,1.61]) b(x,.34,z,.13,.61,.13,wood)
  b(2.82,.67,1.08,2,.18,1.59,oak);block(2.82,1.08,2,1.59)
  b(3.34,.86,1.09,.43,.2,.63,cream);b(3.34,.97,1.09,.38,.025,.56,teal)
  for(let i=0;i<3;i++){
    const x=2.24+i*.31,z=.95+i*.13
    b(x,.78+i*.024,z,.42,.03,.61,cream).rotation.y=i*.21
    b(x,.8+i*.024,z,.15,.015,.15,i===1?ink:red).rotation.y=.78
  }
  collect(2.77,.98,1.08,'cards','Playing cards','Family get-togethers.')
  for(const [x,z] of [[5,3.54],[-5,3.6]]) {
    block(x,z,1,1)
    b(x,.41,z,.83,.82,.83,red);b(x,.81,z,.97,.16,.97,wood)
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4
      const leaf=b(x+.34*Math.cos(a),1.25+i%3*.2,z+.34*Math.sin(a),.19,.7,.16,i%2?0x557854:0x88a367,round)
      leaf.rotation.set(.55*Math.sin(a),0,-.55*Math.cos(a))
    }
  }
  const glow=new T.PointLight(0xffbd77,4,6);glow.position.set(-1,2.5,-3.2);scene.add(glow)
  const cursor=b(3,1.56,-3.9,.13,.045,.02,cream)
  update((dt,time)=>{cursor.visible=Math.floor(time*2)%2===0})
}

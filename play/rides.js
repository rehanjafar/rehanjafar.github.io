function rides(p) {
  const tau=Math.PI*2, V=(...a)=>new THREE.Vector3(...a), up=V(0,1,0)
  const ice='#fff9e6', steel='#b5d6e5', ink='#163663', blue='#007ad0', aqua='#12cdd4'
  const gold='#ffbf07', lemon='#ffdf35', orange='#f87316', red='#f33235', pink='#ed2876'
  const sides=[-1,1], ring=(g,c,y,r,w)=>T(g,c,0,y,0,r,w).rotation.x=Math.PI/2
  // Bake each rigid assembly once. Preserve smooth normals and share the paint shader.
  const paint=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.43,metalness:.12})
  const bake=g=>{
    const xyz=[], normals=[], rgb=[], index=[]
    g.updateMatrixWorld(true)
    const inv=g.matrixWorld.clone().invert()
    g.traverse(m=>{
      if(!m.isMesh)return
      const mat=inv.clone().multiply(m.matrixWorld), nmat=new THREE.Matrix3().getNormalMatrix(mat)
      const geo=m.geometry, a=geo.attributes, v=V(), start=xyz.length/3
      const c=m.material.color
      for(let i=0;i<a.position.count;i++){
        v.fromBufferAttribute(a.position,i).applyMatrix4(mat).toArray(xyz,xyz.length)
        v.fromBufferAttribute(a.normal,i).applyNormalMatrix(nmat).toArray(normals,normals.length)
        rgb.push(c.r,c.g,c.b)
      }
      if(geo.index)for(const i of geo.index.array)index.push(i+start)
      else for(let i=0;i<a.position.count;i++)index.push(start+i)
    })
    const geom=new THREE.BufferGeometry()
    for(const [key,data] of [['position',xyz],['normal',normals],['color',rgb]])
      geom.setAttribute(key,new THREE.Float32BufferAttribute(data,3))
    geom.setIndex(index)
    const m=new THREE.Mesh(geom,paint)
    m.castShadow=m.receiveShadow=true
    g.clear().add(m)
  }
  const base=G(p,6,0,-8)
  base.rotation.y=.18
  const wheel=G(base,0,8.4,0), step=tau/20, R=6.8
  wheel.userData.dynamic=true
  const polar=(r,a,z)=>[r*Math.cos(a),r*Math.sin(a),z]
  const line=(g,c,a,b,r)=>L(g,c,a,b,r,8)
  // Twin rim trusses with staggered spokes and diagonal tension wires.
  for(const d of sides){
    const z=.69*d
    for(const [r,w,c] of [[R,.074,ice],[6.43,.046,steel],[5.74,.055,ice],[3.48,.043,ice],[1.34,.062,ice]])
      T(wheel,c,0,0,z,r,w)
    for(let i=0;i<20;i++){
      const a=i*step, b=a+step/2
      const spoke=(c,r,u,s,v,w)=>line(wheel,c,polar(r,u,z),polar(s,v,z),w)
      spoke(ice,.42,a,R,a,.069)
      spoke(steel,1.34,a,5.74,b,.023)
      spoke(steel,1.34,a+step,5.74,b,.023)
      spoke(ice,R,a,5.74,b,.037)
      spoke(ice,R,a+step,5.74,b,.037)
      spoke(ice,5.74,b,6.43,b,.035)
      if(d===1){
        const color=[red,orange,gold,pink,blue][i%5]
        line(wheel,color,polar(1.4,a,.76),polar(5.69,a,.76),.031)
        for(let j=0;j<8;j++) C(wheel,j%2?ice:lemon,...polar(1.64+j*.54,a,.794),.046,.046,.04,8).rotation.x=Math.PI/2
        C(wheel,color,...polar(R,a,.75),.135,.135,.12,16).rotation.x=Math.PI/2
        C(wheel,ice,...polar(R,a,.82),.065,.065,.04).rotation.x=Math.PI/2
        line(wheel,steel,polar(R,a,-.72),polar(R,a,.72),.072)
        line(wheel,ice,polar(5.74,b,-.7),polar(5.74,b,.7),.038)
      }
    }
  }
  bake(wheel)
  const cabins=[], models=[]
  for(let i=0;i<20;i++){
    const k=i%5, c=[red,lemon,blue,orange,pink][k]
    const g=G(wheel,...polar(R,i*step,0))
    g.userData.dynamic=true
    if(models[k])g.add(models[k].clone())
    else{
      // Flared enamel tubs, wraparound chrome rail and shallow umbrella roof.
      C(g,ink,0,-1.13,0,.426,.38,.09,24)
      C(g,c,0,-.91,0,.553,.413,.39,24)
      C(g,ice,0,-.804,0,.532,.51,.064,24)
      C(g,ink,0,-.718,0,.49,.49,.028,24)
      ring(g,c,-.712,.525,.046)
      ring(g,ice,-.59,.518,.024)
      for(let j=0;j<8;j++){
        let a=(j+.5)*tau/8
        line(g,ice,[.515*Math.cos(a),-.72,.515*Math.sin(a)],
          [.515*Math.cos(a),j%2?-.59:-.19,.515*Math.sin(a)],.021)
      }
      for(const d of sides)line(g,steel,[0,0,d*.56],[0,-.88,d*.56],.035)
      C(g,ice,0,-.204,0,.6,.6,.065,24)
      C(g,c,0,-.117,0,.164,.61,.138,24)
      C(g,gold,0,-.034,0,.095,.16,.05,16)
      bake(g)
      models[k]=g.children[0]
    }
    cabins.push(g)
  }
  for(const d of sides){
    const z=d*1.48
    for(const s of sides){
      const x=s*3.16
      B(base,ink,x,.23,z,.97,.46,.92,.085)
      B(base,blue,x,.53,z,.76,.2,.76,.04)
      line(base,ice,[x,.5,z],[0,8.4,d*.99],.205)
      line(base,steel,[x-s*.63,.5,z],[0,8.4,d*.99],.085)
      for(let j=1;j<9;j++){
        const u=j/10, v=u+.1
        line(base,steel,[x*(1-u),.5+7.9*u,z-d*.49*u],
          [(x-s*.63)*(1-v),.5+7.9*v,z-d*.49*v],.042)
      }
    }
    line(base,ice,[-2.48,2.2,d*1.37],[2.48,2.2,d*1.37],.105)
  }
  for(const [z,r,h,c] of [[0,.47,2.64,ink],[1.17,.93,.35,blue],[1.38,.82,.1,gold],[1.445,.735,.058,red]])
    C(base,c,0,8.4,z,r,r,h,48).rotation.x=Math.PI/2
  T(base,ice,0,8.4,1.48,.72,.036)
  txt(base,'PACIFIC',0,8.56,1.52,1.19,.37,red,ice)
  txt(base,'PARK',0,8.22,1.52,.92,.32,red,lemon)
  B(base,blue,0,.165,0,6.9,.33,3.54,.09)
  B(base,ice,0,.36,0,6.96,.06,3.56,.04)
  for(let i=-8;i<=8;i++)C(base,aqua,i*.4,.77,1.69,.026,.026,.73)
  for(const y of [.66,1.12])line(base,blue,[-3.23,y,1.69],[3.23,y,1.69],.041)
  txt(base,'PACIFIC WHEEL',0,.82,1.76,3.11,.54,ink,ice)

  // West Coaster. Descending 540 degree helix, low return hills and rear lift.
  const knots=[]
  for(let i=0;i<=24;i++){
    const a=i*tau/16
    knots.push(V(-7.45-3.32*Math.sin(a),7.65-5.52*i/24,-8.48-3.32*Math.cos(a)))
  }
  for(const a of [[-5.4,1.67,-4.82],[-2,3.24,-4.82],[1.8,1.88,-4.82],
    [5.7,1.49,-4.82],[8.6,1.69,-4.82],[11.4,3.09,-4.82],[13.48,3.83,-4.82]])knots.push(V(...a))
  for(let i=1;i<=8;i++){
    const a=i*tau/16
    knots.push(V(13.48+3.64*Math.sin(a),3.83+.75*Math.sin(a)-2.39*i/8,-8.48+3.66*Math.cos(a)))
  }
  for(const a of [[10,1.38,-12.14],[7,1.55,-12.14],[-4.7,7.25,-12.14]])
    knots.push(V(...a))
  const path=new THREE.CatmullRomCurve3(knots,true)
  path.arcLengthDivisions=2200
  const len=path.getLength(), wrap=u=>u-Math.floor(u)
  const tangent=u=>path.getTangentAt(wrap(u))
  const frame=u=>{
    const f=tangent(u), r=V().crossVectors(up,f).normalize()
    const curve=tangent(u+.009).sub(tangent(u-.009)).dot(r)
    r.applyAxisAngle(f,Math.max(-.61,Math.min(.61,-curve*1.15)))
    const y=V().crossVectors(f,r), o=path.getPointAt(wrap(u))
    return {o,r,y,f,at:(x,h)=>o.clone().addScaledVector(r,x).addScaledVector(y,h)}
  }
  const track=G(p)
  const N=Math.ceil(len/.48)
  const frames=Array.from({length:N},(_,i)=>frame(i/N))
  const rail=(x,h,w,c)=>{
    const curve=new THREE.CatmullRomCurve3(frames.map(a=>a.at(x,h)),true)
    const m=new THREE.Mesh(new THREE.TubeGeometry(curve,N*2,w,8,true),
      new THREE.MeshStandardMaterial({color:c,roughness:.39}))
    m.castShadow=m.receiveShadow=true
    track.add(m)
  }
  rail(0,-.29,.135,orange)
  for(const d of sides)rail(d*.36,0,.065,lemon)
  const ties=G(track)
  for(let i=0;i<N;i++){
    const {at}=frames[i]
    line(ties,gold,at(-.42,-.081).toArray(),at(.42,-.081).toArray(),.065)
    for(const d of sides)line(ties,gold,at(.34*d,-.08).toArray(),at(0,-.29).toArray(),.047)
  }
  bake(ties)
  // Stacked bends share columns on the outside of the spiral.
  const supports=G(track)
  const foot=(v,r)=>{
    C(supports,steel,v.x,.115,v.z,r+.11,r+.14,.23,10)
    C(supports,ink,v.x,.265,v.z,r+.047,r+.047,.09,12)
  }
  const post=(a,b,r=.116)=>{
    foot(a,r)
    line(supports,gold,a.toArray(),b.toArray(),r)
  }
  for(let i=0;i<16;i++){
    const a=i*tau/16, v=V(-Math.sin(a),0,-Math.cos(a))
    const pt=j=>knots[j].clone().addScaledVector(up,-.29)
    const top=pt(i).addScaledVector(v,.87)
    const low=top.clone().setY(.25)
    post(low,top,.135)
    for(let j=i;j<=24;j+=16){
      const b=pt(j), end=b.clone().addScaledVector(v,.87)
      line(supports,orange,b.toArray(),end.toArray(),.112)
      line(supports,gold,b.toArray(),end.clone().addScaledVector(up,-.89).toArray(),.08)
    }
    if(i<15){
      const next=pt(i+1).addScaledVector(V(-Math.sin(a+tau/16),0,-Math.cos(a+tau/16)),.87)
      line(supports,gold,top.toArray(),next.toArray(),.065)
      if(i%2===0)line(supports,gold,low.toArray(),next.toArray(),.057)
    }
  }
  let last
  for(let i=0;i<N;i+=5){
    const {o,at}=frames[i]
    if(o.x < -7.3)continue
    const high=at(0,-.32), low=high.clone().setY(.24)
    post(low,high)
    if(high.y>3.55){
      const alt=low.clone()
      alt.x+=o.z<-10?1.04:-1.04
      post(alt,high,.083)
      if(last && last.distanceTo(high)<4)line(supports,orange,last.toArray(),high.toArray(),.058)
      last=high
    }
  }
  bake(supports)
  const cars=[]
  for(let i=0;i<5;i++){
    const car=G(p), c=i===0?red:blue
    car.userData.dynamic=true
    B(car,ink,0,.14,0,.77,.16,.92,.045)
    B(car,c,0,.32,0,.88,.26,.99,.09)
    for(const d of sides){
      B(car,c,d*.414,.49,0,.088,.27,.95,.04)
      B(car,lemon,d*.459,.43,0,.018,.072,.84,.009)
      B(car,ink,d*.185,.62,-.28,.332,.52,.158,.07).rotation.x=-.14
      B(car,aqua,d*.185,.477,0,.33,.09,.37,.04)
      for(const s of sides)C(car,ink,d*.36,.092,s*.31,.087,.087,.112).rotation.z=Math.PI/2
      line(car,steel,[d*.34,.48,.31],[d*.34,.72,.14],.027)
    }
    line(car,gold,[-.36,.72,.14],[.36,.72,.14],.04)
    if(!i){
      B(car,red,0,.529,.36,.864,.31,.27,.097).rotation.x=-.28
      for(const d of sides)S(car,lemon,d*.237,.524,.501,.114,.061,.034)
    }
    bake(car)
    cars.push(car)
  }
  // Integrate speed over distance once so the train is deterministic at any time.
  const times=[0], samples=1200
  for(let i=0;i<samples;i++){
    const {o,f}=frame(i/samples)
    const speed=f.y>.25 && o.z<-11?2.65:Math.sqrt(13+11*(7.85-o.y))
    times.push(times[i]+len/samples/speed)
  }
  const update=t=>{
    const a=t*.143
    wheel.rotation.z=a
    for(const g of cabins)g.rotation.z=-a
    const time=(t+times[560])%times[samples]
    let lo=0, hi=samples
    while(hi-lo>1){
      const m=(hi+lo)>>1
      if(times[m]<=time)lo=m
      else hi=m
    }
    const u=(lo+(time-times[lo])/(times[hi]-times[lo]))/samples
    cars.forEach((car,i)=>{
      const {o,r,y,f}=frame(u-i*1.14/len)
      car.position.copy(o)
      car.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(r,y,f))
    })
  }
  p.userData.cabins=cabins;p.userData.cars=cars;update(0)
  anim(update)
}

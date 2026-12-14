function avatar(p, shirt, variant = 0) {
  const friend = !!shirt, ink = '#171820', tee = shirt || ink,
    skin = ['#e8aa80','#bf805f','#f2b98f','#995f48','#d79972'][variant%5],
    hair = ['#14131a','#302128','#1c1922','#392725'][variant%4],
    denim = ['#456fa5','#354863','#6386a4','#414763'][variant%4],
    seam = '#7396bc', white = '#fffdf5', pi = Math.PI,
    {sin,cos,sqrt,atan2} = Math, sides = [-1,1],
    hip = G(p), body = G(hip), head = G(body,0,.605,.016);
  // Horizontal elliptical sections, bottom to top. Offset each ring for folds and curves.
  const form = (parent,color,rows,n=16) => {
    const pos=[], idx=[];
    rows.forEach(([y,w,d,z=0,x=0],j)=>{
      for(let i=0;i<n;i++){
        const a=i*2*pi/n,k=j*n+i,l=j*n+(i+1)%n;
        pos.push(x+w*cos(a),y,z+d*sin(a));
        if(j) idx.push(k-n,k,l,l,l-n,k-n);
        if(i>0 && i<n-1) j===0 ? idx.push(0,i,i+1) :
          j===rows.length-1 && idx.push(j*n,k+1,k);
      }
    });
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geo.setIndex(idx); geo.computeVertexNormals();
    const mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color,roughness:.81}));
    mesh.castShadow=true; parent.add(mesh); return mesh;
  };
  S(hip,denim,0,.005,0,.194,.122,.132);
  form(body,tee,[[-.045,.192,.138],[-.039,.221,.157],[-.018,.225,.16],
    [.003,.219,.155],[.057,.226,.161,.005],[.19,.207,.144],[.345,.224,.147,.006],
    [.411,.242,.136],[.455,.213,.112],[.494,.095,.091],[.495,.07,.07]],24);
  C(body,skin,0,.535,.006,.078,.072,.132,20);
  T(body,tee,0,.493,0,.091,.013).rotation.x=pi/2;
  // Jaw, cheeks and swept fringe
  form(head,skin,[[-.066,.038,.054,.061],[-.054,.082,.094,.04],
    [-.014,.121,.123,.02],[.049,.144,.143,.008],[.136,.146,.145],
    [.194,.126,.131],[.233,.08,.088],[.245,.023,.03]],24);
  S(head,skin,0,.021,.147,.023,.021,.019);
  S(head,'#874f42',0,-.013,.139,.029,.004,.005);
  S(head,hair,0,.154,-.036,.161,.143,.149);
  const locks=friend && variant%2 ? 7 : 10;
  for(let i=0;i<locks;i++){
    const a=i*2*pi/locks, x=.112*cos(a), z=.104*sin(a);
    const lock=form(head,hair,[[.105+.024*cos(3*a),.008,.009,z*1.47,x*1.31],
      [.168,.054,.052,z*1.19,x*1.07],[.226,.071,.068,z,x],
      [.272+.013*sin(3*a),.057,.055,z*.78,x*.85+.022],
      [.302+.015*cos(4*a),.021,.023,z*.6,x*.64+.052],
      [.305+.015*cos(4*a),.003,.004,z*.56,x*.62+.075]],10);
    if(friend && variant%2) lock.scale.y=.89;
  }
  S(head,hair,0,.239,0,.141,.072,.135);
  const limbs=sides.map(s=>{
    S(head,skin,s*.141,.038,0,.027,.042,.027);
    S(head,hair,s*.137,.111,.031,.021,.05,.052);
    S(head,'#291e22',s*.056,.047,.141,.012,.02,.008);
    S(head,white,s*.056+.003,.054,.148,.0036,.004,.002);
    S(head,hair,s*.057,.087,.141,.033,.008,.006).rotation.z=-s*.105;
    if(friend && variant%3===1){
      T(head,ink,s*.058,.047,.151,.042,.005);
      if(s>0) B(head,ink,0,.054,.155,.035,.007,.006);
    }
    const upper=G(p), lower=G(p), foot=G(p), arm=G(p), fore=G(p), hand=G(p);
    form(upper,denim,[[-.462,.068,.076],[-.43,.1,.108],[-.391,.104,.115,.005],
      [-.358,.097,.111],[-.296,.104,.119],[-.112,.111,.132],[-.04,.108,.125],[.035,.083,.094]]);
    form(lower,denim,[[-.416,.081,.085],[-.403,.098,.105],[-.376,.102,.108,.006],
      [-.36,.094,.099],[-.32,.106,.112,-.009],[-.292,.095,.102],
      [-.18,.099,.111,-.013],[-.074,.096,.106],[-.038,.105,.115,.003],
      [.009,.102,.105],[.058,.083,.08],[.084,.037,.037]]);
    L(upper,seam,[s*.109,-.102,0],[s*.099,-.379,0],.003);
    L(lower,seam,[s*.097,-.066,0],[s*.1,-.319,-.008],.003);
    B(foot,'#e4e6e5',0,-.073,.057,.153,.048,.295,.022);
    B(foot,white,0,-.04,.055,.148,.083,.28,.038);
    S(foot,white,0,-.002,.003,.076,.074,.097);
    for(let i=0;i<3;i++)
      B(foot,'#d2dae1',0,.022-i*.009,.079+i*.02,.08,.01,.012,.004);
    form(arm,skin,[[-.335,.032,.033],[-.312,.053,.055],[-.263,.053,.054],[-.135,.068,.068]]);
    form(arm,tee,[[-.248,.09,.092],[-.243,.101,.101],[-.229,.102,.102],
      [-.22,.098,.099],[-.07,.103,.112],[-.002,.096,.106],[.045,.073,.08],[.062,.031,.033]]);
    form(fore,skin,[[-.275,.036,.038],[-.221,.039,.041],[-.116,.054,.055],
      [-.067,.058,.06],[.003,.053,.054],[.032,.037,.039],[.045,.016,.017]]);
    S(hand,skin,0,-.028,0,.044,.069,.05);
    S(hand,skin,-s*.033,-.018,.028,.022,.039,.022);
    if(s<0) {
      C(fore,ink,0,-.233,0,.045,.044,.034,16);
      B(fore,'#394654',-.043,-.233,0,.016,.049,.044,.007);
    }
    return {s,upper,lower,foot,arm,fore,hand};
  });
  const bike=friend?null:G(p), wheels=[], pedals=[];
  let crank;
  if(bike){
    const blue='#1674e8', light='#45c4ff', metal='#abbccc', dark='#26313e',
      hub=(g,c,x,y,z,r,w)=>{const m=C(g,c,x,y,z,r,r,w,20);m.rotation.z=pi/2;return m},
      ring=(g,c,x,y,z,r,w)=>{const m=T(g,c,x,y,z,r,w);m.rotation.y=pi/2;return m},
      tube=(a,b,r=.022,c=blue)=>L(bike,c,a,b,r,12),
      rear=[0,.35,-.52], front=[0,.35,.52], bb=[0,.319,0],
      seat=[0,.812,-.133], top=[0,.821,.346], fork=[0,.684,.39];
    for(const [,y,z] of [rear,front]){
      const wheel=G(bike,0,y,z);
      wheels.push(wheel);
      ring(wheel,'#191f28',0,0,0,.327,.023);
      ring(wheel,metal,0,0,0,.303,.009);
      hub(wheel,dark,0,0,0,.032,.133);
      ring(wheel,metal,-.047,0,0,.078,.008);
      for(let i=0;i<20;i++){
        const a=i*pi/10;
        L(wheel,metal,[i%2?.034:-.034,0,0],[0,.302*cos(a),.302*sin(a)],.0025,5);
      }
      B(wheel,'#ffb542',0,.247,0,.016,.029,.076,.007);
    }
    tube(bb,seat,.028); tube(seat,top,.024); tube(bb,fork,.038);
    tube([0,.659,.398],[0,.856,.334],.032);
    tube([0,.378,.063],[0,.418,.106],.039,light);
    tube(seat,[0,.931,-.166],.018,dark);
    S(bike,ink,0,.921,-.193,.095,.036,.113);
    S(bike,ink,0,.918,-.091,.043,.025,.103);
    tube(top,[0,1.016,.286],.016,dark);
    tube([0,1.016,.286],[0,1.04,.399],.019,dark);
    hub(bike,metal,0,1.04,.399,.014,.575);
    crank=G(bike,0,.319,0);
    hub(bike,dark,0,.319,0,.036,.218);
    ring(bike,dark,.09,.319,0,.099,.012);
    hub(bike,metal,.09,.35,-.52,.052,.018);
    for(const s of sides){
      const axle=[s*.063,.35,-.52];
      tube(axle,[s*.061,.319,0],.014);
      tube(axle,seat,.013);
      tube(fork,[s*.062,.35,.52],.019);
      tube([s*.23,1.04,.402],[s*.157,1.001,.481],.008,dark);
      hub(bike,ink,s*.243,1.04,.399,.023,.135);
      tube([.091,.319+s*.099,0],[.091,.35+s*.052,-.52],.006,dark);
      L(crank,metal,[s*.111,0,0],[s*.111,s*.17,0],.016);
      const pedal=G(crank,s*.155,s*.17,0);
      B(pedal,dark,0,0,0,.114,.026,.091,.007);
      pedals.push(pedal);
    }
  }
  // Aim a local -Y bone between two joints. Solve in a vertical plane
  // with a sideways offset shared by the two segments.
  const aim=(node,x,y,z,u,v,w,len)=>{
    const dx=u-x,dy=v-y,dz=w-z;
    node.position.set(x,y,z);
    node.rotation.set(atan2(-dz,-dy),0,atan2(dx,Math.hypot(dy,dz)));
    node.scale.y=Math.hypot(dx,dy,dz)/len;
  };
  const bend=(a,b,x,y,z,u,v,w,r,h,sign)=>{
    const dx=u-x,dy=v-y,dz=w-z,d2=dx*dx+dy*dy+dz*dz;
    const f=.5+(r*r-h*h)/(2*d2),
      k=sign*sqrt(Math.max(0,r*r-f*f*d2)/(dy*dy+dz*dz));
    const X=x+dx*f,Y=y+dy*f+dz*k,Z=z+dz*f-dy*k;
    aim(a,x,y,z,X,Y,Z,r); aim(b,X,Y,Z,u,v,w,h);
  };
  const shoulder=new THREE.Vector3();
  let last,phase=0,roll=0,turn=0;
  const pose=(t,speed=0,biking=false,heading=0)=>{
    p.rotation.y=heading;
    const dt=last===undefined?0:Math.max(0,Math.min(.25,t-last));
    last=t;
    if(bike) bike.visible=!!biking;
    const walk=biking?0:Math.min(1,speed/.95), run=biking?0:Math.min(1,Math.max(0,(speed-2)/3));
    if(biking){
      roll+=speed*dt/.35;
      turn+=speed*dt/.87;
      for(const w of wheels) w.rotation.x=roll;
      crank.rotation.x=turn;
      for(const pedal of pedals) pedal.rotation.x=-turn;
    } else if(speed>0) phase+=dt*2*pi*Math.min(1.68,.57+.255*speed);
    const stride=cos(phase)*walk, transfer=sin(phase)*walk,
      bounce=-.023*walk*cos(2*phase), lean=biking?.53:.035+.065*walk+.16*run,
      y=biking?1.038:.881+bounce-.046*run,
      z=biking?-.16:0, sway=biking?.008*sin(turn):.026*transfer;
    hip.position.set(sway,y,z);
    body.rotation.set(lean,.129*stride, -.04*transfer+.009*sin(t*1.7));
    body.scale.y=1+.005*sin(t*2.8+variant);
    head.rotation.set(-lean*.85+.018*walk*sin(2*phase),-.103*stride+.041*sin(t*.84+variant),.025*transfer);
    for(const {s,upper,lower,foot,arm,fore,hand} of limbs){
      let ax,ay,az,pitch;
      if(biking){
        pitch=.095+.11*s*cos(turn);
        ax=s*.155;
        ay=.332+s*.17*cos(turn)+.097*cos(pitch)+.075*sin(pitch);
        az=s*.17*sin(turn)+.097*sin(pitch)-.075*cos(pitch);
      } else {
        const swing=Math.max(0,-s*transfer),reach=s*stride;
        pitch=swing*(.26-.53*reach)+.25*run*swing;
        ax=s*(.112+.019*(1-walk));
        ay=.097+.105*swing+.143*run*swing+.10*pitch;
        az=.012+reach*(.312+.094*run)-.12*run*swing+(friend?.055*s*sin(variant+1):0);
      }
      foot.position.set(ax,ay,az);
      foot.rotation.set(pitch,biking?0:s*.104,0);
      bend(upper,lower,sway+s*(biking?.14:.105),y,z,ax,ay,az,.419,.414,1);
      shoulder.set(s*.226,.407*body.scale.y,0).applyEuler(body.rotation).add(hip.position);
      const {x:X,y:Y,z:Z}=shoulder;
      if(biking){
        hand.position.set(s*.246,1.071,.396);
        hand.rotation.x=.18;
        bend(arm,fore,X,Y,Z,hand.position.x,1.071,.396,.31,.27,-1);
      } else {
        const a=-s*walk*cos(phase-.14)*(.45+.29*run)-.135,
          b=a+.29+.18*walk+.9*run+.068*s*transfer+(friend?.22*(1+sin(variant*s)):0),
          ex=X+s*.054,ey=Y-.306*cos(a),ez=Z+.306*sin(a);
        aim(arm,X,Y,Z,ex,ey,ez,.31);
        const hx=ex+s*.009,hy=ey-.27*cos(b),hz=ez+.27*sin(b);
        aim(fore,ex,ey,ez,hx,hy,hz,.27);
        hand.position.set(hx,hy,hz);
        hand.rotation.x=-b*.83;
      }
    }
  };
  // Bake the fixed detail on each moving part into one indexed, vertex-colored mesh.
  const finish=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.81});
  const bake=(group,deep=false)=>{
    const positions=[],normals=[],colors=[],indices=[],parts=[];
    const point=new THREE.Vector3(),normal=new THREE.Matrix3();
    const collect=(o,parentMatrix)=>{
      o.updateMatrix();
      const matrix=parentMatrix.clone().multiply(o.matrix);
      if(!o.isMesh){
        if(deep) o.children.forEach(child=>collect(child,matrix));
        return;
      }
      const {attributes:{position,normal:N},index}=o.geometry;
      const offset=positions.length/3,c=o.material.color;
      normal.getNormalMatrix(matrix);
      for(let i=0;i<position.count;i++){
        point.fromBufferAttribute(position,i).applyMatrix4(matrix);
        positions.push(point.x,point.y,point.z);
        point.fromBufferAttribute(N,i).applyNormalMatrix(normal);
        normals.push(point.x,point.y,point.z);
        colors.push(c.r,c.g,c.b);
      }
      for(let i=0;i<(index?index.count:position.count);i++)
        indices.push(offset+(index?index.getX(i):i));
      parts.push(o);
    };
    group.children.forEach(o=>collect(o,new THREE.Matrix4()));
    parts.forEach(o=>o.removeFromParent());
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    g.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
    g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    g.setIndex(indices);
    const m=new THREE.Mesh(g,finish);
    m.castShadow=m.receiveShadow=true;
    group.add(m);
  };
  if(friend){
    pose(variant,0,false,p.rotation.y);
    bake(p,true);
    return;
  }
  for(const node of [hip,body,head,bike,crank,...pedals,...wheels,
      ...limbs.flatMap(({upper,lower,foot,arm,fore,hand})=>[upper,lower,foot,arm,fore,hand])]){
    node.userData.dynamic=true;
    bake(node);
  }
  const hood=G(body);p.userData.hood=hood;hood.visible=false
  form(hood,'#51758c',[[-.06,.237,.18],[.29,.244,.169],[.414,.265,.172],[.48,.166,.138]])
  S(hood,'#51758c',0,.444,-.118,.213,.146,.141)
  for(let i of [-1,1])L(hood,'#fcf6db',[i*.07,.445,.129],[i*.06,.29,.18],.009)
  p.userData.seated=G(scene,-31,.5,5)
  let sit=p.userData.seated;sit.visible=false
  S(sit,skin,0,.7,0,.14,.17,.14);S(sit,hair,0,.77,-.032,.156,.149,.148)
  S(sit,'#51758c',0,.29,0,.237,.36,.182)
  for(let i of [-1,1]){L(sit,denim,[i*.11,.04,0],[i*.12,.05,.4],.095);L(sit,denim,[i*.12,.05,.4],[i*.12,-.39,.46],.088);S(sit,white,i*.12,-.4,.51,.097,.075,.17);L(sit,'#51758c',[i*.19,.425,0],[i*.2,.13,.235],.068)}
  pose(0,0,false,p.rotation.y);
  last=undefined;
  return pose;
}

function npc(p,x,z,angle,shirtColor) {
  const root=G(p,x,0,z);
  const variant=1+Math.floor(Math.abs(Math.sin(12.9898*x+78.233*z)*43758.5453))%19;
  root.rotation.y=angle;
  avatar(root,shirtColor || '#b65741',variant);
  return root;
}

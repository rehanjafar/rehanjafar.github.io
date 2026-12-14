function park(p) {
  const g=G(p), pi=Math.PI, sin=Math.sin, cos=Math.cos, V=THREE.Vector3,
    milk='#fff2d4', red='#b63943', ruby='#832f43', iron='#244753',
    gold='#ffbd42', aqua='#119995', blue='#236993', wood='#bc7146',
    lime='#8fc764', pink='#f56254', sand='#edcca0', sides=[-1,1];
  const mesh=(q,geo,color)=>{
    const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color,side:THREE.DoubleSide}));
    q.add(m); m.castShadow=m.receiveShadow=true; return m;
  };
  const curve=a=>new THREE.CatmullRomCurve3(a.map(v=>new V(...v)));
  const pipe=(q,c,a,r)=>mesh(q,new THREE.TubeGeometry(curve(a),24,r,8,false),c);
  // Broad ruled strips, with edges sampled on the same section as the deck.
  const strip=(q,c,a,b,n=32)=>{
    const pos=[],idx=[];
    for(let i=0;i<=n;i++){
      pos.push(...a(i/n),...b(i/n));
      let j=2*i;
      if(i) idx.push(j-2,j-1,j,j,j-1,j+1);
    }
    let geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geo.setIndex(idx); geo.computeVertexNormals();
    return mesh(q,geo,c);
  };
  B(g,'#92c86b',-14.5,0,12.5,21,.08,17,.04);
  const walk=(points,w,y)=>{
    let path=curve(points.map(([x,z])=>[x,y,z]));
    const edge=(d,h)=>t=>{
      let v=path.getPoint(t),u=path.getTangent(t);
      return [v.x+d*u.z,y+h,Math.max(4,Math.min(21,v.z-d*u.x))];
    };
    strip(g,'#cb996f',edge(-w-.09,0),edge(w+.09,0)).castShadow=false;
    strip(g,sand,edge(-w,.006),edge(w,.006)).castShadow=false;
  };
  walk([[-15.6,4],[-15.5,9],[-16,14],[-15.8,18.3],[-15,21]],.83,.061);
  walk([[-24,13.8],[-20.7,12.6],[-15.6,11.5],[-10,11],[-4,11.5]],.72,.073);
  walk([[-20.7,10],[-20.7,12.7]],1,.084);
  walk([[-24.7,19],[-20,19.8],[-16,19],[-11,19.9],[-4,19.4]],.68,.09);
  const bed=(x,z,rx,rz,n)=>{
    let q=G(g,x,.05,z);
    for(let [r,y,c] of [[1,.09,'#d79167'],[.9,.16,'#804d3e']])
      C(q,c,0,y,0,r,r,.17,32).scale.multiply(new V(rx,1,rz));
    for(let i=0;i<n;i++){
      let a=i*2.4,r=.77*Math.sqrt((i+.5)/n),u=rx*r*cos(a),v=rz*r*sin(a);
      S(q,i%2?'#438954':'#5ba550',u,.32,v,.31,.21,.29);
      let f=G(q,u,.51+.08*sin(i*12),v);
      f.rotation.set(.35*cos(a),a,.4*sin(a));
      for(let j=0;j<5;j++)
        S(f,[pink,'#ffdae2',gold,'#ab69cb'][i%4],.09*cos(j*1.257),0,.09*sin(j*1.257),.084,.066,.084);
      S(f,gold,0,.055,0,.066,.056,.066);
    }
    hit(x,z,rx*1.6,rz*1.6);
  };
  bed(-19.5,4.98,2.55,.8,24); bed(-23.65,11.9,1,.9,10);
  bed(-18.35,14.7,1.28,.74,12); bed(-5.15,16,.87,2.45,20);
  bed(-13.15,5.1,1.16,.84,11);
  for(let x of [-18.4,-16.9]) B(g,iron,x,.76,5.85,.09,1.5,.09,.02);
  txt(g,'GAGE PARK',-17.65,1.27,5.92,2.08,.54,iron,milk);
  hit(-17.65,5.85,1.95,.2);

  // Octagonal bandstand with open bays, turned posts and a vented lantern.
  const h=G(g,-20.7,0,8.95),oct=(c,y,r,b,d)=>C(h,c,0,y,0,r,b,d,8).rotation.y=pi/8;
  oct('#af7356',.19,2.69,2.72,.32);oct(milk,.39,2.76,2.76,.14);
  oct(wood,.48,2.66,2.66,.05);
  hit(-20.7,8.95,4.9,4.9);
  for(let i=0;i<3;i++) B(h,wood,0,.11+i*.074,2.94-i*.24,1.75,.15+i*.15,.38,.034);
  for(let i=0;i<8;i++){
    let q=G(h);q.rotation.y=i*pi/4;
    let post=G(q,.92,0,2.22);
    C(post,milk,0,1.94,0,.084,.108,2.94,12);
    B(post,milk,0,.89,0,.25,.84,.25,.024);
    for(let y of [.58,1.25,1.36,2.98,3.14,3.28])
      C(post,y===1.36?gold:milk,0,y,0,.165,.165,.085,8);
    if(i%4){
      for(let j=-4;j<=4;j++) B(q,milk,j*.19,.946,2.22,.055,.72,.055,.012);
      for(let y of [.61,1.32]) B(q,y>1?red:milk,0,y,2.22,1.84,.095,.14,.022);
    }
    for(let d of sides){
      L(q,milk,[d*.86,2.64,2.22],[d*.25,3.27,2.22],.062);
      T(q,milk,d*.69,3.09,2.22,.132,.029);
    }
    B(q,milk,0,3.34,2.22,2,.21,.24,.03);
    for(let j=-5;j<=5;j++) S(q,milk,j*.199,3.34,2.58,.106,.16,.075);
    let rib=G(q);rib.rotation.y=pi/8;
    L(rib,ruby,[0,3.56,2.96],[0,4.68,.7],.04);
    C(q,milk,0,4.98,.55,.046,.053,.62);
  }
  oct(milk,3.45,2.93,2.93,.15);oct(ruby,3.56,3,3,.11);
  oct(red,4.14,.68,3,1.08);oct(milk,4.69,.79,.79,.11);
  oct(iron,4.97,.48,.48,.51);oct(milk,5.25,.77,.77,.1);
  oct(red,5.61,.065,.91,.66);
  C(h,iron,0,6,0,.038,.038,.52);S(h,gold,0,6.26,0,.113,.15,.113);

  // Rubber islands and gently out-of-phase swing seats.
  const pad=(x,z,w,d,c)=>B(g,c,x,.072,z,w,.11,d,.055);
  pad(-9,7.35,8,4.9,'#62b7ae');
  const sw=G(g,-9,.13,7.35);
  for(let x of [-3,0,3]){
    for(let d of sides){
      L(sw,aqua,[x,0,d*1.25],[x,3,0],.098,12);
      C(sw,iron,x,.1,d*1.25,.14,.16,.2);
    }
    L(sw,gold,[x,1,-.84],[x,1,.84],.069);
    S(sw,pink,x,3,0,.18,.18,.18);
    hit(x-9,7.35,.25,2.55);
  }
  L(sw,gold,[-3.22,3,0],[3.22,3,0],.113,16);
  for(let d of sides){
    let q=G(sw,d*1.5,2.94,0);q.userData.dynamic=true;
    for(let k of sides){
      T(sw,iron,d*1.5+k*.45,2.96,0,.14,.036).rotation.y=pi/2;
      L(q,iron,[k*.45,0,0],[k*.38,-2.35,0],.024);
    }
    B(q,d>0?pink:gold,0,-2.35,0,.9,.12,.45,.057);
    anim(t=>q.rotation.x=.16*sin(1.94*t+d*1.2));
    hit(-9+d*1.5,7.35,.92,.68);
  }

  pad(-10.25,15.58,8.15,6.45,'#e39470');
  for(let d of sides){
    let x=-10.3+d*1.96,q=G(g,x,0,14.25),y=d<0?1.85:1.52,c=d<0?aqua:blue;
    for(let a of sides) for(let b of sides){
      C(q,c,a*.88,1.85,b*.88,.091,.091,3.55);
      C(q,gold,a*.88,.26,b*.88,.14,.14,.31);
    }
    B(q,wood,0,y-.09,0,1.94,.18,1.94,.05);
    C(q,c,0,4.08,0,.076,1.76,1.07,4).rotation.y=pi/4;
    B(q,gold,0,3.54,0,2.42,.14,2.42,.06);
    S(q,gold,0,4.65,0,.123,.165,.123);
    B(q,gold,d*.88,y+.52,0,.12,1.06,1.67,.055);
    T(q,milk,d*.962,y+.58,0,.31,.058).rotation.y=pi/2;
    S(q,blue,d*.96,y+.58,0,.13,.29,.29);
    for(let a of sides){
      L(q,c,[a*.61,.15,-1.85],[a*.61,y+.55,-.6],.064);
      for(let z of [.84,-.85]) B(q,c,a*.71,y+.45,z,.28,.9,.11,.04);
    }
    for(let i=1;i<=6;i++) B(q,gold,0,.1+i*(y-.1)/6,-1.85+i*.17,1.22,.092,.25,.036);
    hit(x,13.76,1.94,2.92);
    let path=curve([[0,y,.83],[0,y-.07,1.24],[d*.21,y*.56,2.34],[d*.43,.4,3.35],[d*.46,.35,3.93]]);
    const lip=k=>t=>{let v=path.getPoint(t);return [v.x+k*.48,v.y,v.z]};
    strip(q,d>0?gold:pink,lip(-1),lip(1));
    for(let a of sides)pipe(q,d>0?'#ffa536':red,Array.from({length:9},(_,i)=>lip(a)(i/8)),.102);
    hit(x+d*.25,16.67,1.36,3.22);
  }
  for(let i=0;i<=10;i++){
    let x=-11.32+i*.204,y=1.85-.033*i-.23*sin(i*pi/10);
    B(g,wood,x,y-.06,14.25,.19,.12,1.38,.024);
    for(let d of sides)L(g,milk,[x,y,14.25+d*.66],[x,y+.84,14.25+d*.66],.031);
  }
  for(let d of sides)pipe(g,iron,[[-11.35,2.71,14.25+d*.66],[-10.3,2.29,14.25+d*.66],[-9.25,2.38,14.25+d*.66]],.05);
  // Open-ended hiding tunnel with raised hoops.
  let tunnel=G(g,-21.5,.05,16.46);
  const arch=x=>t=>[x,1.64*sin(t*pi),1.32*cos(t*pi)];
  for(let i=0;i<8;i++){
    let x=i*.5-2;
    strip(tunnel,[aqua,blue,lime,gold][i%4],arch(x),arch(x+.5));
  }
  for(let x of [-2,0,2])pipe(tunnel,milk,Array.from({length:13},(_,i)=>arch(x)(i/12)),.087);
  for(let d of sides)hit(-21.5,16.46+d*1.29,4.15,.18);

  // Doubles court, with run-off beyond the painted lines.
  const court=G(g,16,0,13),chalk='#fffdf4';
  B(court,'#388e79',0,.005,0,18,.07,10);
  B(court,'#337db0',0,.044,0,14,.012,6.5);
  const line=(x,z,w,d)=>B(court,chalk,x,.054,z,w,.008,d).castShadow=false;
  for(let s of sides){
    line(7*s,0,.074,6.55); line(6.89*s,0,.17,.049);
    line(3.77*s,0,.05,4.9);
    for(let z of [2.44,3.25])line(0,s*z,13.92,.05);
  }
  line(0,0,7.5,.049);
  // One wire buffer per fence run. Clip diagonals to the rectangular frame.
  const wires=(q,w,h,step,diamond)=>{
    let a=[];
    for(let d of sides)for(let i=0;i*step<=w+(diamond?h:0);i++){
      let u=i*step;
      if(diamond){
        let lo=Math.max(0,u-w),hi=Math.min(h,u);
        a.push(d*(u-lo-w/2),lo,0,d*(u-hi-w/2),hi,0);
      }else if(d>0)a.push(u-w/2,0,0,u-w/2,h,0);
      else if(u<h)a.push(-w/2,u,0,w/2,u,0);
    }
    if(!diamond)for(let i=0;i<a.length;i+=3)a[i+1]*=1+.099*(2*a[i]/w)**2;
    let geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(a,3));
    q.add(new THREE.LineSegments(geo,new THREE.LineBasicMaterial({
      color:iron,transparent:true,opacity:diamond?.32:.7,depthWrite:false
    })));
  };
  const fence=(x,z,w,side=false)=>{
    let h=side?2.44:1.68,q=G(g,x,.05,z),n=Math.ceil(w/2.6);
    if(side)q.rotation.y=pi/2;
    wires(q,w,h,.245,true);
    for(let i=0;i<=n;i++){
      let u=w*(i/n-.5);
      C(q,iron,u,h/2,0,.046,.046,h+.1);
      S(q,'#639b92',u,h+.06,0,.064,.065,.064);
      C(q,iron,u,.09,0,.077,.09,.18);
    }
    for(let y of [.06,h])L(q,iron,[-w/2,y,0],[w/2,y,0],.035);
    hit(x,z,side?.1:w,side?w:.1);
  };
  for(let s of sides){
    fence(16+s*9,13,10,true);
    fence(16+s*5.05,8,7.9);
    C(court,iron,0,.57,3.76*s,.058,.064,1.1);
    S(court,chalk,0,1.13,3.76*s,.07,.055,.07);
  }
  fence(16,18,18);
  let net=G(court,0,.09,0);net.rotation.y=pi/2;
  wires(net,7.52,.91,.092,false);
  pipe(net,chalk,[[-3.76,1,0],[0,.91,0],[3.76,1,0]],.039);
  B(net,chalk,0,.455,0,.048,.91,.032);
  hit(16,13,.12,7.55);

  // Courtside cedar bench, facing the play.
  let bench=G(g,18,0,19.48);
  for(let i=-1;i<=1;i++){
    B(bench,wood,0,.5,i*.18,4,.084,.16,.022);
    B(bench,wood,0,.89+i*.17,.27+i*.022,4,.146,.07,.017);
  }
  for(let x of [-1.62,0,1.62]){
    for(let z of [-.2,.2])B(bench,iron,x,.24,z,.09,.48,.09,.015);
    B(bench,iron,x,.43,0,.1,.09,.58);
    L(bench,iron,[x,.4,.25],[x,1.16,.37],.046);
  }
  hit(18,19.37,4,.91);
  for(let s of sides){
    let q=G(bench,s*.68,0,0),skin=s>0?'#a56243':'#f1b485',shirt=s>0?gold:pink;
    q.rotation.y=s*.22;
    S(q,shirt,0,.88,0,.265,.383,.185);
    C(q,skin,0,1.22,0,.102,.094,.2);
    S(q,skin,0,1.426,-.05,.213,.244,.215);
    S(q,'#452d33',0,1.51,-.008,.226,.196,.221);
    S(q,shirt,0,1.61,-.046,.244,.156,.243);
    S(q,shirt,0,1.572,-.24,.23,.035,.19);
    for(let d of sides){
      let x=d*.144;
      S(q,iron,x*.55,1.43,-.248,.019,.028,.02);
      S(q,skin,d*.208,1.408,-.04,.044,.061,.05);
      L(q,blue,[x,.64,.03],[x,.6,-.415],.11);
      L(q,iron,[x,.6,-.415],[x,.166,-.47],.086);
      S(q,milk,x,.128,-.53,.113,.097,.193);
      L(q,shirt,[d*.2,1.05,0],[d*.296,.855,-.16],.091);
      L(q,skin,[d*.296,.855,-.16],[x,.762,-.37],.066);
      S(q,skin,x,.762,-.37,.079,.075,.082);
    }
    let r=G(bench,s*1.54,.38,.38);
    r.rotation.z=s*.29;r.rotation.x=-.17;
    T(r,s>0?aqua:gold,0,0,0,.244,.027).scale.y=1.28;
    for(let i=-4;i<=4;i++){
      let u=i*.049,v=Math.sqrt(.244**2-u*u);
      L(r,milk,[u,-v*1.28,0],[u,v*1.28,0],.005);
      L(r,milk,[-v,u*1.28,0],[v,u*1.28,0],.005);
    }
    for(let d of sides)L(r,iron,[d*.133,.26,0],[0,.5,0],.021);
    C(r,iron,0,.63,0,.037,.037,.3);
    C(r,milk,0,.78,0,.043,.043,.04);
  }
}

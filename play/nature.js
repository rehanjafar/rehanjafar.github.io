function tree(p,x,z,kind,scale=1,seed=1){
  const g=G(p,x,0,z), tau=Math.PI*2, sin=Math.sin, cos=Math.cos;
  let state=Math.imul(seed|0,2654435761) ^ Math.imul(x*100,73856093) ^ Math.imul(z*100,19349663);
  const rnd=()=>((state=Math.imul(state,1664525)+1013904223|0)>>>0)/4294967296;
  const pick=a=>a[Math.floor(rnd()*a.length)];
  g.scale.setScalar(scale*(.93+.14*rnd()));
  if(kind!=='palm') g.scale.y*=.93;
  g.rotation.y=tau*rnd();
  const cache=tree.parts||(tree.parts={});
  const part=(name,color,pos,dimensions,build)=>{
    const geo=cache[name]||(cache[name]=build());
    const mat=cache[color]||(cache[color]=new THREE.MeshStandardMaterial({
      color,roughness:.83
    }));
    const m=new THREE.Mesh(geo,mat);
    m.position.set(...pos); m.scale.set(...dimensions);
    m.castShadow=m.receiveShadow=true;
    g.add(m);
    return m;
  };
  // Round lobes break up the silhouette without a mesh per leaf.
  const lobe=(color,pos,w,h,d,angle)=>{
    const form=Math.floor(rnd()*3);
    const m=part((w<.6?'small':'bud')+form,color,pos,[w,h,d],()=>{
      const geo=new THREE.SphereGeometry(1,w<.6?8:13,w<.6?6:9), v=geo.attributes.position;
      for(let i=0;i<v.count;i++){
        const a=v.getX(i), b=v.getY(i), c=v.getZ(i);
        const r=1+.11*sin(5*a+form)*cos(5*b+2*c)+.085*cos(6*c+3*b)*sin(3*a-4*b+form)+.04*sin(10*a+8*c-6*b);
        v.setXYZ(i,a*r,b*r,c*r);
      }
      geo.computeVertexNormals();
      return geo;
    });
    m.rotation.set(.3*rnd()-.15,-angle,.32*rnd()-.13,'YXZ');
  };
  const bark=kind==='sakura'?'#644046':kind==='pine'?'#674336':'#795039';
  const lean=.22+.46*rnd();
  for(let i=0;i<5;i++){
    const a=i*tau/5+rnd()*.45;
    L(g,bark,[0,.31,0],[.44*cos(a),.025,.44*sin(a)],.075+rnd()*.04);
  }
  if(kind==='palm'){
    // The spine and split, folded leaflets share a single frond geometry.
    const frond=()=>{
      const v=[],idx=[];
      const quad=(a,b,c,d)=>{
        const n=v.length/3;
        v.push(...a,...b,...c,...d,...d,...c,...b,...a);
        for(const j of [n,n+4]) idx.push(j,j+1,j+2,j,j+2,j+3);
      };
      const point=(t,s)=>[2.32*t+.23*Math.abs(s),3.65*t-4.25*t*t-.48*Math.abs(s),s];
      for(let i=0;i<22;i++){
        const a=i/22,b=(i+1)/22;
        quad(point(a,-.034),point(a,.034),point(b,.034),point(b,-.034));
        for(const side of [-1,1]){
          const w=side*(.09+.39*sin(Math.PI*a)**.72)*(i%4===1?.86:1);
          quad(point(a,0),point(b+.012,0),point(b+.05,w*.88),point(a+.061,w));
        }
      }
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
      geo.setIndex(idx);geo.computeVertexNormals();return geo;
    };
    let prev=[0,0,0];
    for(let i=1;i<=17;i++){
      const t=i/17, next=[lean*1.6*t,5.95*t,.45*sin(t*4)],r=.218-.09*t;
      L(g,i%3?'#a7714e':'#976044',prev,next,r,14);
      C(g,'#c79465',...next,r+.026,r+.005,.083,14);
      prev=next;
    }
    const [a,b,c]=prev;
    for(let i=0;i<15;i++){
      const s=1.07-i*.022+rnd()*.12;
      const m=part('feather',pick(i<6?['#267959','#328659']:['#54aa52','#70b950','#459b55']),
        [a,b,c],[s,s,s],frond);
      m.rotation.set(rnd()*.26-.13,i*2.4,-.49+i*.071,'YXZ');
      L(g,'#88ac46',prev,[a+.53*cos(i*2.4),b+.34+i*.029,c-.53*sin(i*2.4)],.042);
    }
    for(let i=0;i<5;i++) S(g,i%2?'#986331':'#b5893d',a+.23*cos(i*2),b-.09+.16*sin(i*4),c+.23*sin(i*2),.155,.21,.16);
  }else if(kind==='pine'){
    C(g,bark,0,2.48,0,.048,.204,4.96,14);
    for(let j=0;j<6;j++){
      const y=1.28+j*.638,w=1.68-j*.219;
      for(let i=0;i<5;i++){
        const a=i*tau/5+j*2.4+rnd()*.43,r=w*(.49+.21*rnd());
        const end=[r*cos(a),y+.2*rnd(),r*sin(a)];
        L(g,bark,[0,y-.14,0],end,.052);
        const color=pick(['#246052','#266c59','#327961','#348369']);
        lobe(color,end,w*.56,.39+.09*rnd(),w*.4,a);
        const tip=C(g,pick(['#3b8967','#45936a','#338265']),...end,.028,w*.34,.76,12);
        tip.position.y+=.26; tip.rotation.set(.34*sin(a),0,-.34*cos(a));
      }
    }
    C(g,'#509c72',0,4.96,0,.015,.48,1.36,16);
  }else{
    const palette=({
      sakura:['#d97796','#ed93af','#f7aac2','#ffc2d3','#ffdae1','#fff0eb'],
      maple:['#963835','#bc3f30','#dc4c30','#ed6734','#fe8841','#ffaf56'],
      gold:['#ba7122','#dc9023','#efa928','#ffc63c','#ffdb60','#ffea8e']
    })[kind];
    const fork=[lean*.36,1.42+.32*rnd(),.07];
    L(g,bark,[0,.02,0],fork,.193,14);
    S(g,bark,...fork,.211,.242,.21);
    const lift=.29*rnd();
    for(let i=0;i<7;i++){
      const a=i*2.4+rnd()*.47,r=i===6?.17:1.48-.09*i+.31*rnd();
      const y=2.92+i*.246+lift+rnd()*.28;
      const elbow=[lean*.42+r*.46*cos(a),y*.64,r*.46*sin(a)];
      const end=[lean*.62+r*cos(a),y,r*sin(a)];
      L(g,bark,fork,elbow,.102,10);
      S(g,bark,...elbow,.106,.12,.106);
      L(g,bark,elbow,end,.068);
      const side=a+(i%2?-.72:.72);
      const twig=[end[0]+.52*cos(side),y-.24,end[2]+.52*sin(side)];
      L(g,bark,elbow,twig,.042);
      const size=.78+rnd()*.2;
      lobe(palette[1],end,size,.59,size*.94,a);
      lobe(palette[0],twig,.53,.37,.48,side);
      for(let j=0;j<5;j++){
        const b=j*1.257+a,h=rnd()*.48;
        const center=[end[0]+.61*cos(b),y+h,end[2]+.58*sin(b)];
        lobe(palette[h>.31?3:2],center,.46+.21*rnd(),.4+.12*rnd(),.46,b);
        if(j%2===0) lobe(palette[h>.32?5:4],[center[0]+.16*cos(b),center[1]+.31,center[2]+.16*sin(b)],.32,.212,.27,b);
      }
      lobe(palette[4],[end[0],y+.57,end[2]],.56,.33,.52,a);
    }
  }
  return g;
}

function pond(p){
  const g=G(p,12,0,-11.5),tau=Math.PI*2,cos=Math.cos,sin=Math.sin;
  let state=723;
  const rnd=()=>((state=Math.imul(1664525,state)+1013904223|0)>>>0)/4294967296;
  const pick=a=>a[Math.floor(rnd()*a.length)];
  const edge=new THREE.CatmullRomCurve3([
    [-8,0],[-7.1,-3.65],[-4,-5.65],[-.5,-5.18],[3.65,-5.77],[7,-4.83],
    [9,-2],[8.32,.85],[8.48,3.06],[6.1,5.24],[3.22,5.65],[.38,5.12],
    [-2.7,5.76],[-5.91,4.52],[-6.75,2.31]
  ].map(([x,z])=>new THREE.Vector3(x,0,z)),true);
  const shore=edge.getSpacedPoints(144).slice(0,-1);
  const flat=(parent,shape,color,x,y,z)=>{
    const m=new THREE.Mesh(shape.geometry||(shape.geometry=new THREE.ShapeGeometry(shape)),new THREE.MeshStandardMaterial({color,roughness:.83}));
    m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;parent.add(m);return m;
  };
  // Stepped mineral shoals follow the cove.
  ['#437f72','#99dfbe','#65d3bd','#3fc1b7','#26aaa9','#20979e'].forEach((color,j)=>{
    const pts=shore.map(({x,z},i)=>{
      const s=[1.045,1,.935,.86,.747,.59][j]+.009*j*sin(i*tau/36+j*.42);
      return new THREE.Vector2(x*s,-z*s);
    });
    flat(g,new THREE.Shape(pts),color,0,.034+j*.006,0);
  });
  for(let i=0;i<shore.length;i+=2){
    const {x,z}=shore[i],next=shore[(i+1)%144];
    if(Math.abs(x)<1.48)continue;
    const a=Math.atan2(z-next.z,next.x-x),r=.29+.27*rnd();
    const stone=S(g,pick(['#728783','#89938c','#b0b5a6','#929d99','#617c79']),x,.089,z,r,.14+r*.44,r*.78);
    stone.rotation.set(.27*rnd(),a,.27*rnd()-.13,'YXZ');
    if(i%6===0) S(g,'#98ae64',x,.21+r*.36,z,r*.72,.082,r*.52).rotation.y=a;
    for(let k=0;k<2;k++) S(g,pick(['#bfc1ab','#839994','#d5caaa']),x*.925+.2*rnd(),.08,z*.917+.11*k,.085+.13*rnd(),.082,.116);
    if(i%10===0){
      for(let k=0;k<9;k++){
        const h=.31+rnd()*.6,b=k*2.4,dx=x*.94+.16*cos(b),dz=z*.94+.16*sin(b);
        const blade=C(g,pick(['#7eae54','#548d54','#abc758']),dx,.12+h/2,dz,.003,.054,h,6);
        blade.rotation.set(.52*cos(b),0,.52*sin(b));
        if(k%4===0){
          const tip=[dx+.12,.4+h,dz];
          L(g,'#92ae4c',[dx,.09,dz],tip,.014);
          S(g,'#995536',...tip,.047,.139,.047);
        }
      }
    }
  }
  const pad=new THREE.Shape();
  pad.moveTo(0,0);pad.absarc(0,0,1,.21,tau-.21,false);pad.lineTo(0,0);
  for(const [x,z] of [[-5,-2.8],[-5.4,1.42],[-2.75,3.71],[3.6,-3.58],[6.76,.6],[5.47,3.28]]){
    for(let i=0;i<8;i++){
      const a=i*2.4,r=.34*Math.sqrt(i),s=.175+.17*rnd();
      const leaf=flat(g,pad,pick(['#438e54','#6eae53','#95c65a']),x+r*cos(a),.1+i*.006,z+r*sin(a));
      leaf.scale.set(s,.86*s,1);leaf.rotation.z=rnd()*tau;
    }
    for(let i=0;i<12;i++){
      const a=i*2.4,r=i<7?.134:.075;
      const petal=S(g,i<7?'#ff94b1':'#ffe0d8',x+r*cos(a),i<7?.204:.25,z+r*sin(a),.142,.044,.07);
      petal.rotation.set(0,-a,i<7?.35:.84,'YXZ');
    }
    S(g,'#ffd567',x,.3,z,.077,.071,.077);
  }
  for(let i=0;i<85;i++){
    const a=rnd()*tau,r=.94*Math.sqrt(rnd()),x=7.6*r*cos(a),z=4.9*r*sin(a);
    if(Math.abs(x)<1.18)continue;
    S(g,i%4?'#ffc4cd':'#ffe8db',x,.084,z,.069,.012,.033).rotation.y=i*2.4;
    if(i%5===0) S(g,'#93e2d5',x,.078,z+.12,.19+rnd()*.25,.005,.024);
  }
  // The deck rises gradually from both paths. Rails follow the same curve.
  const deck=z=>.082+.67*cos(z*Math.PI/15);
  for(let i=0;i<45;i++){
    const z=(i-22)/3,y=deck(z);
    B(g,pick(['#b9653e','#ca7950','#d58a56','#c97145']),0,y-.067,z,2.43,.143,.316,.024).rotation.x=.14*sin(z*Math.PI/15);
    for(const side of [-1,1]) C(g,'#593d32',side*.88,y+.008,z,.026,.026,.013,8);
  }
  for(const side of [-1,1]){
    const x=side*1.11;
    for(let i=0;i<=10;i++){
      const z=i*1.47-7.35,y=deck(z);
      B(g,'#8a3529',x,(y+.91)/2,z,.163,y+.96,.163,.02);
      B(g,'#f1b553',x,y+.84,z,.186,.051,.186,.009);
      B(g,'#493632',x,y+.96,z,.219,.096,.219,.026);
      if(i%5===0) S(g,'#e4a849',x,y+1.06,z,.081,.102,.081);
      if(i===10)continue;
      const mid=z+.735;
      for(const [dy,w,h,col] of [[-.17,.184,.205,'#6d3026'],[.37,.079,.085,'#b8422a'],[.75,.145,.121,'#d95230']]){
        B(g,col,x,(y+deck(z+1.47))/2+dy,mid,w,h,1.51,.018).rotation.x=.14*sin(mid*Math.PI/15);
      }
      B(g,'#a83724',x,deck(mid)+.36,mid,.068,.72,.068,.009);
    }
  }
  // Bake the markings, eyes and fins into one deformable mesh per fish.
  const silk=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.37});
  for(let i=0;i<7;i++){
    const parts=new THREE.Group(),cream='#fff3ce',red=i%3?'#fb5727':'#ffa921',ink='#283f49';
    const base=i===3?ink:i===5?red:cream;
    S(parts,base,.055,0,0,.41,.095,.153);
    S(parts,base,-.26,0,0,.24,.057,.086);
    S(parts,red,.28,.054,0,.107,.041,.092);
    S(parts,red,-.094,.062,.027,.136,.039,.092);
    S(parts,i%2?ink:cream,.052,.087,-.045,.072,.022,.05);
    for(const side of [-1,1]){
      S(parts,ink,.342,.043,side*.078,.025,.021,.022);
      S(parts,cream,.064,0,side*.172,.126,.022,.065).rotation.y=side*.64;
      S(parts,red,-.544,0,side*.063,.151,.024,.05).rotation.y=side*.53;
    }
    const positions=[],colors=[],index=[],bend=[];
    for(const piece of parts.children){
      piece.updateMatrix();
      const geom=piece.geometry,v=geom.attributes.position,offset=positions.length/3;
      const pt=new THREE.Vector3();
      for(let k=0;k<v.count;k++){
        pt.fromBufferAttribute(v,k).applyMatrix4(piece.matrix);
        positions.push(pt.x,pt.y,pt.z);
        colors.push(...piece.material.color.toArray());
        bend.push(0,0,.5*Math.min(0,pt.x)**2);
      }
      for(const n of geom.index.array) index.push(offset+n);
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    geo.setIndex(index);geo.computeVertexNormals();
    geo.morphTargetsRelative=true;
    geo.morphAttributes.position=[new THREE.Float32BufferAttribute(bend,3)];
    const fish=new THREE.Mesh(geo,silk);
    fish.userData.dynamic=true;g.add(fish);
    fish.scale.setScalar(.74+rnd()*.33);
    const cx=i<3?-3.83:4.18,rx=1.01+i%3*.47,rz=2.17+i%4*.32,speed=.18+rnd()*.1;
    const swim=t=>{
      const a=i*2.4+t*speed,wave=sin(5*t+i);
      fish.position.set(cx+rx*cos(a),.107,rz*sin(a));
      fish.rotation.y=Math.atan2(-rz*cos(a),-rx*sin(a))+.094*wave;
      fish.morphTargetInfluences[0]=wave;
    };
    (p.userData.fish??=[]).push(fish);swim(0);anim(swim);
  }
  return g;
}

// A compressed walk along the National Mall. East = +X, museums north = -Z.
// Facades and exhibits are original low-poly studies, not survey geometry.
// References: nps.gov/nama/planyourvisit/maps.htm, naturalhistory.si.edu/visit/map,
// airandspace.si.edu/whats-on/exhibitions/boeing-milestones-flight-hall.
export default function build(ctx) {
  const {THREE:T,scene,block,interact,collect,teleport,setSpawn,setBounds}=ctx;
  const stone=0xedd9b7, white=0xfff3df, slate=0x384950, glass=0x4c7984,
    brass=0xcd9955, green=0x558073, red=0x9a503c, pi=Math.PI;
  const geo={
    b:new T.BoxGeometry(), c:new T.CylinderGeometry(.5,.5,1,20),
    cone:new T.CylinderGeometry(.04,.5,1,12), o:new T.SphereGeometry(.5,16,10),
    gem:new T.OctahedronGeometry(.5), leaf:new T.DodecahedronGeometry(.5),
    ob:new T.CylinderGeometry(.32,.5,1,4,1,false,pi/4)
  };
  const zones=[], limits=[], batches=new Map(), dummy=new T.Object3D();
  let zone, offset;
  function start(i,x,bounds){
    zone=zones[i]=new T.Group(); offset=x; limits[i]=bounds;
    zone.visible=false; scene.add(zone);
  }
  function part(k,x,y,z,w,h,d,color,rx=0,ry=0,rz=0) {
    dummy.position.set(x+offset,y,z);dummy.scale.set(w,h,d);
    dummy.rotation.set(rx,ry,rz);dummy.updateMatrix();
    if(!batches.has(k)) batches.set(k,[]);
    batches.get(k).push([dummy.matrix.clone(),new T.Color(color)]);
  }
  function finish(){
    for(const [k,list] of batches){
      const mesh=new T.InstancedMesh(geo[k],new T.MeshStandardMaterial({roughness:.83}),list.length);
      list.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)});
      mesh.receiveShadow=true;mesh.castShadow=true;mesh.frustumCulled=false;
      zone.add(mesh);
    }
    batches.clear();
  }
  const box=(...a)=>part('b',...a), oval=(...a)=>part('o',...a),
    cyl=(...a)=>part('c',...a), cone=(...a)=>part('cone',...a);
  function plaque(text,x,y,z,width,flip=false){
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=128;
    const p=canvas.getContext('2d');p.fillStyle='#22363b';p.fillRect(0,0,1024,128);
    p.strokeStyle='#dfba78';p.lineWidth=4;p.strokeRect(7,7,1010,114);
    p.font='bold 62px Georgia';p.textAlign='center';p.fillStyle='#ffedca';p.fillText(text,512,85,970);
    const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
    const sign=new T.Mesh(new T.PlaneGeometry(width,width/8),new T.MeshBasicMaterial({map:texture}));
    sign.position.set(x+offset,y,z);if(flip)sign.rotation.y=pi;zone.add(sign);
  }
  function show(i,x,z,yaw=0){
    if(!zones[i]) { [mall,rotunda,minerals,flight][i]();finish(); }
    zones.forEach((g,j)=>g.visible=i===j);
    setBounds(...limits[i]);teleport(x,z,yaw);
  }
  function mall(){
    start(0,0,[-63,83,-18.7,18.7]);
    box(9,-.22,0,199,.4,78,0x92aa62);
    box(9,-.04,0,180,.08,31,0xdfcba0);
    for(const x of [-70,-42,-14,14,42,70]){
      box(x,.012,0,25,.024,14,0x9cbd6b);
      for(let n=-2;n<=2;n++)box(x+n*5,.025,0,2.5,.004,14,0x99b766);
    }
    for(const s of [-1,1]){
      box(8,0,s*16,163,.03,3.5,0x716e69);
      box(8,0,s*19,163,.05,2.5,stone);
      for(let i=-12;i<=16;i++){
        const x=i*5;
        if([0,56,28,-28].some(v=>Math.abs(v-x)<3))continue;
        const z=12.8*s,h=3.7+.38*Math.sin(i*92);
        cyl(x,h*.44,z,.28,h*.88,.28,0x634431);block(x,z,.34,.34,3);
        for(const a of [-1,1]){
          cyl(x+a*.48,2.61,z,.16,1.6,.16,0x674d39,0,0,-a*.69);
          part('leaf',x+a*.83,h,z,3.4,2.7,3.9,a===1?0x80934a:0x5e7941);
        }
        if(i%3===0){
          cyl(x+1,1.35,s*9,.11,2.7,.11,slate);oval(x+1,2.84,s*9,.44,.56,.44,white);
          box(x-1.2,.44,s*10,1.95,.12,.52,0x88513c);
          for(const j of [-.74,.74])box(x-1.2+j,.22,s*10,.09,.44,.45,slate);
        }
      }
    }
    // Museum wings, plinths, cornices and inset glazing
    function wing(x,z,w,h,c,s){
      box(x,h/2,z,w,h,12,c);box(x,.48,z,w+.4,1,12.4,0xbfa78b);
      box(x,h,z,w+.56,.47,12.5,white);
      for(let i=-w/2+1;i<w/2;i+=1.8)
        for(let y=2;y<h-.9;y+=2.2)box(x+i,y,z+s*6.02,.84,1.48,.1,glass);
    }
    function portico(x,z,s){
      box(x,3,z,9.6,6,2,stone);
      for(let i=-3;i<=3;i++){
        cyl(x+i*1.36,3,z+s*1.5,.65,5.8,.65,white);
        cyl(x+i*1.36,5.65,z+s*1.5,.89,.4,.89,stone);
      }
      box(x,6.1,z+s,10.2,.68,3.3,white);
      const shape=new T.Shape();
      shape.moveTo(-5,0);shape.lineTo(0,1.9);shape.lineTo(5,0);shape.closePath();
      const pediment=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:2.9,bevelEnabled:false}),new T.MeshStandardMaterial({color:stone}));
      pediment.position.set(x,6.42,z+s-1.45);zone.add(pediment);
      box(x,1.4,z+s*1.08,2.1,2.8,.08,slate);
      for(let i=0;i<5;i++)box(x,.05+i*.08,z+s*(3.6-i*.39),9,.12,.4,0xe1c9a3);
    }
    wing(-31,-27,26,6,stone,1);plaque('American History',-31,4,-20.83,8);
    wing(0,-28,28,6,stone,1);portico(0,-21.8,1);
    cyl(0,7.1,-26,10,3.2,10,stone);
    for(let i=0;i<20;i++)cyl(4.96*Math.sin(i*pi/10),7.3,-26+4.96*Math.cos(i*pi/10),.48,2.6,.48,white);
    oval(0,8.6,-26,10.6,8.9,10.6,green);cyl(0,13,-26,1.25,1.36,1.25,stone);cone(0,14,-26,1.6,1,1.6,green);
    plaque('Natural History',0,4.3,-19.72,7.4);
    wing(49,-28,38,6,white,1);portico(49,-21.8,1);
    oval(49,6,-27,9,4,9,green);plaque('National Gallery of Art',49,4.1,-19.72,8);
    // South side of the Mall: Castle, Hirshhorn, Air & Space, American Indian.
    wing(2,28,21,4,red,-1);
    for(const [x,h] of [[-7,7],[-1,11],[3,8],[11,6]]){
      box(x,h/2,23,3,h,3.3,red);box(x,h,23,3.45,.4,3.72,0xbe7350);
      for(let i=-1;i<=1;i++)box(x+i*.73,h-1.6,21.3,.34,1.54,.22,slate);
      for(const a of [-1,1])for(const b of [-1,1]){
        cyl(x+a*1.39,h,23+b*1.47,.55,2,.55,red);cone(x+a*1.39,h+1.6,23+b*1.47,.64,1.4,.64,slate);
      }
    }
    plaque('Smithsonian Castle',2,2.5,21.1,6,true);
    cyl(27,4.1,29,17,5.2,17,0xb8ad9e);cyl(27,1,29,11,2,11,slate);
    cyl(27,6.75,29,10,.08,10,slate);plaque('Hirshhorn',27,4,20.37,5,true);
    box(56,3.6,27,29,7.2,12,glass);
    for(let n=-13;n<=13;n++)box(56+n,3.5,20.9,.08,7,.16,slate);
    for(let n=1;n<7;n++)box(56,n,20.9,28,.08,.15,slate);
    for(const dx of [-12,-5,5,12]){
      box(56+dx,4,27,5.1,8,14,0xd9ab93);
      for(let i=1;i<8;i++)box(56+dx,i,19.99,5.1,.022,.04,0xb38c79);
    }
    box(56,2.8,20.2,5.2,.25,2.9,white);box(56,1.35,20.65,3,2.7,.55,slate);
    plaque('Air and Space',56,4,20.65,4.8,true);
    for(let i=0;i<5;i++)for(let j=0;j<2;j++)cyl(82+j*6+.4*i,.8+1.6*i,27+j*1.4,12,1.56,12,0xdab789);
    plaque('American Indian',82,4,20.72,6,true);
    part('ob',-79,11,0,4,22,4,white);part('cone',-79,23,0,2.1,2,2.1,stone);
    wing(102,0,13,7,white,1);box(102,3,0,9,6,39,stone);
    cyl(102,8,0,8,5,8,white);oval(102,11,0,8.6,10,8.6,white);cyl(102,16,0,1,3,1,brass);
    interact(0,-18,'Enter Natural History',()=>show(1,200,8),4);
    interact(56,18,'Enter Air and Space',()=>show(3,400,8),4);
    interact(0,-8,'National Mall','Natural History is north, under the green dome. Follow the lawn east toward the Capitol and cross to the pink granite and glass facade for Air and Space.',3);
    // A folded souvenir, not an admission requirement.
    box(4,.095,-17.98,.77,.045,.42,white,0,.23);box(4.21,.123,-18.03,.17,.02,.4,0xd48744,0,.23);
    collect(4,.14,-18,'dc-ticket','Museum ticket','Washington, D.C. · A tiny souvenir of the museum walk.');
  }
  // Cutaway interiors keep an orbiting camera clear. Each loads on first entry.
  function gallery(i,x,w,depth,title,base){
    start(i,x,[x-w+.5,x+w-.5,-depth+.5,depth-.5]);
    box(0,-.13,0,w*2,.26,depth*2,base);
    for(let j=-w;j<w;j+=2)box(j,.001,0,.025,.004,depth*2,brass);
    for(let j=-depth;j<depth;j+=2)box(0,.003,j,w*2,.004,.025,brass);
    box(0,3,-depth,w*2,6,.3,slate);
    plaque(title,0,4.7,-depth+.2,10);
    for(const s of [-1,1])box(s*w,.48,0,.24,.96,depth*2,slate);
    box(0,.02,depth-1,4,.032,1.8,0x8d423f);
    plaque('Exit',0,.66,depth-.13,2.1,true);
    box(0,.68,depth-.1,2.25,.44,.14,slate);
    plaque('Exit',0,.66,depth-.19,2.1);
  }
  function rotunda(){
    gallery(1,200,13,13,'The Rotunda',stone);
    for(let j=0;j<28;j++){
      const a=j*pi/14,x=12.5*Math.sin(a),z=-12.5*Math.cos(a);
      if(z>8)continue;
      cyl(x,3.4,z,.84,6.8,.84,white);cyl(x,5.7,z,1.12,.42,1.12,brass);
      box(x,6.27,z,3,.55,1.9,stone,0,-a);
      block(200+x,z,.8,.8,7);
    }
    for(const [r,y,c] of [[11,.01,0xa16b4d],[10,.022,white],[8,.033,0xb98663],[7.7,.04,stone],[6,.23,slate],[5.8,.47,brass]])
      cyl(0,y,0,r,.05+(y>.1?.4:0),r,c);
    block(200,0,5.4,5.4,5);
    const skin=0x867f78;
    oval(0,2.65,-.6,3.35,3.1,4.3,skin);oval(0,3.3,1,2.4,2.5,2.2,skin);
    for(const s of [-1,1]){
      oval(s*1.39,3.12,1,2.12,2.7,.59,0x77716c,.14,-s*.35,s*.36);
      oval(s*.74,3.47,1.84,.15,.15,.16,0x221e1a);
      for(const z of [-1.71,.54])cyl(s*.89,1.56,z,.84,2,.84,skin);
      cone(s*.54,2.45,2.28,.27,1.85,.27,white,-1.83,s*.22,0);
    }
    for(let i=0;i<15;i++){
      const r=.64-i*.022;
      oval(.38*Math.sin(i*.31),3.28-i*.16,2+.055*i,r,r,r,skin);
    }
    interact(200,3.5,'Henry','The African bush elephant stands in the rotunda beneath the dome. Take the stairs to the right for minerals.',3);
    for(let i=0;i<9;i++)box(7,.11+i*.22,-5-i*.43,3,.22,.45,white);
    block(207,-6.75,3,3.7,2);
    plaque('2  /  Gems and Minerals',7,3,-8.8,5.6);
    interact(207,-4.7,'Upstairs · Gems and Minerals',()=>show(2,300,6),3.4);
    interact(200,11.8,'Return to the Mall',()=>show(0,0,-15,pi),2.8);
  }
  function minerals(){
    gallery(2,300,9,10,'Geology, Gems and Minerals',0x4e5257);
    for(const [x,z,c,name,body] of [
      [0,-5,0x2659be,'Hope Diamond','The deep blue of this 45.52-carat diamond comes from traces of boron.'],
      [-5,1,0xa97de0,'Amethyst','Iron impurities and natural irradiation give this variety of quartz its violet colour.'],
      [5,1,0x62c7a1,'Beryl','A hexagonal crystal habit is characteristic of beryl. Its green gem variety is emerald.'],
      [-5,-5,0xfab64f,'Citrine','This yellow to orange stone is quartz, like amethyst.'],
      [5,-5,0xe2ebf3,'Rock crystal','Transparent, colourless quartz. Look for the six-sided prisms.']
    ]){
      box(x,.56,z,2,1.12,2,0x162530);box(x,1.16,z,2.06,.1,2.06,brass);
      block(300+x,z,2,2,3);
      if(x===0){
        oval(x,1.92,z,1.46,1.63,.52,slate);
        for(let i=0;i<16;i++)part('gem',x+.42*Math.cos(i*pi/8),1.94+.48*Math.sin(i*pi/8),z+.29,.17,.17,.17,white);
        part('gem',x,1.94,z+.35,.8,.91,.51,c,.22,.35);
      }else for(let j=-2;j<=2;j++){
        const h=1.43-.3*Math.abs(j);
        part('c',x+j*.31,1.15+h*.5,z+.32*Math.sin(j*4),.43,h,.43,c,0,0,-.12*j);
        cone(x+j*.31+.055*j*h,1.28+h,z+.32*Math.sin(j*4),.43,.38,.43,c,0,0,-.12*j);
      }
      plaque(name,x,.8,z+1.02,1.86);interact(300+x,z,name,body,3.1);
    }
    interact(300,9,'Back to the rotunda',()=>show(1,207,-2,pi),2.6);
  }
  function flight(){
    gallery(3,400,15,12,'Milestones of Flight',0x9aa7a7);
    for(const s of [-1,1])for(let j=-11;j<12;j+=3){
      box(14*s,6.6,j,.24,13.2,.24,stone);
      box(14*s,12,j,.33,.44,3,white);
      box(11.5*s,11.6,j,6,.18,.26,slate,0,0,s*.41);
    }
    // Suspended high-wing monoplane, radial engine and exposed struts.
    oval(0,4.36,-2,1.4,1.76,6.8,0xd9d6ca);box(0,5.02,-.93,13,.24,2,white);
    box(0,4.36,-4.98,3.8,.14,1.02,white);oval(0,4.88,-4.96,.14,1.6,1.55,white);
    cyl(0,4.37,1.07,1.18,.62,1.18,slate,pi/2);box(0,4.37,1.5,.15,2.78,.07,0x775037,0,0,.85);
    for(const s of [-1,1]){
      box(s*.62,4.7,-.45,.12,.44,.88,glass);
      box(s*2.1,4.26,-1,3.4,.083,.1,slate,0,0,s*.4);
      cyl(s*.74,3,-.12,.65,.25,.65,slate,0,0,pi/2);
      box(s*.49,3.51,-.12,.08,1,.1,slate,0,0,s*.44);
    }
    interact(400,1,'Spirit of St. Louis','Look up at the single engine and high wing. In 1927 this aircraft made the first solo nonstop flight across the Atlantic.',4);
    // Lunar module: foil descent stage, splayed feet and asymmetric cabin.
    cyl(-7,1.3,-3,3.1,1.6,3.1,brass);part('leaf',-7,3,-3,3.5,2.7,2.9,0xa2a299);
    for(const s of [-1,1]){
      box(-7+.65*s,3.4,-1.97,.8,.56,.3,slate,0,0,-s*.28);
      for(const t of [-1,1]){
        cyl(-7+1.57*s,.88,-3+t*1.52,.09,2.32,.09,white,.58*-t,0,.6*s);
        cyl(-7+2.2*s,.12,-3+t*2.1,.67,.17,.67,brass);
      }
    }
    block(393,-3,4.5,4.5,5);
    interact(393,-.5,'Lunar module','The lower stage stayed on the Moon. The upper cabin carried the astronauts back to lunar orbit.',3.6);
    cyl(8,4,-5,1.22,8,1.22,white);cone(8,9,-5,1.22,2,1.22,0xa5452c);
    for(const y of [1,6,7])cyl(8,y,-5,1.27,.42,1.27,slate);
    block(408,-5,1.4,1.4,10);
    interact(408,-4,'Rocket propulsion','A rocket carries its own oxidizer, allowing its engine to operate in a vacuum.',3);
    interact(400,10.8,'Return to the Mall',()=>show(0,56,15),2.8);
  }
  mall();finish();zones[0].visible=true;setBounds(...limits[0]);setSpawn(0,-5,0);
}


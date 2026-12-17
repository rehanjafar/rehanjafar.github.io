// Decorative geometry is local to the second neighborhood.
function dressChristmasNeighborhood(p,houses,crowns){
 const decor=G(p), bulbs=[], snow='#eef7ff', pine='#244d3d', gold='#ffcf73', ruby='#a43b3b';
 decor.name='Christmas decorations';
 const lamp=(parent,x,y,z,r=.074,color=0xffdd99,twinkle=false)=>bulbs.push({parent,x,y,z,r,color,twinkle});
 const deck=z=>.082+.67*Math.cos(z*Math.PI/15);
 const bridge=G(decor,12,0,-11.5);
 for(const x of [-1.15,1.15]){
  for(let j=-10;j<=10;j++){
   const z=j*.68,y=deck(z);
   const snowTop=S(bridge,snow,x,y+.985,z,.129,.048,.39);snowTop.castShadow=false;
   const drop=.11*Math.sin(j*.67)**2;
   const nx=x*1.09;
   lamp(bridge,nx,y+.78-drop,z,.071);
   if(j<10){const n=z+.68;L(bridge,pine,[nx,y+.76-drop,z],[nx,deck(n)+.76-.11*Math.sin((j+1)*.67)**2,n],.032)}
  }
 }
 const roof=G(decor,-20.7,0,8.95);C(roof,snow,0,4.16,0,.65,2.88,.97,8).rotation.y=Math.PI/8;
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4,g=G(roof);g.rotation.y=a;
  for(let j=-4;j<=4;j++)lamp(g,j*.25,3.25-.12*(1-(j/4)**2),2.68,.072);
 }
 function festiveTree(tree){
 C(tree,'#663d2b',0,.30,0,.17,.21,.6);
 for(let i=0;i<5;i++){
  const y=.37+i*.40,r=1.04-i*.155;
  C(tree,i%2?'#2b5d46':pine,0,y+.30,0,.036,r,.83,13);
  C(tree,i%2?'#bfd7cc':snow,0,y+.51,0,.042,r*.53,.42,13);
  for(let j=0;j<10;j++){
   const a=j*Math.PI/5+i*.52;
   lamp(tree,Math.cos(a)*r*.94,y-.025,Math.sin(a)*r*.94,.063,j%5===1?0xf56750:0xffdd99,true);
   if(j%3===0)lamp(tree,Math.cos(a)*r*.82,y+.16,Math.sin(a)*r*.82,.104,j%2?0xffbc4a:0xec574c,true);
  }
 }
 const star=new Q.Shape();
 for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.105:.24,x=Math.cos(a)*r,y=Math.sin(a)*r;i?star.lineTo(x,y):star.moveTo(x,y)}
 star.closePath();
 const starMat=new Q.MeshBasicMaterial({color:0xffd678,side:Q.DoubleSide});
 for(const angle of [0,Math.PI/2]){
  const topper=new Q.Mesh(new Q.ShapeGeometry(star),starMat);topper.position.y=2.76;topper.rotation.y=angle;tree.add(topper);
 }
 for(const [x,z,color] of [[-.62,.35,ruby],[.60,.46,'#375d51'],[.16,.73,'#b3794d']]){
  B(tree,color,x,.141,z,.35,.28,.31,.025);B(tree,snow,x,.284,z,.11,.022,.34);B(tree,snow,x,.286,z,.36,.023,.08);
 }
 }
 const smallTree=G(roof,0,.50,1.10);
 smallTree.name='Pavilion Christmas tree';festiveTree(smallTree);
 const plaza=G(decor,0,0,-4.25);
 plaza.name='Christmas plaza';
 C(plaza,'#c7a98b',0,.029,0,3.82,3.82,.045,48);
 C(plaza,'#e4cdb6',0,.053,0,3.68,3.68,.035,48);
 C(plaza,'#a3836b',0,.10,0,1.77,1.83,.13,32);
 C(plaza,snow,0,.176,0,1.74,1.74,.055,32);
 const centerpiece=G(plaza,0,.20,0);
 centerpiece.name='Central Christmas tree';
 centerpiece.scale.set(1.58,2.13,1.58);festiveTree(centerpiece);
 hit(0,-4.25,3.4,3.4);
 for(let j=0;j<12;j++){
  const a=j*Math.PI/6;
  lamp(plaza,Math.cos(a)*1.70,.205,Math.sin(a)*1.70,.047);
 }
 const tiles=[mat('#454759'),mat('#37404a')];
 for(const house of houses){
  const slopes=[];house.traverse(m=>{if(tiles.includes(m.material)&&m.geometry?.type==='BoxGeometry')slopes.push(m)});
  for(const m of slopes){
   const d=m.scale,sheet=B(m.parent,snow,m.position.x,m.position.y+.119,m.position.z,d.x*.978,.07,d.z*.98);
   sheet.castShadow=false;
   const drift=S(m.parent,'#f6f5e9',0,m.position.y+.151,0,d.x*.48,.047,d.z*.45);drift.castShadow=false;
  }
  // Use the actual roof rakes and side eaves rather than a straight string
  // floating in front of the house. World transforms are applied at batching.
  for(const m of slopes){
   const side=m.parent,half=m.scale.x/2,depth=m.scale.z/2;
   if(depth<.55)continue;
   for(const z of [-depth-.045,depth+.045]){
    const count=Math.ceil(2*half/.30);
    for(let j=0;j<=count;j++)lamp(side,-half+2*half*j/count,.005,z,.078,j%8===3?0xff866b:0xffdf9f);
   }
  }
  for(const side of [-1,1])for(let j=0;j<=16;j++){
   const z=-4.63+j*.56;
   lamp(house,side*5.02,6.06-.075*Math.sin(j*Math.PI/4)**2,z,.078);
  }
  for(const z of [6.68,6.74])for(let j=0;j<=8;j++){
   const x=-1.18+j*.295;
   lamp(house,x,3.14-.072*Math.sin(j*Math.PI/8),z,.075,j%5===1?0xff866b:0xffdd99);
  }
  for(const [z,x] of [[5.02,0],[5.05,-.74],[5.05,.74]]){
   const wreath=T(house,pine,x,2.19,z,.26,.065);wreath.castShadow=false;
   S(house,ruby,x,1.966,z+.035,.134,.065,.062);lamp(house,x,2.35,z+.046,.036);
  }
  for(const side of [-1,1])for(let j=0;j<5;j++)lamp(house,side*1.12,2.75-.28*j,6.36,.051);
 }
 const rand=rng(1204);
 for(const crown of crowns){
  for(const piece of crown.children.filter(o=>o.geometry?.type==='SphereGeometry'&&o.position.y>=1.1&&o.scale.x>=.45)){
   if(rand()>.64)continue;
   const {x,y,z}=piece.position,s=piece.scale;
   const cap=S(crown,rand()>.45?snow:'#dce5e3',x,y+s.y*.69,z,s.x*.75,s.y*.43,s.z*.75);cap.castShadow=false;
  }
 }
 for(const side of [-1,1])for(let i=0;i<37;i++){
  const x=-25+i*1.36+(rand()-.5)*.38,z=side*(3.19+rand()*.37);
  const bank=S(decor,i%3?snow:'#d5e0dd',x,.019,z,.55+rand()*.51,.085+rand()*.08,.24+rand()*.14);bank.castShadow=false;
 }
 decor.updateMatrixWorld(true);
 const points=new Q.InstancedMesh(new Q.SphereGeometry(1,6,4),new Q.MeshBasicMaterial(),bulbs.length), dummy=new Q.Object3D();
 for(let i=0;i<bulbs.length;i++){
  const {parent,x,y,z,r,color}=bulbs[i];
  dummy.position.copy(parent.localToWorld(v3(x,y,z)));dummy.scale.setScalar(r);dummy.updateMatrix();
  points.setMatrixAt(i,dummy.matrix);points.setColorAt(i,new Q.Color(color));
 }
 points.name='Warm Christmas lights';p.add(points);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const twinkles=bulbs.map((b,i)=>({...b,i})).filter(b=>b.twinkle),c=new Q.Color();
  anim(t=>{
   for(const b of twinkles){
    const pulse=Math.pow(.5+.5*Math.sin(t*(1.2+(b.i%7)*.21)+b.i*2.399),10);
    points.setColorAt(b.i,c.setHex(b.color).multiplyScalar(.64+.62*pulse));
   }
   points.instanceColor.needsUpdate=true;
  });
 }
 addNeighborhoodSnow(p);
 addWinterWildlife(p);
 addSantaFlyover(p);
}

function addNeighborhoodSnow(p){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const count=matchMedia('(pointer: coarse)').matches?155:264,rand=rng(1217);
 const flake=new Q.InstancedMesh(new Q.IcosahedronGeometry(1,0),new Q.MeshBasicMaterial({color:0xfff5e9}),count);
 flake.name='Falling snow';flake.frustumCulled=false;p.add(flake);
 const samples=Array.from({length:count},()=>[rand()*57-28.5,rand()*49-24.5,rand()*12,.61+rand()*.66,.034+rand()*.061,rand()*Math.PI*2]);
 const o=new Q.Object3D();
 anim(t=>{
  const rally=!!activity?.strafe;
  for(let i=0;i<count;i++){
   const [x,z,seed,speed,size,phase]=samples[i],drop=(seed+t*speed)%12;
   o.position.set(x+drop*.19+Math.sin(t*.92+phase)*.35,12-drop,z+Math.cos(t*.72+phase)*.33);
   o.rotation.set(phase+t*.36,t*.54,phase);
   o.scale.setScalar(rally?(i%3===0?size*.64:0):size);
   o.updateMatrix();flake.setMatrixAt(i,o.matrix);
  }
  flake.instanceMatrix.needsUpdate=true;
 });
}

function garden(p){
 const rand=rng(93),grass='#eef7fd',sand='#d4bea9'
 sea(p,-1.35,false)
 B(p,'#bc9772',0,-1.36,0,54,2.4,46,1.05)
 B(p,grass,0,-.31,0,53.9,.62,45.9,.29)
 for(let s of [-1,1]){
 for(let j=-25;j<=25;j+=2){B(p,'#987559',j,-.73,22.81*s,1.95,1.1,.37,.13)}
 for(let j=-21;j<=21;j+=2){B(p,'#987559',26.82*s,-.73,j,.36,1.1,1.94,.13)}
 }
 // Garden walks, curbs, paving courses
 B(p,'#dbc5b2',0,.009,0,53.75,.02,5.8)
 B(p,sand,0,.012,0,5.2,.027,45.5)
 for(let j=-26;j<=26;j++){
 for(let s of [-1,1])if(Math.abs(j)>2)B(p,'#fbebc6',j,.048,s*2.93,.98,.094,.22,.026)
 for(let k=-2;k<=2;k++)B(p,['#e3ceba','#ead7c6','#e7d2c0'][Math.floor(rand()*3)],j,.023,k*1.145,.986,.025,1.135)
 }
 B(p,sand,12,.008,-3.1,3.1,.038,2.2);B(p,sand,16,.01,5.12,2.7,.035,5.8)
 B(p,sand,12,.011,-19.85,22,.029,2.35)
 B(p,sand,23,.011,-10.9,2.45,.029,19.7)
 for(let a of [-23,-13,-2,5,19,24])for(let b of [-3.12,3.12])lamp(p,a,b)
 const firstHome=p.children.length;homes(p);const houses=p.children.slice(firstHome);reflectNeighborhoodWindows(houses);
 park(p);addWinterParkShoulders(p);const water=pond(p);reflectNeighborhoodPond(water);addPondIce(water);
 for(let x of [21.9,24.1])C(p,'#684830',x,1,-2.1,.065,.065,2)
 B(p,'#215653',23,1.62,-2.1,3.55,.84,.12,.06)
 txt(p,'SANTA MONICA  →',23,1.62,-2.035,3.3,.56,'#215653','#ffeacc')
 hit(7.32,-11.5,7.15,11.9);hit(16.95,-11.5,7.84,11.9)
 const trees=[], winterCrowns=[]
 function plant(x,z,k,s){
 trees.push([x,z]);const crown=tree(p,x,z,k==='pine'||trees.length%4!==0?'pine':k,s,333+trees.length);winterCrowns.push(crown);hit(x,z,.54,.54);shade(p,x,z,s*5,s*4)
 }
 for(let i=0;i<14;i++)plant(i*3.78-24.5,-21.47,['pine','gold','maple','maple'][i%4],.87+rand()*.4)
 for(let i=0;i<10;i++)plant(-25.6,-18.7+4.2*i,i%3?'maple':'sakura',.88+rand()*.22)
 for(let i=0;i<6;i++)plant(25,-18+i*4,i%2?'gold':'maple',1.12)
 for(let [x,z,k,s] of [[-22.9,-4.75,'gold',1],[-14,-5,'sakura',1.03],[-3,-5,'maple',.78],[3.1,-6.2,'sakura',1.16],[3,-14,'gold',.97],[6,-18.1,'sakura',1.25],[18,-18,'maple',1.2],[21.66,-7.8,'sakura',1.06],[-23,4,'sakura',.86],[-14,4,'maple',.73],[-4.2,4.5,'gold',.7],[-3.35,13,'sakura',1],[4,17,'maple',1],[4,10,'gold',.76],[21,4.5,'maple',.76],[8,4.6,'sakura',.75]])plant(x,z,k,s)
 for(let j=0;j<10;j++)plant(-23+j*5,21.55,['gold','maple','sakura'][j%3],.6+rand()*.29)
 for(let [x,z] of trees){
 for(let k=0;k<12;k++){
 let a=rand()*6.28,r=.35+rand()*1.08,l=x+Math.cos(a)*r,b=z+Math.sin(a)*r
 S(p,['#c7d8d4','#bdcec7','#d5dfd6'][k%3],l,.14,b,.34,.18+rand()*.22,.32)
 S(p,'#eff3ed',l,.26,b,.27,.12,.23)
 }
 }
 for(let i=0;i<950;i++){
 let a=rand()*50-25,b=rand()*42-21
 if(Math.abs(a)<2.65||Math.abs(b)<3.12||a>3&&b<-5||a>6&&b>7||a<-3&&b<-3)continue
 if(i%5===0)S(p,i%2?'#eff1eb':'#d5e0dd',a,.027,b,.3+rand()*.18,.075,.28).castShadow=false
 }
 dressChristmasNeighborhood(p,houses,winterCrowns)
 npc(p,21,13,-Math.PI/2,'#356071');npc(p,-15,9,-.5,'#9f4937');npc(p,-22,16,.3,'#487686')
 bench(p,7,-4.3,Math.PI);bench(p,17,-4.1,Math.PI)
 for(let x of [7,17])hit(x,-4.3,2,.72)
}

// Flush shoulders extend the public park walks without changing the shared park.
function addWinterParkShoulders(p){
 const paths=[
  [[[-15.6,4],[-15.5,9],[-16,14],[-15.8,18.3],[-15,21]],1.06,.054],
  [[[-24,13.8],[-20.7,12.6],[-15.6,11.5],[-10,11],[-4,11.5]],.94,.066],
  [[[-20.7,10],[-20.7,12.7]],1.23,.077],
  [[[-24.7,19],[-20,19.8],[-16,19],[-11,19.9],[-4,19.4]],.91,.083],
 ];
 for(const [points,half,y] of paths){
  const curve=new Q.CatmullRomCurve3(points.map(([x,z])=>v3(x,y,z))),positions=[],tri=[];
  for(let i=0;i<=32;i++){
   const v=curve.getPoint(i/32),u=curve.getTangent(i/32);
   for(const d of [-half,half])positions.push(v.x+d*u.z,y,Math.max(4,Math.min(21,v.z-d*u.x)));
   const j=i*2;if(i)tri.push(j-2,j-1,j,j-1,j+1,j);
  }
  const geometry=new Q.BufferGeometry();
  geometry.setAttribute('position',new Q.Float32BufferAttribute(positions,3));
  geometry.setIndex(tri);geometry.computeVertexNormals();
  const path=mesh(p,new Q.MeshStandardMaterial({color:'#edcca0',side:Q.DoubleSide}),geometry,0,0,0);
  path.castShadow=false;
 }
}

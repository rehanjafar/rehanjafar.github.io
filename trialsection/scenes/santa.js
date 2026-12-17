// Rotated local axes: -Z follows Colorado toward the ocean. Units: metres.
// Deliberately extended sand and stylized station blocks; not a cadastral map.
export default function build(ctx) {
 const {THREE:T,scene,block,interact,collect,teleport,message,update,setGround,setSpawn,setBounds}=ctx
 const deck=4.57, hill=15.54, pi=Math.PI, ivory=0xffefcf, rail=0x527c89
 const cubes=[], sticks=[], dummy=new T.Object3D(), vec=(...p)=>new T.Vector3(...p)
 function box(x,y,z,w,h,d,color,rx=0,ry=0,rz=0){
   dummy.position.set(x,y,z); dummy.rotation.set(rx,ry,rz); dummy.scale.set(w,h,d)
   dummy.updateMatrix(); cubes.push([dummy.matrix.clone(),color])
 }
 function rod(a,b,r,c){
   const start=vec(...a), end=vec(...b), axis=end.clone().sub(start)
   dummy.position.copy(start.lerp(end,.5)); dummy.scale.set(r,axis.length(),r)
   dummy.quaternion.setFromUnitVectors(vec(0,1,0),axis.normalize())
   dummy.updateMatrix();sticks.push([dummy.matrix.clone(),c])
 }
 function batch(list,g){
   const m=new T.InstancedMesh(g,new T.MeshStandardMaterial({roughness:.86}),list.length)
   list.forEach(([mat,c],i)=>{m.setMatrixAt(i,mat);m.setColorAt(i,new T.Color(c))})
   m.receiveShadow=true;m.castShadow=true;scene.add(m);return m
 }
 function sign(text,x,y,z,w,h,bg,fg,angle=0){
   const c=document.createElement('canvas'); c.width=1024;c.height=192
   const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,1024,192)
   g.strokeStyle=fg;g.lineWidth=5;g.strokeRect(10,10,1004,172)
   g.fillStyle=fg;g.font='bold 112px sans-serif';g.textAlign='center';g.fillText(text,512,134,950)
   const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
   const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,side:T.DoubleSide}))
   m.position.set(x,y,z);m.rotation.y=angle;scene.add(m)
 }
 function palm(x,y,z,h){
   const lean=Math.sin(z*21+x)*1.25
   rod([x,y,z],[x+lean,y+h,z],.23,0x8c6747)
   for(let k=0;k<9;k++){
     const a=k*2.4+z,dx=Math.cos(a),dz=Math.sin(a),rise=1.5-k*.15
     const end=[x+lean+dx*1.6,y+h+rise,z+dz*1.6]
     rod([x+lean,y+h,z],end,.24,0x73944a)
     rod(end,[x+lean+dx*3,y+h+rise-1.45,z+dz*3],.19,k%2?0x346250:0x568349)
   }
 }
 // The beachfront, shoreline and pier are vertically distinct surfaces.
 box(0,-.5,-47.5,1100,1,393,0xeac28e)
 const grain=document.createElement('canvas');grain.width=grain.height=128;
 const gx=grain.getContext('2d'), pixels=gx.createImageData(128,128);
 let seed=95;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let i=0;i<pixels.data.length;i+=4){
   const n=Math.round((rand()-.5)*23);
   pixels.data[i]=224+n;pixels.data[i+1]=187+n;pixels.data[i+2]=134+n;pixels.data[i+3]=255;
 }
 gx.putImageData(pixels,0,0);
 const sandTex=new T.CanvasTexture(grain);sandTex.colorSpace=T.SRGBColorSpace;
 sandTex.wrapS=sandTex.wrapT=T.RepeatWrapping;sandTex.repeat.set(140,48);
 const sandSkin=new T.Mesh(new T.PlaneGeometry(1100,393),new T.MeshStandardMaterial({map:sandTex,roughness:1}));
 sandSkin.rotation.x=-Math.PI/2;sandSkin.position.set(0,.004,-47.5);sandSkin.receiveShadow=true;scene.add(sandSkin);
 box(0,-.65,-694,1600,1,900,0x42869a)
 for(let i=0;i<320;i++)box(370*Math.sin(i*4.29),-.09,-245-i*.98,1+i%11,.04,.25,i<30?0xfff7d6:0x85c4c1)
 for(let j=0;j<3;j++)box(0,-.07,-245-3*j,800,.08,2,[0xe3e5ca,0x8fcac2,0x5eb1b8][j])
 box(0,hill/2-.1,409,960,hill-.2,520,0xc5b7a5)
 box(0,hill-.1,409,960,.2,520,0xdac8b2)
 box(0,hill+.01,161,930,.03,18,0x606471)
 box(0,hill+.015,358,15,.04,400,0x676975)
 for(const x of [-1,1]){
   box(x*10,hill+.07,358,4,.14,370,0xe1d5c5)
   for(let i=0;i<15;i++){
     palm(x*12,hill,186+i*24,9+i%5)
     palm(x*(20+i*19),hill,151,11+i%3)
     box(x*(14+i*19),hill+.035,161,8,.035,.18,ivory)
   }
   for(let i=0;i<14;i++){
     const z=191+i*26,h=i===0?6:8+(i*13+(x+1)*2)%21
     box(x*31,hill+h/2,z,32,h,23,[0xd39b82,0xe5c8ab,0xeeead4,0x889faa][i%4])
     block(x*31,z,32,23,h,hill)
     box(x*31,hill+h,z,33,.45,24,ivory)
     for(let level=2;level<h;level+=3.5)
      for(let k=-9;k<10;k+=4)box(x*14.94,hill+level,z+k,.16,2,2.8,0x3b5869)
   }
   for(let z=183;z<550;z+=10)box(x*.16,hill+.05,z,.1,.03,6,0xfbc65e)
   for(let i=0;i<12;i++)palm(x*(29+18*i),0,21+i%3*6,7+i%4)
 }
 for(let z=154;z<170;z+=1.4)box(10,hill+.06,z,4,.07,.6,ivory)
 box(14,hill+3.8,191,2.2,.3,15,0xc33d37)
 sign("TACOS 1986",14.8,hill+4.8,191,11,1.8,'#b82922','#fff4d4',-pi/2)
 interact(11,191,"Tacos 1986","135 Colorado Avenue. Head back across Ocean Avenue to the pier.",5,hill)
 box(0,hill+.2,550,25,.4,14,0xc9b49b)
 for(let x=-10;x<=10;x+=5)rod([x,hill,550],[x,hill+5,550],.14,rail)
 box(0,hill+5,550,25,.35,8,rail)
 sign("4TH  /  COLORADO",0,hill+4,545.8,12,1.8,'#286e83','#fff',pi)
 interact(0,544,'Expo Plaza · Return to the pier',()=>teleport(0,165,0,hill),9,hill)
 // Concrete approach with raised pedestrian strip, rails and portal.
 const angle=-Math.atan((hill-deck)/149), grade=z=>deck+(hill-deck)*z/149
 box(0,grade(74.5)-.42,74.5,10.36,.84,149.4,0xb1a89e,angle)
 box(3.74,grade(74.5)+.04,74.5,2.84,.08,149.4,0xe4d9c9,angle)
 for(const s of [-1,1]){
   box(s*5,grade(74.5)+1,74.5,.19,.19,149.4,ivory,angle)
   for(let z=0;z<149;z+=3)box(s*5,grade(z)+.52,z,.16,1,.16,ivory)
   for(let z=12;z<149;z+=18)box(s*3,grade(z)/2-.3,z,1.3,grade(z)-.6,2,0xaba195)
   box(s*4.8,hill+3.23,149,.42,6.9,.42,0x266ea1)
   rod([s*4.8,hill+6.6,149],[0,hill+7.92,149],.2,0x266ea1)
   block(s*5,74.5,.23,149,14,deck)
   block(s*148,149,285,.4,22,-1)
 }
 sign("SANTA MONICA",0,hill+6.3,149.3,9.8,1.7,'#135596','#fff2c9')
 sign("YACHT HARBOR",0,hill+4.94,149.3,6.7,1,'#133f70','#fcbf50')
 interact(0,154,"Ocean Avenue · Beach shortcut",()=>teleport(-25,-12,0,0),5,hill)
 interact(0,162,"Walk inland · Expo Plaza",()=>teleport(0,540,pi,hill),3,hill)
 // Timber deck with stairs either side of the approach.
 const timber=[0xb07953,0xc28c63,0xc8956b,0xb68156]
 for(let i=0;i<976;i++)box(0,deck-.21,-i*.5-.25,36,.42,.494,timber[(i*79%17)%4])
 for(let z=-2;z>-488;z-=8){
   box(0,deck-.65,z,36,.5,.5,0x715040)
   for(const x of [-16,-8,8,16]){
     rod([x,-.5,z],[x,deck-.4,z],.34,0x634b42)
     block(x,z,.72,.72,4,0)
   }
 }
 for(const s of [-1,1]){
   const x=s*17.8
   box(x,deck+1,-244,.15,.15,488,rail)
   block(x,-244,.18,488,1.1,deck)
   for(let z=-1;z>-488;z-=3)box(x,deck+.5,z,.12,1,.12,rail)
   for(let z=-4;z>-488;z-=18){
     rod([x,deck,z],[x,deck+4,z],.08,rail)
     box(x,deck+4,z,.42,.62,.42,0xffde8c)
   }
   for(let i=0;i<32;i++)box(s*13,deck*(1-i/32)-.14,(i+.5)*22/32,3.81,.28,.69,0xb7a597)
   for(const a of [-1,1])rod([s*13+a*1.88,deck+1,0],[s*13+a*1.88,1,22],.06,rail)
   block(s*8,0,6,.15,1,deck);block(s*16.4,0,3,.15,1,deck)
 }
 block(0,-244,36,488,.39,3.75)
 block(0,-488,36,.25,2,deck)
 block(0,-244,500,.2,2,-1)
 interact(-8,-3,"Beach stairs · Volleyball",()=>teleport(-22,-21,0,0),5.5,deck)
 interact(-21,-19,'Back to the boardwalk',()=>teleport(-12,-4,0,deck),3,0)
 interact(0,-6,'Ride to the end of the pier',()=>teleport(0,-478,pi,deck),4,deck)
 interact(0,-480,'Back to the beach stairs',()=>teleport(-12,-4,0,deck),7,deck)
 // Pacific Park silhouette: twin rims, zigzag spokes, gondolas and coaster.
 const wx=9,wy=deck+22,wz=-137
 for(const s of [-1,1]){
   for(const f of [-1,1])rod([wx+s*7,deck,wz+f*3],[wx,wy,wz],.39,ivory)
   for(let i=0;i<28;i++){
     const point=a=>[wx+18*Math.cos(a),wy+18*Math.sin(a),wz+s*1.7]
     const p=point(i*pi/14)
     rod(p,point((i+1)*pi/14),.19,ivory)
     rod(p,[wx,wy,wz-s],.09,i%2?0x40a6bb:0xffbd58)
     if(s>0){
       box(p[0],p[1]-.8,wz,2.2,1.4,2.6,[0xe25444,0x28669b,0xf6b045][i%3])
       box(p[0],p[1]+.7,wz,2.4,.22,2.9,ivory)
     }
   }
 }
 block(wx,wz,14,7,8,deck)
 for(let i=0;i<94;i++){
   const pt=j=>[-10+5*Math.sin(j*.19),deck+8+4*Math.sin(j*.14),-102-j]
   rod(pt(i),pt(i+1),.28,0xdf493a)
   if(i%4===0){const [x,y,z]=pt(i);rod([x,deck,z],[x,y,z],.19,0xf3b043);block(x,z,.45,.45,6,deck)}
 }
 for(let i=0;i<9;i++){
   const x=i%2?11:-11,z=-19-i*9,c=[0x2f9194,0xc35e51,0xffb543][i%3]
   box(x,deck+2,z,7,4,7,ivory);block(x,z,7,7,4,deck)
   box(x,deck+4,z,8,.5,8,c);box(x*.68,deck+1.8,z,.2,2,5,0x415562)
   for(let j=0;j<10;j++)box(x*.64,deck+3,z-2.7+j*.6,2,.23,.61,j%2?ivory:c)
 }
 // Short rally: tap at the bottom of each return arc. Five friends plus player.
 const cx=-33,cz=-26
 for(const s of [-1,1]){
   box(cx+s*4,.03,cz,.08,.06,16,ivory)
   box(cx,.03,cz+s*8,8,.06,.08,ivory)
   rod([cx+s*4.4,0,cz],[cx+s*4.4,2.55,cz],.09,0xe49a29)
 }
 for(let i=0;i<9;i++)box(cx,1.5+i*.125,cz,8.8,i===8?.09:.018,.02,i===8?ivory:0x384350)
 for(let i=-20;i<=20;i++)box(cx+i*.21,2,cz,.017,1,.02,0x384350)
 for(const [x,z] of [[-2,2],[2,2],[-2,-2],[2,-2],[0,-6]]){
   const skin=x<0?0xad6745:0xd29262
   box(cx+x,1,cz+z,.54,.66,.33,z<0?0xf47059:0x358998)
   box(cx+x,1.55,cz+z,.41,.42,.41,skin)
   box(cx+x,1.75,cz+z,.46,.16,.46,0x392d31)
   for(const s of [-1,1]){
     rod([cx+x+s*.14,0,cz+z],[cx+x+s*.14,.72,cz+z],.1,skin)
     rod([cx+x+s*.25,1.23,cz+z],[cx+x+s*.32,1.08,cz+z-Math.sign(z)*.46],.09,skin)
   }
 }
 const ball=new T.Mesh(new T.SphereGeometry(.24,14,10),new T.MeshStandardMaterial({color:0xffbf29}))
 scene.add(ball)
 let timer=-1,hits=0
 function reset(){timer=-1;hits=0;ball.position.set(cx,.25,cz+5)}
 reset()
 interact(cx,cz+5,'Volleyball · Serve / return',()=>{
   if(timer<0){teleport(cx,cz+5.8,0,0);timer=0;return}
   if(timer>=2.35){
     if(++hits===3){reset();message('Three returns','Six of us on the sand in Santa Monica.')}
     else timer=0
   }
 },4,0)
 update(dt=>{
   if(timer<0)return
   timer+=dt
   if(timer>3.38){reset();message('Ball down','Serve again. Tap return as the ball drops on your side, three times.');return}
   const t=Math.min(1,timer/3),f=1-Math.abs(2*t-1)
   ball.position.set(cx,1.25+Math.sin(f*pi)*4,cz+5-10*f)
 })
 box(-28,.07,-17,2,.12,1.2,0xec8954)
 box(-28,.21,-17,.84,.19,.74,0x354460)
 box(-28,.34,-17.37,.47,.24,.34,0x455778)
 for(const s of [-1,1])box(-28+s*.45,.2,-17,.2,.16,.76,0x354460,0,s*.26)
 collect(-28,.4,-17,'santa-hoodie','Santa Monica hoodie','We all bought hoodies in Santa Monica.')
 interact(-26,-13,'Three on three','Stand by the ball and serve. Tap return as it drops back on your side. Keep it alive for three returns.',3,0)
 setBounds(-115,115,-487,553)
 setGround((x,z,last=deck)=>{
   if(z>=149)return hill
   if(z>=0&&Math.abs(x)<5.2&&last>3)return grade(z)
   if(z>=0&&z<=22&&Math.abs(Math.abs(x)-13)<1.91)return deck*(1-z/22)
   if(z<=0&&Math.abs(x)<=18&&last>3)return deck
   return 0
 })
 setSpawn(-4,-5,0,deck)
 batch(cubes,new T.BoxGeometry())
 batch(sticks,new T.CylinderGeometry(1,1,1,7))
}


function addPondIce(pond){
 const group=G(pond);group.name='Pond edge ice';
 const rand=rng(620),ice=new Q.MeshPhysicalMaterial({
  color:'#b8e2ef',roughness:.35,metalness:.07,clearcoat:.5,transparent:true,opacity:.89,
 });
 for(const [x,z,rx,rz,turn] of [[-6.1,-1.45,1.07,.60,-.4],[-3.5,-4.42,1.22,.58,.12],[-4.8,3.06,1.36,.61,.55],[4.23,4.42,1.18,.48,-.26],[7.2,-2.3,1.02,.53,.77],[7.02,2.62,.81,.5,-.39]]){
  const floe=G(group,x,.124,z);floe.rotation.y=turn;
  const shape=new Q.Shape();
  for(let i=0;i<11;i++){
   const a=i*Math.PI*2/11,r=.8+rand()*.21;
   const xx=rx*r*Math.cos(a),zz=rz*r*Math.sin(a);
   i?shape.lineTo(xx,zz):shape.moveTo(xx,zz);
  }
  shape.closePath();
  const sheet=mesh(floe,ice,new Q.ShapeGeometry(shape),0,0,0);sheet.rotation.x=-Math.PI/2;sheet.castShadow=false;
  for(let j=0;j<3;j++){
   const a=.17+j*.26;
   L(floe,'#e1eff3',[-rx*.58,a*.012,rz*(a-.32)],[rx*(.09+j*.08),.013,rz*(a-.49)],.012,5).castShadow=false;
  }
  S(floe,'#eaf6f8',-rx*.22,.014,rz*.27,rx*.48,.025,rz*.24).castShadow=false;
 }
}

function hideHolidayGift(){
 const button=document.getElementById('holidayGift');
 if(button)button.hidden=true;
}

function addSantaFlyover(p){
 const red='#a62b39',gold='#e4b367',cream='#fff2dc',wood='#644030';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const flying=G(p);flying.name='Santa sleigh';flying.userData.dynamic=true;flying.visible=false;
 B(flying,red,-1.36,.37,0,1.63,.46,.98,.16);
 B(flying,red,-2.19,.55,0,.38,.78,1,.12);
 B(flying,gold,-1.33,.66,0,1.63,.065,1.02,.03);
 for(const z of [-.47,.47]){
  L(flying,gold,[-2.23,.02,z],[-.52,.02,z],.047);
  L(flying,gold,[-.52,.02,z],[-.27,.23,z],.047);
  for(const x of [-1.99,-.75])L(flying,gold,[x,.04,z],[x,.37,z],.04);
 }
 S(flying,red,-1.3,.91,0,.31,.43,.33);
 S(flying,'#e9b595',-1.2,1.36,0,.205,.217,.208);
 S(flying,cream,-1.06,1.24,0,.17,.179,.20);
 C(flying,red,-1.24,1.61,0,0,.21,.36,12).rotation.z=.34;
 C(flying,cream,-1.21,1.48,0,.22,.22,.064,14);
 S(flying,cream,-1.33,1.79,0,.077,.077,.077);
 S(flying,'#8f6340',-1.91,.73,0,.31,.43,.36);
 const runners=[];
 for(let i=0;i<3;i++){
  const r=G(flying,.65+i*1.65,.22,0);runners.push(r);
  S(r,wood,0,.36,0,.44,.25,.21);
  L(r,wood,[.22,.43,0],[.41,.79,0],.13);
  S(r,'#8d6042',.53,.79,0,.233,.15,.139);
  S(r,i===2?'#eb4538':'#3d2a25',.735,.777,0,.069,.063,.081);
  for(const side of [-1,1]){
   for(const x of [-.21,.25])L(r,wood,[x,.26,side*.12],[x-.16,-.06,side*.17],.044,6);
   L(r,gold,[.46,.86,side*.074],[.38,1.16,side*.15],.027,6);
   L(r,gold,[.41,1.01,side*.12],[.57,1.13,side*.19],.022,6);
   L(flying,gold,[-.65,.69,side*.25],[r.position.x+.42,.78,side*.1],.014,6);
  }
 }
 const gift=G(p);gift.name='Santa’s present';gift.userData.dynamic=true;gift.visible=false;
 B(gift,red,0,.25,0,.58,.48,.58,.042);
 B(gift,'#bd3b45',0,.48,0,.64,.102,.64,.021);
 B(gift,cream,0,.538,0,.125,.031,.646);
 B(gift,cream,0,.539,0,.646,.033,.125);
 for(const d of [-1,1]){
  T(gift,gold,d*.079,.608,0,.075,.025).rotation.z=d*.38;
  B(gift,cream,d*.295,.25,0,.016,.46,.12);
 }
 let button=document.getElementById('holidayGift');
 if(!button){
  button=document.createElement('button');button.id='holidayGift';button.hidden=true;
  button.textContent='Open gift';button.setAttribute('aria-label','Open Santa’s present');
  button.style.cssText='position:fixed;z-index:5;transform:translate(-50%,-100%);font-size:12px;padding:7px 11px;background:#fff2d8;color:#8a2830;white-space:nowrap';
  document.body.append(button);
 }
 let elapsed=0,flight=-1,next=22+Math.random()*16,landed=false,direction=1;
 const landing=[[1.8,2.2],[-2.25,1.8],[4.5,1.1],[-4.4,1.15]];
 let ground=landing[0];
 const use=()=>{if(!landed||active!==0||activity||modal.open)return;landed=false;gift.visible=false;button.hidden=true;page('Merry Christmas and happy holidays','',[['Back to exploring',()=>{}]]);};
 button.onclick=use;
 const target=v3();
 p.userData.updateHolidayGift=()=>{
  button.hidden=true;
  if(!landed||activity||modal.open)return;
  target.copy(gift.position).add(v3(0,.92,0)).project(cam);
  if(Math.abs(target.x)>.94||Math.abs(target.y)>.88)return;
  button.hidden=false;
  button.style.left=(target.x+1)*50+'%';button.style.top=(1-target.y)*50+'%';
 };
 anim((t,dt)=>{
  if(document.hidden||activity||modal.open)return;
  elapsed+=dt;
  if(elapsed>=next){
   flight=elapsed;next+=22+Math.random()*16;direction=Math.random()>.5?1:-1;
   ground=landing[Math.floor(Math.random()*landing.length)];landed=false;
   gift.visible=false;flying.visible=!reduced;
  }
  if(flight<0)return;
  const u=(elapsed-flight)/7;
  const height=8.8+.68*Math.sin(u*Math.PI);
  if(u<=1&&!reduced){
   flying.position.set(ground[0]+direction*(u-.47)*48,height,ground[1]);
   flying.rotation.y=direction===1?0:Math.PI;
   runners.forEach((reindeer,i)=>{reindeer.position.y=.22+Math.sin(t*6+i*.9)*.10;});
  }else flying.visible=false;
  if(u>=.47&&u<.78&&!reduced){
   const drop=(u-.47)/.31;gift.visible=true;
   gift.position.set(ground[0]+direction*Math.sin(drop*Math.PI)*.44,.035+(height-.035)*(1-drop*drop),ground[1]);
   gift.rotation.y=drop*4.5;
  }else if(u>=.78){
   gift.visible=true;gift.position.set(ground[0],.035,ground[1]);gift.rotation.y=.27;
   landed=true;flight=-1;
  }
 });
}

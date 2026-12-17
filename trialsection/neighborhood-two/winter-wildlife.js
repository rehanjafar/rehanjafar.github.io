// Snow figures belong on the lawns, not on the walking or tennis surfaces.
function addWinterWildlife(p){
 const snow='#f7f8f4',coal='#282c34',twig='#785643',cream='#fff0d4';
 for(const [x,z,turn,scarf] of [[-5.7,4.4,.72,'#b5413e'],[5.9,5.8,.38,'#336663'],[-9.7,-4.65,.78,'#a4393b'],[-1.6,14.7,.46,'#4c646f']]){
  const g=G(p,x,.025,z);g.name='Lawn snowman';g.rotation.y=turn;
  S(g,snow,0,.36,0,.51,.39,.49);
  S(g,snow,0,.86,0,.39,.33,.38);
  S(g,snow,0,1.35,0,.29,.28,.28);
  C(g,scarf,0,1.115,0,.28,.31,.10,16);
  B(g,scarf,.20,1.00,.30,.135,.26,.065,.020).rotation.z=.22;
  for(const y of [.73,.90,1.00])S(g,coal,0,y,.365,.036,.036,.026);
  for(const side of [-1,1]){
   S(g,coal,side*.095,1.42,.266,.036,.038,.027);
   L(g,twig,[side*.32,.94,0],[side*.66,1.17,.055],.026);
   L(g,twig,[side*.55,1.09,.04],[side*.66,1.25,.155],.016);
  }
  C(g,'#e87938',0,1.35,.32,0,.067,.222,9).rotation.x=Math.PI/2;
  C(g,coal,0,1.58,0,.302,.302,.06,18);
  C(g,coal,0,1.71,0,.175,.20,.24,14);
  C(g,scarf,0,1.63,0,.204,.204,.055,16);
  hit(x,z,1,1);
 }
 const orange='#d96b2c',rust='#af4c26',paws='#482e2b';
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const trails=[
  [[-3.25,3.65],[-1.85,4.1],[-1.05,5.45],[-1.65,7.15],[-3.25,7.1],[-3.60,5.55]],
  [[2.65,4.2],[4.1,4.1],[4.95,5.0],[4.7,6.6],[3.6,8.0],[2.7,6.7]],
 ];
 trails.forEach((points,i)=>{
  const route=new Q.CatmullRomCurve3(points.map(([x,z])=>v3(x,.04,z)),true);
  const fox=G(p);fox.name='Orange fox';fox.userData.dynamic=true;fox.scale.setScalar(1.03);
  shade(fox,0,0,1.65,.77,.009);
  const body=G(fox);
  S(body,orange,0,.51,0,.29,.26,.59);
  S(body,cream,0,.45,.35,.23,.23,.27);
  const head=G(body,0,.70,.48);
  S(head,orange,0,0,0,.22,.22,.24);
  S(head,cream,0,-.067,.19,.169,.101,.18);
  S(head,paws,0,-.038,.344,.055,.044,.047);
  for(const side of [-1,1]){
   C(head,rust,side*.145,.251,-.03,0,.098,.27,4).rotation.z=-side*.16;
   C(head,cream,side*.15,.228,.020,0,.056,.18,4).rotation.z=-side*.17;
   S(head,paws,side*.129,.043,.16,.03,.034,.03);
  }
  const tail=G(body,0,.53,-.46);
  S(tail,orange,0,.075,-.32,.19,.18,.46).rotation.x=.22;
  S(tail,cream,0,.17,-.645,.128,.116,.19).rotation.x=.23;
  const legs=[];
  for(const x of [-1,1])for(const z of [-1,1]){
   const leg=G(body,x*.167,.43,z*.31);
   C(leg,rust,0,-.122,0,.070,.054,.27,7);
   C(leg,paws,0,-.315,0,.053,.044,.13,7);
   S(leg,paws,0,-.365,.041,.06,.042,.093);
   legs.push([leg,x*z]);
  }
  const sample=t=>{
   const cycle=(t+5+i*9)%27;
   const elapsed=Math.min(cycle,9)+Math.max(0,Math.min(cycle-15,9));
   const walking=cycle<9||(cycle>=15&&cycle<24),u=((Math.floor((t+5+i*9)/27)*18+elapsed)*.061)%1;
   const v=route.getPointAt(u),dir=route.getTangentAt(u);
   fox.position.copy(v);fox.rotation.y=Math.atan2(dir.x,dir.z);
   const step=elapsed*9.3;
   for(const [leg,phase] of legs)leg.rotation.x=still||!walking?0:Math.sin(step)*phase*.29;
   body.position.y=still||!walking?0:.027*Math.sin(step)**2;
   tail.rotation.y=still?0:.19*Math.sin(t*2.5+i);
   head.rotation.y=still||walking?0:.28*Math.sin(t*1.4);
  };
  sample(0);if(!still)anim(sample);
 });
}

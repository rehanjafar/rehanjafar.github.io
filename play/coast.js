function sea(p,level,coast){
 const m=new Q.ShaderMaterial({uniforms:{u:{value:0},edge:{value:coast?1:0}},vertexShader:`
 varying vec3 pos;void main(){vec4 v=modelMatrix*vec4(position,1.);pos=v.xyz;gl_Position=projectionMatrix*viewMatrix*v;}`,fragmentShader:`
 varying vec3 pos; uniform float u,edge;
 float rand(vec2 p){return fract(sin(dot(p,vec2(137.1,311.7)))*43758.54);}
 float noise(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);return mix(mix(rand(a),rand(a+vec2(1,0)),b.x),mix(rand(a+vec2(0,1)),rand(a+vec2(1,1)),b.x),b.y);}
 void main(){
 vec2 q=pos.xz;float t=u*.45;
 float n=noise(q*.26+t*.2),s=noise(q*vec2(2.,1.)+t);
 float d=length(max(abs(q-vec2(-38.,0.))-vec2(12.,21.),vec2(0.)))+n*1.8+sin(q.y*.7+t)*.48;
 float r=noise(vec2(q.x-q.y,(q.x+q.y)*6.)+t);
 vec3 col=mix(vec3(.047,.238,.30),vec3(.2,.53,.48),.4*n+.35*s+.25*r);
 float foam=1.-smoothstep(.08,.44,abs(sin(d*1.85+t*2.+s*.36)));
 col+=edge*(1.-smoothstep(0.,7.,d))*(vec3(.27,.23,.13)+foam*.36);
 col+=smoothstep(.86,.98,r)*vec3(.53,.38,.16);
 col+=.14*smoothstep(13.,58.,length(q));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`})
 let plane=mesh(p,m,new Q.PlaneGeometry(480,480),0,level,0);plane.castShadow=false;plane.rotation.x=-Math.PI/2;plane.userData.dynamic=true
 anim(t=>m.uniforms.u.value=t)
}
function lamp(p,x,z){
 let dark='#35434a';C(p,dark,x,1.56,z,.045,.09,3.1);C(p,dark,x,.24,z,.13,.19,.5);C(p,'#ffd993',x,3.27,z,.2,.14,.46,6);C(p,dark,x,3.58,z,.06,.33,.2,6);S(p,dark,x,3.74,z,.066,.1,.066);shade(p,x,z,.75,.65)
}
function bench(p,x,z,ang=0){
 let q=G(p,x,0,z);q.rotation.y=ang
 for(let j=-1;j<=1;j++){B(q,'#ac6037',0,.52,j*.19,2.1,.09,.17,.025);B(q,'#b86941',0,.94+j*.17,-.29,2.1,.15,.08,.02)}
 for(let i of [-.8,.8]){B(q,'#364a49',i,.56,-.28,.08,1.1,.08);B(q,'#364a49',i,.25,.22,.08,.5,.08)}
 shade(q,0,0,3,1.4)
}
function beach(p){
 const random=rng(215),wood='#956746',cream='#fff6d6',teal='#197f8b',red='#cf4932'
 sea(p,-2.5,true)
 B(p,'#e8be84',-38,-1.78,0,24,3.5,43,.6)
 for(let j=0;j<3;j++)B(p,'#f0c589',-26+j*.65,-1.6-j*.66,0,2,2,42,.25)
 B(p,wood,1,-.39,0,54,.52,27)
 for(let i=0;i<180;i++){
 let x=-25.85+i*.3
 B(p,['#d4a57a','#d2a179','#dfb384','#cfa17a'][i%4],x,-.082,0,.292,.16,27)
 for(let z of [-12,-3,3,12])C(p,'#72554a',x,0,z,.021,.021,.009,6)
 }
 for(let side of [-1,1]){
 for(let j=-26;j<28;j+=2){
 let z=13.35*side
 B(p,cream,j+1,.96,z,2,.1,.12);B(p,teal,j+1,.4,z,2,.12,.08)
 B(p,cream,j,.53,z,.13,1.1,.13)
 for(let k=1;k<8;k++)B(p,cream,j+k*.25,.58,z,.04,.8,.04)
 for(let i=0;i<3;i++)C(p,wood,j,-1.9,z-side*(.3+i*5),.22,.25,3.3)
 L(p,wood,[j,-2.5,z],[j+2,-.48,z],.085)
 }
 for(let j=-23;j<28;j+=6)lamp(p,j,side*12.8)
 for(let j=-12;j<18;j+=5)lamp(p,j,side*3.25)
 for(let j=0;j<50;j++){
 let x=-15+j*.7,z=side*3.3,y=3.35-.62*Math.abs(Math.sin((x+12)*Math.PI/5)),b=x+.7
 L(p,'#594034',[x,y,z],[b,3.35-.62*Math.abs(Math.sin((b+12)*Math.PI/5)),z],.018)
 S(p,['#ffcf69','#ff7355',cream,'#60d5dc'][j%4],x,y-.087,z,.075,.11,.075)
 }
 }
 for(let j=-12;j<=12;j+=2){B(p,cream,27.85,.5,j,.15,1.1,.13);B(p,cream,27.85,.95,j,.1,.12,2.2)}
 for(let j of [-10,-6,6,10]){bench(p,26,j,-Math.PI/2);hit(26,j,.7,2.15)}
 for(let i=0;i<4;i++){L(p,'#504038',[27,.3,i-2],[30,2.8,i-2],.038);L(p,cream,[30,2.8,i-2],[30,-2.6,i-2],.012)}
 shoreDetails(p);rides(p);midway(p);hit(3,-8.1,31,10.1);hit(-20,-8,9,9);hit(1,8.5,32,9.5)
 for(let z of [-3,3]){C(p,teal,-25,2.45,z,.2,.29,4.9);C(p,cream,-25,4.89,z,.33,.33,.15)}
 for(let k of [-1,1])hit(-25,3*k,.45,.45);let gate=G(p,-25,4.26,0);gate.rotation.y=Math.PI/2;B(gate,teal,0,0,0,6.8,1.2,.32,.12)
 txt(gate,'SANTA MONICA',0,.14,.17,6.16,.73,teal,cream);txt(gate,'YACHT HARBOR  •  SPORT FISHING',0,-.37,.17,5,.29,teal,cream)
 for(let j of [-18,-11,-5,8,12,18]){
 let x=-31-random()*7;tree(p,x,j,'palm',.93+random()*.32,22+j);hit(x,j,.75,.75);shade(p,x,j,4,4)
 }
 for(let i=0;i<6;i++){
 let x=-43+random()*3,z=(i%2?1:-1)*(6+Math.floor(i/2)*5)
 C(p,cream,x,1,z,.045,.045,2.4)
 for(let j=0;j<10;j++){
 let o=mesh(p,j%2?cream:[red,teal,'#ffad35'][i%3],new Q.CylinderGeometry(.08,1.48,.62,4,1,false,j*Math.PI/5,Math.PI/5),x,2.25,z);o.material.side=Q.DoubleSide
 }
 shade(p,x,z,4,4);B(p,i%2?red:teal,x+1.1,.027,z,.94,.035,1.92,.015);hit(x,z,.35,.35)
 }
 for(let j=0;j<300;j++){let x=-46+20*random(),z=random()*41-20;S(p,j%2?'#ca9960':'#ffe1ac',x,-.022,z,.05,.014,.038)}
 for(let j of [-1,1])npc(p,-31+j,6,-j*.75,j>0?'#c88046':'#456794')
 bench(p,-31,5,0)
 for(let [x,z,a,col] of [[-9,-2,.3,red],[4,2,3,teal],[18,4,1,cream],[27,2,2,red],[-19,2,2,'#6fa893']])npc(p,x,z,a,col)
 // Lifeguard station
 let hut=G(p,-30,0,15);hut.rotation.y=1.84
 for(let x of [-1,1])for(let z of [-1,1])B(hut,'#926646',x,.71,z,.16,1.47,.16)
 B(hut,'#84c4cd',0,1.51,0,3.5,.22,3.8);B(hut,'#8dd3da',0,2.55,-.36,2.85,2.1,2.31)
 B(hut,'#314665',0,2.99,.82,2.47,.88,.1);B(hut,cream,0,3.72,-.36,3.35,.18,2.97)
 B(hut,'#84c4cd',0,.78,3.6,1.38,.16,4.2).rotation.x=.393
 txt(hut,'LIFEGUARD   17',0,2.09,.85,2.05,.41,red,cream);hit(-30,15,3.5,3.5)
}
function shoreDetails(p){
 const sand='#f5cc91',milk='#fff1cf',red='#d2583b',navy='#284865',teal='#198c8b',rand=rng(65)
 const court=G(p,-38,.025,-3)
 for(let d of [-1,1]){
  B(court,milk,d*2.75,0,0,.055,.02,9);B(court,milk,0,0,d*4.5,5.5,.02,.055)
  C(court,red,d*3,1.25,0,.062,.077,2.5);C(court,milk,d*3,2.52,0,.076,.076,.1)
  hit(-38+d*3,-3,.14,.14)
 }
 for(let i=0;i<=34;i++)B(court,navy,-3+i*6/34,1.94,0,.013,.89,.013)
 for(let k=0;k<7;k++)B(court,k%6?navy:milk,0,1.5+k*.15,0,6,k%6?.012:.069,.016)
 const ball=S(court,'#ffcd2d',0,.18,2,.17,.17,.17)
 const stripe=T(court,milk,0,.18,2,.16,.018);stripe.rotation.x=.87
 npc(p,-39,-6,.35,red);npc(p,-37,0,3.4,teal)
 const rack=G(p,-33,0,-12.8);rack.rotation.y=1.3
 B(rack,teal,0,1,0,4.3,2,2.1,.09)
 B(rack,navy,0,1.45,1.06,3.4,.85,.04)
 B(rack,milk,0,1.02,1.19,4,.11,.51)
 for(let i=-5;i<=5;i++)B(rack,i%2?red:milk,i*.41,2.3,.16,.421,.18,2.96,.045).rotation.x=.16
 txt(rack,'SURF RENTALS',0,2.57,1.05,3.6,.64,navy,milk)
 for(let j=-3;j<=3;j++){
 let group=G(rack,j*.55,1,1.84);group.rotation.x=-.24
 S(group,[navy,red,'#ffc041',teal][(j+3)%4],0,0,0,.255,1.09,.063)
 B(group,milk,0,0,.051,.036,1.73,.014)
 }
 hit(-33,-12.8,3.7,4.5)
 for(let n=0;n<58;n++){
 let a=-48+21*rand(),b=(n%2?1:-1)*(19.9+rand()*1.6)
 S(p,n%3?sand:'#dfae76',a,-.08,b,.36+rand(),.16+rand()*.38,.55)
 for(let k=-2;k<=2;k++)C(p,k%2?'#bca455':'#94a954',a+k*.074,.23,b,.007,.059,.4+rand()*.57,5).rotation.z=-k*.27
 }
 for(let n=0;n<17;n++){
 let v=-31+Math.sin(n*.2)*1.1+n%2*.28
 S(p,'#c59058',v,-.024,4.2-n*.4,.061,.008,.143)
 }
 for(let a of [-44,-41,-37]){
 let q=G(p,a,.02,10+rand()*3)
 C(q,'#d9a361',0,.3,0,.58,.68,.6)
 for(let k of [-1,1])for(let j of [-1,1])C(q,'#e4af72',k*.47,.41,j*.47,.24,.29,.82)
 C(q,'#f0cc92',0,.73,0,.245,.3,.7)
 L(q,navy,[0,1,0],[0,1.7,0],.015);B(q,red,.19,1.59,0,.38,.2,.022)
 }
}

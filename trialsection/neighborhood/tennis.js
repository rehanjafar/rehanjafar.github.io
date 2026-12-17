const familyTennis=places.find(place=>place[3]==='Family tennis');
familyTennis[5]='My dad, my brothers and I would play for hours. Move left or right with A/D, the arrows, or the on-screen stick. Hit when the ball reaches your side. Five returns win the rally. You can leave anytime.';
familyTennis[7]=playNeighborhoodTennis;

function playNeighborhoodTennis(){
 const exit=$('#leaveMatch'),rotate=$('#rotate'),oldAngle=angle,ball=S(scene,'#e5fe3d',21,1,13,.18,.18,.18);
 const bat=G(scene,10.35,.85,13.37);
 T(bat,'#ce4132',0,.35,0,.28,.034);B(bat,'#373634',0,-.09,0,.05,.4,.05);
 for(let i=-3;i<=3;i++){const l=Math.sqrt(.074-(i*.071)**2)*2;B(bat,'#fafadc',i*.071,.35,0,.009,l,.012);B(bat,'#fafadc',0,.35+i*.071,0,l,.009,.012)}
 bat.rotation.y=1.55;
 const mark=G(scene);
 const rim=T(mark,'#fff1bc',0,.075,0,.28,.025);rim.rotation.x=-Math.PI/2;
 const center=13,playerX=10.15,oppX=21,lanes=[-1.4,1.5,-.95,1.2,-1.62];
 let hits=0,shot=0,progress=0,outbound=false,lane=center+lanes[0];
 const nearBall=()=>Math.abs(pz-lane)<.62;
 const inWindow=()=>progress>=.82&&progress<=1.04;
 function newShot(){outbound=false;progress=0;lane=center+lanes[++shot%lanes.length]}
 px=playerX;pz=center;yaw=Math.PI/2;angle=Math.PI*.33;path=[];
 exit.hidden=false;exit.onclick=stopGame;rotate.disabled=true;
 note('Move left or right to meet the ball, then hit.',2900);
 activity={
  lock:true,look:v3(15.5,.42,13),zoom:19,lift:46,label:'Rally · 0 / 5',
  strafe:(horizontal,dt)=>{pz=Q.MathUtils.clamp(pz-horizontal*dt*4.35,10.2,15.8)},
  clean:()=>{
   scene.remove(ball,bat,mark);angle=oldAngle;rotate.disabled=false;exit.hidden=true;exit.onclick=null;
   if(document.activeElement===exit)canvas.focus();
   px=16;pz=7.1;path=[];
  },
  tick:dt=>{
   progress+=dt*(outbound?1.02:.69+hits*.035);
   const p=Q.MathUtils.clamp(progress,0,1),travel=outbound?1-p:p;
   ball.position.set(oppX+(playerX-oppX)*travel,.83+1.55*Math.sin(Math.PI*travel),center+(lane-center)*travel);
   bat.position.z=pz+(lane<pz?-.27:.27);bat.rotation.z=outbound?-.4-1.05*(1-p)**5:-.4;
   mark.visible=!outbound;mark.position.set(playerX+.24,0,lane);
   if(outbound&&progress>=1)newShot();
   else if(!outbound&&progress>1.13){hits=0;newShot();note('Missed. Follow the ball to either side.',1550)}
   activity.label=!outbound&&inWindow()&&nearBall()?'Hit now!':'Rally · '+hits+' / 5';
  },
  act:()=>{
   // Space and the Return control share the same timing and position check.
   if(outbound)return;
   if(!inWindow())return note('Wait until the ball gets closer.',750);
   if(!nearBall())return note('Move '+(pz>lane?'right':'left')+' to reach it.',850);
   outbound=true;progress=0;hits++;
   if(hits===5){award('Tennis ball');stopGame();note('Five returns! Tennis ball collected.')}
  }
 };
}

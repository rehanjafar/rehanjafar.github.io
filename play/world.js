const canvas=$('canvas'),c=canvas.getContext('2d',{alpha:false}),round=Math.round,abs=Math.abs,sin=Math.sin
let w,h,base,sky,x=0,y=0,dir='down',bike=false,target=null,last=0,near=0,fox=3,goose=14
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function resize(){
 let scale=Math.min(innerWidth/202,Math.max(1.7,Math.min(innerHeight/281,innerWidth/425)))
 w=canvas.width=round(innerWidth/scale);h=canvas.height=round(innerHeight/scale)
 sky=round(Math.min(h*.42,156));base=sky+round((h-sky)*.45);c.imageSmoothingEnabled=false
}
resize();addEventListener('resize',resize)
const rect=(x,y,a,b,col)=>{c.fillStyle=col;c.fillRect(round(x),round(y),a,b)}
const rand=n=>Math.abs(Math.sin(n*312.38+27)*47714)%1
function pond(u,v,t){
 for(let j=-34;j<=34;j++){
 let r=round(Math.sqrt(1-j*j/1200)*63+2*sin(j*.3))
 rect(u-r-4,v+j,2*r+8,1,'#c1b65e')
 rect(u-r,v+j,2*r,1,j<-29?'#455669':j<-23?'#407986':j<18?'#569598':'#77b7a0')
 }
 for(let k=0;k<53;k++){
 let a=u+rand(k)*94-47,b=v+rand(k+22)*42-21
 rect(a+sin(t+k)*3,b,2+round(rand(k)*6),1,k%4?'#93c3aa':'#ffdaa1')
 if(k%9===0){rect(a,b,9,3,'#397868');rect(a+1,b-1,6,2,'#88af54');rect(a+3,b-2,3,2,'#ffafba')}
 }
 for(let k=0;k<3;k++){let a=u+31*sin(t*.6+k*2),b=v+14*sin(t+k*2);rect(a,b,7,3,k?'#ff8045':'#ffd556');rect(a+2,b,2,2,'#ffe7bb');rect(a-2,b+sin(t*6),2,2,'#ffd594')}
}
function wheel(u,v,t){
 for(let j=0;j<49;j++)for(let side of [-1,1])rect(u+side*j*.4,v+j,3,1,'#633655')
 for(let k=0;k<240;k++){
 let a=k*Math.PI/120+t*.14
 rect(u+40*sin(a),v+40*Math.cos(a),2,2,k%5?'#9a4250':'#ffdf85')
 if(k%20===0){
 for(let r=0;r<40;r++)rect(u+r*sin(a),v+r*Math.cos(a),1,1,'#993b52')
 let l=u+40*sin(a)-4,b=v+40*Math.cos(a)
 rect(l,b,9,7,'#582945');rect(l+1,b+1,7,3,'#ffdd89');rect(l+1,b+4,7,2,'#ed6150')
 }
 }
 rect(u-4,v-4,9,9,'#ffca66')
}
const scroll=()=>round(Math.max(0,y-16)*.84)
function draw(t,moving){
 let offset=round(w/2-x),v=base-scroll()
 let bank=sky-scroll();backdrop(c,w,Math.max(16,bank),t,x)
 rect(0,bank,w,h,'#95af58')
 rect(0,bank,w,4,'#6a5960');rect(0,bank,w,2,'#ffce8e')
 rect(0,v-19,w,40,'#b37e56');rect(0,v-17,w,36,'#ffce8c');rect(0,v-14,w,30,'#edb97d')
 let low=Math.floor(-offset/154)-1,high=Math.ceil((w-offset)/154)+1
 for(let i=low;i<=high;i++){
 let u=i*154+offset
 for(let k=0;k<320;k++){
 let a=u-77+rand(k+9)*154,b=bank+5+rand(k+19)*(h-bank)
 if(abs(b-v)<22){if(k%4===0)rect(a,b,4,1,k%3?'#d99b69':'#ffdc9c');continue}
 rect(a,b,3,1,k%2?'#b1c461':'#73984f')
 if(k%6===0){rect(a,b,1,3,'#487449');rect(a-1,b-1,3,2,['#ffe5ad','#ef7476','#ffbc45'][k%5%3])}
 }
 for(let a=-72;a<78;a+=12){
 rect(u+a,bank-7,2,10,'#734253');rect(u+a,bank-6,12,2,'#99624f');rect(u+a,bank-7,12,1,'#ffc689')
 }
 if(i<0||i>=stops.length){for(let a=-60;a<=60;a+=36)prop(c,a%5?'tree':'sakura',u+a,v-19,i+a);continue}
 let [,type]=stops[i]
 rect(u-78,v+97,155,27,'#c08a5e');rect(u-78,v+99,155,23,'#e6af72')
 rect(u-13,v+18,26,94,'#e6af72')
 if(i%3===0){
 pond(u,v+62,t)
 for(let j=0;j<14;j++){rect(u-13,v+22+j*6,26,6,'#854c42');rect(u-12,v+22+j*6,24,5,j%2?'#d77f4c':'#ef995b')}
 for(let k of [-13,12]){rect(u+k,v+21,2,84,'#7b4445');for(let j=0;j<5;j++){rect(u+k-1,v+19+j*20,4,6,'#663846');rect(u+k-1,v+19+j*20,4,2,'#ffce7a')}}
 }
 else if(i===5){
 rect(u-56,v+32,112,54,'#ffdfac');rect(u-54,v+34,108,50,'#538e7a');rect(u-1,v+34,2,50,'#fff0ce');rect(u-54,v+57,108,2,'#fff0ce')
 }else{prop(c,'bench',u+19,v+52,i);prop(c,i===10?'palm':'tree',u-42,v+74,i)}
 for(let k=0;k<4;k++)prop(c,i===9?'palm':k%3?'tree':'sakura',u-68+k*40,bank+23+rand(k)*5|0,k+i*7)
 if(i===9)wheel(u-32,v-72,t);if(!i){prop(c,'house',u-76,v-23,43);prop(c,'sakura',u-43,v-22,34)}
 prop(c,i===9?'palm':'sakura',u+65,v-22,i+2)
 prop(c,'lamp',u+48,v-18,i)
 if(['kid','friend','dad'].includes(type))actor(c,u,v-22,'down',false,false,t,type)
 else prop(c,type,u,v-21,i)
 let b=v-48-round(sin(t*3)*2)
 if(type==='school'||type==='house'||type==='lab'||type==='palm')b=v-39
 rect(u-5,b-8,11,10,'#4b2a41');rect(u-3,b+2,7,2,'#4b2a41');rect(u-1,b+4,3,2,'#4b2a41')
 rect(u-4,b-7,9,8,seen.has(stops[i][0])?'#9ed79c':'#ffdc74');rect(u-1,b-6,2,4,'#512c41');rect(u-1,b-1,2,1,'#512c41')
 if(i===fox&&!seen.has('fox'))actor(c,u+35,v+15,'left',false,false,t,'fox')
 if(i===goose)actor(c,u-40,v+12,'right',true,false,t,'goose')
 }
 actor(c,round(w/2),v+round(y),dir,moving,bike,t,'hero')
 if(seen.has('fox'))actor(c,round(w/2)+(dir==='left'?21:-21),v+round(y)+5,dir,moving,false,t,'fox')
 for(let i=low;i<=high;i++){
 let a=offset+154*i+78
 for(let j=0;j<7;j++)prop(c,j%2?'tree':'sakura',a-76+j*24,v+199+j%3*9,i+j)
 prop(c,i===9?'palm':'sakura',a,v+88,i)
 }
 for(let k=0;k<42;k++){
 let a=(rand(k)*w+t*10+sin(t+k)*5+w)%w,b=(rand(k+31)*h+t*(5+k%6))%h
 rect(a,b,2,1,'#ffe3ca');rect(a+1,b-1,2,1,'#ff9aaa')
 }
}
function toggle(){bike=!bike;$('#bike').setAttribute('aria-pressed',bike);$('#bike').textContent=bike?'Walk':'Bike'}
$('#bike').onclick=toggle
function interact(){if(y>20){target={x:near*154,y:0};return}if(abs(x-near*154)<40)read(near);else target={x:near*154,y:0,i:near}}
$('#action').onclick=interact
addEventListener('keydown',e=>{
 if(panel.open||e.ctrlKey||e.metaKey||e.altKey)return
 let k=e.key.toLowerCase()
 if(k===' '&&document.activeElement.tagName==='BUTTON')return
 if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault()
 if(e.repeat)return
 if(k==='shift')toggle()
 else if(k==='j'||k==='m')list(false)
 else if(k==='e'||k===' ')interact()
 else {keys.add(k);target=null}
})
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
addEventListener('blur',()=>keys.clear())
canvas.onpointerdown=e=>{
 let a=x+e.clientX*w/innerWidth-w/2,b=e.clientY*h/innerHeight-base+scroll(),i=round(a/154)
 if(abs(a-fox*154-35)<17&&abs(b-8)<17){save('fox');flash('A fox joins you! My favourite Pokémon is Hisuian Zorua.');return}
 if(abs(a-goose*154+40)<17&&abs(b-5)<17){save('goose');flash('A Waterloo goose dropped a feather.');return}
 if(stops[i]&&i%3===0&&abs(a-i*154)>14&&abs(a-i*154)<60&&abs(b-62)<31){save('koi');flash('You spotted a golden koi!');return}
 if(stops[i]&&abs(a-i*154)<50&&b<-9&&b>-110)target={x:i*154,y:0,i}
 else target={x:Math.max(-53,Math.min(a,154*(stops.length-1)+53)),y:b>88?110:b>20?Math.min(110,b):Math.max(-14,b)}
}
function frame(now){
 requestAnimationFrame(frame)
 if(now-last<30||panel.open&&last&&now-last<300)return
 let dt=Math.min(.06,(now-last)/1000);last=now
 let has=(a,b)=>+(keys.has(a)||keys.has(b)),dx=has('d','arrowright')-has('a','arrowleft'),dy=has('s','arrowdown')-has('w','arrowup')
 if(target){
 const lane=b=>b<=20?0:b>=95?2:1
 const from=lane(y),to=lane(target.y)
 if(to===1)target.x=round(target.x/154)*154
 dx=target.x-x;dy=target.y-y
 if(from===1&&abs(target.x-near*154)>9){dx=0;dy=to===0?-25:25}
 else if(from!==1&&from!==to){
 let crossing=round(target.x/154)*154
 if(abs(x-crossing)>.1){dx=crossing-x;dy=0}
 else dx=0
 }
 }
 let d=Math.hypot(dx,dy),step=dt*(bike?139:63)
 if(!panel.open&&d){
 let f=target?Math.min(1,step/d):step/d
 let nx=Math.max(-53,Math.min(x+dx*f,154*(stops.length-1)+53)),ny=Math.max(-14,Math.min(119,y+dy*f))
 if(y<=20||y>=95||abs(nx-near*154)<10)x=nx
 if(ny<=20||ny>=95||abs(x-round(x/154)*154)<10)y=ny
 if(y>20&&y<95&&near%3===0&&!seen.has('koi')){save('koi');flash('A golden koi glides under the bridge.')}
 if(abs(x-fox*154-35)<13&&abs(y-12)<16&&!seen.has('fox')){save('fox');flash('A fox joins you! My favourite Pokémon is Hisuian Zorua.')}
 if(abs(x-goose*154+40)<12&&abs(y-8)<17&&!seen.has('goose')){save('goose');flash('A Waterloo goose dropped a feather.')}
 dir=abs(dx)>abs(dy)?dx>0?'right':'left':dy>0?'down':'up'
 }
 if(target&&Math.hypot(x-target.x,y-target.y)<.1){let i=target.i;target=null;if(i!=null)read(i)}
 near=Math.max(0,Math.min(stops.length-1,round(x/154)))
 let label=y>20?"Return to street":(innerWidth>720?'E · ':'')+(abs(x-near*154)<40?stops[near][2]:'Visit '+stops[near][2])
 if($('#action').textContent!==label){$('#action').textContent=label;$('#area').textContent=district(near)}
 draw(reduced?0:now/1000,!!d)
}
fox=2+Math.floor(Math.random()*4);goose=13+Math.floor(Math.random()*5)
let initial=stops.findIndex(s=>s[0]===new URLSearchParams(location.search).get('project'))
if(initial>=0){travel(initial);read(initial,true)}
else flash('Tap the sign or press E to begin →')
requestAnimationFrame(frame)

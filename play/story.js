// Each destination stores a walkable arrival, label, collectible and optional event.
const places=[
 [0,23,0,'To Santa Monica',null,'Follow the sunset to the California coast.','Visit the pier',()=>go(1)],
 [1,-24,0,'Return to Brampton',null,'Go back to the garden and the neighbourhood.','Go home',()=>go(0)],
 [0,-19,-6.6,'Childhood home','Home key','Growing up in Brampton, my brother and I shared an iPad. You’ll find it in the bedroom.','Go inside',()=>go(2)],
 [0,12,-10,'Koi bridge','Blossom petal','Watch the koi under the bridge. Look for the one with a golden tail.','Feed the koi',feed],
 [0,-16,8,'Manhunt','Park memory','My friends and I always played manhunt at the park. Find both of them by walking close enough to tag them.','Start searching',hunt],
 [0,16,7,'Family tennis','Tennis ball','My dad, my brothers and I would play for hours. Tap Return or press Space just as the ball reaches you. Keep the rally going for five hits.','Step on court',tennis],
 [0,-20.5,6,'Garden pavilion','Flower City','Brampton is where I grew up. This little garden takes its cues from Gage Park.'],
 [0,-7,-6.6,'Across the street','Neighbourhood ride','Hold Shift or the ride button and take the blue bike across the koi bridge. Release to walk.'],
 [2,-4.1,-1.44,'Old iPad','Childhood iPad','My brother and I spent hours playing games together on this thing. Try remembering the sequence of colours.','Play',sequence],
 [2,0,-1.1,'Family get-togethers','Playing cards','A deck of cards always seemed to find its way onto the table when everyone got together.','Deal a hand',cards],
 [2,4.8,-1.55,'Zarda','Sweet rice','Golden sweet rice. This is the dessert I remember from childhood.'],
 [2,0,3.9,'Front door',null,'Head back to the neighbourhood.','Go outside',()=>go(0,-19,-6.5)],
 [1,-31,6.6,'Under the palms','Matching hoodie','In LA we all got hoodies and chilled under the palms at Santa Monica Pier.','Sit with friends',()=>watch(-31,6,15)],
 [1,-20,-2.8,'Hippodrome','Carousel ticket','A carousel turns inside the pier’s historic Hippodrome.','Look inside',()=>watch(-20,-8,13)],
 [1,-12,3,'Playland Arcade','Arcade token','Try the memory game. Remember five flashes in order.','Play',sequence],
 [1,-5,3,'Ring toss','Midway bear','Tap when the ring is over the centre bottle. Three good throws win a prize.','Try a throw',()=>booth(false)],
 [1,1,3,'Water race','Prize ribbon','Race the clock. Tap the moving target eight times before the tank drains.','Start race',()=>booth(true)],
 [1,7,3,'Hot dog stand','Snack ticket','Grab a snack and watch the coaster weave through the supports of the wheel.'],
 [1,13,3,'Pier Supply','Hoodie tag','This is the stop for our matching hoodies. Find everyone on the sand, past the pier entrance.','Meet friends',()=>go(1,-31,6.6)],
 [1,6,-2.3,'Pacific Wheel','Wheel ticket','Catch a gondola and follow the wheel above the midway.','Ride',()=>rideAlong('cabins')],
 [1,-5,-2.3,'West Coaster','Coaster ticket','Follow the lead car through the turns above the pier.','Follow train',()=>rideAlong('cars')],
 [1,26,0,'End of the pier','Sunset postcard','Look back along the planks toward the beach.','Look back',()=>watch(15,0,44)],
 [1,-33,14,'Lifeguard station','Beach postcard','A quiet corner of the beach beyond the palms.']
]
const saved=new Set(),body=$('section')
try{for(let v of JSON.parse(localStorage.flower3d||'[]'))saved.add(v)}catch{}
function award(item){if(item){saved.add(item);try{localStorage.flower3d=JSON.stringify([...saved])}catch{}}
 $('#book').textContent='Journal · '+saved.size}
function page(title,copy,choices=[],category=names[active]){
 stopGame();reset();note('');body.innerHTML='<small>'+category+'</small><h2>'+title+'</h2><p>'+copy+'</p><nav></nav>'
 for(let [s,f] of choices){let b=document.createElement('button');b.textContent=s;b.onclick=()=>{modal.close();f()};if(!body.querySelector('nav').children.length)b.className='primary';body.querySelector('nav').append(b)}
 modal.showModal();modal.scrollTop=0
}
function visit(a){
 if(a[3]==='Front door')return a[7]()
 if(!['Manhunt','Family tennis','Ring toss','Water race','Playland Arcade'].includes(a[3]))award(a[4])
 let choices=a[6]?[[a[6],a[7]]]:[['Back to exploring',()=>{}]]
 if(a[4]==='Matching hoodie'||a[4]==='Hoodie tag')choices.push([hero.userData.hood.visible?'Black shirt':'Wear hoodie',()=>{hero.userData.hood.visible=!hero.userData.hood.visible}])
 page(a[3],a[5]+(saved.has(a[4])?'<br><br><small>✓ '+a[4]+'</small>':''),choices)
}
function mountMarkers(){
 const layer=$('#markers');layer.replaceChildren();points=[]
 for(let a of places.filter(a=>a[0]===active)){
 let b=document.createElement('button');b.title=a[3];b.setAttribute('aria-label',a[3]);b.onclick=()=>{pan=false;route(a[1],a[2],()=>visit(a))}
 layer.append(b);points.push({a,b})
 }
}
function updateMarkers(){
 let d=2.8;nearby=null
 for(let {a,b} of points){
 let dist=Math.hypot(a[1]-px,a[2]-pz)
 if(dist<d){d=dist;nearby=a}
 let v=v3(a[1],2.38,a[2]).project(cam)
 b.hidden=!!activity||!!modal.open||Math.abs(v.x)>.97||Math.abs(v.y)>.76||(!pan&&dist>Math.max(10,zoom*(innerWidth<720?.25:.48)))
 if(b.hidden)continue
 b.style.left=(v.x+1)*50+'%';b.style.top=(1-v.y)*50+'%'
 const done=saved.has(a[4]);b.classList.toggle('done',done);const icon=done?'✓':'✦';if(b.textContent!==icon)b.textContent=icon
 }
 let b=$('#act'),name=activity?.label||nearby?.[3];b.hidden=!name;if(name&&b.textContent!==name)b.textContent=name
}
$('#act').onclick=()=>{if(activity?.label==='End manhunt'||!activity)path=[];if(activity)activity.act();else if(nearby)visit(nearby)}
$('#exit').onclick=()=>modal.close()
function mapPage(journal=false){
 page(journal?'Your keepsakes':'Choose a destination',journal?'Collected memories stay on this device.':'Jump to a spot, or explore on foot.',[], 'Rehan Jafar · Flower City')
 for(const i of [0,2,1]){
 let h=document.createElement('h3');h.textContent=names[i];body.append(h)
 if(!journal){let b=document.createElement('button');b.textContent='Explore '+names[i]+' →';b.className='primary';b.onclick=()=>go(i);body.append(b)}
 for(let a of places.filter(a=>a[0]===i&&a[4])){
 let b=document.createElement('button');b.className='row';b.innerHTML=a[3]+'<b>'+(saved.has(a[4])?'✓ '+a[4]:'→')+'</b>';b.onclick=()=>{go(i,a[1],a[2]);note(a[3])};body.append(b)
 }
 }
}
$('#map').onclick=$('#place').onclick=()=>mapPage()
$('#book').onclick=()=>mapPage(true)
$('#work').onclick=()=>page('Rehan Jafar','I study computer science at Waterloo and build developer tools and simulations.',['Selected projects|https://rehanjafar.github.io/professional/#work','Résumé|https://rehanjafar.github.io/professional/resume.pdf','GitHub|https://github.com/rehanjafar','Email|mailto:rjafar@uwaterloo.ca'].map(s=>s.split('|')).map(([l,u])=>[l,()=>window.open(u,'_blank','noopener')]),'University of Waterloo')
$('#help').onclick=()=>page('Getting around','Use WASD, the arrow keys or tap a path. Hold Shift to ride your bike, then release to walk. Tap a star to walk to it or press E nearby.<br><br>M opens the map. J opens your journal. Scroll to zoom. Use ◎ for an overview and ↻ to turn the camera. Escape ends an activity.',[['Return to start',()=>go(active)],['Map',()=>mapPage()]])
function stopGame(){activity?.clean?.();activity=null;hero.visible=true;note('')}
function watch(x,z,size){
 const old=angle;angle=x===15?-2.35:x===-20?0:.8
 if(x===-20)hero.visible=false; if(x===-31){hero.visible=false;hero.userData.seated.visible=true}
 activity={lock:true,lift:x===-20?5:50,look:v3(x,x===-20?1.7:2,x===-20?-5:z),zoom:x===-20?7:size,label:'Back',act:stopGame,clean:()=>{angle=old;hero.userData.seated.visible=false}}
}
function rideAlong(key){
 let list=world.userData[key],pos=v3()
 let car=key==='cars'?list[0]:list.reduce((a,b)=>a.getWorldPosition(v3()).y<b.getWorldPosition(v3()).y?a:b)
 hero.visible=false
 activity={lock:true,look:pos,zoom:key==='cars'?16:18,label:'Leave ride',act:stopGame,tick:()=>car.getWorldPosition(pos)}
}
function feed(){
 let crumbs=G(scene)
 for(let j=0;j<12;j++)S(crumbs,'#ffdc83',14+Math.random(),.21,-11+Math.random(),.055,.055,.055)
 let t0=performance.now()/1000
 activity={lock:true,look:v3(14,.2,-11),zoom:12,label:'Back to bridge',act:stopGame,tick:(dt,t)=>{let a=t-t0;crumbs.position.y=-.022*a;world.userData.fish.forEach((f,i)=>{if(i>2)f.position.lerp(v3(2.5+Math.cos(i*1.6+a)*.62,.12,.8+Math.sin(i*1.6+a)*.55),Math.min(.86,a*.25))})},clean:()=>scene.remove(crumbs)}
}
function hunt(){
 let left=[[-15,9],[-22,16]]
 note('Two friends left. Look by the pavilion and tunnel.',0)
 activity={label:'End manhunt',act:stopGame,tick:()=>{let n=left.length;left=left.filter(([x,z])=>Math.hypot(px-x,pz-z)>2.25)
 if(!left.length){award('Park memory');stopGame();note('You found both friends!')}else if(n!==left.length)note('One left! Check the other end of the park.',0)}}
}
function tennis(){
 px=10;pz=13;yaw=Math.PI/2
 const bat=G(scene,10.3,.85,13.36);T(bat,'#ce4132',0,.35,0,.28,.034);B(bat,'#373634',0,-.09,0,.05,.4,.05)
 for(let i=-3;i<=3;i++){let l=Math.sqrt(.074-(i*.071)**2)*2;B(bat,'#fafadc',i*.071,.35,0,.009,l,.012);B(bat,'#fafadc',0,.35+i*.071,0,l,.009,.012)}
 bat.rotation.y=1.55
 let ball=S(scene,'#e5fe3d',21,1,13,.19,.19,.19),a=0,hits=0
 activity={lock:true,look:v3(16,0,13),zoom:22,label:'Return',clean:()=>scene.remove(ball,bat),tick:dt=>{
 a+=dt*(.63+hits*.03);bat.rotation.z=-.45-.9*Math.max(0,-a)**6;let p=a<0?-a:a
 ball.position.set(21-10.45*p,.83+1.42*Math.sin(Math.PI*p),13.43)
 if(a>1.18){a=0;hits=0;note('Missed! Try again as the ball reaches you.')}
 else activity.label=a>.72?'Hit now!':'Rally · '+hits+' / 5'
 },act:()=>{if(a>.72){a=-.98;activity.label="Rally";hits++;if(hits===5){award('Tennis ball');stopGame();note('Five returns! Tennis ball collected.')}}else note('Wait until the ball gets closer.',700)}}
}
function sequence(){
 let code=Array.from({length:5},()=>Math.floor(Math.random()*4)),n=0,i=0,token=active===1?'Arcade token':'Childhood iPad'
 page('Repeat the lights','Watch the five flashes.')
 const palette=['#d85744','#408579','#e9a829','#4862a5']
 for(let j=0;j<4;j++){
 let b=document.createElement('button');b.style.cssText='flex:1;height:82px;background:'+palette[j]+';color:white;opacity:.42';b.textContent=j+1
 b.onclick=()=>{if(i<10)return;if(j!==code[n])return page('Try again','That light was out of order.',[['Replay',sequence]])
 if(++n===5){award(token);page('Five in a row','You got the whole sequence.',[['Again',sequence]])}else $('section p').textContent=n+' / 5'}
 $('nav').append(b)
 }
 let nav=$('nav'),id=setInterval(()=>{if(!nav.isConnected||!modal.open||i===10){clearInterval(id);return}
 nav.children[code[Math.floor(i/2)]].style.opacity=i%2?'.42':'1';if(++i===10)$('section p').textContent='Your turn.'},360)
}
function cards(){
 const draw=()=>Math.floor(Math.random()*13)+1,card=draw(),rank=n=>'A23456789TJQK'[n-1].replace('T','10')
 function choose(s){let n=draw();page(n===card?'Draw':(n-card)*s>0?'You win':'House wins',rank(card)+' ♠  →  '+rank(n)+' ♥',[['Deal again',cards]])}
 page('Higher or lower?',rank(card)+' ♠ · Aces are low. Predict the next card.',[['Higher',()=>choose(1)],['Lower',()=>choose(-1)]])
}
function booth(water){
 page(water?'Water race':'Ring toss',water?'Tap eight targets in twelve seconds.':'Land three rings on the centre bottle.')
 let field=document.createElement('div');field.style.cssText='height:150px;position:relative;background:#e7d9bc;border-radius:14px'
 let b=document.createElement('button');field.append(b);body.append(field)
 b.style.cssText='width:48px;height:48px;position:absolute;background:#bd4b36;color:white;padding:0;border-radius:100%;top:34%;left:42%';b.textContent=water?'✦':'◎'
 let num=0,start=performance.now(),v=0
 if(!water){let bar=document.createElement('div');bar.style.cssText='position:absolute;height:18px;top:14px;left:calc(50% - 8px);width:16px;background:#297267';field.append(bar)}
 field.onclick=e=>{if(water&&e.target!==b||!water&&Math.abs(v)>.35)return
 num++;if(water){b.style.left=Math.random()*78+'%';b.style.top=Math.random()*64+'%'}
 if(num===(water?8:3)){award(water?'Prize ribbon':'Midway bear');page('You won!',water?'Prize ribbon collected.':'A plush bear for the journal.')}
 }
 function spin(t){if(!field.isConnected||!modal.open)return
 let time=(t-start)/1000;v=Math.sin(time*3)
 if(water&&time>12)return page('Time’s up','Want another go?',[['Replay',()=>booth(true)]])
 if(!water)b.style.left='calc('+(50+v*40)+'% - 24px)'
 $('section p').textContent=water?num+' / 8  ·  '+Math.ceil(12-time)+' seconds':'Tap when aligned with the post · '+num+' / 3'
 requestAnimationFrame(spin)}
 requestAnimationFrame(spin)
}
$('#photo').onclick=()=>photo=true
let lift=50,angle=Math.PI/4,angleView=angle
$('#rotate').onclick=()=>angle+=Math.PI/2
award(null);go(location.hash==='#pier'?1:0);requestAnimationFrame(frame)

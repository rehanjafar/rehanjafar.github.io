// id, landmark, title, memory, keepsake, optional URL, optional game
const stops=[
['start','sign','Toronto waterfront','I’m Rehan Jafar. I was born in Toronto and grew up in Brampton, the Flower City. Follow the path east to the house where my brother and I shared a screen.','First page'],
['ipad','house','Our childhood home','My brother and I spent hours playing games on the iPad. Here’s a little game to play on it.','Old iPad',null,1],
['cards','friend','Family get-togethers','When the family got together, a pack of playing cards always seemed to find its way onto the table.','Playing cards'],
['zarda','house','Something sweet','Zarda is sweet rice. It’s the dessert I remember from childhood.','Bowl of zarda'],
['manhunt','kid','Manhunt at the park','My friends and I always came here to play manhunt. See if you can find them.','Park memory',null,1],
['tennis','dad','One more rally','My dad, my brothers and I could spend hours playing tennis together.','Tennis ball',null,1],
['texas','lab','Texas · Grade 9','My first trip was to Texas in Grade 9. I brought back a James Webb Space Telescope pin.','JWST pin'],
['pedot','school','Central Peel · PEDOT','I simulated how conductive polymer branches grow between electrodes. My project placed third nationally and won Fan Favourite at Samsung Solve for Tomorrow, bringing our school $15,000 in technology. Try a simplified growth demo below.','Science fair ribbon','https://github.com/rehanjafar/pedot-multiphysics',1],
['space','lab','Project Saoirse','I sized solar arrays and calculated thermal budgets for our 11-person team. We won the 2026 Space Settlement Contest grand prize from 4,920 entries across 31 countries.','Saoirse patch','https://settlement.nss.org/Contest/Results/2026/Project-Saoirse.pdf',1],
['la','palm','Santa Monica Pier','We all got hoodies in LA and hung out under the palm trees by Santa Monica Pier.','Matching hoodie'],
['dc','school','Washington, DC','What I remember most about Washington is going from one museum to the next.','Museum postcard'],
['hack','friend','Hackathon nights','I worked with Michael Shihong Zhang, Bryan Yao and Jerry Chen at the YC × ElevenLabs Waterloo hackathon. Peek at another team project, Iris, just down the road.','Team badge'],
['iris','house','Iris','Our Figma plugin assembles multi-page designs while you watch. You can edit the layers afterward.','Design sketch','https://github.com/Festyve/iris'],
['dart','friend','Village 1 · North 5','I came to Waterloo to study computer science. A friend at university gave me this Nerf dart. Of all the things I could put in this journal, this one had to be here.','Nerf dart'],
['learn','school','Waterloo LEARN Reader','I built a Safari extension and a local MCP server so tools can read course deadlines while session cookies stay in the browser.','Course planner','https://github.com/rehanjafar/waterloo-safari-mcp'],
['transit','sign','Ghost Transit','I extended an open-source iPhone location simulator to replay bus routes with timed stops and scheduled departures. Try planning a trip.','Bus pass','https://github.com/rehanjafar/motion-injection',1],
['local','lab','Local Engineer','I built a local coding agent that works in a disposable checkout and returns a patch for review. Your working tree stays untouched.','Patch file','https://github.com/rehanjafar/local-engineer'],
['wasp','house','Wasp Workspaces','I added shared workspaces to a Wasp app. Background jobs check membership again before reading data and before publishing results.','Workspace key','https://github.com/rehanjafar/multi-tenancy-privileged-wasp'],
['end','bench','The unfinished road','I’m still figuring this part out. For now, I’m studying CS at Waterloo and building developer tools and simulations. Thanks for riding along.','Last light','mailto:rjafar@uwaterloo.ca']
]
const $=s=>document.querySelector(s), panel=$('dialog'), body=$('section'), seen=new Set(), keys=new Set()
try{JSON.parse(localStorage.flowerCity1||'[]').forEach(s=>seen.add(s))}catch{}
function save(id){seen.add(id);try{localStorage.flowerCity1=JSON.stringify([...seen])}catch{}}
function openPage(html){keys.clear();target=null;body.innerHTML=html;panel.showModal();panel.scrollTop=0}
$('#close').onclick=()=>panel.close()
panel.onclick=e=>{if(e.target===panel&& !panel.matches(':hover'))panel.close()}
const links='<nav><a href="../professional/">Portfolio</a><a href="../professional/resume.pdf">Résumé</a><a href="https://github.com/rehanjafar">GitHub</a><a href="mailto:rjafar@uwaterloo.ca">Email</a></nav>'
function list(work){
 openPage('<small>Rehan Jafar · Waterloo CS</small><h2>'+(work?'Selected projects':'Travel journal')+'</h2>'+(work?'':stops.filter(s=>seen.has(s[0])).length+' / '+stops.length+' memories · Tap to travel')+stops.map(([id,,name,,item,url],i)=>work&&(!url||id==='end')?'':'<button class=row data-i='+i+'>'+name+'<span>'+(work?'View ↗':seen.has(id)?'✓ '+item:'Travel →')+'</span></button>').join('')+(work?'':['fox','koi','goose'].map((k,i)=>seen.has(k)?'<p>✦ '+['Fox companion · Hisuian Zorua is my favourite Pokémon.','Golden koi · A flash of gold in the pond.','Goose feather · Waterloo traffic.'][i]+'</p>':'').join(''))+links)
 body.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{let i=+b.dataset.i;if(work)read(i,true);else travel(i)})
}
function travel(i){panel.close();x=i*154;y=0;target=null;dir='down';flash(stops[i][2])}
function read(i,work=false){
 let [id,,name,msg,item,url,game]=stops[i]
 if(!work)save(id)
 openPage('<small>'+district(i)+' · '+(work?'Project':(i+1)+' / '+stops.length)+'</small><h2>'+name+'</h2><p>'+msg+'</p>'+(work?'':'<small>✦ '+item+'</small>')+'<div id=game></div><nav>'+(url?'<a target=_blank rel=noopener href="'+url+'">'+(id==='space'?'Team report ↗':id==='end'?'Email me':'Source ↗')+'</a>':'')+'<button class=next>'+(work?'All projects':i===stops.length-1?'Journal':'Next stop →')+'</button></nav>')
 $('.next').onclick=()=>work||i===stops.length-1?list(work):travel(i+1)
 if(game)mini($('#game'),id,s=>{save('won-'+id);flash(s||'Complete!');let p=document.createElement('p');p.textContent='★ '+(s||'Complete!');$('#game').after(p)})
}
function district(i){return i<1?'Toronto':i<6?'Brampton':i===6?'Texas':i<9?'Central Peel':i===9?'Los Angeles':i===10?'Washington':i<13?'Hackathons':'Waterloo'}
$('#journal').onclick=()=>list(false)
$('#projects').onclick=()=>list(true)
$('#help').onclick=()=>openPage('<small>Rehan Jafar · Waterloo CS</small><h2>Welcome to Flower City</h2><p>Head right along the path. Tap a landmark to walk there, or use WASD / arrows and E to interact. Shift toggles the blue bike. J opens your journal for fast travel.</p><p>Look for a fox among the blossoms, tap the koi and watch for geese on campus. Discoveries save in this browser.</p>'+links)
let timer
function flash(msg){let n=$('#notice');n.textContent=msg;n.hidden=false;clearTimeout(timer);timer=setTimeout(()=>n.hidden=true,2800)}

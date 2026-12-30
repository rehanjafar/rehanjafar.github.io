(() => {
 'use strict';
 const root=document.getElementById('experience');
 if(!root) return;
 const number=document.getElementById('chapter-number');
 const passage=document.getElementById('intro-passage');
 const portal=document.querySelector('.portal-passage');
 if(passage&&portal){const copy=passage.cloneNode(true);copy.removeAttribute('id');portal.append(copy);}
 root.addEventListener('studio:chapter',e=>{
   const count=root.querySelectorAll('.scene[data-scene]').length;
   number.textContent=String(e.detail.index+1).padStart(2,'0')+' / '+String(count).padStart(2,'0');
   document.documentElement.dataset.chapter=e.detail.name;
   root.dataset.tone=['pond','places','work'].includes(e.detail.name)?'dark':'light';
   root.querySelector('.remote-prev').disabled=e.detail.index===0;
   root.querySelector('.remote-next').disabled=e.detail.index===count-1;
 });
 const places={brampton:{name:'BRAMPTON, ON',description:'Home · Ontario, Canada'},waterloo:{name:'WATERLOO, ON',description:'University of Waterloo · Computer Science'}};
 for(const b of root.querySelectorAll('[data-place]')) b.addEventListener('click',()=>{
    const place=places[b.dataset.place];if(!place)return;
    root.querySelector('.globe-screen').dataset.place=b.dataset.place;
    document.getElementById('place-label').textContent=place.name;
    document.getElementById('place-detail').textContent=place.description;
    for(const other of root.querySelectorAll('[data-place]'))other.setAttribute('aria-pressed',String(other===b));
 });
 const projects=[
   {title:'PEDOT Multiphysics',kicker:'RESEARCH / 2026',subtitle:'Scientific computing / electrochemical simulation',description:'Simulating conductive polymer formation and the changing electric field as dendrites grow.',type:'RESEARCH SOFTWARE',href:'../work/pedot-multiphysics/',preview:'../professional/folio-media/growth-small.webp',alt:'Recorded simulation growth at different model steps.'},
   {title:'Local Engineer',kicker:'SYSTEMS / 2026',subtitle:'Developer tools / reviewable patches',description:'A local worker that inspects committed Git snapshots and prepares a patch for review instead of editing your working tree.',type:'DEVELOPER TOOL',href:'../work/local-engineer/',preview:'engineer.svg',alt:'Illustrative terminal interface with a reviewable patch.'},
   {title:'Iris',kicker:'INTERFACE / 2026',subtitle:'Team design prototype / Figma',description:'An interactive team-built prototype that assembles editable design templates in Figma.',type:'TEAM PROJECT',href:'../work/iris/',preview:'../professional/folio-media/iris-demo.webp',alt:'Existing Iris demonstration image.'}
 ];
 const pimg=document.querySelector('.project-image');
 function setProject(i){const p=projects[i];if(!p)return;
    for(const key of ['title','subtitle','description','kicker','type'])document.getElementById('project-'+key).textContent=p[key];
    document.getElementById('project-number').textContent=String(i+1).padStart(2,'0')+' — 03';
    document.getElementById('project-link').href=p.href;pimg.src='./'+p.preview;pimg.alt=p.alt;
    for(const b of root.querySelectorAll('[data-project]'))b.setAttribute('aria-pressed',String(+b.dataset.project===i));
 }
 for(const b of root.querySelectorAll('[data-project]'))b.addEventListener('click',()=>setProject(+b.dataset.project));
 // A visible fallback when the optional image cannot load. 
 for(const i of root.querySelectorAll('img'))i.addEventListener('error',()=>i.classList.add('asset-unavailable'));
})();

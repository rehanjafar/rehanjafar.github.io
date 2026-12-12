// Toronto waterfront, drawn once on a fixed character grid.
(() => {
  const ctx=document.querySelector('.city canvas').getContext('2d');
  if(!ctx)return;
  let seed=416;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  ctx.font='bold 13px monospace';
  ctx.fillStyle='#134da3';
  function ink(x,y,g,a){
    ctx.globalAlpha=a;
    ctx.fillText(g,8*x,11*y+10);
  }
  for(let layer=0;layer<3;layer++){
    for(let x=0;x<108;){
      const w=3+Math.floor(random()*7);
      const h=Math.floor((3+random()*(16-4*layer))*Math.sin(Math.PI*x/110));
      for(let i=0;i<w;i++)for(let y=0;y<h;y++){
        const g=i===0?'|':y===h-1?'_':random()<.28?':':'#';
        ink(x+i,24-y,g,.18+layer*.27);
      }
      x+=w+1;
    }
  }
  for(let y=0;y<25;y++){
    const w=y<7?0:y===7?2:y===8?4:y===9?3:Math.floor((y-10)/6)+1;
    for(let i=-w;i<=w;i++)ink(36+i,y,w===0?'|':y===8?'=':i===-w?'/':i===w?'\\':'#',.96);
  }
  for(let x=0;x<110;x++)for(let y=0;y<7;y++){
    if(random()>y*.14)ink(x,25+y,random()<.6?'-':'~',(.6-y*.08)*Math.sin(Math.PI*x/110));
  }
})();

const viewer = document.querySelector('dialog');
if (viewer.showModal) {
  for (const link of document.querySelectorAll('.art')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      viewer.querySelector('img').src = link.href;
      viewer.querySelector('p').textContent = link.querySelector('img').alt;
      viewer.showModal();
    });
  }
  viewer.onclick = event => {
    if (event.target === viewer) viewer.close();
  };
}

// Procedural original pixel art for the bedroom. No external image or music assets.
export function pixelTexture(T,w,h,paint) {
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  const c=canvas.getContext('2d');c.imageSmoothingEnabled=false;paint(c,w,h,canvas);
  const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;
  t.magFilter=T.NearestFilter;t.minFilter=T.NearestMipmapNearestFilter;t.anisotropy=1;
  return t;
}
function rng(seed=1337){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
function band(c,w,h,top,bottom){const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,top);g.addColorStop(1,bottom);rect(c,0,0,w,h,g)}
function poly(c,pts,color){c.fillStyle=color;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
export const times=[
 {name:'Morning',sky:['#719cc3','#d8eff4'],cloud:'#edf4f1',far:'#6d8c9f',near:'#4b6771',window:'#ebe7b8',light:0xffe4b7,fill:0xbad5ef,ground:0x8d7a73,energy:3.1,ambient:1.4,lamp:.12,patch:.26},
 {name:'Golden hour',sky:['#a74332','#ffbd54'],cloud:'#f9b66c',far:'#af715b',near:'#6b4e49',window:'#fff0a1',light:0xffae5c,fill:0xf5c0a0,ground:0x9b675d,energy:3.6,ambient:.93,lamp:.65,patch:.40},
 {name:'Twilight',sky:['#483777','#ff9bb5'],cloud:'#f0a5c3',far:'#6b5b8b',near:'#3b3b59',window:'#ffe1aa',light:0xf2a3c2,fill:0xa4a2f8,ground:0x594158,energy:1.6,ambient:.80,lamp:1.5,patch:.08},
 {name:'Night',sky:['#121e49','#394976'],cloud:'#48577c',far:'#293955',near:'#19283d',window:'#e9d897',light:0x7b91ee,fill:0x8690ed,ground:0x33344d,energy:.55,ambient:.50,lamp:2.6,patch:0}
];
export function skyline(T,preset) {
 return pixelTexture(T,384,224,(c,w,h)=>{
   const r=rng(3421);band(c,w,h,...preset.sky);
   if(preset.name==='Night'){for(let i=0;i<88;i++)rect(c,r()*w,r()*102,1,1,i%3?'#8fa6d3':'#ebd9bc')}
   else if(preset.name==='Golden hour'){c.fillStyle='#ffdb7b';c.beginPath();c.arc(75,79,18,0,6.29);c.fill()}
   for(let i=0;i<23;i++){let x=r()*w,y=6+r()*72,ww=10+r()*42;rect(c,x,y,ww,2,preset.cloud);rect(c,x+4,y-2,ww*.61,2,preset.cloud)}
   poly(c,[[0,122],[0,96],[48,85],[69,73],[91,84],[111,97],[146,81],[161,89],[200,99],[245,80],[271,85],[304,74],[330,90],[384,94],[384,122]],preset.far);
   for(let layer=0;layer<3;layer++){
     const baseline=[154,180,224][layer],baseHeight=[15,30,38][layer];
     for(let x=-4;x<w;){
       const bw=6+Math.floor(r()*(layer===2?18:12)),bh=baseHeight+Math.floor(r()*(layer===2?51:30)),y=baseline-bh;
       rect(c,x,y,bw,bh,layer?preset.near:preset.far);rect(c,x,y,bw,2,'rgba(225,206,207,.13)');
       if(r()>.67)rect(c,x+bw*.2,y-3,bw*.65,3,layer?preset.near:preset.far);
       for(let yy=y+5;yy<baseline-2;yy+=4)for(let xx=x+2;xx<x+bw-2;xx+=4)
          if(r()>(preset.name==='Night'?.44:.79))rect(c,xx,yy,2,1,preset.window);
       x+=bw+1+Math.floor(r()*4)
     }
   }
   // Distinctly fictional skyline landmark and a treetop framing the left edge.
   rect(c,272,65,3,76,preset.near);rect(c,270,82,7,4,preset.window);rect(c,273,45,1,20,preset.near);rect(c,266,98,15,3,preset.near);
   for(let i=0;i<270;i++){let x=r()*65-15,y=65+r()*140; if((x-12)**2/2100+(y-125)**2/5100<1)rect(c,x,y,3+r()*5,3+r()*4, ['#405c40','#526c49','#648454'][i%3])}
 });
}
export function surface(T,kind){
 const tex=pixelTexture(T,64,64,(c,w,h)=>{
   const r=rng(kind==='wood'?91:80);
   const colors=kind==='wood'?['#cfb48f','#b08e68','#c3a47d','#bfa079']:kind==='fabric'?['#8ca6a5','#799997','#9cb2ab']:kind==='paper'?['#f7efd9','#eae0c7','#e7d8ba']:['#d2cfca','#c6c4be','#ddd9d2'];
   rect(c,0,0,w,h,colors[0]);
   for(let i=0;i<850;i++){const x=r()*w,y=r()*h;rect(c,x,y,kind==='wood'?2+r()*13:1+r()*2,1,colors[Math.floor(r()*colors.length)])}
   if(kind==='wood'){for(let y=0;y<h;y+=16){rect(c,0,y,w,1,'#927856');rect(c,Math.floor(r()*30),y,1,16,'#a08660')}}
   if(kind==='fabric'){for(let y=0;y<h;y+=4)rect(c,0,y,w,1,'rgba(48,59,61,.18)')}
 });
 tex.wrapS=tex.wrapT=T.RepeatWrapping;return tex;
}
export function poster(T,kind){
 return pixelTexture(T,80,112,(c,w,h)=>{
   const r=rng(500+kind);
   if(kind===0){band(c,w,h,'#263c57','#97a9a3');rect(c,0,61,w,51,'#334e62');poly(c,[[0,69],[33,23],[65,69]],'#4e6973');poly(c,[[19,40],[33,23],[46,40],[39,37],[34,44],[28,36]],'#d4cdd1');for(let i=0;i<30;i++)rect(c,r()*w,72+r()*31,4+r()*16,1,'#94a9b6');rect(c,5,6,29,4,'#e2d2ab');rect(c,5,12,18,2,'#e2d2ab')}
   else if(kind===1){band(c,w,h,'#243a46','#506c6c');for(let i=0;i<4;i++){const x=14+(i%2)*43,y=22+Math.floor(i/2)*55; c.fillStyle=['#d77850','#e9cf98','#db7951','#dcb18c'][i];c.beginPath();c.ellipse(x,y,8,17,.6,0,7);c.fill();poly(c,[[x-4,y+11],[x-14,y+23],[x+8,y+19]],'#d78256');rect(c,x+4,y-9,2,2,'#182c39')}for(let i=0;i<78;i++)rect(c,r()*w,r()*h,1,2,'rgba(215,219,191,.18)')}
   else {band(c,w,h,'#bc694c','#e6c097');rect(c,0,67,w,45,'#224352');for(let i=0;i<22;i++){const x=i*4,y=32+r()*37;rect(c,x,y,3,90-y,'#40545a');rect(c,x+1,y+5,1,2,'#f2d28f')}rect(c,4,6,44,5,'#fff0c6');rect(c,5,14,28,3,'#402c37')}
   rect(c,0,0,w,2,'#171e25');rect(c,0,h-2,w,2,'#171e25');
 });
}
export function rugTexture(T){
 return pixelTexture(T,128,128,(c,w,h)=>{
   const r=rng(61);rect(c,0,0,w,h,'#314b50');
   c.fillStyle='#d49d58';c.beginPath();c.arc(64,64,59,0,7);c.fill();
   c.fillStyle='#4a6d78';c.beginPath();c.arc(64,64,54,0,7);c.fill();
   for(let i=0;i<5;i++){let a=i*Math.PI*2/5;c.save();c.translate(64,64);c.rotate(a);c.fillStyle=i%2?'#dbb978':'#b45b48';c.beginPath();c.ellipse(0,-22,12,26,0,0,7);c.fill();c.restore()}
   c.fillStyle='#e5c98c';c.beginPath();c.arc(64,64,12,0,7);c.fill();
   for(let i=0;i<2300;i++){const x=r()*w,y=r()*h;if((x-64)**2+(y-64)**2<3500)rect(c,x,y,1,1,i%2?'rgba(44,41,35,.23)':'rgba(255,239,208,.18)')}
 });
}
export function displayTexture(T,kind=0){
 return pixelTexture(T,128,84,(c,w,h)=>{
   band(c,w,h,kind?'#203d59':'#18323e',kind?'#87aca9':'#314327');
   const r=rng(112);if(kind){rect(c,0,60,w,24,'#476879');poly(c,[[0,63],[34,25],[59,54],[86,21],[128,65]],'#34585e');for(let i=0;i<26;i++)rect(c,r()*w,58+r()*23,2+r()*5,1,'#89a1b0');rect(c,51,16,26,24,'#e7b96c');rect(c,53,18,22,20,'#d6a16b');rect(c,39,53,48,3,'#d8e6dc')}
   else {rect(c,0,0,w,7,'#34434b');rect(c,5,2,34,2,'#9fe8ce');for(let i=0;i<12;i++){rect(c,7+(i%3)*4,i*5+13,17+r()*57,2,['#9bd8b8','#dfb77e','#a6bac4'][i%3])}rect(c,7,76,3,3,'#e6d19f')}
   for(let y=0;y<h;y+=3)rect(c,0,y,w,1,'rgba(12,29,37,.2)');
 });
}

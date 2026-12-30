import {createPortraitRig} from './portrait-rig.js';
const root=document.getElementById('experience');
const img=root?.querySelector('.avatar-art');
const canvas=root?.querySelector('.portrait-rig');
if(img&&canvas){
 canvas.hidden=false;
 canvas.style.visibility='hidden';
 createPortraitRig(canvas,img).then(rig=>{
   if(!rig){canvas.hidden=true;return;}
   img.style.visibility='hidden';canvas.style.visibility='visible';root.dataset.portraitRig='ready';
   canvas.addEventListener('webglcontextlost',()=>{img.style.visibility='visible';canvas.hidden=true;root.dataset.portraitRig='fallback';},{once:true});
   root.addEventListener('studio:frame',e=>{
     const {position,lookX,lookY}=e.detail;
     if(position<.85)rig.setPose(lookX*(1-Math.min(.8,position)),lookY*(1-Math.min(.8,position)));
     else rig.setPose(0,0);
   });
 });
}

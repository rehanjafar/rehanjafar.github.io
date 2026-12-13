'use strict';
const Q=THREE, materials=new Map(),geos=new Map(),v3=(...args)=>new Q.Vector3(...args);
let walls=[],ticks=[],points=[],world,active=0;
function hit(x,z,w,d){walls.push([x-w/2-.32,x+w/2+.32,z-d/2-.32,z+d/2+.32])}
function anim(fn){ticks.push(fn)}
function G(p,x=0,y=0,z=0){let o=new Q.Group();p.add(o);o.position.set(x,y,z);return o}
function mat(col){
 if(col?.isMaterial)return col;
 if(!materials.has(col))materials.set(col,new Q.MeshStandardMaterial({color:col,roughness:.83}));
 return materials.get(col)
}
function geo(key,create){if(!geos.has(key))geos.set(key,create());return geos.get(key)}
function mesh(p,m,g,x,y,z,a=1,b=1,d=1){
 let o=new Q.Mesh(g,mat(m));o.position.set(x,y,z);o.scale.set(a,b,d);p.add(o);o.castShadow=!o.material.transparent;o.receiveShadow=true;return o
}
// Project the surface of a segmented box onto a smaller box expanded by a sphere.
function rounded(w,h,d,r){
 let g=new Q.BoxGeometry(w,h,d,3,3,3),{position:P,normal:N}=g.attributes;
 let inner=v3(w/2-r,h/2-r,d/2-r),neg=inner.clone().negate();
 for(let i=0;i<P.count;i++){
 let a=v3().fromBufferAttribute(P,i),b=a.clone().clamp(neg,inner);
 for(const k of ['x','y','z'])if(Math.abs(a[k])<(inner[k]+r)*.7)a[k]=b[k]=Math.sign(a[k])*inner[k];
 let n=a.sub(b).normalize();b.addScaledVector(n,r);P.setXYZ(i,b.x,b.y,b.z);N.setXYZ(i,n.x,n.y,n.z)
 }
 return g
}
function B(p,m,x,y,z,w,h,d,r=0){
 if(r>0){r=Math.min(r,w*.48,h*.48,d*.48);return mesh(p,m,geo('b'+[w,h,d,r],()=>rounded(w,h,d,r)),x,y,z)}
 return mesh(p,m,geo('b',()=>new Q.BoxGeometry()),x,y,z,w,h,d)
}
function C(p,m,x,y,z,a,b,h,n=12){
 let s=Math.max(a,b)||1;return mesh(p,m,geo('c'+[a/s,b/s,n],()=>new Q.CylinderGeometry(a/s,b/s,1,n)),x,y,z,s,h,s)
}
function S(p,m,x,y,z,a,b,d){return mesh(p,m,geo('s',()=>new Q.SphereGeometry(1,9,6)),x,y,z,a,b,d)}
function L(p,m,a,b,r,n=8){
 const u=v3(...a),v=v3(...b),h=v.distanceTo(u),center=u.clone().lerp(v,.5);
 let o=C(p,m,...center.toArray(),r,r,h,n);
 if(h)o.quaternion.setFromUnitVectors(v3(0,1,0),v.sub(u).normalize());return o
}
function T(p,m,x,y,z,r,t){return mesh(p,m,geo('t'+[r,t],()=>new Q.TorusGeometry(r,t,8,36)),x,y,z)}
function txt(p,s,x,y,z,w,h,bg,fg){
 let cv=document.createElement('canvas');cv.width=768;cv.height=Math.max(64,Math.min(768,Math.round(768*h/w)));let c=cv.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,768,cv.height);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.font='bold '+Math.min(.72*cv.height,1120/Math.max(1,s.length))+'px sans-serif';c.fillText(s,384,cv.height*.53,730)
 let tex=new Q.CanvasTexture(cv);tex.colorSpace=Q.SRGBColorSpace;tex.anisotropy=4
 let o=mesh(p,new Q.MeshBasicMaterial({map:tex,side:Q.DoubleSide}),geo('plane',()=>new Q.PlaneGeometry()),x,y,z,w,h,1);o.castShadow=false;return o
}
function shade(p,x,z,w,d,y=.045){
 if(!shade.m){let cv=document.createElement('canvas');cv.width=cv.height=96;let c=cv.getContext('2d'),g=c.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,'#46203788');g.addColorStop(.5,'#40233544');g.addColorStop(1,'#54324300');c.fillStyle=g;c.fillRect(0,0,96,96);shade.m=new Q.MeshBasicMaterial({map:new Q.CanvasTexture(cv),transparent:true,depthWrite:false})}
 let o=mesh(p,shade.m,geo('plane',()=>new Q.PlaneGeometry()),x,y,z,w,d,1);o.rotation.x=-Math.PI/2
}
function optimize(root){
 root.updateMatrixWorld(true)
 const lists=new Map(),white=mat('#ffffff');
 function scan(o){
 if(o.userData.dynamic||!o.visible)return
 if(o.isMesh&&!o.material.map&&!o.material.transparent&&o.material.isMeshStandardMaterial&&o.material.roughness===.83){
 const k=o.geometry.uuid+o.castShadow
 if(!lists.has(k))lists.set(k,[]);lists.get(k).push(o)
 }
 o.children.forEach(scan)
 }
 scan(root);
 lists.forEach(ms=>{
 if(ms.length<2)return
 let im=new Q.InstancedMesh(ms[0].geometry,white,ms.length)
 ms.forEach((o,i)=>{im.setMatrixAt(i,o.matrixWorld);im.setColorAt(i,o.material.color);o.removeFromParent()})
 im.castShadow=ms[0].castShadow;im.receiveShadow=true;root.add(im)
 })
}
function rng(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}

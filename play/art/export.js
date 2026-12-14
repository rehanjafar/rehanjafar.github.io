// Export the current pose as standard meshes with editable materials in Blender.
async function snapshot(){
 const root=new Q.Scene(),batch=new Map(),matrix=new Q.Matrix4(),c=new Q.Color();
 function add(g,m,transform){
 let o=new Q.Mesh(g,m);transform.decompose(o.position,o.quaternion,o.scale);root.add(o)
 }
 world.updateMatrixWorld(true)
 world.traverseVisible(o=>{
 if(!o.isMesh||o.material.isShaderMaterial||o.material===shade.m)return
 if(!o.isInstancedMesh)return add(o.geometry,o.material,o.matrixWorld)
 for(let j=0;j<o.count;j++){
 o.getMatrixAt(j,matrix);matrix.premultiply(o.matrixWorld)
 let m=o.material
 if(o.instanceColor){
 o.getColorAt(j,c);const key=c.getHex()
 if(!batch.has(key))batch.set(key,new Q.MeshStandardMaterial({color:key}))
 m=batch.get(key)
 }
 add(o.geometry,m,matrix)
 }
 })
 let result=await new GLTFExporter().parseAsync(root,{binary:true,trs:true})
 let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([result],{type:'model/gltf-binary'}))
 link.download=['Brampton','SantaMonica','Home'][active]+'.glb';link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
addEventListener('keydown',e=>{if(e.code==='KeyB'&&e.altKey)snapshot()})

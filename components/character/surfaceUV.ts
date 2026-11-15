import {Float32BufferAttribute,type BufferGeometry,type Mesh} from 'three';
/**
 * Load-time UVs for baked meshes (the GLB stores none), so tiling normal maps can be applied.
 * Positions are quantized (normalized int16), so they are first mapped back to model units with
 * the node's translation/scale. Spherical: u wraps around Y with the seam at the back (-Z).
 * Cylindrical: around the X axis (the cat's body length), seam underneath on the floor.
 */
type Node=Pick<Mesh,'geometry'|'position'|'scale'>;
function mapUV(node:Node,f:(x:number,y:number,z:number)=>[number,number]){
 const g=node.geometry.clone(),p=g.attributes.position,uv=new Float32Array(p.count*2),{position:o,scale:k}=node;
 for(let i=0;i<p.count;i++){const [u,v]=f(p.getX(i)*k.x+o.x,p.getY(i)*k.y+o.y,p.getZ(i)*k.z+o.z);uv[i*2]=u;uv[i*2+1]=v;}
 g.setAttribute('uv',new Float32BufferAttribute(uv,2));return g as BufferGeometry;
}
export const sphericalUV=(node:Node,[cx,cy,cz]:[number,number,number])=>mapUV(node,(x,y,z)=>{x-=cx;y-=cy;z-=cz;const l=Math.hypot(x,y,z)||1;return [Math.atan2(x,z)/(Math.PI*2)+.5,Math.acos(Math.max(-1,Math.min(1,y/l)))/Math.PI];});
export const cylindricalUV=(node:Node,cy:number)=>mapUV(node,(x,y,z)=>[Math.atan2(z,-(y-cy))/(Math.PI*2)+.5,x]);

'use client';
import {useMemo} from 'react';
import {MeshPhysicalMaterial,Vector3,Vector4,type BufferGeometry,type MeshPhysicalMaterialParameters} from 'three';
/**
 * Soft plush fuzz: N offset shells of the same mesh, drawn as ONE instanced, alpha-blended draw
 * call (gl_InstanceID = shell index; inner shells draw first). Fuzz appears at grazing angles
 * (the silhouette), and fibres fade to their average once smaller than ~2 px, so the surface reads
 * as fine plush at room distance without procedural grain. Same lights/shadows as the scene.
 *
 * - `scale`/`offset` undo the GLB's quantization (node scale/translation) so fibres have a
 *   uniform real length/density and `clear` spheres are in real model coordinates.
 * - `clear` lists spheres (real coords: x, y, z, radius) where the pile fades to nothing, e.g.
 *   around embroidered faces, so features are never buried under fibres.
 * No strands, no simulation: a few thousand pixels of alpha-tested fuzz per character.
 */
export type FurOptions={shells:number;length:number;density:number;scale?:Vector3;offset?:Vector3;clear?:Vector4[];root?:number;rim?:number;strength?:number};
const MAX_CLEAR=6;
export function furMaterial(params:MeshPhysicalMaterialParameters,{shells,length,density,scale=new Vector3(1,1,1),offset=new Vector3(),clear=[],root=.78,rim=2,strength=.8}:FurOptions){
 const m=new MeshPhysicalMaterial(params);
 const clears=Array.from({length:MAX_CLEAR},(_,i)=>clear[i]??new Vector4(0,-99,0,0));
 m.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{furShells:{value:shells},furLength:{value:length},furDensity:{value:density},furScale:{value:scale},furOffset:{value:offset},furClear:{value:clears},furRoot:{value:root},furRim:{value:rim},furStrength:{value:strength}});
  shader.vertexShader=shader.vertexShader
   .replace('#include <common>',`#include <common>
uniform float furShells,furLength;uniform vec3 furScale,furOffset;uniform vec4 furClear[${MAX_CLEAR}];varying float vFurH;varying float vFurMask;varying vec3 vFurP;`)
   .replace('#include <begin_vertex>',`#include <begin_vertex>
vFurH=(float(gl_InstanceID)+1.)/furShells;vec3 furReal=position*furScale+furOffset;float furM=1.;
for(int i=0;i<${MAX_CLEAR};i++){float r=furClear[i].w;if(r>0.)furM*=smoothstep(r*.3,r,distance(furReal,furClear[i].xyz));}
vFurMask=furM;vFurP=furReal;transformed+=normalize(objectNormal)*furLength*furM*vFurH/furScale;`);
  shader.fragmentShader=shader.fragmentShader
   .replace('#include <common>',`#include <common>
uniform float furDensity,furRoot,furRim,furStrength;varying float vFurH;varying float vFurMask;varying vec3 vFurP;
float furHash(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}`)
   .replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
float furAlpha;
{vec3 q=vFurP*furDensity;vec3 c=floor(q);vec3 f=fract(q)-.5;float h=furHash(c);
 float r=.6*(1.-vFurH*.5);float fibre=(1.-smoothstep(r*.55,r,length(f)))*step(vFurH*.9,h);
 // Filtered fibres: once a fibre cell is under ~2 px it fades to its average coverage (no sparkle).
 float lod=1.-smoothstep(.3,.65,length(fwidth(q)));float cov=mix(.45*(1.-vFurH*.9),fibre,lod);
 // Fuzz lives at grazing angles (the silhouette); faces seen head-on stay smooth velvet.
 float rim=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),furRim);
 furAlpha=cov*rim*furStrength*smoothstep(.25,.6,vFurMask)*(1.-vFurH*.35);
 if(furAlpha<.01)discard;}`)
   .replace('#include <color_fragment>',`#include <color_fragment>
diffuseColor.rgb*=mix(furRoot,1.02,vFurH);diffuseColor.a*=furAlpha;`);
 };
 m.transparent=true;m.depthWrite=false;
 m.customProgramCacheKey=()=>`fur${shells}`;
 return m;
}
/** Instanced shells over a baked mesh; raycasts go to the base mesh, never to the fuzz. */
export function FurShells({geometry,params,options,position,scale}:{geometry:BufferGeometry;params:MeshPhysicalMaterialParameters;options:FurOptions;position?:Vector3;scale?:Vector3}){
 const material=useMemo(()=>furMaterial(params,options),[params,options]);
 if(!options.shells)return null;
 return <instancedMesh args={[geometry,material,options.shells]} position={position} scale={scale} renderOrder={1} receiveShadow frustumCulled={false} raycast={()=>null}/>;
}

/**
 * Offline character bake: SDF sculpts -> surface nets -> meshoptimizer simplification ->
 * quantized GLB (public/models/characters.glb). Run: npm run bake:characters
 * Runtime never meshes SDFs (measured ~1.1 s main-thread cost at 4x CPU throttle).
 */
import {writeFileSync,mkdirSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {BufferGeometry,Float32BufferAttribute} from 'three';
import {MeshoptSimplifier,MeshoptEncoder} from 'meshoptimizer';
import {meshSDF,type MeshOptions} from '../character/sdf';
import {catBodySDF,catHeadSDF,catColor} from '../character/cat';
import {sunkenSDF} from '../character/sunken';
import {nestSDF,nestInBody,sunkenInRoom} from '../character/nest';
import {writeGLB,type BakedMesh} from '../character/glb';

const white=()=>[1,1,1] as [number,number,number];
const specs:{name:string;options:MeshOptions;ratio:number;error:number}[]=[
 // CAT: body and head baked separately (the head can later lift/turn about CAT_NECK).
 {name:'CatBody',options:{sdf:catBodySDF,min:[-.62,-.04,-.56],max:[1.02,.6,.78],step:.014,color:catColor,occluder:catHeadSDF,ao:.5},ratio:.3,error:.0012},
 {name:'CatHead',options:{sdf:catHeadSDF,min:[-.8,-.02,-.12],max:[.16,.76,.62],step:.012,color:catColor,occluder:catBodySDF,ao:.5},ratio:.3,error:.0012},
 // Half-submerged redesign: one boneless surface, plus the nest it is pressed into. The nest
 // carries the creature's socket and contact occlusion; the creature carries the fabric's.
 {name:'SunkenBody',options:{sdf:sunkenSDF,min:[-1.14,.14,-.96],max:[1.22,1.69,1.08],step:.025,color:white,occluder:nestInBody,ao:.9},ratio:.3,error:.0015},
 {name:'Nest',options:{sdf:nestSDF,min:[-2.05,-.26,-1.78],max:[2.2,1.38,1.62],step:.03,color:white,occluder:sunkenInRoom,ao:1.2},ratio:.2,error:.003},
];
await MeshoptSimplifier.ready;await MeshoptEncoder.ready;
const baked:BakedMesh[]=[];
for(const {name,options,ratio,error} of specs){
 const t=performance.now();const g=meshSDF(options);const pos=g.attributes.position.array as Float32Array;const src=Uint32Array.from(g.index!.array);
 const [simplified]=MeshoptSimplifier.simplify(src,pos,3,Math.floor(src.length*ratio/3)*3,error);
 // Compact: keep only referenced vertices (simplification reuses original vertices, so SDF normals/AO stay exact).
 const remap=new Int32Array(pos.length/3).fill(-1);const keep:number[]=[];const idx=new Uint32Array(simplified.length);
 for(let i=0;i<simplified.length;i++){const v=simplified[i];if(remap[v]<0){remap[v]=keep.length;keep.push(v);}idx[i]=remap[v];}
 const out=new BufferGeometry();for(const attr of ['position','normal','color']){const a=g.attributes[attr].array as Float32Array;const b=new Float32Array(keep.length*3);keep.forEach((v,i)=>b.set(a.subarray(v*3,v*3+3),i*3));out.setAttribute(attr,new Float32BufferAttribute(b,3));}
 // Vertex-cache/fetch reorder improves both GPU efficiency and meshopt compression.
 const [order]=MeshoptEncoder.reorderMesh(idx,true,true);for(const attr of ['position','normal','color']){const a=out.attributes[attr].array as Float32Array;const r=new Float32Array(a.length);for(let i=0;i<keep.length;i++)r.set(a.subarray(i*3,i*3+3),order[i]*3);(out.attributes[attr].array as Float32Array).set(r);}
 out.setIndex(Array.from(idx));baked.push({name,geometry:out});
 console.log(`${name.padEnd(10)} ${String(src.length/3).padStart(6)} -> ${String(idx.length/3).padStart(6)} tris, ${keep.length} verts, ${(performance.now()-t).toFixed(0)} ms`);
}
const glb=writeGLB(baked,MeshoptEncoder);mkdirSync('public/models',{recursive:true});writeFileSync('public/models/characters.glb',glb);
console.log(`characters.glb ${(glb.byteLength/1024).toFixed(1)} KB, gzip ${(gzipSync(glb).byteLength/1024).toFixed(1)} KB`);

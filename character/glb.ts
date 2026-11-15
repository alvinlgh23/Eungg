import type {BufferGeometry} from 'three';
/**
 * Minimal, dependency-free GLB writer for baked character meshes. Uses KHR_mesh_quantization:
 * positions as normalized int16 (dequantized by the node's translation/scale), normals as
 * normalized int8 and vertex colours as normalized uint8. One node + mesh per input.
 */
export interface BakedMesh{name:string;geometry:BufferGeometry}
/** Optional EXT_meshopt_compression encoder (meshoptimizer's MeshoptEncoder), supplied by the bake script. */
export interface MeshoptEncoderLike{encodeVertexBuffer(source:Uint8Array,count:number,size:number):Uint8Array;encodeIndexBuffer(source:Uint8Array,count:number,size:number):Uint8Array}
const pad4=(n:number)=>(n+3)&~3;
/** glTF vertex colours are linear; sculpt colours are authored in sRGB. */
const toLinear=(c:number)=>c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4);
export function writeGLB(meshes:BakedMesh[],encoder?:MeshoptEncoderLike){
 const chunks:Uint8Array[]=[];let offset=0,fallback=0;const bufferViews:object[]=[],accessors:object[]=[],nodes:object[]=[],gltfMeshes:object[]=[];
 const store=(bytes:Uint8Array)=>{const at=offset;const padded=new Uint8Array(pad4(bytes.byteLength));padded.set(bytes);chunks.push(padded);offset+=padded.byteLength;return at;};
 const push=(bytes:Uint8Array,stride?:number,target?:number,indexSize?:number)=>{
  if(!encoder){const view:Record<string,number>={buffer:0,byteOffset:store(bytes),byteLength:bytes.byteLength};if(stride)view.byteStride=stride;if(target)view.target=target;bufferViews.push(view);return bufferViews.length-1;}
  const size=indexSize??stride!;const count=bytes.byteLength/size;
  const encoded=indexSize?encoder.encodeIndexBuffer(bytes,count,size):encoder.encodeVertexBuffer(bytes,count,size);
  const view:Record<string,unknown>={buffer:1,byteOffset:fallback,byteLength:bytes.byteLength,extensions:{EXT_meshopt_compression:{buffer:0,byteOffset:store(encoded),byteLength:encoded.byteLength,byteStride:size,mode:indexSize?'TRIANGLES':'ATTRIBUTES',count}}};
  if(stride)view.byteStride=stride;if(target)view.target=target;fallback+=pad4(bytes.byteLength);bufferViews.push(view);return bufferViews.length-1;};
 for(const {name,geometry} of meshes){
  const pos=geometry.attributes.position.array as ArrayLike<number>,nor=geometry.attributes.normal.array as ArrayLike<number>,col=geometry.attributes.color?.array as ArrayLike<number>|undefined;const count=pos.length/3;
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];for(let i=0;i<count;i++)for(let a=0;a<3;a++){min[a]=Math.min(min[a],pos[i*3+a]);max[a]=Math.max(max[a],pos[i*3+a]);}
  const center=min.map((m,a)=>(m+max[a])/2),half=min.map((m,a)=>Math.max((max[a]-m)/2,1e-6));
  const p=new Int16Array(count*4);for(let i=0;i<count;i++)for(let a=0;a<3;a++)p[i*4+a]=Math.round((pos[i*3+a]-center[a])/half[a]*2047)*16;// 12-bit precision: visually lossless, compresses far better
  const n=new Int8Array(count*4);for(let i=0;i<count;i++)for(let a=0;a<3;a++)n[i*4+a]=Math.round(Math.max(-1,Math.min(1,nor[i*3+a]))*127);
  const attributes:Record<string,number>={};
  attributes.POSITION=accessors.push({bufferView:push(new Uint8Array(p.buffer),8,34962),componentType:5122,normalized:true,count,type:'VEC3',min:[-32767,-32767,-32767],max:[32767,32767,32767]})-1;
  attributes.NORMAL=accessors.push({bufferView:push(new Uint8Array(n.buffer),4,34962),componentType:5120,normalized:true,count,type:'VEC3'})-1;
  if(col){const c=new Uint8Array(count*4);for(let i=0;i<count;i++){for(let a=0;a<3;a++)c[i*4+a]=Math.round(toLinear(Math.max(0,Math.min(1,col[i*3+a])))*255);c[i*4+3]=255;}attributes.COLOR_0=accessors.push({bufferView:push(c,4,34962),componentType:5121,normalized:true,count,type:'VEC4'})-1;}
  const index=geometry.index!.array;const wide=count>65535;const idx=wide?Uint32Array.from(index):Uint16Array.from(index);
  const indices=accessors.push({bufferView:push(new Uint8Array(idx.buffer),undefined,34963,wide?4:2),componentType:wide?5125:5123,count:idx.length,type:'SCALAR'})-1;
  gltfMeshes.push({name,primitives:[{attributes,indices,mode:4}]});nodes.push({name,mesh:gltfMeshes.length-1,translation:center,scale:half});
 }
 const ext=encoder?['KHR_mesh_quantization','EXT_meshopt_compression']:['KHR_mesh_quantization'];
 const buffers:object[]=[{byteLength:offset}];if(encoder)buffers.push({byteLength:fallback,extensions:{EXT_meshopt_compression:{fallback:true}}});
 const json={asset:{version:'2.0',generator:'eungg SDF bake'},extensionsUsed:ext,extensionsRequired:ext,scene:0,scenes:[{nodes:nodes.map((_,i)=>i)}],nodes,meshes:gltfMeshes,accessors,bufferViews,buffers};
 const jsonBytes=new TextEncoder().encode(JSON.stringify(json));const jsonLen=pad4(jsonBytes.byteLength);const total=12+8+jsonLen+8+offset;
 const out=new Uint8Array(total);const dv=new DataView(out.buffer);dv.setUint32(0,0x46546c67,true);dv.setUint32(4,2,true);dv.setUint32(8,total,true);
 dv.setUint32(12,jsonLen,true);dv.setUint32(16,0x4e4f534a,true);out.set(jsonBytes,20);for(let i=jsonBytes.byteLength;i<jsonLen;i++)out[20+i]=0x20;
 let o=20+jsonLen;dv.setUint32(o,offset,true);dv.setUint32(o+4,0x004e4942,true);o+=8;for(const c of chunks){out.set(c,o);o+=c.byteLength;}
 return out;
}

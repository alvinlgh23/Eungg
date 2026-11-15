import {BufferGeometry,Float32BufferAttribute} from 'three';
/**
 * Signed-distance sculpting helpers. Characters are authored as smooth unions of simple
 * primitives, then meshed once (surface nets) into a single continuous surface with
 * analytic normals and baked SDF ambient occlusion. Deterministic, no binary assets.
 */
export type Vec=[number,number,number];
export type SDF=(x:number,y:number,z:number)=>number;
const len=(x:number,y:number,z:number)=>Math.sqrt(x*x+y*y+z*z);
/** Polynomial smooth minimum: k is the fillet radius. */
export function smin(a:number,b:number,k:number){const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25;}
export function smax(a:number,b:number,k:number){return -smin(-a,-b,k);}
/** Approximate ellipsoid distance (good near the surface, which is all meshing needs). */
export function ellipsoid(px:number,py:number,pz:number,c:Vec,r:Vec){const x=(px-c[0])/r[0],y=(py-c[1])/r[1],z=(pz-c[2])/r[2];const k0=len(x,y,z);const k1=len(x/r[0],y/r[1],z/r[2]);return k1===0?-Math.min(...r):k0*(k0-1)/k1;}
/** Capsule whose radius blends from ra (at a) to rb (at b). */
export function roundCone(px:number,py:number,pz:number,a:Vec,b:Vec,ra:number,rb:number){const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2];const qx=px-a[0],qy=py-a[1],qz=pz-a[2];const l2=bx*bx+by*by+bz*bz;const t=Math.max(0,Math.min(1,(qx*bx+qy*by+qz*bz)/l2));return len(qx-bx*t,qy-by*t,qz-bz*t)-(ra+(rb-ra)*t);}
/** Rounded box centred at c with half extents h and corner radius r. */
export function roundBox(px:number,py:number,pz:number,c:Vec,h:Vec,r:number){const qx=Math.abs(px-c[0])-h[0]+r,qy=Math.abs(py-c[1])-h[1]+r,qz=Math.abs(pz-c[2])-h[2]+r;return len(Math.max(qx,0),Math.max(qy,0),Math.max(qz,0))+Math.min(Math.max(qx,qy,qz),0)-r;}
/**
 * Rounded-rectangle prism facing +Z: corner radius rxy in the XY plane, edge bevel re, and an
 * optional dome that bulges the front face. Valid for rxy larger than the depth (unlike roundBox).
 */
export function roundRectPrism(px:number,py:number,pz:number,c:Vec,h:Vec,rxy:number,re:number,dome=0){
 const qx=Math.abs(px-c[0])-h[0]+rxy,qy=Math.abs(py-c[1])-h[1]+rxy;
 const d2=Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-rxy;
 const u=(px-c[0])/h[0],v=(py-c[1])/h[1];const bulge=dome*Math.max(0,1-.6*u*u-.6*v*v);
 const dz=Math.abs(pz-c[2])-h[2]-(pz>c[2]?bulge:0);
 const ax=Math.max(d2+re,0),az=Math.max(dz+re,0);return Math.hypot(ax,az)+Math.min(Math.max(d2+re,dz+re),0)-re;
}
/** Rotate a point about the Y then X axis (inverse transform for local-space primitives). */
export function rotateYX(px:number,py:number,pz:number,c:Vec,ry:number,rx:number):Vec{let x=px-c[0],y=py-c[1],z=pz-c[2];const cy=Math.cos(ry),sy=Math.sin(ry);[x,z]=[x*cy-z*sy,x*sy+z*cy];const cx=Math.cos(rx),sx=Math.sin(rx);[y,z]=[y*cx-z*sx,y*sx+z*cx];return [x+c[0],y+c[1],z+c[2]];}

export interface MeshOptions{sdf:SDF;min:Vec;max:Vec;step:number;color?:(x:number,y:number,z:number,nx:number,ny:number,nz:number)=>Vec;occluder?:SDF;ao?:number;smooth?:number}
/** Surface-nets mesher. Returns a non-indexed-free indexed geometry with position/normal/color. */
export function meshSDF({sdf,min,max,step,color,occluder,ao=1,smooth=1}:MeshOptions){
 const nx=Math.ceil((max[0]-min[0])/step)+1,ny=Math.ceil((max[1]-min[1])/step)+1,nz=Math.ceil((max[2]-min[2])/step)+1;
 const field=new Float32Array(nx*ny*nz);const at=(i:number,j:number,k:number)=>i+nx*(j+ny*k);
 for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)field[at(i,j,k)]=sdf(min[0]+i*step,min[1]+j*step,min[2]+k*step);
 const cellVertex=new Int32Array((nx-1)*(ny-1)*(nz-1)).fill(-1);const cell=(i:number,j:number,k:number)=>i+(nx-1)*(j+(ny-1)*k);
 const positions:number[]=[];
 const corners=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]];
 const edges=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
 const v=new Float32Array(8);
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
  let mask=0;for(let c=0;c<8;c++){const [a,b,d]=corners[c];v[c]=field[at(i+a,j+b,k+d)];if(v[c]<0)mask|=1<<c;}
  if(mask===0||mask===255)continue;
  let sx=0,sy=0,sz=0,n=0;
  for(const [e0,e1] of edges){const a=v[e0],b=v[e1];if((a<0)===(b<0))continue;const t=a/(a-b);const c0=corners[e0],c1=corners[e1];sx+=c0[0]+(c1[0]-c0[0])*t;sy+=c0[1]+(c1[1]-c0[1])*t;sz+=c0[2]+(c1[2]-c0[2])*t;n++;}
  cellVertex[cell(i,j,k)]=positions.length/3;positions.push(min[0]+(i+sx/n)*step,min[1]+(j+sy/n)*step,min[2]+(k+sz/n)*step);
 }
 const indices:number[]=[];
 const quad=(a:number,b:number,c:number,d:number,flip:boolean)=>{if(a<0||b<0||c<0||d<0)return;if(flip)indices.push(a,c,b,a,d,c);else indices.push(a,b,c,a,c,d);};
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){
  const inside=field[at(i,j,k)]<0;
  if(i<nx-1&&inside!==(field[at(i+1,j,k)]<0))quad(cellVertex[cell(i,j-1,k-1)],cellVertex[cell(i,j,k-1)],cellVertex[cell(i,j,k)],cellVertex[cell(i,j-1,k)],!inside);
  if(j<ny-1&&inside!==(field[at(i,j+1,k)]<0))quad(cellVertex[cell(i-1,j,k-1)],cellVertex[cell(i-1,j,k)],cellVertex[cell(i,j,k)],cellVertex[cell(i,j,k-1)],!inside);
  if(k<nz-1&&inside!==(field[at(i,j,k+1)]<0))quad(cellVertex[cell(i-1,j-1,k)],cellVertex[cell(i,j-1,k)],cellVertex[cell(i,j,k)],cellVertex[cell(i-1,j,k)],!inside);
 }
 // Project vertices onto the surface (removes surface-nets terracing), then analytic normals.
 const e=step*.5,count=positions.length/3,normals=new Float32Array(count*3),colors=new Float32Array(count*3);
 const grad=(x:number,y:number,z:number):Vec=>{const gx=sdf(x+e,y,z)-sdf(x-e,y,z),gy=sdf(x,y+e,z)-sdf(x,y-e,z),gz=sdf(x,y,z+e)-sdf(x,y,z-e);const l=len(gx,gy,gz)||1;return [gx/l,gy/l,gz/l];};
 for(let s=0;s<smooth;s++)for(let p=0;p<count;p++){const x=positions[p*3],y=positions[p*3+1],z=positions[p*3+2];const d=sdf(x,y,z);const [gx,gy,gz]=grad(x,y,z);positions[p*3]=x-gx*d;positions[p*3+1]=y-gy*d;positions[p*3+2]=z-gz*d;}
 const scene:SDF=occluder?(x,y,z)=>Math.min(sdf(x,y,z),occluder(x,y,z)):sdf;
 for(let p=0;p<count;p++){
  const x=positions[p*3],y=positions[p*3+1],z=positions[p*3+2];const [gx,gy,gz]=grad(x,y,z);normals.set([gx,gy,gz],p*3);
  // SDF ambient occlusion: how much nearby geometry intrudes along the normal.
  let occ=0,w=.5;for(let s=1;s<=5;s++){const h=.035*s;occ+=w*(h-scene(x+gx*h,y+gy*h,z+gz*h));w*=.5;}
  const light=Math.max(.35,Math.min(1,1-occ*ao*9));
  const base=color?color(x,y,z,gx,gy,gz):[1,1,1] as Vec;colors.set([base[0]*light,base[1]*light,base[2]*light],p*3);
 }
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(positions,3));g.setAttribute('normal',new Float32BufferAttribute(normals,3));g.setAttribute('color',new Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeBoundingSphere();g.computeBoundingBox();return g;
}

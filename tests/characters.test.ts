import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {meshSDF,smin,ellipsoid,roundCone} from '../character/sdf';
import {catPlacement,roomFraming,compactComposition} from '../character/composition';
import {catSDF,catBodySDF,catHeadSDF,catColor,CAT_HEAD,CAT_NECK,CAT_BODY,TAIL,catFacePoint} from '../character/cat';
import {sunkenSDF,sunkenFacePoint,SUNKEN_BASE,SUNKEN_FACE,SUNKEN_LIFT,SUNKEN_RISE,SUNKEN_POSE,SUNKEN_CROWN,SUNKEN_SURFACE} from '../character/sunken';
import {nestSDF,fromBody,NEST_DIP,FLOOR} from '../character/nest';
import type {Vec} from '../character/sdf';
test('SDF mesher produces closed, consistently wound surfaces',()=>{const g=meshSDF({sdf:(x,y,z)=>smin(ellipsoid(x,y,z,[0,0,0],[.6,.4,.5]),roundCone(x,y,z,[.5,.2,0],[.2,0,.7],.18,.25),.12),min:[-1,-1,-1],max:[1,1,1.2],step:.05});const idx=g.index!.array;const edges=new Map<string,number>();for(let i=0;i<idx.length;i+=3)for(const [a,b] of [[idx[i],idx[i+1]],[idx[i+1],idx[i+2]],[idx[i+2],idx[i]]]){const k=a<b?`${a},${b}`:`${b},${a}`;edges.set(k,(edges.get(k)??0)+1);}for(const n of edges.values())assert.equal(n,2);const p=g.attributes.position.array,nr=g.attributes.normal.array;let flipped=0,degenerate=0;for(let i=0;i<idx.length;i+=3){const [a,b,c]=[idx[i],idx[i+1],idx[i+2]];const u=[p[b*3]-p[a*3],p[b*3+1]-p[a*3+1],p[b*3+2]-p[a*3+2]],v=[p[c*3]-p[a*3],p[c*3+1]-p[a*3+1],p[c*3+2]-p[a*3+2]];const f=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const d=f[0]*nr[a*3]+f[1]*nr[a*3+1]+f[2]*nr[a*3+2];if(Math.hypot(f[0],f[1],f[2])<1e-12)degenerate++;else if(d<=0)flipped++;}assert.equal(flipped,0);assert.ok(degenerate<idx.length/3*.005);});
const mid=(a:Vec,b:Vec):Vec=>[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];
/** Half-width of a shape at height y (z = 0 plane), by scanning. */
test('cat is a compact curled plush: head, ears, four short legs with separate paws, wrapped tail, calico',()=>{
 const C=CAT_BODY;assert.ok(catHeadSDF(...CAT_HEAD)<0&&catBodySDF(...C.chest)<0&&catBodySDF(...C.hips)<0);
 assert.ok(catSDF(...CAT_NECK)<0,'head and body meet at the neck pivot');
 for(const s of [-1,1])assert.ok(catHeadSDF(CAT_HEAD[0]+s*.21,CAT_HEAD[1]+.24,CAT_HEAD[2]-.04)<0,'ear');
 const paws=[...C.forePaw,...C.hindPaw];for(const p of [...paws,...C.shoulder,...C.thigh,...C.hock])assert.ok(catBodySDF(...p)<0,`limb ${p}`);
 for(const [i,j] of [[0,1],[1,3]]){const m=mid(paws[i],paws[j]);assert.ok(catSDF(m[0],.03,m[2])>0,`paws ${i}/${j} are separate at floor level`);}
 for(const p of C.forePaw)assert.ok(catSDF(p[0],p[1],p[2]+.13)>0);
 for(const p of TAIL)assert.ok(catBodySDF(...p)<0,'tail continuous');assert.ok(catBodySDF(TAIL[0][0]-.08,TAIL[0][1],TAIL[0][2])<0,'tail root grows from the hips');
 assert.ok(TAIL[TAIL.length-1][2]>C.forePaw[1][2]+.05,'tail wraps around the front');
 // Compact and round: overall footprint length (x) under 1.65x the depth (z); head is large.
 let x0=9,x1=-9,z0=9,z1=-9;for(let x=-1;x<1.2;x+=.02)for(let z=-.7;z<.9;z+=.02)if(catSDF(x,.06,z)<0||catSDF(x,.2,z)<0){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z);}
 assert.ok((x1-x0)/(z1-z0)<1.65,`footprint ${(x1-x0).toFixed(2)} x ${(z1-z0).toFixed(2)}`);assert.ok(.62/(x1-x0)>.36,'big head');
 assert.ok(Number.isFinite(catFacePoint(CAT_HEAD[0],CAT_HEAD[1])));
 const g=meshSDF({sdf:catSDF,min:[-.72,-.04,-.56],max:[1.02,.68,.78],step:.035,color:catColor});const c=g.attributes.color.array;let grey=0,pink=0;for(let i=0;i<c.length;i+=3){if(c[i]<.7&&Math.abs(c[i]-c[i+2])<.1)grey++;if(c[i]-c[i+1]>.15)pink++;}assert.ok(grey>50&&pink>5,`grey ${grey} pink ${pink}`);
});
test('baked characters.glb is a valid, quantized, meshopt-compressed GLB with every named part',()=>{const b=readFileSync('public/models/characters.glb');assert.equal(b.readUInt32LE(0),0x46546c67);assert.equal(b.readUInt32LE(4),2);assert.equal(b.readUInt32LE(8),b.byteLength);const json=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString());assert.deepEqual(json.nodes.map((n:{name:string})=>n.name),['CatBody','CatHead','SunkenBody','Nest']);assert.ok(json.extensionsRequired.includes('KHR_mesh_quantization')&&json.extensionsRequired.includes('EXT_meshopt_compression'));assert.ok(b.byteLength<400*1024);let tris=0;for(const m of json.meshes)tris+=json.accessors[m.primitives[0].indices].count/3;assert.ok(tris<70000,`tris ${tris}`);});

/** The framed camera for an aspect, in room coordinates (Scene.tsx sits the content 1.1 lower). */
const eyeFor=(aspect:number):Vec=>{const f=roomFraming(aspect);return [f.position[0],f.position[1]+1.1,f.position[2]];};
/** Does the nest hide this room-space point from that camera? */
const hiddenFrom=(eye:Vec,p:Vec)=>{const d:Vec=[p[0]-eye[0],p[1]-eye[1],p[2]-eye[2]];const L=Math.hypot(d[0],d[1],d[2]);for(let t=.05;t<L-.03;t+=.008)if(nestSDF(eye[0]+d[0]*t/L,eye[1]+d[1]*t/L,eye[2]+d[2]*t/L)<0)return true;return false;};
/** A face feature's room position at a given vertical offset (the body group only translates in Y). */
const feature=(bx:number,by:number,dy=0):Vec=>{const p=fromBody(bx,by,sunkenFacePoint(bx,by));return [p[0],p[1]+dy,p[2]];};
/** The three layouts the framing actually produces: landscape, tablet portrait, phone portrait. */
const layouts:[string,number][]=[['desktop',1280/880],['tablet',768/1024],['phone',390/844]];
const span=(f:(x:number,y:number,z:number)=>number,y:number,z=0)=>{let lo=NaN,hi=NaN;for(let x=-2;x<2;x+=.004)if(f(x,y,z)<0){if(Number.isNaN(lo))lo=x;hi=x;}return [lo,hi] as [number,number];};

test('sunken mascot is one boneless, lopsided mass: wider than tall, no waist, flat hidden base',()=>{
 const heights:number[]=[],widths:number[]=[];
 for(let y=SUNKEN_BASE+.05;y<=1.65;y+=.025){const [lo,hi]=span(sunkenSDF,y);if(Number.isNaN(lo))continue;heights.push(y);widths.push(hi-lo);}
 const top=heights[heights.length-1],bottom=heights[0],maxW=Math.max(...widths);
 assert.ok(maxW>top-bottom,`wider (${maxW.toFixed(2)}) than tall (${(top-bottom).toFixed(2)})`);
 // No waist and no neck: the profile only ever narrows on the way up to the crown.
 const peak=widths.indexOf(maxW);for(let i=1;i<=peak;i++)assert.ok(widths[i]>=widths[i-1]-.012,`no pinch at y ${heights[i].toFixed(2)}`);
 for(let i=peak+1;i<widths.length;i++)assert.ok(widths[i]<=widths[i-1]+.012,`crown only narrows at y ${heights[i].toFixed(2)}`);
 // Flat cut: solid just above SUNKEN_BASE, empty just below it.
 assert.ok(sunkenSDF(.1,SUNKEN_BASE+.04,0)<0&&sunkenSDF(.1,SUNKEN_BASE-.04,0)>0,'flat base');
 // Deliberately not mirror-symmetric (offset crown plus the lower shoulder on the other side).
 let diff=0,n=0;for(let x=.2;x<1;x+=.1)for(let y=.6;y<1.5;y+=.1){diff+=Math.abs(sunkenSDF(x,y,.2)-sunkenSDF(-x,y,.2));n++;}
 assert.ok(diff/n>.03,`lopsided mass (mean |L-R| ${(diff/n).toFixed(3)})`);
 assert.notEqual(SUNKEN_POSE.roll,0,'and it is never set down upright');
});

test('at every layout the eyes clear the fabric, the mouth does not, and dragging reveals it',()=>{
 const {eyeX,eyeY,mouthY}=SUNKEN_FACE;
 for(const [name,aspect] of layouts){
  const eye=eyeFor(aspect);
  // Narrow viewports raise the creature so it does not read as a flat crescent; the raised pose
  // must not give the mouth away, which is the whole reward for dragging it out.
  const rise=SUNKEN_RISE*compactComposition(aspect);
  assert.ok(!hiddenFrom(eye,feature(-eyeX,eyeY,rise)),`${name}: left eye visible at rest`);
  assert.ok(!hiddenFrom(eye,feature(eyeX,eyeY,rise)),`${name}: right eye visible at rest`);
  assert.ok(hiddenFrom(eye,feature(0,mouthY,rise)),`${name}: mouth buried at rest (rise ${rise.toFixed(2)})`);
  assert.ok(!hiddenFrom(eye,feature(0,mouthY,rise+SUNKEN_LIFT)),`${name}: mouth revealed when fully drawn out`);
 }
 // Most of the creature stays under the fabric, and its flat base never surfaces, even at full lift.
 const crownTop=SUNKEN_POSE.y+SUNKEN_CROWN.c[1]+SUNKEN_CROWN.r[1];
 assert.ok(crownTop-NEST_DIP<(crownTop-(SUNKEN_POSE.y+SUNKEN_BASE))*.5,'less than half of it is above the fabric');
 assert.ok(SUNKEN_POSE.y+SUNKEN_BASE+SUNKEN_RISE+SUNKEN_LIFT<NEST_DIP,'the base stays buried at full lift');
 assert.equal(NEST_DIP,SUNKEN_POSE.y+SUNKEN_SURFACE);
});

test('nest sits flat on the floor and keeps a socket where the creature presses in',()=>{
 for(const [x,z] of [[0,0],[1,.4],[-1,.2],[.5,-1]] as [number,number][])assert.ok(nestSDF(x,FLOOR-.05,z)>0,`no fabric below the floor at ${x},${z}`);
 assert.ok(nestSDF(.1,NEST_DIP+.02,.2)>0,'the dip is open where the creature emerges');
 assert.ok(nestSDF(1.5,.2,0)<0&&nestSDF(-1.5,.2,0)<0,'the mound is solid to either side');
});

test('the room: the nest never swallows the cat, the books, the mug or the laptop',()=>{
 for(const compact of [0,.5,1]){
  const {position:[px,py,pz],rotation:[,th],scale:sc}=catPlacement(compact),c=Math.cos(th),s=Math.sin(th);let min=9;
  for(let x=-.75;x<1.05;x+=.04)for(let y=0;y<.7;y+=.04)for(let z=-.6;z<.8;z+=.04){if(catSDF(x,y,z)>0)continue;min=Math.min(min,nestSDF(px+sc*(x*c+z*s),py+sc*y,pz+sc*(-x*s+z*c)));}
  assert.ok(min>.02,`compact ${compact}: cat clearance ${min.toFixed(3)}`);
  // Prop anchors exactly as Room.tsx lays them out (the books and the mug share one group).
  const props:[string,number,number,number][]=[
   ['book bottom',-1.85+.38*compact,-.12,.75-.1*compact],
   ['book top',-1.85+.38*compact,.26,.75-.1*compact],
   ['mug',-1.62+.38*compact,.535,.6-.1*compact],
   ['laptop base',-.83+.12*compact,-.165,1.65-.1*compact],
   ['laptop back edge',-.83+.12*compact,-.13,1.22-.1*compact],
  ];
  for(const [name,x,y,z] of props)assert.ok(nestSDF(x,y,z)>0,`compact ${compact}: ${name} sits inside the nest (${nestSDF(x,y,z).toFixed(3)})`);
 }
});

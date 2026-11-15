'use client';
import {useMemo,type RefObject} from 'react';
import {useFrame} from '@react-three/fiber';
import {BufferGeometry,Color,Float32BufferAttribute,ShaderMaterial,Vector2} from 'three';
import {expressions,blend} from '@/character/expressions';
import {blinkClosure,reactionLead} from '@/character/motion';
import type {Mood,Phase} from '@/character/state';
/**
 * Plush faces: features are drawn by shaders on thin patches laid onto the curved body surface
 * (like soft embroidery), so they never float or clip, and every feature stays animatable:
 * eye opening, lid droop, brow tilt, gaze and mouth shape are uniforms. Shared by MOMO and CAT.
 */
export type Surface=(x:number,y:number)=>number;
/** A w x h grid centred on (cx, cy) whose vertices sit `lift` in front of the surface. UV spans 0..1. */
export function conformingPatch(surface:Surface,cx:number,cy:number,w:number,h:number,lift=.006,nx=16,ny=10){
 const pos:number[]=[],uv:number[]=[],index:number[]=[];
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,x=cx+(u-.5)*w,y=cy+(v-.5)*h;pos.push(x,y,surface(x,y)+lift);uv.push(u,v);}
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;index.push(a,b,d,a,d,c);}
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.setIndex(index);g.computeVertexNormals();return g;
}
const vertex='varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
/**
 * Half-lidded eye: a half-moon hanging under a heavy, nearly flat upper lid drawn as a thick
 * line. opening 0 = closed (lid line only), 1 = wide. droop lowers the outer corner (sleepy,
 * never angry); tilt (the expression's brow) lowers the inner corner for annoyance.
 */
const eyeFragment=`varying vec2 v;uniform float opening,tilt,side,droop,stroke,rx,ry;uniform vec2 gaze;uniform vec3 color;
void main(){vec2 p=v-gaze;float xs=p.x*side/rx;float ax=abs(xs);float o=clamp(opening,0.,1.);
float lid=ry*(.3+.05*(1.-xs*xs)-droop*max(0.,xs)*.5-tilt*1.5*xs);
float depth=ry*min(1.5,.12+1.9*o)*sqrt(max(0.,1.-xs*xs));
float fill=max(p.y-lid,lid-depth-p.y);fill=max(fill,(ax-1.)*rx);
float aa=max(fwidth(fill),.004);float ink=(1.-smoothstep(-aa,aa,fill))*smoothstep(.03,.14,o);
float w=stroke*mix(1.,.45,smoothstep(.85,1.12,ax));float line=max(abs(p.y-lid)-w,(ax-1.12)*rx);float la=max(fwidth(line),.004);
ink=max(ink,1.-smoothstep(-la,la,line));
// Soft embroidered depth: a faint shadow where the stitched eye presses into the plush.
float edge=min(max(fill,0.),max(line,0.));ink=max(ink,.16*(1.-smoothstep(0.,.14,edge))*step(abs(xs),1.3));
if(ink<.01)discard;gl_FragColor=vec4(color,ink);}`;
const mouthFragment=`varying vec2 v;uniform float opening,curve;uniform vec3 color;void main(){float y=v.y-curve*12.*(v.x*v.x-1.);float d=length(vec2(v.x,y/max(.06,opening*7.)))-.65;float a=1.-smoothstep(-.06,.06,d);if(a<.01)discard;gl_FragColor=vec4(color,a);}`;
export type EyeStyle={side:number;stroke:number;droop:number;rx:number;ry:number;color?:string};
export function eyeMaterial({side,stroke,droop,rx,ry,color='#1f1820'}:EyeStyle){
 return new ShaderMaterial({vertexShader:vertex,fragmentShader:eyeFragment,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,
  uniforms:{opening:{value:.35},tilt:{value:0},side:{value:side},droop:{value:droop},stroke:{value:stroke},rx:{value:rx},ry:{value:ry},gaze:{value:new Vector2()},color:{value:new Color(color)}}});
}
export function mouthMaterial(color='#3a2a36'){return new ShaderMaterial({vertexShader:vertex,fragmentShader:mouthFragment,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,uniforms:{opening:{value:.02},curve:{value:0},color:{value:new Color(color)}}});}

export type FaceSpec={surface:Surface;eyeX:number;eyeY:number;mouthY:number;eye:[number,number];mouth:[number,number];style:Omit<EyeStyle,'side'>};
/**
 * Expression-driven face (MOMO): the same expression table, blink timing, one-eye wake and gaze
 * lead as before, now rendered on the plush surface instead of a screen.
 */
export function ExpressionFace({spec,mood,phase,reduced,gaze,reactionAge}:{spec:FaceSpec;mood:Mood;phase:Phase;reduced:boolean;gaze:RefObject<number>;reactionAge:RefObject<number>}){
 const parts=useMemo(()=>{const [ew,eh]=spec.eye,[mw,mh]=spec.mouth;return {
  eyes:[-1,1].map(s=>({geometry:conformingPatch(spec.surface,s*spec.eyeX,spec.eyeY,ew,eh),material:eyeMaterial({...spec.style,side:s})})),
  mouth:{geometry:conformingPatch(spec.surface,0,spec.mouthY,mw,mh,.006,8,6),material:mouthMaterial()}};},[spec]);
 useFrame(({clock,pointer},dt)=>{const p=expressions[mood];const [ew,eh]=spec.eye;
  parts.eyes.forEach(({material},i)=>{const side=i?1:-1,u=material.uniforms;const target=p.eyes[i];let opening:number=target;if((phase==='one-eye'||phase==='wake')&&side>0)opening=0;if(!reduced)opening*=1-blinkClosure(clock.elapsedTime,side,mood==='sleepy');
   u.opening.value=blend(u.opening.value,opening,dt,opening<target?.09:p.duration,reduced);u.tilt.value=blend(u.tilt.value,p.brow,dt,p.duration,reduced);
   const still=reduced||mood==='deepSleep';const gx=Math.max(-.32,Math.min(.32,(p.gaze+(still?0:(pointer.x*.035+gaze.current*.2)*reactionLead(reactionAge.current,'eyes',reduced)))/(ew/2)));const gy=still?0:pointer.y*.018/(eh/2);
   u.gaze.value.set(blend(u.gaze.value.x,gx,dt,.16,reduced),blend(u.gaze.value.y,gy,dt,.22,reduced));});
  const m=parts.mouth.material.uniforms;m.opening.value=blend(m.opening.value,p.mouth,dt,p.duration,reduced);m.curve.value=blend(m.curve.value,p.curve,dt,p.duration,reduced);
 });
 return <group name="Face">{parts.eyes.map((e,i)=><mesh key={i} name={i?'EyeRight':'EyeLeft'} geometry={e.geometry} material={e.material} renderOrder={2} raycast={()=>null}/>)}<mesh name="Mouth" geometry={parts.mouth.geometry} material={parts.mouth.material} renderOrder={2} raycast={()=>null}/></group>;
}

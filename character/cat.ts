import {smin,smax,ellipsoid,roundCone,rotateYX,type Vec} from './sdf';
/**
 * CAT, MOMO's sleepy companion, redesigned as a compact plush calico curled up asleep: a round
 * loaf body, a big round head resting low on its front paws, a plump haunch with the hind paw
 * tucked forward, and a bushy tail wrapped around the front. Short, padded limbs throughout.
 * The head is its own sculpt (and baked mesh) so it can later lift and turn about CAT_NECK.
 * Local frame: +Y up (floor y = 0), +Z toward the visitor, head toward -X.
 */
export const CAT_HEAD:Vec=[-.3,.33,.24];
/** Neck pivot for future head motion (look up, look at MOMO). */
export const CAT_NECK:Vec=[-.17,.25,.08];
/** Anatomy landmarks (also used by tests). Index 0 = far side (-Z), 1 = near side (+Z). */
export const CAT_BODY={
 chest:[-.02,.25,0] as Vec,hips:[.3,.25,-.01] as Vec,
 shoulder:[[-.16,.15,-.08],[-.14,.15,.12]] as Vec[],
 forePaw:[[-.48,.045,.42],[-.15,.045,.48]] as Vec[],
 thigh:[[.38,.21,-.24],[.38,.21,.24]] as Vec[],
 hock:[[.54,.07,-.3],[.53,.07,.31]] as Vec[],
 hindPaw:[[.22,.05,-.39],[.21,.05,.4]] as Vec[],
};
const earBase=(s:number):Vec=>[CAT_HEAD[0]+s*.18,CAT_HEAD[1]+.19,CAT_HEAD[2]-.03];
const earTip=(s:number):Vec=>[CAT_HEAD[0]+s*.28,CAT_HEAD[1]+.34,CAT_HEAD[2]-.05];
/** Catmull-Rom sampling of the tail spine: rump -> around the haunch -> along the front. */
const tailKnots:Vec[]=[[.64,.26,-.08],[.8,.17,.02],[.83,.09,.24],[.67,.075,.44],[.42,.075,.57],[.13,.075,.62]];
export const TAIL:Vec[]=(()=>{const out:Vec[]=[];const k=tailKnots;for(let i=0;i<k.length-1;i++){const p0=k[Math.max(0,i-1)],p1=k[i],p2=k[i+1],p3=k[Math.min(k.length-1,i+2)];for(let j=0;j<4;j++){const t=j/4,t2=t*t,t3=t2*t;out.push([0,1,2].map(a=>.5*(2*p1[a]+(-p0[a]+p2[a])*t+(2*p0[a]-5*p1[a]+4*p2[a]-p3[a])*t2+(-p0[a]+3*p1[a]-3*p2[a]+p3[a])*t3)) as Vec);}}out.push(k[k.length-1]);return out;})();
/** Bushy tail: thick root, a slight mid swell, rounded brush tip. */
function tail(x:number,y:number,z:number){let d=Infinity;const n=TAIL.length-1;const r=(t:number)=>.1+.016*Math.sin(t*Math.PI)-.016*t;for(let i=0;i<n;i++)d=smin(d,roundCone(x,y,z,TAIL[i],TAIL[i+1],r(i/n),r((i+1)/n)),.02);return d;}
/** Inner ear cup: stops short of the tip so the rim stays thick. */
const innerEar=(x:number,y:number,z:number,s:number)=>{const b=earBase(s),t=earTip(s);return roundCone(x,y,z,[b[0],b[1]+.02,b[2]+.07],[t[0]-s*.025,t[1]-.05,t[2]+.045],.07,.026);};
function ear(x:number,y:number,z:number,s:number){const b=earBase(s),t=earTip(s);return smax(roundCone(x,y,z,b,t,.12,.035),-innerEar(x,y,z,s),.025);}
/** Plump paw: a soft pad with four rounded toes at the front, pointing along `yaw`. */
function paw(x:number,y:number,z:number,c:Vec,yaw:number,size=1){
 const [lx,ly,lz]=rotateYX(x,y,z,c,yaw,0);const r=size;
 let d=ellipsoid(lx,ly,lz,c,[.085*r,.055*r,.09*r]);
 for(const o of [-1.5,-.5,.5,1.5])d=smin(d,ellipsoid(lx,ly,lz,[c[0]+o*.036*r,c[1]-.006,c[2]+.068*r-Math.abs(o)*.012],[.03*r,.038*r,.032*r]),.01);
 return d;
}
/** Head: round cranium, full cheeks with fluffy side tufts, whisker pads, chin and pointed ears. */
export function catHeadSDF(x:number,y:number,z:number){
 const [hx,hy,hz]=CAT_HEAD;
 let head=smin(ellipsoid(x,y,z,CAT_HEAD,[.34,.3,.29]),ellipsoid(x,y,z,[hx,hy-.09,hz+.04],[.39,.21,.26]),.09);
 for(const s of [-1,1]){head=smin(head,ellipsoid(x,y,z,[hx+s*.32,hy-.11,hz+.02],[.13,.11,.13]),.07);head=smin(head,ellipsoid(x,y,z,[hx+s*.05,hy-.1,hz+.255],[.06,.048,.05]),.03);}
 head=smin(head,ellipsoid(x,y,z,[hx,hy-.155,hz+.23],[.05,.035,.04]),.03);
 head=smin(head,Math.min(ear(x,y,z,-1),ear(x,y,z,1)),.045);
 return smax(head,-y,.02);
}
/** Body: round loaf, belly resting on the floor, short forelegs, folded hind legs, wrapped tail. */
export function catBodySDF(x:number,y:number,z:number){
 const B=CAT_BODY;
 const chest=ellipsoid(x,y,z,B.chest,[.39,.28,.37]);
 const hips=ellipsoid(x,y,z,B.hips,[.36,.28,.38]);
 const belly=ellipsoid(x,y,z,[.12,.13,.05],[.46,.16,.4]);
 let d=smin(smin(chest,hips,.18),belly,.12);
 for(const i of [0,1]){
  const s=i?1:-1;
  const fp=B.forePaw[i],wrist:Vec=[fp[0]+.01,fp[1]+.012,fp[2]-.07];
  d=smin(d,smin(roundCone(x,y,z,B.shoulder[i],wrist,.1,.075),paw(x,y,z,fp,s*.12,1.25),.035),.08);
  const th=ellipsoid(x,y,z,B.thigh[i],[.25,.2,.16]);
  const hp=B.hindPaw[i];const lower=roundCone(x,y,z,B.hock[i],[hp[0]+.07,hp[1]+.008,hp[2]],.075,.06);
  d=smin(d,smin(smin(th,lower,.06),paw(x,y,z,hp,Math.PI/2+s*.08,1.15),.035),.06);
 }
 d=smin(d,tail(x,y,z),.05);
 return smax(d,-y,.02);
}
/** Whole cat (head + body): used for tests, the face surface and contact checks. */
export function catSDF(x:number,y:number,z:number){return smin(catHeadSDF(x,y,z),catBodySDF(x,y,z),.06);}
const white:Vec=[.97,.955,.94],cream:Vec=[.97,.91,.82],grey:Vec=[.56,.54,.59],dark:Vec=[.45,.43,.48],pink:Vec=[.94,.64,.69];
const mix=(a:Vec,b:Vec,t:number):Vec=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const step=(e0:number,e1:number,v:number)=>{const t=Math.max(0,Math.min(1,(v-e0)/(e1-e0)));return t*t*(3-2*t);};
/** Cheap smooth 3D noise (sum of offset sines), used to break up patch edges and the coat tone. */
const wobble=(x:number,y:number,z:number,f:number)=>(Math.sin(x*f+Math.sin(z*f*.7)*1.7)*Math.sin(y*f*1.1+Math.sin(x*f*.6)*1.3)+Math.sin(z*f*.9+Math.sin(y*f*.8)*1.5)*.6)/1.6;
/**
 * Calico coat: grey cap over the left ear, a saddle on the back and a grey tail tip, each with a
 * soft, irregular edge and a warm cream fringe (fur blending, not flat colour blocks); pink ear
 * cups and a faint cheek blush; slight tonal variation and a cooler, darker underside.
 */
export function catColor(x:number,y:number,z:number,nx:number,ny:number,nz:number):Vec{
 const [hx,hy,hz]=CAT_HEAD;const n=wobble(x,y,z,9),fine=wobble(x+3.1,y,z,31);
 const region=(c:Vec,r:Vec)=>Math.hypot((x-c[0])/r[0],(y-c[1])/r[1],(z-c[2])/r[2])+.09*n+.03*fine;
 const cap=region([hx-.18,hy+.22,hz-.04],[.25,.27,.36]),saddle=region([.3,.5,-.06],[.34,.2,.42]);
 const end=TAIL[TAIL.length-1];const tipD=Math.hypot(x-end[0],y-end[1],z-end[2])/.2+.08*n;
 const patch=Math.min(cap,saddle,tipD);
 // Cream fringe around each patch, plus a warm wash on the haunch.
 const haunch=region([.42,.3,.24],[.24,.2,.24]);
 let c=mix(white,cream,Math.max(step(1.3,1.02,patch)*.45,step(1.15,.8,haunch)*.3));
 c=mix(c,mix(grey,dark,step(.6,.2,patch)*.5),step(1.08,.9,patch));
 for(const s of [-1,1]){const b=earBase(s),t=earTip(s);const ax=t[0]-b[0],ay=t[1]-b[1],az=t[2]-b[2];const l=Math.hypot(ax,ay,az);const u=((x-b[0])*ax+(y-b[1])*ay+(z-b[2])*az)/(l*l);
  if(u>.05&&u<.9&&nz>.1){const inner=step(.035,0,innerEar(x,y,z,s)+.012)*step(.03,0,roundCone(x,y,z,b,t,.105,.05))*step(.05,.2,u);c=mix(c,pink,inner*.85);}
  // Cheek blush under each closed eye.
  const blush=step(1,.35,Math.hypot((x-hx-s*.17)/.07,(y-hy+.07)/.045,(z-hz-.25)/.08));c=mix(c,pink,blush*.28*Math.max(0,nz));}
 const tone=1+.035*n+.025*fine-.06*step(0,-.8,ny);
 return [c[0]*tone,c[1]*tone,c[2]*(tone+.01*step(0,-.8,ny))];
}
/** Closed-eye arcs, nose and mouth anchor points on the face surface (found by marching along +Z). */
export function catFacePoint(x:number,y:number){let z=.8;for(let i=0;i<200;i++){const d=catSDF(x,y,z);if(d<.001)break;z-=Math.max(d,.002);}return z;}

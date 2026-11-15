import {smin,smax,ellipsoid,type Vec} from './sdf';
import {sunkenSDF,SUNKEN_POSE,SUNKEN_SURFACE} from './sunken';
/**
 * The nest: a soft mound of fabric in room coordinates (floor at y = FLOOR) that the mascot is
 * pressed into. Unlike the beanbag, nothing sits ON it — a broad shallow dish gives way around the
 * creature and a socket is carved from the creature's own body, so the fabric reads as pressed in
 * rather than intersected. The socket stays behind when the creature is dragged out: the dent is
 * the point.
 */
export const FLOOR=-.2;
const {y:PY,lean:LEAN,roll:ROLL}=SUNKEN_POSE;
const cl=Math.cos(LEAN),sl=Math.sin(LEAN),cr=Math.cos(ROLL),sr=Math.sin(ROLL);
/** Room height of the fabric line where the creature emerges. */
export const NEST_DIP=PY+SUNKEN_SURFACE;
/** Body frame -> room (the group's Z roll, then X lean, then the resting height). */
export function fromBody(x:number,y:number,z:number):Vec{const rx=x*cr-y*sr,ry=x*sr+y*cr;return [rx,ry*cl-z*sl+PY,ry*sl+z*cl];}
/** Room -> body frame. */
export function toBody(x:number,y:number,z:number):Vec{const py=y-PY,ly=py*cl+z*sl,lz=-py*sl+z*cl;return [x*cr+ly*sr,-x*sr+ly*cr,lz];}
/** The creature in room coordinates (the nest's carve and AO occluder). */
export function sunkenInRoom(x:number,y:number,z:number){return sunkenSDF(...toBody(x,y,z));}
export function nestSDF(x:number,y:number,z:number){
 let d=ellipsoid(x,y,z,[.08,-.05,-.35],[1.9,1.32,1.35]);
 // Asymmetric slumps: a pile of fabric, not a dome. Wider at the base, never mirrored.
 d=smin(d,ellipsoid(x,y,z,[-1.3,.02,-.15],[.6,.5,.55]),.34);
 d=smin(d,ellipsoid(x,y,z,[1.35,-.02,-.1],[.72,.58,.65]),.42);
 // One fold rises high on the BACK left, so the opening is never a clean ring. It is kept behind
 // the creature: the book stack and mug slide inward on narrow screens and would end up inside it.
 d=smin(d,ellipsoid(x,y,z,[-1.1,.32,-.45],[.6,.86,.56]),.34);
 // The front ridge: fabric piled BETWEEN the visitor and the creature's belly, so the lower front
 // of the body (and the mouth) is covered. Without it the mound falls away and nothing is buried.
 // It is deliberately shallow in z: the cat slides inward and forward on narrow screens.
 d=smin(d,ellipsoid(x,y,z,[0,.3,.78],[.92,.88,.42]),.34);
 // Creases radiating from where the creature presses in, fading toward the floor and the rim.
 const fx=x-.02,fz=z-.06,fr=Math.hypot(fx,fz);
 d+=.014*Math.sin(Math.atan2(fz,fx)*6+Math.sin(fr*2.6)*1.3)*Math.min(1,Math.max(0,(fr-.75)/.5))*Math.min(1,Math.max(0,(y+.1)/.5));
 // A broad, shallow dish, then the body-shaped socket (the gap covers the creature's idle sway).
 d=smax(d,-ellipsoid(x,y,z,[.14,NEST_DIP+.46,.1],[.92,.46,.8]),.35);
 d=smax(d,-(sunkenInRoom(x,y,z)-.055),.14);
 return smax(d,FLOOR-y,.06);
}
/** The nest in the creature's body frame (its AO occluder during the bake). */
export function nestInBody(x:number,y:number,z:number){return nestSDF(...fromBody(x,y,z));}

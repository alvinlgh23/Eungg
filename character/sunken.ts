import {smin,smax,ellipsoid,type Vec} from './sdf';
/**
 * The half-submerged mascot: a boneless soft mass sunk into the nest, of which only the crown of
 * the head, two eye slits and one flopped-out nub stay above the fabric line. No skeleton, no
 * neck, no legs, no articulated limbs — the whole creature is ONE continuous surface, deliberately
 * lopsided and wider than it is tall. The mouth sits below the fabric line at rest, so it exists
 * only while a visitor is dragging the creature out (components/Sunken.tsx).
 * Frame: +Y up, +Z faces the visitor. Pure functions; baked by scripts/bake-characters.mts.
 */
/** Flat cut below which nothing is ever seen, even at full lift, so no geometry is wasted. */
export const SUNKEN_BASE=.2;
/** Body-frame height of the nest's fabric line at rest. Everything below this is buried. */
export const SUNKEN_SURFACE=1.06;
/**
 * How much further it sits out of the nest on narrow screens. A phone viewport makes a wide, barely
 * emerged shape read as a flat crescent; showing more of it is the only lever, because the ratio of
 * its own aspect to the viewport's is what flattens it and that is independent of the camera.
 * Capped at the point where the mouth would clear the nest's front ridge: at .2 it is visible at
 * rest from every framed camera, which would give away the reward for dragging it out.
 */
export const SUNKEN_RISE=.15;
/** How far it withdraws when a visitor will not stop poking (character/personality.ts). */
export const SUNKEN_SINK=.2;
/** How far a visitor can drag the creature out before the spring takes it back. */
export const SUNKEN_LIFT=.46;
/** Resting placement in the room: sunk, leaning back, tipped to one side. Never upright. */
export const SUNKEN_POSE={y:-.01,lean:-.05,roll:-.1};
/** Face on the crown. mouthY is below SUNKEN_SURFACE: the mouth is a reward for pulling. */
export const SUNKEN_FACE={eyeX:.31,eyeY:1.29,mouthY:.85,eye:[.36,.25] as [number,number],mouth:[.11,.08] as [number,number]};
/** Volumes (asserted by tests). CROWN is the only part normally above the fabric. */
export const SUNKEN_CROWN={c:[.1,.95,.02] as Vec,r:[.95,.66,.86] as Vec};
export const SUNKEN_MASS={c:[0,.5,-.04] as Vec,r:[.84,.6,.76] as Vec};
/** The lopsided shoulder: a lower lobe on the viewer's left, so the waterline is never symmetric. */
export const SUNKEN_LOBE={c:[-.52,.95,-.02] as Vec,r:[.52,.5,.5] as Vec};
/** Crown + mass + lopsided lobe, smoothly united into a single boneless surface. */
export function sunkenSDF(x:number,y:number,z:number){
 let d=smin(ellipsoid(x,y,z,SUNKEN_CROWN.c,SUNKEN_CROWN.r),ellipsoid(x,y,z,SUNKEN_MASS.c,SUNKEN_MASS.r),.36);
 d=smin(d,ellipsoid(x,y,z,SUNKEN_LOBE.c,SUNKEN_LOBE.r),.3);
 return smax(d,SUNKEN_BASE-y,.1);
}
/** Front surface depth at (x, y): marches along -Z to lay the face onto the crown. */
export function sunkenFacePoint(x:number,y:number){let z=1.6;for(let i=0;i<200;i++){const d=sunkenSDF(x,y,z);if(d<.001)break;z-=Math.max(d,.002);}return z;}

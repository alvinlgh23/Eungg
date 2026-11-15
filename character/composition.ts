/** Continuous compact-room factor; keeps foreground objects around the larger face. */
export function compactComposition(aspect:number){return 1-Math.max(0,Math.min(1,(aspect-.7)/.65));}
const tanHalfFov=Math.tan(19*Math.PI/180);
/**
 * Full-viewport framing (world units, scene group offset already applied).
 * Wide screens fit the room height; portrait screens fit a tighter width around the mascot. The
 * portrait camera lift is small: the elevation is about 8 degrees at every width, so looking down
 * is not what flattens the mascot. A narrow viewport is: how wide the creature reads against how
 * tall is (its own 3.5:1 aspect) / (the viewport's), which no camera distance can change. Portrait
 * therefore frames tighter, and character/sunken.ts raises the creature by SUNKEN_RISE * compact.
 */
export function roomFraming(aspect:number){
 const compact=compactComposition(aspect);
 // Separate portrait factor: tablets (aspect ~.75) keep more room than phones (~.46).
 const portrait=Math.max(0,Math.min(1,(1.3-aspect)/.8));
 const halfWidth=3.32-2.12*portrait,halfHeight=2.2;
 const distance=Math.max(halfWidth/(tanHalfFov*aspect),halfHeight/tanHalfFov);
 const targetY=.42+.2*portrait;
 return {distance,compact,target:[.1-.05*compact,targetY,0] as const,position:[.3-.15*compact,targetY+.9+.12*portrait*distance*tanHalfFov,distance] as const};
}
/** Kept for compatibility with earlier tests and tooling: camera distance only. */
export function roomDistance(aspect:number){return roomFraming(aspect).distance;}
/**
 * Cat placement beside the nest; on compact screens it moves in and turns so the tail stays in
 * frame. It also comes forward, to stay clear of the nest's front ridge as the room tightens.
 */
export function catPlacement(compact:number){return {position:[1.95-.95*compact,-.2,1.2+.5*compact] as [number,number,number],rotation:[0,-.2+.38*compact,0] as [number,number,number],scale:1-.13*compact};}

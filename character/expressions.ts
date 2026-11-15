/** Default identity is deadpan: half-lidded, outer lids drooping (bored, never angry), tiny flat mouth. */
export const expressions={
 resting:{eyes:[.37,.32],gaze:-.008,brow:-.04,mouth:.015,curve:-.004,tilt:-.07,duration:.45},
 sleepy:{eyes:[.12,.1],gaze:0,brow:0,mouth:.025,curve:0,tilt:-.12,duration:.8},
 deepSleep:{eyes:[0,0],gaze:0,brow:0,mouth:.018,curve:0,tilt:-.16,duration:.9},
 confused:{eyes:[.75,.28],gaze:.01,brow:.12,mouth:.04,curve:0,tilt:.12,duration:.65},
 annoyed:{eyes:[.22,.18],gaze:-.04,brow:-.15,mouth:.014,curve:-.028,tilt:.03,duration:.5},
 /** Concept sheet "Focus": level, slightly more open lids, straight mouth, gaze centred. */
 focused:{eyes:[.42,.42],gaze:0,brow:.01,mouth:.012,curve:0,tilt:0,duration:.4},
 curious:{eyes:[.7,.65],gaze:0,brow:.05,mouth:.025,curve:0,tilt:-.025,duration:.32},
 surprised:{eyes:[1,1],gaze:0,brow:.17,mouth:.075,curve:0,tilt:.04,duration:.18},
 secretlyHappy:{eyes:[.48,.4],gaze:.015,brow:.04,mouth:.014,curve:.035,tilt:-.09,duration:.5},
 'side-eye':{eyes:[.32,.2],gaze:.06,brow:.03,mouth:.012,curve:-.008,tilt:.06,duration:.5},
 excited:{eyes:[.95,.9],gaze:0,brow:.15,mouth:.055,curve:.025,tilt:0,duration:.22},
} as const;
export type Expression=keyof typeof expressions;
/** Interruptible exponential blending: each new target starts from the current pose. */
export function blend(current:number,target:number,delta:number,duration:number,still=false){return still?target:current+(target-current)*(1-Math.exp(-Math.min(delta,.05)*5/duration));}

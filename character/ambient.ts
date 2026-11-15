/** Quiet, bounded glance windows, with a per-visit seed. No timers or frame allocations. */
export function ambientGaze(seconds:number,seed:number){const interval=30+seed*12;const cycle=Math.floor(seconds/interval);const t=seconds%interval;const strength=t>interval-4?Math.sin((t-(interval-4))/4*Math.PI):0;return strength*[.16,-.18,.1][cycle%3];}

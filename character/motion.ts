/** Pure frame-level curves; no timers and no competing character state. */
const slowBlinks=[5.1,12.6],normalBlinks=[3.7,9.2,9.57,15.1];
export function smoothStep(start:number,end:number,value:number){const t=Math.max(0,Math.min(1,(value-start)/(end-start)));return t*t*(3-2*t);}
export function blinkClosure(time:number,side:number,sleepy=false){
 const cycle=time%17.3,lag=side>0?.035:0;
 const starts=sleepy?slowBlinks:normalBlinks;
 let closure=0;
 for(const start of starts){const t=cycle-start-lag;const close=sleepy?.18:.065,hold=sleepy?.14:.025,open=sleepy?.4:.15;
  if(t>=0&&t<close+hold+open)closure=Math.max(closure,t<close?smoothStep(0,close,t):1-smoothStep(close+hold,close+hold+open,t));
 }
 return closure;
}
export function reactionLead(elapsed:number,part:'eyes'|'head',reduced=false){return reduced?1:part==='eyes'?smoothStep(.045,.16,elapsed):smoothStep(.2,.48,elapsed);}

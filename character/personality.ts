import {library,type Category,type Entry} from './library';
import {sequence,type Phase,type Mood} from './state';
import type {Language} from './dialogue';
export type Interaction='arrival'|'tap'|'sleep'|'wake'|'pull'|'hold'|'inactive'|'cat'|'laptopShut'|'laptopOpen'|'lamp'|'fan'|'phone'|'mug'|'again'|'missed'|'forgive'|'nightWake'|'fond';
export interface Personality {phase:Phase;revision:number;clicks:number;lastInput:number;lastAccepted:number;history:{id:string;at:number}[];entry:Entry|null;destination:'idle'|'sleep';language:Language}
/**
 * `rotation` picks among once-per-visit lines by visit count (character/memory.ts), `after` lets a
 * familiar visitor's quiet moment come sooner than the default 90 s, and `asleep` starts a visit with
 * it already sleeping, without a line.
 */
export type PersonalityEvent={type:'interact';event:Interaction;now:number;language:Language;rotation?:number}|{type:'advance';revision:number}|{type:'ambient';now:number;after?:number}|{type:'resume'}|{type:'asleep'}|{type:'language';language:Language};
export const personalityInitial:Personality={phase:'rest',revision:0,clicks:0,lastInput:0,lastAccepted:-Infinity,history:[],entry:library[0],destination:'idle',language:'EN'};
export function clickIntensity(previous:number,elapsed:number){return Math.max(0,previous-Math.floor(Math.max(0,elapsed)/8000))+1;}
/** Click intensity as it stands now, decayed since the last input and counting no new click. */
export function intensityAt(clicks:number,sinceInput:number){return Math.max(0,clicks-Math.floor(Math.max(0,sinceInput)/8000));}
/**
 * How much the creature still bothers to give back. Poking harder does not get a bigger reaction,
 * it gets a smaller one: the reply shrinks, and at the top of the ladder it stops entirely and the
 * body withdraws into the nest (components/Sunken.tsx). Silence is the loudest answer it has.
 *   0  the Korean reflex and the localized follow-up
 *   1  the reflex only — there is no follow-up any more
 *   2  an ellipsis
 *   3  nothing at all, and it sinks
 */
export type Withdrawal=0|1|2|3;
export function withdrawal(intensity:number):Withdrawal{return intensity>=10?3:intensity>=6?2:intensity>=3?1:0;}
/** Only being poked makes it withdraw. The cat, the laptop, the lamp and sleep always get their line. */
const poked=new Set<Category>(['tap','repeat','excessive','fallback','pull','hold']);
export function speechWithdrawal(s:Personality){return s.entry&&poked.has(s.entry.category)?withdrawal(s.clicks):0;}
export function chooseEntry(category:Category,history:Personality['history'],now:number,mood:Mood,language:Language,rotation?:number):Entry|null {
 const recent=new Set(history.filter(h=>now-h.at<60000).slice(-6).map(h=>h.id));const allowed=(e:Entry)=>!!e.followup[language]&&!recent.has(e.id)&&!history.some(h=>h.id===e.id&&now-h.at<e.cooldownMs);const eligible=library.filter(e=>e.category===category&&allowed(e));
 // Lines said once per visit rotate by visit count, so the second day does not open like the first.
 if(rotation!==undefined&&eligible.length)return eligible[((Math.floor(rotation)%eligible.length)+eligible.length)%eligible.length];
 // Stable author order with a preference for emotional continuity, never render-time randomness.
 return eligible.find(e=>e.expression===mood)??eligible[0]??library.find(e=>e.category==='fallback'&&allowed(e))??null;
}
export function personalityMood(s:Personality):Mood {if(s.phase==='sleep')return 'deepSleep';if(['rest','doze','one-eye','drowsy'].includes(s.phase))return s.entry?.category==='wake'?'confused':'sleepy';
 // Fully withdrawn: the lids come down and stay down. Not angry — just done.
 if(withdrawal(s.clicks)===3)return 'sleepy';if(s.phase==='look')return 'curious';if(['hello','followup'].includes(s.phase))return s.entry?.category==='repeat'&&s.clicks>=3?'annoyed':s.entry?.expression??'resting';return 'resting';}
export function personalityReducer(s:Personality,e:PersonalityEvent):Personality {
 if(e.type==='resume')return {...s,phase:'idle',entry:null,revision:s.revision+1,lastInput:Date.now()};
 if(e.type==='asleep')return {...s,phase:'sleep',entry:null,destination:'sleep',revision:s.revision+1,lastInput:Date.now()};
 if(e.type==='ambient')return s.phase==='idle'&&e.now-s.lastInput>=(e.after??90000)?{...s,phase:'drowsy',entry:null,revision:s.revision+1}:s;
 if(e.type==='language')return {...s,language:e.language};
 if(e.type==='advance'){if(e.revision!==s.revision)return s;const next=s.phase==='recover'?s.destination:sequence[s.phase]?.next??s.phase;return {...s,phase:next,revision:s.revision+1};}
 const elapsed=e.now-s.lastInput;
 // A drag disturbs it as much as a poke does, so it feeds the same intensity. A hold belongs to the
 // drag that is already counted, so it does not add another rung.
 const clicks=e.event==='tap'||e.event==='pull'?clickIntensity(s.clicks,elapsed):s.clicks;
 // Idle speech never interrupts a sequence or sleep. Rapid taps update intensity, not timers.
 if((e.event==='arrival'||e.event==='again'||e.event==='missed')&&e.now-s.lastAccepted<650)return s;
 if((e.event==='inactive'||e.event==='fond')&&s.phase!=='idle')return s;
 if((e.event==='tap'||e.event==='pull')&&e.now-s.lastAccepted<650)return {...s,clicks,lastInput:e.now};
 const category:Category=e.event==='tap'?(s.phase==='sleep'||s.phase==='drowsy'||s.destination==='sleep'?'wake':clicks>=6?'excessive':clicks>=2?'repeat':'tap'):e.event;
 if(e.event==='inactive'&&elapsed<90000)return s;
 if(category==='sleep'&&s.phase==='sleep')return s;
 const entry=chooseEntry(category,s.history,e.now,personalityMood(s),e.language,e.rotation);
 const waking=category==='wake'||category==='nightWake';
 // Exhausted pools fall back to quiet acknowledgement; an active line is allowed to finish.
 if(!entry){
  if(category==='sleep'||waking)return {...s,clicks,lastInput:e.now,entry:null,destination:category==='sleep'?'sleep':'idle',phase:category==='sleep'?'doze':'waking',revision:s.revision+1};
  return {...s,clicks,lastInput:e.now};
 }
 const history=[...s.history.filter(h=>e.now-h.at<180000),{id:entry.id,at:e.now}].slice(-44);
 // Greetings, returning or not, use the arrival choreography; waking, by day or night, opens one eye first.
 return {...s,phase:category==='arrival'||category==='again'||category==='missed'?'rest':waking?'one-eye':'hello',revision:s.revision+1,clicks,lastInput:e.now,lastAccepted:e.now,entry,history,destination:category==='sleep'?'sleep':'idle',language:e.language};
}
export function speechFor(s:Personality){
 const w=speechWithdrawal(s);
 if(s.phase==='hello')return {text:w===3?'':w===2?'…':s.entry?.korean??'',side:'left' as const};
 if(s.phase==='followup')return {text:w>=1?'':s.entry?.followup[s.language]??'',side:'right' as const};
 return {text:'',side:null};
}
/**
 * How long a stage stays up. A stage with nothing to show is cut short: when it has withdrawn, the
 * reply is silence, not a long empty pause. Speaking follow-ups get reading time.
 */
export function phaseDelay(s:Personality){
 if(s.phase==='hello'||s.phase==='followup'){
  const {text}=speechFor(s);
  if(!text)return 420;
  return s.phase==='hello'?sequence.hello?.delay??1500:Math.max(2200,Math.min(4800,text.length*65));
 }
 return sequence[s.phase]?.delay;
}

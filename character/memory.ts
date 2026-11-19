/**
 * What Eungi remembers about a visitor. Only time is kept: which days they came, how many times
 * today, and how long they have sat without poking. Clicks are deliberately not an input —
 * familiarity is earned by coming back on different days and by staying quiet, never by tapping
 * harder. Stored in localStorage on the visitor's own device; nothing leaves the browser.
 *
 * Two axes run in opposite directions: the withdrawal ladder (character/personality.ts) is
 * minutes-long and goes cold the more you poke; familiarity is days-long and only ever warms.
 */
export const MEMORY_KEY='eungg-memory';
export interface Memory{v:1;first:number;last:number;visits:number;today:string;todayVisits:number;days:string[];quietMs:number}
/** A visit is a new browser session, not a reload. */
export type VisitKind='first'|'again'|'regular'|'missed'|'longAway';
export type Familiarity=0|1|2|3;
const MAX_DAYS=60;
const pad=(n:number)=>String(n).padStart(2,'0');
/** The visitor's own calendar day, so "yesterday" means their yesterday, not UTC's. */
export function dayKey(d:Date){return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;}
/** Whole calendar days between two keys. Compared as UTC dates, so a DST change cannot skew it. */
export function dayGap(from:string,to:string){const at=(k:string)=>{const [y,m,d]=k.split('-').map(Number);return Date.UTC(y,m-1,d);};return Math.round((at(to)-at(from))/86400000);}
/** Tolerant read: anything unrecognisable is treated as a first visit rather than an error. */
export function readMemory(raw:string|null):Memory|null{
 if(!raw)return null;
 try{
  const m=JSON.parse(raw);
  if(m?.v!==1||!Array.isArray(m.days)||typeof m.last!=='number'||typeof m.today!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(m.today))return null;
  const days=(m.days as unknown[]).filter((d):d is string=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)).slice(-MAX_DAYS);
  return {v:1,first:Number(m.first)||m.last,last:m.last,visits:Math.max(1,Math.floor(Number(m.visits)||1)),today:m.today,todayVisits:Math.max(1,Math.floor(Number(m.todayVisits)||1)),days:days.length?days:[m.today],quietMs:Math.max(0,Number(m.quietMs)||0)};
 }catch{return null;}
}
/**
 * Record a new visit. Same day → `again`; the next day → `regular` (a normal greeting); one day
 * skipped → `missed`; three days or more → `longAway`, which gets no greeting at all — it turns
 * its back until touched. A clock that went backwards is treated as the same day.
 */
export function recordVisit(prev:Memory|null,now:Date):{memory:Memory;kind:VisitKind;gap:number}{
 const today=dayKey(now),t=now.getTime();
 if(!prev)return {kind:'first',gap:0,memory:{v:1,first:t,last:t,visits:1,today,todayVisits:1,days:[today],quietMs:0}};
 const gap=Math.max(0,dayGap(prev.today,today));
 const kind:VisitKind=gap===0?'again':gap===1?'regular':gap===2?'missed':'longAway';
 const days=prev.days.includes(today)?prev.days:[...prev.days,today].slice(-MAX_DAYS);
 return {kind,gap,memory:{...prev,last:t,visits:prev.visits+1,today,todayVisits:gap===0?prev.todayVisits+1:1,days}};
}
export function addQuiet(m:Memory,ms:number):Memory{return {...m,quietMs:m.quietMs+Math.max(0,ms)};}
/**
 * How well it knows you, from distinct days and quiet minutes only. Never shown as a number.
 *   0  a stranger                      — if you stay, it goes silently drowsy
 *   1  two days or more                — if you stay, it says one of its quiet lines
 *   2  four days and ten quiet minutes — a gentler line, and it dozes off sooner
 *   3  a week and half an hour         — it falls asleep in front of you
 */
export function familiarity(m:Memory|null):Familiarity{
 if(!m)return 0;
 const days=m.days.length,quiet=m.quietMs/60000;
 return days>=7&&quiet>=30?3:days>=4&&quiet>=10?2:days>=2?1:0;
}
/**
 * How long after the last input before the quiet moment. Level 1 stays at 90 s because the
 * `inactive` lines it uses are guarded at 90 s in the reducer; the gentler `fond` lines are not.
 */
export function quietAfterMs(f:Familiarity){return [90,90,60,45][f]*1000;}
/** From drowsy to asleep: it lets itself drop off sooner around someone it knows. */
export function sleepAfterMs(f:Familiarity){return [90,70,50,30][f]*1000;}
/** The arrival interaction for a kind of visit. A long absence has none: it turns away instead. */
export function greetingFor(kind:VisitKind):'arrival'|'again'|'missed'|null{return kind==='longAway'?null:kind==='again'?'again':kind==='missed'?'missed':'arrival';}

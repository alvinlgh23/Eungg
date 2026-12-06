'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {useRef,useCallback,useEffect,useReducer,useState,type SyntheticEvent} from 'react';
import {personalityReducer,personalityInitial,personalityMood,speechFor,phaseDelay,withdrawal,type Interaction} from '@/character/personality';
import {languages,type Language} from '@/character/dialogue';
import {MEMORY_KEY,readMemory,recordVisit,addQuiet,familiarity,quietAfterMs,sleepAfterMs,greetingFor,type Memory,type Familiarity} from '@/character/memory';
import {dayPart,asleepAt,type DayPart} from '@/character/clock';
import type {RoomObject} from './interaction';
import LaptopScreen from './LaptopScreen';
const Scene=dynamic(()=>import('./Scene'),{ssr:false,loading:()=> <div className="scene-loading">settling in…</div>});
/** Local hour. In development `?hour=` overrides it, so evening and night can be reviewed by day. */
function hourNow(){if(process.env.NODE_ENV==='development'){const q=new URLSearchParams(location.search);const h=Number(q.get('hour'));if(q.has('hour')&&Number.isInteger(h)&&h>=0&&h<24)return h;}return new Date().getHours();}
export default function LivingRoom(){
 const speechTarget=useRef<HTMLDivElement>(null),languageRef=useRef<Language>('EN'),booted=useRef(false);
 const [state,send]=useReducer(personalityReducer,personalityInitial);
 const {phase,language:lang}=state;languageRef.current=lang;
 const [ready,setReady]=useState(false),[lampOn,setLampOn]=useState(true),[fam,setFam]=useState<Familiarity>(0),[sulking,setSulking]=useState(false),[part,setPart]=useState<DayPart>('day');
 const [catPulse,setCatPulse]=useState(0),[laptopOpen,setLaptopOpen]=useState(true),[pullPulse,setPullPulse]=useState(0),[noteStage,setNoteStage]=useState(0),[fanOn,setFanOn]=useState(false),[phoneUp,setPhoneUp]=useState(false),[systemReduced,setSystemReduced]=useState(false),[quiet,setQuiet]=useState(false),[hint,setHint]=useState(true),[screen,setScreen]=useState(false);
 const interact=useCallback((event:Interaction,rotation?:number)=>send({type:'interact',event,now:Date.now(),language:languageRef.current,rotation}),[]);
 const memoryRef=useRef<Memory|null>(null),quietSpoken=useRef(false),sulkingRef=useRef(false),partRef=useRef<DayPart>('day'),asleepRef=useRef(false),lastInputRef=useRef(0);
 // Any touch ends a sulk. It turns back round, and says so.
 const forgive=useCallback(()=>{sulkingRef.current=false;setSulking(false);interact('forgive');},[interact]);
 const onReady=useCallback(()=>{if(booted.current)return;booted.current=true;setReady(true);
  let seen=false,stored:Memory|null=null;
  try{seen=sessionStorage.getItem('eungg-visited')==='yes';sessionStorage.setItem('eungg-visited','yes');stored=readMemory(localStorage.getItem(MEMORY_KEY));}catch{}
  // A reload is not a visit: same session, no greeting, nothing recorded.
  if(seen){memoryRef.current=stored;setFam(familiarity(stored));send({type:'resume'});return;}
  const {memory,kind}=recordVisit(stored,new Date());memoryRef.current=memory;setFam(familiarity(memory));
  try{localStorage.setItem(MEMORY_KEY,JSON.stringify(memory));}catch{}
  // In the small hours it is already asleep. Otherwise the greeting depends on how long you were
  // gone; after three days or more there is no greeting at all — it has its back to you.
  if(asleepAt(hourNow())){send({type:'asleep'});return;}
  const greeting=greetingFor(kind);
  if(greeting)interact(greeting,memory.visits-1);else{sulkingRef.current=true;setSulking(true);send({type:'resume'});}
 },[interact]);
 const laptopState=useRef(true);laptopState.current=laptopOpen;
 const onPull=useCallback((kind:'pull'|'hold')=>{if(sulkingRef.current)forgive();else interact(kind);},[interact,forgive]);
 const onObject=useCallback((object:RoomObject)=>{switch(object){case 'eung':if(sulkingRef.current)forgive();else interact(asleepRef.current&&partRef.current==='night'?'nightWake':'tap');break;case 'cat':setCatPulse(n=>n+1);interact('cat');break;case 'laptop':{laptopState.current=true;setLaptopOpen(true);setScreen(true);interact('laptopOpen');break;}case 'fan':setFanOn(on=>!on);interact('fan');break;case 'phone':setPhoneUp(true);interact('phone');break;case 'mug':interact('mug');break;case 'lamp':setLampOn(on=>!on);interact('lamp');}},[interact,forgive]);
 // Touching the laptop opens its screen. Shutting it from there closes the lid too, which Eungi approves of.
 const shutLaptop=useCallback(()=>{setScreen(false);laptopState.current=false;setLaptopOpen(false);interact('laptopShut');},[interact]);
 useEffect(()=>{try{const saved=localStorage.getItem('eungg-language');if(saved&&saved in languages){languageRef.current=saved as Language;send({type:'language',language:saved as Language});}setQuiet(localStorage.getItem('eungg-still')==='yes');setHint(localStorage.getItem('eungg-hint-dismissed')!=='yes');}catch{}const media=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setSystemReduced(media.matches);update();media.addEventListener('change',update);return()=>{media.removeEventListener('change',update);document.body.style.cursor='';};},[]);
 // A phone turned face up does not stay that way.
 useEffect(()=>{if(!phoneUp)return;const timer=setTimeout(()=>setPhoneUp(false),4200);return()=>clearTimeout(timer);},[phoneUp]);
 // The room keeps the visitor's own clock, re-read every minute.
 useEffect(()=>{const update=()=>{const next=dayPart(hourNow());partRef.current=next;setPart(next);};update();const timer=setInterval(update,60000);return()=>clearInterval(timer);},[]);
 // Quiet time is what makes it familiar: counted only while the page is in front of someone and
 // nobody is poking. Re-read each tick, so two open tabs do not overwrite each other's visits.
 useEffect(()=>{if(!ready)return;const timer=setInterval(()=>{if(document.visibilityState!=='visible'||Date.now()-lastInputRef.current<15000)return;let current=memoryRef.current;try{current=readMemory(localStorage.getItem(MEMORY_KEY))??current;}catch{}if(!current)return;const next=addQuiet(current,15000);memoryRef.current=next;try{localStorage.setItem(MEMORY_KEY,JSON.stringify(next));}catch{}setFam(familiarity(next));},15000);return()=>clearInterval(timer);},[ready]);
 // The note only ever gets worse within a visit: you do not un-write it by leaving it alone.
 useEffect(()=>{setNoteStage(stage=>Math.max(stage,withdrawal(state.clicks)));},[state.clicks]);
 // Around someone it knows, it lets itself drop off sooner.
 const stageDelay=phase==='drowsy'?sleepAfterMs(fam):phaseDelay(state);
 useEffect(()=>{if(!ready||stageDelay===undefined)return;const timer=setTimeout(()=>send({type:'advance',revision:state.revision}),stageDelay);return()=>clearTimeout(timer);},[ready,stageDelay,state.revision]);
 // If you stay without poking: a stranger just gets drowsy; someone it has seen on other days gets one
 // quiet line first, once a visit — a gentler one, and sooner, the better it knows them. The line is
 // speech rather than motion, so it still happens in Still mode; dozing off does not.
 useEffect(()=>{if(phase!=='idle'||!ready||sulking)return;
  const speak=fam>=1&&!quietSpoken.current;if(!speak&&(quiet||systemReduced))return;
  const delay=quietAfterMs(fam);
  const timer=setTimeout(()=>{if(speak){quietSpoken.current=true;interact(fam>=2?'fond':'inactive',memoryRef.current?.visits??0);}else send({type:'ambient',now:Date.now(),after:delay});},delay);
  return()=>clearTimeout(timer);},[phase,state.revision,state.lastInput,quiet,systemReduced,ready,fam,sulking,interact]);
 const reduced=systemReduced||quiet;const {text:line,side}=speechFor(state);
 const speech={phase,text:line,side,language:phase==='hello'?'ko':lang==='EN'?'en':lang==='JA'?'ja':lang==='KO'?'ko':lang,revision:state.revision,duration:phaseDelay(state)??2200};
 const openMenu=(event:SyntheticEvent<HTMLDetailsElement>)=>{const current=event.currentTarget;if(current.open)document.querySelectorAll<HTMLDetailsElement>('.settings[open],.explore[open]').forEach(menu=>{if(menu!==current)menu.open=false;});};
 const asleep=phase==='sleep'||phase==='drowsy'||state.destination==='sleep';asleepRef.current=asleep;lastInputRef.current=state.lastInput;
 return <main onKeyDown={event=>{if(event.key==='Escape'){const menu=(event.target as HTMLElement).closest('details');if(menu){menu.open=false;menu.querySelector('summary')?.focus();}}}} className={`living-room ${lampOn?'lamplit':'moonlit'} ${part}`} data-part={part} data-familiarity={fam} data-away={sulking||undefined}><header><div className="brand-lockup"><Link className="brand" href="/" aria-label="eungg home">eungg<span>.</span></Link><p className="slogan">응. whatever.</p></div><div className="header-tools"><label className="language"><span className="sr-only">Language</span><select value={lang} onChange={e=>{const value=e.target.value as Language;send({type:'language',language:value});try{localStorage.setItem('eungg-language',value);}catch{}}}>{Object.entries(languages).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label><details className="settings" onToggle={openMenu}><summary aria-label="Room settings">☷<span className="sr-only"> Settings</span></summary><div className="popover"><h2>Make yourself comfortable.</h2><label className="setting-row"><input type="checkbox" checked={reduced} disabled={systemReduced} onChange={e=>{setQuiet(e.target.checked);try{localStorage.setItem('eungg-still',e.target.checked?'yes':'no');}catch{}}}/>Still mode</label><p>{systemReduced?'Your device prefers reduced motion.':'Less movement. Same company.'}</p></div></details></div></header>
 <div className="room-layout"><h1 className="sr-only">Eungi’s living room. Somewhere to do nothing.</h1><div className="scene" aria-label="Interactive living room with Eungi, a cat, a laptop and a lamp"><Scene speechTarget={speechTarget} mood={personalityMood(state)} speech={speech} phase={phase} reduced={reduced} onPull={onPull} pullPulse={pullPulse} onObject={onObject} activity={state.lastInput} clicks={state.clicks} attention={['hello','look','followup'].includes(phase)?state.entry?.category==='cat'?.24:state.entry?.category.startsWith('laptop')?-.12:0:0} lampOn={lampOn} catPulse={catPulse} laptopOpen={laptopOpen} noteStage={noteStage} fanOn={fanOn} phoneUp={phoneUp} part={part} turnedAway={sulking} onReady={onReady}/><div ref={speechTarget} className={`spatial-speech ${reduced?'is-still':''}`} data-phase={phase} data-entry={state.entry?.id} data-intensity={state.clicks} data-side={side} style={{visibility:'hidden',textAlign:side==='left'?'right':'left'}} aria-hidden="true"><span key={speech.revision} lang={speech.language} style={{animationDuration:`${speech.duration}ms`}}>{line}</span></div></div></div>
 <LaptopScreen open={screen} onClose={()=>setScreen(false)} onShut={shutLaptop}/>
 <span className="sr-only" aria-live="polite" aria-atomic="true" lang={speech.language}>{line}</span>
 <div className="room-bottom">{hint?<div className="interaction-hint"><p>Tap something. Or just stay.</p><button aria-label="Dismiss interaction hint" onClick={()=>{setHint(false);try{localStorage.setItem('eungg-hint-dismissed','yes');}catch{}}}>×</button></div>:<p className="quiet-note">stay a little.</p>}<details className="explore" onToggle={openMenu}><summary>Explore the room <span aria-hidden="true">↗</span></summary><div className="popover"><h2>A little curious?</h2><p>Use these controls, or touch things in the room.</p><button onClick={()=>onObject('eung')}>Greet Eungi</button><button onClick={()=>{setPullPulse(n=>n+1);onPull('pull');}}>Pull Eungi out of the nest</button><button onClick={()=>interact(asleep?(part==='night'?'nightWake':'wake'):'sleep')}>{asleep?'Wake Eungi gently':'Let Eungi rest'}</button><button onClick={()=>onObject('cat')}>Pet the cat</button><button onClick={event=>{event.currentTarget.closest('details')?.removeAttribute('open');onObject('laptop');}}>See what’s on the laptop</button><button aria-pressed={fanOn} onClick={()=>onObject('fan')}>{fanOn?'Turn the fan off':'Turn the fan on'}</button><button onClick={()=>onObject('phone')}>Turn the phone over</button><button onClick={()=>onObject('mug')}>Pick up the mug</button><button aria-pressed={lampOn} onClick={()=>onObject('lamp')}>{lampOn?'Dim the lamp':'Light the lamp'}</button></div></details></div>
 {process.env.NODE_ENV==='development'&&<details className="debug-controls"><summary>Developer controls</summary><div className="controls"><button onClick={()=>interact('arrival')}>Replay greeting</button><button onClick={()=>interact('tap')}>Say hi</button><button onClick={()=>interact('sleep')}>Sleep</button><button onClick={()=>interact('wake')}>Wake</button><button onClick={()=>{try{localStorage.removeItem(MEMORY_KEY);sessionStorage.removeItem('eungg-visited');}catch{}location.reload();}}>Forget me</button><output>{phase} · {state.entry?.id} · familiarity {fam} · {part}{sulking?' · turned away':''}</output></div></details>}
 </main>;
}

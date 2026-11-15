'use client';
import {useRef,useState} from 'react';
import Scene from '../Scene';
import type {Mood} from '@/character/state';
/** Development-only shell for the neutral studio; pick a subject with ?studio=sunken|cat|pair. */
export default function CharacterStudy(){
 const [mood,setMood]=useState<Mood>('resting'),[reduced,setReduced]=useState(false);
 const target=useRef<HTMLDivElement>(null);
 return <main>
  <header><div><h1>Character study — development only</h1><p>Same camera, room and light. +Y up, +Z facing visitor.</p></div></header>
  <div className="controls">{(['resting','sleepy','annoyed'] as const).map(m=><button key={m} onClick={()=>setMood(m)} aria-pressed={mood===m}>{m}</button>)}<button onClick={()=>setReduced(v=>!v)}>Still {reduced?'on':'off'}</button></div>
  <div className="scene">
   <Scene phase="idle" mood={mood} speech={{text:'',side:null,language:'en',revision:0,duration:0,phase:'idle'}} speechTarget={target} reduced={reduced} activity={0} clicks={0} attention={0} lampOn catPulse={0} laptopOpen noteStage={0} fanOn={false} phoneUp={false} onReady={()=>{}} onObject={o=>{if(o==='eung')setMood(m=>m==='resting'?'annoyed':'resting');}}/>
   <div ref={target}/>
  </div>
 </main>;
}

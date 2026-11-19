import {test} from 'node:test';
import assert from 'node:assert/strict';
import {library,type Category} from '../character/library';
import {personalityReducer as reduce,personalityInitial as initial,chooseEntry,clickIntensity,speechFor,personalityMood,phaseDelay,withdrawal,intensityAt,type Personality,type Interaction} from '../character/personality';
import {languages,type Language} from '../character/dialogue';
import {expressions,blend} from '../character/expressions';
const interact=(s:Personality,event:Interaction,now:number,language:Language='EN')=>reduce(s,{type:'interact',event,now,language});
const next=(s:Personality)=>reduce(s,{type:'advance',revision:s.revision});
test('48 unique authored lines have complete Korean and five-language coverage',()=>{assert.equal(library.length,77);assert.equal(new Set(library.map(e=>e.id)).size,77);for(const e of library){assert.ok(e.korean);for(const lang of Object.keys(languages) as Language[])assert.ok(e.followup[lang]?.trim());}});
test('all event pools select their own category',()=>{for(const category of new Set(library.map(e=>e.category)))assert.equal(chooseEntry(category,[],1000,'resting','EN')?.category,category);});
test('consecutive clicks progress through different authored lines and moods',()=>{let s=initial;const ids=[];for(let i=0;i<8;i++){s=interact(s,'tap',1000+i*1000);ids.push(s.entry?.id);if(i===0)assert.equal(personalityMood(s),'curious');if(i===2)assert.equal(personalityMood(s),'annoyed');if(i===5)assert.equal(personalityMood(s),'resting');}assert.equal(new Set(ids).size,8);});
test('recent-line exclusion, cooldown exhaustion, and eventual re-eligibility',()=>{const category:Category='pull';const all=library.filter(e=>e.category===category);const history=all.map((e,i)=>({id:e.id,at:1000+i}));assert.equal(chooseEntry(category,history,2000,'surprised','EN')?.category,'fallback');assert.ok(chooseEntry(category,history,65000,'surprised','EN')?.category===category);const extended=[...history,...library.filter(e=>e.category!=='pull').slice(0,7).map(e=>({id:e.id,at:2000}))];assert.ok(chooseEntry(category,extended,50000,'surprised','EN'));});
test('click intensity gradually decays and resets after a long pause',()=>{assert.equal(clickIntensity(8,16000),7);assert.equal(clickIntensity(8,90000),1);});
test('rapid taps do not restart active line or timer',()=>{let s=interact(initial,'tap',1000);const revision=s.revision,id=s.entry?.id;for(let i=1;i<30;i++)s=interact(s,'tap',1000+i*10);assert.equal(s.revision,revision);assert.equal(s.entry?.id,id);assert.equal(s.clicks,30);s=interact(s,'tap',2000);assert.equal(s.entry?.category,'excessive');});
test('all selected reactions use Korean, silence, localized, silence ordering',()=>{let s=interact(initial,'tap',1000);assert.equal(speechFor(s).side,'left');s=next(s);assert.equal(s.phase,'look');assert.equal(speechFor(s).text,'');s=next(s);assert.equal(speechFor(s).side,'right');s=next(s);assert.equal(speechFor(s).text,'');s=next(s);assert.equal(s.phase,'idle');});
test('new input cancels stale callbacks; language switching preserves entry and revision',()=>{const s=interact(initial,'tap',1000);const newer=interact(s,'pull',2000);assert.equal(reduce(newer,{type:'advance',revision:s.revision}),newer);const follow=next(next(newer));for(const language of Object.keys(languages) as Language[]){const switched=reduce(follow,{type:'language',language});assert.equal(switched.entry?.id,follow.entry?.id);assert.equal(switched.revision,follow.revision);assert.equal(speechFor(switched).text,follow.entry?.followup[language]);}});
test('sleep settles after speech and tapping asleep selects wake',()=>{let s=interact(initial,'sleep',1000);for(let i=0;i<4;i++)s=next(s);assert.equal(s.phase,'sleep');s=interact(s,'tap',10000);assert.equal(s.entry?.category,'wake');assert.equal(s.phase,'one-eye');for(let i=0;i<5;i++)s=next(s);assert.equal(s.phase,'idle');});
test('being dragged out and being held up are different events, and a drag counts as poking',()=>{
 const pulled=interact(initial,'pull',1000);
 assert.equal(pulled.entry?.category,'pull');
 assert.equal(pulled.clicks,1,'a drag feeds the same intensity a poke does');
 const held=interact(pulled,'hold',3000);
 assert.equal(held.entry?.category,'hold');
 assert.equal(held.clicks,1,'but the hold belongs to that same drag, so it adds no rung');
 // A drag is a disturbance like any other: keep doing it and it withdraws just the same.
 let s=initial;for(let i=0;i<12;i++)s=interact(s,'pull',1000+i*1000);
 assert.equal(withdrawal(s.clicks),3);
 assert.equal(speechFor({...s,phase:'hello'}).text,'');
 // Dragging is never answered by the poke pools; it has its own lines.
 assert.ok(library.some(e=>e.category==='pull')&&library.some(e=>e.category==='hold'));
 assert.equal(library.filter(e=>e.category==='pull'||e.category==='hold').length,10);
});
test('inactivity cannot interrupt user speech or sleeping',()=>{const active=interact(initial,'tap',1000);assert.equal(interact(active,'inactive',100000),active);const idle={...active,phase:'idle' as const};assert.equal(interact(idle,'inactive',100000).entry?.category,'inactive');});
test('still mode returns exact pose target; exhausted high-priority pools remain functional',()=>{assert.equal(blend(.1,.8,.016,.5,true),.8);let s={...initial,phase:'idle' as const,history:library.filter(e=>e.category==='sleep'||e.category==='fallback').map(e=>({id:e.id,at:1000}))} as Personality;s=interact(s,'sleep',2000);assert.equal(s.phase,'doze');s=next(s);assert.equal(s.phase,'sleep');});
test('every phase can be interrupted by sleep/wake and all stale advances are rejected',()=>{for(const phase of ['rest','one-eye','hello','look','followup','recover','idle','sleep','doze','waking'] as const){const before={...initial,phase,revision:42};for(const event of ['sleep','wake'] as const){let s=interact(before,event,1000);if(s===before){assert.equal(phase,'sleep');continue;}assert.equal(reduce(s,{type:'advance',revision:42}),s);for(let i=0;i<8&&s.phase!=='sleep'&&s.phase!=='idle';i++)s=next(s);assert.equal(s.phase,event==='sleep'?'sleep':'idle');assert.equal(speechFor(s).text,'');}}});
test('exhausted pools intentionally stay silent and recover after cooldown',()=>{const history=library.map(e=>({id:e.id,at:1000}));const silent=interact({...initial,phase:'idle',entry:null,history},'tap',2000);assert.equal(speechFor(silent).text,'');assert.equal(silent.phase,'idle');const recovered=interact(silent,'tap',70000);assert.equal(recovered.phase,'hello');assert.ok(speechFor(recovered).text);});
test('ambient drowsiness cannot interrupt dialogue and remains silent',()=>{const talking=interact(initial,'tap',1000);assert.equal(reduce(talking,{type:'ambient',now:100000}),talking);let s=reduce({...talking,phase:'idle'},{type:'ambient',now:100000});assert.equal(s.phase,'drowsy');assert.equal(speechFor(s).text,'');s=next(s);assert.equal(s.phase,'sleep');assert.equal(interact(s,'tap',200000).entry?.category,'wake');});
test('new room objects select matching contextual reactions',()=>{for(const event of ['cat','laptopShut','laptopOpen','lamp','fan','phone','mug'] as const)assert.equal(interact(initial,event,1000).entry?.category,event);});
import {ambientGaze} from '../character/ambient';
test('ambient glances are bounded and spend most of each interval at rest',()=>{for(const seed of [0,.5,1]){let moving=0;for(let t=0;t<126;t+=.25){const x=ambientGaze(t,seed);assert.ok(Math.abs(x)<=.18);if(Math.abs(x)>.001)moving++;}assert.ok(moving<504*.2);}});

/** Both halves of a reply, read without having to walk the phase sequence. */
const reply=(s:Personality)=>({korean:speechFor({...s,phase:'hello'}).text,follow:speechFor({...s,phase:'followup'}).text});
test('withdrawal: poking harder shrinks the reply instead of growing it, ending in silence',()=>{
 const steps:{clicks:number;korean:string;follow:string}[]=[];let s=initial;
 // A second between taps, so nothing decays and the ladder is climbed one rung at a time.
 for(let i=0;i<12;i++){s=interact(s,'tap',1000+i*1000);steps.push({clicks:s.clicks,...reply(s)});}
 const at=(c:number)=>steps.find(x=>x.clicks===c)!;
 assert.ok(at(1).korean&&at(1).follow,'the first poke gets the reflex and the follow-up');
 assert.ok(at(4).korean&&!at(4).follow,'by the fourth there is no follow-up left');
 assert.deepEqual([at(7).korean,at(7).follow],['…',''],'then only an ellipsis');
 assert.deepEqual([at(11).korean,at(11).follow],['',''],'and finally nothing at all');
 // It must never give more back for being poked harder.
 const weight=(x:{korean:string;follow:string})=>(x.korean==='…'?.5:x.korean?1:0)+(x.follow?1:0);
 for(let i=1;i<steps.length;i++)assert.ok(weight(steps[i])<=weight(steps[i-1]),`the reply grew again at ${steps[i].clicks} pokes`);
 // Fully withdrawn the lids come down, and an empty stage is cut short rather than held open.
 assert.equal(personalityMood({...s,phase:'hello'}),'sleepy');
 assert.equal(phaseDelay({...s,phase:'followup'}),420);
 assert.ok((phaseDelay({...initial,phase:'followup',entry:s.entry,clicks:1})??0)>=2200,'a speaking follow-up still gets reading time');
 // Left alone it resurfaces: the intensity decays one rung per eight quiet seconds.
 assert.equal(withdrawal(intensityAt(12,0)),3);
 assert.equal(withdrawal(intensityAt(12,60000)),1);
 assert.equal(withdrawal(intensityAt(12,96000)),0);
});
test('withdrawing from the visitor never silences the room itself',()=>{
 let s=initial;for(let i=0;i<12;i++)s=interact(s,'tap',1000+i*1000);
 assert.equal(withdrawal(s.clicks),3);
 for(const event of ['cat','laptopShut','lamp'] as const){
  const after=interact(s,event,20000);
  const {korean,follow}=reply(after);
  assert.equal(after.entry?.category,event);
  assert.ok(korean&&follow,`${event} keeps both halves of its line while the creature is withdrawn`);
 }
});
test('eleven distinct expression poses (incl. focused) and interruptible blending',()=>{assert.equal(Object.keys(expressions).length,11);assert.equal(new Set(Object.values(expressions).map(p=>JSON.stringify(p))).size,11);const first=blend(0,1,.03,.3);assert.ok(first>0&&first<1);assert.ok(blend(first,0,.03,.3)<first);assert.equal(blend(first,1,.03,.3,true),1);});
test('memory and time: once-per-visit lines rotate, it can start asleep, and it wakes differently at night',()=>{
 const ids=[0,1,2,3].map(r=>reduce(initial,{type:'interact',event:'again',now:1000,language:'EN',rotation:r}).entry?.id);
 assert.equal(new Set(ids.slice(0,3)).size,3,'three visits, three different lines');
 assert.equal(ids[3],ids[0],'and the fourth comes round again');
 for(const event of ['again','missed'] as const)assert.equal(interact(initial,event,1000).phase,'rest','returning greetings use the arrival choreography');
 const asleep=reduce(initial,{type:'asleep'});
 assert.equal(asleep.phase,'sleep');assert.equal(asleep.entry,null);assert.equal(speechFor(asleep).text,'');
 assert.equal(interact(asleep,'tap',5000).entry?.category,'wake','a plain tap still wakes it');
 const night=interact(asleep,'nightWake',5000);
 assert.equal(night.entry?.category,'nightWake');assert.equal(night.phase,'one-eye','one eye first, like any waking');
 const forgiven=interact({...initial,phase:'idle'},'forgive',5000);
 assert.equal(forgiven.entry?.category,'forgive');assert.equal(forgiven.phase,'hello');
});
test('the quiet moment only happens in silence, comes sooner when familiar, and is never withdrawn',()=>{
 const talking=interact(initial,'tap',1000);
 assert.equal(interact(talking,'fond',200000),talking,'never over its own speech');
 const idle={...talking,phase:'idle' as const,lastInput:1000};
 assert.equal(interact(idle,'fond',46000).entry?.category,'fond');
 assert.equal(reduce(idle,{type:'ambient',now:46000}).phase,'idle','the default is still 90 s');
 assert.equal(reduce(idle,{type:'ambient',now:46000,after:45000}).phase,'drowsy','someone familiar sees it drop off sooner');
 const poked={...idle,clicks:12};
 for(const event of ['again','missed','forgive','nightWake','fond'] as const){const s=interact(poked,event,300000);assert.ok(speechFor({...s,phase:'hello'}).text,`${event} still speaks while the ladder is at the top`);}
});

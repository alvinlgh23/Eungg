import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dayKey,dayGap,readMemory,recordVisit,addQuiet,familiarity,quietAfterMs,sleepAfterMs,greetingFor,type Memory} from '../character/memory';
import {dayPart,asleepAt} from '../character/clock';

const at=(y:number,m:number,d:number,h=12)=>new Date(y,m-1,d,h);
/** Visit on each given day (local), returning the final memory. */
const visitOn=(days:[number,number,number][],prev:Memory|null=null)=>days.reduce<Memory|null>((m,[y,mo,d])=>recordVisit(m,at(y,mo,d)).memory,prev)!;

test('calendar days are local and DST-proof',()=>{
 assert.equal(dayKey(at(2026,3,7)),'2026-03-07');
 assert.equal(dayGap('2026-12-31','2027-01-01'),1);
 assert.equal(dayGap('2026-03-07','2026-03-09'),2);
 assert.equal(dayGap('2026-03-28','2026-03-30'),2,'across a European DST change');
 assert.equal(dayGap('2026-11-01','2026-11-02'),1,'across a US DST change');
});

test('visits are classified by the gap since the last one',()=>{
 const first=recordVisit(null,at(2026,11,1));
 assert.equal(first.kind,'first');assert.equal(first.memory.visits,1);
 assert.equal(recordVisit(first.memory,at(2026,11,1,20)).kind,'again');
 assert.equal(recordVisit(first.memory,at(2026,11,2)).kind,'regular');
 assert.equal(recordVisit(first.memory,at(2026,11,3)).kind,'missed');
 assert.equal(recordVisit(first.memory,at(2026,11,4)).kind,'longAway');
 assert.equal(recordVisit(first.memory,at(2026,12,25)).kind,'longAway');
 // A clock that went backwards is not punished as an absence.
 assert.equal(recordVisit(first.memory,at(2026,10,20)).kind,'again');
 const again=recordVisit(first.memory,at(2026,11,1,21)).memory;
 assert.equal(again.todayVisits,2);assert.equal(again.visits,2);assert.deepEqual(again.days,['2026-11-01']);
 const next=recordVisit(again,at(2026,11,2)).memory;
 assert.equal(next.todayVisits,1,'today resets on a new day');assert.equal(next.days.length,2);
});

test('the day list stays unique and bounded',()=>{
 let m:Memory|null=null;for(let i=0;i<100;i++)m=recordVisit(m,new Date(2026,0,1+i,12)).memory;
 assert.equal(m!.days.length,60);assert.equal(new Set(m!.days).size,60);assert.equal(m!.visits,100);
});

test('unreadable memory is a first visit, never an error',()=>{
 for(const raw of [null,'','garbage','{"v":2}','{"v":1,"days":"no","last":1,"today":"2026-01-01"}','{"v":1,"days":[],"last":1,"today":"yesterday"}'])assert.equal(readMemory(raw),null);
 const m=visitOn([[2026,11,1],[2026,11,2]]);
 assert.deepEqual(readMemory(JSON.stringify(m)),m);
});

test('familiarity comes from days and quiet minutes, never from how often you come in one day',()=>{
 assert.equal(familiarity(null),0);
 let sameDay:Memory|null=null;for(let i=0;i<50;i++)sameDay=recordVisit(sameDay,at(2026,11,1,1+(i%20))).memory;
 assert.equal(familiarity(sameDay),0,'fifty visits in one day is still a stranger');
 const twoDays=visitOn([[2026,11,1],[2026,11,2]]);
 assert.equal(familiarity(twoDays),1);
 const week=visitOn([[2026,11,1],[2026,11,2],[2026,11,3],[2026,11,4],[2026,11,5],[2026,11,6],[2026,11,7]]);
 assert.equal(familiarity(week),1,'a week of visits without ever staying quiet does not go further');
 assert.equal(familiarity(addQuiet(week,10*60000)),2);
 assert.equal(familiarity(addQuiet(week,30*60000)),3);
 assert.equal(familiarity(addQuiet(twoDays,120*60000)),1,'quiet time alone, over two days, is not enough');
});

test('it relaxes sooner with someone it knows, within what the reducer allows',()=>{
 assert.ok(quietAfterMs(1)>=90000,'level 1 uses the inactive lines, which the reducer guards at 90 s');
 for(const f of [1,2,3] as const){assert.ok(quietAfterMs(f)<=quietAfterMs((f-1) as 0|1|2));assert.ok(sleepAfterMs(f)<sleepAfterMs((f-1) as 0|1|2));}
 assert.equal(greetingFor('first'),'arrival');assert.equal(greetingFor('regular'),'arrival');
 assert.equal(greetingFor('again'),'again');assert.equal(greetingFor('missed'),'missed');
 assert.equal(greetingFor('longAway'),null,'a long absence gets its back, not a line');
});

test('the room keeps local time, and it is asleep in the small hours',()=>{
 const parts=Array.from({length:24},(_,h)=>dayPart(h));
 assert.deepEqual(parts,['night','night','night','night','night','evening','evening','day','day','day','day','day','day','day','day','day','day','evening','evening','evening','evening','night','night','night']);
 for(let h=0;h<24;h++)assert.equal(asleepAt(h),h<5,`hour ${h}`);
});

'use client';
import {useEffect,type ComponentProps} from 'react';
import {useThree} from '@react-three/fiber';
import {Color} from 'three';
import Sunken from '../Sunken';
import Nest from '../Nest';
import Cat from '../character/Cat';
/**
 * Development-only neutral studio (?studio=sunken|cat|pair&cam=preset, optional &az=&el=&r=;
 * &mood= / &phase= override the mascot, &lift= pins how far it has been drawn out of the nest,
 * &clicks= how far it has withdrawn, &awake=1 opens the cat's eyes).
 * Plain background, white key/fill/rim lights and a flat floor at the room's floor height, so
 * character structure is judged without the mood lighting. Never rendered in production.
 */
type V=[number,number,number];
type Shot={target:V;r:number;az:number;el:number};
const FLOOR=-.2;
// Same spot and heading as the room at full width (character/composition.ts), so pair shots show
// the real spacing.
const CAT_AT:V=[1.95,FLOOR,1.2];
const shots:Record<string,Record<string,Shot>>={
 sunken:{tq:{target:[0,.95,.25],r:5.4,az:-32,el:12},front:{target:[0,.95,.25],r:5.4,az:0,el:8},side:{target:[0,.95,.2],r:5.4,az:-90,el:6},back:{target:[0,.95,.2],r:5.4,az:170,el:14},face:{target:[0,1.2,.45],r:2.4,az:-8,el:4},low:{target:[0,.95,.25],r:5.4,az:-20,el:1},top:{target:[0,.9,.2],r:5.2,az:-20,el:48}},
 cat:{front:{target:[0,.18,0],r:2.6,az:0,el:8},tq:{target:[0,.18,0],r:2.6,az:-35,el:14},tq2:{target:[0,.18,0],r:2.6,az:40,el:14},side:{target:[0,.18,0],r:2.6,az:-90,el:6},back:{target:[0,.18,0],r:2.6,az:160,el:20},top:{target:[0,.18,0],r:2.6,az:-20,el:70},face:{target:[-.3,.18,.45],r:1.1,az:-10,el:6},ears:{target:[-.3,.38,.2],r:1,az:30,el:14},fur:{target:[.2,.25,.1],r:.85,az:-25,el:30},paws:{target:[-.3,.07,.5],r:1.15,az:-12,el:22},hind:{target:[.3,.12,.35],r:1.35,az:-55,el:20},tail:{target:[.45,.1,.35],r:1.6,az:-25,el:38}},
};
shots.pair={room:{target:[.85,.75,.5],r:7.6,az:-8,el:14},low:{target:[.85,.6,.5],r:7.6,az:-8,el:1}};
function Camera({subject}:{subject:string}){const {camera}=useThree();useEffect(()=>{const q=new URLSearchParams(location.search);const set=shots[subject]??shots.sunken;const base=set[q.get('cam')??'']??Object.values(set)[0];const num=(k:string,d:number)=>q.has(k)?Number(q.get(k)):d;const az=num('az',base.az)*Math.PI/180,el=num('el',base.el)*Math.PI/180,r=num('r',base.r);let [tx,ty,tz]=base.target;ty-=.8;if(subject==='cat'){tx+=CAT_AT[0];ty+=CAT_AT[1];tz+=CAT_AT[2];}camera.position.set(tx+r*Math.cos(el)*Math.sin(az),ty+r*Math.sin(el),tz+r*Math.cos(el)*Math.cos(az));camera.lookAt(tx,ty,tz);camera.updateProjectionMatrix();},[camera,subject]);return null;}
const param=(k:string)=>new URLSearchParams(location.search).get(k);
export default function Studio({subject,eung}:{subject:string;eung:ComponentProps<typeof Sunken>}){
 const {scene}=useThree();useEffect(()=>{scene.background=new Color('#d6d3d0');return ()=>{scene.background=null;};},[scene]);
 const withMascot=subject!=='cat',withCat=subject==='cat'||subject==='pair';
 return <><Camera subject={subject}/><hemisphereLight args={['#ffffff','#9a9590',1.1]}/><directionalLight position={[3,6,5]} intensity={1.9} castShadow shadow-mapSize={[2048,2048]} shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4} shadow-bias={-.0003} shadow-normalBias={.03}/><directionalLight position={[-5,2,3]} intensity={.55}/><directionalLight position={[0,3,-6]} intensity={.7}/>
 <mesh rotation={[-Math.PI/2,0,0]} position={[0,FLOOR,0]} receiveShadow><circleGeometry args={[14,64]}/><meshStandardMaterial color="#cbc7c3" roughness={1}/></mesh>
 {withMascot&&<><Sunken {...eung} mood={(param('mood')??eung.mood) as typeof eung.mood} phase={(param('phase')??eung.phase) as typeof eung.phase} clicks={Number(param('clicks')??0)} pinnedLift={param('lift')!==null?Number(param('lift')):undefined}/><Nest/></>}
 {withCat&&<Cat position={CAT_AT} rotation={[0,subject==='pair'?-.2:0,0]} awake={param('awake')==='1'}/>}</>;
}

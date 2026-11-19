'use client';
import {useEffect,useMemo,useRef,useState} from 'react';
import {useFrame,useThree,type ThreeEvent} from '@react-three/fiber';
import {MeshPhysicalMaterial,Vector2,Vector4,type Group} from 'three';
import {FurShells} from './character/FurShells';
import {PLUSH} from '@/character/plush';
import {Pebble} from './Shapes';
import {surfaceMaps} from './Fabric';
import type {ObjectHandler} from './interaction';
import SpatialSpeech,{type Speech,type SpeechTarget} from './SpatialSpeech';
import {useBakedPart,BakedBoundary} from './character/SculptedModel';
import {sphericalUV} from './character/surfaceUV';
import {ExpressionFace,type FaceSpec} from './character/PlushFace';
import {SUNKEN_POSE,SUNKEN_FACE,SUNKEN_LIFT,SUNKEN_SINK,SUNKEN_RISE,SUNKEN_CROWN,SUNKEN_MASS,sunkenFacePoint} from '@/character/sunken';
import {compactComposition} from '@/character/composition';
import {withdrawal,intensityAt} from '@/character/personality';
import {ambientGaze} from '@/character/ambient';
import {reactionLead} from '@/character/motion';
import {expressions,blend} from '@/character/expressions';
import type {Mood,Phase} from '@/character/state';
const P=PLUSH.momo;
const plushParams={color:'#f0dcc2',vertexColors:true,roughness:.9,specularIntensity:.4,sheen:1,sheenRoughness:P.sheenRoughness,sheenColor:'#fff6ea'};
const plush=new MeshPhysicalMaterial({...plushParams,normalMap:surfaceMaps.plush,normalScale:new Vector2(P.normal,P.normal)});
const {eyeX,eyeY,mouthY}=SUNKEN_FACE;
const faceClear=[...[-1,1].map(s=>new Vector4(s*eyeX,eyeY,sunkenFacePoint(s*eyeX,eyeY),.22)),new Vector4(0,mouthY,sunkenFacePoint(0,mouthY),.14)];
/** Heavier lid line and more droop than the old robot: the eyes are the whole performance. */
const face:FaceSpec={surface:sunkenFacePoint,eyeX,eyeY,mouthY,eye:SUNKEN_FACE.eye,mouth:SUNKEN_FACE.mouth,style:{stroke:.13,droop:.3,rx:.62,ry:.44}};
function SculptedSunken({shells}:{shells:number}){
 const node=useBakedPart('SunkenBody');
 const geometry=useMemo(()=>sphericalUV(node,[.08,.95,0]),[node]);
 const fur=useMemo(()=>({shells,length:P.length,density:260,clear:faceClear,root:.96,rim:P.rim,strength:P.strength,scale:node.scale.clone(),offset:node.position.clone()}),[node,shells]);
 return <><mesh name="SunkenBody" geometry={geometry} material={plush} position={node.position} scale={node.scale} castShadow receiveShadow/><FurShells geometry={geometry} params={plushParams} options={fur} position={node.position} scale={node.scale}/></>;
}
function ProceduralSunken(){return <group><Pebble position={SUNKEN_CROWN.c} scale={SUNKEN_CROWN.r} color="#f0dcc2"/><Pebble position={SUNKEN_MASS.c} scale={SUNKEN_MASS.r} color="#f0dcc2"/></group>}
type Props={phase:Phase;mood:Mood;speech:Speech;speechTarget:SpeechTarget;reduced:boolean;onObject:ObjectHandler;
 /** Timestamp of the last accepted input (0 in the studio: the intensity then holds), and the
  * click intensity at that moment. */
 activity:number;clicks:number;attention:number;
 /** The floor fan is blowing at it, so it settles a little lower. */
 fanOn?:boolean;
 /** Back after three days or more: it keeps its back to you until it is touched (LivingRoom). */
 turnedAway?:boolean;
 /** Dragged out and released, or still being held up. A plain tap goes through onObject. */
 onPull?:(kind:'pull'|'hold')=>void;
 /** Incremented by the Explore menu: the keyboard equivalent of dragging it out. */
 pullPulse?:number;
 /** Art review only: pin the lift (0 = at rest, SUNKEN_LIFT = fully pulled out) instead of springing. */
 pinnedLift?:number};
/**
 * The half-submerged mascot. It does not sit, stand or turn a head: the whole boneless mass
 * breathes, leans and tips. Its one mechanic is reluctance — a visitor can drag it up out of the
 * nest, and the moment they let go a soft underdamped spring sinks it back (about 1.5 s, with one
 * small settle). Lift squashes and stretches the mass, and the mouth, which lives below the fabric
 * line, only becomes visible while it is held up.
 */
export default function Sunken({phase,mood,speech,speechTarget,reduced,onObject,activity,clicks,attention,fanOn,turnedAway,onPull,pullPulse,pinnedLift}:Props){
 const gaze=useRef(0),reactionTime=useRef(2),idleTime=useRef(0),seed=useRef(.5);
 useEffect(()=>{reactionTime.current=0;},[activity]);
 useEffect(()=>{seed.current=Math.random();},[]);
 useEffect(()=>{idleTime.current=0;},[activity,phase]);
 const body=useRef<Group>(null),sway=useRef<Group>(null);
 const lift=useRef(0),vel=useRef(0),goal=useRef(0),moved=useRef(0),start=useRef({y:0,base:0}),sink=useRef(0);
 const [dragging,setDragging]=useState(false);
 // Keyboard/menu pull: hold it up briefly, then let the same spring take it back down.
 useEffect(()=>{if(!pullPulse)return;goal.current=SUNKEN_LIFT;const timer=setTimeout(()=>{goal.current=0;},900);return()=>clearTimeout(timer);},[pullPulse]);
 const shells=useThree(s=>Math.max(0,P.shells-(s.size.width<700?1:0)));
 // Narrow viewports see a flat crescent unless more of the creature is above the fabric.
 const rise=useThree(s=>SUNKEN_RISE*compactComposition(s.size.width/s.size.height));
 // Drag tracking lives on the window: the pointer leaves the small visible crown almost at once.
 useEffect(()=>{
  if(!dragging)return;
  document.body.style.cursor='grabbing';
  // Keep holding it up and it says so; the hold then stands in for the line on release.
  let held=false;const holdTimer=setTimeout(()=>{held=true;onPull?.('hold');},1600);
  const move=(event:PointerEvent)=>{const d=(start.current.y-event.clientY)/window.innerHeight*2.6;moved.current=Math.max(moved.current,Math.abs(d));goal.current=Math.max(0,Math.min(SUNKEN_LIFT,start.current.base+d));};
  const release=()=>{setDragging(false);goal.current=0;if(moved.current>.05)onPull?.('pull');else if(!held)onObject('eung');};
  window.addEventListener('pointermove',move);window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
  return ()=>{clearTimeout(holdTimer);document.body.style.cursor='';window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',release);window.removeEventListener('pointercancel',release);};
 },[dragging,onObject,onPull]);
 const grab=(event:ThreeEvent<PointerEvent>)=>{event.stopPropagation();start.current={y:event.nativeEvent.clientY,base:lift.current};moved.current=0;setDragging(true);};
 useFrame(({clock,pointer},delta)=>{
  const dt=Math.min(delta,.05),t=clock.elapsedTime;reactionTime.current+=dt;idleTime.current+=dt;
  if(pinnedLift!==undefined){lift.current=pinnedLift;vel.current=0;}
  else if(reduced){lift.current=goal.current;vel.current=0;}
  else if(dragging){lift.current+=(goal.current-lift.current)*Math.min(1,dt*18);vel.current=0;}
  else{
   // Underdamped spring back down: it never snaps, and it settles once before going still.
   vel.current+=(goal.current-lift.current)*22*dt-vel.current*5.4*dt;lift.current+=vel.current*dt;
   if(Math.abs(lift.current)<5e-4&&Math.abs(vel.current)<2e-3){lift.current=0;vel.current=0;}
  }
  const glance=reduced?0:phase==='idle'?ambientGaze(idleTime.current,seed.current):attention;gaze.current=glance;
  const asleep=['sleep','rest','doze','drowsy'].includes(phase);const pose=expressions[mood];const tracking=!asleep&&!['one-eye','hello'].includes(phase);
  const ease=(a:number,b:number,d:number=pose.duration)=>reduced?b:blend(a,b,delta,phase==='recover'?1:d);
  const breath=reduced?0:Math.sin(t*1.2)*(asleep?.6:1);
  // Withdrawal: the more a visitor pokes, the deeper it settles. The intensity decays on its own,
  // so this is read per frame rather than kept in React state, and it resurfaces if left alone.
  const since=activity>0?Date.now()-activity:0;
  sink.current=blend(sink.current,SUNKEN_SINK*withdrawal(intensityAt(clicks,since))/3+(fanOn?.05:0),delta,1.1,reduced);
  if(body.current){
   // Boneless: lift stretches the mass and the spring's velocity squashes it on the way down.
   const s=1+.008*breath+lift.current*.05+vel.current*.03;
   body.current.position.y=SUNKEN_POSE.y+rise+lift.current-sink.current;
   body.current.scale.set(1-(s-1)*.55,s,1-(s-1)*.55);
   body.current.rotation.x=ease(body.current.rotation.x,SUNKEN_POSE.lean+(asleep?.025:0));
   body.current.rotation.z=SUNKEN_POSE.roll+vel.current*.05;
  }
  if(sway.current){
   // Turned away it shows only the back of its head; turning back is slow, like it is deciding to.
   const facing=sway.current.rotation.y;
   sway.current.rotation.y=turnedAway?blend(facing,2.45,delta,1.4,reduced):ease(facing,tracking&&!reduced?(pointer.x*.14+glance)*.34*reactionLead(reactionTime.current,'head',reduced)+(mood==='side-eye'?.04:0):0,Math.abs(facing)>.6?1.2:pose.duration);
   sway.current.rotation.x=ease(sway.current.rotation.x,asleep?.03:mood==='curious'?-.018:tracking&&!reduced?-pointer.y*.018:0);
   sway.current.rotation.z=ease(sway.current.rotation.z,pose.tilt*.26+(!reduced&&phase==='idle'&&t%23>21?Math.sin((t%23-21)*Math.PI)*.013:0));
  }
 });
 return <group name="Sunken" ref={body} onPointerDown={grab} onPointerOver={event=>{event.stopPropagation();document.body.style.cursor='grab';}} onPointerOut={()=>{if(!dragging)document.body.style.cursor='';}}>
  <group name="Sway" ref={sway}>
   <BakedBoundary fallback={<ProceduralSunken/>}><SculptedSunken shells={shells}/></BakedBoundary>
   <ExpressionFace spec={face} {...{mood,phase,reduced,gaze}} reactionAge={reactionTime}/>
   <group name="SpeechAnchor" position={[0,1.2,.55]}><SpatialSpeech speech={speech} target={speechTarget} offset={[0,0,0]} half={.95} top={.45}/></group>
  </group>
 </group>;
}

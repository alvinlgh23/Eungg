import {useEffect,useRef,type RefObject} from 'react';
import {useFrame,useThree} from '@react-three/fiber';
import {compactComposition,catPlacement} from '@/character/composition';
import {Group,MathUtils} from 'three';
import {objectEvents,type ObjectHandler} from './interaction';
import Backdrop from './Backdrop';
import {WindowView,GlowPool,LampSpot} from './Atmosphere';
import {DAYLIGHT,type DayPart} from '@/character/clock';
import {Line,Text} from '@react-three/drei';
import {configureTextBuilder} from 'troika-three-text';
// Lay out text on the main thread. troika's worker serialises functions into a blob, and the
// Vite/vinext (Cloudflare) build leaves a `window` reference in them, which kills the scene. The
// room only sets a few words, so the worker buys nothing here.
configureTextBuilder({useWorker:false});
// Self-hosted font: avoids drei/troika's default third-party CDN font lookup.
const roomFont='/fonts/nunito-sans-600.ttf';
/** The sticky note keeps score of how hard the visitor has been poking, and never improves. */
const NOTE=['later.','still later.','tomorrow.'];
import {Pebble,SoftBox,LaptopLid} from './Shapes';
import {BakedProp} from './Props';
import Nest from './Nest';
import Cat from './character/Cat';
function Plant({position}:{position:[number,number,number]}){return <group position={position}><mesh><cylinderGeometry args={[.19,.13,.34,24]}/><meshStandardMaterial color="#b3a79d" roughness={1}/></mesh>{[-1,0,1].map((s)=><group key={s}><Line points={[[0,.1,0],[s*.2,.55,0],[s*.35,.85,.02]]} color="#6d7567" lineWidth={2}/>{[0,1,2].map(i=><Pebble key={i} position={[s*.15+(i%2?.1:-.08),.3+i*.2,.04]} scale={[.13,.22,.035]} rotation={[0,0,s*.6+(i%2?.5:-.5)]} color="#808d79"/>)}</group>)}</group>}
/** A floor fan aimed at nothing in particular and left there. The guard spins only while it is on. */
function Fan({spin}:{spin:RefObject<Group|null>}){return <group>
 <mesh position={[0,.045,0]} castShadow receiveShadow><cylinderGeometry args={[.3,.36,.09,24]}/><meshStandardMaterial color="#8d8789" roughness={.85}/></mesh>
 <mesh position={[0,.5,0]}><cylinderGeometry args={[.045,.055,.82,12]}/><meshStandardMaterial color="#8d8789" roughness={.85}/></mesh>
 <group position={[0,.95,.07]} rotation={[-.14,0,0]}>
  <group ref={spin}>{[0,1,2].map(i=><mesh key={i} rotation={[0,0,i*2.0944]}><circleGeometry args={[.27,14,0,1.45]}/><meshStandardMaterial color="#d6d0d0" roughness={.75} side={2}/></mesh>)}</group>
  <mesh position={[0,0,-.04]}><circleGeometry args={[.08,14]}/><meshStandardMaterial color="#9b9497" roughness={.7}/></mesh>
  <mesh><torusGeometry args={[.31,.022,6,26]}/><meshStandardMaterial color="#b0aaac" roughness={.6} metalness={.18}/></mesh>
 </group>
</group>}
/** Dropped face down on the fabric, the way it was put down. Its placement is the one spot on the
 * nest that is inside both the desktop and the phone frustum; turning it over never lasts. */
function Phone({flip,up}:{flip:RefObject<Group|null>;up:boolean}){return <group ref={flip} rotation={[0,0,Math.PI]}>
 <mesh castShadow receiveShadow><boxGeometry args={[.3,.022,.6]}/><meshStandardMaterial color="#55505a" roughness={.5}/></mesh>
 <mesh position={[0,.013,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[.25,.53]}/><meshStandardMaterial color="#c9d2da" emissive="#9fb6cd" emissiveIntensity={up?1.8:0} roughness={.35}/></mesh>
</group>}
/** The pre-Blender mug: shown while public/models/mug.glb loads, or if it fails. */
function ProceduralMug(){return <><mesh><cylinderGeometry args={[.2,.17,.36,32]}/><meshStandardMaterial color="#f1d6be" roughness={.85}/></mesh><mesh position={[0,.183,0]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[.17,32]}/><meshStandardMaterial color="#8a7b72" roughness={1}/></mesh><mesh position={[.2,.02,0]}><torusGeometry args={[.11,.035,10,24]}/><meshStandardMaterial color="#f1d6be" roughness={.85}/></mesh></>}
/** The pre-Blender lamp body (the diffuser and light stay live in Room): the GLB's fallback. */
function ProceduralLamp(){return <><mesh><cylinderGeometry args={[.36,.4,.14,32]}/><meshStandardMaterial color="#7b7478"/></mesh><mesh position={[0,1.25,0]}><cylinderGeometry args={[.045,.055,2.5,16]}/><meshStandardMaterial color="#776c70" roughness={.82}/></mesh><mesh position={[-.23,2.62,0]} rotation={[0,0,.87]}><cylinderGeometry args={[.047,.047,.65,16]}/><meshStandardMaterial color="#776c70" roughness={.82}/></mesh><mesh position={[-.5,2.75,0]} rotation={[-.5,0,-.48]}><cylinderGeometry args={[.27,.44,.55,40,1,true]}/><meshStandardMaterial color="#8e868b" side={2}/></mesh></>}
function Book({y,color}:{y:number;color:string}){return <group position={[-1.85,y,.75]} rotation={[0,y*.3,0]}><SoftBox scale={[.9,.16,.65]} color={color}/><SoftBox position={[0,0,.02]} scale={[.83,.11,.65]} color="#e4ddd0"/></group>}
export default function Room({onObject,lampOn,catPulse,laptopOpen,noteStage,fanOn,phoneUp,reduced,part='day'}:{onObject:ObjectHandler;lampOn:boolean;catPulse:number;laptopOpen:boolean;noteStage:number;fanOn:boolean;phoneUp:boolean;reduced:boolean;part?:DayPart}){const light=DAYLIGHT[part];const size=useThree(s=>s.size);const compact=compactComposition(size.width/size.height);const cat=useRef<Group>(null),spin=useRef<Group>(null),flip=useRef<Group>(null),lid=useRef<Group>(null),pulse=useRef(10);useEffect(()=>{if(catPulse)pulse.current=0;},[catPulse]);useFrame((_,dt)=>{pulse.current+=dt;if(cat.current)cat.current.rotation.z=MathUtils.damp(cat.current.rotation.z,reduced?0:Math.sin(Math.min(pulse.current,1.6)*Math.PI/1.6)*.055,8,dt);if(spin.current&&fanOn&&!reduced)spin.current.rotation.z-=dt*9;if(flip.current)flip.current.rotation.z=MathUtils.damp(flip.current.rotation.z,phoneUp?0:Math.PI,reduced?40:9,dt);if(lid.current)lid.current.rotation.x=MathUtils.damp(lid.current.rotation.x,laptopOpen?-.2:-1.42,reduced?40:7,dt);});return <group>
<Backdrop/>
<LampSpot on={lampOn} boost={light.lamp} position={[1.95-.5*compact,2.5,-.5]} target={[.2,.2,.6]}/>
<GlowPool position={[1.55-.5*compact,2.05,-1.9]} size={[4.6,4.2]} color="#ffcf96" opacity={lampOn?Math.min(.45,.2*light.lamp):0}/>
<GlowPool position={[-2.7,2.35,-1.9]} size={[3.6,3.8]} color={light.windowGlow[0]} opacity={light.windowGlow[1]}/>
<pointLight position={[-1.6,1.3,.4]} intensity={lampOn?.5*light.lamp:.1} color="#ffd6a8" distance={3.2}/>
<SoftBox position={[-2.7,2.4,-1.87]} scale={[2.2,2.7,.12]} color="#8e8a86"/><WindowView position={[-2.7,2.4,-1.79]} size={[1.98,2.45]} part={part}/>
<SoftBox position={[-2.7,2.4,-1.65]} scale={[.065,2.5,.1]} color="#a7a0a0"/><SoftBox position={[-2.7,2.4,-1.65]} scale={[2,.065,.1]} color="#a7a0a0"/><SoftBox position={[-2.7,1.1,-1.6]} scale={[2.3,.12,.4]} color="#b8b2b1"/>
<Plant position={[-3.65,.25,-.8]}/>
<group position={[1.3,2.1,-1.62]} rotation={[0,0,-.12]}><SoftBox scale={[.65,.7,.03]} color="#dfd08a"/><Text font={roomFont} position={[0,0,.025]} fontSize={.13} maxWidth={.55} textAlign="center" color="#655346">{NOTE[Math.min(noteStage,NOTE.length-1)]}</Text><SoftBox position={[0,.35,.025]} scale={[.17,.1,.015]} color="#bdb6b8"/></group>
<Nest/>
<group {...objectEvents('laptop',onObject)} scale={1-.1*compact} position={[-.83+.12*compact,-.165,1.65-.1*compact]} rotation={[0,-.23,0]}><BakedProp name="laptop" node="LaptopBase" fallback={<><SoftBox scale={[1.45,.07,.85]} color="#6f6a71"/><SoftBox position={[0,.045,-.12]} scale={[1.16,.015,.38]} color={laptopOpen?'#b4acb4':'#6c686d'}/></>} glow={{materials:['Keys'],color:'#b4acb4',intensity:laptopOpen?.25:0}}/><group ref={lid} position={[0,.08,.35]} rotation={[-.2,0,0]}><BakedProp name="laptop" node="LaptopLid" fallback={<LaptopLid/>} glow={{materials:['Screen'],color:'#cfdcff',intensity:laptopOpen?.8:0}}/><Text font={roomFont} position={[.35,.3,.066]} fontSize={.2} color="#cdc7cb">e.</Text></group></group>

<group position={[.38*compact,-.12,-.1*compact]}><BakedProp name="books" fallback={<><Book y={0} color="#8f8992"/><Book y={.19} color="#7b747a"/><Book y={.38} color="#bdb09f"/></>}/><group name="Mug" position={[-1.62,.655,.6]} rotation={[0,.12,0]} scale={.85} {...objectEvents('mug',onObject)}><BakedProp name="mug" fallback={<ProceduralMug/>}/><Text font={roomFont} position={[0,0,.2]} fontSize={.16} color="#594657">e.</Text></group></group>
<group {...objectEvents('lamp',onObject)} position={[2.4-.5*compact,0,-.65]}><BakedProp name="lamp" fallback={<ProceduralLamp/>} glow={{materials:['ShadeInner'],color:'#ffc77b',intensity:lampOn?.35:0}}/><group position={[-.5,2.75,0]} rotation={[-.5,0,-.48]}><mesh position={[0,-.26,0]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[.42,40]}/><meshStandardMaterial color="#fff1c5" emissive="#ffc77b" emissiveIntensity={lampOn?1.3:0}/></mesh><pointLight position={[0,-.4,.1]} intensity={lampOn?4*light.lamp:0} color="#ffcc93" distance={5}/></group></group>
<group position={[-2+.4*compact,-.2,1.45]} {...objectEvents('fan',onObject)}><Fan spin={spin}/></group>
<group position={[.55,.53,1.1]} rotation={[.3,.35,0]} {...objectEvents('phone',onObject)}><Phone flip={flip} up={phoneUp}/></group>
<Cat ref={cat} {...objectEvents('cat',onObject)} {...catPlacement(compact)}/>

</group>}

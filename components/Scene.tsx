'use client';
import {Component,memo,Suspense,useEffect,useState,type ReactNode} from 'react';
import {PCFSoftShadowMap} from 'three';
import {Canvas,useThree} from '@react-three/fiber';
import {ContactShadows} from '@react-three/drei';
import Sunken from './Sunken';
import Room from './Room';
import {MoodEnvironment} from './Atmosphere';
import PerformanceProbe from './PerformanceProbe';
import Studio from './study/Studio';
import type {Speech,SpeechTarget} from './SpatialSpeech';
import type {Mood,Phase} from '@/character/state';
import {roomFraming} from '@/character/composition';
import {DAYLIGHT,type DayPart} from '@/character/clock';
import type {ObjectHandler} from './interaction';
const StableRoom=memo(Room);
// Inspection cameras (?view=eung|cat|floor) for close-up art review; read-only and ignored otherwise.
const inspection:Record<string,{position:[number,number,number];target:[number,number,number]}>={eung:{position:[.55,.45,3.3],target:[.05,-.4,.2]},cat:{position:[2.35,-.25,3.25],target:[1.85,-.82,1.12]},floor:{position:[.4,-1.17,6.2],target:[.4,-1.1,0]}};
function Framing(){const {camera,size}=useThree();useEffect(()=>{const view=inspection[new URLSearchParams(location.search).get('view')??''];const {position,target}=view??roomFraming(size.width/size.height);camera.position.set(...position);camera.lookAt(...target);camera.updateProjectionMatrix();},[camera,size.width,size.height]);return null;}

function Ready({onReady}:{onReady:()=>void}){useEffect(onReady,[onReady]);return null;}
function Fallback({onReady,speech}:{onReady:()=>void;speech:Speech}){return <div className="scene-fallback" role="status"><Ready onReady={onReady}/><p>The room is taking a screen break.</p><p>Use “Explore the room” below to spend time with Eungi.</p><p className="fallback-dialogue" lang={speech.language}>{speech.text}</p></div>;}
class SceneBoundary extends Component<{children:ReactNode;fallback:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true};}render(){return this.state.failed?this.props.fallback:this.props.children;}}
export default function Scene(props:{phase:Phase;mood:Mood;speech:Speech;speechTarget:SpeechTarget;onPull?:(kind:'pull'|'hold')=>void;pullPulse?:number;reduced:boolean;onObject:ObjectHandler;activity:number;clicks:number;attention:number;lampOn:boolean;catPulse:number;laptopOpen:boolean;noteStage:number;fanOn:boolean;phoneUp:boolean;part?:DayPart;turnedAway?:boolean;onReady:()=>void}){
 const part=props.part??'day',light=DAYLIGHT[part];
 const [supported,setSupported]=useState<boolean|null>(null);
 useEffect(()=>{try{if(process.env.NODE_ENV==='development'&&new URLSearchParams(location.search).has('noWebGL')){setSupported(false);return;}const canvas=document.createElement('canvas');const context=canvas.getContext('webgl2')||canvas.getContext('webgl');setSupported(!!context);context?.getExtension('WEBGL_lose_context')?.loseContext();}catch{setSupported(false);}},[]);
 // Neutral studio inspection is development-only (see study/Studio.tsx).
 const [studio]=useState(()=>process.env.NODE_ENV==='development'&&typeof location!=='undefined'?new URLSearchParams(location.search).get('studio'):null);
 const fallback=<Fallback onReady={props.onReady} speech={props.speech}/>;
 if(supported===null)return <div className="scene-loading" role="status">settling in…</div>;
 if(!supported)return fallback;
 return <SceneBoundary fallback={fallback}><Canvas shadows={{type:PCFSoftShadowMap}} dpr={[1,1.5]} camera={{position:[.3,1.45,7.4],fov:38}} gl={{antialias:true,alpha:true}} fallback={fallback}>{studio?<group position={[0,-1.1,0]}><Suspense fallback={null}><Studio subject={studio} eung={props}/><Ready onReady={props.onReady}/></Suspense></group>:<><Framing/><PerformanceProbe/><MoodEnvironment lampOn={props.lampOn} part={part}/><ambientLight intensity={light.ambient}/><hemisphereLight args={light.hemi}/><directionalLight position={[-4.2,3.2,2.4]} intensity={light.key[0]} color={light.key[1]}/><directionalLight position={[4,5,3]} intensity={props.lampOn?.16*light.lamp:0} color="#ffd9ad"/><pointLight position={[-2.5,1.3,-1.1]} intensity={light.fill[0]} color={light.fill[1]} distance={6}/><group position={[0,-1.1,0]}><Suspense fallback={null}><Sunken phase={props.phase} mood={props.mood} speech={props.speech} speechTarget={props.speechTarget} reduced={props.reduced} onObject={props.onObject} activity={props.activity} clicks={props.clicks} attention={props.attention} onPull={props.onPull} pullPulse={props.pullPulse} fanOn={props.fanOn} turnedAway={props.turnedAway}/><StableRoom onObject={props.onObject} lampOn={props.lampOn} catPulse={props.catPulse} laptopOpen={props.laptopOpen} noteStage={props.noteStage} fanOn={props.fanOn} phoneUp={props.phoneUp} reduced={props.reduced} part={part}/><Ready onReady={props.onReady}/></Suspense><ContactShadows frames={1} position={[0,-.19,0]} opacity={.48} scale={12} blur={3.5} far={4}/></group></>}</Canvas></SceneBoundary>;
}

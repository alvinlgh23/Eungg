'use client';
import {useEffect,useRef,type RefObject} from 'react';
import {useFrame} from '@react-three/fiber';
import {Group,Vector3} from 'three';
import {speechLayout} from '@/character/speech-layout';
export type Speech = {text:string;side:'left'|'right'|null;language:string;revision:number;duration:number;phase:string};
export type SpeechTarget=RefObject<HTMLDivElement|null>;
/**
 * `offset`, `half` and `top` describe the speaking face in the anchor group's local space: where
 * the line comes from, how far out its left/right edges are, and where the top of the head is
 * (used to stack the line above the head on narrow screens). MOMO's values are the defaults.
 */
export default function SpatialSpeech({speech,target,offset=[0,-.25,.72],half=1.05,top=1.45}:{speech:Speech;target:SpeechTarget;offset?:[number,number,number];half?:number;top?:number}){
 const anchor=useRef<Group>(null),point=useRef(new Vector3()),edge=useRef(new Vector3()),height=useRef(40);
 useEffect(()=>{const el=target.current;if(!el)return;const observer=new ResizeObserver(()=>{height.current=el.offsetHeight;});observer.observe(el);return()=>observer.disconnect();},[target]);
 useFrame(({camera,size})=>{const el=target.current,group=anchor.current;if(!group||!el)return;group.getWorldPosition(point.current);point.current.project(camera);const x=(point.current.x+1)*size.width/2,y=(1-point.current.y)*size.height/2;edge.current.set(-half,0,0);group.localToWorld(edge.current).project(camera);const left=(edge.current.x+1)*size.width/2;edge.current.set(half,0,0);group.localToWorld(edge.current).project(camera);const right=(edge.current.x+1)*size.width/2;edge.current.set(0,top,0);group.localToWorld(edge.current).project(camera);const headTop=(1-edge.current.y)*size.height/2;const layout=speechLayout(size.width,size.height,x,y,left,right,height.current,speech.side,headTop);el.dataset.stacked=String(layout.stacked);const visible=!!speech.text&&Number.isFinite(layout.x)&&point.current.z>=-1&&point.current.z<=1;el.style.width=`${layout.width}px`;el.style.transform=`translate3d(${layout.x}px,${layout.y}px,0)`;el.style.visibility=visible?'visible':'hidden';el.dataset.mouthY=y.toFixed(1);el.dataset.x=layout.x.toFixed(1);el.dataset.y=layout.y.toFixed(1);el.dataset.visible=String(visible);});
 return <group ref={anchor} position={offset}/>;
}

'use client';
import {Suspense,useEffect,useMemo} from 'react';
import {Color,type Mesh,type MeshStandardMaterial} from 'three';
import {useLoader} from '@react-three/fiber';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import {BakedBoundary} from './character/SculptedModel';
/**
 * Room props modelled in Blender (scripts/blender/*.py) with ambient occlusion baked into their
 * colour texture. Each keeps the frame of the procedural prop it replaces, which stays as the
 * fallback while the GLB loads or if it fails.
 */
const withMeshopt=(loader:GLTFLoader)=>{loader.setMeshoptDecoder(MeshoptDecoder);};
const PROPS={mug:'/models/mug.glb',lamp:'/models/lamp.glb',laptop:'/models/laptop.glb',books:'/models/books.glb'} as const;
/** Lights named materials of a prop from React state, e.g. the lamp's reflector when it is on. */
export type Glow={materials:string[];color:string;intensity:number};
export type PropName=keyof typeof PROPS;
if(typeof window!=='undefined')for(const url of Object.values(PROPS))useLoader.preload(GLTFLoader,url,withMeshopt);
function Loaded({name,node,glow}:{name:PropName;node?:string;glow?:Glow}){const gltf=useLoader(GLTFLoader,PROPS[name],withMeshopt);
 // clone the materials too, so a glowing prop never lights another copy of itself
 const scene=useMemo(()=>{const part=node?gltf.scene.getObjectByName(node):gltf.scene;if(!part)throw new Error(`Missing ${node} in ${PROPS[name]}`);const s=part.clone();s.position.set(0,0,0);s.quaternion.identity();s.traverse(o=>{const m=o as Mesh;if(m.isMesh)m.material=(m.material as MeshStandardMaterial).clone();});return s;},[gltf,name,node]);
 const glowNames=glow?.materials.join('|'),glowColor=glow?.color,glowIntensity=glow?.intensity;
 useEffect(()=>{if(!glowNames)return;const names=glowNames.split('|');scene.traverse(o=>{const m=o as Mesh;if(!m.isMesh)return;const mat=m.material as MeshStandardMaterial;if(names.includes(mat.name)){mat.emissive=new Color(glowColor);mat.emissiveIntensity=glowIntensity??0;}});},[scene,glowNames,glowColor,glowIntensity]);
 return <primitive object={scene}/>;}
/** A whole prop, or with node one named part of it (placed by the caller, e.g. a hinged lid). */
export function BakedProp({name,node,fallback,glow}:{name:PropName;node?:string;fallback:React.ReactNode;glow?:Glow}){return <BakedBoundary fallback={fallback}><Suspense fallback={fallback}><Loaded name={name} node={node} glow={glow}/></Suspense></BakedBoundary>;}

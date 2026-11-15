'use client';
import {Component,type ReactNode} from 'react';
import {useLoader} from '@react-three/fiber';
import {type Mesh} from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
/**
 * Hybrid character architecture: the mascot, the nest it is pressed into and the cat are sculpted
 * as SDFs and baked offline (scripts/bake-characters.mts) into one quantized, meshopt-compressed
 * GLB. The face shaders, the room, the accessories and every interaction stay procedural and
 * driven by React state.
 */
export const CHARACTER_URL='/models/characters.glb';
const withMeshopt=(loader:GLTFLoader)=>{loader.setMeshoptDecoder(MeshoptDecoder);};
if(typeof window!=='undefined')useLoader.preload(GLTFLoader,CHARACTER_URL,withMeshopt);
/** Every mesh in the bake, in the order scripts/bake-characters.mts writes them. */
export type BakedName='CatBody'|'CatHead'|'SunkenBody'|'Nest';
export function useBakedPart(name:BakedName){const gltf=useLoader(GLTFLoader,CHARACTER_URL,withMeshopt);const node=gltf.scene.getObjectByName(name) as Mesh|undefined;if(!node)throw new Error(`Missing baked mesh ${name}`);return node;}
/** If the baked asset cannot load, render the procedural fallback instead of failing the scene. */
export class BakedBoundary extends Component<{fallback:ReactNode;children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true};}render(){return this.state.failed?this.props.fallback:this.props.children;}}

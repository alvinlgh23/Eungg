import {SphereGeometry,Shape,ExtrudeGeometry} from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import Fabric from './Fabric';
import {RoundedBox} from '@react-three/drei';
import type {ThreeElements} from '@react-three/fiber';
const pebbleGeometry=new SphereGeometry(1,48,32);
// Shared rounded shell: softened square profile, not a box or a perfect sphere.
const shellGeometry=pebbleGeometry.clone();
const shellPosition=shellGeometry.attributes.position;
for(let i=0;i<shellPosition.count;i++){
 const round=(v:number,power:number)=>Math.sign(v)*Math.pow(Math.abs(v),power);
 shellPosition.setXYZ(i,round(shellPosition.getX(i),.72),round(shellPosition.getY(i),.72),round(shellPosition.getZ(i),.9));
}
shellGeometry.computeVertexNormals();
export function Shell({color='#f4e5d1',...props}:ThreeElements['mesh']&{color?:string}){return <mesh castShadow receiveShadow {...props}><primitive attach="geometry" object={shellGeometry}/><meshStandardMaterial color={color} roughness={.78}/></mesh>}

export function Pebble({color='#eee0cc',...props}:ThreeElements['mesh']&{color?:string}){return <mesh castShadow receiveShadow {...props}><primitive attach="geometry" object={pebbleGeometry}/><meshStandardMaterial color={color} roughness={.88} onBeforeCompile={shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor *= 0.96 + 0.04 * sin(vViewPosition.x * 220.0) * sin(vViewPosition.y * 220.0);');}}/></mesh>}
export function SoftBox({position=[0,0,0],scale=[1,1,1],color='#eee0cc'}:{position?:[number,number,number];scale?:[number,number,number];color?:string}){return <RoundedBox args={scale} radius={Math.min(...scale)*.35} smoothness={4} position={position} castShadow receiveShadow><meshStandardMaterial color={color} roughness={.85}/></RoundedBox>}

export function Cushion({color='#b09aaf',...props}:ThreeElements['mesh']&{color?:string}){return <mesh castShadow receiveShadow {...props}><primitive attach="geometry" object={pebbleGeometry}/><Fabric color={color}/></mesh>}

const lidShape=new Shape();const w=.725,h=.46,r=.12;
lidShape.moveTo(-w+r,-h);lidShape.lineTo(w-r,-h);lidShape.quadraticCurveTo(w,-h,w,-h+r);lidShape.lineTo(w,h-r);lidShape.quadraticCurveTo(w,h,w-r,h);lidShape.lineTo(-w+r,h);lidShape.quadraticCurveTo(-w,h,-w,h-r);lidShape.lineTo(-w,-h+r);lidShape.quadraticCurveTo(-w,-h,-w+r,-h);
const lidGeometry=new ExtrudeGeometry(lidShape,{depth:.045,bevelEnabled:true,bevelThickness:.012,bevelSize:.012,bevelSegments:3,curveSegments:8});
/** Brushed-aluminium lid with the reference's stickers: a sleepy cloud and a round "e." badge (text added by Room). */
const cloudGeometry=mergeGeometries([[-.09,0,.075],[0,.035,.09],[.09,0,.075],[0,-.02,.1]].map(([x,y,r])=>{const g=new SphereGeometry(1,20,12);g.scale(r*1.25,r,.008);g.translate(x,y,0);return g;}));
export function LaptopLid(){return <group><mesh position={[0,.46,0]} castShadow receiveShadow><primitive attach="geometry" object={lidGeometry}/><meshPhysicalMaterial color="#6b666e" metalness={.3} roughness={.46} clearcoat={.2} clearcoatRoughness={.5}/></mesh><mesh position={[-.18,.6,.062]} geometry={cloudGeometry}><meshStandardMaterial color="#d8d3d6" roughness={.6}/></mesh><mesh position={[.35,.3,.061]}><circleGeometry args={[.16,40]}/><meshStandardMaterial color="#d8d3d6" roughness={.6}/></mesh></group>}

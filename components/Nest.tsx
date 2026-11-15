import {SphereGeometry,type BufferGeometry} from 'three';
import {useMemo} from 'react';
import Fabric from './Fabric';
import {sphericalUV} from './character/surfaceUV';
import {useBakedPart,BakedBoundary} from './character/SculptedModel';
/** Asset-failure fallback: a dipped mound from a deformed sphere (no socket, no creases). */
export function createNest(){
 const g=new SphereGeometry(1,48,32),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const top=Math.max(0,y);
  const dip=Math.exp(-(x*x/.17+z*z/.15))*top;
  p.setXYZ(i,x*2.02+.08,(y-1.15*dip)*.63+.32,z*1.48-.3);
 }
 g.computeVertexNormals();return g;
}
function SculptedNest({color}:{color:string}){const node=useBakedPart('Nest');const geometry=useMemo(()=>sphericalUV(node,[.05,.3,-.25]),[node]);return <mesh name="Nest" geometry={geometry} position={node.position} scale={node.scale} castShadow receiveShadow><Fabric color={color} kind="fleece" vertexColors/></mesh>}
let fallback:BufferGeometry|null=null;
function ProceduralNest({color}:{color:string}){const geometry=useMemo(()=>fallback??=createNest(),[]);return <mesh name="Nest" geometry={geometry} castShadow receiveShadow><Fabric color={color} kind="fleece"/></mesh>}
/** The fabric mound the mascot is pressed into (see character/nest.ts). */
export default function Nest({color='#7b7986'}:{color?:string}){return <BakedBoundary fallback={<ProceduralNest color={color}/>}><SculptedNest color={color}/></BakedBoundary>}

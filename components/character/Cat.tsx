'use client';
import {forwardRef,useEffect,useMemo} from 'react';
import {CatmullRomCurve3,MeshPhysicalMaterial,MeshStandardMaterial,SphereGeometry,TubeGeometry,Vector2,Vector3,Vector4,type Group} from 'three';
import {useThree} from '@react-three/fiber';
import {FurShells} from './FurShells';
import {PLUSH} from '@/character/plush';
import {surfaceMaps} from '../Fabric';
import {cylindricalUV} from './surfaceUV';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {CAT_HEAD,CAT_NECK,catFacePoint} from '@/character/cat';
import {conformingPatch,eyeMaterial} from './PlushFace';
import type {ThreeElements} from '@react-three/fiber';
import {useBakedPart,BakedBoundary} from './SculptedModel';
import {Pebble} from '../Shapes';
/** Soft short fur: matte, directional strand normal map (along the body), bright velvet sheen rim. */
/** Short dense plush fur: velvet sheen, low specular, faint directional pile (preset: character/plush.ts). */
const P=PLUSH.cat;
const furParams={color:'#fff8ef',vertexColors:true,roughness:.9,specularIntensity:.45,sheen:1,sheenRoughness:P.sheenRoughness,sheenColor:'#ffffff'};
const fur=new MeshPhysicalMaterial({...furParams,normalMap:surfaceMaps.fur,normalScale:new Vector2(P.normal,P.normal)});
/** Pile clears around the eyes, nose and mouth so the face stays crisp; slightly longer elsewhere. */
const catClear=(()=>{const [hx,hy]=CAT_HEAD;return [...[-1,1].map(s=>new Vector4(hx+s*.15,hy,catFacePoint(hx+s*.15,hy),.11)),new Vector4(hx,hy-.075,catFacePoint(hx,hy-.075),.1)];})();
const ink=new MeshStandardMaterial({color:'#4a3a46',roughness:.9});
const contour=new MeshStandardMaterial({color:'#c9bcc3',roughness:.9});
const whisker=new MeshStandardMaterial({color:'#8f868d',roughness:.6});
const noseMaterial=new MeshPhysicalMaterial({color:'#e08e9b',roughness:.42,clearcoat:.4,clearcoatRoughness:.4});
/**
 * Sleepy, unimpressed face, laid onto the sculpted face surface once. Asleep: heavy closed lid
 * strokes drooping at the outer corners. Awake (prototype for the future wake behaviour): the
 * shared plush shader eye on conforming patches, half-lidded, with opening/droop/tilt uniforms. Tubes add a small
 * lash flick, a faint flat upper-eye contour, the "ʌ" mouth and three fine whiskers per side;
 * the nose is a rounded triangle.
 */
function faceDetails(){
 const [hx,hy]=CAT_HEAD;const ink2:TubeGeometry[]=[],shut:TubeGeometry[]=[],soft:TubeGeometry[]=[],hair:TubeGeometry[]=[];
 const on=(x:number,y:number,lift=.006)=>new Vector3(x,y,catFacePoint(x,y)+lift);
 const along=(out:TubeGeometry[],pts:Vector3[],r:number,seg=16)=>out.push(new TubeGeometry(new CatmullRomCurve3(pts),seg,r,5,false));
 for(const s of [-1,1]){
  const x0=hx+s*.075,x1=hx+s*.225,lid=(t:number):[number,number]=>[x0+(x1-x0)*t,hy+.012-.008*Math.sin(t*Math.PI)-.018*t*t];
  along(shut,Array.from({length:7},(_,i)=>on(...lid(i/6))),.0105);
  along(ink2,[on(x1,hy-.012),on(x1+s*.014,hy-.022),on(x1+s*.024,hy-.03)],.0055,6);
  along(soft,Array.from({length:5},(_,i)=>{const t=i/4;return on(hx+s*(.1+.08*t),hy+.045-.008*t*t,.003);}),.0038,10);
  along(ink2,[on(hx,hy-.062),on(hx,hy-.077),on(hx+s*.021,hy-.09),on(hx+s*.043,hy-.101)],.0055,10);
  for(const k of [-1,0,1]){const y0=hy-.093+k*.012,root=on(hx+s*.075,y0,.002);
   along(hair,[root,new Vector3(hx+s*.2,y0+.004+k*.014,root.z-.02),new Vector3(hx+s*.4,y0-.012+k*.036,root.z-.09)],.0032,10);}
 }
 const nose=new SphereGeometry(1,16,10),p=nose.attributes.position;
 for(let i=0;i<p.count;i++){const y=p.getY(i);p.setX(i,p.getX(i)*(y<0?1+y*.65:1+y*.08));}
 nose.computeVertexNormals();nose.scale(.034,.022,.018);nose.translate(hx,hy-.05,catFacePoint(hx,hy-.05)+.004);
 const eyes=[-1,1].map(s=>conformingPatch(catFacePoint,hx+s*.15,hy-.004,.21,.12,.005,12,8));
 return {lids:mergeGeometries(shut),lines:mergeGeometries(ink2),contour:mergeGeometries(soft),whiskers:mergeGeometries(hair),nose,eyes};
}
let details:ReturnType<typeof faceDetails>|null=null;
const [nx,ny,nz]=CAT_NECK;
function SculptedCat({awake}:{awake:boolean}){
 const body=useBakedPart('CatBody'),head=useBakedPart('CatHead');const shells=useThree(s=>Math.max(0,P.shells-(s.size.width<700?1:0)));
 const bodyFur=useMemo(()=>({shells,length:P.length,density:320,root:.97,rim:P.rim,strength:P.strength,scale:body.scale.clone(),offset:body.position.clone()}),[body,shells]),headFur=useMemo(()=>({shells,length:P.length*.9,density:320,root:.97,rim:P.rim,strength:P.strength,scale:head.scale.clone(),offset:head.position.clone(),clear:catClear}),[head,shells]);const face=useMemo(()=>details??=faceDetails(),[]);
 const bodyGeometry=useMemo(()=>cylindricalUV(body,.22),[body]),headGeometry=useMemo(()=>cylindricalUV(head,.22),[head]);
 const eyes=useMemo(()=>[-1,1].map(s=>eyeMaterial({side:s,stroke:.11,droop:.7,rx:.7,ry:.5,color:'#3a2c36'})),[]);
 useEffect(()=>{for(const m of eyes){m.uniforms.opening.value=awake?.42:0;m.uniforms.tilt.value=awake?-.04:0;}},[eyes,awake]);
 return <group><mesh name="CatBody" geometry={bodyGeometry} material={fur} position={body.position} scale={body.scale} castShadow receiveShadow/><FurShells geometry={bodyGeometry} params={furParams} options={bodyFur} position={body.position} scale={body.scale}/>
  {/* Head pivots at the neck (future: lift, turn toward MOMO); its contents stay in the cat frame. */}
  <group name="CatHeadPivot" position={CAT_NECK}><group position={[-nx,-ny,-nz]}>
   <mesh name="CatHead" geometry={headGeometry} material={fur} position={head.position} scale={head.scale} castShadow receiveShadow/><FurShells geometry={headGeometry} params={furParams} options={headFur} position={head.position} scale={head.scale}/>
   {awake?face.eyes.map((g,i)=><mesh key={i} name={i?'CatEyeRight':'CatEyeLeft'} geometry={g} material={eyes[i]} renderOrder={2} raycast={()=>null}/>):<mesh name="CatLids" geometry={face.lids} material={ink} raycast={()=>null}/>}
   <mesh name="CatFace" geometry={face.lines} material={ink} raycast={()=>null}/><mesh name="CatContour" geometry={face.contour} material={contour} raycast={()=>null}/><mesh name="CatWhiskers" geometry={face.whiskers} material={whisker} raycast={()=>null}/><mesh name="CatNose" geometry={face.nose} material={noseMaterial} raycast={()=>null}/>
  </group></group></group>;
}
/** Previous primitive cat, kept only as the asset-failure fallback. */
function PrimitiveCat(){return <group><Pebble position={[.25,.22,0]} scale={[.66,.31,.46]} color="#dfcad5"/><Pebble position={[-.2,.27,.19]} scale={[.43,.34,.35]} color="#f0dce1"/></group>}
/** The cat keeps its group transform/ref so existing pulse and click handling are unchanged. */
const Cat=forwardRef<Group,Omit<ThreeElements['group'],'ref'|'children'>&{awake?:boolean}>(function Cat({awake=false,...props},ref){return <group ref={ref} {...props}><BakedBoundary fallback={<PrimitiveCat/>}><SculptedCat awake={awake}/></BakedBoundary></group>;});
export default Cat;

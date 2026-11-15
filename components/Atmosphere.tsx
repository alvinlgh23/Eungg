import {useEffect,useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import {AdditiveBlending,CanvasTexture,EquirectangularReflectionMapping,Object3D,PMREMGenerator,SRGBColorSpace} from 'three';
/** Deterministic pseudo-random sequence so the skyline is identical on every visit. */
function random(seed:number){return ()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};}
let sky:CanvasTexture|null=null,glow:CanvasTexture|null=null;
/**
 * An overcast afternoon: a flat pale sky, a haze band, a rooftop line barely darker than the air
 * and one bare branch. Deliberately without stars, lit windows or a gradient to look at — night in
 * a city reads as "I chose to stay up", and the whole point of this room is that nothing was chosen.
 */
function skyTexture(){
 if(sky)return sky;
 const c=document.createElement('canvas');c.width=256;c.height=320;const g=c.getContext('2d')!;const r=random(7);
 const air=g.createLinearGradient(0,0,0,320);air.addColorStop(0,'#d2d3cf');air.addColorStop(.62,'#c8c9c5');air.addColorStop(1,'#bfc0bc');g.fillStyle=air;g.fillRect(0,0,256,320);
 // Rooftops, only a few percent darker than the air: a city nobody is looking at.
 let x=-10;while(x<256){const w=20+r()*40,h=26+r()*54;g.fillStyle=`rgba(176,178,176,${.3+r()*.22})`;g.fillRect(x,238-h,w,h+90);x+=w+3+r()*8;}
 const haze=g.createLinearGradient(0,196,0,268);haze.addColorStop(0,'rgba(210,211,207,0)');haze.addColorStop(1,'rgba(210,211,207,.92)');g.fillStyle=haze;g.fillRect(0,196,256,72);
 // One bare branch across the upper pane. Nothing is in leaf.
 g.strokeStyle='rgba(150,140,133,.55)';g.lineCap='round';
 g.lineWidth=3;g.beginPath();g.moveTo(-4,54);g.bezierCurveTo(70,40,140,70,256,44);g.stroke();
 g.lineWidth=1.6;for(const [bx,by,tx,ty] of [[48,47,36,20],[92,52,104,24],[150,62,142,32],[196,52,210,28]] as const){g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo((bx+tx)/2,(by+ty)/2-6,tx,ty);g.stroke();}
 sky=new CanvasTexture(c);sky.colorSpace=SRGBColorSpace;return sky;
}
function glowTexture(){
 if(glow)return glow;
 const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d')!;const b=g.createRadialGradient(64,64,0,64,64,64);
 b.addColorStop(0,'rgba(255,255,255,1)');b.addColorStop(.35,'rgba(255,255,255,.45)');b.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=b;g.fillRect(0,0,128,128);
 glow=new CanvasTexture(c);return glow;
}
export function WindowView(props:{position:[number,number,number];size:[number,number]}){const map=useMemo(skyTexture,[]);return <mesh position={props.position} raycast={()=>null}><planeGeometry args={props.size}/><meshBasicMaterial map={map}/></mesh>}
/** Additive light pool: fakes soft bounce light on wall/floor without another real light. */
export function GlowPool({position,rotation=[0,0,0],size,color,opacity}:{position:[number,number,number];rotation?:[number,number,number];size:[number,number];color:string;opacity:number}){const map=useMemo(glowTexture,[]);return <mesh position={position} rotation={rotation} visible={opacity>0} raycast={()=>null} renderOrder={-1}><planeGeometry args={size}/><meshBasicMaterial map={map} color={color} transparent opacity={opacity} blending={AdditiveBlending} depthWrite={false}/></mesh>}
/** The forgotten lamp: a small warm pool on an overcast afternoon. Casts no shadow — flat light
 * has none, and the ContactShadows plane already grounds everything. */
export function LampSpot({position,target,on}:{position:[number,number,number];target:[number,number,number];on:boolean}){const aim=useMemo(()=>new Object3D(),[]);return <><primitive object={aim} position={target}/><spotLight position={position} target={aim} color="#ffc98a" intensity={on?9:0} angle={.95} penumbra={1} decay={1.7} distance={9}/></>}

/**
 * Mood environment: a tiny equirectangular gradient prefiltered once, so glossy surfaces pick up
 * the room. Overcast means it is nearly uniform — the only variation is the window side being a
 * little brighter and the lamp corner a little warmer when it is on.
 */
export function MoodEnvironment({lampOn}:{lampOn:boolean}){
 const {gl,scene}=useThree();
 useEffect(()=>{
  const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d')!;
  const h=g.createLinearGradient(0,0,256,0);h.addColorStop(0,'#cdcfcc');h.addColorStop(.25,'#dadcd8');h.addColorStop(.5,'#c8c3c2');h.addColorStop(.72,lampOn?'#e6c79c':'#c3bfbe');h.addColorStop(1,'#bab6b6');
  g.fillStyle=h;g.fillRect(0,0,256,128);const v=g.createLinearGradient(0,0,0,128);v.addColorStop(0,'rgba(255,255,255,.14)');v.addColorStop(.55,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(48,44,48,.38)');g.fillStyle=v;g.fillRect(0,0,256,128);
  if(lampOn){const r=g.createRadialGradient(186,40,0,186,40,26);r.addColorStop(0,'rgba(255,243,220,.9)');r.addColorStop(1,'rgba(255,210,150,0)');g.fillStyle=r;g.fillRect(150,10,72,60);}
  const t=new CanvasTexture(c);t.mapping=EquirectangularReflectionMapping;t.colorSpace=SRGBColorSpace;
  const pm=new PMREMGenerator(gl);const env=pm.fromEquirectangular(t).texture;t.dispose();pm.dispose();
  scene.environment=env;scene.environmentIntensity=.7;
  return ()=>{if(scene.environment===env)scene.environment=null;env.dispose();};
 },[gl,scene,lampOn]);
 return null;
}

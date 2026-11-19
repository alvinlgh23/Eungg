import {useEffect,useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import {DAYLIGHT,type DayPart} from '@/character/clock';
import {AdditiveBlending,CanvasTexture,EquirectangularReflectionMapping,Object3D,PMREMGenerator,SRGBColorSpace} from 'three';
/** Deterministic pseudo-random sequence so the skyline is identical on every visit. */
function random(seed:number){return ()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};}
const skies=new Map<DayPart,CanvasTexture>();let glow:CanvasTexture|null=null;
/**
 * An overcast afternoon: a flat pale sky, a haze band, a rooftop line barely darker than the air
 * and one bare branch. Deliberately without stars, lit windows or a gradient to look at — night in
 * a city reads as "I chose to stay up", and the whole point of this room is that nothing was chosen.
 */
function skyTexture(part:DayPart){
 const cached=skies.get(part);if(cached)return cached;const d=DAYLIGHT[part];
 const c=document.createElement('canvas');c.width=256;c.height=320;const g=c.getContext('2d')!;const r=random(7);
 const air=g.createLinearGradient(0,0,0,320);air.addColorStop(0,d.sky[0]);air.addColorStop(.62,d.sky[1]);air.addColorStop(1,d.sky[2]);g.fillStyle=air;g.fillRect(0,0,256,320);
 // Rooftops, only a few percent darker than the air: a city nobody is looking at.
 const roofs:[number,number,number][]=[];let x=-10;while(x<256){const w=20+r()*40,h=26+r()*54;g.fillStyle=`rgba(${d.roof.join(',')},${d.roofAlpha[0]+r()*d.roofAlpha[1]})`;g.fillRect(x,238-h,w,h+90);roofs.push([x,w,h]);x+=w+3+r()*8;}
 const haze=g.createLinearGradient(0,196,0,268);haze.addColorStop(0,`rgba(${d.haze.join(',')},0)`);haze.addColorStop(1,`rgba(${d.haze.join(',')},.92)`);g.fillStyle=haze;g.fillRect(0,196,256,72);
 // One bare branch across the upper pane. Nothing is in leaf.
 // A few windows lit across the way in the evening, more at night: other people are home too.
 // Drawn after the haze from their own sequence, so the daytime sky is pixel-identical to before.
 const lit=random(11);for(let i=0;i<d.litWindows;i++){const [rx,rw,rh]=roofs[Math.floor(lit()*roofs.length)];const wx=rx+4+lit()*Math.max(1,rw-10),wy=238-rh+6+lit()*rh*.55;g.fillStyle=`rgba(255,214,150,${(part==='night'?.55:.32)+lit()*.25})`;g.fillRect(wx,wy,3,4);}
 g.strokeStyle=d.branch;g.lineCap='round';
 g.lineWidth=3;g.beginPath();g.moveTo(-4,54);g.bezierCurveTo(70,40,140,70,256,44);g.stroke();
 g.lineWidth=1.6;for(const [bx,by,tx,ty] of [[48,47,36,20],[92,52,104,24],[150,62,142,32],[196,52,210,28]] as const){g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo((bx+tx)/2,(by+ty)/2-6,tx,ty);g.stroke();}
 const tex=new CanvasTexture(c);tex.colorSpace=SRGBColorSpace;skies.set(part,tex);return tex;
}
function glowTexture(){
 if(glow)return glow;
 const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d')!;const b=g.createRadialGradient(64,64,0,64,64,64);
 b.addColorStop(0,'rgba(255,255,255,1)');b.addColorStop(.35,'rgba(255,255,255,.45)');b.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=b;g.fillRect(0,0,128,128);
 glow=new CanvasTexture(c);return glow;
}
export function WindowView(props:{position:[number,number,number];size:[number,number];part:DayPart}){const map=useMemo(()=>skyTexture(props.part),[props.part]);return <mesh position={props.position} raycast={()=>null}><planeGeometry args={props.size}/><meshBasicMaterial map={map}/></mesh>}
/** Additive light pool: fakes soft bounce light on wall/floor without another real light. */
export function GlowPool({position,rotation=[0,0,0],size,color,opacity}:{position:[number,number,number];rotation?:[number,number,number];size:[number,number];color:string;opacity:number}){const map=useMemo(glowTexture,[]);return <mesh position={position} rotation={rotation} visible={opacity>0} raycast={()=>null} renderOrder={-1}><planeGeometry args={size}/><meshBasicMaterial map={map} color={color} transparent opacity={opacity} blending={AdditiveBlending} depthWrite={false}/></mesh>}
/** The forgotten lamp: a small warm pool on an overcast afternoon. Casts no shadow — flat light
 * has none, and the ContactShadows plane already grounds everything. */
export function LampSpot({position,target,on,boost=1}:{position:[number,number,number];target:[number,number,number];on:boolean;boost?:number}){const aim=useMemo(()=>new Object3D(),[]);return <><primitive object={aim} position={target}/><spotLight position={position} target={aim} color="#ffc98a" intensity={on?9*boost:0} angle={.95} penumbra={1} decay={1.7} distance={9}/></>}

/**
 * Mood environment: a tiny equirectangular gradient prefiltered once, so glossy surfaces pick up
 * the room. Overcast means it is nearly uniform — the only variation is the window side being a
 * little brighter and the lamp corner a little warmer when it is on.
 */
export function MoodEnvironment({lampOn,part}:{lampOn:boolean;part:DayPart}){
 const {gl,scene}=useThree();
 useEffect(()=>{
  const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d')!;
  const h=g.createLinearGradient(0,0,256,0);const d=DAYLIGHT[part];h.addColorStop(0,d.env[0]);h.addColorStop(.25,d.env[1]);h.addColorStop(.5,d.env[2]);h.addColorStop(.72,lampOn?d.envLamp:d.env[3]);h.addColorStop(1,d.env[4]);
  g.fillStyle=h;g.fillRect(0,0,256,128);const v=g.createLinearGradient(0,0,0,128);v.addColorStop(0,'rgba(255,255,255,.14)');v.addColorStop(.55,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(48,44,48,.38)');g.fillStyle=v;g.fillRect(0,0,256,128);
  if(lampOn){const r=g.createRadialGradient(186,40,0,186,40,26);r.addColorStop(0,'rgba(255,243,220,.9)');r.addColorStop(1,'rgba(255,210,150,0)');g.fillStyle=r;g.fillRect(150,10,72,60);}
  const t=new CanvasTexture(c);t.mapping=EquirectangularReflectionMapping;t.colorSpace=SRGBColorSpace;
  const pm=new PMREMGenerator(gl);const env=pm.fromEquirectangular(t).texture;t.dispose();pm.dispose();
  scene.environment=env;scene.environmentIntensity=d.envIntensity;
  return ()=>{if(scene.environment===env)scene.environment=null;env.dispose();};
 },[gl,scene,lampOn,part]);
 return null;
}

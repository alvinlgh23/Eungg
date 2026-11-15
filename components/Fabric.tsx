import {DataTexture,RepeatWrapping,RGBAFormat,LinearFilter,LinearMipmapLinearFilter,NoColorSpace} from 'three';
// Original, deterministic surface textures. No bitmap scene or external model assets.
type Kind='knit'|'rib'|'cloth'|'fleece'|'plush'|'fur';
const hash=(x:number,y:number)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);};
/** Height fields (no per-texel white noise on plush/fur, which read as grain): V-stitch knit columns, vertical cuff ribs, woven cloth and soft fleece pile. */
function height(kind:Kind,u:number,v:number,x:number,y:number){
 if(kind==='knit'){const cu=u*8%1-.5,rv=v*8%1;const lobe=(o:number)=>Math.exp(-((cu*o-.22+(rv-.5)*.35)**2)/.012);return Math.max(lobe(1),lobe(-1))*(.65+.35*Math.sin(rv*Math.PI))+(hash(x,y)-.5)*.04;}
 if(kind==='rib')return .5+.5*Math.cos(u*16*Math.PI*2)+(hash(x,y)-.5)*.1;
 const T=Math.PI*2;
 // Plush: short soft pile. Fur: strands running along v (body length), gently waving and clumping.
 if(kind==='plush')return .5+.16*Math.sin(u*T*24+1.5*Math.sin(v*T*5))*Math.sin(v*T*20+1.2*Math.sin(u*T*6))+.05*Math.sin(u*T*61+v*T*7);
 if(kind==='fur')return .5+.4*Math.sin(u*T*36+2.2*Math.sin(v*T*3+u*T*2))*(.6+.4*Math.sin(v*T*7+u*T*11));
 if(kind==='fleece')return .5+.25*Math.sin(u*48*Math.PI+Math.sin(v*20)*2)*Math.sin(v*44*Math.PI)+(hash(x,y)-.5)*.5;
 return .5+.22*Math.sin(u*32*Math.PI)*Math.sin(v*32*Math.PI)+(hash(x,y)-.5)*.2;
}
/** Normal map from the height field (tangent space, RG = slope). */
function normalMap(kind:Kind,repeat:[number,number],strength:number){
 const size=128,h=new Float32Array(size*size),data=new Uint8Array(size*size*4);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++)h[y*size+x]=height(kind,x/size,y/size,x,y);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){const at=(i:number,j:number)=>h[((j+size)%size)*size+(i+size)%size];const dx=(at(x+1,y)-at(x-1,y))*strength,dy=(at(x,y+1)-at(x,y-1))*strength;const l=Math.hypot(dx,dy,1);const i=(y*size+x)*4;data[i]=Math.round((-dx/l*.5+.5)*255);data[i+1]=Math.round((-dy/l*.5+.5)*255);data[i+2]=Math.round((1/l*.5+.5)*255);data[i+3]=255;}
 const t=new DataTexture(data,size,size,RGBAFormat);t.wrapS=t.wrapT=RepeatWrapping;t.repeat.set(...repeat);t.magFilter=LinearFilter;t.minFilter=LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.colorSpace=NoColorSpace;t.needsUpdate=true;return t;
}
const maps={knit:normalMap('knit',[3.5,1.6],1.6),rib:normalMap('rib',[4,1],1.6),cloth:normalMap('cloth',[12,8],1.2),fleece:normalMap('fleece',[12,9],.8),plush:normalMap('plush',[9,6],.6),fur:normalMap('fur',[9,8],1.2)};
/** Shared surface normal maps for the baked characters (EUNG's plush body, the cat's fur). */
export const surfaceMaps=maps;
/** Fabric material: matte with a soft sheen rim (velvet/yarn), and a fine normal map. */
export default function Fabric({color,knit=false,kind=knit?'knit':'cloth',sheen,vertexColors=false}:{color:string;knit?:boolean;kind?:Kind;sheen?:string;vertexColors?:boolean}){
 const yarn=kind==='knit'||kind==='rib';
 return <meshPhysicalMaterial color={color} vertexColors={vertexColors} roughness={yarn?.92:.96} normalMap={maps[kind]} normalScale={yarn?[.85,.85]:kind==='fleece'?[.5,.5]:kind==='plush'?[.3,.3]:[.6,.6]} sheen={yarn?.8:.65} sheenRoughness={yarn?.5:.6} sheenColor={sheen??(yarn?'#ffd98f':'#e9d9ee')}/>
}

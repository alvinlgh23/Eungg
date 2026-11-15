import {BufferGeometry,Float32BufferAttribute,Color} from 'three';
// A shallow curved wall/floor join removes the hard horizon without post-processing.
const rows:[[number,number],...Array<[number,number]>]=[[-.2,20],[-.2,-1.4]];
for(let i=1;i<=12;i++){const a=i/12*Math.PI/2;rows.push([.4-.6*Math.cos(a),-1.4-.6*Math.sin(a)]);}
rows.push([30,-2]);
const positions:number[]=[],colors:number[]=[],indices:number[]=[];
const floor=new Color('#9c918c'),wall=new Color('#c4bcbe');
rows.forEach(([y,z],i)=>{const color=floor.clone().lerp(wall,Math.max(0,Math.min(1,(y+.2)/.6)));for(const x of [-30,30]){positions.push(x,y,z);colors.push(color.r,color.g,color.b);}if(i<rows.length-1){const a=i*2;indices.push(a,a+1,a+2,a+1,a+3,a+2);}});
const geometry=new BufferGeometry();geometry.setAttribute('position',new Float32BufferAttribute(positions,3));geometry.setAttribute('color',new Float32BufferAttribute(colors,3));geometry.setIndex(indices);geometry.computeVertexNormals();
export default function Backdrop(){return <mesh geometry={geometry} receiveShadow><meshStandardMaterial vertexColors roughness={.95}/></mesh>}

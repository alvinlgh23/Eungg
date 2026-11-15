import type {ThreeEvent} from '@react-three/fiber';
export type RoomObject='eung'|'beanie'|'headphones'|'cat'|'laptop'|'lamp'|'fan'|'phone'|'mug';
export type ObjectHandler=(object:RoomObject)=>void;
export function objectEvents(object:RoomObject,onObject:ObjectHandler){return {onClick:(event:ThreeEvent<MouseEvent>)=>{event.stopPropagation();onObject(object);},onPointerOver:(event:ThreeEvent<PointerEvent>)=>{event.stopPropagation();document.body.style.cursor='pointer';},onPointerOut:()=>{document.body.style.cursor='';}};}

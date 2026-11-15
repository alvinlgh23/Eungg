const clamp=(min:number,max:number,value:number)=>Math.max(min,Math.min(max,value));
/**
 * Mouth-relative speech placement. Normally beside the face (Korean left, localized right).
 * When a narrow screen leaves too little room beside a large face and the head top is known,
 * the line moves above the head on the same side instead of collapsing into a thin column.
 */
export function speechLayout(width:number,height:number,mouthX:number,mouthY:number,faceLeft:number,faceRight:number,textHeight:number,side:'left'|'right'|null,faceTop?:number){
 const margin=8,gap=8;const available=side==='left'?faceLeft-gap-margin:width-faceRight-gap-margin;
 if(faceTop!==undefined&&side&&available<120){
  const w=clamp(120,170,width*.44);const desired=side==='left'?mouthX-w+14:mouthX-14;
  return {x:clamp(margin,width-w-margin,desired),y:clamp(margin+64,height-textHeight-margin,faceTop-textHeight-gap),width:w,stacked:true};
 }
 const w=Math.max(52,Math.min(width<600?110:170,available));const desired=side==='left'?faceLeft-gap-w:faceRight+gap;const x=Math.max(margin,Math.min(width-w-margin,desired));const y=Math.max(margin,Math.min(height-textHeight-margin,mouthY-textHeight*.3));return {x,y,width:w,stacked:false};
}

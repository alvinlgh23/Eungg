/**
 * The room keeps the visitor's local time. Every part of the day stays flat and overcast — never a
 * golden hour — because the room is about nothing being chosen; only the amount of light changes.
 * At night the lamp, left on, becomes the main light, and in the small hours Eungi is already
 * asleep when someone arrives.
 */
export type DayPart='day'|'evening'|'night';
/** Night 21:00–04:59, evening 17:00–20:59 and the 05:00–06:59 dawn, day 07:00–16:59. */
export function dayPart(hour:number):DayPart{return hour>=21||hour<5?'night':hour>=17||hour<7?'evening':'day';}
/** 00:00–04:59: it is asleep when you arrive. */
export function asleepAt(hour:number){return hour>=0&&hour<5;}
export interface Daylight{
 /** Window sky gradient (top, middle, bottom), rooftop and haze colour, branch ink, lit windows. */
 sky:[string,string,string];roof:[number,number,number];roofAlpha:[number,number];haze:[number,number,number];branch:string;litWindows:number;
 ambient:number;hemi:[string,string,number];key:[number,string];fill:[number,string];
 /** Environment map: five stops across, lamp side warmer when on, plus intensity. */
 env:[string,string,string,string,string];envLamp:string;envIntensity:number;
 /** Multiplier on every lamp light; the lamp matters more the darker it is outside. */
 lamp:number;windowGlow:[string,number];
}
export const DAYLIGHT:Record<DayPart,Daylight>={
 day:{sky:['#d2d3cf','#c8c9c5','#bfc0bc'],roof:[176,178,176],roofAlpha:[.3,.22],haze:[210,211,207],branch:'rgba(150,140,133,.55)',litWindows:0,
  ambient:.42,hemi:['#e2e4e0','#9c9188',.62],key:[.52,'#e3e7e9'],fill:[2.2,'#dde6ea'],
  env:['#cdcfcc','#dadcd8','#c8c3c2','#c3bfbe','#bab6b6'],envLamp:'#e6c79c',envIntensity:.7,lamp:1,windowGlow:['#e2e7e8',.16]},
 evening:{sky:['#b8bbc4','#abadb6','#a4a2a8'],roof:[142,144,152],roofAlpha:[.42,.24],haze:[172,173,180],branch:'rgba(108,104,112,.6)',litWindows:6,
  ambient:.36,hemi:['#d2d5dc','#8f8680',.56],key:[.42,'#d7dce5'],fill:[1.8,'#d0d8e2'],
  env:['#b9bcc4','#c6c9d0','#b9b4b6','#b6b1b2','#a9a5a8'],envLamp:'#e2bf92',envIntensity:.62,lamp:1.45,windowGlow:['#d5dbe3',.13]},
 night:{sky:['#3b3f51','#303344','#2a2c39'],roof:[24,25,34],roofAlpha:[.82,.12],haze:[48,51,66],branch:'rgba(16,16,22,.75)',litWindows:16,
  ambient:.2,hemi:['#8a90a8','#4b4646',.42],key:[.14,'#a8b3cc'],fill:[.9,'#8c9bc4'],
  env:['#3d4054','#4a4d62','#57505a','#4f4a55','#36374a'],envLamp:'#e8b57a',envIntensity:.42,lamp:2.4,windowGlow:['#6a74a8',.14]},
};

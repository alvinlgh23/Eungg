/**
 * The phase vocabulary and stage timings the live character uses. The reducer itself lives in
 * character/personality.ts; the Phase 1.0 `controller` that used to live here was retired on
 * 2026-11-15 (docs/retired-eung-20261115/).
 */
export type Phase = 'rest'|'one-eye'|'hello'|'look'|'followup'|'idle'|'sleep'|'wake'|'react'|'recover'|'waking'|'doze'|'drowsy';
export type Mood = import('./expressions').Expression;
export const sequence: Partial<Record<Phase, {next:Phase; delay:number}>> = {drowsy:{next:'sleep',delay:90000},rest:{next:'one-eye',delay:1000},'one-eye':{next:'hello',delay:1100},hello:{next:'look',delay:1500},look:{next:'followup',delay:700},followup:{next:'recover',delay:2600},recover:{next:'idle',delay:1000},doze:{next:'sleep',delay:900},waking:{next:'recover',delay:800},wake:{next:'waking',delay:800},react:{next:'idle',delay:2200}};

import {WIND_EMPEROR} from './r2-6-wind-sun.js';
import {SHATTER,THUNDER_SHATTER} from './r2-3-combat.js';
export const MYSTERY_CHALLENGE_ID='mystery-scaredy-king';
export const SHATTER_CHALLENGE_ID='mystery-shatter-ice-pea';
export const THUNDER_SHATTER_CHALLENGE_ID='mystery-thunder-god-shatter';
export const WIND_CHALLENGE_ID='mystery-wind-emperor-sun';
export const FULL_LINE_SHOOTER='full-line-pea',FULL_LINE_CHALLENGE_ID='mystery-full-line-pea';
export const FULL_LINE_CANNON='full-line-cannon',FULL_LINE_CANNON_CHALLENGE_ID='mystery-full-line-cannon';
export const MYSTERY_KING='scaredy-king',MYSTERY_QUEEN='scaredy-queen';
export const CHERRY_EMPEROR='cherry-emperor-squash',CHERRY_CHALLENGE_ID='mystery-cherry-emperor-squash';
export const CHERRY_SPIKE_EMPEROR='cherry-emperor-spike',SPIKE_CHALLENGE_ID='mystery-cherry-emperor-spike';
export const MYSTERY_PLANTS=Object.freeze([MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR,SHATTER,THUNDER_SHATTER,WIND_EMPEROR,FULL_LINE_SHOOTER,FULL_LINE_CANNON]);
export const isMysteryPlant=id=>MYSTERY_PLANTS.includes(id);
export const isMysteryScaredy=id=>id===MYSTERY_KING||id===MYSTERY_QUEEN;
export function unlockedMysteryPlants(progress){const done=progress?.completedLevels||[];return [...(done.includes(MYSTERY_CHALLENGE_ID)?[MYSTERY_KING,MYSTERY_QUEEN]:[]),...(done.includes(CHERRY_CHALLENGE_ID)?[CHERRY_EMPEROR]:[]),...(done.includes(SPIKE_CHALLENGE_ID)?[CHERRY_SPIKE_EMPEROR]:[]),...(done.includes(SHATTER_CHALLENGE_ID)?[SHATTER]:[]),...(done.includes(WIND_CHALLENGE_ID)?[WIND_EMPEROR]:[]),...(done.includes(FULL_LINE_CHALLENGE_ID)?[FULL_LINE_SHOOTER]:[]),...(done.includes(FULL_LINE_CANNON_CHALLENGE_ID)?[FULL_LINE_CANNON]:[]),...(done.includes(THUNDER_SHATTER_CHALLENGE_ID)?[THUNDER_SHATTER]:[])];}
export const mysteryUnlocked=progress=>unlockedMysteryPlants(progress).length>0;
export function mergeMysteryPlants(s,progress,legacy=null){
 const saved=Array.isArray(s.mysteryPlants)?s.mysteryPlants:legacy===true||s.mysteryUnlocked===true?[MYSTERY_KING,MYSTERY_QUEEN]:[];
 s.mysteryPlants=[...new Set([...saved.filter(isMysteryPlant),...unlockedMysteryPlants(progress)])];
 s.mysteryUnlocked=s.mysteryPlants.length>0;
 if(!s.mysteryPlants.includes(s.mysterySeed)&&s.mysteryUnlocked)s.mysterySeed=s.mysteryPlants[0];
 return s;
}
export const mysteryAvailable=(s,id)=>s?.mysteryUnlocked===true&&(Array.isArray(s.mysteryPlants)?s.mysteryPlants.includes(id):isMysteryScaredy(id));
export const mysteryForm=(body,ingredient)=>isMysteryScaredy(body)?ingredient==='sun'?MYSTERY_KING:ingredient==='hypno'?MYSTERY_QUEEN:null:null;

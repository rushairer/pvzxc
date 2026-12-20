import {RECIPES,getPlant,canUsePlant} from './model.js';
import {adventureOriginalDeck,XC_NUT} from './r52-data.js';
import {unlockedMysteryPlants,isMysteryPlant} from './r88-mystery.js';
import {PVZ2_IDS} from './r53-plants.js';
import {PEA_FAMILY_IDS} from './r2-68-pea-family.js';
export const adventureCanChoose=level=>!!level&&level.tutorial===false&&!level.conveyor;
export const ADVENTURE_DECK_MAX=10;
export function adventureCardPool(level,adventureProgress={},travelProgress={},xcOriginal=false){
 if(!adventureCanChoose(level))return adventureOriginalDeck(level,xcOriginal);
 const mystery=new Set(unlockedMysteryPlants(travelProgress));
 const allowed=id=>!!getPlant(id)&&canUsePlant('adventure',id)&&(id!==XC_NUT||xcOriginal)&&(!isMysteryPlant(id)||mystery.has(id));
 // Existing level offerings remain available. Add all previously earned seeds,
 // then iteratively resolve legal ordinary fusions of the available plants.
 const ids=new Set([...adventureOriginalDeck(level,xcOriginal),...(adventureProgress.unlocked||[]),...PVZ2_IDS,...PEA_FAMILY_IDS,...mystery].filter(allowed));
 let changed=true;
 while(changed){changed=false;for(const p of RECIPES){if(ids.has(p.id)||!allowed(p.id)||isMysteryPlant(p.id))continue;
  if([p.inputs,...(p.alternateInputs||[])].some(parts=>parts?.length&&parts.every(id=>ids.has(id)))){ids.add(p.id);changed=true;}
 }}
 return [...ids];
}
export function validateAdventureDeck(level,ids,xcOriginal=false,progress=null){
 if(!adventureCanChoose(level))throw new Error('本关教学或传送带使用固定卡组');
 if(!Array.isArray(ids)||ids.length<1||ids.length>ADVENTURE_DECK_MAX||new Set(ids).size!==ids.length||ids.some(id=>typeof id!=='string'||!getPlant(id)||!canUsePlant('adventure',id)))throw new Error('普通冒险需选择1–10张不重复的可用植物');
 if(progress){const allowed=new Set(adventureCardPool(level,progress.adventure,progress.travel,xcOriginal));if(ids.some(id=>!allowed.has(id)))throw new Error('卡组包含未解锁植物');}
 return ids.slice();
}

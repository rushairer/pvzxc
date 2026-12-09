// Classic adventure, not the independent 4.2 Parallel Time mode.
// BWIKI level 1 (2026-06-26) and level 2 (2026-03-29).
// Exact spawn timing/count/order and level 2 deck/tutorial completion trigger are provisional.
const day={map:'day',sourceRows:5,sourceCols:10,initialSun:500,sunCap:50000,initialCoins:3000,coinCap:99999,flags:1};
export const ADVENTURE_ONE=Object.freeze({...day,
 id:'adventure-1',number:1,name:'冒险模式 第1关',reward:'cherry',
 deckIds:Object.freeze(['sun','pea']),enemy:'normal',enemies:Object.freeze(['normal']),
 spawnCount:10,spawnInterval:9,source:'https://wiki.biligame.com/pvzrh/冒险模式_第1关'
});
export const ADVENTURE_TWO=Object.freeze({...day,
 id:'adventure-2',number:2,name:'冒险模式 第2关',reward:'wall',
 deckIds:Object.freeze(['sun','pea','cherry']),enemies:Object.freeze(['normal','cone']),
 spawnCount:12,spawnInterval:9,source:'https://wiki.biligame.com/pvzrh/冒险模式_第2关'
});
export const ADVENTURE_LEVELS=Object.freeze([ADVENTURE_ONE,ADVENTURE_TWO]);
export function getAdventureLevel(id){return ADVENTURE_LEVELS.find(l=>l.id===id)||null;}
export function adventureEnemy(level,index){
 // Only documented enemy identities; this is a temporary playtest sequence.
 return level===ADVENTURE_TWO&&index%3===2?'cone':'normal';
}
export const ADVENTURE_PROGRESS_KEY='pvzxc.adventure.progress.v1';
export const ADVENTURE_SAVE_KEY='pvzxc.adventure.battle.v1';
export function adventureSaveKey(id=ADVENTURE_ONE.id){
 if(!getAdventureLevel(id))throw new Error('未知冒险关卡');
 return id===ADVENTURE_ONE.id?ADVENTURE_SAVE_KEY:ADVENTURE_SAVE_KEY+'.'+id;
}
function normalizeProgress(x){
 // R1/R2 used just {completed:true}; preserve that meaning.
 const first=x?.completed===true||x?.completedLevels?.includes?.(ADVENTURE_ONE.id)===true;
 const second=first&&x?.completedLevels?.includes?.(ADVENTURE_TWO.id)===true;
 const completedLevels=[...(first?[ADVENTURE_ONE.id]:[]),...(second?[ADVENTURE_TWO.id]:[])];
 return {completed:first,completedLevels,unlocked:['sun','pea',...(first?['cherry']:[]),...(second?['wall']:[])]};
}
export function readAdventureProgress(storage=globalThis.localStorage){
 try{return normalizeProgress(JSON.parse(storage.getItem(ADVENTURE_PROGRESS_KEY)||'null'));}
 catch{return normalizeProgress(null);}
}
export function canStartAdventure(id,progress){
 return id===ADVENTURE_ONE.id||(id===ADVENTURE_TWO.id&&progress.completedLevels.includes(ADVENTURE_ONE.id));
}
export function recordAdventureVictory(s,storage=globalThis.localStorage){
 const level=getAdventureLevel(s?.levelId);
 if(s?.mode!=='adventure'||!level||s.phase!=='won')return false;
 const previous=JSON.parse(storage.getItem(ADVENTURE_PROGRESS_KEY)||'null');
 const progress=normalizeProgress(previous);
 if(!canStartAdventure(level.id,progress))return false;
 const completedLevels=[...new Set([...progress.completedLevels,level.id])];
 storage.setItem(ADVENTURE_PROGRESS_KEY,JSON.stringify({...previous,completed:true,completedLevels}));
 return true;
}
export function tutorialHint(step,levelId=ADVENTURE_ONE.id){
 if(levelId===ADVENTURE_TWO.id)return step<3?'拖动卡牌：发光植物可融合，完成一次融合':'抵御普通与路障僵尸';
 return ['拖一张向日葵到草坪','将豌豆射手拖到向日葵上','连续融合四张豌豆，完成机枪射手','抵御僵尸，消灭最后一波'][step]||'';
}
export function advanceTutorial(s){
 if(s.mode!=='adventure'||s.tutorialStep>=3)return;
 const level=getAdventureLevel(s.levelId);
 if(level===ADVENTURE_TWO){
  // The guide documents highlighted fusion targets and suspended spawning,
  // but not the exact exit condition. Use one successful fusion in this preview.
  if(s.solved.size>0){s.tutorialStep=3;s.spawnTimer=level.spawnInterval;}
  return;
 }
 const plants=s.grid.flat();
 if(s.tutorialStep===0&&plants.some(p=>p?.id==='sun'))s.tutorialStep=1;
 if(s.tutorialStep===1&&plants.some(p=>p?.id==='solar-pea')){
  s.tutorialStep=2;s.bonusPeas=3;s.cooldowns.pea=0;
 }
 if(s.tutorialStep===2&&plants.some(p=>p?.id==='gatling-pea')){
  s.tutorialStep=3;s.spawnTimer=ADVENTURE_ONE.spawnInterval;
 }
}

// Known parameters from Fusion BWIKI Adventure level 1 (2026-06-26).
// Spawn count, timing and lane ordering are explicitly provisional.
export const ADVENTURE_ONE=Object.freeze({
 id:'adventure-1',name:'冒险模式 第1关',map:'day',sourceRows:5,sourceCols:10,
 initialSun:500,sunCap:50000,initialCoins:3000,coinCap:99999,flags:1,
 reward:'cherry',deckIds:Object.freeze(['sun','pea']),enemy:'normal',
 spawnCount:10,spawnInterval:9,source:'https://wiki.biligame.com/pvzrh/冒险模式_第1关'
});
export const ADVENTURE_PROGRESS_KEY='pvzxc.adventure.progress.v1';
export const ADVENTURE_SAVE_KEY='pvzxc.adventure.battle.v1';
export function readAdventureProgress(storage=globalThis.localStorage){
 try{const x=JSON.parse(storage.getItem(ADVENTURE_PROGRESS_KEY)||'null');
 return {completed:x?.completed===true,unlocked:x?.completed===true?['sun','pea','cherry']:['sun','pea']};}
 catch{return {completed:false,unlocked:['sun','pea']};}
}
export function recordAdventureVictory(s,storage=globalThis.localStorage){
 if(s?.mode!=='adventure'||s.levelId!==ADVENTURE_ONE.id||s.phase!=='won')return false;
 storage.setItem(ADVENTURE_PROGRESS_KEY,JSON.stringify({completed:true}));
 return true;
}
export function tutorialHint(step){
 return ['拖一张向日葵到草坪','将豌豆射手拖到向日葵上','连续融合四张豌豆，完成机枪射手','抵御僵尸，消灭最后一波'][step]||'';
}
export function advanceTutorial(s){
 if(s.mode!=='adventure'||s.tutorialStep>=3)return;
 const plants=s.grid.flat();
 if(s.tutorialStep===0&&plants.some(p=>p?.id==='sun'))s.tutorialStep=1;
 if(s.tutorialStep===1&&plants.some(p=>p?.id==='solar-pea')){
  s.tutorialStep=2;s.bonusPeas=3;s.cooldowns.pea=0;
 }
 if(s.tutorialStep===2&&plants.some(p=>p?.id==='gatling-pea')){
  s.tutorialStep=3;s.spawnTimer=ADVENTURE_ONE.spawnInterval;
 }
}

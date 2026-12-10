import test from 'node:test';import assert from 'node:assert/strict';
import {ADVENTURE_LEVELS,ADVENTURE_SEVEN,ADVENTURE_EIGHT,ADVENTURE_NINE,ADVENTURE_TEN,canStartAdventure,readAdventureProgress,recordAdventureVictory,ADVENTURE_PROGRESS_KEY} from '../src/levels.js';
import {newAdventure,tick,spawn} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
const store=()=>{const m=new Map();return {getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v)};};
test('classic adventure offers twenty-three distinct sequential levels, not duplicate endless waves',()=>{
 assert.equal(ADVENTURE_LEVELS.length,30);assert.equal(new Set(ADVENTURE_LEVELS.map(x=>x.id)).size,30);
 const s=newAdventure(ADVENTURE_TEN.id);assert.equal(s.mode,'adventure');assert.equal(s.levelId,'adventure-10');
 assert.equal(s.grid[0].length,10);assert.equal(ADVENTURE_TEN.map,'night');
});
test('levels 7-10 have distinct enemy pools, flags, rewards and independent save identity',()=>{
 for(const level of [ADVENTURE_SEVEN,ADVENTURE_EIGHT,ADVENTURE_NINE,ADVENTURE_TEN]){
  const s=newAdventure(level.id);assert.equal(s.levelId,level.id);assert.equal(s.flags,0);
  assert.ok(level.enemies.length>=2);assert.ok(level.spawnCount>0);
  const restored=restoreSnapshot(makeSnapshot(s));assert.equal(restored.levelId,level.id);
 }
});
test('progression unlocks levels in order and never lets later victory skip a level',()=>{
 const st=store(),progress=readAdventureProgress(st);
 assert.equal(canStartAdventure(ADVENTURE_SEVEN.id,progress),false);
 const early=newAdventure(ADVENTURE_SEVEN.id);early.phase='won';assert.equal(recordAdventureVictory(early,st),false);
 for(const level of ADVENTURE_LEVELS.slice(0,9)){
  const s=newAdventure(level.id);s.phase='won';assert.equal(recordAdventureVictory(s,st),true);
 }
 assert.equal(canStartAdventure(ADVENTURE_TEN.id,readAdventureProgress(st)),true);
 assert.ok(JSON.parse(st.getItem(ADVENTURE_PROGRESS_KEY)).completedLevels.includes('adventure-9'));
});
test('night adventure does not generate sky suns',()=>{
 const s=newAdventure(ADVENTURE_TEN.id);s.tutorialStep=3;s.skyTimer=.01;const before=s.suns.length;
 tick(s,.05);assert.equal(s.suns.length,before);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {newTravel} from '../src/engine.js';
import {FULL_LINE_CANNON,FULL_LINE_CANNON_CHALLENGE_ID,mysteryAvailable,mergeMysteryPlants} from '../src/r88-mystery.js';
import {FULL_LINE_CANNON_MYSTERY_CHALLENGE,getTravelLevel,readTravelProgress,recordTravelVictory,travelSaveKey,rewardLabel} from '../src/levels.js';
import {getPlant} from '../src/model.js';

test('R2-33 registers the seventh mystery challenge with the required six-lane pool deck',()=>{
 const level=getTravelLevel(FULL_LINE_CANNON_CHALLENGE_ID);
 assert.equal(level,FULL_LINE_CANNON_MYSTERY_CHALLENGE);
 assert.equal(level.name,'神秘挑战 · 全线炮');
 assert.equal(level.map,'pool');assert.equal(level.sourceRows,6);
 assert.deepEqual(level.required,[FULL_LINE_CANNON,'full-line-pea','coconut-cannon']);
 assert.ok(level.deckIds.includes(FULL_LINE_CANNON));
 assert.equal(level.spawnCount,104);assert.equal(level.flags,4);
 assert.equal(rewardLabel(level,getPlant),'神秘卡槽（全线炮）');
});

test('R2-33 challenge victory persists independently and unlocks Full-line Cannon',()=>{
 const values=new Map(),storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};
 const s=newTravel(FULL_LINE_CANNON_CHALLENGE_ID,null,{completedLevels:[]});
 assert.equal(s.levelId,FULL_LINE_CANNON_CHALLENGE_ID);
 assert.equal(s.grid.length,6);
 assert.equal(mysteryAvailable(s,FULL_LINE_CANNON),false);
 s.phase='won';assert.equal(recordTravelVictory(s,storage),true);
 assert.ok(values.has(travelSaveKey(FULL_LINE_CANNON_CHALLENGE_ID)));
 const progress=readTravelProgress(storage);
 assert.ok(progress.completedLevels.includes(FULL_LINE_CANNON_CHALLENGE_ID));
 const next=newTravel('classic-survival',null,progress);
 mergeMysteryPlants(next,progress);
 assert.equal(mysteryAvailable(next,FULL_LINE_CANNON),true);
 assert.ok(next.mysteryPlants.includes(FULL_LINE_CANNON));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {newTravel,boardFor,spawn,tick} from '../src/engine.js';
import {createPlant} from '../src/model.js';
import {FULL_LINE_CANNON,FULL_LINE_CANNON_CHALLENGE_ID,mysteryAvailable,mergeMysteryPlants} from '../src/r88-mystery.js';
import {FULL_LINE_CANNON_MYSTERY_CHALLENGE,getTravelLevel,readTravelProgress,rewardLabel} from '../src/levels.js';
import {getPlant} from '../src/model.js';
import {saveTravel} from '../src/save.js';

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
 s.spawnCount=FULL_LINE_CANNON_MYSTERY_CHALLENGE.spawnCount;s.spawnTimer=9999;s.skyTimer=9999;
 tick(s,.05);
 assert.equal(s.phase,'won','the real finite-level completion path awards victory');
 assert.equal(mysteryAvailable(s,FULL_LINE_CANNON),true,'victory immediately grants the mystery card');
 saveTravel(s,storage);
 const progress=readTravelProgress(storage);
 assert.ok(progress.completedLevels.includes(FULL_LINE_CANNON_CHALLENGE_ID));
 const next=newTravel('classic-survival',null,progress);
 mergeMysteryPlants(next,progress);
 assert.equal(mysteryAvailable(next,FULL_LINE_CANNON),true);
 assert.ok(next.mysteryPlants.includes(FULL_LINE_CANNON));
});

test('R2-33 full-line cannon emits a six-lane piercing pulse and excludes leaders',()=>{
 assert.equal(getPlant(FULL_LINE_CANNON).waveInterval,6);
 const s=newTravel(FULL_LINE_CANNON_CHALLENGE_ID,null,{completedLevels:[]});
 const B=boardFor(s);s.spawnCount=FULL_LINE_CANNON_MYSTERY_CHALLENGE.spawnCount;s.spawnTimer=9999;s.skyTimer=9999;s.sun=99999;
 s.grid[0][1]=createPlant(FULL_LINE_CANNON);
 spawn(s,0,'normal',B.x+4.2*B.cw);
 const normal=s.zombies.at(-1);Object.assign(normal,{hp:100000,maxHp:100000,speed:0,baseSpeed:0,attack:0});
 spawn(s,1,'obsidian-garg',B.x+5.2*B.cw);
 const leader=s.zombies.at(-1);Object.assign(leader,{hp:100000,maxHp:100000,armor:0,speed:0,baseSpeed:0,attack:0});
 const leaderX=leader.x,normalStartX=normal.x;
 for(let i=0;i<200;i++)tick(s,.05);
 assert.ok(normal.hp<100000,'wave pulse damages a normal zombie: '+JSON.stringify({hp:normal.hp,x:normal.x,t:s.t,plant:s.grid[0][1],waves:s.bullets.filter(b=>b.fullLineWave).map(b=>({x:b.x,pulseTimer:b.pulseTimer}))}));
 assert.ok(Math.abs(normal.x-(normalStartX+B.cw*.5))<1e-6,'one wave must instantly displace a normal zombie exactly half a tile: '+normalStartX+' -> '+normal.x);
 const afterFirstPush=normal.x;for(let i=0;i<10;i++)tick(s,.05);
 assert.equal(normal.x,afterFirstPush,'subsequent 0.5s damage pulses from the same wave must not continue pushing');
 assert.equal(leader.hp,100000,'leader is immune to wave pulse damage');
 assert.equal(leader.x,leaderX,'leader is not knocked back');
 assert.ok(s.bullets.some(b=>b.fullLineWave),'full-line wave is present in combat state');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newTravel,newAdventure,plantHere,tick,ZOMBIE_TYPES} from '../src/engine.js';
import {getPlant,costFor} from '../src/model.js';
import {THUNDER_SHATTER,THUNDERSTORM_MUSHROOM,SHATTER} from '../src/r2-3-combat.js';
import {THUNDER_SHATTER_CHALLENGE_ID,mysteryAvailable} from '../src/r88-mystery.js';
import {THUNDER_SHATTER_MYSTERY_CHALLENGE as level,ALL_TRAVEL_LEVELS,getTravelLevel,readTravelProgress,rewardLabel} from '../src/levels.js';
import {saveTravel,loadTravel,makeSnapshot,restoreSnapshot} from '../src/save.js';
import {representativePlants} from '../src/menu-portraits.js';

test('R2-41 eighth mystery challenge uses the night board, high-HP enemies and production portraits',()=>{
 assert.equal(getTravelLevel(THUNDER_SHATTER_CHALLENGE_ID),level);
 assert.equal(ALL_TRAVEL_LEVELS.filter(l=>l.mystery).length,8);
 assert.equal(level.number,8);assert.equal(level.map,'night');assert.equal(level.initialSun,8000);assert.equal(level.flags,4);assert.equal(level.spawnCount,104);
 assert.deepEqual(level.required,[THUNDER_SHATTER,THUNDERSTORM_MUSHROOM,SHATTER]);
 assert.ok(level.required.every(id=>representativePlants(level).includes(id)));
 assert.ok(level.enemies.every(id=>ZOMBIE_TYPES[id]));
 assert.ok(level.enemies.some(id=>ZOMBIE_TYPES[id].hp>=30000));
 assert.equal(rewardLabel(level,getPlant),'神秘卡槽（雷神碎冰射手）');
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8'),main=readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
 for(const id of ['thunderShatterChallengeStart','thunderShatterChallengeResume','mysteryThunderShatter']){
  assert.ok(html.includes('id="'+id+'"'));assert.ok(main.includes("'"+id+"'"));
 }
});

test('R2-41 trial card is playable before unlock, resumes independently and victory unlocks travel mystery slot without allowing ultimate in ordinary mode',()=>{
 const values=new Map(),storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};
 const s=newTravel(level.id);
 assert.equal(s.sun,8000);assert.equal(s.grid.length,5);
 assert.equal(mysteryAvailable(s,THUNDER_SHATTER),false);
 assert.ok(plantHere(s,0,0,THUNDER_SHATTER));assert.equal(s.sun,8000-costFor(THUNDER_SHATTER));
 saveTravel(s,storage);
 const resumed=loadTravel(storage,level.id);
 assert.equal(resumed.phase,'playing');assert.equal(resumed.grid[0][0].id,THUNDER_SHATTER);
 assert.equal(mysteryAvailable(resumed,THUNDER_SHATTER),false);
 resumed.spawnCount=level.spawnCount;resumed.spawnTimer=9999;resumed.skyTimer=9999;
 tick(resumed,.05);
 assert.equal(resumed.phase,'won');assert.ok(mysteryAvailable(resumed,THUNDER_SHATTER));
 saveTravel(resumed,storage);
 const progress=readTravelProgress(storage);assert.ok(progress.completedLevels.includes(level.id));
 const next=newTravel('classic-survival',null,progress);
 assert.ok(mysteryAvailable(next,THUNDER_SHATTER));next.sun=8000;next.mysterySeed=THUNDER_SHATTER;
 assert.ok(plantHere(next,0,0,THUNDER_SHATTER,{mystery:true}));assert.equal(next.grid[0][0].id,THUNDER_SHATTER);
 const ordinary=restoreSnapshot(makeSnapshot(newAdventure('adventure-10')),progress);
 assert.ok(mysteryAvailable(ordinary,THUNDER_SHATTER));ordinary.sun=8000;ordinary.mysterySeed=THUNDER_SHATTER;
 assert.equal(plantHere(ordinary,0,0,THUNDER_SHATTER,{mystery:true}),false);assert.equal(ordinary.grid[0][0],null);
});

import test from 'node:test';import assert from 'node:assert/strict';
import {ADVENTURE_ELEVEN,ADVENTURE_TWELVE,adventureEnemy} from '../src/levels.js';
import {newAdventure,tick,plantHere,ZOMBIE_TYPES,canPlantHere} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
test('night levels 11 and 12 use documented enemy pools and independent snapshots',()=>{
 for(const l of [ADVENTURE_ELEVEN,ADVENTURE_TWELVE]){
  const s=newAdventure(l.id);assert.equal(s.sun,150);assert.equal(l.flags,1);assert.ok(s.graves.length>=3&&s.graves.length<=4);assert.ok(s.graves.every(g=>g.col>=5));
  assert.deepEqual(new Set(Array.from({length:l.spawnCount},(_,i)=>adventureEnemy(l,i))),new Set(l.enemies));
  assert.ok(l.enemies.every(id=>ZOMBIE_TYPES[id]));assert.equal(restoreSnapshot(makeSnapshot(s)).levelId,l.id);
 }
});
test('ordinary night graves block planting and do not spawn extra enemies at the last flag',()=>{
 const s=newAdventure('adventure-11');s.spawnCount=ADVENTURE_ELEVEN.spawnCount-1;s.spawnTimer=0;tick(s,.05);
 assert.equal(s.zombies.length,1);assert.equal(s.flags,1);
});
test('grave buster clears the grave after five seconds, including save and reload',()=>{
 let s=newAdventure('adventure-12');const g=s.graves[0];s.spawnTimer=1000;
 assert.ok(plantHere(s,g.row,g.col,'gravebuster'));assert.equal(s.sun,75);
 for(let i=0;i<60;i++)tick(s,.05);assert.ok(s.graves.some(k=>k.row===g.row&&k.col===g.col));
 s=restoreSnapshot(makeSnapshot(s));for(let i=0;i<41;i++)tick(s,.05);
 assert.equal(s.grid[g.row][g.col],null);assert.ok(!s.graves.some(k=>k.row===g.row&&k.col===g.col));
});

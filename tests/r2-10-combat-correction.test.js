import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,spawn,ZOMBIE_TYPES} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';

test('R2-10: Ice Car attack is 400# = 8000 actual, without changing HP or movement',()=>{
 const s=newGame();s.spawnTimer=s.skyTimer=999;spawn(s,2,'zomboni',1200);
 const z=s.zombies[0];
 assert.equal(ZOMBIE_TYPES.zomboni.attack,8000);
 assert.equal(z.attack,8000);
 assert.equal(z.hp,1500);
 assert.equal(z.maxHp,1500);
 assert.equal(z.period,.8);
 assert.equal(z.speed>0,true);
 z.hp=987;
 for(const attack of [180,400,8000]){
  const snapshot=makeSnapshot(s);
  snapshot.state.zombies[0].attack=attack;
  const restored=restoreSnapshot(snapshot).zombies[0];
  assert.equal(restored.attack,8000);
  assert.equal(restored.hp,987);
  assert.equal(restored.maxHp,1500);
 }
});

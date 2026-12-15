import test from 'node:test';
import assert from 'node:assert/strict';
import {ADVENTURE_33} from '../src/levels.js';
import {newAdventure,spawn,tick} from '../src/engine.js';

test('adventure 33 completes after a returning digger exits the right edge',()=>{
 const s=newAdventure(ADVENTURE_33.id);
 s.tutorialStep=3;
 s.spawnCount=ADVENTURE_33.spawnCount;
 s.flags=ADVENTURE_33.flags;
 spawn(s,2,'digger');
 const digger=s.zombies[0];
 assert.ok(digger);
 let returned=false;
 for(let i=0;i<2400&&s.phase==='playing';i++){
  tick(s,.05);
  returned ||= digger.returning===true;
 }
 assert.equal(returned,true,'the digger must surface and turn back across the lawn');
 assert.equal(s.zombies.length,0,'an off-screen escaped digger must not remain in the active zombie list');
 assert.equal(s.phase,'won','the final surviving digger must no longer block level completion');
 assert.equal(s.kills,0,'a digger that escaped is not credited as a player kill');
 assert.equal(s.deadZombies.length,0,'an escaped digger must not create a death animation');
});

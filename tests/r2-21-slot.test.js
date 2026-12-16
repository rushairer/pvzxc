import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,plantHere} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {TEMP_CLIP,LOAN_DOOM,tempSeedId,tempAtPoint} from '../src/r2-20-temporary.js';

test('one temporary slot across its full width, separate from fertilizer and pause',()=>{
 const s=newGame();
 for(const x of [1252,1320,1370,1409])assert.equal(tempAtPoint(x,98,s),TEMP_CLIP);
 s.tempSeed=LOAN_DOOM;
 for(const x of [1252,1320,1370,1409])assert.equal(tempAtPoint(x,98,s),LOAN_DOOM);
 assert.equal(tempAtPoint(1320,45,s),null);assert.equal(tempAtPoint(1160,98,s),null);
});
test('temporary selection persists independently without refreshing cooldown or erasing loans',()=>{
 const s=newGame();s.tempSeed=LOAN_DOOM;s.specialSeed='umbrella';
 assert.ok(plantHere(s,2,3,s.tempSeed));
 const snap=makeSnapshot(s),loaded=restoreSnapshot(snap);
 assert.equal(loaded.tempSeed,LOAN_DOOM);assert.equal(loaded.specialSeed,'umbrella');
 loaded.tempSeed=TEMP_CLIP;assert.ok(plantHere(loaded,2,3,loaded.tempSeed));
 loaded.tempSeed=LOAN_DOOM;assert.equal(plantHere(loaded,2,4,loaded.tempSeed),false);
 assert.deepEqual(loaded.doomLoans,[10]);assert.equal(loaded.cooldowns[LOAN_DOOM],3);
 delete snap.state.tempSeed;assert.equal(tempSeedId(restoreSnapshot(snap)),TEMP_CLIP);
 snap.state.tempSeed='temp-unknown';assert.equal(restoreSnapshot(snap).tempSeed,TEMP_CLIP);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,newTravel,canPlantHere,plantHere,fusionTargets} from '../src/engine.js';
import {createPlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {TEMP_CLIP,LOAN_DOOM,TEMP_RECIPES,nextTempSeed,tempSeedId,tempAtPoint} from '../src/r2-20-temporary.js';

test('six temporary choices cycle in panel order and survive saving',()=>{
 const s=newGame();
 for(const id of [TEMP_CLIP,LOAN_DOOM,...TEMP_RECIPES.map(p=>p.id)]){
  assert.equal(tempAtPoint(1370,98,s),id);
  assert.equal(tempSeedId(restoreSnapshot(makeSnapshot(s))),id);
  s.tempSeed=nextTempSeed(s);
 }
 assert.equal(s.tempSeed,TEMP_CLIP);
});
for(const {id,inputs:[base]} of TEMP_RECIPES){
 test(id+' selection spends one clip only on the matching plant',()=>{
  for(const s of [newGame(),newTravel('travel-1')]){
   const deck=s.decks.slice();
   s.tempSeed=id;s.sun=24;
   const wrong=base==='sun'?'melon':'sun';
   s.grid[2][2]=createPlant(wrong);
   s.grid[2][3]=createPlant(base);
   assert.equal(plantHere(s,2,3,id),false);
   s.sun=25;
   assert.equal(plantHere(s,2,2,id),false);
   assert.equal(plantHere(s,2,4,id),false);
   assert.equal(s.grid[2][2].id,wrong);
   assert.equal(s.grid[2][4],null);
   assert.ok(canPlantHere(s,2,3,id));
   assert.deepEqual(fusionTargets(s,id),[{row:2,col:3}]);
   assert.equal(s.sun,25);
   assert.equal(s.grid[2][3].id,base);
   assert.ok(plantHere(s,2,3,id));
   assert.equal(s.grid[2][3].id,id);
   assert.equal(s.sun,0);
   assert.ok(s.solved.has(id));
   assert.deepEqual(s.decks,deck);
  }
 });
}

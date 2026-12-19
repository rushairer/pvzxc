import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,newAdventure,newTravel,newSandbox,canPlantHere,plantHere,fusionTargets} from '../src/engine.js';
import {createPlant,costFor,getPlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {TEMP_CLIP,LOAN_DOOM,TEMP_RECIPES,TEMP_SLOT_IDS,nextTempSeed,tempSeedId,tempAtPoint} from '../src/r2-20-temporary.js';

test('eight temporary choices cycle in panel order and survive saving',()=>{
 const s=newGame();
 for(const id of TEMP_SLOT_IDS){
  assert.equal(tempAtPoint(1370,98,s),id);
  assert.equal(tempSeedId(restoreSnapshot(makeSnapshot(s))),id);
  s.tempSeed=nextTempSeed(s);
 }
 assert.equal(s.tempSeed,TEMP_CLIP);
});
const expected={'temp-sun':75,'temp-shield':75,'temp-cattail':250,'temp-gatling':425,'temp-melon':325};
for(const {id,inputs} of TEMP_RECIPES.filter(p=>p.inputs.includes(TEMP_CLIP))){
 const [base]=inputs,price=expected[id];
 test(id+' direct planting charges exactly the ingredient sum, including on repeated use',()=>{
  assert.equal(costFor(id),price);
  assert.equal(inputs.reduce((n,p)=>n+costFor(p),0),price);
  for(const s of [newGame(),newAdventure(),newTravel('travel-1'),newAdventure('adventure-10')]){
   const deck=s.decks.slice();
   s.tempSeed=id;s.sun=price-1;
   assert.equal(canPlantHere(s,2,3,id),false);
   assert.equal(plantHere(s,2,3,id),false);
   assert.equal(s.sun,price-1);assert.equal(s.grid[2][3],null);
   s.sun=price*2;
   s.grid[2][2]=createPlant(base);
   assert.equal(plantHere(s,2,2,id),false);
   assert.equal(s.grid[2][2].id,base);
   assert.deepEqual(fusionTargets(s,id),[]);
   assert.ok(canPlantHere(s,2,3,id));
   assert.equal(s.sun,price*2);assert.equal(s.grid[2][3],null);
   assert.ok(plantHere(s,2,3,id));
   assert.equal(s.grid[2][3].id,id);assert.equal(s.sun,price);
   assert.equal(s.cooldowns[id],5);
   s.cooldowns[id]=0;
   assert.ok(plantHere(s,2,4,id));assert.equal(s.sun,0);
   assert.deepEqual(s.decks,deck);
   const loaded=restoreSnapshot(makeSnapshot(s));
   assert.equal(loaded.grid[2][3].id,id);assert.equal(loaded.tempSeed,id);
   assert.equal(loaded.sun,0);
  }
 });
 test(id+' manual fusion still spends just the clip on the matching plant',()=>{
  const s=newTravel('travel-1');s.tempSeed=TEMP_CLIP;s.sun=25;
  s.grid[2][3]=createPlant(base);
  assert.deepEqual(fusionTargets(s,TEMP_CLIP),[{row:2,col:3}]);
  assert.ok(plantHere(s,2,3,TEMP_CLIP));
  assert.equal(s.grid[2][3].id,id);assert.ok(s.solved.has(id));assert.equal(s.sun,0);
 });
}

test('gold shield is available in the temporary slot and charges its ingredient sum',()=>{
 const id='gold-shield',price=100;
 assert.ok(TEMP_SLOT_IDS.includes(id),'金盾应出现在临时卡槽列表');
 assert.equal(costFor(id),price);
 assert.equal(getPlant(id).inputs.reduce((n,p)=>n+costFor(p),0),price);
 const s=newTravel('travel-1');s.tempSeed=id;s.sun=price;
 assert.ok(canPlantHere(s,2,3,id));
 assert.ok(plantHere(s,2,3,id));
 assert.equal(s.grid[2][3].id,id);assert.equal(s.sun,0);
 assert.equal(s.grid[2][3].hp,10000);
 // 也可由临时护盾＋金盏花融合得到
 const t=newSandbox('lab',{map:'day',deckIds:['marigold']});t.tempSeed=TEMP_CLIP;t.sun=1000;
 t.grid[2][4]=createPlant('temp-shield');
 assert.ok(plantHere(t,2,4,'marigold'));
 assert.equal(t.grid[2][4].id,id);
});

test('temporary cards retain full cost on conveyor roofs and require support in the pool',()=>{
 for(const [level,support] of [['adventure-45','flowerpot'],['adventure-20','lilypad']]){
  const s=newAdventure(level),deck=s.decks.slice();
  s.tempSeed='temp-melon';s.sun=325;
  assert.equal(plantHere(s,2,4,s.tempSeed),false);
  assert.equal(s.sun,325);
  s.grid[2][4]=createPlant(support);
  assert.ok(plantHere(s,2,4,s.tempSeed));
  assert.equal(s.sun,0);assert.equal(s.grid[2][4].tempEnergy,50);
  assert.equal(s.grid[2][4].platform,level==='adventure-45'?'roof':'water');
  assert.deepEqual(s.decks,deck);
 }
});

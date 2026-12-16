import test from 'node:test';
import assert from 'node:assert/strict';
import {newAdventure,newTravel,newSandbox,canPlantHere,plantHere,tick} from '../src/engine.js';
import {temporaryQuote,costFor} from '../src/model.js';
import {TEMP_SLOT_IDS,TEMP_RECIPES,TEMP_PLANTS,LOAN_DOOM,TEMP_GUN,TEMP_SUN} from '../src/r2-20-temporary.js';

test('temporary card quote equals the immediate debit on every map type',()=>{
 for(const start of [newAdventure,newTravel,()=>newSandbox('custom'),()=>newSandbox('lab')]){
  for(const id of TEMP_SLOT_IDS){
   const s=start(),before=s.sun;s.tempSeed=id;
   const quote=temporaryQuote(s,id),lab=s.sandbox?.kind==='lab';
   const parts=TEMP_RECIPES.find(p=>p.id===id)?.inputs;
   const normal=parts?parts.reduce((n,input)=>n+costFor(input),0):costFor(id);
   assert.equal(quote.now,lab?0:normal);
   assert.equal(quote.label,id===LOAN_DOOM&&!lab?'10秒后 ☀200/300':'☀'+quote.now);
   assert.ok(canPlantHere(s,1,3,id));
   assert.equal(s.sun,before);assert.ok(!s.doomLoans?.length);
   assert.ok(plantHere(s,1,3,id));
   assert.equal(before-s.sun,quote.now);
   assert.equal(s.doomLoans?.length||0,id===LOAN_DOOM&&!lab?1:0);
  }
 }
});

test('a later loan charge is distinct from the price of the plant purchased before maturity',()=>{
 for(const [initial,expected] of [[275,200],[274,300]]){
  const s=newTravel('travel-1');s.sun=initial;s.skyTimer=s.spawnTimer=999;
  s.tempSeed=LOAN_DOOM;assert.ok(plantHere(s,2,3,LOAN_DOOM));
  assert.equal(s.sun,initial);
  for(let i=0;i<199;i++)tick(s,.05);
  s.tempSeed=TEMP_SUN;assert.ok(plantHere(s,2,3,TEMP_SUN));
  assert.equal(s.sun,initial-75);
  tick(s,.05);assert.equal(s.sun,initial-75-expected);
  assert.ok(s.message.includes(String(expected)));
 }
});

test('switching away from a cheap card cannot buy a more expensive card at its price',()=>{
 const s=newTravel('travel-1');s.sun=75;s.tempSeed=TEMP_SUN;
 assert.ok(canPlantHere(s,1,3,TEMP_SUN));
 s.tempSeed=TEMP_GUN;
 assert.equal(temporaryQuote(s,TEMP_GUN).now,425);
 assert.equal(plantHere(s,1,3,TEMP_GUN),false);assert.equal(s.sun,75);
 assert.equal(plantHere(s,1,3,TEMP_SUN),false);assert.equal(s.sun,75);
});

test('all temporary slot plants share a five-second cooldown',()=>{
 for(const p of TEMP_PLANTS)assert.equal(p.cooldown,5,p.name);
});
test('negative sunlight blocks zero-cost loan plants',()=>{
 const s=newTravel('travel-1');s.sun=-25;s.tempSeed=LOAN_DOOM;
 assert.equal(plantHere(s,1,3,LOAN_DOOM),false);
 assert.equal(s.sun,-25);assert.equal(s.doomLoans?.length||0,0);
});
test('placing any temporary plant starts its five-second cooldown',()=>{
 const s=newTravel('travel-1');s.tempSeed=TEMP_SUN;
 assert.ok(plantHere(s,1,3,TEMP_SUN));
 assert.equal(s.cooldowns[TEMP_SUN],5);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {PVZ2_SEEDS,PVZ2_IDS,updatePVZ2Plant,pvz2Impact,tickPVZ2Poison} from '../src/r53-pvz2.js';
import {getPlant,costFor,canUsePlant,createPlant} from '../src/model.js';
import {TRAVEL_LEVELS,travelCardPool,getTravelLevel} from '../src/levels.js';
import {newTravel,plantHere,boardFor,spawn,tick} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
const ids=PVZ2_IDS,prices=[150,200,75,125,125,175,150,175,125];
test('R53 nine exact prices, only travel and always in travel card pool',()=>{
 assert.equal(new Set(ids).size,9);
 assert.deepEqual(ids.map(costFor),prices);
 for(const id of ids){assert.equal(getPlant(id).id,id);assert.equal(canUsePlant('travel',id),true);assert.equal(canUsePlant('adventure',id),false);}
 for(const level of [...TRAVEL_LEVELS,getTravelLevel('classic-survival')].filter(Boolean))for(const id of ids)assert.ok(travelCardPool(level,{}).includes(id));
});
test('R53 each new card can plant and survive snapshot without unlocking',()=>{
 const level=TRAVEL_LEVELS[0];
 for(const id of ids){
  const s=newTravel(level.id,[...new Set([...level.required,id])],{});s.sun=1000;s.graves=[];
  assert.ok(plantHere(s,0,0,id));assert.equal(s.sun,1000-costFor(id));
  const restored=restoreSnapshot(makeSnapshot(s));assert.equal(restored.grid[0][0].id,id);assert.ok(restored.decks.some(p=>p.id===id));
 }
});
const B={x:184,y:188,cw:117,ch:108,w:1170,rows:5,cols:10};
const zombie=(id,row,x)=>({id,row,x,y:B.y+(row+.55)*B.ch,hp:1000,armor:0,slow:0,frozen:2});
const world=()=>({t:1,grid:Array.from({length:5},()=>Array(10).fill(null)),zombies:[zombie(1,2,350),zombie(2,1,360),zombie(3,4,350),zombie(4,2,900)]});
const api={hit:(s,z,d)=>z.hp-=d,immune:()=>false,leader:()=>false,sun:()=>{},shoot:()=>{}};
test('R53 dragon geometry, thaw, slow and reed chain',()=>{
 for(const [id,cold] of [['xc-snapdragon',false],['xc-cold-dragon',true]]){
  const s=world(),p=createPlant(id);p.fireTimer=0;
  assert.ok(updatePVZ2Plant(s,p,getPlant(id),2,0,.05,B,api));
  assert.deepEqual(s.zombies.map(z=>z.hp),[970,970,1000,1000]);
  assert.equal(s.zombies[0][cold?'slow':'frozen'],cold?5:0);
 }
 const s=world(),p=createPlant('xc-lightning-reed');p.fireTimer=0;updatePVZ2Plant(s,p,getPlant(p.id),2,0,.05,B,api);
 assert.equal(s.zombies[0].hp,990);assert.equal(s.zombies[1].hp,990);
});
test('R53 moon adjacency and shadow projectile power',()=>{
 const s=world();s.grid[2][1]=createPlant('xc-moonflower');const p=createPlant('xc-shadow-pea');p.fireTimer=0;
 let shot;updatePVZ2Plant(s,p,getPlant(p.id),2,0,.05,B,{...api,shoot:(s,p,spec)=>shot=spec});
 assert.equal(shot.damage,30);assert.equal(shot.pierce,true);
 const moon=createPlant('xc-moonflower');moon.sunTimer=0;let suns=0;updatePVZ2Plant(s,moon,getPlant(moon.id),2,0,.05,B,{...api,sun:(s,x,y,n)=>suns+=n});assert.equal(suns,50);
});
test('R53 electric chain, thunder splash, primal knockback, stacking poison',()=>{
 const s=world(),z=s.zombies[0];
 pvz2Impact(s,{artPlantId:'xc-electric-pea',hit:new Set([z.id]),x:z.x,y:z.y},z,B,api);assert.equal(s.zombies[1].hp,988);
 pvz2Impact(s,{artPlantId:'xc-thunder-dragon',x:z.x,y:z.y},z,B,api);assert.equal(s.zombies[1].hp,963);assert.equal(z.butter,.5);
 const x=z.x;pvz2Impact(s,{artPlantId:'xc-primal-pea'},z,B,api,()=>0);assert.equal(z.x,x+B.cw);
 for(let i=0;i<7;i++)pvz2Impact(s,{artPlantId:'xc-goo-pea'},z,B,api);
 assert.equal(z.r53Poison.length,5);const before=z.hp;tickPVZ2Poison(s,z,1,api.hit);assert.equal(z.hp,before-30);assert.deepEqual(z.r53Poison,[4,4,4,4,4]);
});

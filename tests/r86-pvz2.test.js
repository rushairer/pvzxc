import test from 'node:test';
import assert from 'node:assert/strict';
import {getPlant,createPlant,recipeForMode,canUsePlant,costFor} from '../src/model.js';
import {PVZ2_IDS} from '../src/r53-plants.js';
import {newTravel,plantHere,boardFor,spawn,tick} from '../src/engine.js';
import {getTravelLevel,travelCardPool} from '../src/levels.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {drawR86Pvz2,drawR86Pvz2Round,drawR86FusionPlant} from '../src/r86-art.js';
import {drawPvz2Plant} from '../src/r53-art.js';
const id='spore-shroom',chomp='xc-cherry-chomp-nut';
const field=(cards=[id,'pea','wall'])=>{const s=newTravel('classic-survival',cards);s.sun=10000;s.spawnTimer=999;s.skyTimer=999;s.autoCollectSun=false;return s;};
const step=(s,n)=>{for(let i=0;i<n;i++)tick(s,.05);};
function foe(s,row,col,hp){const B=boardFor(s);spawn(s,row,'normal',B.x+(col+.5)*B.cw);const z=s.zombies.at(-1);z.hp=z.maxHp=hp;z.speed=z.baseSpeed=0;z.attack=0;z.armor=0;return z;}
test('R86 spore shroom is free to select in travel, price 75 and level-one lob',()=>{
 assert.equal(PVZ2_IDS.length,13);assert.ok(travelCardPool(getTravelLevel('classic-survival')).includes(id));assert.equal(costFor(id),75);assert.equal(getPlant(id).hp,300);assert.equal(getPlant(id).damage,50);assert.equal(getPlant(id).cooldown,5);
 assert.equal(canUsePlant('adventure',id),false);
 const s=field();assert.ok(plantHere(s,2,0,id));assert.equal(s.sun,9925);assert.equal(s.cooldowns[id],5);const p=s.grid[2][0];assert.equal(p.sporeSpawned,false);
 const z=foe(s,2,5,50);step(s,14);assert.equal(s.bullets.length,1);assert.equal(s.bullets[0].sporeTarget,z.id);assert.ok(s.bullets[0].lob);assert.equal(s.bullets[0].damage,50);
});
test('R86 lethal lob spawns a free mushroom in legal cell, survives saving in flight',()=>{
 let s=field();assert.ok(plantHere(s,2,0,id));foe(s,2,4,50);step(s,14);assert.equal(s.bullets.length,1);
 s=restoreSnapshot(makeSnapshot(s));step(s,65);assert.equal(s.grid[2][4]?.id,id);assert.equal(s.grid[2][4].sporeSpawned,true);assert.equal(s.sun,9925);s=restoreSnapshot(makeSnapshot(s));assert.equal(s.grid[2][4].sporeSpawned,true);
});
test('R86 only a lethal spore hit reproduces, never overwrites other plants or craters',()=>{
 for(const block of ['body','crater','nonlethal']){
  const s=field();s.grid[2][0]=createPlant(id);const z=foe(s,2,4,block==='nonlethal'?100:50);
  if(block==='body')s.grid[2][4]=createPlant('wall');if(block==='crater')s.craters.push({row:2,col:4,life:50});
  step(s,60);assert.equal(s.grid[2][4]?.id,block==='body'?'wall':undefined);assert.equal(z.hp,block==='nonlethal'?50:0);
 }
});
test('R86 cherry chomp nut has three symmetric recipes, explosion immunity and full cherry bomb damage on devour',()=>{
 for(const [a,b] of [['cherry-chomper','wall'],['cherry-nut','chomper'],['nut-chomper','cherry']]){
  for(const [x,y] of [[a,b],[b,a]])assert.equal(recipeForMode('travel',x,y)?.id,chomp);
  assert.equal(costFor(chomp),costFor(a)+costFor(b));
  const s=field([a,b]);s.sleepPlanting=true;assert.ok(plantHere(s,2,2,a));assert.ok(plantHere(s,2,2,b));assert.equal(s.grid[2][2]?.id,chomp);
 }
 const s=field([chomp]);const p=s.grid[2][2]=createPlant(chomp);assert.equal(p.hp,4000);assert.equal(getPlant(chomp).explosionImmune,true);
 const target=foe(s,2,3,270),other=foe(s,2,4,10000);step(s,1);assert.ok(target.hp<=0);assert.equal(other.hp,8200);assert.equal(p.digestTimer,30);
});
test('R86 new independent vector silhouettes and rounds are finite, read-only and balanced',()=>{
 const seen=new Set();let ops=[],depth=0;const grad=()=>({addColorStop(...a){ops.push(a);}});
 const c=new Proxy({save(){depth++},restore(){depth--},createRadialGradient:grad},{get(o,k){return k in o?o[k]:(...a)=>{for(const v of a)if(typeof v==='number')assert.ok(Number.isFinite(v),String(k));ops.push([k,...a])}},set(o,k,v){o[k]=v;if(typeof v==='string')ops.push([k,v]);return true}});
 for(const id of [...PVZ2_IDS,'nut-chomper',chomp,'doom-cherry','travel-nuclear-cherry','xc-nuclear-nut']){const p=createPlant(id),before=structuredClone(p);ops=[];assert.ok(drawR86Pvz2(c,p,0,true)||drawPvz2Plant(c,p,0,true)||drawR86FusionPlant(c,p,0,true));assert.equal(depth,0);assert.deepEqual(p,before);assert.ok(ops.length>30,id);seen.add(JSON.stringify(ops));}
 assert.equal(seen.size,18);ops=[];assert.ok(drawR86Pvz2Round(c,{artPlantId:id,x:120,y:110,originX:100},.3));assert.equal(depth,0);
});

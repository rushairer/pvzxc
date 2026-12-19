import test from 'node:test';
import assert from 'node:assert/strict';
import {drawR2_42Round} from '../src/r2-42-art.js';
import {newGame,spawn,tick,BOARD} from '../src/engine.js';
import {withPlantSource,recordPlantDamage,statFor} from '../src/r96-combat.js';
import {createPlant} from '../src/model.js';

test('R2-48 melon sprite cache draws all shots while generating each original bitmap once per shared animation frame',()=>{
 const before=globalThis.document;let sprites=0,vectorOps=0,blits=0,balanced=0;
 const ctx=new Proxy({save(){balanced++},restore(){balanced--},drawImage(){blits++},createRadialGradient(){vectorOps++;return {addColorStop(){}}}}, {get(o,k){return k in o?o[k]:(...args)=>{}},set(o,k,v){return true}});
 globalThis.document={createElement(tag){assert.equal(tag,'canvas');sprites++;return {getContext(){return ctx;}};}};
 try{
  const families=['melon-dart','ultimate-melon-dart'];
  for(let i=0;i<600;i++){const b={artPlantId:families[i%2],melonDartRound:true,x:i,y:200};const copy={...b};assert.ok(drawR2_42Round(ctx,b,1/60));assert.deepEqual(b,copy);}
  assert.equal(sprites,2);assert.equal(vectorOps,2);assert.equal(blits,600);assert.equal(balanced,0);
  for(const artPlantId of families)assert.ok(drawR2_42Round(ctx,{artPlantId,melonDartRound:true,x:20,y:20},2/60));
  assert.equal(sprites,2);assert.equal(vectorOps,4);assert.equal(blits,602);
  for(const b of [{artPlantId:'long-boomerang-shooter',boomerang:true,longBoomerang:true},{artPlantId:'melon-dart',boomerang:true},{artPlantId:'ultimate-melon-dart',boomerang:true,longBoomerang:true,ultimateMelonDart:true}]){
   const shot={...b,x:20,y:20};assert.ok(drawR2_42Round(ctx,shot,.3));assert.ok(drawR2_42Round(ctx,shot,.6));}
  assert.equal(sprites,5);assert.equal(blits,608);assert.equal(balanced,0);
 }finally{if(before===undefined)delete globalThis.document;else globalThis.document=before;}
});
test('R2-48 exact radial hit and melon splash retain boundary, order and damage',()=>{
 const s=newGame();s.spawnTimer=s.skyTimer=999;const x=BOARD.x+350,y=BOARD.y+(2+.55)*BOARD.ch;
 function enemy(r,x,y){spawn(s,r,'normal',x);const z=s.zombies.at(-1);z.hp=z.maxHp=10000;z.speed=z.baseSpeed=0;z.y=y;return z;}
 // The 34.99 versus 35.01 lateral distances distinguish exact hit radius.
 const miss=enemy(2,x+35.01,y-38),hit=enemy(2,x+34.99,y-38);
 s.bullets.push({x,y:y-76,originX:x,originY:y-76,row:2,speed:0,vy:0,life:3,damage:20,icon:'pea',radialPea:true,hit:new Set(),torchCells:new Set()});
 tick(s,.05);assert.equal(miss.hp,10000);assert.equal(hit.hp,9980);assert.equal(s.bullets.length,0);
});
test('R2-48 lazy tracking retains direct, untracked and kill attribution',()=>{
 const s=newGame(),p=createPlant('pea');spawn(s,2,'normal',600);const z=s.zombies.at(-1);z.hp=100;
 const q=statFor(s,p);
 withPlantSource(s,p,()=>{});
 withPlantSource(s,p,()=>{const before=z.hp;z.hp-=20;recordPlantDamage(s,z,before);z.hp-=10;});
 assert.equal(q.damage,30);assert.equal(q.kills,0);
 withPlantSource(s,p,()=>{z.hp=0;});assert.equal(q.damage,100);assert.equal(q.kills,1);
});

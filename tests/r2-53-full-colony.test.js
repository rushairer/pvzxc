import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,boardFor,spawn,tick} from '../src/engine.js';
import {createPlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {COLONY,growColony} from '../src/r2-51-colony.js';
import {CompactColonyRound,compactColonyRound,colonyRoundIndex,colonyTargetRows,colonyHasTarget,plainColonyRound,cloneColonyRound,recordColonyHit} from '../src/r2-52-colony-perf.js';
import {drawR2_42Plant} from '../src/r2-42-art.js';

test('R2-53 every grid tile populated with 250 live bodies produces every single round and preserves all of them on save',()=>{
 const s=newGame(),B=boardFor(s);s.spawnTimer=s.skyTimer=999;
 for(let r=0;r<B.rows;r++)for(let c=0;c<B.cols;c++){
  const p=s.grid[r][c]=createPlant(COLONY);growColony(p,750);
  p.fireTimer=0;for(const m of p.colonyMembers)m.fireTimer=0;
  spawn(s,r,'normal',B.x+(c+1.35)*B.cw);Object.assign(s.zombies.at(-1),{hp:1e7,maxHp:1e7,speed:0,baseSpeed:0,attack:0});
 }
 const expected=B.rows*B.cols*250;
 tick(s,.01);
 assert.equal(s.bullets.length,expected);
 assert.ok(s.bullets.every(b=>b instanceof CompactColonyRound&&plainColonyRound(b)));
 const encoded=JSON.stringify(makeSnapshot(s));
 const restored=restoreSnapshot(JSON.parse(encoded));
 assert.equal(restored.bullets.length,expected);
 assert.ok(restored.bullets.every(b=>b instanceof CompactColonyRound&&plainColonyRound(b)));
 assert.deepEqual(restored.bullets.map(b=>[b.x,b.y,b.life,b.damage,b.r96Owner]),s.bullets.map(b=>[b.x,b.y,b.life,b.damage,b.r96Owner]));
 assert.equal(new Set(s.bullets.map(b=>b.hit)).size,expected);assert.equal(new Set(s.bullets.map(b=>b.torchCells)).size,expected);
 console.log('R2-53 full-board '+expected+' exact rounds; snapshot '+encoded.length+' characters');
});
test('R2-53 compact shots have independent lazy ledgers and fall back for changed effects',()=>{
 const source={colonyRound:true,x:100,y:220,originX:100,originY:220,row:0,damage:20,life:4.6,range:292.5,speed:325,icon:'puff',artPlantId:'puff',spore:true,lob:false,delay:0,hit:new Set(),torchCells:new Set()};
 const a=compactColonyRound(source),b=cloneColonyRound(a);
 assert.ok(a instanceof CompactColonyRound);assert.ok(b instanceof CompactColonyRound);
 recordColonyHit(a,99);assert.deepEqual([...a.hit],[99]);assert.equal(b.hit.size,0);
 a.torchCells.add(3);assert.equal(b.torchCells.size,0);
 b.icon='fire-pea';b.splash={damage:5,radius:.6};assert.equal(plainColonyRound(b),false);
 assert.equal(compactColonyRound({...source,unexpectedEffect:true}),null);
});
test('R2-53 exact cached target query skips dead enemy and preserves the next original target',()=>{
 const zs=[{id:1,row:0,x:220,y:300,hp:20},{id:2,row:0,x:220,y:300,hp:50},{id:3,row:0,x:250,y:300,hp:70}];
 const idx=colonyRoundIndex([zs],zs);assert.equal(idx.first(0,220,300),zs[0]);zs[0].hp=0;assert.equal(idx.first(0,220,300),zs[1]);zs[1].hp=0;assert.equal(idx.first(0,220,300),null);
 const lanes=colonyTargetRows(zs,1);
 for(let x=100;x<300;x+=2.5)assert.equal(colonyHasTarget(lanes,0,x,x+80),zs.some(z=>z.hp>0&&z.x>x&&z.x<x+80));
});
test('R2-53 cache retains original colony artwork once, continuous mouth and drag preview vectors',()=>{
 const counts={gradients:0,draws:0};
 function context(){return {globalAlpha:1,globalCompositeOperation:'source-over',save(){},restore(){},translate(){},scale(){},beginPath(){},ellipse(){},fill(){},stroke(){},drawImage(){counts.draws++;},createRadialGradient(){counts.gradients++;return {addColorStop(){}};}};}
 const had=Object.hasOwn(globalThis,'document'),old=globalThis.document;
 try{
  globalThis.document={createElement(){return {getContext:()=>context()};}};
  const c=context(),p=createPlant(COLONY);drawR2_42Plant(c,p,1,false);
  const count=counts.gradients;assert.ok(count>=19);
  for(let i=0;i<45;i++){p.age=i/10;p.attackFx=(i%5)*.04;drawR2_42Plant(c,p,i/10,false);}
  assert.equal(counts.gradients,count);assert.equal(counts.draws,46);
  c.globalAlpha=.42;drawR2_42Plant(c,p,2,false);assert.ok(counts.gradients>count);
 }finally{if(had)globalThis.document=old;else delete globalThis.document;}
});

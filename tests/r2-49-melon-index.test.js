import test from 'node:test';
import assert from 'node:assert/strict';
import {melonTargetIndex,plainMelonRound} from '../src/r2-49-melon-index.js';
import {newGame,newTravel,spawn,tick,BOARD} from '../src/engine.js';
import {getPlant} from '../src/model.js';
test('R2-49 spatial queries preserve original array order and include every exact collision/splash candidate',()=>{
 const zs=Array.from({length:400},(_,i)=>({id:i,x:180+(i*83)%1130,y:200+(i*71)%510,type:i===0?'obsidian-garg':i===9?'ultimate-mecha-nut':'normal'}));
 const index=melonTargetIndex(zs);assert.deepEqual(index.leaders,[zs[0],zs[9]]);
 let full=0,short=0;
 for(let i=0;i<600;i++){
  const x=180+(i*63)%1130,y=200+(i*79)%510,r=i%3===0?128.7:35,scale=i%3===0?1.22:1;
  const exact=z=>Math.hypot(z.x-x,(z.y-y)*scale)<r;
  const candidates=index.candidates(x,y,r,r/scale);
  assert.deepEqual(candidates.filter(exact),zs.filter(exact));full+=zs.length;short+=candidates.length;
 }
 assert.ok(short<full/3,'broad phase should eliminate most unrelated candidates');
});
function battle(indexed,leaders){
 const s=leaders?newTravel('classic-survival'):newGame();s.spawnTimer=s.skyTimer=999;
 for(let r=0;r<5;r++)for(let c=0;c<10;c++){
  const type=leaders&&r===0&&c===0?'obsidian-garg':leaders&&r===4&&c===9?'ultimate-mecha-nut':'normal';
  spawn(s,r,type,BOARD.x+80+c*100+(r%2)*13);const z=s.zombies.at(-1);z.hp=z.maxHp=1000000;z.speed=z.baseSpeed=z.attack=0;
 }
 const melon=getPlant('melon');
 function wave(first,last,shift=0){
  for(let i=first;i<last;i++){const row=i%5,x=BOARD.x+80+(i%10)*100+(row%2)*13+shift,y=BOARD.y+(row+.55)*BOARD.ch-38;
   const b={x,y,originX:x,originY:y,row,damage:melon.damage,splash:{...melon.splash},life:4,speed:0,vy:0,icon:'melon',artPlantId:'ultimate-melon-dart',melonDartRound:indexed,radialPea:true,hit:new Set(),torchCells:new Set()};s.bullets.push(b);
  }
 }
 wave(0,200);
 // A non-melon projectile can move targets across bucket boundaries between groups.
 s.bullets.push({x:BOARD.x+400,y:BOARD.y+200,originX:BOARD.x+400,row:-1,life:2,speed:0,damage:10,icon:'full-line-wave',fullLineWave:true,fullLineWaveId:17,pulseTimer:0,pulse:.5,hit:new Set(),torchCells:new Set()});
 wave(200,400,58.5);wave(400,599);
 tick(s,.05);return {zombies:s.zombies.map(z=>({id:z.id,type:z.type,x:z.x,y:z.y,hp:z.hp,armor:z.armor})),bullets:s.bullets.map(b=>[b.artPlantId,b.x,b.y,b.life,[...b.hit]]),kills:s.kills,stats:s.r96Stats};
}
test('R2-49 599 real projectile hits are identical with and without spatial index, including knockback and leaders',()=>{
 for(const leaders of [false,true])assert.deepEqual(battle(true,leaders),battle(false,leaders));
});
test('R2-49 only position-invariant melon rounds enter the shared index',()=>{
 const b={melonDartRound:true,radialPea:true,icon:'melon',artPlantId:'ultimate-melon-dart'};
 assert.ok(plainMelonRound(b));for(const key of ['homing','lob','foldback','windDart','kelpHit','fullLineWave','boomerang','hostile'])assert.equal(plainMelonRound({...b,[key]:true}),false);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,newTravel,spawn,tick,BOARD} from '../src/engine.js';
import {plainVolleyRound,melonTargetIndex} from '../src/r2-49-melon-index.js';

test('R2-50 candidate groups include common straight, spread and radial rounds but exclude special movers',()=>{
 const p={icon:'pea',artPlantId:'fivepeater'};
 assert.ok(plainVolleyRound(p));assert.ok(plainVolleyRound({...p,fullLineVolleyId:12}));
 for(const icon of ['ice-pea','fire-pea','super-cherry','electric-pea','star','puff'])assert.ok(plainVolleyRound({...p,icon,radialPea:true}));
 for(const key of ['homing','lob','windDart','fullLineWave','hostile','moneyCoin','kelpHit','ironRound','r23Kind','giantTarget','visualKind'])assert.equal(plainVolleyRound({...p,[key]:true}),false);
 assert.equal(plainVolleyRound({...p,artPlantId:'primal-pea'}),false);
});
function battle(indexed){
 const s=newTravel('classic-survival');s.spawnTimer=s.skyTimer=999;
 for(let i=0;i<50;i++){const row=i%5,x=BOARD.x+80+Math.floor(i/5)*100;spawn(s,row,i===0?'obsidian-garg':'normal',x);let z=s.zombies.at(-1);z.hp=z.maxHp=1000000;z.speed=z.baseSpeed=z.attack=0;}
 const families=[['pea','fivepeater'],['pea','gatling'],['ice-pea','snowpea'],['super-cherry','super-cherry'],['fire-pea','pea'],['pea','full-line-shooter']];
 for(let i=0;i<599;i++){
  const [icon,id]=families[i%6],row=i%5,x=BOARD.x+80+(i%10)*100,y=BOARD.y+(row+.55)*BOARD.ch-38;
  const radial=i%9===0,b={x,y,originX:x,originY:y,row,icon,artPlantId:id,damage:20,life:3,speed:0,vy:0,hit:new Set(),torchCells:new Set(),...(radial?{radialPea:true}:{}),...(icon==='super-cherry'||icon==='fire-pea'?{splash:{damage:5,radius:.6}}:{}),...(id==='full-line-shooter'?{fullLineVolleyId:Math.floor(i/60),fullLineSpacing:16}:{}),...(indexed?{}:{giantTarget:-1})};
  s.bullets.push(b);
  if(i===299)s.bullets.push({x:BOARD.x+400,y:BOARD.y+200,originX:BOARD.x+400,row:-1,life:2,speed:0,damage:10,icon:'full-line-wave',fullLineWave:true,fullLineWaveId:777,pulseTimer:0,pulse:.5,hit:new Set(),torchCells:new Set()});
 }
 tick(s,.05);
 return {zombies:s.zombies.map(z=>[z.id,z.x,z.y,z.hp,z.armor]),bullets:s.bullets.map(b=>[b.artPlantId,b.x,b.y,b.life,[...b.hit]]),stats:s.r96Stats,kills:s.kills};
}
test('R2-50 599 mixed projectiles preserve damage, hit order and shared full-line hits even with knockback between groups',()=>assert.deepEqual(battle(true),battle(false)));
test('R2-50 rectangle indexing preserves straight-lane exact eligibility and order in a 400-zombie field',()=>{
 const zs=Array.from({length:400},(_,i)=>({id:i,x:185+(i*73)%1000,y:BOARD.y+(i%5+.55)*BOARD.ch,row:i%5}));
 const index=melonTargetIndex(zs);
 for(let i=0;i<600;i++){const row=i%5,x=180+(i*67)%1100,y=BOARD.y+(row+.55)*BOARD.ch-38;
  const exact=z=>z.row===row&&Math.abs(z.x-x)<22&&Math.abs(z.y-y)<58;
  assert.deepEqual(index.candidates(x,y,22,58).filter(exact),zs.filter(exact));
 }
});

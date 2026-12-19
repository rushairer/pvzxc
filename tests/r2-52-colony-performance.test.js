import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,newTravel,boardFor,spawn,tick} from '../src/engine.js';
import {createPlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {COLONY,growColony} from '../src/r2-51-colony.js';
import {colonyRoundIndex,plainColonyRound,cloneColonyRound} from '../src/r2-52-colony-perf.js';
const field=()=>{const s=newGame();s.spawnTimer=s.skyTimer=999;return s;};
test('R2-52 twenty 250-body colonies launch all 5000 real projectiles and save every round',()=>{
 const s=field(),B=boardFor(s);
 for(let r=0;r<5;r++)for(let c=0;c<4;c++){
  const p=s.grid[r][c]=createPlant(COLONY);growColony(p,750);
  p.fireTimer=0;for(const m of p.colonyMembers)m.fireTimer=0;
  spawn(s,r,'normal',B.x+(c+2.35)*B.cw);Object.assign(s.zombies.at(-1),{hp:1e7,maxHp:1e7,speed:0,baseSpeed:0,attack:0});
 }
 tick(s,.01);
 assert.equal(s.bullets.length,5000);
 assert.ok(s.bullets.every(plainColonyRound));
 assert.equal(new Set(s.bullets.map(b=>b.hit)).size,5000);
 assert.equal(new Set(s.bullets.map(b=>b.torchCells)).size,5000);
 const restored=restoreSnapshot(JSON.parse(JSON.stringify(makeSnapshot(s))));
 assert.equal(restored.bullets.length,5000);
 assert.ok(restored.bullets.every(plainColonyRound));
 assert.deepEqual(restored.bullets.map(b=>[b.x,b.y,b.life,b.damage,b.r96Owner]),s.bullets.map(b=>[b.x,b.y,b.life,b.damage,b.r96Owner]));
});
test('R2-52 exact broad phase retains spawn order at every bin edge',()=>{
 const lanes=Array.from({length:5},(_,r)=>Array.from({length:80},(_,i)=>({id:r*80+i,row:r,x:100+(i*73)%1000,y:r*100})));
 const index=colonyRoundIndex(lanes,lanes.flat());
 for(let row=0;row<5;row++)for(let x=70;x<1150;x+=3.125){
  const exact=z=>Math.abs(z.x-x)<22;
  assert.deepEqual(index.candidates(row,x).filter(exact),lanes[row].filter(exact));
 }
 const t={x:12,hit:new Set(),torchCells:new Set()};const a=cloneColonyRound(t),b=cloneColonyRound(t);a.hit.add(1);a.torchCells.add(3);assert.equal(b.hit.size,0);assert.equal(b.torchCells.size,0);
});
function battle(fast){
 const s=newTravel('classic-survival'),B=boardFor(s);s.spawnTimer=s.skyTimer=999;
 s.r96Stats={1:{plantId:COLONY,damage:0,kills:0,sun:0}};s.r96Seq=1;
 s.grid[1][4]=createPlant('torch');s.grid[2][3]=createPlant('endoflame');
 for(let i=0;i<50;i++){
  const row=i%5,x=B.x+90+Math.floor(i/5)*B.cw;
  spawn(s,row,i===0?'obsidian-garg':i===1?'ultimate-mecha-nut':i%3===0?'bucket':'normal',x);
  const z=s.zombies.at(-1);z.hp=z.maxHp=100000;z.speed=z.baseSpeed=z.attack=0;if(i%7===0)z.redHeat=true;
 }
 for(let i=0;i<2400;i++){
  const row=i%5,x=B.x+60+(i*43)%Math.floor(B.w-60),y=B.y+(row+.55)*B.ch-24;
  const b={x,y,originX:x-40,originY:y,row,icon:'puff',artPlantId:'puff',spore:true,speed:325,damage:20,life:3,range:2.5*B.cw,hit:new Set(),torchCells:new Set(),r96Owner:1,...(fast?{colonyRound:true}:{})};
  s.bullets.push(b);
  if(i===1099)s.bullets.push({x:B.x+400,y:B.y+200,originX:B.x+400,row:-1,life:2,speed:0,damage:10,icon:'full-line-wave',fullLineWave:true,fullLineWaveId:777,pulseTimer:0,pulse:.5,hit:new Set(),torchCells:new Set()});
 }
 for(let i=0;i<10;i++)tick(s,.05);
 return {zombies:s.zombies.map(z=>[z.id,z.x,z.y,z.hp,z.armor,z.nestOpened]),bullets:s.bullets.map(b=>[b.artPlantId,b.icon,b.x,b.y,b.life,b.damage,[...b.hit],[...b.torchCells]]),stats:s.r96Stats,kills:s.kills,sun:s.sun,lotus:s.grid[2][3]?.hp};
}
test('R2-52 dense colony path equals the original full path with torches, absorption, leaders and intervening knockback',()=>assert.deepEqual(battle(true),battle(false)));

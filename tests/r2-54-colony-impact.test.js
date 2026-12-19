import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,newTravel,boardFor,spawn,tick,MAX_EFFECTS} from '../src/engine.js';
import {createPlant} from '../src/model.js';
import {COLONY,growColony} from '../src/r2-51-colony.js';
import {colonyRoundIndex} from '../src/r2-52-colony-perf.js';
import {leaderDamage,prepareLeaderDamage} from '../src/leader-r33.js';
import {classicOutgoing,prepareClassicOutgoing} from '../src/classic-travel.js';

test('R2-54 full board 45 × 250 bodies hit 45 zombies with all 11250 independent shots in one tick',()=>{
 const s=newGame(),B=boardFor(s);s.spawnTimer=s.skyTimer=999;
 const dt=.01;
 for(let r=0;r<B.rows;r++)for(let c=0;c<B.cols;c++){
  const p=s.grid[r][c]=createPlant(COLONY);growColony(p,750);p.fireTimer=0;
  for(const m of p.colonyMembers)m.fireTimer=0;
  spawn(s,r,'normal',B.x+(c+.5)*B.cw+35+325*dt);
  Object.assign(s.zombies.at(-1),{hp:1e7,maxHp:1e7,speed:0,baseSpeed:0,attack:0});
 }
 const expected=B.rows*B.cols*250,begin=performance.now();tick(s,dt);
 console.log('R2-54 full impact tick: '+expected+' actual impacts in '+(performance.now()-begin).toFixed(2)+' ms (CI runner)');
 assert.equal(s.bullets.length,0);
 assert.equal(s.zombies.length,B.rows*B.cols);
 for(const z of s.zombies)assert.equal(z.hp,1e7-250*20);
 const stats=Object.values(s.r96Stats).filter(q=>q.plantId===COLONY);
 assert.equal(stats.length,B.rows*B.cols);
 assert.ok(stats.every(q=>q.damage===250*20&&q.kills===0));
 assert.equal(stats.reduce((sum,q)=>sum+q.damage,0),expected*20);
 assert.equal(s.effects.length,MAX_EFFECTS); // original effect budget, no new visual limit
});
test('R2-54 stacked zombies are selected in original order even for thousands of deaths',()=>{
 const zs=Array.from({length:2500},(_,i)=>({id:i,row:0,x:300,y:200,hp:1}));
 const index=colonyRoundIndex([zs],zs);
 for(const z of zs){assert.equal(index.first(0,300,200),z);z.hp=0;}
 assert.equal(index.first(0,300,200),null);
 const a={id:1,row:0,x:270,y:200,hp:1},b={id:2,row:0,x:300,y:200,hp:1};
 const shifted=colonyRoundIndex([[a,b]],[a,b]);assert.equal(shifted.first(0,300,200),b);
 b.hp=0;assert.equal(shifted.first(0,280,200),a);
});
function leaderScenario(fast){
 const s={mode:'travel',levelId:'classic-invest',spawnCount:12,classic:{traits:['精准打击','致命一击','延迟收益'],innateDifficulty:7},hasLeaders:true,zombies:[
  {type:'obsidian-garg',hp:30},{type:'obsidian-garg',hp:1000},{type:'ultimate-mecha-nut',hp:8},{type:'ultimate-mecha-nut',hp:90},{type:'normal',hp:1000000},{type:'bucket',hp:1000000}
 ]};
 const resolve=fast?prepareLeaderDamage(s):(z,d)=>leaderDamage(s,z,d);
 const outputs=[];
 for(let i=0;i<1200;i++){
  const target=i%5===0?s.zombies[0]:i%7===0?s.zombies[1]:s.zombies[4+i%2];
  if(target.hp<=0)continue;
  const d=i%19===0?9000:20*(1+(i%20)*.05);
  const hit=resolve(target,d);outputs.push(hit);target.hp-=hit;
 }
 return {outputs,zombies:s.zombies};
}
test('R2-54 consecutive leader damage remains exact when multiple protecting leaders die mid-volley',()=>assert.deepEqual(leaderScenario(true),leaderScenario(false)));
test('R2-54 cached outgoing profile retains precise operation order on every branch',()=>{
 for(const levelId of ['classic-survival','classic-curse','classic-invest','classic-invest-2','travel-6'])for(const spawnCount of [0,3,20]){
  const s={levelId,spawnCount,classic:{traits:['完美开局','延迟收益'],innateDifficulty:17}};
  const prepared=prepareClassicOutgoing(s);
  for(const amount of [0,20,23.000000000000004,1800,123456.789])assert.equal(prepared(amount),classicOutgoing(s,amount));
 }
});
function simulation(fast){
 const s=newTravel('classic-invest'),B=boardFor(s);s.spawnTimer=s.skyTimer=999;
 s.classic.traits=['越战越勇','精准打击','致命一击','完美开局','延迟收益'];s.classic.innateDifficulty=3;
 s.r96Stats={1:{plantId:COLONY,damage:0,kills:9,sun:0},2:{plantId:COLONY,damage:0,kills:19,sun:0}};s.r96Seq=2;
 const x=B.x+200,y=B.y+.55*B.ch-24;
 for(let i=0;i<500;i++){spawn(s,0,i%3===0?'bucket':'normal',x);const z=s.zombies.at(-1);z.hp=z.maxHp=20+(i%13)*5;z.armor=i%3===0?5:0;z.speed=z.baseSpeed=z.attack=0;if(i%7===0)z.redHeat=true;}
 for(const [type,hp] of [['obsidian-garg',30],['obsidian-garg',60],['ultimate-mecha-nut',10],['ultimate-mecha-nut',70]]){spawn(s,1,type,x+300);const z=s.zombies.at(-1);z.hp=z.maxHp=hp;z.speed=z.baseSpeed=z.attack=0;}
 for(let i=0;i<8000;i++){
  const b={x:x-325*.01,y,originX:x-40,originY:y,row:0,icon:'puff',artPlantId:'puff',spore:true,speed:325,damage:20,life:3,range:2.5*B.cw,hit:new Set(),torchCells:new Set(),r96Owner:1+i%2,...(fast?{colonyRound:true}:{})};s.bullets.push(b);
 }
 tick(s,.01);
 return {zombies:s.zombies.map(z=>[z.id,z.x,z.y,z.hp,z.armor,z.hitFx,z.nestOpened]),dead:s.deadZombies.map(z=>[z.id,z.hp,z.armor]),bullets:s.bullets.map(b=>[b.x,b.life,b.damage,b.r96Owner]),stats:s.r96Stats,kills:s.kills,points:s.classic.points,fx:s.effects.length};
}
test('R2-54 over 8000 simultaneous shots preserve generic result, dynamic veteran kills and leader redirection',()=>assert.deepEqual(simulation(true),simulation(false)));

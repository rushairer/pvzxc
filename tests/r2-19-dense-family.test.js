import test from 'node:test';
import assert from 'node:assert/strict';
import {newTravel,newGame,spawn,tick,boardFor,plantHere,canPlantHere,setTool,dropGlove} from '../src/engine.js';
import {createPlant,getPlant} from '../src/model.js';
import {appendPuff,puffMembers,takePuff,puffCount,DENSE_PUFF_IDS} from '../src/r87-dense.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {R2_19_PUFF_IDS,isR2_19PuffArt} from '../src/r2-19-puff-art.js';
import {isR106Art} from '../src/r106-art.js';
import {isR2_5SquashArt} from '../src/r2-5-squash-art.js';
import {isR19Art} from '../src/plant-art-r19.js';

function field(id){
 const s=id.startsWith('travel-')?newTravel(id==='travel-iron-puff'?'travel-14':'travel-3'):newGame();
 s.spawnTimer=s.skyTimer=999;s.sun=10000;
 return s;
}
function group(id){
 const s=field(id),p=s.grid[1][1]=createPlant(id);
 p.fireTimer=0;
 appendPuff(p,{fireTimer:.06,hp:180});appendPuff(p,{fireTimer:.15,hp:120});
 return {s,p};
}
function run(s,n){for(let i=0;i<n;i++)tick(s,.03);}
function foe(s,col=7){
 const B=boardFor(s);
 spawn(s,1,'normal',B.x+(col+.5)*B.cw);
 return Object.assign(s.zombies.at(-1),{hp:20000,maxHp:20000,baseSpeed:0,speed:0,attack:0});
}
const ids=['travel-gatling-puff','travel-frost-gatling','travel-sun-gatling'];
test('R2-19 all dense variants retain their members through JSON, losing exactly one at a time',()=>{
 assert.equal(new Set(DENSE_PUFF_IDS).size,15);
 for(const id of DENSE_PUFF_IDS){
  const {s,p}=group(id);
  const before=JSON.stringify(p);
  assert.equal(appendPuff(p),false);
  assert.equal(JSON.stringify(p),before);
  const restored=restoreSnapshot(JSON.parse(JSON.stringify(makeSnapshot(s)))).grid[1][1];
  assert.equal(puffCount(restored),3,id);
  assert.equal(restored.stacks,1,id);
  assert.deepEqual(puffMembers(restored).map(m=>m.hp),[p.maxHp,180,120],id);
  assert.ok(takePuff(restored,0));
  assert.deepEqual(puffMembers(restored).map(m=>[m.hp,m.fireTimer]),[[180,.06],[120,.15]],id);
  assert.ok(takePuff(restored,1));
  assert.equal(takePuff(restored,0),false);
 }
});
test('R2-19 travel volleys resume at their own clocks with no duplicate or missing rounds',()=>{
 for(const id of ids){
  const {s,p}=group(id);foe(s);run(s,5);
  assert.equal(s.bullets.length,5,id);
  assert.deepEqual(puffMembers(p).map(m=>m.burstRemaining),[2,2,3]);
  const t=restoreSnapshot(JSON.parse(JSON.stringify(makeSnapshot(s))));
  const clocks=q=>puffMembers(q).map(m=>[m.fireTimer,m.burstRemaining,m.burstTimer,m.shotsFired]);
  assert.deepEqual(clocks(t.grid[1][1]),clocks(p));
  run(t,12);run(s,12);
  assert.equal(t.bullets.length,12);
  assert.deepEqual(clocks(t.grid[1][1]),clocks(p));
  assert.deepEqual(puffMembers(t.grid[1][1]).map(m=>m.shotsFired),[4,4,4]);
  assert.ok(t.bullets.every(b=>b.artPlantId===id&&b.damage===20));
  const ports=new Set(t.bullets.map(b=>[b.originX+(b.visualLaunchX||0),b.originY+(b.visualLaunchY||0)].join(',')));
  assert.equal(ports.size,id==='travel-sun-gatling'?3:12);
  if(id==='travel-frost-gatling')assert.ok(t.bullets.every(b=>b.freezeHit===5));
  if(id==='travel-sun-gatling')assert.ok(t.bullets.every(b=>b.r55SunHit&&b.r29HitLimit===3));
 }
});
test('R2-19 glove carries a half-fired burst and only the selected HP record',()=>{
 const {s,p}=group('travel-frost-gatling');foe(s);run(s,5);setTool(s,'glove');
 const m=puffMembers(p)[2],clock=m.burstTimer;
 assert.ok(dropGlove(s,{kind:'plant',row:1,col:1,entity:p,memberIndex:2,collective:false},1,2));
 const q=s.grid[1][2];
 assert.deepEqual([q.hp,q.burstRemaining,q.burstTimer],[120,3,clock]);
 assert.deepEqual(puffMembers(p).map(m=>m.hp),[300,180]);
 run(s,12);assert.equal(s.bullets.length,12);assert.equal(q.shotsFired,4);
});
test('R2-19 losing a member to a jack interrupts only its own travel burst',()=>{
 const {s,p}=group('travel-gatling-puff');foe(s);run(s,5);
 const B=boardFor(s);spawn(s,1,'jack',B.x+.5*B.cw);s.zombies.at(-1).specialTimer=0;
 run(s,1);
 assert.deepEqual(puffMembers(p).map(m=>m.hp),[180,120]);
 run(s,12);
 assert.equal(s.bullets.length,10);
});
test('R2-19 legacy travel stacks migrate mid-burst without multiplying shot count twice',()=>{
 const s=field('travel-gatling-puff');
 const p=s.grid[1][1]=createPlant('travel-gatling-puff');
 Object.assign(p,{stacks:3,hp:42,burstRemaining:2,burstTimer:.06,fireTimer:1.35,shotsFired:2});
 const t=restoreSnapshot(makeSnapshot(s));
 const q=t.grid[1][1];
 assert.deepEqual(puffMembers(q).map(m=>m.hp),[42,300,300]);
 run(t,7);assert.equal(t.bullets.length,6);
 assert.equal(q.stacks,1);assert.equal(puffCount(q),3);
});
test('R2-19 iron puff still needs three bodies to fuse and fires three independent 80-damage rounds',()=>{
 const id='travel-iron-puff',s=field(id);
 for(let i=0;i<3;i++){
  s.cooldowns[id]=0;
  assert.ok(plantHere(s,1,1,id));assert.equal(canPlantHere(s,1,1,'magnet'),i===2);
 }
 const p=s.grid[1][1];assert.equal(p.stacks,1);
 foe(s);run(s,24);
 assert.equal(s.bullets.length,3);assert.equal(new Set(s.bullets.map(b=>b.r35Y)).size,3);
 assert.ok(s.bullets.every(b=>b.ironRound&&b.damage===80));
 assert.ok(plantHere(s,1,1,'magnet'));
 assert.equal(s.grid[1][1].id,'travel-iron-team');assert.equal(puffCount(s.grid[1][1]),1);
});
test('R2-19 an armoured fusion upgrades each member and keeps its damage fraction',()=>{
 const {s,p}=group('puff');p.hp=150;
 assert.ok(plantHere(s,1,1,'wall'));
 const q=s.grid[1][1];
 assert.equal(q.id,'puff-nut');
 assert.deepEqual(puffMembers(q).map(m=>m.hp),[2000,2400,1600]);
 foe(s,3);run(s,6);
 assert.equal(s.bullets.length,3);assert.ok(s.bullets.every(b=>b.damage===20));
});
test('R2-19 cherry, mine, and chomper actions remain active on dense tiles',()=>{
 const {s,p}=group('v6-cherry-puff');const z=foe(s,1);
 p.hp=1;z.attack=100;z.biting=0;run(s,1);
 assert.equal(puffCount(p),2);assert.equal(z.hp,20000-getPlant(p.id).onDeathExplosion.damage);
 const mine=group('v6-potato-puff');mine.p.age=10;
 const t=foe(mine.s,1);run(mine.s,1);
 assert.equal(puffCount(mine.p),2);assert.equal(t.hp,17900);
 const eat=group('v6-chomper-puff');
 for(let i=0;i<3;i++)foe(eat.s,2);
 run(eat.s,1);assert.ok(puffMembers(eat.p).every(m=>m.digestTimer>0));
});
test('R2-19 visual upgrades do not replace the dedicated classic, pea, squash or travel portraits',()=>{
 assert.equal(new Set(R2_19_PUFF_IDS).size,8);
 for(const id of R2_19_PUFF_IDS){
  assert.ok(getPlant(id));assert.ok(!isR106Art(id)&&!isR2_5SquashArt(id)&&!isR19Art(id));
 }
 for(const id of ['puff','puff-squash','puff-pea','travel-iron-puff',...ids])assert.equal(isR2_19PuffArt(id),false,id);
});
test('R2-19 a water seedling burst hits a target directly over its tile',()=>{
 const s=newTravel('travel-8'),B=boardFor(s);
 s.spawnTimer=s.skyTimer=999;
 s.grid[2][1]=createPlant('water-seedling');
 spawn(s,2,'ducky',B.x+1.5*B.cw);
 const z=Object.assign(s.zombies.at(-1),{hp:15000,maxHp:15000,armor:0,attack:0,speed:0,baseSpeed:0});
 tick(s,.05);
 assert.equal(z.kelpValue,30);
 assert.ok(z.hp<=0);
 assert.equal(s.grid[2][1]?.id,'water-seedling');
});

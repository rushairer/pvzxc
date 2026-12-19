import test from 'node:test';
import assert from 'node:assert/strict';
import {createPlant,getPlant,recipeForMode,costFor} from '../src/model.js';
import {newAdventure,newTravel,boardFor,spawn,tick} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {getTravelLevel,travelCardPool} from '../src/levels.js';
const LONG='long-boomerang-shooter',ULT='ultimate-melon-dart';
function fixture(s,id){s.spawnTimer=s.skyTimer=999;s.grid.forEach(row=>row.fill(null));s.graves=[];const p=s.grid[2][1]=createPlant(id);p.fireTimer=0;return {s,p,B:boardFor(s)};}
function enemy(s,row,x){spawn(s,row,'normal',x);const z=s.zombies.at(-1);z.hp=z.maxHp=100000;z.speed=z.baseSpeed=z.attack=z.armor=0;return z;}
function step(s,n){for(let i=0;i<n;i++)tick(s,.05);}
test('R2-44 both recipes are usable in the intended modes',()=>{
 assert.equal(recipeForMode('adventure','long-fume','boomerang-shooter').id,LONG);
 assert.equal(recipeForMode('travel','long-fume','boomerang-shooter').id,LONG);
 assert.equal(recipeForMode('travel','melon-dart',LONG).id,ULT);
 assert.equal(recipeForMode('adventure','melon-dart',LONG),null);
 assert.equal(getPlant(LONG).interval,getPlant('boomerang-shooter').interval);
 assert.equal(getPlant(ULT).interval,getPlant(LONG).interval);
 for(const id of [LONG,ULT])assert.ok(travelCardPool(getTravelLevel('classic-survival')).includes(id));
 assert.equal(costFor(LONG),250);assert.equal(costFor(ULT),725);
});
test('R2-44 long boomerang hits all enemies once per leg and returns only at the lawn edge',()=>{
 for(const s of [newAdventure('adventure-10'),newTravel('classic-survival')]){
  const {p,B}=fixture(s,LONG),x=B.x+4*B.cw;
  const enemies=Array.from({length:8},()=>enemy(s,2,x));const far=enemy(s,2,B.x+B.w-8);const other=enemy(s,1,x);
  step(s,1);const b=s.bullets.find(q=>q.longBoomerang);assert.ok(b);p.fireTimer=999;assert.equal(b.speed,325);assert.equal(b.boomerangTurnX,B.x+B.w);
  for(let i=0;i<100&&!b.boomerangReturn;i++)step(s,1);
  assert.ok(b.boomerangReturn);assert.equal(b.speed,-325);assert.ok(b.x<=B.x+B.w);
  assert.deepEqual(enemies.map(z=>z.hp),Array(8).fill(99980));assert.ok(far.hp<=99980);
  for(let i=0;i<100&&s.bullets.includes(b);i++)step(s,1);
  assert.ok(!s.bullets.includes(b));assert.deepEqual(enemies.map(z=>z.hp),Array(8).fill(99960));assert.equal(far.hp,99960);assert.equal(other.hp,100000);
 }
});
test('R2-44 ultimate dart emits twenty distinct 18-degree melons after 0.2s without hitting and preserves its scatter timer on save',()=>{
 const {s,p,B}=fixture(newTravel('classic-survival'),ULT);enemy(s,2,B.x+B.w-8);
 step(s,1);const b=s.bullets.find(q=>q.ultimateMelonDart);assert.ok(b);p.fireTimer=999;
 step(s,2);assert.equal(s.bullets.filter(q=>q.melonDartRound).length,0);
 step(s,1);const rounds=s.bullets.filter(q=>q.melonDartRound);assert.equal(rounds.length,20);
 assert.ok(rounds.every(q=>q.damage===getPlant('melon').damage&&q.splash.damage===getPlant('melon').splash.damage&&q.splash.radius===getPlant('melon').splash.radius&&q.r96Owner===b.r96Owner));assert.equal(new Set(rounds.map(q=>Math.atan2(q.vy,q.speed).toFixed(5))).size,20);
 const restored=restoreSnapshot(makeSnapshot(s)),rb=restored.bullets.find(q=>q.ultimateMelonDart);
 assert.equal(rb.melonScatterTimer,b.melonScatterTimer);assert.equal(rb.boomerangTurnX,b.boomerangTurnX);assert.equal(rb.longBoomerang,true);
 for(let i=0;i<100&&!b.boomerangReturn;i++)step(s,1);
 assert.ok(b.boomerangReturn);
 const oldIds=new Set(s.bullets.map(q=>q.melonRingId));step(s,8);
 assert.ok(s.bullets.some(q=>q.melonDartRound&&!oldIds.has(q.melonRingId)));
});

test('R2-45 ultimate melon rounds use the original melon pult direct and splash damage, including old in-flight saves',()=>{
 const {s,p,B}=fixture(newTravel('classic-survival'),ULT);enemy(s,2,B.x+B.w-8);
 step(s,1);p.fireTimer=999;step(s,3);
 const round=s.bullets.find(q=>q.melonDartRound&&Math.abs(q.vy)<1e-8&&q.speed>0);assert.ok(round);
 s.grid[2][1]=null;s.bullets=[round];s.zombies=[];
 const primary=enemy(s,2,round.x+round.speed*.05),near=enemy(s,2,primary.x+75),far=enemy(s,2,primary.x+160);
 const melon=getPlant('melon');const old=makeSnapshot(s);old.state.bullets[0].damage=80;delete old.state.bullets[0].splash;
 // Existing R2-44 saved bullets are normalized on restore.
 const resumed=restoreSnapshot(old),restoredRound=resumed.bullets[0];
 assert.equal(restoredRound.damage,melon.damage);assert.deepEqual(restoredRound.splash,melon.splash);
 step(s,1);
 assert.equal(primary.hp,100000-melon.damage-melon.splash.damage);
 assert.equal(near.hp,100000-melon.splash.damage);
 assert.equal(far.hp,100000);
 assert.equal(s.bullets.length,0);
});

test('R2-46 normal melon dart emits twenty splashing melon pult rounds on contact and upgrades old saved rounds',()=>{
 const {s,p,B}=fixture(newTravel('classic-survival'),'melon-dart'),source=enemy(s,2,B.x+3*B.cw);
 step(s,1);p.fireTimer=999;
 for(let i=0;i<40&&!s.bullets.some(q=>q.melonDartRound);i++)step(s,1);
 const rounds=s.bullets.filter(q=>q.melonDartRound),melon=getPlant('melon');
 assert.equal(rounds.length,20);assert.equal(source.hp,99980);
 assert.ok(rounds.every(q=>q.damage===melon.damage&&q.splash.damage===melon.splash.damage&&q.splash.radius===melon.splash.radius&&q.hit.has(source.id)));
 const round=rounds.find(q=>Math.abs(q.vy)<1e-8&&q.speed>0);assert.ok(round);
 s.grid[2][1]=null;s.bullets=[round];s.zombies=[];
 const primary=enemy(s,2,round.x+round.speed*.05),near=enemy(s,2,primary.x+75),far=enemy(s,2,primary.x+160);
 const old=makeSnapshot(s);old.state.bullets[0].damage=80;delete old.state.bullets[0].splash;
 const resumed=restoreSnapshot(old),rb=resumed.bullets[0];
 assert.equal(rb.damage,melon.damage);assert.deepEqual(rb.splash,melon.splash);
 step(s,1);assert.equal(primary.hp,100000-melon.damage-melon.splash.damage);
 assert.equal(near.hp,100000-melon.splash.damage);assert.equal(far.hp,100000);assert.equal(s.bullets.length,0);
});

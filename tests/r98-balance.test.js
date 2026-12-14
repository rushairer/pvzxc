import test from 'node:test';
import assert from 'node:assert/strict';
import {getPlant,createPlant} from '../src/model.js';
import {newGame,spawn,tick,boardFor,ZOMBIE_TYPES} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
test('R98 football zombie 10# body and 100# armor in actual spawn',()=>{
 const s=newGame();spawn(s,2,'football');const z=s.zombies[0];
 assert.equal(z.maxHp,2200);assert.equal(z.hp-z.armor,200);assert.equal(z.armor,2000);
 assert.equal(ZOMBIE_TYPES.football.speed,36);
 const r=restoreSnapshot(makeSnapshot(s));assert.equal(r.zombies[0].hp,2200);assert.equal(r.zombies[0].armor,2000);
});
test('R98 actual melon and cabbage attack payloads: 2# direct, melon 2# area',()=>{
 for(const id of ['melon','cabbage']){
  const s=newGame(),B=boardFor(s);s.spawnTimer=999;s.skyTimer=999;
  const p=s.grid[2][1]=createPlant(id);p.fireTimer=0;
  const x=B.x+B.cw*5;spawn(s,2,'garg',x);spawn(s,2,'garg',x+B.cw*.7);spawn(s,2,'garg',x+B.cw*2);
  for(const z of s.zombies)z.speed=z.baseSpeed=0;
  tick(s,.03);assert.equal(s.bullets.length,1);const b=s.bullets[0];assert.equal(b.damage,40);
  if(id==='melon')assert.deepEqual(b.splash,{damage:40,radius:1.1});else assert.equal(b.splash,undefined);
  assert.equal(getPlant(id).damage,40);
  const restored=restoreSnapshot(makeSnapshot(s));assert.equal(restored.bullets[0].damage,40);
  for(const z of restored.zombies)z.speed=z.baseSpeed=0;
  for(let i=0;i<100&&restored.bullets.length;i++)tick(restored,.03);
  assert.deepEqual(restored.zombies.map(z=>z.hp),id==='melon'?[2920,2960,3000]:[2960,3000,3000]);
 }
});

test('R99 player-facing catalog uses actual damage numbers',()=>{
 for(const id of ['melon','cabbage']){
  const spec=getPlant(id);assert.equal(spec.damage,40);
  assert.match(spec.desc,/40/);
  assert.doesNotMatch(spec.desc,/\d\s*#|豌豆伤害血量计算法/);
 }
 assert.match(getPlant('melon').desc,/合计80/);
});

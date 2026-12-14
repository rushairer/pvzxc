import test from 'node:test';
import assert from 'node:assert/strict';
import {getPlant,createPlant} from '../src/model.js';
import {newGame,spawn,tick,boardFor,ZOMBIE_TYPES,fireCherryEmperorRing} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
test('R97 requested zombie body and armor totals in real spawned units',()=>{
 const s=newGame();
 for(const [type,hp,armor] of [['normal',200,0],['cone',400,200],['bucket',600,400],['garg',3000,0]]){
  spawn(s,2,type);const z=s.zombies.at(-1);
  assert.equal(z.hp,hp);assert.equal(z.maxHp,hp);assert.equal(z.armor,armor);
  assert.equal(ZOMBIE_TYPES[type].hp,hp);
 }
 assert.deepEqual(restoreSnapshot(makeSnapshot(s)).zombies.map(z=>[z.type,z.hp,z.armor]),s.zombies.map(z=>[z.type,z.hp,z.armor]));
});
test('R97 standard pea stays 20, ordinary cherry family shares 80, super cherry 200+200 and inherited multiplier stays 2.5',()=>{
 assert.equal(getPlant('pea').damage,20);
 for(const id of ['cherry-shooter','cherry-repeater','cherry-three','cherry-fivepeater','cherry-split','cherry-gatling'])assert.equal(getPlant(id).damage,80,id);
 for(const id of ['super-cherry','ultimate-cherry-shooter','xc-ultimate-cherry','xc-ultimate-cherry-gatling']){
  const p=getPlant(id),d=id.startsWith('xc-')?500:200;assert.equal(p.damage,d);assert.deepEqual(p.splash,{damage:d,radius:1});
 }
 assert.equal(getPlant('xc-final-cherry').damage,1800);assert.equal(getPlant('xc-end-cherry').damage,2000);
 const s=newGame();fireCherryEmperorRing(s,2,800,440);assert.equal(s.bullets.length,20);assert.ok(s.bullets.every(b=>b.damage===200&&b.splash.damage===200));
});
test('R97 actual super cherry collision stacks direct and area on primary; nearby enemy only receives area',()=>{
 const s=newGame(),B=boardFor(s);s.spawnTimer=1e6;s.skyTimer=1e6;const p=s.grid[2][1]=createPlant('super-cherry');p.fireTimer=0;
 const x=B.x+B.cw*5;spawn(s,2,'garg',x);spawn(s,2,'garg',x+B.cw*.65);spawn(s,2,'garg',x+B.cw*2);
 for(const z of s.zombies){z.speed=0;z.baseSpeed=0;}
 tick(s,.03);assert.equal(s.bullets.length,1);s.bullets[0].x=x-9;
 tick(s,.03);assert.deepEqual(s.zombies.map(z=>z.hp),[2600,2800,3000]);
});

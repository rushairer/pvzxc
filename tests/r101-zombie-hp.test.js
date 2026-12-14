import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,spawn,tick,boardFor,ZOMBIE_TYPES} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {createPlant} from '../src/model.js';
import {r18Pose} from '../src/zombie-art-r18.js';
const expected=[["pea-zombie",200,0],["iron-pea-zombie",1000,0],["iron-nut-zombie",3000,0],["cherry-nut-zombie",1000,0],["cherry-newspaper",200,400],["silver-box",2000,0],["gold-box",3000,0],["diamond-box",5000,0],["obsidian-garg",30000,30000],["obsidian-imp",600,0],["mecha-nut",1500,0],["ultimate-mecha-nut",300000,0],["football-general",50000,0],["black-football-nut",5000,0]];
test('R101 confirmed body and armor values of 14 special zombies survive save',()=>{
 const s=newGame();
 for(const [id,body,armor] of expected){const spec=ZOMBIE_TYPES[id];assert.equal(spec.hp,body+armor,id);assert.equal(spec.armor||0,armor,id);spawn(s,0,id,1200);const z=s.zombies.at(-1);assert.equal(z.hp,body+armor,id);assert.equal(z.maxHp,body+armor,id);assert.equal(z.armor,armor,id);}
 const r=restoreSnapshot(makeSnapshot(s));assert.deepEqual(r.zombies.map(z=>[z.type,z.hp,z.armor,z.bodyShellArt]),s.zombies.map(z=>[z.type,z.hp,z.armor,z.bodyShellArt]));
 assert.equal(ZOMBIE_TYPES.zomboss.hp,2000000);
});
test('R101 actual body-health nested chain keeps one layer per lethal impact; mower clears all layers',()=>{
 const s=newGame(),B=boardFor(s);s.spawnTimer=999;s.skyTimer=999;const x=B.x+B.cw*5;
 spawn(s,2,'diamond-box',x);
 for(const [id,next,hp] of [['diamond-box','gold-box',3000],['gold-box','silver-box',2000],['silver-box','cone',400]]){
  const z=s.zombies[0];assert.equal(z.type,id);assert.equal(z.armor,0);z.speed=z.baseSpeed=0;
  s.bullets.push({x:x-9,originX:x-9,y:z.y-24,row:2,damage:10000,speed:325,life:5,icon:'pea',hit:new Set(),torchCells:new Set()});
  tick(s,.03);assert.equal(s.zombies.length,1);assert.equal(s.zombies[0].type,next);assert.equal(s.zombies[0].hp,hp);
 }
 const m=newGame();m.spawnTimer=999;spawn(m,2,'diamond-box',B.x-35);tick(m,.03);assert.equal(m.zombies.length,0);
});
test('R101 non-detachable shell retains existing visual shape, without adding combat armor',()=>{
 const s=newGame();
 for(const id of ['iron-nut-zombie','cherry-nut-zombie','silver-box','gold-box','diamond-box']){spawn(s,0,id,1200);const z=s.zombies.at(-1);assert.equal(z.armor,0);assert.ok(r18Pose(z).armor>0);const saved=restoreSnapshot(makeSnapshot(s)).zombies.at(-1);assert.equal(saved.armor,0);assert.equal(r18Pose(saved).armor,r18Pose(z).armor);}
});
test('R101 armorless general grows and converts plants without inventing extra armor',()=>{
 const s=newGame(),B=boardFor(s);s.spawnTimer=999;spawn(s,0,'football-general',B.x+4.5*B.cw);
 const z=s.zombies[0];z.speed=z.baseSpeed=0;z.hp=49000;z.leaderClock=2.99;s.grid[0][4]=createPlant('pea');tick(s,.05);
 assert.equal(z.attack,400);assert.equal(z.armor,0);assert.equal(z.hp,49000);assert.ok(s.zombies.some(q=>q.type==='black-football-nut'&&q.hp===5000&&q.armor===0));
});

test('R102 Zomboss spawns at two million body HP and restores exactly without altering attack or armor',()=>{const s=newGame();spawn(s,0,'zomboss',1200);const z=s.zombies[0];assert.equal(z.hp,2000000);assert.equal(z.maxHp,2000000);assert.equal(z.armor,0);assert.equal(z.attack,750);assert.equal(z.period,2);z.hp-=12345;const q=restoreSnapshot(makeSnapshot(s)).zombies[0];assert.equal(q.hp,1987655);assert.equal(q.maxHp,2000000);assert.equal(q.armor,0);});

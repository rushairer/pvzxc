import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,plantHere,spawn,tick,BOARD} from '../src/engine.js';
import {getPlant,recipeFor,costFor} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {REFERENCE_FUSION_IDS} from '../src/reference-fusion-art.js';
function quiet(s){s.spawnTimer=s.skyTimer=1e7;s.sun=10000;}
test('four sequential pea cards fuse to one canonical Gatling, and both paths work',()=>{
 const s=newGame();quiet(s);
 for(const id of ['pea','repeater','split-pea','gatling-pea']){s.cooldowns.pea=0;assert.ok(plantHere(s,2,1,'pea'));assert.equal(s.grid[2][1].id,id);}
 assert.equal(recipeFor('split-pea','pea').id,'gatling-pea');assert.equal(recipeFor('pea','split-pea').id,'gatling-pea');assert.equal(recipeFor('repeater','repeater').id,'gatling-pea');assert.equal(costFor('gatling-pea'),400);assert.equal(getPlant('gatling-pea').cooldown,7.5);
});
test('split pea launches one forward and two returning peas, survives left edge and save',()=>{
 const s=newGame();quiet(s);
 for(let i=0;i<3;i++){s.cooldowns.pea=0;assert.ok(plantHere(s,2,1,'pea'));}
 spawn(s,2,'normal',1000);const z=s.zombies[0];z.hp=z.maxHp=1000;z.speed=z.baseSpeed=0;
 for(let i=0;i<14;i++)tick(s,.05);
 assert.equal(s.bullets.length,3);assert.equal(s.bullets.filter(b=>b.speed<0&&b.reboundLeft).length,2);
 const saved=restoreSnapshot(makeSnapshot(s));quiet(saved);
 // Track a returning pea through its actual simulated reflection.
 for(let i=0;i<45;i++)tick(saved,.05);
 assert.ok(saved.bullets.some(b=>b.reflectedPea&&b.speed>0&&b.x>=12));
 for(let i=0;i<80;i++)tick(saved,.05);
 assert.ok(saved.zombies[0].hp<=940);
});
test('all three exact fusion IDs route to independent art',()=>{
 for(const id of ['repeater','split-pea','gatling-pea'])assert.ok(REFERENCE_FUSION_IDS.includes(id));
});

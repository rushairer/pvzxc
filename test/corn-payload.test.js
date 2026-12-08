import test from 'node:test';
import assert from 'node:assert/strict';
import {cornPayload,newGame,spawn,tick,BOARD} from '../src/engine.js';
import {createPlant,getPlant} from '../src/model.js';
import {REFERENCE_FUSION_IDS} from '../src/reference-fusion-art.js';

test('kernel shot chooses a distinct payload once, with total damage 20 or 40',()=>{
 const spec=getPlant('kernel');
 assert.deepEqual(cornPayload(spec,20,()=>.249),{kind:'butter',damage:40,butterStun:4});
 assert.deepEqual(cornPayload(spec,20,()=>.25),{kind:'corn-kernel',damage:20,butterStun:0});
 assert.equal(cornPayload(getPlant('pea'),20,()=>0),null);
});
test('existing corn-melon has distinct payloads and dedicated artwork; its balance is preserved',()=>{
 const spec=getPlant('melon-kernel');
 assert.equal(cornPayload(spec,spec.damage,()=>0).kind,'butter-cob');
 assert.equal(cornPayload(spec,spec.damage,()=>1).kind,'corn-cob');
 assert.equal(cornPayload(spec,spec.damage,()=>0).damage,spec.damage+spec.butterDamage);
 assert.ok(REFERENCE_FUSION_IDS.includes(spec.id));
});
test('a launched butter shot stays butter when RNG changes before impact',()=>{
 const s=newGame();s.spawnTimer=100;s.skyTimer=100;
 const p=createPlant('kernel');p.fireTimer=0;s.grid[2][1]=p;
 spawn(s,2,'normal',BOARD.x+4*BOARD.cw);const z=s.zombies[0];z.speed=0;z.baseSpeed=0;
 const hp=z.hp,random=Math.random;
 try{
  Math.random=()=>0;
  tick(s,.01);
  assert.equal(s.bullets[0].projectileKind,'butter');
  assert.equal(s.bullets[0].damage,40);
  Math.random=()=>.99;
  for(let i=0;i<55&&s.bullets.length;i++)tick(s,.05);
  assert.equal(hp-z.hp,40);assert.ok(z.butter>0);assert.ok(!z.frozen);
 }finally{Math.random=random;}
});

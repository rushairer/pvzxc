import test from 'node:test';
import assert from 'node:assert/strict';
import {cornPayload,cornMelonSplash,newGame,spawn,tick,BOARD} from '../src/engine.js';
import {createPlant,getPlant} from '../src/model.js';
import {REFERENCE_FUSION_IDS} from '../src/reference-fusion-art.js';

test('kernel shot chooses a distinct payload once, with total damage 20 or 40',()=>{
 const spec=getPlant('kernel');
 assert.deepEqual(cornPayload(spec,20,()=>.249),{kind:'butter',damage:40,butterStun:4});
 assert.deepEqual(cornPayload(spec,20,()=>.25),{kind:'corn-kernel',damage:20,butterStun:0});
 assert.equal(cornPayload(getPlant('pea'),20,()=>0),null);
});
test('existing corn-melon has distinct payloads and dedicated artwork; its reference damage is explicit',()=>{
 const spec=getPlant('melon-kernel');
 assert.equal(cornPayload(spec,spec.damage,()=>0).kind,'butter-cob');
 assert.equal(cornPayload(spec,spec.damage,()=>1).kind,'corn-cob');
 assert.equal(cornPayload(spec,spec.damage,()=>0).damage,160);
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

test('corn melon uses 140/160 damage and 25 percent butter',()=>{
 const p=getPlant('melon-kernel');
 assert.equal(p.interval,3);
 assert.equal(cornPayload(p,p.damage,()=>.25).damage,140);
 assert.equal(cornPayload(p,p.damage,()=>.249).damage,160);
});
test('corn melon splash excludes direct victim, applies group stun and respects immunity',()=>{
 const s=newGame(),x=700,y=BOARD.y+2.55*BOARD.ch;
 spawn(s,2,'normal',x);spawn(s,2,'normal',x+70);spawn(s,2,'normal',x+80);spawn(s,2,'zomboni',x+90);spawn(s,4,'normal',x);
 const [main,a,b,car,far]=s.zombies;const hp=main.hp,other=a.hp;
 cornMelonSplash(s,{damage:160,projectileKind:'butter-cob'},x,y,main);
 assert.equal(main.hp,hp);assert.equal(a.butter,4/3);assert.equal(b.butter,4/3);assert.ok(!car.butter);assert.ok(!far.butter);
 assert.ok(Math.abs(other-a.hp-160/9)<1e-8);
});
test('eight secondary targets receive half-second silent butter',()=>{
 const s=newGame(),x=700,y=BOARD.y+2.55*BOARD.ch;
 for(let i=0;i<9;i++)spawn(s,2,'normal',x+i);
 cornMelonSplash(s,{damage:160,projectileKind:'butter-cob'},x,y,s.zombies[0]);
 assert.ok(s.zombies.slice(1).every(z=>z.butter===.5&&z.butterSilent));
});

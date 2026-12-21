import test from 'node:test';
import assert from 'node:assert/strict';
import {newSandbox,spawn,tick,boardFor,activatePlant} from '../src/engine.js';
import {createPlant,getPlant,recipeFor} from '../src/model.js';
import {THUNDER_MUSHROOM,THUNDERSTORM_MUSHROOM,THUNDER_SHATTER} from '../src/r2-3-combat.js';
import {isMysteryPlant} from '../src/r88-mystery.js';

test('boomerang umbrella is a 1000 HP ordinary fusion of boomerang shooter and leaf umbrella',()=>{
 const spec=recipeFor('boomerang-shooter','umbrella');assert.equal(spec.id,'boomerang-umbrella');assert.equal(spec.hp,1000);assert.equal(spec.protectiveUmbrella,true);assert.equal(spec.ultimate,false);
});

test('thunder mushroom and thunderstorm mushroom retain manual activation and correct ring counts',()=>{
 const a=recipeFor('doom-thunder','electric-pea'),b=recipeFor(THUNDER_MUSHROOM,'lightning-reed');
 assert.equal(a.id,THUNDER_MUSHROOM);assert.equal(a.manualThunderRing,true);assert.equal(a.ringCount,20);assert.equal(a.ringRounds,3);assert.equal(a.ultimate,true);
 assert.equal(b.id,THUNDERSTORM_MUSHROOM);assert.equal(b.ringCount,40);assert.equal(b.ringRounds,5);assert.equal(b.ultimate,true);
});

test('manual thunder mushroom emits three 20-way electric rings',()=>{
 const s=newSandbox('lab',{map:'day',deckIds:[THUNDER_MUSHROOM]});const p=createPlant(THUNDER_MUSHROOM);s.grid[2][2]=p;
 assert.equal(activatePlant(s,2,2),true);assert.equal(s.bullets.filter(b=>b.electricRing).length,60);
 assert.deepEqual([...new Set(s.bullets.filter(b=>b.electricRing).map(b=>b.delay))].sort((a,b)=>a-b),[0,.22,.44]);
});

test('thunderstorm mushroom emits five 40-way electric rings',()=>{
 const s=newSandbox('lab',{map:'day',deckIds:[THUNDERSTORM_MUSHROOM]});const p=createPlant(THUNDERSTORM_MUSHROOM);s.grid[2][2]=p;
 assert.equal(activatePlant(s,2,2),true);assert.equal(s.bullets.filter(b=>b.electricRing).length,200);
 assert.deepEqual([...new Set(s.bullets.filter(b=>b.electricRing).map(b=>b.delay))].sort((a,b)=>a-b),[0,.22,.44,.66,.88]);
});

test('thunder god shatter is mystery and ultimate with six-shot gatling cadence',()=>{
 const spec=recipeFor(THUNDERSTORM_MUSHROOM,'shatter-ice-pea');assert.equal(spec.id,THUNDER_SHATTER);assert.equal(spec.damage,100);assert.equal(spec.interval,1.5);assert.equal(spec.burstShots,6);assert.equal(spec.pierce,true);assert.equal(spec.thunderShatter,true);assert.equal(spec.mystery,true);assert.equal(spec.ultimate,true);assert.equal(isMysteryPlant(spec.id),true);
});

test('boomerang umbrella automatically launches a forward-and-return protective boomerang',()=>{
 const s=newSandbox('lab',{map:'day',deckIds:['boomerang-umbrella']});const B=boardFor(s),p=createPlant('boomerang-umbrella');p.fireTimer=0;s.grid[1][2]=p;
 tick(s,.05);const b=s.bullets.find(q=>q.protectionBoomerang);assert.ok(b);assert.equal(b.boomerang,true);assert.equal(b.boomerangReturn,false);
});

test('a successful umbrella guard blocks a hostile projectile and launches a 20-way protection ring',()=>{
 const s=newSandbox('lab',{map:'day',deckIds:['boomerang-umbrella','wall']});const B=boardFor(s),guard=createPlant('boomerang-umbrella'),wall=createPlant('wall');s.grid[2][2]=guard;s.grid[2][3]=wall;
 const x=B.x+(3.5)*B.cw;s.bullets.push({hostile:true,row:2,x:x+10,y:B.y+2.55*B.ch,speed:-325,damage:80,life:2,hit:new Set(),cherry:false});
 tick(s,.05);assert.equal(wall.hp,wall.maxHp);assert.equal(s.bullets.filter(b=>b.protectionRay).length,20);
});

test('thunder god shatter fires six penetrating thunder-shatter rounds per gatling burst',()=>{
 const s=newSandbox('lab',{map:'day',deckIds:[THUNDER_SHATTER]});const B=boardFor(s),p=createPlant(THUNDER_SHATTER);p.fireTimer=0;s.grid[2][1]=p;
 spawn(s,2,'normal',B.x+3.8*B.cw);const z=s.zombies.at(-1);Object.assign(z,{hp:10000,maxHp:10000,speed:0,baseSpeed:0,attack:0});
 // 大哥大招有 3% 随机触发，会改为倾泻弹幕；固定随机数只验证普通六连发。
 const origRandom=Math.random;Math.random=()=>.5;
 try{tick(s,.01);for(let i=0;i<12;i++)tick(s,.05);}finally{Math.random=origRandom;}
 const shots=s.bullets.filter(b=>b.r23Kind==='thunder-shatter');assert.equal(shots.length,6);assert.ok(shots.every(b=>b.through&&b.damage===100&&b.artPlantId==='electric-pea'));
});

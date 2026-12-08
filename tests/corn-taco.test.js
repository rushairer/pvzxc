import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,spawn,tick,BOARD,cornPayload,bounceCornRoll,plantHere} from '../src/engine.js';
import {getPlant,recipeFor,costFor} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {drawCornPayload} from '../src/render.js';
import {drawReferenceFusion} from '../src/reference-fusion-art.js';
const spec=getPlant('corn-taco');
function fixture(kind='corn-roll'){
 const s=newGame();s.spawnTimer=s.skyTimer=1e7;
 for(const x of [650,730,810,890]){spawn(s,2,'normal',x);const z=s.zombies.at(-1);z.hp=z.maxHp=1000;z.speed=z.baseSpeed=0;}
 const y=BOARD.y+2.55*BOARD.ch-24;
 const b={x:650,y,row:2,originX:550,originY:y,lobTargetX:650,lob:true,lobDuration:1,lobElapsed:.95,lobHeight:40,life:4.6,speed:100,icon:'corn-taco',projectileKind:kind,damage:kind==='butter-roll'?60:40,selectedButterStun:kind==='butter-roll'?4:0,bouncesLeft:2,hit:new Set(),torchCells:new Set(),range:Infinity};
 s.bullets.push(b);return s;
}
function step(s,n){for(let i=0;i<n;i++)tick(s,.05);}
test('verified taco recipe, cost and launch-time payload identity',()=>{
 assert.equal(recipeFor('cabbage','kernel').id,spec.id);assert.equal(recipeFor('kernel','cabbage').id,spec.id);
 assert.equal(costFor(spec.id),200);assert.equal(spec.cooldown,7.5);assert.equal(spec.interval,3);
 assert.deepEqual(cornPayload(spec,40,()=>.25),{kind:'corn-roll',damage:40,butterStun:0});
 assert.deepEqual(cornPayload(spec,40,()=>.249),{kind:'butter-roll',damage:60,butterStun:4});
 const s=newGame(['corn-taco','pea','sun','wall','potato','cherry','chomper','cabbage','kernel','melon']);
 s.sun=1000;assert.equal(plantHere(s,2,1,'corn-taco'),true);
 spawn(s,2,'normal',650);s.spawnTimer=s.skyTimer=1e7;step(s,14);
 assert.equal(s.bullets[0].bouncesLeft,2);
});
test('a roll hits at most three distinct zombies with two visible hops',()=>{
 const s=fixture();tick(s,.05);assert.equal(s.bullets[0].bouncesLeft,1);
 assert.equal(s.zombies[0].hp,960);assert.equal(s.zombies[1].hp,1000);
 step(s,2);assert.ok(s.bullets[0].y<s.bullets[0].originY);
 step(s,30);assert.deepEqual(s.zombies.map(z=>z.hp),[960,960,960,1000]);assert.equal(s.bullets.length,0);
});
test('bounce search excludes left, other row, air, prior hit and beyond 1.11 cells',()=>{
 const s=fixture(),b=s.bullets[0],first=s.zombies[0];b.hit.add(first.id);
 s.zombies[1].airborne=true;s.zombies[2].x=first.x+1.11*BOARD.cw+1;s.zombies[3].row=1;
 spawn(s,2,'normal',first.x-10);assert.equal(bounceCornRoll(s,b,first),false);assert.equal(b.bouncesLeft,2);
});
test('butter roll retains damage and control for each hop and vehicle immunity',()=>{
 const s=fixture('butter-roll');s.zombies[1].type='zomboni';step(s,16);
 assert.deepEqual(s.zombies.map(z=>z.hp),[940,940,940,1000]);
 assert.ok(s.zombies[0].butter>0);assert.equal(s.zombies[1].butter||0,0);assert.ok(s.zombies[2].butter>0);
});
test('mid-hop save restores remaining bounces and hit history without rerolling',()=>{
 const s=fixture('butter-roll');tick(s,.05);
 const r=restoreSnapshot(makeSnapshot(s));assert.equal(r.bullets[0].bouncesLeft,1);assert.equal(r.bullets[0].projectileKind,'butter-roll');
 assert.equal(r.bullets[0].hit.size,1);step(r,30);
 assert.deepEqual(r.zombies.map(z=>z.hp),[940,940,940,1000]);
});
test('independent plant and roll vector paths render without assets',()=>{
 const calls=[];let depth=0;const c=new Proxy({}, {get(o,k){if(k==='save')return()=>depth++;if(k==='restore')return()=>depth--;if(k==='createRadialGradient')return()=>({addColorStop(){}});if(k==='drawImage')return()=>assert.fail('unexpected image');return (...a)=>calls.push([k,...a]);},set(){return true;}});
 assert.ok(drawReferenceFusion(c,{id:'corn-taco',attackFx:.1},1));assert.equal(depth,0);
 calls.length=0;assert.ok(drawCornPayload(c,'corn-roll'));const ordinary=JSON.stringify(calls);calls.length=0;
 assert.ok(drawCornPayload(c,'butter-roll'));assert.notEqual(JSON.stringify(calls),ordinary);assert.equal(depth,0);
});

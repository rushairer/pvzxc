import test from 'node:test';import assert from 'node:assert/strict';
import {newAdventure,newTravel,newGame,applyFertilizer,plantHere,setTool,tick,spawn,ZOMBIE_TYPES} from '../src/engine.js';
import {ADVENTURE_THIRTEEN,ADVENTURE_FOURTEEN,adventureEnemy} from '../src/levels.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {getPlant,createPlant} from '../src/model.js';
import {drawDoomGatling,doomGatlingPose,drawDoomShell} from '../src/doom-art.js';
test('new black-night levels use documented map, enemy pools and unlocks',()=>{
 for(const l of [ADVENTURE_THIRTEEN,ADVENTURE_FOURTEEN]){
  const s=newAdventure(l.id);assert.equal(s.sun,150);assert.equal(l.flags,2);assert.equal(l.map,'night');
  assert.ok(l.deckIds.every(id=>getPlant(id)));assert.ok(l.enemies.every(id=>ZOMBIE_TYPES[id]));
  assert.deepEqual(new Set(Array.from({length:l.spawnCount},(_,i)=>adventureEnemy(l,i))),new Set(l.enemies));
  assert.equal(restoreSnapshot(makeSnapshot(s)).levelId,l.id);
 }
 assert.equal(ADVENTURE_THIRTEEN.reward,'scaredy');assert.equal(ADVENTURE_FOURTEEN.reward,'ice-shroom');
});
test('fertilizer tutorial upgrades wall, restores damaged chomper nut, saves between stages',()=>{
 let s=newAdventure('adventure-13');assert.equal(s.fertilizerCount,1);assert.equal(s.grid[2][2].id,'wall');assert.ok(setTool(s,'fertilizer'));
 const before=s.sun;assert.equal(applyFertilizer(s,0,0),false);assert.equal(s.fertilizerCount,1);
 assert.equal(plantHere(s,2,2,'pea'),false);assert.ok(applyFertilizer(s,2,2));assert.equal(s.grid[2][2].id,'tallnut');
 assert.equal(s.tutorialStep,1);assert.equal(s.grid[2][3].hp,1);assert.equal(s.fertilizerCount,1);
 s=restoreSnapshot(makeSnapshot(s));assert.equal(s.grid[2][3].hp,1);assert.ok(applyFertilizer(s,2,3));
 assert.equal(s.grid[2][3].hp,s.grid[2][3].maxHp);assert.equal(s.tutorialStep,3);assert.equal(s.fertilizerCount,0);assert.equal(s.sun,before);
});
test('fertilizer is limited to later adventure, pauses with the battle and preserves the generation timer',()=>{
 const old=newGame();old.grid[0][0]=createPlant('wall');old.fertilizerCount=1;assert.equal(applyFertilizer(old,0,0),false);
 let s=newAdventure('adventure-14');s.fertilizerTimer=.08;s.spawnTimer=50;tick(s,.05);
 s=restoreSnapshot(makeSnapshot(s));assert.ok(s.fertilizerTimer>0&&s.fertilizerTimer<.04);
 s.paused=true;tick(s,.05);assert.equal(s.fertilizerCount,0);s.paused=false;tick(s,.05);assert.equal(s.fertilizerCount,1);
 s.grid[1][1]=createPlant('chomper');s.grid[1][1].digestTimer=20;s.grid[1][1].hp=20;assert.ok(applyFertilizer(s,1,1));assert.equal(s.grid[1][1].digestTimer,0);assert.equal(s.grid[1][1].hp,s.grid[1][1].maxHp);
});
test('large doom bullet applies 3600 direct-plus-area and 1800 to a nearby enemy',()=>{
 const s=newTravel();s.spawnTimer=50;spawn(s,2,'garg',900);spawn(s,3,'garg',900);spawn(s,0,'garg',1400);
 for(const z of s.zombies){z.hp=z.maxHp=10000;z.speed=0;}
 const z=s.zombies[0];s.bullets.push({x:z.x-8,originX:z.x-8,y:z.y-24,row:z.row,speed:325,damage:1800,life:5,visualKind:'doom-large',icon:'pea',range:Infinity,hit:new Set(),torchCells:new Set(),splash:{damage:1800,radius:2.96}});
 tick(s,.05);assert.equal(s.zombies[0].hp,6400);assert.equal(s.zombies[1].hp,8200);assert.equal(s.zombies[2].hp,10000);
});
test('new independent doom artwork is not an ingredient composite and articulates barrel recoil',()=>{
 function rec(){let depth=0;const calls=[];const c=new Proxy({save(){depth++},restore(){depth--},createRadialGradient(){return {addColorStop(){}}}}, {get(o,k){if(k in o)return o[k];return (...a)=>calls.push([k,...a]);},set(o,k,v){o[k]=v;return true;}});return {c,calls,depth:()=>depth};}
 const a=rec(),b=rec(),p=createPlant('doom-gatling');assert.ok(drawDoomGatling(a.c,p,1));assert.ok(drawDoomGatling(b.c,{...p,attackFx:.36},1));assert.equal(a.depth(),0);assert.equal(b.depth(),0);assert.notDeepEqual(a.calls,b.calls);
 assert.equal(doomGatlingPose({...p,attackFx:.36}).kick,1);assert.equal(doomGatlingPose({...p,attackFx:.36},0,true).kick,0);
 assert.equal(drawDoomGatling(a.c,{id:'star-emperor'}),false);assert.ok(a.calls.some(x=>x[0]==='bezierCurveTo'));drawDoomShell(a.c,{x:0,y:0,visualKind:'doom-large'});assert.equal(a.depth(),0);
});

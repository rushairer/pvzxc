import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,newAdventure,newTravel,plantHere,canPlantHere,tick,nextSurvivalRound,boardFor} from '../src/engine.js';
import {getPlant,costFor,createPlant} from '../src/model.js';
import {SPECIAL_SEEDS,SPECIAL_SLOT,specialSeedId,specialSeedAtPoint,cycleSpecialSeed} from '../src/deck.js';
import {ADVENTURE_LEVELS,TRAVEL_LEVELS} from '../src/levels.js';
import {CLASSIC_BRANCHES,classicRoundList} from '../src/classic-travel.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {drawR51Plant} from '../src/r51-art.js';
import {drawR52Plant} from '../src/r52-art.js';

test('R66 all campaign modes and old endless have one auxiliary slot outside the ordinary deck',()=>{
 const modes=[newGame(),...ADVENTURE_LEVELS.map(l=>newAdventure(l.id)),...TRAVEL_LEVELS.map(l=>newTravel(l.id)),...CLASSIC_BRANCHES.map(b=>newTravel(classicRoundList(b.id)[0].id))];
 assert.deepEqual(SPECIAL_SEEDS,['flowerpot','lilypad','umbrella','blover','plantern','gravebuster','fusion-potato']);
 for(const id of SPECIAL_SEEDS)assert.ok(getPlant(id),id);
 for(const s of modes){const ordinary=s.decks.map(p=>p.id);assert.equal(s.specialSeed,'flowerpot');assert.equal(s.specialCooldown,0);for(const id of [...SPECIAL_SEEDS.slice(1),SPECIAL_SEEDS[0]])assert.equal(cycleSpecialSeed(s),id);assert.deepEqual(s.decks.map(p=>p.id),ordinary);}
 assert.ok(specialSeedAtPoint(SPECIAL_SLOT.x+20,SPECIAL_SLOT.y+20));assert.ok(!specialSeedAtPoint(219,83));assert.equal(specialSeedId('pea'),'flowerpot');
});
test('R66 special slot charges exactly twice the catalog price; ordinary copies keep normal cost and independent cooldown',()=>{
 const s=newTravel('classic-survival',['umbrella','pea','wall','flowerpot','lilypad']);s.sun=5000;s.specialSeed='umbrella';
 const ordinary=s.decks.map(p=>p.id),price=costFor('umbrella'),before=s.sun;
 assert.ok(canPlantHere(s,0,0,'umbrella',{special:true}));assert.equal(s.sun,before);assert.equal(s.specialCooldown,0);assert.equal(s.grid[0][0],null);
 assert.ok(plantHere(s,0,0,'umbrella',{special:true}));assert.equal(s.sun,before-price*2);assert.ok(s.specialCooldown>0);assert.equal(s.cooldowns.umbrella||0,0);
 assert.ok(plantHere(s,0,1,'umbrella'));assert.equal(s.sun,before-price*3);assert.ok(s.cooldowns.umbrella>0);
 const cd=s.specialCooldown;assert.equal(cycleSpecialSeed(s),'blover');assert.equal(s.specialCooldown,cd);assert.equal(plantHere(s,0,2,'blover',{special:true}),false);
 assert.deepEqual(s.decks.map(p=>p.id),ordinary);
 s.specialCooldown=0;s.sun=costFor('blover')*2-1;assert.equal(plantHere(s,0,2,'blover',{special:true}),false);
 assert.equal(plantHere(s,0,2,'pea',{special:true}),false);assert.equal(s.grid[0][2],null);
});
test('R66 special slot obeys pool/roof restrictions, ordinary cards do not consume the slot, and conveyor remains free',()=>{
 const pool=newAdventure('adventure-27');pool.sun=500;pool.specialSeed='lilypad';const deck=pool.decks.map(p=>p.id);
 assert.equal(plantHere(pool,0,0,'lilypad',{special:true}),false);
 assert.ok(plantHere(pool,2,0,'lilypad',{special:true}));assert.equal(pool.sun,500-2*costFor('lilypad'));assert.deepEqual(pool.decks.map(p=>p.id),deck);
 const roof=newAdventure('adventure-45');roof.sun=500;roof.specialSeed='flowerpot';const original=roof.decks.length;
 assert.ok(plantHere(roof,0,0,'flowerpot',{special:true}));assert.equal(roof.sun,450);assert.equal(roof.decks.length,original);
 assert.ok(plantHere(roof,0,1,'flowerpot'));assert.equal(roof.sun,450);assert.equal(roof.decks.length,original-1);
 const old=roof.specialCooldown;roof.specialSeed='umbrella';assert.equal(plantHere(roof,0,2,'umbrella',{special:true}),false);assert.equal(roof.specialCooldown,old);
 const fog=newAdventure('adventure-36');fog.skyTimer=0;fog.spawnTimer=999;fog.autoCollectSun=true;for(let i=0;i<20;i++)tick(fog,.05);assert.ok(fog.sun>0,'paid auxiliary slot has a source of sun in conveyor levels');
});
test('R66 save migration, classic next round and 临时补种 preserve the same slot state',()=>{
 const s=newTravel('classic-survival-3',['pea','umbrella','lilypad','flowerpot','wall']);s.sun=1000;s.specialSeed='umbrella';s.specialCooldown=4;s.classic.traits=['临时补种'];
 assert.ok(plantHere(s,0,0,'umbrella',{special:true}));assert.equal(s.sun,1000-4*costFor('umbrella'));assert.equal(s.specialCooldown,4);
 const snap=makeSnapshot(s),r=restoreSnapshot(snap);assert.equal(r.specialSeed,'umbrella');assert.equal(r.specialCooldown,4);assert.deepEqual(r.decks.map(p=>p.id),s.decks.map(p=>p.id));
 const legacy=makeSnapshot(s);delete legacy.state.specialSeed;delete legacy.state.specialCooldown;assert.equal(restoreSnapshot(legacy).specialSeed,'flowerpot');assert.equal(restoreSnapshot(legacy).specialCooldown,0);
 r.phase='won';r.classic.settled=true;r.classic.offers=[];r.classic.enemyPending=0;const n=nextSurvivalRound(r);assert.equal(n.specialSeed,'umbrella');assert.equal(n.specialCooldown,4);
});
test('R66 both dedicated art functions draw and respond to attack/focus without mutating the plants',()=>{
 function render(draw,p){let depth=0,ops=[];const c=new Proxy({},{get(_,key){if(key==='save')return()=>{depth++;ops.push(['save']);};if(key==='restore')return()=>{depth--;ops.push(['restore']);};if(key==='createRadialGradient'||key==='createLinearGradient')return(...v)=>{ops.push([key,...v]);return{addColorStop(...a){ops.push(['stop',...a]);}};};return(...a)=>{ops.push([key,...a]);};},set(_,key,v){ops.push([key,v]);return true;}});assert.equal(draw(c,p,.3,false),true);assert.equal(depth,0);return JSON.stringify(ops);}
 for(const [draw,id] of [[drawR51Plant,'travel-magic-cattail'],[drawR52Plant,'travel-ice-pharos']]){const p=createPlant(id),before=structuredClone(p),a=render(draw,p);assert.deepEqual(p,before);assert.ok(a.length>1000);p.attackFx=.24;p.r52Focus=true;p.r52Energy=40;assert.notEqual(render(draw,p),a);}
});

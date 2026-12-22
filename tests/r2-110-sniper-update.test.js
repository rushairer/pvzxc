import test from 'node:test';
import assert from 'node:assert/strict';
import {getPlant,recipeFor} from '../src/model.js';
import {giantRecipe,giantSpec} from '../src/r82-giants.js';
import {isR110Art,drawR110Plant,drawR110Round} from '../src/r2-110-sniper-art.js';
import {newGame,plantHere} from '../src/engine.js';
import {createPlant} from '../src/model.js';

test('Newyan mushroom is a non-attacking three-plant fusion-potato result',()=>{
 const p=getPlant('newyan-shroom');
 assert.ok(p);
 assert.deepEqual(giantRecipe('puff','hongbo-shroom','puff')?.id,'newyan-shroom');
 assert.deepEqual(giantSpec('newyan-shroom')?.materials,['puff','hongbo-shroom','puff']);
 assert.equal(p.giant,false);
 assert.equal(p.damage,undefined);
 assert.equal(p.ultimate,false);
});

test('Newyan sniper preserves the ground-only lock and air-capable craterless blast',()=>{
 const p=recipeFor('sniper-pea','newyan-shroom');
 assert.equal(p?.id,'newyan-sniper');
 assert.equal(p.damage,0);
 assert.equal(p.interval,3);
 assert.equal(p.sniper,true);
 assert.equal(p.sniperGroundOnly,true);
 assert.equal(p.antiAir,false);
 assert.deepEqual(p.splash,{damage:3000,radius:3.7});
 assert.match(p.desc,/不留下坑洞/);
 assert.match(p.desc,/空中单位/);
});

test('ice, cherry and hypno sniper variants inherit the 500-damage sniper shot',()=>{
 const ice=recipeFor('sniper-pea','ice-shroom');
 const cherry=recipeFor('sniper-pea','cherry');
 const hypno=recipeFor('sniper-pea','hypno');
 for(const p of [ice,cherry,hypno]){
  assert.equal(p.damage,500);
  assert.equal(p.interval,3);
  assert.equal(p.sniper,true);
  assert.equal(p.antiAir,true);
 }
 assert.equal(ice.freezeHit,10);
 assert.deepEqual(cherry.splash,{damage:300,radius:1});
 assert.equal(hypno.charmOnKill,true);
});

test('sniper big brother fires two sniper rounds and keeps the original ultimate cadence',()=>{
 const p=recipeFor('super-gatling','sniper-pea');
 assert.equal(p?.id,'sniper-super-gatling');
 assert.equal(p.damage,500);
 assert.equal(p.shots,2);
 assert.equal(p.burstShots,2);
 assert.equal(p.brotherUltimate,true);
 assert.equal(p.brotherUltimateChance,.03);
 assert.equal(p.brotherUltimateDuration,5);
 assert.equal(p.brotherUltimateGap,.04);
 assert.equal(p.brotherUltimateShots,3);
});

test('double and machine big brothers scale ordinary and ultimate round counts',()=>{
 const twice=recipeFor('super-gatling','repeater');
 const four=recipeFor('double-super-gatling','gatling-pea');
 assert.equal(twice?.shots,12);
 assert.equal(twice?.burstShots,12);
 assert.equal(twice?.brotherUltimateShots,6);
 assert.equal(four?.shots,24);
 assert.equal(four?.burstShots,24);
 assert.equal(four?.brotherUltimateShots,12);
 assert.equal(twice?.brotherUltimateVariety,undefined);
 assert.equal(four?.brotherUltimateVariety,undefined);
});

test('five-line, Southwest and Newyan big brothers retain the agreed damage payloads',()=>{
 const five=recipeFor('three-super-gatling','fivepeater');
 const southwest=recipeFor('southwest-shroom','pea');
 const southwestDage=recipeFor('southwest-shooter','super-gatling');
 const newyanDage=recipeFor('southwest-super-gatling','newyan-shroom');
 assert.equal(five?.laneReach,2);
 assert.equal(southwest?.damage,0);
 assert.deepEqual(southwest?.splash,{damage:400,radius:3.7});
 assert.deepEqual(southwestDage?.splash,{damage:400,radius:3.7});
 assert.deepEqual(newyanDage?.splash,{damage:750,radius:3.7});
 assert.equal(newyanDage?.brotherUltimateDuration,5);
 assert.equal(newyanDage?.brotherUltimateGap,.04);
});

test('R2-110 plants have independent vector-art registrations',()=>{
 for(const id of ['newyan-shroom','newyan-sniper','ice-sniper','cherry-sniper','hypno-sniper',
  'sniper-super-gatling','double-super-gatling','machine-super-gatling','five-super-gatling',
  'southwest-shooter','southwest-super-gatling','newyan-super-gatling'])assert.equal(isR110Art(id),true,id);
});

test('fusion potato creates the non-giant Newyan mushroom card, which can fuse into Newyan sniper',()=>{
 const s=newGame();
 s.sun=5000;
 s.specialSeed='fusion-potato';
 s.grid[2][3]=createPlant('puff');
 s.grid[2][4]=createPlant('hongbo-shroom');
 s.grid[2][5]=createPlant('puff');
 assert.equal(plantHere(s,2,4,'fusion-potato',{special:true}),true);
 assert.equal(s.fusionCards['newyan-shroom'],1);
 assert.equal(plantHere(s,2,6,'newyan-shroom',{fusionCard:true}),true);
 assert.equal(s.grid[2][6]?.id,'newyan-shroom');
 s.decks.push(getPlant('sniper-pea'));
 assert.equal(plantHere(s,2,6,'sniper-pea'),true);
 assert.equal(s.grid[2][6]?.id,'newyan-sniper');
});

test('R2-110 vector art draws every new plant and each distinct sniper projectile without state mutation',()=>{
 let depth=0;const calls=[];
 const gradient=()=>({addColorStop(...a){calls.push(['stop',...a]);}});
 const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient:gradient,createLinearGradient:gradient},{
  get(o,k){return k in o?o[k]:(...a)=>calls.push([k,...a]);},
  set(o,k,v){o[k]=v;return true;}
 });
 for(const id of ['newyan-shroom','newyan-sniper','ice-sniper','cherry-sniper','hypno-sniper',
  'sniper-super-gatling','double-super-gatling','machine-super-gatling','five-super-gatling',
  'southwest-shooter','southwest-super-gatling','newyan-super-gatling']){
  const p=createPlant(id),before=structuredClone(p);
  assert.equal(drawR110Plant(c,p,.6,false),true,id);
  assert.deepEqual(p,before);
 }
 for(const kind of ['ice','cherry','hypno','newyan','southwest','sniper'])
  assert.equal(drawR110Round(c,{r110Kind:kind,x:12,y:14},.3),true,kind);
 assert.equal(depth,0);assert.ok(calls.length>300);
});

test('ice, cherry, hypno and standard sniper rounds have four distinct hand-drawn silhouettes',()=>{
 const signatures=[];
 for(const kind of ['ice','cherry','hypno','sniper']){
  const calls=[];let depth=0;
  const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient(){return {addColorStop(...a){calls.push(['stop',...a]);}};}},{
   get(o,k){return k in o?o[k]:(...a)=>calls.push([k,...a]);},
   set(o,k,v){calls.push(['set',k,v]);o[k]=v;return true;}
  });
  assert.equal(drawR110Round(c,{r110Kind:kind,x:30,y:40},.42),true,kind);
  assert.equal(depth,0);signatures.push(JSON.stringify(calls));
 }
 assert.equal(new Set(signatures).size,4);
});

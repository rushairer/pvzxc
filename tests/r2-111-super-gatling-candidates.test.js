import test from 'node:test';
import assert from 'node:assert/strict';
import {recipeFor,getPlant} from '../src/model.js';
import {DAGE_GATLING_RECIPES} from '../src/r2-73-dage-gatling.js';
import {R110_ART_IDS,isR110Art,drawR110Plant,drawR110Round} from '../src/r2-110-sniper-art.js';
import {newGame,plantHere,spawn,tick,boardFor} from '../src/engine.js';
import {createPlant} from '../src/model.js';

const IDS=['foldback-super-gatling','primal-super-gatling','solar-super-gatling','goo-super-gatling','shadow-super-gatling'];
test('five selected candidate Super Gatling fusions are unique, resolvable and use existing base plants',()=>{
 const expected=[
  ['super-gatling','foldback-shooter'],
  ['super-gatling','primal-pea'],
  ['super-gatling','solar-pea'],
  ['super-gatling','goo-pea'],
  ['super-gatling','shadow-pea']
 ];
 for(let i=0;i<IDS.length;i++){
  const p=recipeFor(...expected[i]);
  assert.equal(p?.id,IDS[i]);
  assert.ok(getPlant(expected[i][0]));
  assert.ok(getPlant(expected[i][1]));
  assert.equal(p.shots,6);
  assert.equal(p.burstShots,6);
  assert.equal(p.brotherUltimate,true);
  assert.equal(p.brotherUltimateDuration,5);
  assert.ok(p.name.includes('超级机枪射手'));
  assert.ok(!p.name.includes('大哥'));
 }
});
test('foldback, primal, solar, poison and shadow projectiles carry distinct source identities and payloads',()=>{
 const cases=[
  ['foldback-super-gatling',{projectilePlantId:'foldback-shooter',damage:20}],
  ['primal-super-gatling',{projectilePlantId:'primal-pea',damage:50}],
  ['solar-super-gatling',{projectilePlantId:'solar-pea',damage:30,hitSunEvery:1}],
  ['goo-super-gatling',{projectilePlantId:'goo-pea',damage:20,poison:5}],
  ['shadow-super-gatling',{projectilePlantId:'shadow-pea',damage:30,shadowLaser:true}]
 ];
 for(const [id,fields] of cases){const p=getPlant(id);for(const [k,v] of Object.entries(fields))assert.equal(p[k],v,id);}
});
test('shadow Super Gatling ultimate is configured as a radial 360-degree laser barrage',()=>{
 const p=getPlant('shadow-super-gatling');
 assert.equal(p.dageGatling,'shadow');
 assert.equal(p.shadowLaser,true);
 assert.equal(p.brotherUltimateDuration,5);
 assert.equal(p.brotherUltimateGap,.04);
});
test('five new plants have individual vector silhouettes and five unique projectile renderers',()=>{
 let depth=0;const calls=[];
 const g=()=>({addColorStop(...a){calls.push(['stop',...a]);}});
 const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient:g,createLinearGradient:g},{
  get(o,k){return k in o?o[k]:(...a)=>calls.push([k,...a]);},
  set(o,k,v){o[k]=v;return true;}
 });
 const portraits=new Set();
 for(const id of IDS){assert.ok(isR110Art(id));assert.ok(R110_ART_IDS.includes(id));const p=createPlant(id),before=structuredClone(p);assert.ok(drawR110Plant(c,p,.7,false));assert.deepEqual(p,before);portraits.add(JSON.stringify(calls.splice(0)));}
 assert.equal(portraits.size,5);
 for(const kind of ['foldback','primal','solar','goo','shadow'])assert.ok(drawR110Round(c,{r110Kind:kind,x:10,y:20},.3),kind);
 assert.equal(depth,0);
});
test('Super Cherry Super Gatling uses the existing cherry gatling plus cherry bomb and its full Super Cherry payload',()=>{const p=recipeFor('cherry-super-gatling','cherry');assert.equal(p?.id,'super-cherry-super-gatling');assert.equal(p.damage,300);assert.deepEqual(p.splash,{damage:300,radius:1});assert.equal(p.r110Kind,'super-cherry');assert.ok(isR110Art(p.id));});\ntest('five candidates remain separate from the seven existing Super Gatling fusions',()=>{
 assert.equal(DAGE_GATLING_RECIPES.length,7);
 for(const id of IDS)assert.ok(!DAGE_GATLING_RECIPES.some(p=>p.id===id));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {createPlant,getPlant,recipeForMode} from '../src/model.js';
import {newAdventure,newTravel,boardFor,spawn,tick} from '../src/engine.js';
import {drawR2_42Plant,R2_42_IDS} from '../src/r2-42-art.js';
import {artStatus} from '../src/art-audit.js';

function fixture(s,id){s.spawnTimer=999;s.skyTimer=999;const p=s.grid[2][1]=createPlant(id);p.fireTimer=0;return {s,p,B:boardFor(s)};}
function enemy(s,row,col){const B=boardFor(s);spawn(s,row,'normal',B.x+(col+.5)*B.cw);const z=s.zombies.at(-1);z.hp=z.maxHp=10000;z.speed=z.baseSpeed=z.attack=z.armor=0;return z;}
test('both new ordinary fusions resolve in adventure and travel',()=>{
 for(const mode of ['adventure','travel']){
  assert.equal(recipeForMode(mode,'boomerang-shooter','melon').id,'melon-dart');
  assert.equal(recipeForMode(mode,'fume','fume').id,'long-fume');
 }
});
test('melon dart creates a returning boomerang and exactly twenty radial melons on impact in both modes',()=>{
 for(const s of [newAdventure('adventure-10'),newTravel('classic-survival')]){
  const {p}=fixture(s,'melon-dart');enemy(s,2,3);tick(s,.05);
  const dart=s.bullets.find(b=>b.boomerang&&b.artPlantId==='melon-dart');assert.ok(dart);assert.equal(dart.damage,20);
  p.fireTimer=999;
  for(let i=0;i<40&&!s.bullets.some(b=>b.melonDartRound);i++)tick(s,.05);
  const rounds=s.bullets.filter(b=>b.melonDartRound);assert.equal(rounds.length,20);
  assert.ok(rounds.every(b=>b.damage===getPlant('melon').damage&&b.splash.damage===getPlant('melon').splash.damage&&b.splash.radius===getPlant('melon').splash.radius&&b.r96Owner===dart.r96Owner));
  assert.equal(new Set(rounds.map(b=>Math.atan2(b.vy,b.speed).toFixed(4))).size,20);
  for(let i=0;i<60&&!dart.boomerangReturn;i++)tick(s,.05);
  assert.equal(dart.boomerangReturn,true);
 }
});
test('long fume instantly damages two far enemies in the same row but not adjacent lanes',()=>{
 const {s}=fixture(newTravel('classic-survival'),'long-fume');
 const a=enemy(s,2,4),b=enemy(s,2,8),other=enemy(s,1,8);tick(s,.05);
 assert.equal(a.hp,10000-getPlant('long-fume').damage);assert.equal(b.hp,a.hp);
 assert.equal(other.hp,10000);assert.ok(s.r106Fumes.length);assert.equal(s.bullets.length,0);
});
test('new original plants have distinct dedicated drawing routes',()=>{
 const signatures=[];
 for(const id of R2_42_IDS){
  const calls=[];let depth=0;
  const c=new Proxy({save(){depth++},restore(){depth--},createRadialGradient(){return {addColorStop(){}}}},{get(o,k){return k in o?o[k]:(...args)=>calls.push([k,...args]);},set(o,k,v){return true;}});
  assert.ok(drawR2_42Plant(c,createPlant(id)));assert.equal(depth,0);assert.equal(artStatus(id),'redrawn');signatures.push(JSON.stringify(calls));
 }
 assert.notEqual(signatures[0],signatures[1]);
});

test('R2-47 three redesigned plants are visually distinct and animate without mutating their state',()=>{
 const ids=['long-boomerang-shooter','melon-dart','ultimate-melon-dart'],signatures=[];
 function draw(p,reduced){const calls=[];let depth=0;
  const c=new Proxy({save(){depth++},restore(){depth--},createRadialGradient(){return {addColorStop(){}}}},{get(o,k){return k in o?o[k]:(...args)=>calls.push([k,...args]);},set(o,k,v){if(k==='fillStyle'||k==='strokeStyle')calls.push([k,typeof v==='string'?v:'gradient']);return true;}});
  const copy=structuredClone(p);assert.ok(drawR2_42Plant(c,p,.3,reduced));assert.equal(depth,0);assert.deepEqual(p,copy);return JSON.stringify(calls);
 }
 for(const id of ids){const p=createPlant(id);const idle=draw(p,true);p.attackFx=.24;const attack=draw(p,true);assert.notEqual(idle,attack);signatures.push(idle);}
 assert.equal(new Set(signatures).size,3);
});

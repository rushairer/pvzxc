import test from 'node:test';import assert from 'node:assert/strict';
import {newTravel,boardFor,spawn,tick,plantHere,activateTravelPlant} from '../src/engine.js';
import {getPlant,createPlant,recipeForMode,canUsePlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {getTravelLevel,travelCardPool} from '../src/levels.js';
import {drawR27Plant,isR27Art} from '../src/plant-art-r27.js';
import {drawR52Plant,isR52Art,drawR52Round} from '../src/r52-art.js';
const nut='solar-cherry-nut',gun='blastlight-nut-shooter',red='cherry-nut-shooter';
const field=()=>{const s=newTravel('classic-survival');s.sun=30000;s.spawnTimer=999;s.skyTimer=999;s.autoCollectSun=false;return s;};
const step=(s,n)=>{for(let i=0;i<n;i++)tick(s,.05);};
const x=(s,c)=>boardFor(s).x+(c+.5)*boardFor(s).cw;
const foe=(s,r,c)=>{spawn(s,r,'normal',x(s,c));const z=s.zombies.at(-1);z.hp=z.maxHp=100000;z.speed=z.baseSpeed=0;z.attack=0;z.armor=0;return z;};
const roundtrip=s=>restoreSnapshot(makeSnapshot(s));
test('R71 three exact solar cherry nut formulas, ultimate metadata and real card availability',()=>{
 for(const [a,b] of [['sun','cherry-nut'],['solar-nut','cherry'],['solar-bomb','wall']]){
  for(const mode of ['adventure','travel'])for(const pair of [[a,b],[b,a]])assert.equal(recipeForMode(mode,...pair)?.id,nut);
  const s=field();s.decks=[getPlant(a),getPlant(b)];assert.ok(plantHere(s,2,1,a));assert.ok(plantHere(s,2,1,b));assert.equal(s.grid[2][1].id,nut);
 }
 assert.equal(recipeForMode('travel',red,nut)?.id,gun);assert.equal(recipeForMode('travel',nut,red)?.id,gun);
 assert.equal(canUsePlant('adventure',gun),false);assert.equal(getPlant(nut).ultimate,false);assert.equal(getPlant(red).ultimate,false);assert.equal(getPlant(gun).ultimate,true);
 for(const id of ['xc-ultimate-cherry','xc-ultimate-cherry-gatling','xc-final-cherry','xc-final-cherry-gatling','xc-end-cherry','xc-end-cherry-gatling']){assert.equal(getPlant(id).ultimate,true);assert.equal(canUsePlant('adventure',id),false);}
 const s=field();s.decks=[getPlant(red),getPlant(nut)];assert.ok(plantHere(s,2,1,red));assert.ok(plantHere(s,2,1,nut));assert.equal(s.grid[2][1].id,gun);assert.equal(roundtrip(s).grid[2][1].id,gun);
 for(const id of [nut,gun])assert.ok(travelCardPool(getTravelLevel('classic-survival')).includes(id));
});
test('R71 all three nut bodies heal from cherry blasts, resist jack explosions, but ordinary damage remains separate',()=>{
 for(const id of [red,nut,gun]){
  const s=field(),p=s.grid[2][1]=createPlant(id);p.hp=2200;const B=boardFor(s);
  s.bullets.push({x:x(s,1)+25,y:B.y+2.55*B.ch-49,row:2,hostile:true,cherry:true,damage:1000,life:5,speed:-325,icon:'cherry-pea',hit:new Set(),torchCells:new Set()});
  tick(s,.05);assert.equal(p.hp,2400);
  spawn(s,2,'jack',x(s,1)+15);s.zombies.at(-1).specialTimer=0;tick(s,.05);assert.equal(p.hp,2400);assert.equal(s.grid[2][1],p);
  s.bullets.push({x:x(s,1)+25,y:B.y+2.55*B.ch-49,row:2,hostile:true,cherry:false,damage:100,life:5,speed:-325,icon:'pea',hit:new Set(),torchCells:new Set()});
  tick(s,.05);assert.equal(p.hp,2300);
 }
});
test('R71 solar cherry nut uses original solar nut production and saved timer',()=>{
 const s=field(),p=s.grid[2][1]=createPlant(nut);p.sunTimer=.05;tick(s,.05);assert.equal(s.suns[0].amount,25);assert.equal(p.sunTimer,15);assert.equal(roundtrip(s).grid[2][1].sunTimer,15);
});
test('R71 blastlight penetrates four separate targets, restores hit set, creates one explosion and five sun per contact',()=>{
 let s=field();let p=s.grid[2][1]=createPlant(gun);p.fireTimer=0;
 for(const c of [2.8,4.6,6.4,8.2])foe(s,2,c);
 tick(s,.05);assert.equal(s.bullets.length,1);assert.equal(s.bullets[0].through,true);p.fireTimer=999;
 step(s,12);assert.equal(s.bullets[0].hit.size,1);
 s=roundtrip(s);assert.equal(s.bullets[0].hit.size,1);step(s,70);
 assert.deepEqual(s.zombies.map(z=>100000-z.hp),[360,360,360,360]);assert.equal(s.suns.length,4);assert.ok(s.suns.every(q=>q.amount===5));
});
test('R71 click uses solar emperor cost, healing, charge and same bowling ball; pending summon survives save',()=>{
 let s=field();let p=s.grid[2][1]=createPlant(gun);p.hp=2000;const sun=s.sun;assert.ok(activateTravelPlant(s,2,1));assert.equal(s.sun,sun-500);assert.equal(p.hp,4000);assert.equal(p.emperorCharge,1);
 s=roundtrip(s);p=s.grid[2][1];assert.equal(p.emperorCharge,1);step(s,21);const roll=s.bullets.find(b=>b.visualKind==='solar-emperor-roll');assert.ok(roll);assert.equal(roll.damage,600);assert.equal(p.emperorCharge,0);
});
test('R71 both new plants use dedicated canvas art and blastlight projectile has own renderer',()=>{
 let depth=0,calls=[];const grad=()=>({addColorStop(...a){calls.push(a);}});const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient:grad,createLinearGradient:grad},{get(o,k){return k in o?o[k]:(...a)=>calls.push([k,...a]);},set(o,k,v){o[k]=v;return true;}});
 assert.ok(isR27Art(nut));assert.ok(drawR27Plant(c,createPlant(nut)));assert.equal(depth,0);assert.ok(calls.length>20);
 assert.ok(isR52Art(gun));assert.ok(drawR52Plant(c,createPlant(gun)));assert.equal(depth,0);
 assert.ok(drawR52Round(c,{artPlantId:gun,visualKind:'blastlight',x:300,y:300,originX:300}));assert.equal(depth,0);
});

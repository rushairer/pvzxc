import test from 'node:test';import assert from 'node:assert/strict';
import {getPlant,createPlant,recipeForMode,canUsePlant,costFor} from '../src/model.js';
import {newTravel,boardFor,plantHere,spawn,tick} from '../src/engine.js';
import {travelCardPool,getTravelLevel} from '../src/levels.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {drawR19Plant,isR19Art,r19ShotPosition} from '../src/plant-art-r19.js';
import {drawR75Plant,isR75Art} from '../src/r75-fusion-art.js';
import {plantRoute,VISUAL_AUDIT} from '../src/visual-audit.js';
const id='solar-pea-trio',field=()=>{const s=newTravel('classic-survival');s.sun=30000;s.spawnTimer=999;s.skyTimer=999;s.autoCollectSun=false;return s;};
const step=(s,n)=>{for(let i=0;i<n;i++)tick(s,.05);};
test('R72 both exact fusion paths in adventure and travel, ordinary classification and selectable card',()=>{
 for(const [a,b] of [['twin-sun','pea'],['solar-pea','sun']]){
  for(const mode of ['adventure','travel'])for(const pair of [[a,b],[b,a]])assert.equal(recipeForMode(mode,...pair)?.id,id);
  const s=field();s.decks=[getPlant(a),getPlant(b)];assert.ok(plantHere(s,2,1,a));assert.ok(plantHere(s,2,1,b));assert.equal(s.grid[2][1].id,id);
 }
 assert.equal(getPlant(id).ultimate,false);assert.equal(canUsePlant('adventure',id),true);
 assert.equal(costFor(id),costFor('twin-sun')+costFor('pea'));assert.ok(travelCardPool(getTravelLevel('classic-survival')).includes(id));
 const s=newTravel('classic-survival',[id]);assert.equal(s.decks[0].id,id);
});
test('R72 exactly the twin sunflower production interval and yield, including persisted timer',()=>{
 const s=field(),a=s.grid[2][1]=createPlant(id),b=s.grid[3][1]=createPlant('twin-sun');
 assert.equal(a.sunTimer,b.sunTimer);assert.equal(getPlant(id).sun,getPlant('twin-sun').sun);assert.equal(getPlant(id).sunInterval,getPlant('twin-sun').sunInterval);
 a.sunTimer=b.sunTimer=.05;tick(s,.05);assert.deepEqual(s.suns.map(q=>q.amount),[25,25,25,25]);assert.equal(a.sunTimer,b.sunTimer);assert.equal(a.sunTimer,20);
 const t=restoreSnapshot(makeSnapshot(s));assert.equal(t.grid[2][1].id,id);assert.equal(t.grid[2][1].sunTimer,20);assert.equal(t.suns.length,4);
});
test('R72 fires gold solar peas with inherited damage, cadence and third-hit sun across save/load',()=>{
 let s=field(),p=s.grid[2][1]=createPlant(id);const original=getPlant('solar-pea'),B=boardFor(s);
 assert.equal(getPlant(id).damage,original.damage);assert.equal(getPlant(id).interval,original.interval);assert.equal(getPlant(id).hitSunEvery,original.hitSunEvery);
 p.shotsHit=2;p.fireTimer=0;p.sunTimer=25;spawn(s,2,'normal',B.x+3.5*B.cw);let z=s.zombies[0];z.hp=z.maxHp=10000;z.speed=z.baseSpeed=0;z.attack=0;z.armor=0;tick(s,.05);
 assert.equal(s.bullets.length,1);assert.equal(s.bullets[0].icon,'pea-sun');assert.equal(s.bullets[0].damage,30);assert.equal(s.bullets[0].hitSun.owner,p);assert.equal(p.fireTimer,1.5);p.fireTimer=99;
 s=restoreSnapshot(makeSnapshot(s));p=s.grid[2][1];assert.equal(p.shotsHit,2);assert.equal(s.bullets[0].hitSun.owner,p);step(s,20);assert.equal(p.shotsHit,3);assert.equal(s.suns.length,1);assert.equal(s.suns[0].amount,5);assert.equal(s.zombies[0].hp,9970);
});
test('R72 dedicated art is read-only, uses distinct rear twin sunflower blossoms and front gold pea',()=>{
 let depth=0,calls=[];const grad=()=>({addColorStop(...a){calls.push(a);}});const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient:grad,createLinearGradient:grad},{get(o,k){return k in o?o[k]:(...a)=>calls.push([k,...a]);},set(o,k,v){o[k]=v;return true;}});
 const p=createPlant(id),before=structuredClone(p);assert.ok(isR19Art(id));assert.ok(drawR19Plant(c,p,0,true));assert.equal(depth,0);assert.deepEqual(p,before);assert.ok(calls.length>100);
 const trio=JSON.stringify(calls);calls=[];drawR19Plant(c,createPlant('solar-pea'),0,true);assert.notEqual(JSON.stringify(calls),trio);assert.ok(isR75Art(id));calls=[];assert.ok(drawR75Plant(c,p,0,true));assert.equal(depth,0);assert.deepEqual(p,before);assert.notEqual(JSON.stringify(calls),trio);assert.equal(plantRoute(id),'R75专项');assert.equal(VISUAL_AUDIT.find(r=>r.id===id).originalVersion,'新刺版原创（无需融合版对照）');
 assert.deepEqual(r19ShotPosition({artPlantId:id,x:100,y:100,originX:100,speed:325}),{x:108,y:112});
});

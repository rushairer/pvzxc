import test from 'node:test';
import assert from 'node:assert/strict';
import {getPlant,createPlant,recipeForMode,canUsePlant} from '../src/model.js';
import {newTravel,plantHere,tick,spawn,boardFor,activatePlant} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {getTravelLevel,travelCardPool} from '../src/levels.js';
import {drawR27Plant,isR27Art} from '../src/plant-art-r27.js';
const field=()=>{const s=newTravel('classic-survival');s.sun=20000;s.spawnTimer=999;s.skyTimer=999;s.autoCollectSun=false;return s;};
const step=(s,n)=>{for(let i=0;i<n;i++)tick(s,.05);};
const foe=(s,r,c)=>{const b=boardFor(s);spawn(s,r,'normal',b.x+(c+.5)*b.cw);const z=s.zombies.at(-1);z.hp=z.maxHp=10000;z.speed=z.baseSpeed=0;z.attack=0;z.armor=0;return z;};
test('R73 recipes, selectable travel cards, ultimate classification and real sleeping fusion',()=>{
 for(const [a,b,id] of [['cherry','cherry','second-cherry'],['second-cherry','cherry','third-cherry'],['solar-cherry-nut','cherry-chomper','blastlight-chomper']]){
  assert.equal(recipeForMode('travel',a,b)?.id,id);assert.equal(recipeForMode('travel',b,a)?.id,id);assert.ok(travelCardPool(getTravelLevel('classic-survival')).includes(id));assert.ok(isR27Art(id));
 }
 assert.equal(canUsePlant('adventure','second-cherry'),true);
 for(const id of ['third-cherry','blastlight-chomper'])assert.equal(canUsePlant('adventure',id),false);
 const s=field();s.decks=[getPlant('cherry')];s.sleepPlanting=true;
 assert.ok(plantHere(s,2,2,'cherry'));step(s,20);assert.equal(s.grid[2][2].id,'cherry');
 s.cooldowns.cherry=0;assert.ok(plantHere(s,2,2,'cherry'));assert.equal(s.grid[2][2].id,'second-cherry');assert.equal(s.grid[2][2].sleeping,true);
 s.cooldowns.cherry=0;assert.ok(plantHere(s,2,2,'cherry'));assert.equal(s.grid[2][2].id,'third-cherry');assert.equal(s.grid[2][2].sleeping,true);
});
test('R73 second cherry 2.1s fuse, radius 3.7, no crater and sleeping timer survives save',()=>{
 let s=field();s.decks=[getPlant('second-cherry')];s.sleepPlanting=true;assert.ok(plantHere(s,2,3,'second-cherry'));
 const a=foe(s,2,5),b=foe(s,2,8);step(s,65);
 assert.equal(s.grid[2][3].fuseTimer,2.1);assert.equal(s.grid[2][3].age,0);assert.equal(a.hp,10000);
 s=restoreSnapshot(makeSnapshot(s));assert.equal(s.sleepPlanting,true);assert.equal(s.grid[2][3].sleeping,true);
 assert.ok(activatePlant(s,2,3));step(s,40);assert.ok(s.grid[2][3]);step(s,3);assert.equal(s.grid[2][3],null);
 assert.equal(s.zombies[0].hp,8200);assert.equal(s.zombies[1].hp,10000);assert.equal(s.craters.length,0);
});
test('R73 third cherry wakes on first click and explodes on second, no automatic fuse',()=>{
 const s=field();const p=s.grid[2][3]=createPlant('third-cherry');p.sleeping=true;
 const a=foe(s,2,4),b=foe(s,2,6),c=foe(s,2,8);step(s,100);
 assert.ok(activatePlant(s,2,3));step(s,100);assert.equal(s.grid[2][3],p);assert.equal(a.hp,10000);
 assert.ok(activatePlant(s,2,3));assert.equal(s.grid[2][3],null);assert.equal(a.hp,6400);assert.equal(b.hp,8200);assert.equal(c.hp,10000);assert.equal(s.craters.length,0);
});
test('R73 blastlight chomper explosion and exact 50 sun, paid digestion and save',()=>{
 let s=field();const p=s.grid[2][2]=createPlant('blastlight-chomper');foe(s,2,3);foe(s,2,5);const prior=s.sun;tick(s,.05);
 assert.equal(s.sun,prior+50);assert.equal(p.digestTimer,30);assert.equal(s.zombies.find(z=>z.hp>0).hp,8200);
 s=restoreSnapshot(makeSnapshot(s));const q=s.grid[2][2];assert.equal(q.digestTimer,30);
 s.sun=49;assert.equal(activatePlant(s,2,2),false);assert.equal(q.digestTimer,30);
 s.sun=50;assert.ok(activatePlant(s,2,2));assert.equal(s.sun,0);assert.equal(q.digestTimer,0);
});
test('R73 sleep freezes ordinary production and attack; no implicit awakening on toggle off',()=>{
 let s=field();s.decks=[getPlant('sun'),getPlant('pea')];s.sleepPlanting=true;
 assert.ok(plantHere(s,0,0,'sun'));assert.ok(plantHere(s,2,0,'pea'));foe(s,2,6);
 s.sleepPlanting=false;step(s,140);assert.equal(s.suns.length,0);assert.equal(s.bullets.length,0);
 s=restoreSnapshot(makeSnapshot(s));assert.equal(s.sleepPlanting,false);assert.equal(s.grid[0][0].sleeping,true);assert.ok(activatePlant(s,0,0));assert.ok(activatePlant(s,2,0));step(s,130);assert.ok(s.suns.length);assert.ok(s.bullets.length);
});
test('R73 custom art renders and restores drawing state',()=>{
 let depth=0;const g=()=>({addColorStop(){}});const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient:g,createLinearGradient:g},{get:(o,k)=>k in o?o[k]:()=>{},set:(o,k,v)=>{o[k]=v;return true;}});
 for(const id of ['second-cherry','third-cherry','blastlight-chomper']){assert.ok(drawR27Plant(c,createPlant(id),0,true));assert.equal(depth,0);}
});

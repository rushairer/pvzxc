import test from 'node:test';
import assert from 'node:assert/strict';
import {createPlant,getPlant,recipeFor,recipeForMode,costFor} from '../src/model.js';
import {newTravel,boardFor,spawn,tick,plantHere} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {getTravelLevel,travelCardPool} from '../src/levels.js';
const ID='ultimate-dart-emperor';
const fixture=()=>{const s=newTravel('classic-survival');s.spawnTimer=s.skyTimer=999;return s;};
function step(s,n){for(let i=0;i<n;i++)tick(s,.05);}
function enemy(s,row,x){spawn(s,row,'normal',x);const z=s.zombies.at(-1);z.hp=z.maxHp=100000;z.speed=z.baseSpeed=z.attack=z.armor=0;return z;}
test('R2-43 ultimate fusion, travel selection and ordinary mode restrictions',()=>{
 const p=getPlant(ID);
 assert.deepEqual(p.inputs,['wind-dart-shooter','fivepeater']);assert.equal(p.ultimate,true);
 assert.equal(p.interval,3);assert.equal(p.damage,10);
 assert.equal(recipeFor(...p.inputs).id,ID);assert.equal(recipeForMode('travel',...p.inputs).id,ID);
 assert.equal(recipeForMode('adventure',...p.inputs),null);
 assert.equal(costFor(ID),825);assert.ok(travelCardPool(getTravelLevel('classic-survival')).includes(ID));
 const s=fixture();s.sun=8000;s.decks=[getPlant('wind-dart-shooter'),getPlant('fivepeater')];s.grid[2][1]=createPlant('wind-dart-shooter');
 assert.ok(plantHere(s,2,1,'fivepeater'));assert.equal(s.grid[2][1].id,ID);
});
test('R2-43 one 32.5 px/s wave every 3 seconds even without targets, exact 10 damage per tick across five lanes',()=>{
 const s=fixture();const p=s.grid[2][1]=createPlant(ID);
 step(s,59);assert.equal(s.bullets.length,0);step(s,1);assert.equal(s.bullets.length,1);
 const w=s.bullets[0];assert.ok(w.ultimateDartWave&&w.windDart);assert.equal(w.speed,32.5);assert.equal(w.damage,10);
 assert.equal(w.waveFirstRow,0);assert.equal(w.waveLastRow,4);
 const enemies=Array.from({length:5},(_,r)=>enemy(s,r,w.x+5));
 const x=w.x;step(s,1);assert.ok(Math.abs(w.x-x-1.625)<1e-6);
 assert.ok(enemies.every(z=>z.hp===99990));step(s,1);assert.ok(enemies.every(z=>z.hp===99980));
 step(s,58);assert.equal(s.bullets.filter(b=>b.ultimateDartWave).length,2);
 const before=makeSnapshot(s);const restored=restoreSnapshot(before);
 assert.ok(restored.bullets.some(b=>b.ultimateDartWave&&b.speed===32.5&&b.damage===10));
 assert.equal(restored.grid[2][1].fireTimer,p.fireTimer);
});
test('R2-43 wave at edge covers only valid lanes, no wraparound',()=>{
 const s=fixture();s.grid[0][1]=createPlant(ID);step(s,60);const w=s.bullets[0];assert.equal(w.waveFirstRow,0);assert.equal(w.waveLastRow,2);
 const a=enemy(s,2,w.x+5),b=enemy(s,3,w.x+5);step(s,1);
 assert.equal(a.hp,99990);assert.equal(b.hp,100000);
});

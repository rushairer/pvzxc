import test from 'node:test';
import assert from 'node:assert/strict';
import {BOARD,newGame,plantHere,spawn,tick} from '../src/engine.js';
import {DEFAULT_DECK} from '../src/deck.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';

function game(...ids){
 const s=newGame([...new Set([...ids,...DEFAULT_DECK])].slice(0,10));
 s.sun=1e5;s.spawnTimer=1e6;s.skyTimer=1e6;return s;
}
function shot(s,z,props={}){
 s.bullets.push({x:z.x,y:z.y-24,row:z.row,originX:z.x,range:Infinity,
  speed:0,life:1,damage:20,icon:'pea',hit:new Set(),torchCells:new Set(),...props});
}
function clear(z){
 for(const k of ['slow','frozen','butter','frost'])assert.equal(z[k]||0,0,k);
}
test('new Zomboni has the referenced 1350 toughness; other zombies are unchanged',()=>{
 const s=game();spawn(s,2,'zomboni',1300);spawn(s,2,'normal',1400);
 assert.equal(s.zombies[0].hp,1350);assert.equal(s.zombies[0].maxHp,1350);
 assert.equal(s.zombies[1].hp,270);
});
test('Ice-shroom damages Zomboni but does not freeze or slow it',()=>{
 const s=game('ice-shroom');assert.ok(plantHere(s,0,0,'ice-shroom'));
 spawn(s,2,'zomboni',1300);spawn(s,3,'normal',1300);
 const [car,normal]=s.zombies;
 for(let i=0;i<15;i++)tick(s,.05);
 assert.equal(car.hp,1330);clear(car);
 assert.ok(car.x<1300);assert.ok(normal.frozen>0);assert.ok(normal.slow>0);
});
test('cold projectiles and guaranteed butter still damage the vehicle without control',()=>{
 const s=game();spawn(s,2,'zomboni',1300);spawn(s,3,'normal',1300);
 const [car,normal]=s.zombies;
 for(const z of [car,normal]){
  shot(s,z,{freezeHit:100});
  shot(s,z,{butterChance:1,butterDamage:40,butterStun:4});
 }
 tick(s,.05);
 assert.equal(car.hp,1270);clear(car);assert.ok(car.x<1300);
 assert.ok(normal.frozen>0);assert.ok(normal.butter>0);
});
test('direct fire-pea impact on Zomboni suppresses splash but not direct damage',()=>{
 const s=game();spawn(s,2,'zomboni',1300);spawn(s,2,'normal',1355);
 const [car,normal]=s.zombies;
 shot(s,car,{icon:'fire-pea',splash:{damage:40,radius:.8}});
 tick(s,.05);
 assert.equal(car.hp,1330);assert.equal(normal.hp,270);
});
test('splash already generated on a different target can still damage Zomboni',()=>{
 const s=game();spawn(s,2,'normal',1300);spawn(s,2,'zomboni',1355);
 const [normal,car]=s.zombies;
 shot(s,normal,{icon:'fire-pea',splash:{damage:40,radius:.8}});
 tick(s,.05);
 assert.equal(normal.hp,210);assert.equal(car.hp,1310);
});
test('legacy vehicle saves retain HP and position but remove obsolete control effects',()=>{
 const s=game();spawn(s,2,'zomboni',1300);spawn(s,3,'normal',1300);
 const [car,normal]=s.zombies;
 Object.assign(car,{hp:1200,maxHp:1500,slow:8,frozen:4,butter:3,frost:60});
 Object.assign(normal,{slow:8,frozen:4,butter:3,frost:60});
 const r=restoreSnapshot(makeSnapshot(s)),[loaded,other]=r.zombies;
 assert.equal(loaded.hp,1200);assert.equal(loaded.maxHp,1500);assert.equal(loaded.x,1300);
 clear(loaded);assert.equal(other.frozen,4);assert.equal(other.butter,3);assert.equal(other.frost,60);
 assert.deepEqual(r.decks.map(p=>p.id),s.decks.map(p=>p.id));
 tick(r,.05);assert.ok(loaded.x<1300);
});

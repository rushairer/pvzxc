import test from 'node:test';
import assert from 'node:assert/strict';
import {COLONY,colonyPopulation,growColony,loseColonyBody} from '../src/r2-51-colony.js';
import {getPlant,createPlant,recipeFor,canUsePlant,costFor} from '../src/model.js';
import {newGame,boardFor,spawn,tick,setTool,gloveAction,activatePlant} from '../src/engine.js';
import {appendPuff} from '../src/r87-dense.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
const field=()=>{const s=newGame();s.skyTimer=s.spawnTimer=999;s.sun=10000;return s;};
function group(s,r,c,id,n=3){
 const p=s.grid[r][c]=createPlant(id);for(let i=1;i<n;i++)appendPuff(p);return p;
}
test('R2-51 ultimate colony requires two full dense groups, retains one logical tile',()=>{
 assert.equal(recipeFor('puff','small-spore-shroom').id,COLONY);
 assert.equal(getPlant(COLONY).ultimate,true);assert.equal(canUsePlant('adventure',COLONY),false);assert.equal(costFor(COLONY),225);
 const s=field(),a=group(s,1,1,'puff'),b=group(s,1,2,'small-spore-shroom',2);
 s.gloveCollective=true;setTool(s,'glove');assert.ok(gloveAction(s,1,1));
 assert.equal(gloveAction(s,1,2),false);assert.equal(s.grid[1][1],a);assert.equal(s.grid[1][2],b);
 appendPuff(b);assert.ok(gloveAction(s,1,2));
 const p=s.grid[1][2];assert.equal(p.id,COLONY);assert.equal(s.grid[1][1],null);assert.equal(colonyPopulation(p),100);
 assert.equal(p.hp,getPlant('puff').hp);assert.ok(p.colonyMembers.every(q=>q.hp===getPlant('puff').hp));
 assert.ok(activatePlant(s,1,2));assert.equal(s.colonyInspect.plant,p);assert.ok(activatePlant(s,1,2));assert.equal(s.colonyInspect,null);
});
test('R2-51 colony grows one body every five seconds, caps at 250 and restores independent state',()=>{
 let s=field(),p=s.grid[1][1]=createPlant(COLONY);
 assert.equal(colonyPopulation(p),100);growColony(p,4.9);assert.equal(colonyPopulation(p),100);growColony(p,.1);assert.equal(colonyPopulation(p),101);
 growColony(p,1000);assert.equal(colonyPopulation(p),250);
 p.colonyMembers[0].hp=123;p.colonyMembers[0].fireTimer=.28;p.colonyGrowthTimer=3.2;
 s=restoreSnapshot(JSON.parse(JSON.stringify(makeSnapshot(s))));p=s.grid[1][1];
 assert.equal(colonyPopulation(p),250);assert.equal(p.colonyGrowthTimer,3.2);assert.equal(p.colonyMembers[0].hp,123);assert.equal(p.colonyMembers[0].fireTimer,.28);
 p.hp=0;tick(s,.03);assert.equal(colonyPopulation(p),249);assert.equal(p.hp,123);
 while(p.colonyMembers.length)assert.ok(loseColonyBody(p));
 p.hp=0;tick(s,.03);assert.equal(s.grid[1][1],null);
});
test('R2-51 all 100 members fire actual puff projectiles without a volley cap',()=>{
 const s=field(),p=s.grid[1][1]=createPlant(COLONY),B=boardFor(s);p.fireTimer=0;p.colonyMembers.forEach(m=>m.fireTimer=0);
 spawn(s,1,'normal',B.x+3.7*B.cw);Object.assign(s.zombies.at(-1),{hp:1e6,maxHp:1e6,speed:0,baseSpeed:0,attack:0});
 tick(s,.01);assert.equal(s.bullets.filter(b=>b.artPlantId==='puff').length,100);
 assert.ok(s.bullets.filter(b=>b.artPlantId==='puff').every(b=>b.damage===getPlant('puff').damage));
});

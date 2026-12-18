import test from 'node:test';
import assert from 'node:assert/strict';
import {PVZ2_IDS,PVZ2_SEEDS,updatePvz2Plant} from '../src/r53-plants.js';
import {newTravel,activatePlant,tick,spawn} from '../src/engine.js';
import {createPlant,getPlant} from '../src/model.js';
import {TRAVEL_LEVELS} from '../src/levels.js';
import {drawR86Pvz2} from '../src/r86-art.js';
import {drawPvz2Plant} from '../src/r53-art.js';

const B={x:0,y:0,w:900,cw:100,ch:100,rows:5,cols:9};
const zombie=(id,row,x)=>({id,row,x,y:(row+.55)*100,hp:1000,maxHp:1000,speed:0,baseSpeed:0,attack:0,period:.5,slow:0,frozen:0,armor:0,biting:0,dead:false,charmed:false});
function ctx(){const ops=[];const grad=()=>({addColorStop(){}});return {ops,ctx:new Proxy({globalAlpha:1,save(){ops.push('save')},restore(){ops.push('restore')},createRadialGradient:grad,createLinearGradient:grad},{get(o,k){return k in o?o[k]:(...a)=>ops.push([k,...a]);},set(o,k,v){o[k]=v;return true;}})};}

test('R2-36 coconut cannon is a manual tap plant and never auto-fires',()=>{
 const level=TRAVEL_LEVELS[0],s=newTravel(level.id,null,{});s.grid[2][1]=createPlant('coconut-cannon');
 const p=s.grid[2][1];assert.equal(p.coconutReload,undefined);
 assert.equal(activatePlant(s,2,1),true);
 assert.equal(s.bullets.length,1);assert.equal(s.bullets[0].artPlantId,'coconut-cannon');
 assert.equal(s.bullets[0].damage,getPlant('coconut-cannon').damage);
 assert.equal(p.coconutReload,15);
 const before=s.bullets.length,api={shoot(){throw new Error('coconut must not auto shoot');},hit(){},sun(){}};
 updatePvz2Plant(s,p,getPlant(p.id),2,1,.5,B,api);
 assert.equal(s.bullets.length,before);assert.equal(p.coconutReload,14.5);
 assert.equal(activatePlant(s,2,1),false);
});

test('R2-36 boomerang returns after three outbound hits and damages at most three more on return',()=>{
 const level=TRAVEL_LEVELS[0],s=newTravel(level.id,null,{});
 s.spawnCount=level.spawnCount;s.spawnTimer=999;s.skyTimer=999;s.grid[2][1]=createPlant('boomerang-shooter');
 const xs=[520,620,720,820,920],zs=xs.map((x,i)=>{spawn(s,2,'normal',x);const z=s.zombies.at(-1);Object.assign(z,{hp:1000,maxHp:1000,speed:0,baseSpeed:0,attack:0,period:.5});return z;});
 s.grid[2][1].fireTimer=0;
 tick(s,.05);s.grid[2][1].fireTimer=999;
 for(let i=0;i<100;i++)tick(s,.05);
 const hits=zs.map(z=>(1000-z.hp)/40);
 assert.ok(hits.reduce((a,b)=>a+b,0)<=6,'one throw can hit no more than three targets on each leg: '+hits.join(','));
 assert.equal(hits.reduce((a,b)=>a+b,0),6,'outbound and return legs each hit three targets');
 assert.ok(zs.some(z=>z.hp===1000),'fourth target is not hit on the outbound pass');
});

test('R2-36 bamboo shoot attacks from underground in a forward four-tile group, not with a projectile',()=>{
 const s={grid:Array.from({length:5},()=>Array(9).fill(null)),zombies:[],bullets:[],r53Fx:[]};
 const p=createPlant('bamboo-shoot');p.fireTimer=0;s.grid[2][1]=p;
 s.zombies=[zombie(1,2,220),zombie(2,2,300),zombie(3,2,410),zombie(4,2,540),zombie(5,2,620),zombie(6,1,250),zombie(7,2,100)];
 const api={hit:(z,d)=>{z.hp-=d;},sun(){},immune:()=>false,shoot(){throw new Error('bamboo is not a projectile');}};
 updatePvz2Plant(s,p,getPlant(p.id),2,1,.05,B,api);
 const damage=getPlant('bamboo-shoot').damage;assert.deepEqual(s.zombies.map(z=>z.hp),[1000-damage,1000-damage,1000-damage,1000-damage,1000,1000,1000]);
 assert.equal(s.bullets.length,0);
 assert.equal(p.bambooBurrowFx,.72);
 assert.equal(s.r53Fx.filter(f=>f.kind==='bamboo-burrow').length,4);
});

test('R2-36 coconut, boomerang and bamboo have three independent visible vector models',()=>{
 for(const id of ['coconut-cannon','boomerang-shooter','bamboo-shoot'])assert.equal(drawR86Pvz2(null,{id}),false,id+' must not be swallowed by the generic R86 renderer');
 const art=new Set();
 for(const id of ['coconut-cannon','boomerang-shooter','bamboo-shoot']){const q=ctx();assert.equal(drawPvz2Plant(q.ctx,{...createPlant(id),attackFx:.2},1,true),true);art.add(JSON.stringify(q.ops));assert.ok(q.ops.length>20);}
 assert.equal(art.size,3);
 assert.equal(PVZ2_IDS.length,13);
 assert.equal(PVZ2_SEEDS.find(p=>p.id==='coconut-cannon').manual,true);
 assert.equal(PVZ2_SEEDS.find(p=>p.id==='bamboo-shoot').r53Mode,'bamboo');
});

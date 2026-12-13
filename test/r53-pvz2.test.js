import test from 'node:test';
import assert from 'node:assert/strict';
import {PVZ2_IDS,PVZ2_SEEDS,updatePvz2Plant,pvz2Impact,tickPvz2Poison} from '../src/r53-plants.js';
import {getPlant,canUsePlant,createPlant} from '../src/model.js';
import {TRAVEL_LEVELS,travelCardPool,getTravelLevel} from '../src/levels.js';
import {CLASSIC_BRANCHES} from '../src/classic-travel.js';
import {newTravel,plantHere,boardFor,spawn,tick} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
const costs=[150,200,75,125,125,175,150,175,125,75];
test('R53 registry and all travel selection pools, no progress needed',()=>{
 assert.deepEqual(PVZ2_SEEDS.map(p=>p.cost),costs);
 for(const id of PVZ2_IDS){assert.equal(getPlant(id).id,id);assert.equal(canUsePlant('travel',id),true);assert.equal(canUsePlant('adventure',id),false);}
 for(const l of [...TRAVEL_LEVELS,...CLASSIC_BRANCHES.map(b=>getTravelLevel(b.id))]){
  assert.ok(l);const pool=travelCardPool(l,{});
  for(const id of PVZ2_IDS){assert.ok(pool.includes(id),l.id+':'+id);const ids=[...new Set([...l.required,id])];if(ids.length<=10){const s=newTravel(l.id,ids,{});assert.ok(s.decks.some(p=>p.id===id));}}
 }
});
test('R53 planting and snapshot roundtrip on actual travel engine',()=>{
 const l=TRAVEL_LEVELS[0];
 for(const id of PVZ2_IDS){const s=newTravel(l.id,[...new Set([...l.required,id])],{});s.sun=10000;assert.ok(plantHere(s,2,0,id));assert.equal(s.sun,10000-getPlant(id).cost);const copy=restoreSnapshot(makeSnapshot(s));assert.equal(copy.grid[2][0].id,id);assert.ok(copy.decks.some(p=>p.id===id));}
});
const B={x:0,y:0,w:900,cw:100,ch:100,rows:5,cols:9};
const zombie=(id,row,x)=>({id,row,x,y:(row+.55)*100,hp:1000,slow:0,frozen:0});
const fixture=()=>({grid:Array.from({length:5},()=>Array(9).fill(null)),zombies:[],bullets:[]});
function api(s){return{hit:(z,d)=>{z.hp-=d;},sun:(x,y,a)=>{s.produced=a;},immune:z=>!!z.immune,leader:z=>!!z.leader,shoot:spec=>s.bullets.push(spec),random:()=>0};}
function act(s,id,r=2,c=1){const p=createPlant(id);s.grid[r][c]=p;p.fireTimer=p.sunTimer=0;updatePvz2Plant(s,p,getPlant(id),r,c,.05,B,api(s));return p;}
test('R53 dragons hit forward three rows and two columns only',()=>{for(const id of ['snapdragon','cold-snapdragon']){const s=fixture();s.zombies=[zombie(1,1,210),zombie(2,2,330),zombie(3,3,220),zombie(4,4,210),zombie(5,2,400),zombie(6,2,30)];act(s,id);assert.deepEqual(s.zombies.map(z=>z.hp),[970,970,970,1000,1000,1000]);if(id==='cold-snapdragon')assert.equal(s.zombies[0].slow,8);else assert.equal(s.zombies[0].burn,3);}});
test('R54 moon adjacency, real shadow laser, and cross-lane reed',()=>{const s=fixture();s.grid[1][1]=createPlant('shadow-pea');s.grid[3][2]=createPlant('shadow-pea');act(s,'moonflower');assert.equal(s.produced,75);s.zombies=[zombie(1,2,350),zombie(2,1,410),zombie(3,0,480)];act(s,'shadow-pea',1,1);assert.equal(s.bullets.length,0);assert.equal(s.zombies[1].hp,960);assert.equal(s.zombies[1].slow,5);assert.ok(s.r53Fx.some(f=>f.kind==='shadow-laser'));act(s,'lightning-reed');assert.equal(s.zombies[0].hp,980);assert.equal(s.zombies[1].hp,948);assert.equal(s.zombies[2].hp,988);});
test('R53 electric, thunder, primal, shadow and stacked poison impacts',()=>{const s=fixture();const z=zombie(1,2,300),other=zombie(2,1,310);s.zombies=[z,other];const a=api(s);pvz2Impact(s,{artPlantId:'electric-pea',hit:new Set([1])},z,B,a);assert.equal(other.hp,988);pvz2Impact(s,{artPlantId:'thunder-snapdragon'},z,B,a);assert.equal(other.hp,968);assert.equal(z.frozen,.5);pvz2Impact(s,{artPlantId:'primal-pea'},z,B,a);assert.equal(z.x,365);pvz2Impact(s,{artPlantId:'shadow-pea',r53Powered:true},z,B,a);assert.equal(z.slow,5);for(let i=0;i<7;i++)pvz2Impact(s,{artPlantId:'goo-pea'},z,B,a);assert.equal(z.r53Poison.length,5);tickPvz2Poison(z,1,a.hit);assert.equal(z.hp,970);assert.deepEqual(z.r53Poison,[4,4,4,4,4]);});

import {plantRoute,VISUAL_AUDIT} from '../src/visual-audit.js';
test('R53 audit records all ten independent drawings without claiming original accuracy',()=>{for(const id of PVZ2_IDS){assert.equal(plantRoute(id),'R54专项');const row=VISUAL_AUDIT.find(r=>r.kind==='plant'&&r.id===id);assert.ok(row);assert.equal(row.accepted,false);assert.equal(row.similarity,null);}});

test('R54 true laser covers all and only eligible forward targets; normal form returns after removing moonflower',()=>{const s=fixture();s.grid[2][0]=createPlant('moonflower');s.zombies=[zombie(1,2,260),zombie(2,2,600),zombie(3,1,300),zombie(4,2,70),{...zombie(5,2,450),charmed:true},{...zombie(6,2,500),airborne:true},{...zombie(7,2,550),immune:true}];s.bullets=Array(600).fill({});const p=act(s,'shadow-pea');assert.deepEqual(s.zombies.map(z=>z.hp),[960,960,1000,1000,1000,1000,960]);assert.equal(s.zombies[0].slow,5);assert.equal(s.zombies[6].slow,0);assert.equal(s.bullets.length,600);assert.equal(s.r53Fx.filter(f=>f.kind==='shadow-laser').length,1);s.grid[2][0]=null;s.bullets=[];p.fireTimer=0;updatePvz2Plant(s,p,getPlant(p.id),2,1,.05,B,api(s));assert.equal(p.r53Powered,false);assert.equal(s.bullets[0].damage,30);assert.ok(!s.bullets[0].pierce);});
import {drawPvz2Plant,drawPvz2Round,drawPvz2Effects,drawPvz2Aura,drawPvz2ZombieStatus} from '../src/r53-art.js';
import {paintPlant} from '../src/render.js';
function capture(fn){const a=[];let depth=0;const gradient=()=>({addColorStop(...x){a.push(['stop',...x])}});const c=new Proxy({globalAlpha:1,save(){depth++;},restore(){depth--;},createRadialGradient:gradient,createLinearGradient:gradient},{get(o,k){return k in o?o[k]:(...x)=>{for(const n of x)if(typeof n==='number')assert.ok(Number.isFinite(n),String(k));a.push([k,...x]);};},set(o,k,v){o[k]=v;if(typeof v==='string'||typeof v==='number')a.push([k,v]);return true;}});fn(c);assert.equal(depth,0);return JSON.stringify(a);}
test('R54 ten distinct silhouettes with motion and separate powered shadow rendering',()=>{const all=new Set();for(const id of PVZ2_IDS){const p=createPlant(id),copy=structuredClone(p),idle=capture(c=>assert.ok(drawPvz2Plant(c,p,0,true)));assert.deepEqual(p,copy);all.add(idle);p.attackFx=.32;p.hurtFx=.2;assert.notEqual(idle,capture(c=>drawPvz2Plant(c,p,0,true)),id);assert.notEqual(idle,capture(c=>drawPvz2Plant(c,{...p,attackFx:0,hurtFx:0},1,false)),id);capture(c=>paintPlant(c,p,80,145,.9,0));}assert.equal(all.size,10);const p=createPlant('shadow-pea');assert.notEqual(capture(c=>drawPvz2Plant(c,p,0,true)),capture(c=>drawPvz2Plant(c,{...p,r53Powered:true},0,true)));});
test('R54 projectile and impact rendering geometry remains finite and balanced',()=>{for(const id of ['electric-pea','shadow-pea','thunder-snapdragon','primal-pea','goo-pea'])capture(c=>assert.ok(drawPvz2Round(c,{artPlantId:id,x:150,y:200,originX:140,r54Dx:3,r54Dy:-4},1)));for(const kind of ['shadow-laser','electric','fire','ice','thunder','stone','goo'])capture(c=>drawPvz2Effects(c,{r53Fx:[{kind,x:100,y:200,tx:300,ty:250,left:.25,duration:.4}]}));const s=fixture();s.t=1;s.grid[2][1]=createPlant('moonflower');s.grid[2][2]=createPlant('shadow-pea');capture(c=>drawPvz2Aura(c,s,B));capture(c=>drawPvz2ZombieStatus(c,{slow:5,r53Poison:[3,4,5],r54Frost:4,r54Shadow:4},1));});
test('R54 laser damage and status through real travel tick, save roundtrip',()=>{const l=TRAVEL_LEVELS[0],s=newTravel(l.id,[...new Set([...l.required,'moonflower','shadow-pea'])],{});s.sun=10000;s.spawnTimer=999;s.skyTimer=999;assert.ok(plantHere(s,2,1,'moonflower'));assert.ok(plantHere(s,2,2,'shadow-pea'));const b=boardFor(s),x=b.x+4.5*b.cw;spawn(s,2,'normal',x);spawn(s,2,'normal',x+b.cw*2);const old=s.zombies.map(z=>z.hp);s.grid[2][2].fireTimer=0;tick(s,.05);assert.equal(s.bullets.filter(b=>b.artPlantId==='shadow-pea').length,0);assert.ok(s.r53Fx.some(f=>f.kind==='shadow-laser'));assert.deepEqual(s.zombies.map(z=>z.hp),old.map(h=>h-40));const restored=restoreSnapshot(makeSnapshot(s));assert.equal(restored.grid[2][1].id,'moonflower');assert.equal(restored.grid[2][2].id,'shadow-pea');assert.ok(restored.zombies.every(z=>z.slow>0&&z.r54Shadow>0));});

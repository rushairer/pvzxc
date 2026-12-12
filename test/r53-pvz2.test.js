import test from 'node:test';
import assert from 'node:assert/strict';
import {PVZ2_IDS,PVZ2_SEEDS,updatePvz2Plant,pvz2Impact,tickPvz2Poison} from '../src/r53-plants.js';
import {getPlant,canUsePlant,createPlant} from '../src/model.js';
import {TRAVEL_LEVELS,travelCardPool,getTravelLevel} from '../src/levels.js';
import {CLASSIC_BRANCHES} from '../src/classic-travel.js';
import {newTravel,plantHere,boardFor,spawn,tick} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
const costs=[150,200,75,125,125,175,150,175,125];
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
test('R53 moon adjacency, shadow projectile, and cross-lane reed',()=>{const s=fixture();s.grid[1][1]=createPlant('shadow-pea');s.grid[3][2]=createPlant('shadow-pea');act(s,'moonflower');assert.equal(s.produced,75);s.zombies=[zombie(1,2,350),zombie(2,1,410),zombie(3,0,480)];act(s,'shadow-pea',1,1);assert.equal(s.bullets[0].damage,40);assert.equal(s.bullets[0].pierce,true);act(s,'lightning-reed');assert.equal(s.zombies[0].hp,980);assert.equal(s.zombies[1].hp,988);assert.equal(s.zombies[2].hp,988);});
test('R53 electric, thunder, primal, shadow and stacked poison impacts',()=>{const s=fixture();const z=zombie(1,2,300),other=zombie(2,1,310);s.zombies=[z,other];const a=api(s);pvz2Impact(s,{artPlantId:'electric-pea',hit:new Set([1])},z,B,a);assert.equal(other.hp,988);pvz2Impact(s,{artPlantId:'thunder-snapdragon'},z,B,a);assert.equal(other.hp,968);assert.equal(z.frozen,.5);pvz2Impact(s,{artPlantId:'primal-pea'},z,B,a);assert.equal(z.x,365);pvz2Impact(s,{artPlantId:'shadow-pea',r53Powered:true},z,B,a);assert.equal(z.slow,5);for(let i=0;i<7;i++)pvz2Impact(s,{artPlantId:'goo-pea'},z,B,a);assert.equal(z.r53Poison.length,5);tickPvz2Poison(z,1,a.hit);assert.equal(z.hp,970);assert.deepEqual(z.r53Poison,[4,4,4,4,4]);});

import {plantRoute,VISUAL_AUDIT} from '../src/visual-audit.js';
test('R53 audit records all nine independent drawings without claiming original accuracy',()=>{for(const id of PVZ2_IDS){assert.equal(plantRoute(id),'R53专项');const row=VISUAL_AUDIT.find(r=>r.kind==='plant'&&r.id===id);assert.ok(row);assert.equal(row.accepted,false);assert.equal(row.similarity,null);}});

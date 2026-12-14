import test from 'node:test';
import assert from 'node:assert/strict';
import {getPlant,createPlant,recipeForMode,costFor} from '../src/model.js';
import {newGame,newTravel,newSandbox,sandboxSetCard,boardFor,spawn,tick,plantHere,addSun,setTool} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot,saveTravel} from '../src/save.js';
import {SURVIVAL_TRAITS,survivalScore} from '../src/classic-travel.js';
import {SPIKE_MYSTERY_CHALLENGE,travelCardCooldown,readTravelProgress} from '../src/levels.js';
import {CHERRY_SPIKE_EMPEROR as E,mysteryAvailable} from '../src/r88-mystery.js';
import {statFor,withPlantSource,sourceDamageScale} from '../src/r96-combat.js';
import {fusionGraph} from '../src/r96-fusion-tree.js';
import {drawR96Plant} from '../src/r96-plant-art.js';
const field=()=>{const s=newGame();s.spawnTimer=999;s.skyTimer=999;return s;};
function enemy(s,r,x,hp=10000){spawn(s,r,'normal',x);const z=s.zombies.at(-1);z.hp=z.maxHp=hp;z.speed=z.baseSpeed=z.attack=z.armor=0;return z;}
test('R96 only approved new recipes, five-lane variant inheritance and precise four-round gatling',()=>{
 const expected=[['fivepeater','ice-shroom','ice-fivepeater'],['fivepeater','cherry','cherry-fivepeater'],['v6-cherry-spikeweed','cherry',E],['fivepeater','gatling-pea','fivepeater-gatling']];
 for(const [a,b,id] of expected)assert.equal(recipeForMode('travel',a,b).id,id);
 assert.equal(recipeForMode('adventure','fivepeater','gatling-pea'),null);
 assert.equal(getPlant('ice-fivepeater').freezeHit,getPlant('ice-three').freezeHit);assert.equal(getPlant('cherry-fivepeater').damage,getPlant('cherry-three').damage);
 for(const id of ['ice-fivepeater','cherry-fivepeater','fivepeater-gatling']){
  const s=field(),B=boardFor(s),p=s.grid[2][2]=createPlant(id);p.fireTimer=0;enemy(s,4,B.x+B.cw*8.5);tick(s,.03);assert.deepEqual(s.bullets.map(b=>b.row),[0,1,2,3,4]);
  if(id==='fivepeater-gatling'){for(let i=0;i<10;i++)tick(s,.03);assert.equal(s.bullets.length,20);const each=[0,1,2,3,4].map(r=>s.bullets.filter(b=>b.row===r).length);assert.deepEqual(each,[4,4,4,4,4]);}
 }
});
test('R96 solar spike produces five sun per actual damage target, no passive sun; emperor blasts at charge threshold',()=>{
 const s=field(),B=boardFor(s),x=B.x+3.5*B.cw,r=2,c=3;
 const p=s.grid[r][c]=createPlant('solar-spike');assert.equal(getPlant(p.id).sun,undefined);
 const a=enemy(s,r,x),b=enemy(s,r,x);tick(s,.05);assert.equal(s.suns.reduce((n,u)=>n+u.amount,0),10);assert.equal(statFor(s,p).sun,10);assert.equal(statFor(s,p).damage,40);assert.equal(a.hp,9980);assert.equal(b.hp,9980);
 const q=s.grid[r][c]=createPlant(E);q.spikeChargeTotal=980;q.spikeTimer=0;tick(s,.05);assert.equal(q.spikeChargeTotal,50);assert.ok(a.hp<9000);assert.equal(s.grid[r][c],q);
});
test('R96 all six classic travel traits are selectable and exercise actual damage, sun, heal, refund, cooldown and enemy reward',()=>{
 for(const t of ['双重收获','越战越勇','植物回收','融合治疗','冷却革命','极限挑战'])assert.ok(SURVIVAL_TRAITS.includes(t));
 const s=newTravel('classic-survival');s.classic.traits=['双重收获','越战越勇','植物回收','融合治疗','冷却革命','极限挑战'];s.spawnTimer=999;s.skyTimer=999;s.sun=1000;
 assert.equal(travelCardCooldown(s,10),5);
 addSun(s,500,500,25,true);assert.equal(s.suns.at(-1).amount,25);addSun(s,500,500,25);assert.equal(s.suns.at(-1).amount,50);
 const p=s.grid[2][2]=createPlant('pea'),stat=statFor(s,p);stat.kills=10;withPlantSource(s,p,()=>assert.equal(sourceDamageScale(s),1.05));stat.kills=200;withPlantSource(s,p,()=>assert.equal(sourceDamageScale(s),2));
 const z0=spawn(s,2,'normal');const z=s.zombies.at(-1);assert.equal(z.maxHp,400);const points=s.classic.points;survivalScore(s,z);assert.equal(s.classic.points,points);const reward=z.r96KillReward;assert.ok(reward>0);z.hp=0;tick(s,.01);assert.equal(s.classic.points,Math.round((points+reward)*10000)/10000);
 s.grid[1][1]=createPlant('wall');setTool(s,'shovel');const before=s.sun;assert.ok(plantHere(s,1,1,null));assert.equal(s.sun,before+25);
 const q=s.grid[1][1]=createPlant('pea');q.hp=1;s.cooldowns={};assert.ok(plantHere(s,1,1,'pea'));assert.equal(s.grid[1][1].hp,s.grid[1][1].maxHp);
 const restored=restoreSnapshot(makeSnapshot(s));assert.equal(restored.classic.traits.length,6);assert.deepEqual(restored.r96Stats,s.r96Stats);
});
test('R96 actual projectile kill and stats survive plant movement and save',()=>{
 const s=field(),B=boardFor(s),p=s.grid[2][1]=createPlant('pea');p.fireTimer=0;const z=enemy(s,2,B.x+3*B.cw,20);for(let i=0;i<25;i++)tick(s,.05);
 const v=statFor(s,p);assert.equal(v.damage,20);assert.equal(v.kills,1);const restored=restoreSnapshot(makeSnapshot(s));assert.deepEqual(statFor(restored,restored.grid[2][1]),v);
});
test('R96 laboratory and custom level use real battle engine and cannot write formal saves',()=>{
 const lab=newSandbox('lab',{map:'pool'});assert.equal(boardFor(lab).rows,6);assert.ok(sandboxSetCard(lab,'fivepeater-gatling',0));assert.equal(lab.decks[0].id,'fivepeater-gatling');assert.ok(plantHere(lab,0,0,'fivepeater-gatling'));assert.equal(lab.sun,999999);assert.equal(lab.cooldowns['fivepeater-gatling']||0,0);assert.ok(plantHere(lab,0,1,'fivepeater-gatling'));assert.throws(()=>makeSnapshot(lab));
 const custom=newSandbox('custom',{map:'roof',flags:2,sun:1234,spawnCount:12,interval:2,enemies:['bucket']});assert.equal(boardFor(custom).terrain,'roof');assert.equal(custom.sun,1234);assert.equal(custom.sandbox.level.flags,2);assert.equal(custom.sandbox.level.spawnCount,12);custom.spawnTimer=0;tick(custom,.05);assert.equal(custom.zombies[0].type,'bucket');assert.throws(()=>makeSnapshot(custom));
});
test('R96 new mystery challenge unlocks only emperor spike; tree exposes all new evolution routes',()=>{
 const l=SPIKE_MYSTERY_CHALLENGE,storage=(()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};})();
 const s=newTravel(l.id);s.phase='won';saveTravel(s,storage);const progress=readTravelProgress(storage);const t=newTravel('classic-survival',null,progress);assert.ok(mysteryAvailable(t,E));assert.equal(mysteryAvailable(t,'cherry-emperor-squash'),false);
 const g=fusionGraph('fivepeater');assert.ok(g.incoming.some(r=>r.inputs.join(',')==='threepeater,threepeater'));for(const id of ['ice-fivepeater','cherry-fivepeater','fivepeater-gatling'])assert.ok(g.outgoing.some(r=>r.id===id));
 assert.equal(drawR96Plant(null,createPlant('fivepeater')),false);
});

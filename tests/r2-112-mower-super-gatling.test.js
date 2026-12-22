import test from 'node:test';
import assert from 'node:assert/strict';
import {getPlant,createPlant,canUsePlant} from '../src/model.js';
import {newGame,gloveMowerAction,setTool,spawn,tick,boardFor} from '../src/engine.js';
import {isR110Art,drawR110Plant,drawR110Round} from '../src/r2-110-sniper-art.js';

test('mower Super Gatling is a hidden special fusion product, not a selectable normal/custom card',()=>{
 const p=getPlant('mower-super-gatling');
 assert.ok(p);assert.equal(p.mowerOnly,true);assert.equal(p.mowerSuperGatling,true);
 assert.equal(p.damage,600);assert.equal(p.shots,6);assert.equal(p.burstShots,6);
 assert.equal(canUsePlant('endless',p.id),false);
 assert.equal(canUsePlant('adventure',p.id),false);
 assert.equal(canUsePlant('travel',p.id),false);
 assert.equal(canUsePlant('lab',p.id),true);
 assert.ok(isR110Art(p.id));
});

test('glove picks up a mower and consumes it only when fused with Super Gatling',()=>{
 const s=newGame();s.sun=999999;s.grid[2][4]=createPlant('super-gatling');setTool(s,'glove');
 assert.equal(gloveMowerAction(s,2),true);
 assert.equal(s.glovePickup.kind,'mower');
 assert.equal(gloveMowerAction(s,2,4),true);
 assert.equal(s.mowers[2],false);
 assert.equal(s.grid[2][4].id,'mower-super-gatling');
 assert.equal(s.glovePickup,null);
});

test('an unfused mower pickup automatically activates and clears that row',()=>{
 const s=newGame();s.sun=999999;const B=boardFor(s);spawn(s,2,'normal',B.x+B.cw*4);spawn(s,2,'cone',B.x+B.cw*5);
 setTool(s,'glove');assert.equal(gloveMowerAction(s,2),true);
 assert.equal(gloveMowerAction(s,2,4),true);
 assert.equal(s.mowers[2],false);
 assert.ok(s.zombies.filter(z=>z.row===2).every(z=>z.hp<=0));
});

test('normal mower Super Gatling shots are distinct mower rounds with 600 direct damage',()=>{
 const s=newGame();s.sun=999999;const B=boardFor(s);s.spawnTimer=1e9;s.skyTimer=1e9;
 const p=createPlant('mower-super-gatling');p.fireTimer=0;s.grid[2][1]=p;
 spawn(s,2,'normal',B.x+B.cw*6);s.zombies[0].speed=0;s.zombies[0].attack=0;
 const old=Math.random;Math.random=()=>.5;
 try{tick(s,.05);for(let i=0;i<12;i++)tick(s,.05);}finally{Math.random=old;}
 const rounds=s.bullets.filter(b=>b.mowerProjectile);
 assert.ok(rounds.length>=1);
 assert.ok(rounds.every(b=>b.damage===600&&b.r110Kind==='mower'&&b.visualKind==='mower-projectile'));
});

test('mower Super Gatling ultimate launches exactly six separate mower projectiles',()=>{
 const s=newGame();s.sun=999999;const p=createPlant('mower-super-gatling');p.brotherUltimateTimer=1;p.mowerUltimateFired=false;s.grid[2][1]=p;
 tick(s,.01);
 const rounds=s.bullets.filter(b=>b.mowerProjectile);
 assert.equal(rounds.length,6);
 assert.ok(rounds.every(b=>b.damage===600));
 assert.equal(p.mowerUltimateFired,true);
});

test('mower plant and projectile have independent vector drawing paths',()=>{
 let depth=0,calls=[];const g=()=>({addColorStop(...a){calls.push(['stop',...a]);}});
 const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient:g,createLinearGradient:g},{
  get(o,k){return k in o?o[k]:(...a)=>calls.push([k,...a]);},
  set(o,k,v){o[k]=v;return true;}
 });
 const p=createPlant('mower-super-gatling'),before=structuredClone(p);
 assert.equal(drawR110Plant(c,p,.7,false),true);assert.deepEqual(p,before);
 assert.equal(drawR110Round(c,{r110Kind:'mower',x:20,y:30},.7),true);
 assert.equal(depth,0);assert.ok(calls.length>100);
});

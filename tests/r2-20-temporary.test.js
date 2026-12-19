import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,newTravel,newSandbox,spawn,tick,activatePlant,canPlantHere,plantHere,boardFor} from '../src/engine.js';
import {getPlant,recipeFor,createPlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {TEMP_CLIP,TEMP_CAT,TEMP_MELON,TEMP_SUN,TEMP_GUN,LOAN_DOOM,TEMP_RECIPES,TEMP_SHIELD,TEMP_CONTROL} from '../src/r2-20-temporary.js';
import {fusionGraph} from '../src/r96-fusion-tree.js';
import {NUCLEAR_NUT} from '../src/r84-originals.js';

function field(base,game=newGame()){
 game.skyTimer=game.spawnTimer=999;game.sun=1000;
 if(base)game.grid[2][3]=createPlant(base);
 assert.ok(plantHere(game,2,3,TEMP_CLIP));
 return game;
}
const advance=(s,n)=>{for(let i=0;i<n;i++)tick(s,.05);};
const reload=s=>restoreSnapshot(JSON.parse(JSON.stringify(makeSnapshot(s))));
function foe(s,r,x){
 spawn(s,r,'normal',x);
 return Object.assign(s.zombies.at(-1),{hp:10000,maxHp:10000,armor:0,baseSpeed:0,speed:0,attack:0});
}
test('independent temporary slot charges 25, has no recipe and cannot plant unselected products',()=>{
 const s=newGame(),deck=s.decks.slice();s.sun=24;
 assert.equal(plantHere(s,2,3,TEMP_CLIP),false);
 s.sun=25;assert.ok(canPlantHere(s,2,3,TEMP_CLIP));assert.equal(s.grid[2][3],null);
 assert.ok(plantHere(s,2,3,TEMP_CLIP));assert.equal(s.sun,0);assert.deepEqual(s.decks,deck);
 assert.equal(getPlant(TEMP_CLIP).inputs,undefined);
 assert.equal(fusionGraph(TEMP_CLIP).incoming.length,0);assert.equal(fusionGraph(TEMP_CLIP).outgoing.length,5);
 for(const item of TEMP_RECIPES.filter(p=>p.inputs.includes(TEMP_CLIP))){
  const [base]=item.inputs;
  assert.equal(recipeFor(TEMP_CLIP,base).id,item.id);
  const g=field(base);assert.equal(g.grid[2][3].id,item.id);assert.equal(g.sun,975);
  assert.equal(plantHere(g,2,4,item.id),false);
 }
 // 金盾是「临时护盾＋金盏花」的纯护盾产物，不走 clip 模式，但仍须可融合且价格正确。
 const gold=getPlant('gold-shield');
 assert.equal(gold.hp,10000);assert.equal(gold.pureShield,true);
 assert.equal(recipeFor('temp-shield','marigold').id,gold.id);
 const gs=newSandbox('lab',{map:'day',deckIds:['marigold']});gs.grid[2][3]=createPlant('temp-shield');
 assert.ok(plantHere(gs,2,3,'marigold'));
 assert.equal(gs.grid[2][3].id,gold.id);
});
test('manual clip waits, rejects a second activation, fires 5 complete 18-degree rings and preserves its platform',()=>{
 let s=field();advance(s,60);assert.equal(s.bullets.length,0);
 assert.ok(activatePlant(s,2,3));advance(s,2);assert.equal(s.bullets.length,0);
 assert.equal(activatePlant(s,2,3),false);advance(s,1);
 assert.equal(s.bullets.length,20);
 s.bullets.forEach((b,i)=>{assert.ok(b.radialPea);assert.equal(b.damage,20);assert.equal(Math.round(b.angle*180/Math.PI),i*18);});
 advance(s,1);s=reload(s);const p=s.grid[2][3];p.platform='roof';p.platformHp=200;
 assert.equal(s.bullets.length,20);advance(s,1);assert.equal(p.shotsFired,20);
 advance(s,1);assert.equal(p.shotsFired,40);
 advance(s,9);assert.equal(p.shotsFired,100);assert.equal(s.grid[2][3].id,'flowerpot');
});
test('radial peas collide behind the plant and across lanes',()=>{
 const s=field(),B=boardFor(s),x=B.x+B.cw*3.5;
 const left=foe(s,2,x-115),above=foe(s,1,x);
 activatePlant(s,2,3);advance(s,10);assert.ok(left.hp<10000&&above.hp<10000);
});
test('cattail fires one homing thorn per tenth and hits enemies in other rows',()=>{
 const s=field('cattail'),p=s.grid[2][3],z=foe(s,0,900);assert.equal(p.id,TEMP_CAT);
 advance(s,1);assert.equal(p.shotsFired,0);advance(s,1);assert.equal(s.bullets.length,1);
 assert.ok(s.bullets[0].homing&&s.bullets[0].antiAir);assert.equal(s.bullets[0].artPlantId,'cattail');
 advance(s,197);assert.equal(p.shotsFired,99);assert.ok(z.hp<10000);
 advance(s,1);assert.equal(p.shotsFired,100);assert.equal(s.grid[2][3],null);
});
test('automatic gatling fires 100 single peas then 100 radial peas without another click, even after a save',()=>{
 let s=field('gatling-pea');assert.equal(s.grid[2][3].id,TEMP_GUN);
 advance(s,99);s=reload(s);const p=s.grid[2][3];
 advance(s,101);assert.equal(p.shotsFired,100);assert.equal(p.tempLeft,0);
 assert.ok(s.bullets.every(b=>!b.radialPea&&!b.homing&&b.artPlantId==='pea'));
 advance(s,2);assert.equal(p.shotsFired,100);advance(s,1);assert.equal(p.shotsFired,120);
 advance(s,12);assert.equal(p.shotsFired,200);assert.equal(s.grid[2][3],null);
});
test('melon spends one every 0.2 seconds, centered splash hurts nearby enemies, last impact removes it',()=>{
 const s=field('melon'),p=s.grid[2][3];assert.equal(p.id,TEMP_MELON);
 advance(s,120);assert.equal(p.tempEnergy,50);assert.equal(s.suns.length,0);
 const far=foe(s,0,1240),near=foe(s,0,810),z=foe(s,0,760);
 advance(s,3);assert.equal(p.tempEnergy,50);advance(s,1);
 assert.equal(p.tempEnergy,49);assert.deepEqual([far.hp,near.hp,z.hp],[10000,9960,9920]);
 assert.equal(s.tempMelons[0].x,z.x);assert.equal(s.tempMelons[0].y,z.y-38);
 advance(s,196);assert.equal(p.tempEnergy,0);assert.equal(s.grid[2][3],null);
 assert.equal(p.shotsFired,50);assert.equal(z.hp,6000);
});
test('melon idles for five seconds including across saves, restores to 10 then produces exactly 5 sun',()=>{
 let s=field('melon',newTravel('travel-1'));s.grid[2][3].tempEnergy=9;
 advance(s,43);s=reload(s);const p=s.grid[2][3];advance(s,56);assert.equal(p.tempEnergy,9);
 advance(s,1);assert.equal(p.tempEnergy,10);assert.equal(s.suns.length,0);
 advance(s,100);assert.equal(p.tempEnergy,10);assert.deepEqual(s.suns.map(u=>u.amount),[5]);
 p.tempEnergy=0;advance(s,1);assert.equal(s.grid[2][3],null);
});
test('supply is manual, 4000 HP buys four 25-sun payouts including the final one',()=>{
 let s=field('sun',newTravel('travel-1'));assert.equal(s.grid[2][3].id,TEMP_SUN);
 assert.equal(s.grid[2][3].hp,1000);advance(s,160);assert.equal(s.suns.length,0);
 for(let i=3;i>=0;i--){
  assert.ok(activatePlant(s,2,3));
  if(i){assert.equal(s.grid[2][3].hp,i*250);s=reload(s);}
 }
 assert.equal(s.grid[2][3],null);assert.deepEqual(s.suns.map(u=>u.amount),[25,25,25,25]);
 assert.equal(activatePlant(s,2,3),false);
});
test('supply below 250 cannot pay, and its shell never pays the HP cost',()=>{
 const s=field('sun'),p=s.grid[2][3];
 Object.assign(p,{hp:249,cover:2000,pumpkinShell:true});
 assert.equal(activatePlant(s,2,3),false);assert.equal(s.suns.length,0);assert.equal(p.hp,249);
 p.hp=250;assert.ok(activatePlant(s,2,3));assert.equal(s.suns[0].amount,25);
 assert.equal(s.grid[2][3].id,'pumpkin');assert.equal(s.grid[2][3].hp,2000);
});
test('nuclear nut always completes its last ring at and below its current cost, including adjacency discount',()=>{
 for(const cost of [500,1000])for(const hp of [1,cost-1,cost,cost+1]){
  const s=newTravel('travel-1'),p=s.grid[2][3]=createPlant(NUCLEAR_NUT);
  if(cost===500)s.grid[2][4]=createPlant('doom-wall');
  p.hp=hp;assert.ok(activatePlant(s,2,3));assert.equal(s.finalEffects.length,36);
  assert.equal(s.grid[2][3],hp>cost?p:null);assert.equal(p.hp,Math.max(0,hp-cost));
 }
});
function loanField(start=0){
 const s=newGame();s.skyTimer=s.spawnTimer=999;s.sun=start;return s;
}
test('loan doom is free and immediate with normal blast radius, no crater or delayed body, no preview cost',()=>{
 const s=loanField(),B=boardFor(s),x=B.x+B.cw*2.5;
 const z=foe(s,2,x),far=foe(s,2,x+4*B.cw);
 s.sleepPlanting=true;
 assert.ok(canPlantHere(s,2,2,LOAN_DOOM));assert.equal(z.hp,10000);assert.equal(s.doomLoans,undefined);
 assert.ok(plantHere(s,2,2,LOAN_DOOM));assert.equal(z.hp,8200);assert.equal(far.hp,10000);
 assert.equal(s.sun,0);assert.equal(s.grid[2][2],null);assert.deepEqual(s.craters,[]);
 assert.deepEqual(s.doomLoans,[10]);assert.equal(s.cooldowns[LOAN_DOOM],5);
 s.sun=25;assert.ok(plantHere(s,2,2,TEMP_CLIP));advance(s,60);
 assert.equal(plantHere(s,2,2,LOAN_DOOM),false);assert.equal(s.doomLoans.length,1);
});
test('loan check uses actual balance at 10 seconds, including 199 and exactly 200, negatives persist',()=>{
 for(const [balance,after] of [[0,-300],[199,-101],[200,0],[300,100],[-101,-401]]){
  let s=loanField(500);assert.ok(plantHere(s,2,3,LOAN_DOOM));
  advance(s,37);s=reload(s);s.paused=true;advance(s,80);s.paused=false;
  advance(s,162);assert.equal(s.sun,500);s.sun=balance;advance(s,1);
  assert.equal(s.sun,after);assert.deepEqual(s.doomLoans,[]);
  s=reload(s);advance(s,20);assert.equal(s.sun,after);
  if(after<0){assert.equal(plantHere(s,2,1,TEMP_CLIP),false);assert.equal(plantHere(s,2,1,LOAN_DOOM),false);}
 }
});
test('four independent loans five seconds apart survive a save and settle once each',()=>{
 let s=loanField(400);
 for(let i=0;i<4;i++){
  if(i){
   advance(s,99);assert.equal(plantHere(s,2,3,LOAN_DOOM),false);
   advance(s,1);
  }
  assert.ok(plantHere(s,2,3,LOAN_DOOM));assert.equal(s.doomLoans.length,Math.min(i+1,2));
 }
 s=reload(s);advance(s,99);assert.equal(s.sun,0);
 advance(s,1);assert.equal(s.sun,-300);
 advance(s,100);assert.equal(s.sun,-600);assert.deepEqual(s.doomLoans,[]);
});

test('temporary shield continuously redirects ordinary incoming plant damage within its 3.7-cell radius',()=>{
 const s=newGame();s.skyTimer=s.spawnTimer=999;s.sun=1000;
 const B=boardFor(s),shield=s.grid[2][3]=createPlant(TEMP_SHIELD);
 const protectedPlant=s.grid[2][5]=createPlant('pea');
 const outside=s.grid[2][8]=createPlant('pea');
 const z=foe(s,2,B.x+5.5*B.cw-25);z.attack=180;z.period=.05;z.biting=0;
 const shieldBefore=shield.hp,protectedBefore=protectedPlant.hp,outsideBefore=outside.hp;
 advance(s,1);
 assert.equal(protectedPlant.hp,protectedBefore);
 assert.equal(shield.hp,shieldBefore-180);
 assert.equal(outside.hp,outsideBefore);
});
test('temporary shield is not tied to Doom-Shroom explosion events',()=>{
 const s=field('wall'),B=boardFor(s);
 s.grid[2][1]=createPlant(TEMP_SHIELD);
 s.grid[2][3]=createPlant('pea');s.grid[1][2]=createPlant('sun');
 const shield=s.grid[2][1],pea=s.grid[2][3],sun=s.grid[1][2],before=shield.hp;
 const {x,y}=B.x+B.cw*2.5===0?{x:0,y:0}:{x:B.x+B.cw*2.5,y:B.y+B.ch*2.5};
 // Match the real Doom-Shroom radius; all three plants are inside it.
 const doom=getPlant('doom').instant;plantHere(s,2,2,LOAN_DOOM);
 assert.equal(pea.hp,300);assert.equal(sun.hp,300);assert.equal(shield.hp,before);
});
test('ordinary Doom-Shroom explosion itself does not damage or activate the area shield',()=>{
 const s=newGame();s.skyTimer=s.spawnTimer=999;s.sun=1000;
 const shield=s.grid[2][3]=createPlant(TEMP_SHIELD);
 const pea=s.grid[2][1]=createPlant('pea'),sun=s.grid[1][2]=createPlant('sun');
 const before=shield.hp;
 const doom=s.grid[2][2]=createPlant('doom');doom.instantTimer=.01;
 advance(s,1);
 assert.equal(s.grid[2][1],pea);assert.equal(s.grid[1][2],sun);
 assert.equal(pea.hp,300);assert.equal(sun.hp,300);
 assert.equal(shield.hp,before);
});
test('temporary control tool waits without zombies, then teleports every zombie including submerged pool zombies',()=>{
 const s=field('wall'),B=boardFor(s);s.tempSeed=TEMP_CONTROL;s.sun=1000;
 assert.ok(plantHere(s,2,2,TEMP_CONTROL));const tool=s.grid[2][2],dest={...B};
 assert.ok(tool);advance(s,5);assert.equal(s.grid[2][2],tool);
 const a=foe(s,0,200),b=foe(s,4,1200);b.submerged=true;
 advance(s,1);
 assert.equal(s.grid[2][2],null);
 for(const z of [a,b]){assert.equal(z.row,2);assert.equal(z.x,B.x+2.5*B.cw);assert.equal(z.y,B.y+2.55*B.ch);}
});

test('Doom-Shroom explosion does not directly trigger temporary shield area damage',()=>{
 const s=newGame();s.skyTimer=s.spawnTimer=999;s.sun=1000;s.tempSeed=TEMP_SHIELD;
 assert.ok(plantHere(s,2,3,TEMP_SHIELD));const shield=s.grid[2][3];
 s.grid[2][1]=createPlant('pea');s.grid[1][2]=createPlant('sun');
 const pea=s.grid[2][1],sun=s.grid[1][2],before=shield.hp;
 assert.ok(plantHere(s,2,2,LOAN_DOOM));
 assert.equal(pea.hp,300);assert.equal(sun.hp,300);
 assert.equal(shield.hp,before);
});
test('temporary control tool waits until zombies exist, then teleports all including submerged pool zombies',()=>{
 const s=newGame();s.skyTimer=s.spawnTimer=999;s.sun=1000;s.tempSeed=TEMP_CONTROL;
 const B=boardFor(s);assert.ok(plantHere(s,2,2,TEMP_CONTROL));const tool=s.grid[2][2];
 advance(s,20);assert.equal(s.grid[2][2],tool);
 const a=foe(s,0,200),b=foe(s,4,1200);b.submerged=true;
 advance(s,1);assert.equal(s.grid[2][2],null);
 for(const z of [a,b]){assert.equal(z.row,2);assert.equal(z.x,B.x+2.5*B.cw);assert.equal(z.y,B.y+2.55*B.ch);}
});

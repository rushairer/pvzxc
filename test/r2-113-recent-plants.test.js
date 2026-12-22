import test from 'node:test';
import assert from 'node:assert/strict';
import {newSandbox,newGame,spawn,tick,boardFor,BOARD,plantHere,activatePlant} from '../src/engine.js';
import {createPlant,premiumRecipeFor,getPlant,temporaryQuote} from '../src/model.js';
import {HIGH_NUT_SHROOM,POT_EMPEROR,DIAMOND_SHIELD,METAL_SHROOM,MAGNET_NUT,healRecent} from '../src/r2-113-recent-plants.js';
import {TEMP_SLOT_IDS} from '../src/r2-20-temporary.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
const lab=()=>newSandbox('lab',{map:'day',deckIds:['puff-nut','tallnut','marigold','ice-shroom','travel-solar-pot','travel-solar-emperor',HIGH_NUT_SHROOM]});
const pos=(s,r,c)=>({x:BOARD.x+(c+.5)*BOARD.cw,y:BOARD.y+(r+.55)*boardFor(s).ch});
const put=(s,r,c,id)=>s.grid[r][c]=createPlant(id);
function bite(s,r,c,damage){spawn(s,r,'normal',pos(s,r,c).x);Object.assign(s.zombies.at(-1),{attack:damage,biting:0,speed:0,baseSpeed:0,period:10});}
function fixedRandom(value,fn){const original=Math.random;Math.random=()=>value;try{return fn();}finally{Math.random=original;}}
test('high-cost recipes, one high nut, and diamond temporary slot',()=>{
 for(const [a,b,id,cost,hp] of [['puff-nut','tallnut',HIGH_NUT_SHROOM,400,8000],['travel-solar-pot','travel-solar-emperor',POT_EMPEROR,200,4000],['gold-shield','marigold',DIAMOND_SHIELD,200,25000],['marigold','ice-shroom',METAL_SHROOM,100,300]]){
  for(const [x,y] of [[a,b],[b,a]])assert.equal(premiumRecipeFor(x,y).id,id);
  assert.equal(getPlant(id).fusionSunCost,cost);assert.equal(getPlant(id).hp,hp);
 }
 assert.ok(TEMP_SLOT_IDS.includes(DIAMOND_SHIELD));assert.ok(temporaryQuote(newGame(),DIAMOND_SHIELD).now>=200);
 const s=lab();s.premiumFusion=true;put(s,1,1,'puff-nut');assert.equal(plantHere(s,1,1,'tallnut'),true);
 assert.equal(s.grid[1][1].id,HIGH_NUT_SHROOM);
 put(s,2,2,'puff-nut');assert.equal(plantHere(s,2,2,'tallnut'),false);
 assert.equal(plantHere(s,4,4,HIGH_NUT_SHROOM),false);
});
test('high nut absorbs each independent hit capped at ten incl. itself',()=>{
 const s=lab(),high=put(s,0,0,HIGH_NUT_SHROOM),a=put(s,2,2,'wall'),b=put(s,3,3,'wall');
 bite(s,2,2,5000);bite(s,3,3,20);bite(s,0,0,5000);
 tick(s,.05);assert.equal(high.hp,7970);assert.equal(a.hp,a.maxHp);assert.equal(b.hp,b.maxHp);
});
test('diamond shield protects rear only, not absorbed by temporary shield',()=>{
 const s=lab(),diamond=put(s,2,5,DIAMOND_SHIELD),rear=put(s,2,2,'wall'),front=put(s,2,7,'wall'),temp=put(s,2,4,'temp-shield');
 bite(s,2,2,80);bite(s,2,5,400);tick(s,.05);
 assert.equal(diamond.hp,24520);assert.equal(rear.hp,rear.maxHp);assert.equal(temp.hp,temp.maxHp);
 bite(s,2,7,50);tick(s,.05);assert.equal(diamond.hp,24520);assert.equal(temp.hp,temp.maxHp-50);
 assert.equal(front.hp,front.maxHp);
});
test('actual healing propagates to high nut and rear diamond, without recursion',()=>{
 const s=lab(),high=put(s,0,0,HIGH_NUT_SHROOM),d=put(s,2,5,DIAMOND_SHIELD),p=put(s,2,2,'wall');
 high.hp=1000;d.hp=1000;p.hp=500;
 healRecent(s,p,123);assert.equal(p.hp,623);assert.equal(high.hp,1123);assert.equal(d.hp,1123);
 healRecent(s,p,Infinity);assert.equal(high.hp,4500);assert.equal(d.hp,4500);
});
test('pot emperor regular production and manual 1000 total bypass all guards',()=>{
 const s=newGame(),pot=put(s,1,1,POT_EMPEROR),high=put(s,0,0,HIGH_NUT_SHROOM),d=put(s,1,5,DIAMOND_SHIELD),p=put(s,1,2,'wall');
 const total=()=>[pot,high,d,p].reduce((a,v)=>a+v.hp,0);
 const before=total(),sun=s.sun;
 fixedRandom(.5,()=>assert.equal(activatePlant(s,1,1),true));
 assert.equal(s.sun,sun+500);assert.equal(before-total(),1000);assert.equal(high.hp,7750);assert.equal(d.hp,24750);
 assert.equal(p.hp,3750);assert.equal(pot.hp,3750);
 fixedRandom(.5,()=>{for(let i=0;i<20;i++)tick(s,.05);});
 assert.ok(s.suns.some(u=>u.amount===50));
});
test('pot ultimate rolls at strictly below three percent and heals all',()=>{
 const s=newGame(),pot=put(s,1,1,POT_EMPEROR),high=put(s,0,0,HIGH_NUT_SHROOM);
 pot.hp=1500;high.hp=1000;
 fixedRandom(.03,()=>activatePlant(s,1,1));assert.equal(high.hp,500);assert.equal(s.bullets.length,0);
 fixedRandom(.029,()=>{high.hp=2000;pot.hp=2000;activatePlant(s,1,1);});
 assert.equal(high.hp,8000);assert.equal(pot.hp,4000);assert.equal(s.bullets.at(-1).charge,3);
});
test('metal mushroom is not magnet; stripped armor first, unarmored zombie sucked',()=>{
 const s=lab();put(s,0,0,METAL_SHROOM);const m=put(s,2,2,'magnet');m.magnetTimer=0;
 spawn(s,2,'cone',pos(s,2,3).x);const z=s.zombies.at(-1);z.speed=0;z.baseSpeed=0;
 const armor=z.armor,old=z.hp;assert.ok(armor>0);
 assert.equal(activatePlant(s,0,0),true);assert.ok(z.xcMetalLeft===10);
 tick(s,.05);assert.equal(z.armor,0);assert.equal(z.hp,old-armor);
 m.magnetTimer=0;tick(s,.05);assert.ok(z.hp<=0);
});
test('metal status expires in ten seconds without recreating lost armor',()=>{
 const s=lab();put(s,0,0,METAL_SHROOM);spawn(s,4,'cone',pos(s,4,8).x);const z=s.zombies.at(-1);z.speed=0;z.baseSpeed=0;
 activatePlant(s,0,0);for(let i=0;i<200;i++)tick(s,.05);assert.ok(z.xcMetalLeft<1e-8);
});
test('magnetic nut captures flat shot, holds life, preserves effects and releases on shovel',()=>{
 const s=lab(),nut=put(s,2,3,MAGNET_NUT),{x,y}=pos(s,2,3);
 const b={x:x-40,y:y-38,originX:x-40,originY:y-38,row:2,damage:55,life:2,speed:325,icon:'fire-pea',artPlantId:'pea',burn:5,hit:new Set(),torchCells:new Set([1])};
 const lob={...b,lob:true,lobElapsed:0,lobDuration:2,lobTargetX:x+250,lobHeight:50,hit:new Set(),torchCells:new Set()};
 s.bullets.push(b,lob);
 tick(s,.05);assert.equal(b.xcOrbitOwner,nut.xcOrbitId);assert.equal(b.life,2);assert.equal(b.burn,5);assert.equal(lob.xcOrbitOwner,undefined);
 const old=b.x;s.shovel=true;assert.ok(plantHere(s,2,3,null));tick(s,.05);
 assert.equal(b.xcOrbitOwner,undefined);assert.equal(b.speed,325);assert.ok(b.x>old);assert.equal(b.burn,5);assert.ok(b.torchCells.has(1));
});
test('new advanced plant and metal timer survive ordinary save roundtrip',()=>{
 const s=newGame();put(s,0,0,HIGH_NUT_SHROOM).hp=7200;put(s,2,2,POT_EMPEROR).sunTimer=.4;put(s,2,4,DIAMOND_SHIELD);spawn(s,3,'cone');s.zombies.at(-1).xcMetalLeft=6;
 const restored=restoreSnapshot(makeSnapshot(s));assert.equal(restored.grid[0][0].hp,7200);
 assert.equal(restored.grid[2][2].sunTimer,.4);assert.equal(restored.grid[2][4].hp,25000);assert.equal(restored.zombies[0].xcMetalLeft,6);
});

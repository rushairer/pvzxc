import test from 'node:test';
import assert from 'node:assert/strict';
import {boardFor,BOARD,newGame,newSandbox,spawn,tick,plantHere,activatePlant,ZOMBIE_TYPES,setTool,gloveAction} from '../src/engine.js';
import {createPlant,getPlant,recipeForMode,canUsePlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {NUCLEAR_MAGNET,MAGNETIC_MINE,ULTIMATE_MAGNETIC_MINE,advanceMagneticFields,startMagneticField,magneticTarget} from '../src/r2-114-magnetic-series.js';
import {METAL_SHROOM} from '../src/r2-113-recent-plants.js';
import {artStatus} from '../src/art-audit.js';
const lab=()=>newSandbox('lab',{map:'day',deckIds:['doom','magnet','potato',NUCLEAR_MAGNET,MAGNETIC_MINE,ULTIMATE_MAGNETIC_MINE]});
const put=(s,r,c,id)=>s.grid[r][c]=createPlant(id);
const x=(c)=>BOARD.x+(c+.5)*BOARD.cw;
const zAt=(s,row,type,col,hp=null,armor=null)=>{
 spawn(s,row,type,x(col));const z=s.zombies.at(-1);Object.assign(z,{speed:0,baseSpeed:0,attack:0,period:100,specialTimer:1e6});
 if(hp!==null)z.hp=z.maxHp=hp;
 if(armor!==null)z.armor=z.armorMax=armor;
 return z;
};
const run=(s,seconds)=>{for(let i=0;i<Math.round(seconds/.05);i++)tick(s,.05);};
test('new magnetic recipes resolve both directions, ordinary and ultimate modes',()=>{
 for(const [a,b,id] of [['doom','magnet',NUCLEAR_MAGNET],['potato','magnet',MAGNETIC_MINE],[NUCLEAR_MAGNET,MAGNETIC_MINE,ULTIMATE_MAGNETIC_MINE]]){
  assert.equal(recipeForMode('travel',a,b).id,id);
  assert.equal(recipeForMode('travel',b,a).id,id);
  assert.equal(recipeForMode('travel',a,b,true),null);
  assert.equal(artStatus(id),'dedicated');
 }
 assert.equal(canUsePlant('adventure',NUCLEAR_MAGNET),true);
 assert.equal(canUsePlant('adventure',MAGNETIC_MINE),true);
 assert.equal(canUsePlant('adventure',ULTIMATE_MAGNETIC_MINE),false);
 assert.equal(recipeForMode('adventure',NUCLEAR_MAGNET,MAGNETIC_MINE),null);
 const s=lab();put(s,2,2,'doom');assert.ok(plantHere(s,2,2,'magnet'));assert.equal(s.grid[2][2].id,NUCLEAR_MAGNET);
 put(s,2,4,'potato');s.cooldowns={};assert.ok(plantHere(s,2,4,'magnet'));assert.equal(s.grid[2][4].id,MAGNETIC_MINE);
 setTool(s,'glove');assert.ok(gloveAction(s,2,2));assert.ok(gloveAction(s,2,4));assert.equal(s.grid[2][4].id,ULTIMATE_MAGNETIC_MINE);assert.equal(s.grid[2][2],null);
});
test('nuclear magnet: exact cost 25, no crater, energy regains one per second, capped',()=>{
 const s=lab(),p=put(s,2,2,NUCLEAR_MAGNET);p.magnetTimer=0;
 zAt(s,2,'bucket',4,10000,400);
 const ordinary=zAt(s,2,'normal',3,10000,0);
 const outside=zAt(s,2,'normal',8,10000,0);
 tick(s,.05);assert.equal(p.xcMagEnergy,75);assert.equal(ordinary.hp,8200);assert.equal(outside.hp,10000);assert.equal(s.craters.length,0);
 s.zombies=[];run(s,1);assert.equal(p.xcMagEnergy,76);
 p.xcMagEnergy=99;run(s,3);assert.equal(p.xcMagEnergy,100);
});
test('nuclear magnet: nonmetal armor is not absorbed; metalized cone armor first, then body if unarmored',()=>{
 const s=lab(),p=put(s,2,2,NUCLEAR_MAGNET);p.magnetTimer=0;
 const cone=zAt(s,2,'cone',4,10000,200);tick(s,.05);assert.equal(cone.armor,200);assert.equal(p.xcMagEnergy,100);
 put(s,0,0,METAL_SHROOM);assert.ok(activatePlant(s,0,0));p.magnetTimer=0;tick(s,.05);
 assert.equal(cone.armor,0);assert.equal(p.xcMagEnergy,75);
 p.magnetTimer=0;tick(s,.05);assert.ok(cone.hp<=0);assert.equal(p.xcMagEnergy,50);
});
test('nuclear magnet depletion self-blasts one additional time without crater',()=>{
 const s=lab(),p=put(s,2,2,NUCLEAR_MAGNET);p.xcMagEnergy=25;p.magnetTimer=0;
 zAt(s,2,'bucket',4,10000,400);const q=zAt(s,2,'normal',3,10000,0);
 tick(s,.05);assert.equal(s.grid[2][2],null);assert.equal(q.hp,6400);assert.equal(s.craters.length,0);
});
test('magnetic mine arms like potato, triggers on contact even nonmetal, field is full-screen',()=>{
 const s=lab(),p=put(s,2,2,MAGNETIC_MINE),normal=zAt(s,2,'normal',2,10000,0),metal=zAt(s,4,'bucket',8,10000,1000);
 tick(s,.05);assert.equal(s.xcMagneticFields.length,0);
 p.age=16;tick(s,.05);assert.equal(s.grid[2][2],null);assert.equal(s.xcMagneticFields[0].left,5);
 run(s,1);assert.equal(metal.hp,9940);assert.equal(metal.armor,1000);assert.equal(normal.hp,10000);
 run(s,4);assert.equal(metal.hp,3700);assert.equal(metal.armor,0);assert.equal(normal.hp,10000);assert.equal(s.xcMagneticFields.length,0);
});
test('magnetic field: fixed 60Hz damage ignores armor and applies to leader, control immune and no armor',()=>{
 const s=newGame(),p=createPlant(MAGNETIC_MINE);
 const leader=zAt(s,1,'football-general',8,100000,10000);
 const car=zAt(s,3,'zomboni',8,100000,0);
 const raw=zAt(s,2,'normal',8,100000,0);raw.xcMetalLeft=10;
 const nonmetal=zAt(s,4,'cone',8,100000,5000);
 startMagneticField(s,p,false);
 for(let i=0;i<300;i++)advanceMagneticFields(s,1/60,ZOMBIE_TYPES);
 assert.equal(leader.hp,39700);assert.equal(leader.armor,0);assert.equal(car.hp,49700);assert.equal(raw.hp,49700);assert.equal(nonmetal.hp,100000);assert.equal(nonmetal.armor,5000);
 assert.equal(magneticTarget(nonmetal,ZOMBIE_TYPES),false);
});
test('body damage bypasses armor even when armor is greater than remaining body HP',()=>{
 const s=newGame();const z=zAt(s,2,'bucket',8,1000,995);
 startMagneticField(s,createPlant(MAGNETIC_MINE),false);
 advanceMagneticFields(s,.05,ZOMBIE_TYPES);assert.equal(z.hp,997);assert.equal(z.armor,995);
 advanceMagneticFields(s,.05,ZOMBIE_TYPES);assert.equal(z.hp,0);
});
test('ultimate mine: ten underground pulls only then surface, blast every pull, 100 energy intact',()=>{
 const s=lab(),p=put(s,2,2,ULTIMATE_MAGNETIC_MINE);
 for(let i=0;i<10;i++){p.magnetTimer=0;zAt(s,2,'bucket',4,10000,400);tick(s,.05);
  assert.equal(p.xcMagAbsorbed,i+1);assert.equal(p.xcMagEnergy,100);assert.equal(p.xcMagSurfaced,i===9);s.zombies=[];
 }
 assert.equal(s.craters.length,0);
 p.magnetTimer=0;zAt(s,2,'bucket',4,10000,400);tick(s,.05);assert.equal(p.xcMagEnergy,90);
 s.zombies=[];run(s,3);assert.equal(p.xcMagEnergy,90);
});
test('ultimate mine: approach raises it, touch starts 10 second field',()=>{
 const s=lab(),p=put(s,2,2,ULTIMATE_MAGNETIC_MINE),z=zAt(s,2,'normal',2.6,100000,0);
 tick(s,.05);assert.equal(p.xcMagSurfaced,true);assert.equal(p.xcMagEnergy,100);
 z.x=x(2);tick(s,.05);assert.equal(s.grid[2][2],null);assert.equal(s.xcMagneticFields[0].left,10);
});
test('ultimate mine: depletion starts field; frame damage then outright kill of metal leaders',()=>{
 const s=lab(),p=put(s,2,2,ULTIMATE_MAGNETIC_MINE);p.xcMagSurfaced=true;p.xcMagEnergy=10;p.magnetTimer=0;
 zAt(s,2,'bucket',4,10000,400);tick(s,.05);assert.equal(s.grid[2][2],null);assert.equal(s.xcMagneticFields[0].left,10);
 const leader=zAt(s,4,'ultimate-mecha-nut',8,300000,0);
 const ordinary=zAt(s,0,'normal',8,100000,0);
 const raw=zAt(s,1,'normal',8,100000,0);raw.xcMetalLeft=10;
 for(let i=0;i<100;i++)advanceMagneticFields(s,.05,ZOMBIE_TYPES);
 assert.equal(leader.hp,298500);assert.equal(raw.hp,98500);assert.equal(ordinary.hp,100000);
 for(let i=0;i<100;i++)advanceMagneticFields(s,.05,ZOMBIE_TYPES);
 assert.equal(leader.hp,0);assert.equal(raw.hp,0);assert.equal(ordinary.hp,100000);assert.equal(s.xcMagneticFields.length,0);
});
test('save roundtrip retains energy, underground count, surface status and fractional field time',()=>{
 const s=newGame(),p=put(s,0,0,NUCLEAR_MAGNET),q=put(s,1,1,ULTIMATE_MAGNETIC_MINE),u=put(s,2,2,ULTIMATE_MAGNETIC_MINE);
 p.xcMagEnergy=39;p.xcMagRegen=.45;q.xcMagAbsorbed=8;u.xcMagSurfaced=true;u.xcMagEnergy=20;
 startMagneticField(s,createPlant(MAGNETIC_MINE),false);advanceMagneticFields(s,.013,ZOMBIE_TYPES);
 const r=restoreSnapshot(makeSnapshot(s));assert.equal(r.grid[0][0].xcMagEnergy,39);assert.equal(r.grid[0][0].xcMagRegen,.45);
 assert.equal(r.grid[1][1].xcMagAbsorbed,8);assert.equal(r.grid[1][1].xcMagSurfaced,false);assert.equal(r.grid[2][2].xcMagSurfaced,true);assert.equal(r.grid[2][2].xcMagEnergy,20);
 assert.deepEqual(r.xcMagneticFields,s.xcMagneticFields);
});

test('real pool battle: metalization expires normally and final execution checks current status on every row',()=>{
 const s=newSandbox('lab',{map:'pool'}),p=put(s,0,0,ULTIMATE_MAGNETIC_MINE);p.xcMagSurfaced=true;
 const early=zAt(s,1,'normal',8,10000,0),late=zAt(s,4,'normal',8,10000,0),water=zAt(s,2,'bucket',8,10000,1000);
 early.xcMetalLeft=1;
 startMagneticField(s,p,true);s.grid[0][0]=null;
 run(s,2);assert.ok(early.xcMetalLeft<1e-8);assert.ok(early.hp<10000&&early.hp>9500);
 put(s,0,0,METAL_SHROOM);assert.ok(activatePlant(s,0,0)); // refresh at 2s
 early.xcMetalLeft=0; // test current, nonmetal state at end independently
 run(s,8);assert.equal(s.xcMagneticFields.length,0);assert.equal(late.hp,0);assert.equal(water.hp,0);assert.ok(early.hp>0);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {createPlant,getPlant,recipeForMode,costFor} from '../src/model.js';
import {newGame,newAdventure,newTravel,boardFor,tick,spawn,plantHere,canPlantHere} from '../src/engine.js';
import {MYSTERY_CHALLENGE,readTravelProgress,recordTravelVictory} from '../src/levels.js';
import {MYSTERY_KING as K,MYSTERY_QUEEN as Q,mysteryUnlocked} from '../src/r88-mystery.js';
import {makeSnapshot,restoreSnapshot,saveTravel,listCampaignSaves} from '../src/save.js';
const field=()=>{const s=newGame();s.spawnTimer=999;s.skyTimer=999;return s;};
const step=(s,n)=>{for(let i=0;i<n;i++)tick(s,.05);};
const enemy=(s,r,c,hp)=>{const B=boardFor(s);spawn(s,r,'normal',B.x+(c+.5)*B.cw);const z=s.zombies.at(-1);z.hp=z.maxHp=hp;z.speed=z.baseSpeed=z.attack=z.armor=0;return z;};
test('R88 triple sun: ordinary fusion, same twin interval, three separate 25-sun pickups',()=>{
 const s=field(),spec=getPlant('triple-sun');
 assert.equal(recipeForMode('adventure','sun','twin-sun').id,spec.id);
 assert.equal(spec.ultimate,false);assert.equal(spec.sunInterval,getPlant('twin-sun').sunInterval);assert.equal(spec.sun,3*getPlant('sun').sun);
 const p=s.grid[2][2]=createPlant(spec);p.sunTimer=0;step(s,1);assert.deepEqual(s.suns.map(u=>u.amount),[25,25,25]);assert.equal(new Set(s.suns.map(u=>u.x)).size,3);
});
test('R88 both mystery recipes and bidirectional switches are available in adventure and travel',()=>{
 for(const mode of ['adventure','travel']){
  assert.equal(recipeForMode(mode,'v10-ice-scaredy','solar-scared').id,K);
  assert.equal(recipeForMode(mode,'hypno-scared','v10-ice-scaredy').id,Q);
  assert.equal(recipeForMode(mode,K,'hypno').id,Q);assert.equal(recipeForMode(mode,Q,'sun').id,K);
 }
 const s=field();s.decks=[getPlant('sun'),getPlant('hypno')];s.sun=1000;const p=s.grid[2][2]=createPlant(K);p.hp=152;p.fireTimer=.31;p.platform='roof';p.platformHp=201;p.cover=999;p.pumpkinShell=true;
 assert.ok(plantHere(s,2,2,'hypno'));assert.equal(s.grid[2][2],p);assert.equal(p.id,Q);assert.equal(p.hp,152);assert.equal(p.fireTimer,.31);assert.equal(p.platformHp,201);assert.equal(p.cover,999);
 assert.ok(plantHere(s,2,2,'sun'));assert.equal(p.id,K);assert.equal(p.hp,152);
});
test('R88 ice-light spores slow and create five base sun per hit; fear suppresses both forms',()=>{
 const s=field(),p=s.grid[2][1]=createPlant(K);p.fireTimer=0;const z=enemy(s,2,4,1000);
 assert.equal(getPlant(K).interval,getPlant('scaredy').interval/2);assert.equal(getPlant(Q).interval,getPlant(K).interval);
 step(s,25);assert.ok(z.hp<1000);assert.ok(z.slow>0);assert.deepEqual(s.suns.map(u=>u.amount),[5]);
 for(const id of [K,Q]){const a=field(),q=a.grid[2][1]=createPlant(id);q.fireTimer=0;enemy(a,2,2,1000);step(a,20);assert.equal(a.bullets.length,0);assert.ok(q.r43Crouch>.9);}
});
test('R88 ice-hypno lethal hit converts one zombie into living allied combatant',()=>{
 const s=field(),p=s.grid[2][1]=createPlant(Q);p.fireTimer=0;const z=enemy(s,2,4,20);step(s,25);
 assert.equal(z.charmed,true);assert.ok(z.hp>0);assert.equal(z.dead,false);assert.equal(s.suns.length,0);
});
test('R88 mystery trial completion unlocks one independent, normal-price slot across modes and snapshots',()=>{
 const l=MYSTERY_CHALLENGE;
 assert.deepEqual(l.required,[K,Q,'v10-ice-scaredy']);assert.ok(l.spawnCount>=90);assert.equal(l.flags,4);
 const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
 const s=newTravel(l.id);assert.equal(s.mysteryUnlocked,false);assert.equal(canPlantHere(s,2,2,K,{mystery:true}),false);assert.throws(()=>newTravel(l.id,['sun',K,Q]));
 s.phase='won';saveTravel(s,storage);const progress=readTravelProgress(storage);assert.ok(mysteryUnlocked(progress));assert.ok(listCampaignSaves(storage).some(x=>x.id===l.id));
 const a=restoreSnapshot(makeSnapshot(newAdventure('adventure-10')),progress);a.sun=1000;a.mysterySeed=K;a.mysteryCooldown=0;
 assert.ok(plantHere(a,0,0,K,{mystery:true}));assert.equal(a.sun,1000-costFor(K));assert.equal(a.grid[0][0].id,K);assert.equal(a.specialCooldown,0);assert.ok(a.mysteryCooldown>0);
 a.mysterySeed=Q;assert.equal(plantHere(a,0,1,Q,{mystery:true}),false);const restored=restoreSnapshot(makeSnapshot(a));assert.equal(restored.mysteryUnlocked,true);assert.equal(restored.mysterySeed,Q);assert.equal(restored.mysteryCooldown,a.mysteryCooldown);
 const t=newTravel('classic-survival',null,progress);t.sun=1000;t.mysterySeed=Q;assert.ok(plantHere(t,0,0,Q,{mystery:true}));assert.equal(t.sun,1000-costFor(Q));assert.equal(t.grid[0][0].id,Q);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {getPlant,createPlant,recipeForMode,costFor} from '../src/model.js';
import {newGame,newAdventure,newTravel,boardFor,tick,spawn,plantHere,canPlantHere,fireCherryEmperorRing} from '../src/engine.js';
import {CHERRY_MYSTERY_CHALLENGE,MYSTERY_CHALLENGE,readTravelProgress} from '../src/levels.js';
import {CHERRY_EMPEROR as E,MYSTERY_KING as K,MYSTERY_QUEEN as Q,mysteryAvailable} from '../src/r88-mystery.js';
import {makeSnapshot,restoreSnapshot,saveTravel,listCampaignSaves} from '../src/save.js';
const field=()=>{const s=newGame();s.spawnTimer=999;s.skyTimer=999;return s;};
function enemy(s,r,x,hp){spawn(s,r,'normal',x);const z=s.zombies.at(-1);z.hp=z.maxHp=hp;z.speed=z.baseSpeed=z.attack=z.armor=0;return z;}
test('R92 both emperor squash formulas and inherited squash combat stats',()=>{
 for(const mode of ['adventure','travel']){assert.equal(recipeForMode(mode,'v6-cherry-squash','cherry').id,E);assert.equal(recipeForMode(mode,'squash','second-cherry').id,E);}
 const p=getPlant(E),base=getPlant('v6-cherry-squash');assert.equal(base.name,'樱桃窝瓜');assert.deepEqual(p.squash,base.squash);assert.deepEqual(p.miniSquash,base.miniSquash);assert.equal(p.damage,base.damage);assert.equal(p.mystery,true);assert.equal(p.ultimate,false);
});
test('R92 squash attack produces exactly twenty actual radial super-cherry projectiles and removes the squash body',()=>{
 const s=field(),B=boardFor(s),r=2,c=4,x=B.x+(c+.5)*B.cw;const p=s.grid[r][c]=createPlant(E);
 p.miniTimer=999;p.fireTimer=999;p.squashWindup=.55;const z=enemy(s,r,x+20,2500);
 tick(s,.05);assert.equal(s.grid[r][c],null);assert.ok(z.hp<=0);
 const b=s.bullets.filter(b=>b.radialCherry);assert.equal(b.length,20);
 const spec=getPlant('super-cherry');
 for(let i=0;i<20;i++){assert.ok(Math.abs(b[i].angle-i*Math.PI/10)<1e-10);assert.ok(Math.abs(Math.hypot(b[i].speed,b[i].vy)-325)<1e-8);assert.equal(b[i].damage,spec.damage);assert.deepEqual(b[i].splash,spec.splash);}
 const restored=restoreSnapshot(makeSnapshot(s));assert.equal(restored.bullets.filter(b=>b.radialCherry).length,20);
 assert.deepEqual(restored.bullets.map(b=>[b.angle,b.speed,b.vy]),s.bullets.map(b=>[b.angle,b.speed,b.vy]));
});
test('R92 radial super-cherry rounds hit outside original lane and travel in all directions',()=>{
 const s=field(),B=boardFor(s),x=B.x+4.5*B.cw,y=B.y+2.55*B.ch;
 const target=enemy(s,1,x,10000);fireCherryEmperorRing(s,2,x,y);
 const up=s.bullets.find(b=>Math.abs(b.angle-1.5*Math.PI)<1e-8);
 assert.ok(up.vy<0);const hp=target.hp;
 for(let i=0;i<14;i++)tick(s,.05);
 assert.ok(target.hp<hp,'vertical projectiles deal actual damage in adjacent lane');
});
test('R92 separate mystery challenge rewards preserve first challenge and old saves',()=>{
 const l=CHERRY_MYSTERY_CHALLENGE,storage=(()=>{const map=new Map();return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};})();
 assert.deepEqual(l.required,[E,'v6-cherry-squash']);assert.ok(['cherry','squash','second-cherry'].every(id=>l.deckIds.includes(id)));
 let s=newTravel(l.id);assert.equal(s.mysteryUnlocked,false);assert.throws(()=>newTravel(l.id,[E,'sun']));
 s.phase='won';saveTravel(s,storage);let progress=readTravelProgress(storage);assert.ok(progress.completedLevels.includes(l.id));assert.ok(listCampaignSaves(storage).some(x=>x.id===l.id));
 const a=restoreSnapshot(makeSnapshot(newAdventure('adventure-10')),progress);a.sun=2000;
 assert.ok(mysteryAvailable(a,E));assert.equal(mysteryAvailable(a,K),false);assert.equal(a.mysterySeed,E);assert.ok(plantHere(a,0,0,E,{mystery:true}));assert.equal(a.sun,2000-costFor(E));
 const old=makeSnapshot(newAdventure('adventure-10'));old.state.mysteryUnlocked=true;delete old.state.mysteryPlants;
 const migrated=restoreSnapshot(old);assert.ok(mysteryAvailable(migrated,K)&&mysteryAvailable(migrated,Q));assert.equal(mysteryAvailable(migrated,E),false);
 s=newTravel(MYSTERY_CHALLENGE.id,null,progress);s.phase='won';saveTravel(s,storage);progress=readTravelProgress(storage);
 const both=newTravel('classic-survival',null,progress);assert.ok([K,Q,E].every(id=>mysteryAvailable(both,id)));assert.deepEqual(restoreSnapshot(makeSnapshot(both)).mysteryPlants,both.mysteryPlants);
});

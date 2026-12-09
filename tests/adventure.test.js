import test from 'node:test';
import assert from 'node:assert/strict';
import {newAdventure,newGame,plantHere,tick,spawn} from '../src/engine.js';
import {ADVENTURE_ONE,recordAdventureVictory,readAdventureProgress,ADVENTURE_SAVE_KEY,ADVENTURE_PROGRESS_KEY} from '../src/levels.js';
import {saveAdventure,loadAdventure,saveGame,loadGame,SAVE_PREFIX} from '../src/save.js';
import {recipeFor} from '../src/model.js';
import {sunflowerPartsPose} from '../src/animation.js';
const storage=()=>{const m=new Map();return {getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
test('first adventure initializes documented resources and pauses enemy spawning during tutorial',()=>{
 const s=newAdventure();assert.equal(s.sun,500);assert.equal(s.coins,3000);
 assert.deepEqual(s.decks.map(p=>p.id),['sun','pea']);s.spawnTimer=0;
 for(let i=0;i<1000;i++)tick(s,.05);
 assert.equal(s.spawnCount,0);assert.equal(s.flags,0);
});
test('tutorial completes through actual drag-engine planting and four-pea fusion',()=>{
 const s=newAdventure();assert.ok(plantHere(s,0,0,'sun'));assert.equal(s.tutorialStep,1);
 assert.ok(plantHere(s,0,0,'pea'));assert.equal(s.tutorialStep,2);assert.equal(s.bonusPeas,3);
 assert.equal(recipeFor('split-pea','pea').id,'gatling-pea');
 const before=s.sun;
 for(let i=0;i<4;i++){if(i===3)s.cooldowns.pea=0;assert.ok(plantHere(s,1,1,'pea'));}
 assert.equal(s.grid[1][1].id,'gatling-pea');assert.equal(s.bonusPeas,0);assert.equal(s.tutorialStep,3);assert.equal(s.sun,before-100);
});
test('finite mode spawns only normal enemies and wins after final live enemy is cleared',()=>{
 const s=newAdventure();s.tutorialStep=3;s.spawnCount=ADVENTURE_ONE.spawnCount-1;s.spawnTimer=0;
 tick(s,.05);assert.equal(s.spawnCount,ADVENTURE_ONE.spawnCount);assert.equal(s.zombies[0].type,'normal');assert.equal(s.flags,1);assert.equal(s.phase,'playing');
 s.zombies[0].hp=0;tick(s,.05);assert.equal(s.phase,'won');
 const count=s.spawnCount;tick(s,.05);assert.equal(s.spawnCount,count);
});
test('loss is not a victory even after final spawn',()=>{
 const s=newAdventure();s.tutorialStep=3;s.spawnCount=ADVENTURE_ONE.spawnCount;s.mowers.fill(false);
 spawn(s,0,'normal',-100);tick(s,.05);assert.equal(s.phase,'lost');
});
test('adventure saves and completion are isolated from historical endless saves',()=>{
 const store=storage(),legacy=newGame();legacy.sun=777;saveGame(legacy,'auto',store);
 const old=store.getItem(SAVE_PREFIX+'auto'),s=newAdventure();s.tutorialStep=2;s.bonusPeas=2;s.sun=123;
 saveAdventure(s,store);assert.ok(store.getItem(ADVENTURE_SAVE_KEY));assert.equal(store.getItem(SAVE_PREFIX+'auto'),old);
 const r=loadAdventure(store);assert.equal(r.bonusPeas,2);assert.equal(r.tutorialStep,2);assert.equal(r.sun,123);assert.equal(r.decks.length,2);assert.equal(loadGame('auto',store).sun,777);
 assert.equal(recordAdventureVictory(r,store),false);r.phase='won';assert.ok(recordAdventureVictory(r,store));assert.ok(store.getItem(ADVENTURE_PROGRESS_KEY));assert.deepEqual(readAdventureProgress(store).unlocked,['sun','pea','cherry']);
});
test('sunflower organs animate independently and deterministically',()=>{
 const a=sunflowerPartsPose({age:1}),b=sunflowerPartsPose({age:1.55});
 assert.notDeepEqual(a,b);assert.deepEqual(a,sunflowerPartsPose({age:1},100));assert.ok(Math.abs(a.head)<=.08);
});

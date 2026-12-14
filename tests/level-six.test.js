import test from 'node:test';
import assert from 'node:assert/strict';
import {newAdventure,spawn,tick,plantHere,BOARD,ZOMBIE_TYPES} from '../src/engine.js';
import {ADVENTURE_SIX,adventureEnemy,canStartAdventure,readAdventureProgress,recordAdventureVictory,rewardLabel,ADVENTURE_PROGRESS_KEY} from '../src/levels.js';
import {getPlant,createPlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
const field=()=>{const s=newAdventure(ADVENTURE_SIX.id);s.spawnTimer=999;s.skyTimer=999;return s;};
const hit=(s,z,damage)=>{s.bullets.push({x:z.x-1,y:z.y-24,row:z.row,damage,life:1,speed:0,icon:'pea',hit:new Set(),torchCells:new Set()});tick(s,.01);};
test('sixth level metadata, sequential unlock and reward record',()=>{
 const s=field();assert.equal(s.grid[0].length,10);assert.equal(s.tutorialStep,3);assert.equal(s.sun,500);assert.equal(s.coins,3000);assert.equal(ADVENTURE_SIX.flags,2);
 assert.deepEqual(new Set(Array.from({length:18},(_,i)=>adventureEnemy(ADVENTURE_SIX,i))),new Set(ADVENTURE_SIX.enemies));
 assert.ok(s.decks.some(p=>p.id==='chomper'));assert.equal(rewardLabel(ADVENTURE_SIX,getPlant),'惊喜礼盒');
 const m=new Map(),store={getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v)};s.phase='won';assert.equal(recordAdventureVictory(s,store),false);
 store.setItem(ADVENTURE_PROGRESS_KEY,JSON.stringify({completedLevels:Array.from({length:5},(_,i)=>'adventure-'+(i+1)),custom:42}));
 assert.ok(canStartAdventure(s.levelId,readAdventureProgress(store)));assert.ok(recordAdventureVictory(s,store));assert.ok(readAdventureProgress(store).unlocked.includes('gift-box'));assert.equal(JSON.parse(store.getItem(ADVENTURE_PROGRESS_KEY)).custom,42);
});
test('body health depletion creates each full next form, including after restoring partial body health',()=>{
 let s=field();s.spawnCount=ADVENTURE_SIX.spawnCount;spawn(s,2,'diamond-box',1000);s.zombies[0].speed=0;
 hit(s,s.zombies[0],1000);assert.equal(s.zombies[0].hp,4000);assert.equal(s.zombies[0].armor,0);s=restoreSnapshot(makeSnapshot(s));assert.equal(s.zombies[0].hp,4000);assert.equal(s.zombies[0].armor,0);
 for(const next of ['gold-box','silver-box','cone']){const old=s.zombies[0];hit(s,old,old.hp+5000);assert.equal(s.zombies.length,1);assert.equal(s.zombies[0].type,next);assert.equal(s.zombies[0].hp,ZOMBIE_TYPES[next].hp);assert.equal(s.phase,'playing');assert.equal(s.zombies[0].row,2);assert.ok(Math.abs(s.zombies[0].x-1000)<2);}
 hit(s,s.zombies[0],1000);assert.equal(s.phase,'won');
});
test('direct swallow of nested zombie does not create the next form',()=>{
 const s=field();s.grid[1][2]=createPlant('chomper');spawn(s,1,'diamond-box',BOARD.x+2.8*BOARD.cw);tick(s,.05);assert.equal(s.zombies.length,0);assert.ok(s.grid[1][2].digestTimer>0);
});
test('pea chomper fires no normal pea, then emits a piercing 80 damage roll after three seconds',()=>{
 let s=field();s.grid[1][2]=createPlant('pea-chomper');spawn(s,1,'normal',1200);s.zombies[0].speed=0;for(let i=0;i<80;i++)tick(s,.05);assert.equal(s.bullets.length,0);
 s.zombies[0].x=BOARD.x+2.8*BOARD.cw;tick(s,.05);assert.ok(s.grid[1][2].digestTimer>29);for(let i=0;i<30;i++)tick(s,.05);s=restoreSnapshot(makeSnapshot(s));for(let i=0;i<29;i++)tick(s,.05);assert.equal(s.bullets.length,0);tick(s,.05);assert.equal(s.bullets.length,1);assert.equal(s.bullets[0].projectileKind,'corpse-roll');assert.equal(s.bullets[0].damage,80);assert.equal(s.bullets[0].through,true);
});

test('R101 old armored nested zombie can still open its original layer after loading',()=>{let s=field();spawn(s,2,'diamond-box',1000);const z=s.zombies[0];delete z.bodyShellArt;z.hp=4000;z.maxHp=5000;z.armor=2000;z.speed=0;s=restoreSnapshot(makeSnapshot(s));assert.equal(s.zombies[0].armor,2000);hit(s,s.zombies[0],2000);assert.equal(s.zombies.length,1);assert.equal(s.zombies[0].type,'gold-box');assert.equal(s.zombies[0].hp,3000);});

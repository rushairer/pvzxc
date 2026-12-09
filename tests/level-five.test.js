import test from 'node:test';
import assert from 'node:assert/strict';
import {newAdventure,newGame,spawn,tick,plantHere,particles,MAX_EFFECTS} from '../src/engine.js';
import {ADVENTURE_FIVE,adventureEnemy,canStartAdventure,readAdventureProgress,recordAdventureVictory,ADVENTURE_PROGRESS_KEY} from '../src/levels.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {createPlant} from '../src/model.js';
const step=(s,n)=>{for(let i=0;i<n;i++)tick(s,.05);};
test('fifth level uses documented layout, resources, enemy roster and distinct victory reward',()=>{
 const s=newAdventure(ADVENTURE_FIVE.id);assert.equal(s.grid[0].length,10);assert.equal(s.sun,500);assert.equal(s.coins,3000);assert.equal(s.tutorialStep,3);
 assert.equal(ADVENTURE_FIVE.reward,'chomper');assert.equal(ADVENTURE_FIVE.flags,2);
 assert.deepEqual(new Set(Array.from({length:24},(_,i)=>adventureEnemy(ADVENTURE_FIVE,i))),new Set(ADVENTURE_FIVE.enemies));
 s.spawnCount=23;s.spawnTimer=0;tick(s,.05);assert.equal(s.zombies[0].type,'pea-zombie');assert.equal(s.flags,2);assert.equal(s.phase,'playing');s.zombies[0].hp=0;tick(s,.05);assert.equal(s.phase,'won');
 const m=new Map(),store={getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v)};
 assert.equal(recordAdventureVictory(s,store),false);store.setItem(ADVENTURE_PROGRESS_KEY,JSON.stringify({completedLevels:['adventure-1','adventure-2','adventure-3','adventure-4']}));
 assert.ok(canStartAdventure(s.levelId,readAdventureProgress(store)));assert.ok(recordAdventureVictory(s,store));assert.ok(readAdventureProgress(store).unlocked.includes('chomper'));
});
test('hostile pea is timed, ignores low plants, hits nearest body and round-trips mid-flight',()=>{
 let s=newAdventure(ADVENTURE_FIVE.id);s.spawnTimer=999;s.skyTimer=999;s.grid[2][5]=createPlant('spikeweed');s.grid[2][3]=createPlant('wall');s.grid[2][2]=createPlant('wall');spawn(s,2,'pea-zombie',1200);s.zombies[0].speed=0;
 step(s,29);assert.equal(s.bullets.length,0);step(s,1);assert.equal(s.bullets[0].hostile,true);assert.equal(s.bullets[0].damage,20);
 s=restoreSnapshot(makeSnapshot(s));assert.equal(s.bullets[0].hostile,true);assert.equal(s.tutorialStep,3);step(s,40);
 assert.ok(s.grid[2][3].hp<4000);assert.equal(s.grid[2][2].hp,4000);assert.equal(s.grid[2][5].hp,s.grid[2][5].maxHp);
});
test('visual effect budget never truncates gameplay projectiles',()=>{
 const s=newGame();particles(s,0,0,'#fff',MAX_EFFECTS+100);assert.equal(s.effects.length,MAX_EFFECTS);particles(s,0,0,'#fff',20);assert.equal(s.effects.length,MAX_EFFECTS);
});

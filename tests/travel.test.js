import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,newTravel,tick,spawn,boardFor} from '../src/engine.js';
import {TRAVEL_ONE,travelDoomShot,travelDoomInterval,recordAdventureVictory} from '../src/levels.js';
import {createPlant} from '../src/model.js';
import {saveGame,saveTravel,loadTravel,loadGame,TRAVEL_SAVE_KEY} from '../src/save.js';
function store(){const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};}
test('travel starts with independent board, resources, required cards and finite flags',()=>{
 const s=newTravel();assert.equal(s.mode,'travel');assert.equal(boardFor(s).cols,10);assert.equal(s.sun,1000);assert.equal(s.coins,3000);assert.equal(TRAVEL_ONE.flags,2);
 for(const id of ['gatling-pea','doom','doom-gatling'])assert.ok(s.decks.some(p=>p.id===id));
 s.spawnCount=TRAVEL_ONE.spawnCount;tick(s,.05);assert.equal(s.phase,'won');assert.equal(recordAdventureVictory(s,store()),false);
});
test('travel stages change large shell cadence without changing legacy stats',()=>{
 assert.deepEqual(Array.from({length:16},(_,i)=>travelDoomShot(i+1,0).damage),[...Array(15).fill(300),1800]);
 assert.equal(travelDoomInterval(16,0),4.5);assert.equal(travelDoomInterval(16,1),1.5);
 assert.deepEqual([1,2,3,4].map(i=>travelDoomShot(i,2).damage),[300,300,300,1800]);
 const s=newTravel();s.spawnTimer=99;s.grid[0][0]=createPlant('doom-gatling');s.grid[0][0].shotsFired=12;
 spawn(s,0,'garg',1300);
 for(let i=0;i<20;i++)tick(s,.05);
 assert.deepEqual(s.bullets.map(b=>b.damage),[300,300,300,1800]);assert.equal(s.bullets[3].visualKind,'doom-large');
 assert.ok(s.grid[0][0].fireTimer>4.2);
});
test('travel save preserves shell counter and never overwrites historical slots',()=>{
 const st=store(),old=newGame();saveGame(old,'slot1',st);const previous=st.getItem('pvzxc.endless.v1.slot1');
 const s=newTravel();s.grid[0][9]=createPlant('doom-gatling');s.grid[0][9].shotsFired=13;s.flags=1;
 saveTravel(s,st);assert.ok(st.getItem(TRAVEL_SAVE_KEY));assert.equal(st.getItem('pvzxc.endless.v1.slot1'),previous);
 const t=loadTravel(st);assert.equal(t.grid[0][9].shotsFired,13);assert.equal(t.flags,1);assert.equal(t.mode,'travel');assert.equal(loadGame('slot1',st).mode,'endless');
});
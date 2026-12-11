import test from 'node:test';
import assert from 'node:assert/strict';
import {ADVENTURE_LEVELS,canStartAdventure,readAdventureProgress,recordAdventureVictory} from '../src/levels.js';
import {newAdventure,tick,plantHere,boardFor} from '../src/engine.js';
import {getPlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot,saveAdventure,loadAdventure} from '../src/save.js';
function store(){const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};}
test('adventure 41–45 match verified roof flags, resources, rewards and sequential unlock order',()=>{
 const st=store();assert.equal(ADVENTURE_LEVELS.length,45);
 for(const l of ADVENTURE_LEVELS.slice(0,40)){const prior=newAdventure(l.id);prior.phase='won';assert.equal(recordAdventureVictory(prior,st),true);}
 const expected=[[41,3,'marigold'],[42,3,'melon'],[43,4,'cobcannon'],[44,4,null],[45,4,['lightning-onion','clear-spring-chrysanthemum','ice-blade-snow-lotus','frozen-pear','passion-double-cannon','small-pine-stove']]];
 for(const [n,flags,reward] of expected){const l=ADVENTURE_LEVELS[n-1],s=newAdventure(l.id);assert.equal(l.flags,flags);assert.equal(l.map,'roof');assert.equal(l.sourceRows,5);assert.equal(s.sun,n===45?0:300);assert.deepEqual(l.reward,reward);assert.ok(l.deckIds.every(getPlant));assert.ok(l.enemies.length);assert.equal(canStartAdventure(l.id,readAdventureProgress(st)),true);s.phase='won';assert.equal(recordAdventureVictory(s,st),true);saveAdventure(s,st);assert.equal(loadAdventure(st,l.id).levelId,l.id);}
 const p=readAdventureProgress(st);for(const id of expected[4][2])assert.ok(p.unlocked.includes(id));
});
test('adventure 45 is a true seven-card, three-second roof conveyor with a free initial flowerpot',()=>{
 const s=newAdventure('adventure-45');assert.equal(s.mode,'adventure');assert.equal(boardFor(s).terrain,'roof');assert.equal(s.decks.length,1);assert.equal(s.decks[0].id,'flowerpot');assert.equal(s.sun,0);assert.equal(s.conveyorTimer,3);assert.equal(s.tutorialStep,3);
 for(let i=0;i<59;i++)tick(s,.05);assert.equal(s.decks.length,1);tick(s,.05);assert.equal(s.decks.length,2);assert.ok(s.decks.every(p=>['flowerpot','cabbage','kernel','melon','umbrella','ice-shroom','jalapeno'].includes(p.id)));
 assert.ok(plantHere(s,0,0,'flowerpot'));assert.equal(s.sun,0);assert.equal(s.decks.length,1);assert.equal(s.grid[0][0].id,'flowerpot');
});
test('adventure 45 conveyor queue and timer survive independent save/load; 44 remains separate',()=>{
 const s=newAdventure('adventure-45');for(let i=0;i<37;i++)tick(s,.05);assert.equal(s.decks.length,1);const restored=restoreSnapshot(makeSnapshot(s));assert.equal(restored.levelId,'adventure-45');assert.equal(restored.decks.length,1);assert.ok(Math.abs(restored.conveyorTimer-s.conveyorTimer)<1e-8);for(let i=0;i<62;i++)tick(restored,.05);assert.equal(restored.decks.length,2);
 const prior=makeSnapshot(restored),st=store();saveAdventure(restored,st);const l44=newAdventure('adventure-44');saveAdventure(l44,st);assert.equal(loadAdventure(st,'adventure-45').levelId,'adventure-45');assert.equal(loadAdventure(st,'adventure-44').levelId,'adventure-44');assert.deepEqual(makeSnapshot(restoreSnapshot(prior)).state.deckIds,prior.state.deckIds);
});

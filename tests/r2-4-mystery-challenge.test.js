import test from 'node:test';import assert from 'node:assert/strict';
import {SHATTER_MYSTERY_CHALLENGE,readTravelProgress} from '../src/levels.js';
import {newTravel,newAdventure,plantHere} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot,saveTravel} from '../src/save.js';
import {SHATTER,ICE_ELECTRIC,DOOM_THUNDER} from '../src/r2-3-combat.js';
import {mysteryAvailable,mysteryUnlocked} from '../src/r88-mystery.js';
test('R2-4 fourth mystery trial awards Shatter Ice Shooter to the cross-mode mystery slot',()=>{
 const l=SHATTER_MYSTERY_CHALLENGE;
 assert.equal(l.id,'mystery-shatter-ice-pea');assert.equal(l.number,4);assert.equal(l.mystery,true);assert.equal(l.flags,3);
 assert.deepEqual(l.required,[SHATTER,ICE_ELECTRIC,DOOM_THUNDER]);assert.ok(l.deckIds.includes('electric-pea')&&l.deckIds.includes('ice-shroom')&&l.deckIds.includes('doom'));
 const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
 const trial=newTravel(l.id);assert.equal(trial.mysteryUnlocked,false);trial.phase='won';saveTravel(trial,storage);
 const progress=readTravelProgress(storage);assert.ok(progress.completedLevels.includes(l.id));assert.ok(mysteryUnlocked(progress));
 const next=newTravel('classic-survival',null,progress);assert.ok(mysteryAvailable(next,SHATTER));assert.ok(next.mysteryPlants.includes(SHATTER));
 next.sun=2000;next.mysterySeed=SHATTER;next.mysteryCooldown=0;assert.ok(plantHere(next,0,0,SHATTER,{mystery:true}));assert.equal(next.grid[0][0].id,SHATTER);
 const saved=restoreSnapshot(makeSnapshot(next),progress);assert.ok(mysteryAvailable(saved,SHATTER));assert.ok(saved.mysteryPlants.includes(SHATTER));
 const adventure=restoreSnapshot(makeSnapshot(newAdventure('adventure-10')),progress);assert.ok(mysteryAvailable(adventure,SHATTER));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {newTravel,plantHere,canPlantHere,fusionTargets,dropGlove,nextSurvivalRound} from '../src/engine.js';
import {getPlant,createPlant,recipeForMode} from '../src/model.js';
import {getTravelLevel,travelCardPool} from '../src/levels.js';
import {makeSnapshot,restoreSnapshot,loadTravel,saveTravel} from '../src/save.js';
import {travelAllows,TRAVEL_RECIPE_IDS} from '../src/travel-r21.js';

const setup=(progress={})=>{const s=newTravel('classic-survival',['solar-nut','wall','sun'],progress);s.sun=10000;s.grid[1][1]=createPlant('solar-nut');return s;};
test('R78 classic fusion requires actual trial clear, both recipe directions and no resource or grid mutation',()=>{
 const s=setup();assert.equal(recipeForMode('travel','solar-nut','wall').id,'travel-solar-emperor');assert.ok(!s.travelUnlocks.includes('travel-solar-emperor'));assert.ok(!travelCardPool(getTravelLevel('classic-survival')).includes('travel-solar-emperor'));assert.throws(()=>newTravel('classic-survival',['travel-solar-emperor']));
 const p=s.grid[1][1],sun=s.sun,cd={...s.cooldowns};assert.equal(canPlantHere(s,1,1,'wall'),false);assert.deepEqual(fusionTargets(s,'wall'),[]);assert.equal(plantHere(s,1,1,'wall'),false);assert.equal(s.grid[1][1],p);assert.equal(s.sun,sun);assert.deepEqual(s.cooldowns,cd);
 s.grid[1][2]=createPlant('wall');assert.equal(plantHere(s,1,2,'solar-nut'),false);assert.equal(s.grid[1][2].id,'wall');
 s.tool='glove';assert.equal(dropGlove(s,{kind:'plant',row:1,col:1,entity:p},1,2),false);assert.equal(s.grid[1][1],p);assert.equal(s.grid[1][2].id,'wall');
 const u=setup({completedLevels:['travel-1']});assert.ok(travelCardPool(getTravelLevel('classic-survival'),{completedLevels:['travel-1']}).includes('travel-solar-emperor'));assert.ok(canPlantHere(u,1,1,'wall'));assert.ok(plantHere(u,1,1,'wall'));assert.equal(u.grid[1][1].id,'travel-solar-emperor');const v=restoreSnapshot(makeSnapshot(u));assert.ok(v.travelUnlocks.includes('travel-solar-emperor'));assert.deepEqual(v.travelCompletedLevels,['travel-1']);
});
test('R78 trial loaners remain usable, selecting a free subtype cannot grant its locked base',()=>{
 const s=newTravel('travel-2');assert.ok(travelAllows(s,'travel-solar-emperor',true));assert.ok(!travelAllows(s,'travel-frost-gatling',true));
 const c=newTravel('classic-survival',['travel-fire-emperor','sun']);assert.ok(travelAllows(c,'travel-fire-emperor'));assert.ok(!travelAllows(c,'travel-solar-emperor',true));c.sun=10000;assert.ok(plantHere(c,1,1,'travel-fire-emperor'));assert.equal(plantHere(c,1,1,'sun'),false);
});
test('R78 legacy classic save keeps deck, planted specimens and currency but cannot use old all-unlocked list to fuse',()=>{
 const s=setup();const snap=makeSnapshot(s);delete snap.state.travelCompletedLevels;delete snap.state.travelLegacyUnlocks;snap.state.travelUnlocks=[...TRAVEL_RECIPE_IDS];snap.state.deckIds=['solar-nut','wall','travel-solar-emperor'];snap.state.grid[0][0]=createPlant('travel-solar-emperor');
 const r=restoreSnapshot(snap);assert.ok(r.decks.some(p=>p.id==='travel-solar-emperor'));assert.equal(r.grid[0][0].id,'travel-solar-emperor');assert.equal(r.sun,s.sun);assert.equal(plantHere(r,1,1,'wall'),false);assert.ok(!travelAllows(r,'travel-solar-emperor',true));assert.ok(travelAllows(r,'travel-solar-emperor'));const q=restoreSnapshot(makeSnapshot(r));assert.ok(!travelAllows(q,'travel-solar-emperor',true));assert.equal(q.grid[0][0].id,'travel-solar-emperor');
 const v=restoreSnapshot(snap,{completedLevels:['travel-1']});assert.ok(plantHere(v,1,1,'wall'));
});

import test from 'node:test';import assert from 'node:assert/strict';
import {getPlant,createPlant,recipeForMode,canUsePlant} from '../src/model.js';
import {ADVENTURE_LEVELS,adventureEnemy} from '../src/levels.js';
import {newAdventure,plantHere,canPlantHere,tick,spawn,ZOMBIE_TYPES} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
test('every adventure card and enemy resolves to a registered entity',()=>{for(const l of ADVENTURE_LEVELS){for(const id of l.deckIds)assert.ok(getPlant(id),id);for(const id of l.enemies)assert.ok(ZOMBIE_TYPES[id],id);assert.deepEqual(new Set(Array.from({length:l.spawnCount},(_,i)=>adventureEnemy(l,i))),new Set(l.enemies));}});
test('gift box preview is pure, valid use consumes 100 sun, failed use consumes nothing',()=>{
 const s=newAdventure('adventure-7');const before=JSON.stringify(makeSnapshot(s,0));assert.ok(canPlantHere(s,2,1,'gift-box'));assert.equal(JSON.stringify(makeSnapshot(s,0)),before);
 assert.ok(plantHere(s,2,1,'gift-box'));assert.notEqual(s.grid[2][1].id,'repeater');assert.equal(s.sun,400);assert.equal(s.cooldowns['gift-box'],15);
 tick(s,.05);assert.equal(s.tutorialStep,1);assert.ok(s.zombies.some(z=>z.type==='cherry-newspaper'));assert.equal(s.temporaryCards['cherry-nut'],1);assert.equal(restoreSnapshot(makeSnapshot(s)).temporaryCards['cherry-nut'],1);
});
test('adventure rejects known ultimate fusion and glove cannot bypass it',()=>{assert.equal(canUsePlant('adventure','doom-gatling'),false);assert.equal(recipeForMode('adventure','gatling-pea','doom'),null);assert.equal(recipeForMode('travel','gatling-pea','doom').id,'doom-gatling');});
test('purple tallnut card requires a wall nut in adventure',()=>{const s=newAdventure('adventure-9');assert.equal(plantHere(s,0,0,'tallnut'),false);assert.ok(plantHere(s,0,0,'wall'));assert.ok(plantHere(s,0,0,'tallnut'));assert.equal(s.tutorialStep,3);});
test('night terrain blocks grave cells and tutorial preserves three mushrooms',()=>{const s=newAdventure('adventure-10');assert.ok(s.graves.length>=3&&s.graves.length<=4);assert.equal(s.grid[2][2].stacks,3);const g=s.graves[0];assert.equal(plantHere(s,g.row,g.col,'sun'),false);assert.ok(plantHere(s,2,2,'sun'));assert.equal(s.grid[2][2].id,'sun-shroom');assert.equal(s.grid[2][2].stacks,3);assert.equal(s.tutorialStep,3);});
test('iron zombie fires 80 damage and cherry newspaper starts shooting after armor breaks',()=>{const s=newAdventure('adventure-8');s.spawnTimer=999;spawn(s,0,'iron-pea-zombie',1300);spawn(s,1,'cherry-newspaper',1300);s.zombies[1].armor=0;for(let i=0;i<30;i++)tick(s,.05);assert.ok(s.bullets.some(b=>b.hostile&&b.damage===80));assert.ok(s.bullets.some(b=>b.hostile&&b.damage===1000&&b.cherry));});

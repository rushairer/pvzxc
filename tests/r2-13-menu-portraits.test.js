import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {representativePlants} from '../src/menu-portraits.js';
import {getPlant} from '../src/model.js';
import {ALL_TRAVEL_LEVELS,TRAVEL_MENU_LEVELS,getAdventureLevel} from '../src/levels.js';
import {CLASSIC_BRANCHES,survivalLevel} from '../src/classic-travel.js';
import {travelTarget,XC_NUT,adventureOriginalDeck} from '../src/r52-data.js';
import {adventureCardPool} from '../src/r95-adventure-deck.js';
import {newAdventure} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';

test('R2-13 all trial portraits reference their actual required plants and level targets',()=>{
 assert.equal(TRAVEL_MENU_LEVELS.length,19);assert.equal(ALL_TRAVEL_LEVELS.length,27);
 for(const l of ALL_TRAVEL_LEVELS){const ids=representativePlants(l);assert.ok(ids.length>=2&&ids.length<=4,l.id);assert.equal(new Set(ids).size,ids.length);assert.ok(ids.every(id=>getPlant(id)));assert.ok(l.required.slice(0,4).every(id=>ids.includes(id)),l.id);if(travelTarget(l.id)&&l.required.length<4)assert.ok(ids.includes(travelTarget(l.id)),l.id);}
 const classic=CLASSIC_BRANCHES.map(c=>representativePlants(survivalLevel(c.id)));assert.equal(classic.length,6);assert.equal(new Set(classic.map(ids=>ids.join(','))).size,6);
 for(const [i,ids] of classic.entries())assert.ok(ids.every(id=>survivalLevel(CLASSIC_BRANCHES[i].id).deckIds.includes(id)));
});
test('R2-13 no original-plant checkbox and original plant stays selectable and save-compatible',()=>{
 const main=readFileSync(new URL('../src/main.js',import.meta.url),'utf8'),html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
 assert.ok(!html.includes('xcOriginalCard'));assert.ok(!main.includes('xcOriginalCard'));assert.ok(!main.includes('adventureXC'));
 const l=getAdventureLevel('adventure-21'),progress={adventure:{unlocked:[]},travel:{completedLevels:[]}};
 assert.ok(adventureCardPool(l,progress.adventure,progress.travel,true).includes(XC_NUT));
 assert.deepEqual(adventureOriginalDeck(l,false),l.deckIds);
 const s=newAdventure(l.id,true,['sun',XC_NUT],progress),restored=restoreSnapshot(makeSnapshot(s));assert.deepEqual(restored.decks.map(p=>p.id),['sun',XC_NUT]);
});

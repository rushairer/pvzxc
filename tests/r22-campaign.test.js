import test from 'node:test';
import assert from 'node:assert/strict';
import {ADVENTURE_LEVELS,TRAVEL_LEVELS,canStartTravel,readTravelProgress,travelTraits,travelSaveKey,rewardLabel} from '../src/levels.js';
import {newAdventure,newTravel,newGame,spawn,tick,BOARD,plantHere} from '../src/engine.js';
import {createPlant,getPlant,recipeForMode} from '../src/model.js';
import {saveGame,saveTravel,loadTravel,makeSnapshot,restoreSnapshot,exportLegacySave} from '../src/save.js';
import {isR20Art} from '../src/plant-art-r19.js';
const storage=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};};
const center=(r,c)=>({x:BOARD.x+(c+.5)*BOARD.cw,y:BOARD.y+(r+.55)*BOARD.ch});
test('three verified night level metadata and independent snapshots',()=>{
 for(const n of [16,17,18]){const l=ADVENTURE_LEVELS[n-1],s=newAdventure(l.id);assert.equal(l.flags,3);assert.equal(l.map,'night');assert.equal(s.sun,150);assert.equal(s.coins,3000);assert.equal(s.grid[0].length,10);assert.equal(restoreSnapshot(makeSnapshot(s)).levelId,l.id);}
 assert.equal(ADVENTURE_LEVELS[16].reward,'gloom');assert.equal(ADVENTURE_LEVELS[17].reward,'lilypad');assert.match(rewardLabel(ADVENTURE_LEVELS[15],getPlant),/僵尸盲盒/);
});
test('travel 4–5 progression unlocks new recipes and preserves independent slots and old raw bytes',()=>{
 const st=storage();saveGame(newGame(),'slot1',st);const raw=exportLegacySave('slot1',st);
 for(const l of TRAVEL_LEVELS){assert.equal(canStartTravel(l.id,readTravelProgress(st)),true);const s=newTravel(l.id,null,readTravelProgress(st));assert.equal(s.grid[0].length,10);s.spawnCount=l.spawnCount;s.zombies=[];tick(s,.05);assert.equal(s.phase,'won');saveTravel(s,st);assert.equal(loadTravel(st,l.id).phase,'won');}
 const p=readTravelProgress(st);assert.equal(p.completedLevels.length,TRAVEL_LEVELS.length);const s=newTravel('travel-5',['doom-hypno','doom','travel-calamity','travel-phoenix'],p);assert.ok(s.travelUnlocks.includes('travel-phoenix'));assert.deepEqual(restoreSnapshot(makeSnapshot(s)).decks.map(p=>p.id),s.decks.map(p=>p.id));assert.equal(exportLegacySave('slot1',st),raw);assert.ok(st.getItem(travelSaveKey('travel-4')));assert.throws(()=>exportLegacySave('missing',st));
 assert.equal(recipeForMode('travel','doom-hypno','doom').id,'travel-calamity');assert.equal(recipeForMode('travel','travel-ash-three','jalapeno').id,'travel-phoenix');
});
test('travel 4 first flag shortens existing charm emperor and subsequent summons',()=>{
 const s=newTravel('travel-4');s.grid[2][1]=createPlant('hypno-emperor');const p=s.grid[2][1];s.spawnCount=11;s.spawnTimer=0;tick(s,.05);assert.equal(s.flags,1);assert.ok(p.summonTimer<=10);p.summonTimer=0;tick(s,.05);assert.ok(s.zombies.some(z=>z.charmed));assert.ok(p.summonTimer<=10);assert.equal(travelTraits(s).at(-1),'撒豆成兵');
});
test('calamity charms weakened enemies, curses strong targets and flag one suppresses craters',()=>{
 const s=newTravel('travel-5');s.spawnTimer=999;s.flags=1;const {x}=center(2,3);spawn(s,2,'garg',x+120);const weak=s.zombies.at(-1);weak.hp=weak.maxHp*.4;spawn(s,2,'garg',x+230);const strong=s.zombies.at(-1);strong.hp=strong.maxHp=8000;const p=s.grid[2][3]=createPlant('travel-calamity');p.instantTimer=0;tick(s,.05);assert.equal(weak.charmed,true);assert.equal(weak.type,'garg');assert.equal(strong.calamity,true);assert.equal(s.craters.length,0);assert.ok(s.zombies.filter(z=>z.charmed).length>=2);const restored=restoreSnapshot(makeSnapshot(s));assert.ok(restored.zombies.some(z=>z.calamity));strong.hp=0;tick(s,.05);assert.ok(!s.zombies.includes(strong));
});
test('phoenix has three lanes, can be unlocked but not before its reward, distinct local art paths',()=>{
 const l=newTravel('travel-5');l.grid[1][1]=createPlant('travel-ash-three');l.sun=999;assert.equal(plantHere(l,1,1,'jalapeno'),false);
 const s=newTravel('travel-5',['doom-hypno','doom','travel-calamity','travel-phoenix'],{completedLevels:TRAVEL_LEVELS.map(l=>l.id)});s.spawnTimer=999;const p=s.grid[2][1]=createPlant('travel-phoenix');p.fireTimer=0;spawn(s,2,'bucket',1320);tick(s,.05);assert.deepEqual(s.bullets.map(b=>b.row),[1,2,3]);assert.ok(s.bullets.every(b=>b.damage===160&&b.through));for(const id of ['hypno-emperor','travel-calamity','travel-ash-three','travel-phoenix'])assert.equal(isR20Art(id),true);
});

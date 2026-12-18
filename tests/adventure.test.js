import test from 'node:test';
import assert from 'node:assert/strict';
import {newAdventure,newGame,plantHere,canPlantHere,tick,spawn,BOARD,boardFor,setTool,gloveAction,fusionTargets} from '../src/engine.js';
import {ADVENTURE_ONE,ADVENTURE_TWO,ADVENTURE_THREE,ADVENTURE_FOUR,ADVENTURE_FIVE,adventureSaveKey,canStartAdventure,recordAdventureVictory,readAdventureProgress,ADVENTURE_SAVE_KEY,ADVENTURE_PROGRESS_KEY} from '../src/levels.js';
import {saveAdventure,loadAdventure,saveGame,loadGame,SAVE_PREFIX,makeSnapshot,restoreSnapshot} from '../src/save.js';
import {recipeFor,canUsePlant} from '../src/model.js';
import {PVZ2_IDS} from '../src/r53-plants.js';
import {adventureCardPool,validateAdventureDeck} from '../src/r95-adventure-deck.js';
import {sunflowerPartsPose,basePlantPartsPose} from '../src/animation.js';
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

test('adventure has a real tenth column; old endless still has nine',()=>{
 const s=newAdventure(),old=newGame();
 assert.equal(boardFor(s).cols,10);assert.equal(boardFor(s).w,1170);
 assert.ok(s.grid.every(r=>r.length===10));assert.ok(old.grid.every(r=>r.length===9));
 assert.ok(canPlantHere(s,4,9,'sun'));assert.equal(s.sun,500);
 assert.equal(canPlantHere(old,4,9,'sun'),false);
 assert.equal(plantHere(s,4,10,'sun'),false);assert.equal(plantHere(s,4,9.5,'sun'),false);
 assert.ok(plantHere(s,4,9,'sun'));assert.equal(s.sun,450);
 assert.ok(plantHere(s,4,9,'pea'));assert.equal(s.grid[4][9].id,'solar-pea');
 assert.equal(setTool(s,'glove'),false); // locked until the third level is cleared
 const fourth=newAdventure(ADVENTURE_FOUR.id);assert.ok(setTool(fourth,'glove'));assert.ok(gloveAction(fourth,2,9));assert.ok(gloveAction(fourth,3,4));
 assert.equal(fourth.grid[2][9],null);assert.equal(fourth.grid[3][4].id,'twin-sun');
});
test('tenth-column plants update and can be bitten, not just drawn',()=>{
 const s=newAdventure();assert.ok(plantHere(s,0,9,'pea'));
 const x=BOARD.x+9.5*BOARD.cw;spawn(s,0,'normal',x+30);
 const p=s.grid[0][9];p.fireTimer=0;
 const z=s.zombies[0],hp=z.hp;
 tick(s,.05);assert.ok(z.hp<hp,'a point-blank projectile hits and is removed in the same tick');assert.ok(p.hp<p.maxHp);assert.ok(p.age>0);
});
test('nine-column adventure snapshots append empty cells without altering prior coordinates',()=>{
 const s=newAdventure();assert.ok(plantHere(s,2,8,'sun'));spawn(s,2,'normal',1250);
 const snap=makeSnapshot(s);snap.state.grid=snap.state.grid.map(r=>r.slice(0,9));
 const restored=restoreSnapshot(snap);
 assert.equal(restored.grid[2][8].id,'sun');assert.equal(restored.grid[2][9],null);
 assert.equal(restored.zombies[0].x,1250);assert.equal(restored.sun,s.sun);
 assert.ok(restored.grid.every(r=>r.length===10));
});
test('tenth-column plants, terrain and projectile owner survive repeated saves',()=>{
 const s=newAdventure();assert.ok(plantHere(s,0,9,'sun'));assert.ok(plantHere(s,0,9,'pea'));
 const x=BOARD.x+9.5*BOARD.cw;
 s.iceTrails.push({row:1,x,life:8});s.graves.push({row:2,col:9});
 spawn(s,0,'normal',1410);s.grid[0][9].fireTimer=0;tick(s,.05);
 let r=restoreSnapshot(makeSnapshot(s));r=restoreSnapshot(makeSnapshot(r));
 assert.equal(r.grid[0][9].id,'solar-pea');assert.equal(r.iceTrails[0].x,x);
 assert.equal(r.graves[0].col,9);assert.equal(r.bullets[0].hitSun.owner,r.grid[0][9]);
});
test('base organs use deterministic independent poses and fixed reduced-motion idle',()=>{
 const a=basePlantPartsPose({id:'pea',age:1}),b=basePlantPartsPose({id:'pea',age:1,attackFx:.24});
 assert.equal(a.stemX,b.stemX);assert.equal(a.leafLeft,b.leafLeft);assert.ok(b.headX<a.headX);assert.ok(b.muzzleScale>a.muzzleScale);
 assert.notEqual(a.leafLeft,a.leafRight);
 assert.deepEqual(basePlantPartsPose({id:'sun',age:1},0,true),basePlantPartsPose({id:'sun',age:5},0,true));
});

test('level 2 is unlocked by level 1 victory and old progress migrates without losing keys',()=>{
 const store=storage(),l1=newAdventure(),l2=newAdventure(ADVENTURE_TWO.id);
 assert.equal(canStartAdventure(ADVENTURE_TWO.id,readAdventureProgress(store)),false);
 l2.phase='won';assert.equal(recordAdventureVictory(l2,store),false);
 store.setItem(ADVENTURE_PROGRESS_KEY,JSON.stringify({completed:true,legacyField:17}));
 assert.ok(canStartAdventure(ADVENTURE_TWO.id,readAdventureProgress(store)));
 assert.ok(recordAdventureVictory(l2,store));assert.ok(recordAdventureVictory({...l1,phase:'won'},store));
 assert.deepEqual(readAdventureProgress(store).unlocked,['sun','pea','cherry','wall']);
 assert.equal(JSON.parse(store.getItem(ADVENTURE_PROGRESS_KEY)).legacyField,17);
});
test('level 2 highlights legal occupied fusion targets, never charges for preview, starts after fusion',()=>{
 const s=newAdventure(ADVENTURE_TWO.id);
 assert.deepEqual(s.decks.map(p=>p.id),['sun','pea','cherry']);
 assert.ok(plantHere(s,0,9,'sun'));assert.ok(plantHere(s,1,0,'pea'));
 s.cooldowns.pea=0;s.spawnTimer=0;tick(s,.05);assert.equal(s.spawnCount,0);
 const before=s.sun,grid=JSON.stringify(s.grid);
 assert.deepEqual(fusionTargets(s,'pea'),[{row:0,col:9},{row:1,col:0}]);
 assert.equal(JSON.stringify(s.grid),grid);assert.equal(s.sun,before);
 s.cooldowns.pea=1;assert.deepEqual(fusionTargets(s,'pea'),[]);
 s.cooldowns.pea=0;assert.ok(plantHere(s,0,9,'pea'));assert.equal(s.tutorialStep,3);
 assert.equal(s.grid[0][9].id,'solar-pea');assert.equal(s.bonusPeas,0);
});
test('second level finite wave includes cone enemies and only wins after the final enemy dies',()=>{
 const s=newAdventure(ADVENTURE_TWO.id);s.tutorialStep=3;s.spawnCount=ADVENTURE_TWO.spawnCount-1;s.spawnTimer=0;
 tick(s,.05);assert.equal(s.zombies[0].type,'cone');assert.equal(s.flags,1);assert.equal(s.phase,'playing');
 s.zombies[0].hp=0;tick(s,.05);assert.equal(s.phase,'won');
});
test('both adventure battle slots remain independent across save and reload',()=>{
 const store=storage(),a=newAdventure(),b=newAdventure(ADVENTURE_TWO.id);
 a.sun=345;b.sun=222;b.tutorialStep=3;
 saveAdventure(a,store);const old=store.getItem(ADVENTURE_SAVE_KEY);saveAdventure(b,store);
 assert.equal(store.getItem(ADVENTURE_SAVE_KEY),old);assert.ok(store.getItem(adventureSaveKey(ADVENTURE_TWO.id)));
 const r=loadAdventure(store,ADVENTURE_TWO.id);assert.equal(r.levelId,ADVENTURE_TWO.id);assert.equal(r.sun,222);
 assert.equal(r.decks.length,3);assert.equal(r.tutorialStep,3);assert.equal(loadAdventure(store).sun,345);
});

test('third level nut fusion restores full health and grants glove only after sequential victory',()=>{
 const s=newAdventure(ADVENTURE_THREE.id),store=storage();
 assert.equal(setTool(s,'glove'),false);
 assert.ok(plantHere(s,2,4,'wall'));s.grid[2][4].hp=123;
 assert.ok(plantHere(s,2,4,'pea'));assert.equal(s.grid[2][4].hp,s.grid[2][4].maxHp);assert.equal(s.tutorialStep,3);
 s.phase='won';assert.equal(recordAdventureVictory(s,store),false);
 store.setItem(ADVENTURE_PROGRESS_KEY,JSON.stringify({completed:true,completedLevels:['adventure-1','adventure-2']}));
 assert.ok(recordAdventureVictory(s,store));assert.deepEqual(readAdventureProgress(store).unlockedTools,['glove']);
 assert.ok(canStartAdventure(ADVENTURE_FOUR.id,readAdventureProgress(store)));
});
test('third and fourth levels have two distinct flags and documented enemy types',()=>{
 for(const [level,last] of [[ADVENTURE_THREE,'bucket'],[ADVENTURE_FOUR,'pole']]){
  const s=newAdventure(level.id);s.tutorialStep=3;
  s.spawnCount=level.spawnCount/2-1;s.spawnTimer=0;tick(s,.05);
  assert.equal(s.flags,1);assert.equal(s.phase,'playing');
  s.spawnCount=level.spawnCount-1;s.spawnTimer=0;tick(s,.05);
  assert.equal(s.flags,2);assert.equal(s.zombies.at(-1).type,last);
  assert.equal(s.phase,'playing');s.zombies.forEach(z=>z.hp=0);tick(s,.05);assert.equal(s.phase,'won');
 }
});
test('fourth level starts with documented tutorial plants and preserves its own save',()=>{
 const s=newAdventure(ADVENTURE_FOUR.id),store=storage();
 assert.equal(s.grid[2][5].id,'cherry-nut');assert.equal(s.grid[2][9].id,'twin-sun');
 saveAdventure(s,store);const r=loadAdventure(store,ADVENTURE_FOUR.id);
 assert.equal(r.grid[2][9].id,'twin-sun');assert.equal(r.tutorialStep,0);
 assert.ok(setTool(r,'glove'));assert.ok(gloveAction(r,2,9));assert.ok(gloveAction(r,2,4));assert.equal(r.tutorialStep,3);
 assert.equal(r.grid[2][4].id,'twin-sun');assert.equal(r.grid[2][9],null);
});


test('all PvZ2 plants are selectable in ordinary adventure mode without unlocking travel rewards',()=>{
 const level=ADVENTURE_FIVE;
 const pool=adventureCardPool(level,{unlocked:[]},{});
 for(const id of PVZ2_IDS){
  assert.equal(canUsePlant('adventure',id),true,id+' must be available in ordinary adventure');
  assert.ok(pool.includes(id),id+' must appear in the ordinary adventure deck picker');
  assert.equal(canUsePlant('travel',id),true,id+' remains available in travel mode');
 }
 assert.deepEqual(validateAdventureDeck(level,PVZ2_IDS.slice(0,10),false,{adventure:{unlocked:[]},travel:{}}),PVZ2_IDS.slice(0,10));
 assert.equal(canUsePlant('endless',PVZ2_IDS[0]),false,'PvZ2 plants are not implicitly added to the legacy endless mode');
});

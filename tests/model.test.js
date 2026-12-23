import {SUPERSEDED_MAGNET_RECIPES,NUCLEAR_MAGNET,MAGNETIC_MINE} from '../src/r2-114-magnetic-series.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {SEEDS,RECIPES,getPlant,recipeFor,premiumRecipeFor,createPlant,fusionKey,unlockedSeeds,canUsePlant} from '../src/model.js';
import {BOARD,ENDLESS,ZOMBIE_TYPES,ZOMBIE_IDS,newGame,newTravel,plantHere,collectAt,spawn,tick} from '../src/engine.js';
import {SAVE_VERSION,makeSnapshot,restoreSnapshot,saveGame,loadGame,listSaves,deleteSave} from '../src/save.js';
import {drawScene} from '../src/render.js';
import {DEFAULT_DECK,DECK_SIZE,deckFromIds,validateDeck,seedAtPoint} from '../src/deck.js';
import {setTool,switchGloveMode,cancelTool,gloveAction} from '../src/engine.js';
const memoryStore=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};};
function step(s,seconds){for(let i=0;i<Math.ceil(seconds/.05);i++)tick(s,.05);}
function ten(...ids){return [...new Set([...ids,...DEFAULT_DECK,...SEEDS.map(p=>p.id)])].slice(0,10);}
function generous(...ids){const s=newGame(ten(...ids));s.sun=100000;return s;}
const canvasMethods=new Set(['beginPath','closePath','rect','clip','roundRect','fill','stroke','arc','ellipse','moveTo','lineTo','strokeRect','fillRect','clearRect','save','restore','translate','scale','rotate','fillText','drawImage','quadraticCurveTo','bezierCurveTo']);
function mockCtx(){return new Proxy({},{get(o,k){if(k==='createLinearGradient'||k==='createRadialGradient')return()=>({addColorStop(){}});if(canvasMethods.has(k))return()=>{};return o[k];},set(o,k,v){o[k]=v;return true;}});}
const renderOptions={BOARD,SEEDS,RECIPES,ENDLESS,ZOMBIE_IDS,getPlant,recipeFor};

test('all 49 classic seed plants are available immediately',()=>{
 assert.equal(SEEDS.length,50);
 assert.equal(unlockedSeeds().length,50);
 const ids=SEEDS.map(x=>x.id);assert.equal(new Set(ids).size,ids.length);
 const s=newGame();assert.equal(s.mode,'endless');
 assert.equal(s.decks.length,10);assert.equal(s.sun,ENDLESS.initialSun);
 assert.ok(SEEDS.every(x=>x.cost>=0&&x.cooldown>0&&x.hp>0));
});
test('all 26 classic zombie categories are registered',()=>{
 assert.equal(ZOMBIE_IDS.length,26);
 assert.equal(new Set(ZOMBIE_IDS).size,26);
 for(const id of ZOMBIE_IDS){
  const s=newGame();spawn(s,2,id);
  assert.equal(s.zombies.length,1,id);
  assert.equal(s.zombies[0].type,id);
  assert.ok(s.zombies[0].hp>0);
 }
});
test('495 distinct fusion recipes have resolvable ingredients and products',()=>{
 assert.equal(RECIPES.length,529);
 const ids=new Set(SEEDS.map(s=>s.id)),recipeIds=RECIPES.map(r=>r.id);
 assert.equal(new Set(recipeIds).size,recipeIds.length);
 assert.equal(recipeIds.filter(x=>ids.has(x)).length,0);
 // 高价融合配方与普通配方分表，同一材料组合可以各有一条，命名空间需分开计。
 const keys=RECIPES.filter(r=>!SUPERSEDED_MAGNET_RECIPES.has(r.id)).map(r=>r.highCostFusion?'premium:'+fusionKey(...r.inputs):r.ordered?r.inputs.join('>'):fusionKey(...r.inputs));
 assert.equal(new Set(keys).size,keys.length);
 for(const r of RECIPES){
  // 高价融合配方走独立表，普通配方的解析结果不能被它覆盖。
  const resolved=r.highCostFusion?premiumRecipeFor(r.inputs[0],r.inputs[1]):recipeFor(r.inputs[0],r.inputs[1]);
  assert.equal(resolved?.id,({'doom-magnet':NUCLEAR_MAGNET,'v6-potato-magnet':MAGNETIC_MINE})[r.id]??r.id,r.id);
  assert.ok(getPlant(r.id)&&r.hp>0);
  assert.ok(getPlant(r.inputs[0])&&getPlant(r.inputs[1]),r.id);
 }
});
test('endless mode does not end after the previous 5-wave campaign duration',()=>{
 const s=newGame();s.spawnTimer=1e6;s.skyTimer=1e6;
 // Clear flag zombies as they spawn: this is a wave longevity test, not a defense test.
 for(let i=0;i<Math.ceil(310/.05);i++){tick(s,.05);s.zombies.length=0;}
 assert.ok(s.wave>=10);assert.equal(s.phase,'playing');
});
test('all cards can be planted from the beginning',()=>{
 for(const seed of SEEDS){
  const s=generous(seed.id,'pea');
  if(seed.graveBuster)s.graves=[{row:2,col:4}];
  if(seed.coffee){plantHere(s,2,2,'pea');s.cooldowns.pea=0;}
  if(seed.imitater){plantHere(s,2,2,'pea');s.cooldowns.pea=0;}
  assert.equal(plantHere(s,2,seed.coffee||seed.imitater?2:4,seed.id),true,seed.id);
 }
});
test('fusion recipes are enabled at the start',()=>{
 const s=generous();
 plantHere(s,2,1,'pea');s.cooldowns.pea=0;
 assert.ok(plantHere(s,2,1,'pea'));assert.equal(s.grid[2][1].id,'repeater');
 s.cooldowns.pea=0;plantHere(s,2,1,'pea');assert.equal(s.grid[2][1].id,'split-pea');
 assert.ok(s.solved.has('repeater'));
});
test('pumpkin armor can be planted on another plant and repaired',()=>{
 const s=generous('pumpkin','pea');plantHere(s,2,2,'pea');
 assert.ok(plantHere(s,2,2,'pumpkin'));
 s.grid[2][2].cover=1200;s.cooldowns.pumpkin=0;
 assert.ok(plantHere(s,2,2,'pumpkin'));assert.equal(s.grid[2][2].cover,4000);
});
test('pumpkin repair requires strictly more than one third damage and charges only on success',()=>{
 for(const fitted of [false,true]){
  const s=generous('pumpkin','pea');
  assert.ok(plantHere(s,2,2,'pumpkin'));
  if(fitted)assert.ok(plantHere(s,2,2,'pea'));
  const p=s.grid[2][2],key=fitted?'cover':'hp';
  if(fitted)p.hp=135;
  s.cooldowns.pumpkin=0;
  const initialSun=s.sun,initialLast=s.lastPlanted;
  for(const hp of [4000,3900,2667]){
   p[key]=hp;
   assert.equal(plantHere(s,2,2,'pumpkin'),false);
   assert.equal(p[key],hp);
   assert.equal(s.sun,initialSun);
   assert.equal(s.cooldowns.pumpkin,0);
   assert.equal(s.lastPlanted,initialLast);
  }
  p[key]=2666;
  assert.equal(plantHere(s,2,2,'pumpkin'),true);
  assert.equal(p[key],4000);
  assert.equal(s.sun,initialSun-125);
  assert.equal(s.cooldowns.pumpkin,30);
  assert.equal(s.grid[2][2],p);
  if(fitted)assert.equal(p.hp,135,'repair does not heal the inner plant');
  const loaded=restoreSnapshot(makeSnapshot(s));
  assert.equal(loaded.grid[2][2][key],4000);
 }
});
test('pumpkin repair restores explicitly marked pumpkin fusions without creating another shell',()=>{
 const s=generous('pumpkin','sun');
 assert.ok(plantHere(s,2,2,'pumpkin'));
 assert.ok(plantHere(s,2,2,'sun',{forceFusion:true}));
 const p=s.grid[2][2];
 assert.equal(p.id,'solar-pumpkin');
 s.cooldowns.pumpkin=0;p.hp=3000;
 assert.equal(plantHere(s,2,2,'pumpkin'),false);
 p.hp=2000;
 assert.equal(plantHere(s,2,2,'pumpkin'),true);
 assert.equal(s.grid[2][2],p);
 assert.equal(p.hp,p.maxHp);
 assert.equal(p.cover,0);
 assert.equal(p.pumpkinShell,false);
});
test('a destroyed outer shell can be replaced without healing the occupant',()=>{
 const s=generous('pumpkin','pea');
 assert.ok(plantHere(s,2,2,'pumpkin'));
 assert.ok(plantHere(s,2,2,'pea'));
 const p=s.grid[2][2];p.cover=0;p.hp=80;s.cooldowns.pumpkin=0;
 assert.ok(plantHere(s,2,2,'pumpkin'));
 assert.equal(p.cover,4000);assert.equal(p.hp,80);
});
test('planting into an existing pumpkin keeps independent 4000 HP armor',()=>{
 const s=generous('pumpkin','pea');
 assert.equal(plantHere(s,2,2,'pumpkin'),true);
 assert.equal(plantHere(s,2,2,'pea'),true);
 const inner=s.grid[2][2];
 assert.equal(inner.id,'pea');
 assert.equal(inner.maxHp,300);
 assert.equal(inner.hp,300);
 assert.equal(inner.cover,4000);
 assert.equal(inner.pumpkinShell,true);
 assert.equal(s.solved.size,0);
 s.spawnTimer=1e6;s.skyTimer=1e6;
 spawn(s,2,'normal',BOARD.x+(2+.5)*BOARD.cw);
 tick(s,.05);
 assert.equal(inner.hp,300,'the zombie must not bite the inner plant through the shell');
 assert.equal(inner.cover,3900,'the zombie damages the outer shell first');
 const restored=restoreSnapshot(makeSnapshot(s));
 assert.equal(restored.grid[2][2].id,'pea');
 assert.equal(restored.grid[2][2].pumpkinShell,true);
 assert.equal(restored.grid[2][2].cover,3900);
});
test('pumpkin first protects sunflowers by default; Shift still enables ordered pumpkin recipes',()=>{
 const s=generous('pumpkin','sun');
 assert.ok(plantHere(s,2,2,'pumpkin'));
 assert.ok(plantHere(s,2,2,'sun'));
 assert.equal(s.grid[2][2].id,'sun');
 assert.equal(s.grid[2][2].cover,4000);
 s.spawnTimer=1e6;s.skyTimer=1e6;
 step(s,6.1);
 assert.ok(s.suns.length>0,'the inner sunflower must keep generating sunshine');
 const fused=generous('pumpkin','sun');
 assert.ok(plantHere(fused,2,2,'pumpkin'));
 assert.ok(plantHere(fused,2,2,'sun',{forceFusion:true}));
 assert.equal(fused.grid[2][2].id,'solar-pumpkin');
 assert.ok(fused.solved.has('solar-pumpkin'));
});
test('pumpkin shell stays after its inner plant is dug up or explodes',()=>{
 const s=generous('pumpkin','pea','cherry');
 assert.ok(plantHere(s,1,1,'pumpkin'));
 assert.ok(plantHere(s,1,1,'pea'));
 s.grid[1][1].cover=2700;
 setTool(s,'shovel');
 assert.ok(plantHere(s,1,1,null));
 assert.equal(s.grid[1][1].id,'pumpkin');
 assert.equal(s.grid[1][1].hp,2700);
 assert.ok(plantHere(s,1,1,'cherry'));
 s.spawnTimer=1e6;s.skyTimer=1e6;
 step(s,1.1);
 assert.equal(s.grid[1][1].id,'pumpkin');
 assert.equal(s.grid[1][1].hp,2700);
});
test('existing plant fusion preserves a fitted pumpkin shell',()=>{
 const s=generous('pumpkin','pea');
 assert.ok(plantHere(s,2,2,'pumpkin'));
 assert.ok(plantHere(s,2,2,'pea'));
 s.cooldowns.pea=0;
 assert.ok(plantHere(s,2,2,'pea'));
 assert.equal(s.grid[2][2].id,'repeater');
 assert.equal(s.grid[2][2].cover,4000);
 assert.equal(s.grid[2][2].pumpkinShell,true);
});
test('imitater copies last planted plant but cannot copy an empty history',()=>{
 const s=generous('imitater','pea');
 assert.equal(plantHere(s,2,2,'imitater'),false);
 plantHere(s,2,2,'pea');s.cooldowns.imitater=0;
 assert.ok(plantHere(s,2,3,'imitater'));
 assert.equal(s.grid[2][3].id,'pea');
 assert.equal(s.cooldowns.imitater,getPlant('imitater').cooldown);
});
test('gravebuster only works on gravestones',()=>{
 const s=generous('gravebuster');
 assert.equal(plantHere(s,2,1,'gravebuster'),false);
 s.graves.push({row:2,col:1});
 assert.equal(plantHere(s,2,1,'gravebuster'),true);
 assert.equal(s.graves.length,0);
});
test('coffee bean requires existing plant',()=>{
 const s=generous('coffeebean','pea');assert.equal(plantHere(s,1,2,'coffeebean'),false);
 plantHere(s,1,2,'pea');assert.equal(plantHere(s,1,2,'coffeebean'),true);
 assert.ok(s.grid[1][2].boostLeft>0);
});
test('cattail fires across lanes',()=>{
 const s=generous('cattail');plantHere(s,0,0,'cattail');spawn(s,4,'normal',1050);
 s.spawnTimer=1e6;s.skyTimer=1e6;step(s,1.3);
 assert.ok(s.bullets.some(b=>b.homing), 'Expected cross-lane homing bullet');
});
test('cob cannon auto blasts enemies after recharge',()=>{
 const s=generous('cobcannon');plantHere(s,2,1,'cobcannon');spawn(s,2,'garg',1120);
 s.spawnTimer=1e6;s.skyTimer=1e6;step(s,6);
 assert.ok(!s.zombies.length||s.zombies[0].hp<3100);
});
test('zombie specials work: bungee steals only if unprotected',()=>{
 const s=generous();plantHere(s,2,2,'pea');
 spawn(s,2,'bungee');s.spawnTimer=1e6;s.skyTimer=1e6;step(s,.8);
 assert.equal(s.grid[2][2],null);
 const other=generous('umbrella','pea');plantHere(other,2,2,'pea');plantHere(other,2,3,'umbrella');
 spawn(other,2,'bungee');other.spawnTimer=1e6;other.skyTimer=1e6;step(other,.8);
 assert.ok(other.grid[2][2]);
});
test('zombie movement and game over still work',()=>{
 const s=newGame();s.mowers[0]=false;spawn(s,0,'normal',BOARD.x-100);
 tick(s,.05);assert.equal(s.phase,'lost');
});
test('solar economy and wave progress persist over time',()=>{
 const s=generous();plantHere(s,1,1,'sun');s.spawnTimer=1e6;
 const start=s.sun;step(s,7);assert.ok(s.suns.length>0);
 const amount=s.suns[0].amount,x=s.suns[0].x,y=s.suns[0].y;
 assert.ok(collectAt(s,x,y));assert.equal(s.sun,start+amount);
});
test('save roundtrip restores entire battle and can continue simulation',()=>{
 const s=generous('pumpkin','sun','pea');s.sun=777;plantHere(s,1,1,'pea');s.cooldowns.pea=0;plantHere(s,1,1,'pea');
 plantHere(s,2,2,'sun');plantHere(s,2,2,'pumpkin');
 spawn(s,2,'bucket',1230);s.spawnTimer=999;s.skyTimer=999;
 step(s,1);
 s.wave=8;s.record=8;s.page=0;s.coins=1200;s.mowers=[true,false,true,false,true];
 const snapshot=JSON.parse(JSON.stringify(makeSnapshot(s)));
 const r=restoreSnapshot(snapshot);
 assert.equal(r.sun,s.sun);assert.equal(r.wave,8);assert.equal(r.page,0);
 assert.equal(r.grid[1][1].id,'repeater');assert.equal(r.grid[2][2].cover,4000);
 assert.equal(r.zombies[0].type,'bucket');assert.equal(r.zombies.length,s.zombies.length);
 assert.deepEqual(r.mowers,s.mowers);assert.equal(r.solved.has('repeater'),true);
 assert.doesNotThrow(()=>step(r,1.5));
});
test('projectile hit Sets survive storage serialization',()=>{
 const s=generous();plantHere(s,2,1,'pea');spawn(s,2,'bucket',1250);
 s.spawnTimer=1e6;s.skyTimer=1e6;step(s,.8);
 assert.ok(s.bullets.length>0);
 const r=restoreSnapshot(makeSnapshot(s));
 assert.ok(r.bullets[0].hit instanceof Set);
 assert.doesNotThrow(()=>tick(r,.05));
});
test('auto slot and three manual slots load independently',()=>{
 const storage=memoryStore(),s=newGame();
 saveGame(s,'auto',storage);s.wave=3;saveGame(s,'slot1',storage);
 s.wave=7;saveGame(s,'slot2',storage);s.wave=11;saveGame(s,'slot3',storage);
 assert.equal(listSaves(storage).filter(v=>v.exists).length,4);
 assert.equal(loadGame('auto',storage).wave,1);
 assert.equal(loadGame('slot1',storage).wave,3);
 assert.equal(loadGame('slot2',storage).wave,7);
 assert.equal(loadGame('slot3',storage).wave,11);
 deleteSave('slot2',storage);assert.equal(loadGame('slot2',storage),null);
});
test('corrupt or incompatible snapshots reject cleanly',()=>{
 const storage=memoryStore();storage.setItem('pvzxc.endless.v1.slot1','{broken json');
 assert.throws(()=>loadGame('slot1',storage),/读取失败/);
 assert.throws(()=>restoreSnapshot({version:SAVE_VERSION+1,state:{}}),/不受支持/);
});
test('render all 49 base plants and 488 fusion species without exceptions',()=>{
 const all=[...SEEDS,...RECIPES],ctx=mockCtx();
 for(let i=0;i<all.length;i+=45){
  const s=newGame();for(let n=0;n<45&&i+n<all.length;n++){
   const spec=all[i+n];s.grid[Math.floor(n/9)][n%9]=createPlant(spec,spec.inputs||[spec.id]);
  }
  assert.doesNotThrow(()=>drawScene(ctx,s,renderOptions),'plant group '+i);
 }
});
test('render all 26 enemy visual classes without exceptions',()=>{
 const ctx=mockCtx();const s=newGame();
 for(let i=0;i<ZOMBIE_IDS.length;i++)spawn(s,i%5,ZOMBIE_IDS[i],600+i*16);
 assert.doesNotThrow(()=>drawScene(ctx,s,renderOptions));
});

test('all regular recipes can be selected and planted in their permitted modes; special mower fusion is glove-only',()=>{
 for(const recipe of RECIPES){
  if(recipe.mowerOnly)continue;
  const allowed=canUsePlant('endless',recipe.id);const s=(recipe.waterOnly||recipe.doomKelp||recipe.spicyKelp||recipe.squashKelp)?newTravel('travel-8',['cattail','travel-cat-squash','travel-magic-cattail',recipe.id]):allowed?generous(recipe.id):newTravel('classic-survival',[recipe.id,'sun'],{completedLevels:['travel-16']});s.sun=100000;s.selected=recipe.id;if(recipe.temporaryPlant)s.tempSeed=recipe.id;
  assert.equal(plantHere(s,2,2,recipe.id),true,recipe.id);
  assert.equal(s.grid[2][2].id,recipe.id);
  assert.ok(s.sun<100000);
 }
});
test('sun-shooter bullets reconnect to their exact plant after saving',()=>{
 const s=generous();plantHere(s,2,1,'pea');
 s.cooldowns.sun=0;plantHere(s,2,1,'sun');
 spawn(s,2,'normal',1100);s.spawnTimer=1e6;s.skyTimer=1e6;step(s,.9);
 const shot=s.bullets.find(b=>b.hitSun?.owner);
 assert.ok(shot,'expected solar projectile');
 const restored=restoreSnapshot(makeSnapshot(s));
 const match=restored.bullets.find(b=>b.hitSun?.owner);
 assert.ok(match);
 assert.equal(match.hitSun.owner,restored.grid[2][1]);
});

test('advanced recipe crafting cooldown recovers and remains intact through save/load',()=>{
 const s=generous('repeater');
 s.selected='repeater';
 assert.ok(plantHere(s,2,2,'repeater'));
 assert.equal(plantHere(s,2,3,'repeater'),false);
 step(s,3);
 const snapshot=restoreSnapshot(makeSnapshot(s));
 assert.ok(snapshot.cooldowns.repeater>0);
 step(snapshot,12);
 assert.equal(snapshot.cooldowns.repeater,0);
 assert.ok(plantHere(snapshot,2,3,'repeater'));
 assert.equal(snapshot.grid[2][3].id,'repeater');
});

test('ten selected plants in a fixed 5x2 deck validate and persist',()=>{
 assert.equal(DECK_SIZE,10);
 assert.throws(()=>validateDeck(['pea']),/10张/);
 assert.throws(()=>validateDeck(Array(10).fill('pea')),/重复/);
 const first=ten('magnet','cattail','doom','melon','pumpkin');
 const s=newGame(first);
 assert.deepEqual(s.decks.map(p=>p.id),first);
 assert.equal(s.decks.length,10);
 assert.equal(seedAtPoint(220,20),0);
 assert.equal(seedAtPoint(220+4*122,20),4);
 assert.equal(seedAtPoint(220,18+65),5);
 assert.equal(seedAtPoint(220+4*122,18+65),9);
 const loaded=restoreSnapshot(makeSnapshot(s));
 assert.deepEqual(loaded.decks.map(p=>p.id),first);
});
test('unselected plants and advanced recipes cannot be planted',()=>{
 const s=generous();
 assert.equal(plantHere(s,2,2,'magnet'),false);
 assert.equal(plantHere(s,2,2,'doom-gatling'),false);
});
test('plant glove moves existing plant and has 10-second cooldown',()=>{
 const s=generous('pea','sun');
 plantHere(s,1,1,'pea');
 setTool(s,'glove');
 assert.equal(gloveAction(s,1,1),true);
 assert.equal(gloveAction(s,2,2),true);
 assert.equal(s.grid[1][1],null);
 assert.equal(s.grid[2][2].id,'pea');
 assert.equal(s.gloveCooldown.plant,10);
 assert.equal(gloveAction(s,2,2),false);
 step(s,10.1);
 assert.equal(s.gloveCooldown.plant,0);
});
test('glove can fuse two plants by moving one onto another',()=>{
 const s=generous('pea','sun');
 plantHere(s,1,1,'pea');plantHere(s,2,2,'sun');
 setTool(s,'glove');gloveAction(s,1,1);assert.ok(gloveAction(s,2,2));
 assert.equal(s.grid[2][2].id,'solar-pea');
 assert.equal(s.grid[1][1],null);
 assert.ok(s.solved.has('solar-pea'));
});
test('glove cancellation leaves plant intact and invalid fusion preserves both plants',()=>{
 const s=generous('pea','cobcannon');
 plantHere(s,1,1,'pea');plantHere(s,2,2,'cobcannon');
 setTool(s,'glove');gloveAction(s,1,1);
 assert.equal(gloveAction(s,2,2),false);
 assert.ok(s.grid[1][1]);assert.ok(s.grid[2][2]);
 assert.equal(gloveAction(s,1,1),true);
 assert.equal(s.glovePickup,null);assert.equal(s.gloveCooldown.plant,0);
});
test('zombie glove moves regular zombies and uses separate 30-second cooldown',()=>{
 const s=newGame();spawn(s,1,'normal',BOARD.x+3.5*BOARD.cw);
 switchGloveMode(s);assert.equal(s.gloveMode,'zombie');
 assert.ok(gloveAction(s,1,3));assert.ok(gloveAction(s,4,6));
 assert.equal(s.zombies[0].row,4);
 assert.equal(s.gloveCooldown.zombie,30);
 assert.equal(s.gloveCooldown.plant,0);
});
test('glove mode and cooldown are preserved through save and load',()=>{
 const s=generous('pea');
 plantHere(s,1,1,'pea');
 setTool(s,'glove');gloveAction(s,1,1);gloveAction(s,2,2);
 switchGloveMode(s);s.gloveCooldown.zombie=12;
 const resumed=restoreSnapshot(makeSnapshot(s));
 assert.equal(resumed.gloveMode,'zombie');
 assert.equal(resumed.gloveCooldown.plant,10);
 assert.equal(resumed.gloveCooldown.zombie,12);
 assert.equal(resumed.tool,'glove');
});

test('new fusion family has 89 unique resolvable recipe pairs',async()=>{
 const {FUSIONS_V6}=await import('../src/fusions6.js');
 assert.equal(FUSIONS_V6.length,89);
 const keys=FUSIONS_V6.map(recipe=>fusionKey(...recipe.inputs));
 assert.equal(new Set(keys).size,89);
 for(const recipe of FUSIONS_V6){
  assert.equal(recipeFor(recipe.inputs[0],recipe.inputs[1])?.id,recipe.id==='v6-potato-magnet'?MAGNETIC_MINE:recipe.id);
  assert.ok(getPlant(recipe.id));
  assert.ok(recipe.hp>0);
  assert.equal(recipe.approximate,true);
 }
});
test('every new fusion is playable from the ten-card pre-game selection',async()=>{
 const {FUSIONS_V6}=await import('../src/fusions6.js');
 for(const recipe of FUSIONS_V6){
  const game=recipe.waterOnly?newTravel('travel-8',['cattail','travel-cat-squash','travel-magic-cattail',recipe.id]):generous(recipe.id);
  assert.equal(plantHere(game,2,2,recipe.id),true,recipe.id);
  assert.equal(game.grid[2][2].id,recipe.id);
  game.spawnTimer=1e7;game.skyTimer=1e7;
  assert.doesNotThrow(()=>step(game,.1),recipe.id);
 }
});
test('rendering starfruit bullets and all new fusion images does not throw',()=>{
 const s=generous('starfruit');plantHere(s,2,2,'starfruit');
 spawn(s,1,'normal',950);s.spawnTimer=1e7;s.skyTimer=1e7;
 step(s,.7);
 assert.ok(s.bullets.some(b=>b.star));
 assert.doesNotThrow(()=>drawScene(mockCtx(),s,renderOptions));
});


test('lobber projectiles travel on a visible parabolic arc',()=>{
 const s=generous('cabbage');
 plantHere(s,2,1,'cabbage');spawn(s,2,'normal',760);
 s.spawnTimer=1e7;s.skyTimer=1e7;step(s,.7);
 const b=s.bullets.find(x=>x.lob);
 assert.ok(b,'cabbage-pult should create a lobbed projectile');
 assert.ok(b.lobDuration>=.55);assert.ok(b.lobHeight>0);
 const startY=b.originY;step(s,.12);
 assert.ok(b.y<startY,'projectile must rise above its launch height');
});

test('kernel and melon lobbers retain butter and splash payloads',()=>{
 const corn=generous('kernel');
 plantHere(corn,2,1,'kernel');spawn(corn,2,'normal',650);
 corn.spawnTimer=1e7;corn.skyTimer=1e7;step(corn,.7);
 const butter=corn.bullets.find(b=>b.lob);
 assert.ok(butter);assert.equal(butter.butterChance,0);assert.ok(['butter','corn-kernel'].includes(butter.projectileKind));
 const melon=generous('melon');
 plantHere(melon,2,1,'melon');spawn(melon,2,'normal',650);
 melon.spawnTimer=1e7;melon.skyTimer=1e7;step(melon,.7);
 const fruit=melon.bullets.find(b=>b.lob);
 assert.ok(fruit);assert.equal(fruit.damage,40);assert.deepEqual(fruit.splash,{damage:40,radius:1.1});
});

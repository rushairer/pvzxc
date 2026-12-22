import test from 'node:test';
import assert from 'node:assert/strict';
import {GIANT_PRODUCTS,GIANT_RECIPES,R82_PLANTS,giantRecipe,FUSION_POTATO} from '../src/r82-giants.js';
import {newGame,newAdventure,newTravel,plantHere,canPlantHere,fusionTargets,boardFor,spawn,tick,activatePlant,fireGiantCannon,dropGlove,nextSurvivalRound,survivalSceneRefund} from '../src/engine.js';
import {getPlant,createPlant,costFor,recipeForMode} from '../src/model.js';
import {SPECIAL_SEEDS} from '../src/deck.js';
import {getTravelLevel,travelCardPool} from '../src/levels.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {drawR27Plant,isR27Art} from '../src/plant-art-r27.js';
import {artStatus} from '../src/art-audit.js';
import {isR110Art,drawR110Plant} from '../src/r2-110-sniper-art.js';
const field=(cards=[FUSION_POTATO,'sun','pea','wall'])=>{const s=newTravel('classic-survival',cards);s.sun=30000;s.spawnTimer=999;s.skyTimer=999;s.autoCollectSun=false;return s;};
const step=(s,n)=>{for(let i=0;i<n;i++)tick(s,.05);};
const materialize=(s,recipe,r=2,c=3)=>recipe.materials.forEach((id,i)=>s.grid[r][c-1+i]=createPlant(id));
const freePlant=(s,id,r,c)=>{s.fusionCards[id]=(s.fusionCards[id]||0)+1;return plantHere(s,r,c,id,{fusionCard:true});};
test('R82 catalyst and gravebuster share the original auxiliary slot; ordinary catalyst costs 50',()=>{
 assert.equal(costFor(FUSION_POTATO),50);assert.equal(getPlant(FUSION_POTATO).cooldown,30);assert.ok(SPECIAL_SEEDS.includes('gravebuster'));assert.ok(SPECIAL_SEEDS.includes(FUSION_POTATO));
 assert.ok(travelCardPool(getTravelLevel('classic-survival')).includes(FUSION_POTATO));
 for(const s of [newGame(),newAdventure('adventure-11'),field()]){
  s.sun=500;s.specialSeed='gravebuster';s.graves=[{row:0,col:0}];assert.ok(plantHere(s,0,0,'gravebuster',{special:true}));assert.equal(s.sun,350);assert.ok(s.specialCooldown>0);
 }
});
test('R82 all ten registered products follow exact ordered recipes, issue one free card and do not consume ordinary deck space',()=>{
 assert.equal(GIANT_RECIPES.length,11);assert.equal(GIANT_PRODUCTS.length,10);
 for(const p of GIANT_PRODUCTS){
  const s=p.id==='newyan-shroom'?newGame():field([...new Set([FUSION_POTATO,...p.materials])]);if(p.id==='newyan-shroom'){s.sun=30000;s.specialSeed=FUSION_POTATO;s.spawnTimer=999;s.skyTimer=999;}const deck=s.decks.map(p=>p.id);
  materialize(s,p);const snapshot=makeSnapshot(s).state,opts=p.id==='newyan-shroom'?{special:true}:{};
  assert.equal(giantRecipe(...p.materials).id,p.id);assert.ok(canPlantHere(s,2,3,FUSION_POTATO,opts));assert.deepEqual(makeSnapshot(s).state,snapshot);
  assert.ok(fusionTargets(s,FUSION_POTATO,opts).some(q=>q.row===2&&q.col===3));
  assert.ok(plantHere(s,2,3,FUSION_POTATO,opts));assert.equal(s.sun,29950-(p.id==='newyan-shroom'?50:0));assert.equal(p.id==='newyan-shroom'?s.specialCooldown:s.cooldowns[FUSION_POTATO],30);assert.equal(s.fusionCards[p.id],1);assert.deepEqual(s.grid[2].slice(2,5),[null,null,null]);assert.deepEqual(s.decks.map(p=>p.id),deck);
  assert.equal(restoreSnapshot(makeSnapshot(s)).fusionCards[p.id],1);
 }
 assert.equal(GIANT_RECIPES.at(-1).implemented,false);assert.equal(getPlant(GIANT_RECIPES.at(-1).id),null);
});
test('R82 auxiliary catalyst charges 100; wrong ordering, insufficient resources, incomplete rows and cooldown are non-destructive',()=>{
 const s=field(),recipe=GIANT_PRODUCTS.find(p=>p.id==='armed-pumpkin');s.specialSeed=FUSION_POTATO;materialize(s,recipe);
 const old=s.grid[2].slice(),sun=s.sun;[s.grid[2][2],s.grid[2][4]]=[old[4],old[2]];
 assert.equal(plantHere(s,2,3,FUSION_POTATO,{special:true}),false);assert.equal(s.sun,sun);assert.equal(s.specialCooldown,0);assert.deepEqual(s.fusionCards,{});
 [s.grid[2][2],s.grid[2][4]]=[old[2],old[4]];s.sun=99;assert.equal(plantHere(s,2,3,FUSION_POTATO,{special:true}),false);assert.deepEqual(s.grid[2],old);
 s.sun=sun;assert.equal(plantHere(s,2,0,FUSION_POTATO,{special:true}),false);assert.ok(plantHere(s,2,3,FUSION_POTATO,{special:true}));assert.equal(s.sun,sun-100);assert.equal(s.specialCooldown,30);assert.equal(s.cooldowns[FUSION_POTATO]||0,0);
});
test('R82 earned body has two real cells, shared HP, one update per tick, save identity and whole-unit hand/shovel',()=>{
 let s=field();s.fusionCards['fortress-nut']=1;const sun=s.sun;s.grid[0][1]=createPlant('wall');
 assert.equal(plantHere(s,0,0,'fortress-nut',{fusionCard:true}),false);assert.equal(s.fusionCards['fortress-nut'],1);
 assert.equal(plantHere(s,1,boardFor(s).cols-1,'fortress-nut',{fusionCard:true}),false);
 assert.ok(plantHere(s,2,3,'fortress-nut',{fusionCard:true}));assert.equal(s.sun,sun);assert.equal(s.fusionCards['fortress-nut'],undefined);let p=s.grid[2][3];assert.equal(s.grid[2][4],p);assert.equal(p.hp,32000);
 assert.equal(plantHere(s,2,4,'pea'),false);p.hp=31000;step(s,1);assert.ok(Math.abs(p.age-.05)<1e-8);
 s=restoreSnapshot(makeSnapshot(s));p=s.grid[2][3];assert.equal(s.grid[2][4],p);assert.equal(p.hp,31000);
 s.tool='glove';s.gloveMode='plant';assert.ok(dropGlove(s,{kind:'plant',row:2,col:4,entity:p},2,7));assert.equal(s.grid[2][3],null);assert.equal(s.grid[2][4],null);assert.equal(s.grid[2][6],p);assert.equal(s.grid[2][7],p);
 s.shovel=true;assert.ok(plantHere(s,2,7,null));assert.equal(s.grid[2][6],null);assert.equal(s.grid[2][7],null);
});
test('R82 armor attaches to a giant only, preserves one 12000 pool, and heals from cherry and jack hits',()=>{
 let s=field();s.fusionCards['armed-pumpkin']=1;assert.equal(plantHere(s,2,0,'armed-pumpkin',{fusionCard:true}),false);assert.ok(freePlant(s,'fortress-nut',2,1));assert.ok(plantHere(s,2,2,'armed-pumpkin',{fusionCard:true}));let p=s.grid[2][1];assert.equal(p.cover,12000);p.cover=5000;
 s=restoreSnapshot(makeSnapshot(s));p=s.grid[2][1];assert.equal(s.grid[2][2],p);assert.equal(p.cover,5000);
 const B=boardFor(s),x=B.x+2.5*B.cw,y=B.y+2.55*B.ch;
 s.bullets.push({x:x+25,y:y-49,row:2,hostile:true,cherry:true,damage:1000,life:5,speed:-325,icon:'cherry-pea',hit:new Set(),torchCells:new Set()});tick(s,.05);assert.equal(p.cover,5200);
 spawn(s,2,'jack',x);s.zombies.at(-1).specialTimer=0;tick(s,.05);assert.equal(p.cover,12000);assert.equal(p.hp,32000);
});
test('R82 giant water and roof footprints require legal terrain; underlying platforms survive shoveling and save',()=>{
 let s=newAdventure('adventure-38');s.grid=s.grid.map(r=>r.map(()=>null));s.fusionCards['giant-chomper']=1;assert.equal(plantHere(s,1,1,'giant-chomper',{fusionCard:true}),false);
 s.grid[1][1]=createPlant('flowerpot');s.grid[1][2]=createPlant('flowerpot');assert.ok(plantHere(s,1,1,'giant-chomper',{fusionCard:true}));
 s=restoreSnapshot(makeSnapshot(s));assert.equal(s.grid[1][1],s.grid[1][2]);s.shovel=true;assert.ok(plantHere(s,1,2,null));assert.equal(s.grid[1][1].id,'flowerpot');assert.equal(s.grid[1][2].id,'flowerpot');
 const pool=newAdventure('adventure-21');pool.fusionCards['giant-sea-shroom']=1;assert.equal(plantHere(pool,0,0,'giant-sea-shroom',{fusionCard:true}),false);assert.ok(plantHere(pool,2,0,'giant-sea-shroom',{fusionCard:true}));assert.equal(pool.grid[2][0],pool.grid[2][1]);
});
test('R82 manual melon cannon launches real 44 rounds, reload ticks once and projectiles persist through save',()=>{
 let s=field();assert.ok(freePlant(s,'giant-melon-cannon',2,0));const B=boardFor(s);spawn(s,2,'normal',B.x+5.5*B.cw);let z=s.zombies[0];z.hp=z.maxHp=100000;z.speed=z.baseSpeed=0;z.attack=0;z.armor=0;
 assert.ok(activatePlant(s,2,1));assert.ok(fireGiantCannon(s,2,5));assert.equal(s.bullets.length,44);assert.ok(s.bullets.every(b=>b.damage===200&&b.visualKind==='giant-melon-shell'));assert.equal(s.grid[2][0].giantReload,36);
 step(s,1);assert.ok(Math.abs(s.grid[2][0].giantReload-35.95)<1e-8);s=restoreSnapshot(makeSnapshot(s));assert.equal(s.bullets.length,44);assert.equal(s.grid[2][0],s.grid[2][1]);step(s,100);assert.ok(s.zombies[0].hp<=99200);assert.equal(s.bullets.length,0);
});
test('R82 plant portraits use dedicated distinct read-only drawings',()=>{
 let depth=0,ops=[];const g=()=>({addColorStop(...a){ops.push(a);}});const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient:g,createLinearGradient:g},{get:(o,k)=>k in o?o[k]:(...a)=>ops.push([k,...a]),set:(o,k,v)=>{o[k]=v;if(typeof v==='string')ops.push([k,v]);return true;}});const seen=new Set();
 for(const spec of R82_PLANTS){ops=[];const p=createPlant(spec.id),copy=structuredClone(p);assert.equal(artStatus(spec.id),'dedicated');if(isR110Art(spec.id)){assert.ok(drawR110Plant(c,p,0,true));}else{assert.ok(isR27Art(spec.id));assert.ok(drawR27Plant(c,p,0,true));}assert.equal(depth,0);assert.deepEqual(p,copy);assert.ok(ops.length>30);seen.add(JSON.stringify(ops));}assert.equal(seen.size,R82_PLANTS.length);
});

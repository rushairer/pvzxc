import test from 'node:test';
import assert from 'node:assert/strict';
import {newTravel,newGame,plantHere,boardFor,spawn,tick,setTool,gloveAction} from '../src/engine.js';
import {RECIPES,getPlant,recipeFor,recipeForMode,costFor,createPlant,giftCandidates} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {drawSpicyKelp} from '../src/r2-15-kelp-art.js';
import {paintPlant} from '../src/render.js';
import {plantRoute} from '../src/visual-audit.js';
import {getTravelLevel,travelCardPool} from '../src/levels.js';
import {advanceLeader} from '../src/leader-r33.js';
const ID='spicy-kelp';
function pool(){const s=newTravel('travel-8',['cattail','travel-cat-squash','travel-magic-cattail','tangle','jalapeno',ID,'pumpkin','lilypad']);s.sun=10000;s.spawnTimer=s.skyTimer=999;return s;}
function target(s,row,col){const B=boardFor(s);spawn(s,row,'duck-bucket',B.x+(col+.5)*B.cw);const z=s.zombies.at(-1);Object.assign(z,{hp:10000,maxHp:10000,armor:0,baseSpeed:0,speed:0,attack:0});return z;}
test('R2-15 Seed.1049 ordered fusion, costs, water-only and save compatibility',()=>{
 const p=getPlant(ID);assert.equal(RECIPES.filter(q=>q.id===ID).length,1);assert.equal(recipeFor('tangle','jalapeno'),p);assert.equal(recipeFor('jalapeno','tangle'),null);
 for(const mode of ['adventure','travel','endless']){assert.equal(recipeForMode(mode,'tangle','jalapeno'),p);assert.equal(recipeForMode(mode,'jalapeno','tangle'),null);}
 assert.equal(costFor(ID),125);assert.equal(p.cooldown,30);assert.equal(p.hp,300);assert.equal(p.onDeathRowFire,1800);assert.ok(p.ordered&&p.low&&p.crushImmune&&p.explosionImmune&&p.jackImmune);
 assert.ok(giftCandidates('travel','tangle').some(q=>q.id===ID));assert.ok(!giftCandidates('travel','jalapeno').some(q=>q.id===ID));assert.ok(travelCardPool(getTravelLevel('travel-8')).includes(ID));
 const s=pool(),sun=s.sun;assert.equal(plantHere(s,0,3,ID),false);assert.equal(s.sun,sun);assert.ok(plantHere(s,2,3,'tangle'));assert.ok(plantHere(s,2,3,'jalapeno'));assert.equal(s.grid[2][3].id,ID);assert.equal(s.sun,sun-costFor('tangle')-costFor('jalapeno'));
 const saved=restoreSnapshot(makeSnapshot(s));assert.equal(saved.grid[2][3].id,ID);assert.equal(saved.grid[2][3].hp,300);assert.deepEqual(saved.decks.map(p=>p.id),s.decks.map(p=>p.id));assert.ok(plantHere(saved,3,5,ID));
 const land=newGame([ID,'tangle','jalapeno','sun','pea','wall','cherry','potato','puff','fume']);land.sun=10000;assert.equal(plantHere(land,2,2,ID),false);assert.ok(plantHere(land,2,2,'tangle'));const old=land.grid[2][2];assert.equal(plantHere(land,2,2,'jalapeno'),false);assert.equal(land.grid[2][2],old);
});
test('R2-15 drowns high-HP victim, fires 1800 down the whole lane once, no splash to allies or neighboring lanes',()=>{
 const s=pool();assert.ok(plantHere(s,2,3,ID));const victim=target(s,2,3),far=target(s,2,8),near=target(s,3,4),ally=target(s,2,7);ally.charmed=true;
 tick(s,.05);assert.ok(victim.hp<=0);assert.equal(far.hp,8200);assert.equal(near.hp,10000);assert.equal(ally.hp,10000);assert.equal(s.grid[2][3],null);assert.deepEqual(s.craters,[]);tick(s,.05);assert.equal(far.hp,8200);
});
test('R2-15 death without drowning fires exactly once, keeps independent platform and clears lane ice',()=>{
 const s=pool();assert.ok(plantHere(s,2,3,'lilypad'));assert.ok(plantHere(s,2,3,ID));const far=target(s,2,8);const B=boardFor(s);s.iceTrails=[{row:2,x:B.x+6*B.cw,life:10},{row:3,x:B.x+6*B.cw,life:10}];s.grid[2][3].hp=0;tick(s,.05);assert.equal(far.hp,8200);assert.equal(s.grid[2][3]?.id,'lilypad');assert.deepEqual(s.craters,[]);assert.deepEqual(s.iceTrails.map(t=>t.row),[3]);tick(s,.05);assert.equal(far.hp,8200);
});
test('R2-15 water-only glove movement and crush protection',()=>{
 const s=pool();assert.ok(plantHere(s,2,3,ID));setTool(s,'glove');assert.ok(gloveAction(s,2,3));assert.equal(gloveAction(s,0,3),false);assert.ok(gloveAction(s,3,3));assert.equal(s.grid[3][3].id,ID);
 const B=boardFor(s);let hits=0;const params={B,spawn,getPlant,damagePlant:()=>hits++,particles:()=>{}};for(const type of ['mecha-nut','ultimate-mecha-nut','obsidian-garg'])advanceLeader(s,{type,row:3,x:B.x+3.5*B.cw,hp:10000,maxHp:10000,armor:0,biting:0,period:1,thrown:true},.05,params);assert.equal(hits,0);
});
function trace(){let depth=0;const calls=[];const gradient=()=>({addColorStop(...a){calls.push(['stop',...a]);}});const c=new Proxy({save(){depth++},restore(){depth--},createLinearGradient:gradient,createRadialGradient:gradient},{get(o,k){if(k in o)return o[k];return (...a)=>calls.push([k,...a]);},set(o,k,v){o[k]=v;if(typeof v==='string')calls.push([k,v]);return true;}});return {c,calls,depth:()=>depth};}
test('R2-15 independent animated production artwork; never overwrites the two original plants',()=>{
 const p=createPlant(ID),copy=structuredClone(p),a=trace(),b=trace(),live=trace();assert.ok(drawSpicyKelp(a.c,p));assert.equal(a.depth(),0);assert.ok(a.calls.length>100);assert.deepEqual(p,copy);assert.ok(drawSpicyKelp(b.c,{...p,age:1,hurtFx:.26}));assert.notDeepEqual(a.calls,b.calls);for(const id of ['tangle','doom-kelp','jalapeno'])assert.equal(drawSpicyKelp(a.c,createPlant(id)),false);paintPlant(live.c,p,100,150,1,0);assert.equal(live.depth(),0);assert.deepEqual(p,copy);assert.equal(plantRoute(ID),'R2-15 独立矢量');
});

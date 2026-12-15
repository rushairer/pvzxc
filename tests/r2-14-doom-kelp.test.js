import test from 'node:test';
import assert from 'node:assert/strict';
import {newTravel,newGame,plantHere,boardFor,spawn,tick,setTool,gloveAction} from '../src/engine.js';
import {RECIPES,getPlant,recipeFor,recipeForMode,costFor,createPlant,giftCandidates} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {drawDoomKelp} from '../src/r2-14-kelp-art.js';
import {paintPlant} from '../src/render.js';
import {plantRoute} from '../src/visual-audit.js';
import {getTravelLevel,travelCardPool} from '../src/levels.js';
import {applySpecialZombie} from '../src/zombie-special.js';
import {advanceLeader} from '../src/leader-r33.js';
const ID='doom-kelp';
function pool(){const s=newTravel('travel-8',['cattail','travel-cat-squash','travel-magic-cattail','tangle','doom',ID,'pumpkin','lilypad']);s.sun=10000;s.spawnTimer=s.skyTimer=999;return s;}
function target(s,row,col){const B=boardFor(s);spawn(s,row,'duck-bucket',B.x+(col+.5)*B.cw);const z=s.zombies.at(-1);Object.assign(z,{hp:10000,maxHp:10000,armor:0,baseSpeed:0,speed:0,attack:0});return z;}
test('R2-14 verified Seed.1414 is one ordered, unique, water-only formula',()=>{
 const p=getPlant(ID);assert.equal(RECIPES.filter(q=>q.id===ID).length,1);assert.equal(recipeFor('tangle','doom'),p);assert.equal(recipeFor('doom','tangle'),null);
 for(const mode of ['adventure','travel','endless']){assert.equal(recipeForMode(mode,'tangle','doom'),p);assert.equal(recipeForMode(mode,'doom','tangle'),null);}
 assert.equal(p.ordered,true);assert.equal(costFor(ID),150);assert.equal(p.cooldown,30);assert.equal(p.hp,300);assert.deepEqual(p.onDeathExplosion,{damage:1800,radius:3.7});assert.ok(p.low&&p.crushImmune&&p.explosionImmune&&p.jackImmune);
 assert.ok(giftCandidates('travel','tangle').some(q=>q.id===ID));assert.ok(!giftCandidates('travel','doom').some(q=>q.id===ID));assert.ok(travelCardPool(getTravelLevel('travel-8')).includes(ID));
 const s=pool();const sun=s.sun;assert.equal(plantHere(s,0,3,ID),false);assert.equal(s.sun,sun);assert.ok(plantHere(s,2,3,'tangle'));assert.ok(plantHere(s,2,3,'doom'));assert.equal(s.grid[2][3].id,ID);assert.equal(s.sun,sun-costFor('tangle')-costFor('doom'));
 const restored=restoreSnapshot(makeSnapshot(s));assert.equal(restored.grid[2][3].id,ID);assert.equal(restored.grid[2][3].hp,300);assert.deepEqual(restored.decks.map(p=>p.id),s.decks.map(p=>p.id));assert.ok(plantHere(restored,3,5,ID));
 const land=newGame([ID,'tangle','doom','sun','pea','wall','cherry','potato','puff','fume']);land.sun=10000;assert.equal(plantHere(land,2,2,ID),false);assert.ok(plantHere(land,2,2,'tangle'));const old=land.grid[2][2];assert.equal(plantHere(land,2,2,'doom'),false);assert.equal(land.grid[2][2],old);
});
test('R2-14 drowning kills a high-HP victim, blast damages neighbors once, leaves no crater',()=>{
 const s=pool();assert.ok(plantHere(s,2,3,ID));const victim=target(s,2,3),near=target(s,3,4),far=target(s,2,8);tick(s,.05);
 assert.ok(victim.hp<=0);assert.ok(!s.zombies.includes(victim));assert.equal(near.hp,8200);assert.equal(far.hp,10000);assert.equal(s.grid[2][3],null);assert.deepEqual(s.craters,[]);tick(s,.05);assert.equal(near.hp,8200);
});
test('R2-14 destruction releases one blast and retains independent support',()=>{
 const s=pool();assert.ok(plantHere(s,2,3,'lilypad'));assert.ok(plantHere(s,2,3,ID));const near=target(s,3,4);s.grid[2][3].hp=0;tick(s,.05);assert.equal(near.hp,8200);assert.equal(s.grid[2][3]?.id,'lilypad');assert.deepEqual(s.craters,[]);tick(s,.05);assert.equal(near.hp,8200);
});
test('R2-14 gloves can move aquatic plant within water but never onto dry ground',()=>{
 const s=pool();assert.ok(plantHere(s,2,3,ID));setTool(s,'glove');assert.ok(gloveAction(s,2,3));assert.equal(gloveAction(s,0,3),false);assert.equal(s.grid[2][3].id,ID);assert.ok(gloveAction(s,3,3));assert.equal(s.grid[3][3].id,ID);assert.equal(s.grid[2][3],null);
});
test('R2-14 crush resistance leaves existing non-target damage dispatch intact',()=>{
 const s=pool();assert.ok(plantHere(s,2,3,ID));const B=boardFor(s);let hits=0;const damage=()=>hits++;const params={B,spawn,getPlant,damagePlant:damage,particles:()=>{}};
 for(const type of ['mecha-nut','ultimate-mecha-nut','obsidian-garg']){const z={type,row:2,x:B.x+3.5*B.cw,hp:10000,maxHp:10000,armor:0,biting:0,period:1,thrown:true};advanceLeader(s,z,.05,params);assert.equal(hits,0,type);}
 s.grid[2][3]=createPlant('wall');advanceLeader(s,{type:'mecha-nut',row:2,x:B.x+3.5*B.cw,hp:10000},.05,params);assert.equal(hits,1);
});
function trace(){let depth=0;const calls=[];const gradient=()=>({addColorStop(...a){calls.push(['stop',...a]);}});const c=new Proxy({save(){depth++},restore(){depth--},createLinearGradient:gradient,createRadialGradient:gradient},{get(o,k){if(k in o)return o[k];return (...a)=>calls.push([k,...a]);},set(o,k,v){o[k]=v;if(typeof v==='string')calls.push([k,v]);return true;}});return {c,calls,depth:()=>depth};}
test('R2-14 new independent production artwork is read-only and animated',()=>{
 const p=createPlant(ID),copy=structuredClone(p),a=trace(),b=trace(),live=trace();assert.ok(drawDoomKelp(a.c,p));assert.equal(a.depth(),0);assert.ok(a.calls.length>100);assert.deepEqual(p,copy);assert.ok(drawDoomKelp(b.c,{...p,age:1,hurtFx:.26}));assert.notDeepEqual(a.calls,b.calls);assert.equal(drawDoomKelp(a.c,createPlant('tangle')),false);paintPlant(live.c,p,100,150,1,0);assert.equal(live.depth(),0);assert.deepEqual(p,copy);assert.equal(plantRoute(ID),'R2-14 独立矢量');
});

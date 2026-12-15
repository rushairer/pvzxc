import test from 'node:test';
import assert from 'node:assert/strict';
import {newTravel,newGame,plantHere,boardFor,spawn,tick,setTool,gloveAction} from '../src/engine.js';
import {RECIPES,getPlant,recipeFor,recipeForMode,costFor,createPlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {drawSquashKelp} from '../src/r2-16-kelp-art.js';
import {paintPlant} from '../src/render.js';
import {plantRoute} from '../src/visual-audit.js';
import {getTravelLevel,travelCardPool} from '../src/levels.js';
const ID='squash-kelp';
function pool(){const s=newTravel('travel-8',['cattail','travel-cat-squash','travel-magic-cattail','tangle','squash',ID,'pumpkin','lilypad']);s.sun=10000;s.spawnTimer=s.skyTimer=999;return s;}
function target(s,row,col,offset=0){const B=boardFor(s);spawn(s,row,'duck-bucket',B.x+(col+.5)*B.cw+offset);const z=s.zombies.at(-1);Object.assign(z,{hp:10000,maxHp:10000,armor:0,baseSpeed:0,speed:0,attack:0});return z;}
function advance(s,seconds){for(let i=0;i<Math.round(seconds/.05);i++)tick(s,.05);}
test('R2-16 ordered recipe, verified card attributes, terrain, actual crafting',()=>{
 const p=getPlant(ID);assert.equal(RECIPES.filter(q=>q.id===ID).length,1);assert.equal(recipeFor('tangle','squash'),p);assert.equal(recipeFor('squash','tangle'),null);
 for(const mode of ['adventure','travel','endless']){assert.equal(recipeForMode(mode,'tangle','squash'),p);assert.equal(recipeForMode(mode,'squash','tangle'),null);}
 assert.equal(costFor(ID),75);assert.equal(p.cooldown,30);assert.equal(p.hp,300);assert.ok(p.ordered&&p.low&&p.crushImmune&&p.jackImmune&&p.explosionImmune);assert.ok(travelCardPool(getTravelLevel('travel-8')).includes(ID));
 const s=pool(),sun=s.sun;assert.equal(plantHere(s,0,3,ID),false);assert.ok(plantHere(s,2,3,'tangle'));assert.ok(plantHere(s,2,3,'squash'));assert.equal(s.grid[2][3].id,ID);assert.equal(s.sun,sun-costFor('tangle')-costFor('squash'));assert.equal(s.grid[2][3].kelpCharges,3);
 const land=newGame([ID,'tangle','squash','sun','pea','wall','cherry','potato','puff','fume']);land.sun=10000;assert.equal(plantHere(land,2,2,ID),false);assert.ok(plantHere(land,2,2,'tangle'));assert.equal(plantHere(land,2,2,'squash'),false);
});
test('R2-16 three separate drownings, 1s cooldown, tightly bounded splash, platform retained',()=>{
 const s=pool();assert.ok(plantHere(s,2,3,'lilypad'));assert.ok(plantHere(s,2,3,ID));const a=target(s,2,3),b=target(s,2,3,5),c=target(s,2,3,35),far=target(s,2,6),neighbor=target(s,3,3),ally=target(s,2,3,1);ally.charmed=true;
 tick(s,.05);assert.ok(a.hp<=0);assert.equal(b.hp,9400);assert.equal(c.hp,10000);assert.equal(s.grid[2][3].kelpCharges,2);advance(s,.9);assert.equal(b.hp,9400);advance(s,.1);assert.ok(b.hp<=0);assert.equal(s.grid[2][3].kelpCharges,1);advance(s,1);assert.ok(c.hp<=0);assert.equal(s.grid[2][3]?.id,'lilypad');assert.equal(far.hp,10000);assert.equal(neighbor.hp,10000);assert.equal(ally.hp,10000);
});
test('R2-16 snapshot and glove keep remaining charges and cooldown; clamp invalid values',()=>{
 const s=pool();assert.ok(plantHere(s,2,3,ID));target(s,2,3);tick(s,.05);const snapshot=makeSnapshot(s),restored=restoreSnapshot(snapshot);let p=restored.grid[2][3];assert.equal(p.kelpCharges,2);assert.equal(p.kelpCooldown,1);setTool(restored,'glove');assert.ok(gloveAction(restored,2,3));assert.equal(gloveAction(restored,0,3),false);assert.ok(gloveAction(restored,3,3));p=restored.grid[3][3];assert.equal(p.kelpCharges,2);assert.equal(p.kelpCooldown,1);p.kelpCharges=999;p.kelpCooldown=99;const clean=restoreSnapshot(makeSnapshot(restored));assert.equal(clean.grid[3][3].kelpCharges,3);assert.equal(clean.grid[3][3].kelpCooldown,1);
});
function trace(){let depth=0;const calls=[];const gradient=()=>({addColorStop(...a){calls.push(['stop',...a]);}});const c=new Proxy({save(){depth++},restore(){depth--},createLinearGradient:gradient,createRadialGradient:gradient},{get(o,k){if(k in o)return o[k];return (...a)=>calls.push([k,...a]);},set(o,k,v){o[k]=v;if(typeof v==='string')calls.push([k,v]);return true;}});return {c,calls,depth:()=>depth};}
test('R2-16 independent vector art, attack and charge states, read-only renderer',()=>{
 const p=createPlant(ID),copy=structuredClone(p),a=trace(),b=trace(),live=trace();assert.ok(drawSquashKelp(a.c,p));assert.equal(a.depth(),0);assert.ok(a.calls.length>100);assert.deepEqual(p,copy);assert.ok(drawSquashKelp(b.c,{...p,age:1,attackFx:.24,kelpCharges:1}));assert.notDeepEqual(a.calls,b.calls);for(const id of ['tangle','squash','doom-kelp','spicy-kelp'])assert.equal(drawSquashKelp(a.c,createPlant(id)),false);paintPlant(live.c,p,100,150,1,0);assert.equal(live.depth(),0);assert.deepEqual(p,copy);assert.equal(plantRoute(ID),'R2-16 独立矢量');
});

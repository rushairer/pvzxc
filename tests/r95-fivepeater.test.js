import test from 'node:test';
import assert from 'node:assert/strict';
import {getPlant,createPlant,recipeForMode,costFor} from '../src/model.js';
import {newGame,newAdventure,newTravel,boardFor,spawn,tick,syncTutorialDeck,plantHere} from '../src/engine.js';
import {getAdventureLevel,readAdventureProgress,MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE} from '../src/levels.js';
import {adventureCanChoose,adventureCardPool,validateAdventureDeck} from '../src/r95-adventure-deck.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {paintPlant} from '../src/render.js';
import {drawFivepeater} from '../src/r95-fivepeater-art.js';
const E='fivepeater';
test('R95 fivepeater is an ordinary fusion with unchanged threepeater damage and cadence',()=>{
 const a=getPlant('threepeater'),p=getPlant(E);
 assert.equal(recipeForMode('adventure','threepeater','threepeater').id,E);assert.equal(recipeForMode('travel','threepeater','threepeater').id,E);
 assert.equal(p.ultimate,false);assert.equal(p.damage,a.damage);assert.equal(p.interval,a.interval);assert.equal(p.laneReach,2);assert.equal(costFor(E),costFor('threepeater')*2);
 const s=newGame(['sun','threepeater','pea','wall','cherry','potato','chomper','snowpea','torch','melon']);s.sun=2000;s.grid[2][2]=createPlant('threepeater');assert.ok(plantHere(s,2,2,'threepeater'));assert.equal(s.grid[2][2].id,E);
});
function field(row,enemyRow,s=newGame()){
 s.spawnTimer=999;s.skyTimer=999;const B=boardFor(s),p=s.grid[row][2]=createPlant(E);p.fireTimer=0;spawn(s,enemyRow,'normal',B.x+B.cw*8.5);const z=s.zombies.at(-1);z.speed=z.baseSpeed=0;z.hp=z.maxHp=10000;
 tick(s,.03);return {s,p};
}
test('R95 five lanes fire even when only outer lane is occupied; no invalid or duplicate edge lanes',()=>{
 let {s,p}=field(2,4);assert.deepEqual(s.bullets.map(b=>b.row),[0,1,2,3,4]);assert.ok(s.bullets.every(b=>b.damage===20));assert.equal(p.fireTimer,getPlant('threepeater').interval);
 ({s}=field(0,2));assert.deepEqual(s.bullets.map(b=>b.row),[0,1,2]);
 ({s}=field(4,2));assert.deepEqual(s.bullets.map(b=>b.row),[2,3,4]);
 const pool=newAdventure('adventure-21');({s}=field(3,5,pool));assert.deepEqual(s.bullets.map(b=>b.row),[1,2,3,4,5]);
});
test('R95 custom adventure decks allow unlocked fusions, reject locked mystery and ultimate cards, preserve tutorials and conveyor',()=>{
 const l=getAdventureLevel('adventure-21'),progress={adventure:{unlocked:['sun','pea','threepeater','lilypad','wall','cherry']},travel:{completedLevels:[]}};
 assert.equal(adventureCanChoose(l),true);for(const n of [1,7,13,15,27,36,45])assert.equal(adventureCanChoose(getAdventureLevel('adventure-'+n)),false);
 const pool=adventureCardPool(l,progress.adventure,progress.travel);assert.ok(pool.includes(E));assert.ok(!pool.includes('scaredy-king'));assert.ok(!pool.includes('xc-ultimate-cherry'));
 const both=adventureCardPool(l,progress.adventure,{completedLevels:[MYSTERY_CHALLENGE.id,CHERRY_MYSTERY_CHALLENGE.id]});assert.ok(both.includes('scaredy-king')&&both.includes('cherry-emperor-squash'));
 const chosen=['sun','threepeater',E,'lilypad'];const s=newAdventure(l.id,false,chosen,progress);assert.deepEqual(s.decks.map(p=>p.id),chosen);s.sun=1234;
 syncTutorialDeck(s);assert.deepEqual(s.decks.map(p=>p.id),chosen);const restored=restoreSnapshot(makeSnapshot(s));assert.equal(restored.sun,1234);assert.deepEqual(restored.decks.map(p=>p.id),chosen);
 assert.throws(()=>newAdventure(l.id,false,['scaredy-king'],progress));assert.throws(()=>newAdventure(l.id,false,['sun','sun'],progress));assert.throws(()=>newAdventure('adventure-1',false,['sun'],progress));assert.throws(()=>newAdventure('adventure-27',false,['sun'],progress));
 const legacy=newAdventure(l.id);assert.deepEqual(restoreSnapshot(makeSnapshot(legacy)).decks.map(p=>p.id),legacy.decks.map(p=>p.id));
 const travel=newTravel('travel-2',['wall','solar-nut','travel-solar-emperor',E]);assert.ok(travel.decks.some(p=>p.id===E));
});
test('R95 dedicated production painter draws five hollow nozzles, one shared root, and preserves plant state',()=>{
 let depth=0;const ellipses=[],g=()=>({addColorStop(){}}),c=new Proxy({save(){depth++},restore(){depth--},ellipse(...v){ellipses.push(v)},createRadialGradient:g,createLinearGradient:g},{get(o,k){return k in o?o[k]:(()=>{})},set(o,k,v){o[k]=v;return true}});
 const p=createPlant(E),before=structuredClone(p);paintPlant(c,p,50,135,1,0);assert.equal(depth,0);assert.equal(ellipses.filter(e=>e[2]===5.8&&e[3]===10.1).length,5);assert.deepEqual(p,before);ellipses.length=0;assert.ok(drawFivepeater(c,p,0,false));assert.equal(ellipses.filter(e=>e[2]===4.5&&e[3]===9).length,5);assert.equal(depth,0);assert.deepEqual(p,before);assert.equal(drawFivepeater(null,createPlant('threepeater')),false);
});
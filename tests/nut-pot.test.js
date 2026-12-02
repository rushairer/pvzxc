import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,plantHere,spawn,tick,BOARD,setTool,gloveAction} from '../src/engine.js';
import {getPlant,recipeFor,createPlant,costFor} from '../src/model.js';
import {DEFAULT_DECK} from '../src/deck.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
const id='v6-wall-flowerpot';
function game(...ids){const s=newGame([...new Set([...ids,...DEFAULT_DECK])].slice(0,10));s.sun=100000;s.skyTimer=s.spawnTimer=1e7;return s;}
function dig(s,r,c){setTool(s,'shovel');assert.ok(plantHere(s,r,c,null));}
test('Nut Pot is an ordered low carrier with verified base values, not a shooter',()=>{
 const p=getPlant(id);assert.equal(recipeFor('flowerpot','wall')?.id,id);assert.notEqual(recipeFor('wall','flowerpot')?.id,id);
 assert.equal(costFor(id),75);assert.equal(p.hp,300);assert.equal(p.cooldown,30);assert.equal(p.low,true);assert.equal(p.damage,undefined);
 assert.equal(p.passengerDamageScale,.8);
});
test('Alt crafts Nut Pot without replacing an existing passenger or shell',()=>{
 const s=game('flowerpot','pea','pumpkin','wall');
 assert.ok(plantHere(s,1,1,'flowerpot'));assert.ok(plantHere(s,1,1,'pea'));assert.ok(plantHere(s,1,1,'pumpkin'));
 const p=s.grid[1][1];p.hp=187;p.cover=2700;p.fireTimer=1.25;
 const sun=s.sun;assert.ok(plantHere(s,1,1,'wall',{forcePotFusion:true}));
 assert.equal(s.grid[1][1],p);assert.equal(p.id,'pea');assert.equal(p.hp,187);assert.equal(p.cover,2700);assert.equal(p.fireTimer,1.25);
 assert.equal(p.platformPlantId,id);assert.equal(p.platformHp,300);assert.equal(s.sun,sun-costFor('wall'));assert.ok(s.solved.has(id));
 const q=restoreSnapshot(makeSnapshot(s));assert.equal(q.grid[1][1].platformPlantId,id);
 dig(q,1,1);assert.equal(q.grid[1][1].id,'pumpkin');dig(q,1,1);assert.equal(q.grid[1][1].id,id);
});
test('normal body fusion retains priority on an occupied basic flowerpot',()=>{
 const s=game('flowerpot','pea','wall');assert.ok(plantHere(s,1,1,'flowerpot'));assert.ok(plantHere(s,1,1,'pea'));
 assert.ok(plantHere(s,1,1,'wall'));assert.equal(s.grid[1][1].id,'pea-nut');assert.equal(s.grid[1][1].platformPlantId,undefined);
});
test('Nut Pot reduces bite damage to body but not its fitted pumpkin',()=>{
 for(const shell of [false,true]){
  const s=game(id,'pea','pumpkin');assert.ok(plantHere(s,2,2,id));assert.ok(plantHere(s,2,2,'pea'));
  if(shell)assert.ok(plantHere(s,2,2,'pumpkin'));const p=s.grid[2][2];
  spawn(s,2,'normal',BOARD.x+2.5*BOARD.cw);tick(s,.05);
  assert.equal(p.hp,shell?300:220);assert.equal(p.cover,shell?3900:0);assert.equal(p.platformHp,300);
 }
});
test('moving a passenger off Nut Pot leaves its damaged independent base',()=>{
 const s=game(id,'pea');assert.ok(plantHere(s,1,1,id));s.grid[1][1].hp=121;assert.ok(plantHere(s,1,1,'pea'));
 const p=s.grid[1][1];setTool(s,'glove');assert.ok(gloveAction(s,1,1));assert.ok(gloveAction(s,2,2));
 assert.equal(s.grid[1][1].id,id);assert.equal(s.grid[1][1].hp,121);assert.equal(s.grid[2][2],p);assert.equal(p.platformPlantId,undefined);
});
test('legacy Nut Pot health survives attaching a passenger and snapshot roundtrip',()=>{
 const s=game(id,'pea');const legacy=createPlant(id);legacy.maxHp=4400;legacy.hp=2300;s.grid[1][1]=legacy;
 const q=restoreSnapshot(makeSnapshot(s));assert.ok(plantHere(q,1,1,'pea'));
 const r=restoreSnapshot(makeSnapshot(q));assert.equal(r.grid[1][1].platformHp,2300);dig(r,1,1);
 assert.equal(r.grid[1][1].id,id);assert.equal(r.grid[1][1].hp,2300);assert.equal(r.grid[1][1].maxHp,4400);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,plantHere,setTool,gloveAction} from '../src/engine.js';
import {DEFAULT_DECK} from '../src/deck.js';
import {recipeFor} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
function game(...ids){
 const s=newGame([...new Set([...ids,...DEFAULT_DECK])].slice(0,10));
 s.sun=100000;return s;
}
function move(s,r,c,rr,cc){setTool(s,'glove');assert.ok(gloveAction(s,r,c));return gloveAction(s,rr,cc);}
test('empty flowerpot accepts a body before its legacy fusion recipe',()=>{
 const s=game('flowerpot','wall','pea');
 assert.ok(recipeFor('flowerpot','wall'));
 assert.ok(plantHere(s,1,1,'flowerpot'));s.grid[1][1].hp=137;
 assert.ok(plantHere(s,1,1,'wall'));
 const p=s.grid[1][1];assert.equal(p.id,'wall');assert.equal(p.platformHp,137);
 assert.equal(p.platform,'roof');assert.equal(s.solved.size,0);
 assert.ok(plantHere(s,1,1,'pea'));assert.equal(s.grid[1][1].id,'pea-nut');
 assert.equal(s.grid[1][1].platformHp,137);
});
test('explicit flowerpot fusion remains reachable with Shift option',()=>{
 const s=game('flowerpot','wall');
 const recipe=recipeFor('flowerpot','wall');assert.ok(recipe);
 assert.ok(plantHere(s,1,1,'flowerpot'));
 assert.ok(plantHere(s,1,1,'wall',{forceFusion:true}));
 assert.equal(s.grid[1][1].id,recipe.id);assert.ok(s.solved.has(recipe.id));
});
test('glove fills vacant pumpkin above a flowerpot while retaining both layers',()=>{
 const s=game('flowerpot','pumpkin','sun');
 assert.ok(plantHere(s,1,1,'flowerpot'));s.grid[1][1].hp=147;
 assert.ok(plantHere(s,1,1,'pumpkin'));
 // Digging a temporary passenger produces the canonical empty shell representation.
 assert.ok(plantHere(s,1,1,'sun'));s.grid[1][1].cover=2130;
 setTool(s,'shovel');assert.ok(plantHere(s,1,1,null));
 s.cooldowns.sun=0;assert.ok(plantHere(s,2,2,'sun'));
 const p=s.grid[2][2];p.hp=123;p.sunTimer=2.5;
 const sun=s.sun;
 assert.ok(move(s,2,2,1,1));assert.equal(s.grid[1][1],p);
 assert.equal(s.grid[2][2],null);assert.equal(p.hp,123);assert.equal(p.sunTimer,2.5);
 assert.equal(p.cover,2130);assert.equal(p.platformHp,147);assert.equal(s.sun,sun);
 assert.equal(s.gloveCooldown.plant,10);assert.equal(s.solved.size,0);
 const q=restoreSnapshot(makeSnapshot(s)).grid[1][1];
 assert.equal(q.cover,2130);assert.equal(q.platformHp,147);assert.equal(q.hp,123);
});
test('glove fills vacant flowerpot even if a legacy recipe exists',()=>{
 const s=game('flowerpot','wall');
 assert.ok(plantHere(s,1,1,'flowerpot'));s.grid[1][1].hp=151;
 assert.ok(plantHere(s,2,2,'wall'));const p=s.grid[2][2];p.hp=1200;
 assert.ok(move(s,2,2,1,1));assert.equal(s.grid[1][1],p);
 assert.equal(p.hp,1200);assert.equal(p.platformHp,151);assert.equal(s.solved.size,0);
});

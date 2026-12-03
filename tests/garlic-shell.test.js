import test from 'node:test';
import assert from 'node:assert/strict';
import {BOARD,newGame,plantHere,spawn,tick,setTool,gloveAction} from '../src/engine.js';
import {DEFAULT_DECK} from '../src/deck.js';
import {getPlant,costFor,recipeFor} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
const id='garlic-pumpkin';
function game(...ids){
 const s=newGame([...new Set([...ids,...DEFAULT_DECK])].slice(0,10));
 s.sun=1e6;s.skyTimer=s.spawnTimer=1e7;return s;
}
function plant(s,r,c,id,options){assert.ok(plantHere(s,r,c,id,options),id);}
function bite(s,r,c){spawn(s,r,'normal',BOARD.x+(c+.5)*BOARD.cw);tick(s,.05);return s.zombies.at(-1);}
test('garlic pumpkin uses documented card cost, cooldown and ordered formula',()=>{
 assert.equal(costFor(id),175);assert.equal(getPlant(id).cooldown,30);
 assert.equal(getPlant(id).hp,4000);assert.equal(recipeFor('pumpkin','garlic').id,id);
});
test('standalone garlic shell accepts an inner plant and reacts to bites independently',()=>{
 const s=game(id,'pea');plant(s,2,2,id);s.grid[2][2].hp=3000;plant(s,2,2,'pea');
 const p=s.grid[2][2];assert.equal(p.id,'pea');assert.equal(p.shellPlantId,id);
 assert.equal(p.cover,3000);assert.equal(p.hp,300);
 const z=bite(s,2,2);assert.equal(p.cover,2985);assert.equal(p.hp,300);
 assert.notEqual(z.row,2);assert.equal(z.garlicLevel,1);assert.equal(z.garlicPoisonLeft,10);
});
test('body fusion wins over shell fusion; explicit Shift selects the verified shell',()=>{
 for(const forceFusion of [false,true]){
  const s=game('pea','pumpkin','garlic');plant(s,2,2,'pea');plant(s,2,2,'pumpkin');
  const p=s.grid[2][2];p.hp=167;p.fireTimer=1.1;
  const expected=recipeFor('pea','garlic');assert.ok(expected);
  plant(s,2,2,'garlic',{forceFusion});
  if(forceFusion){
   assert.equal(s.grid[2][2],p);assert.equal(p.hp,167);assert.equal(p.fireTimer,1.1);
   assert.equal(p.shellPlantId,id);assert.ok(s.solved.has(id));
  }else{
   assert.equal(s.grid[2][2].id,expected.id);assert.equal(s.grid[2][2].shellPlantId,undefined);
  }
 }
});
test('direct fitted garlic shell round trips and survives passenger removal',()=>{
 const s=game('pea',id);plant(s,1,1,'pea');plant(s,1,1,id);
 s.grid[1][1].cover=2400;
 const q=restoreSnapshot(JSON.parse(JSON.stringify(makeSnapshot(s))));
 assert.equal(q.grid[1][1].shellPlantId,id);assert.equal(q.grid[1][1].cover,2400);
 setTool(q,'shovel');assert.ok(plantHere(q,1,1,null));
 assert.equal(q.grid[1][1].id,id);assert.equal(q.grid[1][1].hp,2400);
});
test('moving the passenger leaves the garlic shell and its damage behind',()=>{
 const s=game('pea',id);plant(s,1,1,id);plant(s,1,1,'pea');
 s.grid[1][1].cover=1777;s.grid[1][1].hp=125;
 setTool(s,'glove');assert.ok(gloveAction(s,1,1));assert.ok(gloveAction(s,2,2));
 assert.equal(s.grid[1][1].id,id);assert.equal(s.grid[1][1].hp,1777);
 assert.equal(s.grid[2][2].id,'pea');assert.equal(s.grid[2][2].hp,125);assert.equal(s.grid[2][2].cover,0);
 assert.equal(s.grid[2][2].shellPlantId,undefined);
});
test('repair preserves garlic identity, broken shell replacement is ordinary pumpkin',()=>{
 const s=game('pea',id,'pumpkin');plant(s,2,2,'pea');plant(s,2,2,id);
 const p=s.grid[2][2];p.cover=2400;p.hp=170;
 plant(s,2,2,'pumpkin');assert.equal(p.cover,4000);assert.equal(p.shellPlantId,id);assert.equal(p.hp,170);
 p.cover=0;s.cooldowns.pumpkin=0;plant(s,2,2,'pumpkin');
 assert.equal(p.cover,4000);assert.equal(p.shellPlantId,undefined);
 const z=bite(s,2,2);assert.equal(p.cover,3900);assert.equal(z.row,2);assert.equal(z.garlicLevel||0,0);
});

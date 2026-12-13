import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,plantHere,setTool,gloveAction,switchGloveMode,spawn,BOARD} from '../src/engine.js';
import {createPlant} from '../src/model.js';
import {DEFAULT_DECK} from '../src/deck.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
function game(...ids){
 const s=newGame([...new Set([...ids,...DEFAULT_DECK])].slice(0,10));s.sun=100000;return s;
}
function move(s,r,c,rr,cc){
 setTool(s,'glove');assert.ok(gloveAction(s,r,c));return gloveAction(s,rr,cc);
}
test('plant glove short cooldown depends on verified placement class, not height or stack count',()=>{
 for(const [id,expected,stacks,platform] of [
 ['puff',10/3,1,null],['puff',10/3,3,null],['puff-pea',10/3,1,null],
 ['lilypad',10/3,1,'water'],['flowerpot',10/3,1,'roof'],
 ['spikeweed',10,1,null],['spikerock',10,1,null],['pea',10,1,'roof']
 ]){
  const s=game(id);const p=createPlant(id);p.stacks=stacks;if(stacks>1)s.gloveCollective=true;p.platform=platform;p.hp=37;p.age=11;p.fireTimer=1.2;s.grid[1][1]=p;
  assert.ok(move(s,1,1,2,2),id);
  const passenger=id==='pea'&&platform==='roof';
  assert.equal(s.grid[1][1]?.id??null,passenger?'flowerpot':null);
  assert.equal(s.grid[2][2],p);assert.equal(p.hp,37);assert.equal(p.age,11);assert.equal(p.fireTimer,1.2);
  assert.equal(s.gloveCooldown.plant,expected,id);
  const loaded=restoreSnapshot(makeSnapshot(s));
  assert.equal(loaded.grid[2][2].platform,passenger?null:platform,id);
  assert.equal(loaded.gloveCooldown.plant,expected,id);
 }
});
test('glove places a plant on an empty flowerpot without losing its state or platform',()=>{
 const s=game('pea','flowerpot');s.grid[1][1]=createPlant('pea');s.grid[2][2]=createPlant('flowerpot');
 const p=s.grid[1][1];p.hp=123;p.fireTimer=1.25;
 assert.ok(move(s,1,1,2,2));assert.equal(s.grid[2][2],p);assert.equal(p.platform,'roof');
 assert.equal(p.hp,123);assert.equal(p.fireTimer,1.25);assert.equal(s.gloveCooldown.plant,10);
 const loaded=restoreSnapshot(makeSnapshot(s));assert.equal(loaded.grid[2][2].platform,'roof');
});
test('occupied platform cannot be silently overwritten by unrelated plant or glove',()=>{
 const s=game('pea','cobcannon');const p=createPlant('pea');p.platform='roof';s.grid[2][2]=p;
 const sun=s.sun;assert.equal(plantHere(s,2,2,'cobcannon'),false);assert.equal(s.sun,sun);
 assert.equal(s.grid[2][2],p);const cannon=createPlant('cobcannon');s.grid[1][1]=cannon;
 assert.equal(move(s,1,1,2,2),false);assert.equal(s.grid[1][1],cannon);assert.equal(s.grid[2][2],p);
 assert.equal(s.gloveCooldown.plant,0);
});
test('in-place plant fusion retains inherited platform through legacy snapshot',()=>{
 const s=game('pea');const p=createPlant('pea');p.platform='roof';s.grid[2][2]=p;
 assert.ok(plantHere(s,2,2,'pea'));assert.equal(s.grid[2][2].id,'repeater');
 assert.equal(s.grid[2][2].platform,'roof');assert.equal(restoreSnapshot(makeSnapshot(s)).grid[2][2].platform,'roof');
});
test('charmed zombie glove retains its half cooldown independently',()=>{
 const s=game();spawn(s,1,'normal',BOARD.x+3.5*BOARD.cw);s.zombies[0].charmed=true;
 switchGloveMode(s);assert.ok(gloveAction(s,1,3));assert.ok(gloveAction(s,4,6));
 assert.equal(s.gloveCooldown.zombie,15);assert.equal(s.gloveCooldown.plant,0);
 assert.equal(restoreSnapshot(makeSnapshot(s)).gloveCooldown.zombie,15);
});

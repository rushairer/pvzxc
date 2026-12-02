import test from 'node:test';
import assert from 'node:assert/strict';
import {BOARD,newGame,plantHere,spawn,tick} from '../src/engine.js';
import {DEFAULT_DECK} from '../src/deck.js';
import {getPlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';

function game(...ids){
 const s=newGame([...new Set([...ids,...DEFAULT_DECK])].slice(0,10));
 s.sun=1e6;s.spawnTimer=1e6;s.skyTimer=1e6;return s;
}
function bite(s,row,col){
 spawn(s,row,'normal',BOARD.x+(col+.5)*BOARD.cw);
 const z=s.zombies.at(-1);tick(s,.05);return z;
}
function step(s,n){for(let i=0;i<n;i++)tick(s,.05);}
test('verified garlic base has 300 toughness, redirects on actual body contact and caps bite at 15',()=>{
 const s=game('garlic');
 assert.equal(getPlant('garlic').hp,300);
 assert.ok(plantHere(s,0,2,'garlic'));
 const z=bite(s,0,2);
 assert.equal(s.grid[0][2].hp,285);
 assert.equal(z.row,1);
 assert.equal(z.garlicPoisonLeft||0,0);
});
test('plain pumpkin cover prevents garlic contact and damage reduction until destroyed',()=>{
 const s=game('garlic','pumpkin');
 assert.ok(plantHere(s,0,2,'pumpkin'));
 assert.ok(plantHere(s,0,2,'garlic'));
 const p=s.grid[0][2];const z=bite(s,0,2);
 assert.equal(p.cover,3900);assert.equal(p.hp,300);assert.equal(z.row,0);
 p.cover=50;z.biting=0;tick(s,.05);
 assert.equal(p.cover,0);assert.equal(p.hp,300);assert.equal(z.row,0);
 z.biting=0;tick(s,.05);
 assert.equal(p.hp,285);assert.equal(z.row,1);
});
for(const id of ['garlic-nut','garlic-pumpkin']){
 test(id+' toxic bite gives one garlic point, 10 seconds, and 20 damage/sec; old save compatible',()=>{
  const s=game(id);assert.ok(plantHere(s,0,2,id));
  const p=s.grid[0][2],z=bite(s,0,2);
  assert.equal(p.hp,p.maxHp-15);assert.equal(z.row,1);
  assert.equal(z.garlicLevel,1);assert.equal(z.garlicPoisonLeft,10);
  const hp=z.hp;
  step(s,20);assert.ok(Math.abs(z.hp-(hp-20))<1e-7);
  const snap=makeSnapshot(s),r=restoreSnapshot(snap),rz=r.zombies[0];
  assert.equal(rz.garlicLevel,1);assert.ok(Math.abs(rz.garlicPoisonLeft-9)<1e-7);
  step(r,180);assert.equal(rz.garlicPoisonLeft,0);assert.equal(rz.garlicLevel,0);
  assert.ok(Math.abs(rz.hp-(hp-200))<1e-7);
  const legacy=makeSnapshot(s);delete legacy.state.zombies[0].garlicLevel;delete legacy.state.zombies[0].garlicPoisonLeft;
  const old=restoreSnapshot(legacy).zombies[0];assert.equal(old.garlicLevel,0);assert.equal(old.garlicPoisonLeft,0);
 });
}
test('toxic bite repeats extend the timer and exceed five stacks up to thirty; burn cancels',()=>{
 const s=game('garlic-pumpkin');assert.ok(plantHere(s,0,2,'garlic-pumpkin'));
 const z=bite(s,0,2);z.hp=1e6;
 for(let i=0;i<35;i++){z.row=0;z.y=BOARD.y+.55*BOARD.ch;z.x=BOARD.x+2.5*BOARD.cw;z.biting=0;tick(s,.05);}
 assert.equal(z.garlicLevel,30);assert.ok(z.garlicPoisonLeft>350);
 z.burn=2;tick(s,.05);assert.equal(z.garlicLevel,0);assert.equal(z.garlicPoisonLeft,0);
});

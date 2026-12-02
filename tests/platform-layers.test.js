import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,plantHere,setTool,gloveAction,tick} from '../src/engine.js';
import {DEFAULT_DECK} from '../src/deck.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
function game(...ids){
 const s=newGame([...new Set([...ids,...DEFAULT_DECK])].slice(0,10));
 s.sun=100000;s.skyTimer=1e7;s.spawnTimer=1e7;return s;
}
function dig(s,r,c){setTool(s,'shovel');assert.ok(plantHere(s,r,c,null));}
function move(s,r,c,rr,cc){setTool(s,'glove');assert.ok(gloveAction(s,r,c));return gloveAction(s,rr,cc);}
test('flowerpot and lily pad retain independent damage after planting, saving and digging the passenger',()=>{
 for(const [id,kind] of [['flowerpot','roof'],['lilypad','water']]){
  // Cactus has no existing recipe with either support; pea + lilypad does.
  const s=game(id,'cactus');assert.ok(plantHere(s,1,1,id));
  s.grid[1][1].hp=123;assert.ok(plantHere(s,1,1,'cactus'));
  assert.equal(s.grid[1][1].platformHp,123);assert.equal(s.grid[1][1].hp,300);
  const loaded=restoreSnapshot(makeSnapshot(s));assert.equal(loaded.grid[1][1].platformHp,123);
  dig(loaded,1,1);assert.equal(loaded.grid[1][1].id,id);assert.equal(loaded.grid[1][1].hp,123);
  assert.equal(loaded.grid[1][1].platform,kind);
  dig(loaded,1,1);assert.equal(loaded.grid[1][1],null);
 }
});
test('shovel removes passenger then fitted pumpkin then base, conserving layer HP',()=>{
 const s=game('flowerpot','pumpkin','pea');
 assert.ok(plantHere(s,1,1,'flowerpot'));s.grid[1][1].hp=153;
 assert.ok(plantHere(s,1,1,'pumpkin'));assert.ok(plantHere(s,1,1,'pea'));
 s.grid[1][1].cover=2300;dig(s,1,1);
 assert.equal(s.grid[1][1].id,'pumpkin');assert.equal(s.grid[1][1].hp,2300);
 assert.equal(s.grid[1][1].platformHp,153);
 dig(s,1,1);assert.equal(s.grid[1][1].id,'flowerpot');assert.equal(s.grid[1][1].hp,153);
});
test('instant-use cherry leaves its independent support and surviving pumpkin',()=>{
 const s=game('flowerpot','pumpkin','cherry');
 assert.ok(plantHere(s,1,1,'flowerpot'));s.grid[1][1].hp=95;
 assert.ok(plantHere(s,1,1,'pumpkin'));assert.ok(plantHere(s,1,1,'cherry'));
 for(let i=0;i<24;i++)tick(s,.05);
 assert.equal(s.grid[1][1].id,'pumpkin');assert.equal(s.grid[1][1].platformHp,95);
});
test('glove moves a passenger without moving its base or fitted shell',()=>{
 const s=game('flowerpot','pumpkin','pea');
 assert.ok(plantHere(s,1,1,'flowerpot'));s.grid[1][1].hp=117;
 assert.ok(plantHere(s,1,1,'pea'));assert.ok(plantHere(s,1,1,'pumpkin'));
 const p=s.grid[1][1];p.hp=82;p.cover=2100;p.fireTimer=1.1;
 assert.ok(move(s,1,1,2,2));assert.equal(s.grid[2][2],p);
 assert.equal(p.hp,82);assert.equal(p.fireTimer,1.1);assert.equal(p.platform,null);assert.equal(p.cover,0);
 assert.equal(s.grid[1][1].id,'pumpkin');assert.equal(s.grid[1][1].hp,2100);assert.equal(s.grid[1][1].platformHp,117);
 assert.equal(s.gloveCooldown.plant,10);
});
test('glove fusion preserves destination support and shell, and leaves source support',()=>{
 const s=game('flowerpot','pumpkin','pea');
 assert.ok(plantHere(s,1,1,'flowerpot'));s.grid[1][1].hp=111;assert.ok(plantHere(s,1,1,'pea'));
 s.cooldowns.flowerpot=0;assert.ok(plantHere(s,2,2,'flowerpot'));s.grid[2][2].hp=222;s.cooldowns.pea=0;
 assert.ok(plantHere(s,2,2,'pea'));assert.ok(plantHere(s,2,2,'pumpkin'));s.grid[2][2].cover=1900;
 assert.ok(move(s,1,1,2,2));assert.equal(s.grid[1][1].id,'flowerpot');assert.equal(s.grid[1][1].hp,111);
 const p=s.grid[2][2];assert.equal(p.id,'repeater');assert.equal(p.platform,'roof');assert.equal(p.platformHp,222);assert.equal(p.cover,1900);assert.equal(p.pumpkinShell,true);
 assert.equal(restoreSnapshot(makeSnapshot(s)).grid[2][2].platformHp,222);
});
test('legacy platform flag without independent HP restores default 300, not passenger HP',()=>{
 const s=game('flowerpot','pea');assert.ok(plantHere(s,1,1,'flowerpot'));assert.ok(plantHere(s,1,1,'pea'));
 s.grid[1][1].hp=80;const snapshot=makeSnapshot(s);delete snapshot.state.grid[1][1].platformHp;
 const loaded=restoreSnapshot(snapshot);assert.equal(loaded.grid[1][1].hp,80);assert.equal(loaded.grid[1][1].platformHp,300);
 dig(loaded,1,1);assert.equal(loaded.grid[1][1].hp,300);
});

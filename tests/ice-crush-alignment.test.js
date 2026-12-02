import test from 'node:test';
import assert from 'node:assert/strict';
import {BOARD,newGame,plantHere,spawn,tick,setTool,gloveAction} from '../src/engine.js';
import {DEFAULT_DECK} from '../src/deck.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
const x=c=>BOARD.x+(c+.5)*BOARD.cw;
function game(...ids){
 const s=newGame([...new Set([...ids,...DEFAULT_DECK])].slice(0,10));
 s.sun=1e6;s.spawnTimer=1e7;s.skyTimer=1e7;return s;
}
test('ice vehicle crushes the pumpkin shell without crushing or biting the occupant during the same traversal',()=>{
 const s=game('pumpkin','pea');
 assert.ok(plantHere(s,2,4,'pumpkin'));assert.ok(plantHere(s,2,4,'pea'));
 const p=s.grid[2][4];p.hp=230;
 spawn(s,2,'zomboni',x(4));tick(s,.05);
 assert.equal(s.grid[2][4],p);assert.equal(p.hp,230);assert.equal(p.cover,0);
 assert.equal(p.pumpkinShell,false);
 const restored=restoreSnapshot(makeSnapshot(s));
 for(let i=0;i<20;i++)tick(restored,.05);
 assert.equal(restored.grid[2][4].hp,230);
 spawn(restored,2,'zomboni',x(4));tick(restored,.05);
 assert.equal(restored.grid[2][4],null);
});
test('an unprotected plant is still crushed and ice terrain lasts thirty seconds',()=>{
 const s=game('pea');assert.ok(plantHere(s,2,4,'pea'));
 spawn(s,2,'zomboni',x(4));tick(s,.05);
 assert.equal(s.grid[2][4],null);
 assert.equal(s.iceTrails.length,1);assert.equal(s.iceTrails[0].life,30);
 for(let i=0;i<10;i++)tick(s,.05);
 assert.equal(s.iceTrails.length,1);
 assert.equal(s.iceTrails[0].life,30);
});
test('ice blocks planting and fusion without costs and expires naturally',()=>{
 const s=game('pea','sun');assert.ok(plantHere(s,2,4,'pea'));
 s.cooldowns.pea=0;
 s.iceTrails=[{row:2,x:x(4),life:.01},{row:2,x:x(5),life:20}];
 const sun=s.sun,last=s.lastPlanted;
 assert.equal(plantHere(s,2,4,'sun'),false);
 assert.equal(plantHere(s,2,5,'pea'),false);
 assert.equal(s.sun,sun);assert.equal(s.lastPlanted,last);
 assert.equal(s.cooldowns.pea,0);assert.equal(s.solved.size,0);
 tick(s,.05);
 assert.ok(plantHere(s,2,4,'sun'));
 assert.equal(s.grid[2][4].id,'solar-pea');
});
test('plant glove rejects frozen terrain without moving or starting cooldown',()=>{
 const s=game('pea');assert.ok(plantHere(s,1,1,'pea'));
 s.iceTrails=[{row:2,x:x(4),life:20}];setTool(s,'glove');
 assert.ok(gloveAction(s,1,1));assert.equal(gloveAction(s,2,4),false);
 assert.equal(s.grid[1][1].id,'pea');assert.equal(s.grid[2][4],null);
 assert.equal(s.gloveCooldown.plant,0);assert.ok(s.glovePickup);
 assert.ok(gloveAction(s,2,3));
});
test('base spikeweed and spikerock puncture ice vehicles at a cost of fifty toughness',()=>{
 for(const id of ['spikeweed','spikerock','spikerock-upgrade']){
  const s=game(id);assert.ok(plantHere(s,2,4,id));
  spawn(s,2,'zomboni',x(4));tick(s,.05);
  assert.equal(s.zombies.length,0);assert.equal(s.kills,1);
  assert.equal(s.grid[2][4]?.hp,id==='spikeweed'?undefined:400);
  assert.equal(s.iceTrails.length,0);
 }
});
test('base jalapeno clears only its lane ice and defeats an ice vehicle regardless of remaining HP',()=>{
 const s=game('jalapeno');
 s.iceTrails=[{row:2,x:x(4),life:20},{row:3,x:x(4),life:20}];
 assert.ok(plantHere(s,2,1,'jalapeno'));
 spawn(s,2,'zomboni',x(7));s.zombies[0].hp=5000;s.zombies[0].maxHp=5000;
 for(let i=0;i<13;i++)tick(s,.05);
 assert.equal(s.zombies.length,0);
 assert.deepEqual(s.iceTrails.map(t=>t.row),[3]);
});
test('legacy duplicate ice samples preserve longest lifetime in each legal cell after loading',()=>{
 const s=game('pea');
 s.iceTrails=[{row:2,x:x(4)-10,life:15},{row:2,x:x(4)+10,life:23},{row:3,x:x(4),life:4},{row:8,x:x(4),life:30}];
 const loaded=restoreSnapshot(makeSnapshot(s));
 assert.deepEqual(loaded.iceTrails,[{row:2,x:x(4),life:23},{row:3,x:x(4),life:4}]);
 assert.equal(plantHere(loaded,2,4,'pea'),false);
 assert.ok(plantHere(loaded,2,3,'pea'));
});

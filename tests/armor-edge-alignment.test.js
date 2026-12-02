import test from 'node:test';
import assert from 'node:assert/strict';
import {BOARD,newGame,plantHere,spawn,tick} from '../src/engine.js';
import {DEFAULT_DECK} from '../src/deck.js';
import {getPlant,costFor,recipeFor} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';

function game(...ids){
 const s=newGame([...new Set([...ids,...DEFAULT_DECK])].slice(0,10));
 s.sun=1e6;s.spawnTimer=1e7;s.skyTimer=1e7;
 return s;
}
function bossAttack(s,z){
 z.specialTimer=0;
 const random=Math.random;
 let n=0;
 Math.random=()=>[.45,.9][n++]??.1;
 try{tick(s,.05);}finally{Math.random=random;}
}
test('boss direct attacks deplete pumpkin cover before its occupant and save the remaining cover',()=>{
 const s=game('pumpkin','pea');
 assert.ok(plantHere(s,2,2,'pumpkin'));
 assert.ok(plantHere(s,2,2,'pea'));
 const p=s.grid[2][2];
 spawn(s,2,'zomboss',1450);const z=s.zombies[0];
 bossAttack(s,z);
 assert.equal(p.cover,3780);assert.equal(p.hp,300);
 const loaded=restoreSnapshot(makeSnapshot(s));
 assert.equal(loaded.grid[2][2].cover,3780);
 assert.equal(loaded.grid[2][2].hp,300);
 p.cover=100;bossAttack(s,z);
 assert.equal(p.cover,0);assert.equal(p.hp,300);
 bossAttack(s,z);
 assert.equal(p.hp,80);
 bossAttack(s,z);
 assert.equal(s.grid[2][2],null);
});
test('an already-generated jack explosion can kill the inner plant without erasing its surviving shell',()=>{
 const s=game('pumpkin','pea');
 assert.ok(plantHere(s,2,2,'pumpkin'));
 assert.ok(plantHere(s,2,2,'pea'));
 s.grid[2][2].cover=2700;
 spawn(s,2,'jack',BOARD.x+2.5*BOARD.cw);
 s.zombies[0].specialTimer=0;
 tick(s,.05);
 assert.equal(s.grid[2][2].id,'pumpkin');
 assert.equal(s.grid[2][2].hp,2700);
 assert.equal(restoreSnapshot(makeSnapshot(s)).grid[2][2].hp,2700);
});
test('catapult damage is clamped at zero cover and killed plants do not persist',()=>{
 const s=game('pumpkin','pea');
 assert.ok(plantHere(s,2,2,'pumpkin'));
 assert.ok(plantHere(s,2,2,'pea'));
 const p=s.grid[2][2];p.cover=60;p.hp=100;
 spawn(s,2,'catapult',1400);const z=s.zombies[0];
 z.specialTimer=0;tick(s,.05);
 assert.equal(p.cover,0);assert.equal(p.hp,100);
 z.specialTimer=0;tick(s,.05);
 assert.equal(s.grid[2][2],null);
});
function volley(id,row){
 const s=game(id);
 assert.ok(plantHere(s,row,1,id));
 spawn(s,row,'normal',BOARD.x+4.5*BOARD.cw);
 for(let i=0;i<14;i++)tick(s,.05);
 return s.bullets.map(b=>[b.row,b.damage]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
}
test('threepeater redirects the off-board shot at both edges but not in the middle',()=>{
 assert.deepEqual(volley('threepeater',0),[[0,20],[0,20],[1,20]]);
 assert.deepEqual(volley('threepeater',2),[[1,20],[2,20],[3,20]]);
 assert.deepEqual(volley('threepeater',4),[[3,20],[4,20],[4,20]]);
});
test('verified Fume-spreader data and edge doubling use one strengthened projectile',()=>{
 const id='v10-three-fume',p=getPlant(id);
 assert.equal(recipeFor('threepeater','fume').id,id);
 assert.equal(costFor(id),350);assert.equal(p.hp,300);
 assert.equal(p.cooldown,7.5);assert.equal(p.interval,1.5);
 assert.deepEqual(volley(id,0),[[0,80],[1,40]]);
 assert.deepEqual(volley(id,2),[[1,40],[2,40],[3,40]]);
 assert.deepEqual(volley(id,4),[[3,40],[4,80]]);
});
test('three-line experimental variants without verified edge behavior are not silently upgraded',()=>{
 assert.equal(getPlant('three-special').edgeCompensation,undefined);
 assert.deepEqual(volley('three-special',0),[[0,30],[1,30]]);
});

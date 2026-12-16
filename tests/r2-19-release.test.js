import test from 'node:test';
import assert from 'node:assert/strict';
import {R2_19_RECIPES} from '../src/r2-19-fusion-completion.js';
import {createPlant, getPlant, recipeFor, costFor} from '../src/model.js';
import {newGame, newTravel, plantHere, canPlantHere, boardFor, spawn, tick, setTool, canDropGlove, dropGlove} from '../src/engine.js';
import {makeSnapshot, restoreSnapshot} from '../src/save.js';
import {puffMembers, appendPuff, puffCount} from '../src/r87-dense.js';
import {plantRoute} from '../src/visual-audit.js';
import {R2_19_PUFF_IDS} from '../src/r2-19-puff-art.js';

function pool(...ids){
 const s=newTravel('travel-8',['cattail','travel-cat-squash','travel-magic-cattail',...ids]);
 s.sun=10000;
 s.spawnTimer=s.skyTimer=999;
 return s;
}
function target(s,row,col){
 const B=boardFor(s);
 spawn(s,row,row===2?'duck-bucket':'normal',B.x+(col+.5)*B.cw);
 return Object.assign(s.zombies.at(-1),{hp:10000,maxHp:10000,armor:0,baseSpeed:0,speed:0,attack:0});
}
function advance(s,frames){for(let i=0;i<frames;i++)tick(s,.05);}

test('R2-19 all 11 new recipes and both revised pairs craft on their specified terrain',()=>{
 const pairs=[
  ['tangle','puff','water-seedling',2],['tangle','fume','water-big-mushroom',2],
  ['tangle','threepeater','three-kelp',2],['three-kelp','squash','super-kelp',2],
  ['tangle','spikeweed','spike-kelp',2],['spikeweed','tangle','land-tangle-spike',0],
  ['tangle','cactus','cactus-kelp',2],['tangle','torch','torch-kelp',2],
  ['tangle','potato','tangle-mine',2],['squash','plantern','flowing-squash',0],
  ['garlic','cactus','garlic-cactus',0],['tangle','wall','v6-wall-tangle',2],
  ['potato','tangle','v6-potato-tangle',0]
 ];
 assert.deepEqual(new Set(R2_19_RECIPES.map(p=>p.id)),new Set(pairs.slice(0,11).map(p=>p[2])));
 for(const [a,b,id,row] of pairs){
  const recipe=recipeFor(a,b);
  assert.equal(recipe?.id,id);
  const reverse=pairs.find(([x,y])=>x===b&&y===a);
  assert.equal(recipeFor(b,a)?.id,recipe.ordered?reverse?.[2]:id,id);
  const s=pool(a,b,id);
  if(row===2||b==='tangle'){
   assert.equal(canPlantHere(s,row===2?0:2,1,id),false,id);
   assert.equal(plantHere(s,row===2?0:2,1,id),false,id);
   assert.equal(s.sun,10000);
  }
  assert.ok(plantHere(s,row,1,a),a);
  assert.ok(canPlantHere(s,row,1,b),b);
  assert.equal(s.grid[row][1].id,a);
  assert.ok(plantHere(s,row,1,b),id);
  assert.equal(s.grid[row][1].id,id);
  assert.equal(s.sun,10000-costFor(a)-costFor(b));
  assert.equal(restoreSnapshot(makeSnapshot(s)).grid[row][1].id,id);
 }
});

test('R2-19 super kelp retains charges after a staged fusion and save, while deck rules stay active',()=>{
 const s=pool('tangle','threepeater','squash');
 for(const id of ['tangle','threepeater','squash'])assert.ok(plantHere(s,2,1,id));
 const p=s.grid[2][1];
 assert.equal(p.id,'super-kelp');
 target(s,2,1);
 advance(s,1);
 assert.equal(p.kelpCharges,2);
 const restored=restoreSnapshot(makeSnapshot(s)).grid[2][1];
 assert.equal(restored.kelpCharges,2);
 assert.ok(restored.kelpCooldown>0);
 assert.throws(()=>newTravel('travel-8',['super-kelp']),/旅行卡组无效/);
 assert.throws(()=>pool('glowing-kelp'),/旅行卡组无效/);
 assert.throws(()=>pool('super-kelp','super-kelp'),/旅行卡组无效/);
 assert.throws(()=>pool('super-kelp','tangle','puff','sun','pea','wall','threepeater','potato'),/旅行卡组无效/);
});

test('R2-19 glove uses the same land kelp exception as card placement, with a read-only preview',()=>{
 const s=pool('spikeweed','tangle');
 assert.ok(plantHere(s,0,1,'spikeweed'));
 assert.ok(plantHere(s,2,1,'tangle'));
 setTool(s,'glove');
 const pick={kind:'plant',row:2,col:1,entity:s.grid[2][1],collective:false};
 assert.equal(canDropGlove(s,pick,0,3),false);
 assert.equal(canDropGlove(s,pick,0,1),true);
 assert.equal(s.grid[2][1].id,'tangle');
 assert.ok(dropGlove(s,pick,0,1));
 assert.equal(s.grid[2][1],null);
 assert.equal(s.grid[0][1].id,'land-tangle-spike');
 const z=target(s,0,1);
 advance(s,1);
 assert.equal(z.kelpValue,1);
 assert.equal(z.hp,9980);
});

test('R2-19 three dense puffs fuse together and retain independent HP and ice firing clocks',()=>{
 const s=pool('puff','ice-shroom');
 for(let i=0;i<3;i++){s.cooldowns.puff=0;assert.ok(plantHere(s,0,1,'puff'));}
 const bodies=puffMembers(s.grid[0][1]);
 bodies.forEach((m,i)=>{m.hp=240-i*50;m.fireTimer=.15*i;});
 assert.ok(plantHere(s,0,1,'ice-shroom'));
 const t=restoreSnapshot(makeSnapshot(s)),p=t.grid[0][1];
 assert.equal(p.id,'puff-ice');
 assert.deepEqual(puffMembers(p).map(q=>q.hp),[240,190,140]);
 assert.equal(p.stacks,1);
 target(t,0,7);
 advance(t,1);
 assert.equal(t.bullets.length,1);
 advance(t,6);
 assert.equal(t.bullets.length,3);
 assert.ok(t.bullets.every(b=>b.artPlantId==='puff-ice'&&b.freezeHit>0));
 assert.equal(new Set(t.bullets.map(b=>b.originY)).size,3);
});

test('R2-19 moving one dense variant to a matching tile preserves the chosen body and enforces capacity',()=>{
 const s=newGame(),a=s.grid[0][1]=createPlant('puff-pea'),b=s.grid[0][2]=createPlant('puff-pea');
 appendPuff(a,{hp:145,fireTimer:.45});
 appendPuff(b,{hp:175,fireTimer:.25});
 setTool(s,'glove');
 const pick={kind:'plant',row:0,col:1,entity:a,memberIndex:1,collective:false};
 assert.ok(dropGlove(s,pick,0,2));
 assert.equal(puffCount(a),1);
 assert.deepEqual(puffMembers(b).map(m=>m.hp),[b.maxHp,175,145]);
 assert.equal(puffMembers(b)[2].fireTimer,.45);
 s.gloveCooldown.plant=0;
 assert.equal(canDropGlove(s,{...pick,memberIndex:0},0,2),false);
 assert.equal(s.grid[0][1],a);
});

test('R2-19 dense variants charge normal card prices and survive one lethal bite',()=>{
 const s=newGame(['puff-pea','puff','pea','wall','sun','potato','cherry','chomper','torch','threepeater']);
 s.sun=5000;
 s.spawnTimer=s.skyTimer=999;
 for(let i=0;i<3;i++){s.cooldowns['puff-pea']=0;assert.ok(plantHere(s,0,1,'puff-pea'));}
 assert.equal(s.sun,5000-3*costFor('puff-pea'));
 const p=s.grid[0][1];p.hp=1;
 const z=target(s,0,1);
 z.attack=100;z.biting=0;
 advance(s,1);
 assert.equal(puffCount(s.grid[0][1]),2);
 assert.equal(p.hp,p.maxHp);
});

test('R2-19 legacy stacks migrate, and every dedicated puff portrait is registered',()=>{
 const s=newGame();
 s.grid[0][1]=createPlant('puff');
 const old=makeSnapshot(s);
 old.state.grid[0][1].stacks=3;
 const p=restoreSnapshot(old).grid[0][1];
 assert.equal(p.stacks,1);
 assert.equal(puffCount(p),3);
 assert.ok(R2_19_PUFF_IDS.every(id=>getPlant(id)&&plantRoute(id)==='R2-19 独立矢量'));
});

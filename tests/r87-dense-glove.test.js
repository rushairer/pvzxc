import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,boardFor,spawn,tick,setTool,gloveAction,canDropGlove,dropGlove} from '../src/engine.js';
import {createPlant,getPlant,recipeFor} from '../src/model.js';
import {readFileSync} from 'node:fs';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {appendPuff,puffMembers} from '../src/r87-dense.js';
function field(){const s=newGame();s.spawnTimer=999;s.skyTimer=999;return s;}
function dense(s){const p=s.grid[2][2]=createPlant('puff');appendPuff(p,{hp:150,fireTimer:.35});appendPuff(p,{hp:75,fireTimer:.55});return p;}
const step=(s,n)=>{for(let i=0;i<n;i++)tick(s,.05);};
test('R87 puff members shoot independent 20-damage rounds from distinct positions',()=>{
 const s=field(),p=dense(s),B=boardFor(s);
 p.fireTimer=0;spawn(s,2,'normal',B.x+4.5*B.cw);const z=s.zombies.at(-1);z.speed=0;z.attack=0;
 step(s,1);assert.equal(s.bullets.length,1);step(s,7);assert.equal(s.bullets.length,2);step(s,4);assert.equal(s.bullets.length,3);
 assert.equal(new Set(s.bullets.map(b=>b.originY)).size,3);
 assert.ok(s.bullets.every(b=>b.damage===getPlant('puff').damage));
});
test('R87 each puff HP and firing clock survive the original save format',()=>{
 let s=field(),p=dense(s);p.hp=210;p.fireTimer=1.1;s.gloveCollective=true;
 s=restoreSnapshot(makeSnapshot(s));p=s.grid[2][2];
 assert.equal(s.gloveCollective,true);assert.deepEqual(puffMembers(p).map(q=>q.hp),[210,150,75]);assert.deepEqual(puffMembers(p).map(q=>q.fireTimer),[1.1,.35,.55]);
 const old=makeSnapshot(s);delete old.state.grid[2][2].denseExtras;delete old.state.gloveCollective;
 s=restoreSnapshot(old);assert.equal(s.gloveCollective,false);assert.deepEqual(puffMembers(s.grid[2][2]).map(q=>q.hp),[210,300,300]);
});
test('R87 ordinary glove moves the selected member only and leaves source platform and shell',()=>{
 const s=field(),p=dense(s);p.platform='roof';p.platformHp=180;p.pumpkinShell=true;p.cover=1400;setTool(s,'glove');
 const pickup={kind:'plant',row:2,col:2,entity:p,memberIndex:1,collective:false};const before=JSON.stringify(p);
 assert.ok(canDropGlove(s,pickup,1,1));assert.equal(JSON.stringify(p),before);assert.ok(dropGlove(s,pickup,1,1));
 assert.equal(s.grid[2][2],p);assert.deepEqual(puffMembers(p).map(q=>q.hp),[300,75]);assert.equal(p.platformHp,180);assert.equal(p.cover,1400);
 const moved=s.grid[1][1];assert.equal(moved.stacks,1);assert.equal(moved.hp,150);assert.equal(moved.fireTimer,.35);assert.equal(moved.platform,null);assert.equal(moved.cover,0);
});
test('R87 collective glove moves entire tile with all HP, cooldowns, platform and shell, refusing occupied destinations',()=>{
 const s=field(),p=dense(s);p.platform='roof';p.platformHp=180;p.pumpkinShell=true;p.cover=1400;s.gloveCollective=true;setTool(s,'glove');
 s.grid[1][1]=createPlant('wall');assert.ok(gloveAction(s,2,2));assert.equal(gloveAction(s,1,1),false);assert.equal(s.grid[2][2],p);assert.equal(s.gloveCooldown.plant,0);
 const before=JSON.stringify(p);assert.ok(gloveAction(s,1,2));assert.equal(s.grid[2][2],null);assert.equal(s.grid[1][2],p);assert.equal(JSON.stringify(p),before);
});

test('R2-30 every puff fusion recipe uses Puff-shroom as its actual ingredient',()=>{
 const p=getPlant('frost-gatling-puff'),base=getPlant('v10-ice-gatling');
 assert.equal(base.name,'寒冰机枪射手');
 assert.equal(recipeFor('ice-shroom','gatling-pea').id,'v10-ice-gatling');
 assert.deepEqual(p.inputs,['puff','v10-ice-gatling']);
 assert.equal(recipeFor('puff','v10-ice-gatling').id,'frost-gatling-puff');
 assert.notEqual(recipeFor('ice-shroom','gatling-pea')?.id,'frost-gatling-puff');
});
test('R2-30 dense HP bars follow the same per-body offsets as the visible puff sprites',()=>{
 const source=readFileSync(new URL('../src/render.js',import.meta.url),'utf8');
 assert.match(source,/const members=puffMembers\(p\),offsets=puffOffsets\(members\.length\);/);
 assert.match(source,/members\.forEach\(\(m,index\)=>\{const \[dx,dy\]=offsets\[index\],bx=x\+dx\*plantScale,by=y\+dy\*plantScale\+10;/);
});
test('R2-30 every dense shooter member fires from its own muzzle and keeps its own health',()=>{
 for(const id of ['puff','puff-pea','puff-nut','puff-ice','puff-fume','doom-puff','frost-gatling-puff']){
  const s=field(),p=s.grid[2][2]=createPlant(id),B=boardFor(s);
  assert.ok(appendPuff(p,{hp:170,fireTimer:0}),id);
  assert.ok(appendPuff(p,{hp:90,fireTimer:0}),id);
  for(const m of puffMembers(p))m.fireTimer=0;
  spawn(s,2,'normal',B.x+4.5*B.cw);Object.assign(s.zombies.at(-1),{speed:0,baseSpeed:0,attack:0});
  step(s,1);
  const shots=getPlant(id).shots||1;
  assert.equal(s.bullets.length,shots*3,id+' each body must complete its own volley');
  assert.equal(new Set(s.bullets.map(b=>b.originY)).size,3,id+' each body must have a distinct firing port');
  assert.deepEqual(puffMembers(p).map(m=>m.hp),[p.maxHp,170,90],id+' HP is independent');
 }
});
test('R2-19 small-puff variants separate dense bodies from their firing stacks',()=>{
 for(const id of ['puff-pea','puff-ice','puff-fume','doom-puff','frost-gatling-puff']){
  const p=createPlant(id);p.stacks=1;assert.equal(appendPuff(p,{hp:120,fireTimer:.3}),true);assert.equal(appendPuff(p,{hp:80,fireTimer:.6}),true);
  assert.equal(p.stacks,1,id+' projectile stack field remains independent');assert.equal(p.denseCount,3,id+' dense body count');
  assert.deepEqual(puffMembers(p).map(q=>q.hp),[p.maxHp,120,80]);assert.deepEqual(puffMembers(p).map(q=>q.fireTimer),[.65,.3,.6]);
 }
});

test('R2-19 dense gatling-puff multiplies volleys without changing its shot-count attribute',()=>{
 const s=field(),p=s.grid[2][2]=createPlant('frost-gatling-puff'),B=boardFor(s);
 p.fireTimer=0;appendPuff(p,{hp:120,fireTimer:0});
 spawn(s,2,'normal',B.x+4.5*B.cw);const z=s.zombies.at(-1);z.speed=0;z.attack=0;
 step(s,1);assert.equal(p.denseCount,2);assert.equal(getPlant('frost-gatling-puff').shots,4);
 assert.equal(s.bullets.length,8,'two independently firing members each emit the four-shot burst');
});
test('R2-19 dense variant body count and each member HP survive save and restore',()=>{
 let s=field(),p=s.grid[2][2]=createPlant('puff-ice');appendPuff(p,{hp:110,fireTimer:.3});appendPuff(p,{hp:70,fireTimer:.6});
 s=restoreSnapshot(makeSnapshot(s));p=s.grid[2][2];
 assert.equal(p.stacks,1);assert.equal(p.denseCount,3);assert.deepEqual(puffMembers(p).map(q=>q.hp),[p.maxHp,110,70]);
 assert.deepEqual(puffMembers(p).map(q=>q.fireTimer),[.65,.3,.6]);
});

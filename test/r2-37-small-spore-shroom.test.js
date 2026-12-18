import test from 'node:test';
import assert from 'node:assert/strict';
import {newSandbox,spawn,tick,boardFor} from '../src/engine.js';
import {createPlant,getPlant,recipeFor} from '../src/model.js';
import {appendPuff,isDensePuff,puffCount,puffMembers} from '../src/r87-dense.js';
import {drawPvz2Plant,drawPvz2Round} from '../src/r53-art.js';

function canvas(){
 const ops=[];const gradient=()=>({addColorStop(){}});
 const ctx=new Proxy({globalAlpha:1,save(){ops.push('save')},restore(){ops.push('restore')},createRadialGradient:gradient,createLinearGradient:gradient},{
  get(o,k){return k in o?o[k]:(...args)=>ops.push([k,...args]);},
  set(o,k,v){o[k]=v;return true;}
 });
 return {ctx,ops};
}

test('small spore shroom is a normal spore-shroom + puff fusion',()=>{
 const spec=recipeFor('spore-shroom','puff');
 assert.equal(spec.id,'small-spore-shroom');
 assert.equal(recipeFor('puff','spore-shroom').id,'small-spore-shroom','fusion works in either ingredient order');
 assert.equal(spec.mystery,undefined);
 assert.equal(spec.r53Mode,'small-spore');
 assert.equal(spec.damage,getPlant('spore-shroom').damage);
 assert.equal(spec.interval,getPlant('spore-shroom').interval/2);
 assert.equal(isDensePuff(spec.id),true);
});

test('small spore shroom density keeps up to three separate HP pools and attack clocks',()=>{
 const p=createPlant('small-spore-shroom');
 p.hp=280;p.fireTimer=.2;
 assert.equal(appendPuff(p,{hp:150,fireTimer:.4}),true);
 assert.equal(appendPuff(p,{hp:90,fireTimer:.8}),true);
 assert.equal(puffCount(p),3);
 const members=puffMembers(p);
 assert.deepEqual(members.map(m=>m.hp),[280,150,90]);
 assert.deepEqual(members.map(m=>m.fireTimer),[.2,.4,.8]);
 assert.equal(appendPuff(p),false);
});

test('every dense small spore shroom fires its own spore projectile',()=>{
 const s=newSandbox('lab',{map:'day',deckIds:['small-spore-shroom']});
 const B=boardFor(s),p=createPlant('small-spore-shroom');
 p.fireTimer=0;appendPuff(p,{hp:210,fireTimer:0});appendPuff(p,{hp:120,fireTimer:0});
 s.grid[2][1]=p;
 spawn(s,2,'normal',B.x+4.2*B.cw);
 const target=s.zombies.at(-1);Object.assign(target,{hp:5000,maxHp:5000,speed:0,baseSpeed:0,attack:0});
 tick(s,.05);
 const shots=s.bullets.filter(b=>b.artPlantId==='small-spore-shroom'&&b.visualKind==='spore-shroom-lob');
 assert.equal(shots.length,3,'three dense members must launch three independent spores');
 assert.notEqual(shots[0],shots[1]);
 assert.notEqual(shots[1],shots[2]);
});

test('small spore shroom kills create puff mushrooms, not spore shrooms',()=>{
 const s=newSandbox('lab',{map:'day',deckIds:['small-spore-shroom']});
 const B=boardFor(s),p=createPlant('small-spore-shroom');p.fireTimer=0;s.grid[2][1]=p;
 spawn(s,2,'normal',B.x+4.1*B.cw);
 const target=s.zombies.at(-1);Object.assign(target,{hp:50,maxHp:50,speed:0,baseSpeed:0,attack:0});
 for(let i=0;i<24;i++)tick(s,.05);
 const sprouts=s.grid.flat().filter(q=>q?.id==='puff');
 assert.ok(sprouts.length>=1,'a killed zombie should leave a small puff shroom');
 assert.equal(s.grid.flat().some(q=>q?.id==='spore-shroom'&&q!==p),false);
});

test('small spore shroom and its projectile have dedicated miniature vector artwork',()=>{
 const q=canvas();
 assert.equal(drawPvz2Plant(q.ctx,createPlant('small-spore-shroom'),1,true),true);
 assert.ok(q.ops.length>20);
 const b=canvas();
 assert.equal(drawPvz2Round(b.ctx,{artPlantId:'small-spore-shroom',x:20,y:30},1),true);
 assert.ok(b.ops.length>5);
});

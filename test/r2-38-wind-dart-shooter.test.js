import test from 'node:test';
import assert from 'node:assert/strict';
import {newSandbox,spawn,tick,boardFor} from '../src/engine.js';
import {createPlant,recipeFor,getPlant} from '../src/model.js';
import {drawPvz2Plant,drawPvz2Round} from '../src/r53-art.js';

function canvas(){
 const ops=[];const gradient=()=>({addColorStop(){}});
 const ctx=new Proxy({globalAlpha:1,save(){ops.push('save')},restore(){ops.push('restore')},createRadialGradient:gradient,createLinearGradient:gradient},{
  get(o,k){return k in o?o[k]:(...args)=>ops.push([k,...args]);},
  set(o,k,v){o[k]=v;return true;}
 });
 return {ctx,ops};
}
function setup(map='day'){
 const s=newSandbox('lab',{map,deckIds:['wind-dart-shooter']});
 const B=boardFor(s),p=createPlant('wind-dart-shooter');
 p.fireTimer=0;s.grid[2][1]=p;
 return {s,B,p};
}

test('wind dart shooter is a normal Blover + Boomerang Shooter fusion',()=>{
 const p=recipeFor('blover','boomerang-shooter');
 assert.equal(p.id,'wind-dart-shooter');
 assert.equal(p.mystery,undefined);
 assert.equal(p.windDart,true);
 assert.equal(p.interval,20);
 assert.equal(p.damage,1);
 assert.equal(p.antiAir,true);
});

test('wind dart travels at one tenth pea speed and only damages its own row once per frame',()=>{
 const {s,B,p}=setup();
 const rowTwo=spawn(s,2,'normal',B.x+1.5*B.cw+45),rowOne=spawn(s,1,'normal',B.x+1.5*B.cw+45);
 const same=s.zombies.at(-2),other=s.zombies.at(-1);
 for(const z of [same,other])Object.assign(z,{hp:100,maxHp:100,speed:0,baseSpeed:0,attack:0});
 tick(s,.05);
 const dart=s.bullets.find(b=>b.windDart);
 assert.ok(dart);
 assert.equal(dart.speed,32.5);
 assert.equal(same.hp,99,'overlap causes one point of damage on this frame');
 assert.equal(other.hp,100,'adjacent row is outside the one-row attack lane');
 tick(s,.05);
 assert.equal(same.hp,98,'the projectile deals one additional point on the next overlapping frame');
 assert.equal(other.hp,100);
 assert.equal(p.fireTimer<20,true);
});

test('wind dart blows away balloon zombies in its row',()=>{
 const {s,B}=setup();
 spawn(s,2,'balloon',B.x+1.5*B.cw+45);
 const balloon=s.zombies.at(-1);
 assert.equal(balloon.airborne,true);
 tick(s,.05);
 assert.ok(balloon.hp<=0,'balloon zombie is blown away when the dart contacts it');
});

test('wind dart clears fog while crossing the lawn',()=>{
 const {s,B}=setup('fog');
 spawn(s,2,'normal',B.x+1.5*B.cw+45);
 tick(s,.05);
 assert.ok(s.fogClear>0,'the moving wind dart temporarily clears fog');
});

test('wind dart shooter and its projectile have dedicated vector artwork',()=>{
 const plant=canvas();
 assert.equal(drawPvz2Plant(plant.ctx,createPlant('wind-dart-shooter'),1,true),true);
 assert.ok(plant.ops.length>20);
 const round=canvas();
 assert.equal(drawPvz2Round(round.ctx,{artPlantId:'wind-dart-shooter',x:20,y:30},1),true);
 assert.ok(round.ops.length>5);
});

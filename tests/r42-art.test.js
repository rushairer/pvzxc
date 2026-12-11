import test from 'node:test';
import assert from 'node:assert/strict';
import {createPlant,getPlant} from '../src/model.js';
import {R42_IDS,drawR42Plant,r42Launch,r42Pose} from '../src/r42-art.js';
import {artReference} from '../src/art-audit.js';

function capture(fn){
 const calls=[];let depth=0;
 const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient(){return {addColorStop(...a){calls.push(['stop',...a]);}};}},{
  get(o,k){return k in o?o[k]:(...a)=>calls.push([k,...a]);},
  set(o,k,v){o[k]=v;if(typeof v==='string'||typeof v==='number')calls.push([k,v]);return true;}
 });
 fn(c);assert.equal(depth,0);return JSON.stringify(calls);
}

test('R42 six plants now have dedicated redraws and references',()=>{
 const seen=new Set();
 for(const id of R42_IDS){
  assert.ok(getPlant(id),id);
  assert.ok(artReference(id)?.url,id);
  const p=createPlant(id);p.age=1;
  const before=structuredClone(p);
  const idle=capture(c=>assert.ok(drawR42Plant(c,p,1,true),id));
  assert.deepEqual(p,before,id);
  seen.add(idle);
  p.attackFx=.24;p.hurtFx=.2;
  assert.notEqual(capture(c=>drawR42Plant(c,p,1,true)),idle,id);
 }
 assert.equal(seen.size,R42_IDS.length);
 assert.equal(r42Pose({age:2},0,true).wave,0);
});

test('R42 launch anchors cover single and triple shooters',()=>{
 const B={rows:5,ch:96};
 assert.deepEqual(r42Launch(createPlant('super-cherry'),B,2,2,0,0,100,120,140,150),{});
 const upper=r42Launch(createPlant('three-special'),B,2,1,0,0,100,120,140,150);
 const middle=r42Launch(createPlant('three-special'),B,2,2,0,0,100,120,140,150);
 const lower=r42Launch(createPlant('three-special'),B,2,3,0,0,100,120,140,150);
 assert.notEqual(upper.visualLaunchY,middle.visualLaunchY);
 assert.notEqual(middle.visualLaunchY,lower.visualLaunchY);
});

test('R42 retains R40 cherry art without overpainting',()=>{assert.ok(!R42_IDS.includes('super-cherry'));assert.ok(!R42_IDS.includes('cherry-three'));});

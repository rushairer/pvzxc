import test from 'node:test';
import assert from 'node:assert/strict';
import {TEMP_PLANTS} from '../src/r2-20-temporary.js';
import {temporaryPose,drawTemporary} from '../src/r2-20-temporary-art.js';
import {drawR17Zombie,r17WalkerCacheSize} from '../src/zombie-art-r17.js';

function record(doRecord=true){
 let depth=0;const calls=[];
 const gradient={addColorStop(){}};
 const c=new Proxy({save(){depth++},restore(){depth--;assert.ok(depth>=0)},createRadialGradient(){return gradient},createLinearGradient(){return gradient}},{get(o,k){if(k in o)return o[k];return (...args)=>{for(const a of args)if(typeof a==='number')assert.ok(Number.isFinite(a),String(k));if(doRecord)calls.push([k,...args]);}},set(o,k,v){o[k]=v;return true}});
 return {c,calls,depth:()=>depth};
}
test('eight temporary originals have distinct refined silhouettes, separate leaf motion and unchanged state',()=>{
 const hashes=new Set();
 for(const model of TEMP_PLANTS){
  const p={...model,age:1,attackFx:0,hp:model.hp,maxHp:model.hp};
  const before=structuredClone(p),a=record(),b=record();
  drawTemporary(a.c,p,120,160,1,.25);drawTemporary(b.c,p,120,160,1,.95);
  assert.deepEqual(p,before);assert.equal(a.depth(),0);assert.equal(b.depth(),0);
  assert.notDeepEqual(a.calls,b.calls,model.id);assert.ok(a.calls.length>50,model.id);
  hashes.add(JSON.stringify(a.calls));
 }
 assert.equal(hashes.size,8);
 const reduced=temporaryPose({},0);assert.equal(reduced.idle,0);assert.equal(reduced.leafL,0);assert.equal(reduced.leafR,0);
 const active=temporaryPose({attackFx:.1},.5);assert.equal(active.kick,5);assert.equal(active.shield,1);
});
const small=['pogo','yeti','ducky','duck-cone','duck-bucket','bungee'];
test('detailed special zombie limbs retain armor/accessories and rendering does not mutate state',()=>{
 const distinct=new Set();
 for(const type of small){
  const z={type,anim:.4,x:800,y:400,hp:900,maxHp:1000,armor:500,armorMax:500};
  const before=structuredClone(z),a=record(),b=record(),frozen=record();
  assert.equal(drawR17Zombie(a.c,z),true);
  drawR17Zombie(b.c,{...z,anim:.9,biteFx:.17});
  drawR17Zombie(frozen.c,{...z,frozen:1});
  for(const r of [a,b,frozen])assert.equal(r.depth(),0);
  assert.notDeepEqual(a.calls,b.calls,type);assert.notDeepEqual(a.calls,frozen.calls,type);assert.deepEqual(z,before);
  distinct.add(JSON.stringify(a.calls));
 }
 assert.equal(distinct.size,6);
});
test('3x body sprite cache reuses idle/attack frames and remains bounded',()=>{
 const original=globalThis.document;let created=0;const canvases=[];
 globalThis.document={createElement(tag){assert.equal(tag,'canvas');created++;const obj={getContext:()=>record(false).c};canvases.push(obj);return obj;}};
 try{
  const target=record(false).c,z={type:'pogo',anim:.3,x:800,hp:100,maxHp:100};
  drawR17Zombie(target,z);const a=created;drawR17Zombie(target,z);assert.equal(created,a);
  assert.ok(canvases.every(c=>c.width===132*3&&c.height===196*3));
  for(let i=0;i<125;i++)for(const type of small)drawR17Zombie(target,{...z,type,anim:i*.1,biteFx:(i%5)*.07,eating:i%5===0});
  assert.ok(r17WalkerCacheSize()>0&&r17WalkerCacheSize()<=64);
 }finally{if(original===undefined)delete globalThis.document;else globalThis.document=original;}
});

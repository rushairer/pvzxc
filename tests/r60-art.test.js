import test from 'node:test';
import assert from 'node:assert/strict';
import {drawR55Plant,drawR55Round} from '../src/r55-art.js';
import {drawR52Plant} from '../src/r52-art.js';
import {drawPvz2Plant} from '../src/r53-art.js';
import {TRAVEL_SUBTYPE_IDS} from '../src/r52-data.js';
import {PVZ2_IDS} from '../src/r53-plants.js';
import {createPlant} from '../src/model.js';
function capture(draw){
 const ops=[];let depth=0;
 const record=(k,args)=>{for(const v of args)if(typeof v==='number')assert.ok(Number.isFinite(v),k+' finite');ops.push([k,...args]);};
 const c=new Proxy({globalAlpha:1},{get(o,k){if(k in o)return o[k];if(k==='createRadialGradient')return (...args)=>{record(k,args);return {addColorStop:(...v)=>record('stop',v)};};return (...args)=>{if(k==='save')depth++;if(k==='restore')assert.ok(--depth>=0);record(k,args);};},set(o,k,v){if(typeof v==='number')assert.ok(Number.isFinite(v),String(k));if(v===null)assert.fail('null canvas style');if(typeof v==='string')record(String(k),[v]);o[k]=v;return true;}});
 assert.equal(draw(c),true);assert.equal(depth,0);return JSON.stringify(ops);
}
const draw=(c,p,t,r)=>drawPvz2Plant(c,p,t,r)||drawR52Plant(c,p,t,r)||drawR55Plant(c,p,t,r);
test('R60 18 independent art paths remain finite, balanced and nonmutating',()=>{
 const ids=[...TRAVEL_SUBTYPE_IDS,...PVZ2_IDS];assert.equal(new Set(ids).size,18);const signatures=new Set();
 for(const id of ids){const p=createPlant(id);p.age=2;p.attackFx=0;const before=structuredClone(p);
 const idle=capture(c=>draw(c,p,0,true));assert.deepEqual(p,before,id);signatures.add(idle);
 const active={...p,attackFx:.22,squashWindup:.45,r52Focus:true,r53Powered:true,shotsFired:2};
 const snapshot=structuredClone(active);const moving=capture(c=>draw(c,active,2.1,false));assert.deepEqual(active,snapshot,id);
 assert.notEqual(moving,idle,id+' active pose');
 }assert.equal(signatures.size,18);
});
test('R60 subtype projectiles have different structures without modifying projectile data',()=>{
 const a={artPlantId:'travel-sun-gatling',x:100,y:100},b={...a,artPlantId:'travel-flying-phoenix'};
 const original=structuredClone(a);assert.notEqual(capture(c=>drawR55Round(c,a)),capture(c=>drawR55Round(c,b)));assert.deepEqual(a,original);
});

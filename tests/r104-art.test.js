import test from 'node:test';
import assert from 'node:assert/strict';
import {getPlant,createPlant} from '../src/model.js';
import {R104_IDS,R104_HEADS,drawR104Plant,r104Pose,r104CacheSize} from '../src/r104-fivepeater-art.js';
function record(){let depth=0;const calls=[];const grad=()=>({addColorStop(...a){calls.push(['stop',...a]);}});const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient:grad,createLinearGradient:grad},{get(o,k){return k in o?o[k]:(...a)=>calls.push([k,...a]);},set(o,k,v){calls.push([k,v]);o[k]=v;return true;}});return {c,calls,depth:()=>depth};}
test('R104 five connected head anchors and only five intended original plant IDs',()=>{
 assert.equal(R104_HEADS.length,5);assert.equal(new Set(R104_HEADS.map(q=>q[0])).size,5);
 assert.equal(R104_HEADS[2][1],-105);assert.equal(drawR104Plant(null,createPlant('pea')),false);
 assert.deepEqual(R104_IDS.map(id=>getPlant(id).id),R104_IDS);
});
test('R104 independent detailed vector portraits, recoil and spike-charge poses do not mutate the game',()=>{
 const fingerprints=new Set();
 for(const id of R104_IDS){const p=createPlant(id);p.age=0;const before=structuredClone(p),r=record();assert.ok(drawR104Plant(r.c,p));assert.deepEqual(p,before);assert.equal(r.depth(),0);assert.ok(r.calls.length>80);fingerprints.add(JSON.stringify(r.calls));
 const active={...p,attackFx:.24,spikeChargeTotal:800},r2=record();drawR104Plant(r2.c,active);assert.notDeepEqual(r.calls,r2.calls);assert.equal(r2.depth(),0);}
 assert.equal(fingerprints.size,5);assert.equal(r104CacheSize(),0);
 assert.equal(r104Pose({attackFx:.24,age:1},0,true).attack,0);assert.equal(r104Pose({attackFx:.24,sleeping:true},0,false).attack,0);
 assert.equal(r104Pose({id:'cherry-emperor-spike',spikeChargeTotal:800}).charge,3);
});

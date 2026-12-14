import test from 'node:test';import assert from 'node:assert/strict';
import {createPlant,getPlant} from '../src/model.js';
import {PLANT_ATLAS_IDS,STARTER_ART_IDS} from '../src/plant-sprites.js';
import {R2_2_IDS,isR2_2Art,drawR2_2Plant,r2_2Pose,r2_2CacheSize} from '../src/r2-2-classic-art.js';
import {artStatus} from '../src/art-audit.js';
import {paintPlant} from '../src/render.js';
function record(){let depth=0;const calls=[];const grad=()=>({addColorStop(...x){calls.push(['stop',...x]);}});const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient:grad,createLinearGradient:grad},{get(o,k){return k in o?o[k]:(...x)=>calls.push([k,...x]);},set(o,k,v){o[k]=v;calls.push([k,v]);return true;}});return {c,calls,depth:()=>depth};}
test('R2-2 exactly six legacy atlas plants, no existing starter or previously upgraded plant is intercepted',()=>{
 assert.deepEqual(R2_2_IDS,['lilypad','seashroom','plantern','coffeebean','imitater','cobcannon']);
 assert.ok(R2_2_IDS.every(id=>PLANT_ATLAS_IDS.includes(id)&&getPlant(id)&&artStatus(id)==='dedicated'));
 for(const id of [...STARTER_ART_IDS,'snowpea','cabbage','melon','kernel','flowerpot','umbrella','goldmagnet','puff','fume','scaredy','fivepeater']){assert.equal(isR2_2Art(id),false);assert.equal(drawR2_2Plant(null,{id}),false);}
});
test('R2-2 six distinct visual paths, state-driven animation and no model mutation',()=>{
 const seen=new Set();
 for(const id of R2_2_IDS){const p=createPlant(id);p.age=0;const before=structuredClone(p),a=record();assert.ok(drawR2_2Plant(a.c,p));assert.deepEqual(p,before);assert.equal(a.depth(),0);assert.ok(a.calls.length>30);seen.add(JSON.stringify(a.calls));const b=record();drawR2_2Plant(b.c,{...p,age:.6,attackFx:.3,hp:p.maxHp*.25,cannonTimer:.2});assert.notDeepEqual(a.calls,b.calls,id);assert.equal(b.depth(),0);const prod=record();paintPlant(prod.c,p,100,150,1,0);assert.equal(prod.depth(),0);assert.deepEqual(p,before);}
 assert.equal(seen.size,6);assert.equal(r2_2CacheSize(),0);assert.equal(r2_2Pose({age:1,attackFx:.3},0,true).attack,0);
});

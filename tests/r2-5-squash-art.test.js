import test from 'node:test';
import assert from 'node:assert/strict';
import {R2_3_SQUASH_IDS} from '../src/r2-3-art.js';
import {R2_5_SQUASH_IDS,isR2_5SquashArt,drawR2_5SquashPlant,r2_5SquashCacheSize} from '../src/r2-5-squash-art.js';
import {createPlant,getPlant} from '../src/model.js';
import {paintPlant} from '../src/render.js';
function record(){let depth=0;const calls=[];const gradient=()=>({addColorStop(...v){calls.push(['stop',...v]);}});const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient:gradient,createLinearGradient:gradient},{get(o,k){return k in o?o[k]:(...v)=>calls.push([k,...v]);},set(o,k,v){o[k]=v;if(typeof v==='string')calls.push([k,v]);return true;}});return {c,calls,depth:()=>depth};}
test('R2-5 redraws exactly the existing 27 squash-family IDs and every ID resolves in the model',()=>{
 assert.deepEqual(R2_5_SQUASH_IDS,R2_3_SQUASH_IDS);assert.equal(R2_5_SQUASH_IDS.length,27);
 for(const id of R2_5_SQUASH_IDS){assert.ok(getPlant(id),id);assert.equal(isR2_5SquashArt(id),true,id);}
 assert.equal(isR2_5SquashArt('cherry-emperor-squash'),false);assert.equal(isR2_5SquashArt('pea'),false);
});
test('all 27 production vector portraits are distinct, balanced and never mutate plant state',()=>{
 const signatures=new Set();
 for(const id of R2_5_SQUASH_IDS){const p=createPlant(id),r=record(),before=structuredClone(p);assert.equal(drawR2_5SquashPlant(r.c,p),true,id);assert.equal(r.depth(),0,id);assert.deepEqual(p,before,id);assert.ok(r.calls.length>45,id);signatures.add(JSON.stringify(r.calls));}
 assert.equal(signatures.size,R2_5_SQUASH_IDS.length,'each squash fusion must have its own silhouette and details');
});
test('wind-up, impact, damage and production paintPlant dispatch change only artwork',()=>{
 const p=createPlant('v10-three-squash'),before=structuredClone(p),a=record(),b=record(),c=record();
 assert.ok(drawR2_5SquashPlant(a.c,p));assert.ok(drawR2_5SquashPlant(b.c,{...p,squashWindup:.55,attackFx:.24,age:.7}));assert.ok(drawR2_5SquashPlant(c.c,{...p,hp:p.maxHp*.2,hurtFx:.24,age:1.1}));
 assert.notDeepEqual(a.calls,b.calls);assert.notDeepEqual(a.calls,c.calls);assert.deepEqual(p,before);
 const live=record();paintPlant(live.c,p,80,145,.94,.7);assert.equal(live.depth(),0);assert.ok(live.calls.length>45);assert.deepEqual(p,before);
});
test('R2-5 artwork cache remains bounded',()=>{assert.ok(r2_5SquashCacheSize()<=40);});

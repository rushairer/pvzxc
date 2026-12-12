import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createPlant,getPlant} from '../src/model.js';
import {drawR14Plant,R14_ART_IDS,R14_REFERENCE,r14Pose} from '../src/plant-art-r14.js';
import {R74_IDS} from '../src/r74-base-art.js';
import {R75_IDS} from '../src/r75-fusion-art.js';
import {R15_IDS} from '../src/plant-art-r15.js';
import {PVZ2_IDS} from '../src/r53-plants.js';
import {artCounts,artStatus,artReference} from '../src/art-audit.js';
function record(){
 let depth=0;const calls=[];
 const c=new Proxy({save(){depth++;},restore(){depth--;assert.ok(depth>=0);},
 createRadialGradient(){return {addColorStop(...a){calls.push(['radial',...a]);}}},createLinearGradient(){return {addColorStop(...a){calls.push(['linear',...a]);}}},drawImage(){assert.fail('do not use copied sprites in this path');}},{get(o,k){return k in o?o[k]:(...a)=>calls.push([k,...a]);},set(o,k,v){o[k]=v;if(typeof v==='string')calls.push([k,v]);return true;}});
 return {c,calls,depth:()=>depth};
}
test('visual reference batch is registered, explicit, and structurally distinct except ice alias',()=>{
 const seen=new Map();
 for(const id of R14_ART_IDS){assert.ok(getPlant(id),id);const a=record();const p=createPlant(id);p.age=22;assert.ok(drawR14Plant(a.c,p));assert.equal(a.depth(),0);assert.ok(a.calls.length>30,id);seen.set(id,JSON.stringify(a.calls));assert.equal(artStatus(id),[...R74_IDS,...R75_IDS,...R15_IDS,...PVZ2_IDS].includes(id)?'redrawn':'dedicated');assert.ok(artReference(id).url.startsWith('https://'));}
 assert.equal(seen.get('snowpea'),seen.get('ice-pea'));seen.delete('snowpea');assert.equal(new Set(seen.values()).size,R14_ART_IDS.length-1);
 assert.ok(artCounts().dedicated+artCounts().redrawn>=R14_ART_IDS.length);
 assert.equal(drawR14Plant(record().c,{id:'no-such-id'}),false);
});
test('walnut breakage and shooter recoil change real geometry',()=>{
 const p=createPlant('pea-nut'),a=record(),b=record(),d=record();
 drawR14Plant(a.c,p);drawR14Plant(b.c,{...p,hp:p.maxHp*.25});
 assert.ok(b.calls.filter(x=>x[0]==='stroke').length>a.calls.filter(x=>x[0]==='stroke').length);
 drawR14Plant(d.c,{...p,attackFx:.24});assert.notDeepEqual(a.calls,d.calls);assert.equal(r14Pose({...p,attackFx:.24},0,true).recoil,0);
});
test('pea-puff density shows each actual mushroom and solar head is gold',()=>{
 const a=record(),b=record(),p=createPlant('puff-pea');drawR14Plant(a.c,p);drawR14Plant(b.c,{...p,stacks:3});assert.ok(b.calls.length>=a.calls.length*2.9);assert.equal(b.depth(),0);
 const s=record();drawR14Plant(s.c,createPlant('solar-pea'));assert.ok(s.calls.some(x=>x[0]==='radial'&&x[2]==='#fff6a0'));
});
test('real renderer prefers R14 specific art, no gameplay assets copied',()=>{
 const src=readFileSync(new URL('../src/render.js',import.meta.url),'utf8');
 assert.ok(src.includes('drawR14Plant(c,p,time,prefersReducedMotion)||drawReferenceFusion'));
 assert.ok(!src.includes('drawFusionSpriteParts(c,p,time)'));
});

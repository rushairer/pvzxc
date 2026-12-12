import {PVZ2_IDS} from '../src/r53-plants.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createPlant,getPlant} from '../src/model.js';
import {drawR13Plant,R13_ART_IDS,visibleMushroomCount,isR13DensePlant,r13Pose} from '../src/plant-art-r13.js';
import {ART_ROSTER,artCounts,artStatus} from '../src/art-audit.js';
function record(){
 const calls=[];let depth=0;
 const c=new Proxy({save(){depth++},restore(){depth--;assert.ok(depth>=0);},createRadialGradient(){return {addColorStop(...args){calls.push(['gradient',...args]);}}},drawImage(){assert.fail('no ingredient raster in procedural art');}},{get(o,k){return k in o?o[k]:(...args)=>calls.push([k,...args]);},set(o,k,v){o[k]=v;if(typeof v==='string')calls.push(['property',k,v]);return true;}});
 return {c,calls,depth:()=>depth};
}
test('R13 explicit IDs resolve and have separate nonempty drawings',()=>{
 const results=new Map();
 for(const id of R13_ART_IDS){assert.ok(getPlant(id),id);const r=record();const p=createPlant(id);p.age=22;assert.ok(drawR13Plant(r.c,p));assert.equal(r.depth(),0);assert.ok(r.calls.length>20,id);results.set(id,JSON.stringify(r.calls));}
 // sunshroom-base is the classic compatibility ID for the same visual
 // species as the Fusion sun-shroom. The alias must match; no other pair may.
 assert.equal(results.get('sunshroom-base'),results.get('sun-shroom'));
 results.delete('sunshroom-base');assert.equal(new Set(results.values()).size,R13_ART_IDS.length-1);
 const r=record();assert.equal(drawR13Plant(r.c,{id:'unknown'}),false);assert.equal(r.calls.length,0);
});
test('dense mushrooms display actual individual count and retain distinct attack motion',()=>{
 for(const id of R13_ART_IDS.filter(isR13DensePlant)){
  const p=createPlant(id),one=record(),three=record();
  assert.ok(drawR13Plant(one.c,p));p.stacks=3;assert.equal(visibleMushroomCount(p),3);assert.ok(drawR13Plant(three.c,p));assert.equal(three.depth(),0);assert.ok(three.calls.length>=one.calls.length*2.9);
 }
 assert.equal(visibleMushroomCount({id:'wall',stacks:3}),1);
 assert.ok(r13Pose({attackFx:.24}).kick>r13Pose({attackFx:0}).kick);
});
test('coverage audit lists every current plant without asserting similarity',()=>{
 assert.equal(ART_ROSTER.length,483+PVZ2_IDS.length);assert.equal(new Set(ART_ROSTER.map(p=>p.id)).size,483+PVZ2_IDS.length);
 const counts=artCounts();assert.equal(Object.values(counts).reduce((a,b)=>a+b,0),483+PVZ2_IDS.length);
 assert.ok(counts.redrawn>0);assert.ok(counts.fallback>0);
 assert.equal(artStatus('endoflame'),'dedicated');
});
test('shared battle rendering is used by the gallery and no ingredient branches return',()=>{
 const source=readFileSync(new URL('../src/render.js',import.meta.url),'utf8');
 const gallery=readFileSync(new URL('../src/art-gallery.js',import.meta.url),'utf8');
 assert.ok(source.includes('drawR13Plant(c,p,time,prefersReducedMotion)'));
 assert.ok(source.includes('!isR13DensePlant(p.id)'));
 assert.ok(!source.includes('drawFusionSpriteParts(c,p,time)'));
 assert.ok(gallery.includes('paintPlant(c,p,80,145'));
});

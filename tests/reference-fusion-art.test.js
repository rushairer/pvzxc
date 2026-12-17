import test from 'node:test';
import assert from 'node:assert/strict';
import {REFERENCE_FUSION_IDS,drawReferenceFusion,drawArticulatedBase} from '../src/reference-fusion-art.js';
import {createPlant,recipeFor} from '../src/model.js';
import {readFileSync} from 'node:fs';
function recording(){
 const calls=[];let depth=0;
 const methods=['beginPath','closePath','ellipse','fill','stroke','moveTo','lineTo','quadraticCurveTo','bezierCurveTo','translate','scale','rotate'];
 const c=Object.fromEntries(methods.map(k=>[k,(...a)=>calls.push([k,...a])]));
 c.save=()=>{depth++;};c.restore=()=>{depth--;assert.ok(depth>=0);};
 c.createRadialGradient=()=>({addColorStop(){}});
 c.drawImage=()=>assert.fail('reference drawing must not use a raster asset');
 return {c,calls,depth:()=>depth};
}
test('known fusion IDs have independent asset-free vector drawings',()=>{
 const shapes=[];
 for(const id of REFERENCE_FUSION_IDS){
  const r=recording();assert.equal(drawReferenceFusion(r.c,createPlant(id),1),true);
  assert.equal(r.depth(),0);assert.ok(r.calls.length>30);shapes.push(JSON.stringify(r.calls));
 }
 assert.equal(new Set(shapes).size,REFERENCE_FUSION_IDS.length);
});
test('only exact IDs select the new art; unrelated plants retain fallback',()=>{
 const r=recording();assert.equal(drawReferenceFusion(r.c,createPlant('pea')),false);
 assert.equal(drawReferenceFusion(r.c,{id:'unknown',icon:'pea-sun'}),false);
 assert.equal(r.calls.length,0);
});
test('nut silhouette acquires additional crack strokes at each damage threshold',()=>{
 const p=createPlant('pea-nut');
 const count=hp=>{p.hp=hp;const r=recording();drawReferenceFusion(r.c,p);return r.calls.filter(x=>x[0]==='stroke').length;};
 assert.ok(count(2000)>count(4000));assert.ok(count(1000)>count(2000));
});
test('recipe identity selects the same visual for direct and fused plants',()=>{
 for(const [a,b,id] of [['pea','sun','solar-pea'],['pea','wall','pea-nut'],['sun','sun','twin-sun'],['melon','kernel','melon-kernel']]){
  const spec=recipeFor(a,b);assert.equal(spec.id,id);
  const a1=recording(),a2=recording();
  drawReferenceFusion(a1.c,createPlant(id));drawReferenceFusion(a2.c,createPlant(spec,[a,b]));
  assert.deepEqual(a1.calls,a2.calls);
 }
});
test('shared paint path prioritizes dedicated art, Fusion base atlas and suppresses overlays',()=>{
 const source=readFileSync(new URL('../src/render.js',import.meta.url),'utf8');
 assert.ok(source.includes('const dedicated=drawR86FusionPlant(c,p,time,prefersReducedMotion)||drawR84Plant(c,p,time,prefersReducedMotion)||drawPvz2Plant(c,p,time,prefersReducedMotion)||(PLANT_ATLAS_IDS.includes(p.id)&&(drawStarterPlant(c,p,time,prefersReducedMotion)||drawPlantSprite(c,p,time,prefersReducedMotion)))||drawR52Plant(c,p,time,prefersReducedMotion)||drawR51Plant(c,p,time,prefersReducedMotion)||drawR48Plant(c,p,time,prefersReducedMotion)||drawR47Plant(c,p,time,prefersReducedMotion)||drawR46Plant(c,p,time,prefersReducedMotion)||drawR45Plant(c,p,time,prefersReducedMotion)||drawR44Plant(c,p,time,prefersReducedMotion)||drawR43Plant(c,p,time,prefersReducedMotion)||drawR42Plant(c,p,time,prefersReducedMotion)||drawR41Plant(c,p,time,prefersReducedMotion)||drawR40Plant(c,p,time,prefersReducedMotion)||drawR39Plant(c,p,time,prefersReducedMotion)||drawR38Plant(c,p,time,prefersReducedMotion)||drawR37Plant(c,p,time,prefersReducedMotion)||drawR36Plant(c,p,time,prefersReducedMotion)||drawR31Plant(c,p,time,prefersReducedMotion)||drawR35Plant(c,p,time,prefersReducedMotion)||drawR29Plant(c,p,time,prefersReducedMotion)||drawR27Plant(c,p,time,prefersReducedMotion)||drawR20Plant(c,p,time,prefersReducedMotion)||drawR19Plant(c,p,time,prefersReducedMotion)||drawStarterPlant(c,p,time,prefersReducedMotion)||drawDoomGatling(c,p,time,prefersReducedMotion)||drawR15Plant(c,p,time,prefersReducedMotion)||drawR14Plant(c,p,time,prefersReducedMotion)||drawReferenceFusion(c,p,time)||drawR13Plant'));
 assert.ok(!source.includes('drawFusionSpriteParts(c,p,time)'));
 assert.ok(!source.includes("text(c,'近似'"));
});

test('base sunflower and peashooter render independent vectors without changing fusion dispatch',()=>{
 const a=recording(),b=recording(),c=recording();
 assert.ok(drawArticulatedBase(a.c,createPlant('sun'),1));
 assert.ok(drawArticulatedBase(b.c,createPlant('pea'),1));
 assert.ok(drawArticulatedBase(c.c,{...createPlant('pea'),attackFx:.24},1));
 assert.equal(a.depth(),0);assert.equal(b.depth(),0);assert.equal(c.depth(),0);
 assert.notDeepEqual(a.calls,b.calls);assert.notDeepEqual(b.calls,c.calls);
 assert.equal(drawArticulatedBase(a.c,createPlant('wall')),false);
});

test('starter uses the existing HD atlas with organ articulation before fallback',()=>{
 const source=readFileSync(new URL('../src/render.js',import.meta.url),'utf8');
 assert.ok(source.includes('drawStarterPlant(c,p,time,prefersReducedMotion)||drawDoomGatling'));
 assert.match(source,/articulatedBase&&\(drawPlantSprite\(c,p,time,prefersReducedMotion\)\|\|drawArticulatedBase\(c,p,time,prefersReducedMotion\)\)/);
});

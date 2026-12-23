import {isMagneticSeriesArt} from '../src/r2-114-magnetic-art.js';
import {isRecentArt} from '../src/r2-113-recent-art.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {SEEDS,RECIPES,createPlant} from '../src/model.js';
import {PLANT_ATLAS_IDS,resolvePlantRoots,resolvePlantSpriteId,plantTileRect} from '../src/plant-sprites.js';
import {R2_3_RECIPES} from '../src/r2-3-combat.js';
import {R110_ART_IDS} from '../src/r2-110-sniper-art.js';
import {R2_116_IDS,isR2_116Art} from '../src/r2-116-art.js';
import {R2_119_RECIPE_IDS} from '../src/r2-119-shadow-family.js';
const R2_3_RECIPE_IDS=new Set([...R2_3_RECIPES.map(p=>p.id),'full-line-cannon','small-spore-shroom']);
const R110_RECIPE_IDS=new Set(R110_ART_IDS.filter(id=>RECIPES.some(p=>p.id===id)));
const R2_116_RECIPE_IDS=new Set(R2_116_IDS.filter(id=>RECIPES.some(p=>p.id===id)));
const R2_119_RECIPE_IDS_SET=new Set(R2_119_RECIPE_IDS);

test('49 atlas-backed seed plants have distinct raster tiles; gardener flower uses dedicated art',()=>{
 assert.equal(SEEDS.length,50);
 assert.equal(PLANT_ATLAS_IDS.length,49);
 assert.deepEqual(PLANT_ATLAS_IDS,SEEDS.filter(x=>x.id!=='gardener-flower').map(x=>x.id));
 assert.equal(new Set(PLANT_ATLAS_IDS).size,49);
 assert.equal(new Set(PLANT_ATLAS_IDS.map(id=>plantTileRect(id).join(','))).size,49);
 for(const item of SEEDS)if(!isR2_116Art(item.id))assert.equal(resolvePlantSpriteId(item),item.id,item.name);
});
test('all non-R2-3 fusions resolve their source materials into atlas art',()=>{
 assert.equal(RECIPES.length,529);
 assert.equal(RECIPES.filter(p=>!isRecentArt(p.id)&&!isMagneticSeriesArt(p.id)).length-R2_3_RECIPE_IDS.size-R110_RECIPE_IDS.size-R2_116_RECIPE_IDS.size-R2_119_RECIPE_IDS_SET.size,487);
 for(const spec of RECIPES.filter(p=>!R2_3_RECIPE_IDS.has(p.id)&&!R110_RECIPE_IDS.has(p.id)&&!R2_116_RECIPE_IDS.has(p.id)&&!R2_119_RECIPE_IDS_SET.has(p.id)&&!isRecentArt(p.id)&&!isMagneticSeriesArt(p.id))){
  if(['full-line-cannon','wind-dart-shooter','boomerang-umbrella','melon-dart','ultimate-dart-emperor','long-boomerang-shooter','ultimate-melon-dart','super-gatling'].includes(spec.id))continue;
  const roots=resolvePlantRoots(spec);
  assert.ok(roots.length>=2,'no fusion material for '+spec.id);
  assert.ok(PLANT_ATLAS_IDS.includes(resolvePlantSpriteId(spec)),'no image for '+spec.id);
  assert.ok(roots.every(id=>PLANT_ATLAS_IDS.includes(id)),'unknown leaf '+spec.id);
  const p=createPlant(spec,spec.inputs);
  assert.equal(resolvePlantSpriteId(p),roots[0]);
 }
});
test('the committed 7×7 WebP atlas is complete',async()=>{
 const bytes=await readFile(new URL('../assets/plants-49.webp',import.meta.url));
 assert.equal(bytes.toString('ascii',0,4),'RIFF');
 assert.equal(bytes.toString('ascii',8,12),'WEBP');
 assert.ok(bytes.length>200000&&bytes.length<1500000);
});
test('sprites and fusion branches draw correctly with an image-loaded canvas',async()=>{
 const old=globalThis.Image;
 class MockImage{
  naturalWidth=1792; naturalHeight=1792;
  set src(value){this.url=value;this.onload?.();}
 }
 globalThis.Image=MockImage;
 try{
  const sprites=await import('../src/plant-sprites.js?test=loaded');
  assert.ok(sprites.isPlantAtlasReady());
  const drawCalls=[];
  const c={
   save(){},restore(){},beginPath(){},moveTo(){},bezierCurveTo(){},
   stroke(){},ellipse(){},fill(){},arc(){},
   drawImage(...args){drawCalls.push(args);}
  };
  for(const spec of SEEDS)if(!isR2_116Art(spec.id))assert.equal(sprites.drawPlantSprite(c,spec,1.1),true,spec.id);
  for(const spec of RECIPES){
   if(R2_3_RECIPE_IDS.has(spec.id)||R110_RECIPE_IDS.has(spec.id)||R2_116_RECIPE_IDS.has(spec.id)||R2_119_RECIPE_IDS_SET.has(spec.id)||['wind-dart-shooter','boomerang-umbrella','melon-dart','ultimate-dart-emperor','long-boomerang-shooter','ultimate-melon-dart','super-gatling'].includes(spec.id))continue;
   const p=createPlant(spec,spec.inputs);
   assert.equal(sprites.drawPlantSprite(c,p,1),true,spec.id);
   assert.equal(sprites.drawFusionSpriteParts(c,p,1),true,spec.id);
  }
  assert.ok(drawCalls.length>PLANT_ATLAS_IDS.length+(RECIPES.length-R2_3_RECIPE_IDS.size-R110_RECIPE_IDS.size-R2_116_RECIPE_IDS.size-R2_119_RECIPE_IDS_SET.size)*2);
  assert.ok(drawCalls.every(x=>x.length===9),'all drawImage calls need tile cropping');
 }finally{if(old===undefined)delete globalThis.Image;else globalThis.Image=old;}
});
test('missing sprite file gracefully preserves original procedural fallback',async()=>{
 const old=globalThis.Image;
 class MockFailure{set src(value){this.onerror?.();}}
 globalThis.Image=MockFailure;
 try{
  const sprites=await import('../src/plant-sprites.js?test=failed');
  assert.equal(sprites.isPlantAtlasReady(),false);
  assert.equal(sprites.drawPlantSprite({save(){},restore(){}},SEEDS[0]),false);
  assert.equal(sprites.drawFusionSpriteParts({},RECIPES[0]),false);
 }finally{if(old===undefined)delete globalThis.Image;else globalThis.Image=old;}
});

test('all base sprite content rectangles stay inside their own tile',async()=>{
 const a=await import('../src/plant-sprites.js');
 for(const id of a.PLANT_ATLAS_IDS){const [x,y,w,h]=a.plantTileRect(id),[cx,cy,cw,ch]=a.plantContentRect(id);assert.ok(cx>=x&&cy>=y&&cx+cw<=x+w&&cy+ch<=y+h&&cw>0&&ch>0,id);}
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {drawR257Legacy,legacyDetailKind,legacyDetailPose,r257CacheSize,isR257LegacyLayer} from '../src/r2-57-legacy-art.js';
import {atlasBodyPose,atlasFloatPose} from '../src/sprite-atlas.js';
import {zombieLimbPose} from '../src/animation.js';
const models=[
 {id:'umbrella-nut',icon:'umbrella-nut'},
 {id:'frost-cattail',icon:'cattail-ice'},
 {id:'flame-cattail',icon:'cattail-fire'},
 {id:'doom-plantern',icon:'plantern'},
 {id:'sea-ice',icon:'seashroom'},
 {id:'gloom-fire',icon:'gloom'},
 {id:'goldmagnet-marigold',icon:'goldmagnet'},
 {id:'sun-lilypad',icon:'lilypad'}
];
function record(log=true){
 let depth=0;const calls=[];const gradient={addColorStop(){}};
 const ctx=new Proxy({save(){depth++},restore(){depth--;assert.ok(depth>=0)},createRadialGradient(){return gradient;}},{get(o,k){if(k in o)return o[k];return (...args)=>{for(const a of args)if(typeof a==='number')assert.ok(Number.isFinite(a),String(k));if(log)calls.push([k,...args]);}},set(o,k,v){o[k]=v;return true}});
 return {ctx,calls,depth:()=>depth};
}
test('legacy artwork recognizes old families but never claims unrelated identities',()=>{
 assert.deepEqual(models.map(p=>legacyDetailKind(p.id,p.icon)),['canopy','reed','reed','lamp','sea','gloom','magnet','sunpad']);
 assert.equal(legacyDetailKind('ultimate-melon-dart','boomerang-shooter'),null);
 assert.equal(legacyDetailKind('small-mushroom-colony'),null);
 const r=record();assert.equal(drawR257Legacy(r.ctx,{id:'unknown'}),false);assert.equal(r.calls.length,0);
 const source=readFileSync(new URL('../src/render.js',import.meta.url),'utf8');
 assert.ok(source.indexOf('if(dedicated){')<source.indexOf('drawR257Legacy(c,p,time,prefersReducedMotion)'));
 assert.ok(source.indexOf('PLANT_ATLAS_IDS.includes(p.id)&&(raster=drawPlantSprite')<source.indexOf('drawR257Legacy(c,p,time,prefersReducedMotion)'));
});
test('legacy plant body and leaf poses vary independently without writing game state',()=>{
 for(const model of models){
  const a=record(),b=record(),p={...model,age:.2,attackFx:0,hp:100,maxHp:100};
  const before=structuredClone(p);
  assert.ok(drawR257Legacy(a.ctx,p,.2));assert.ok(drawR257Legacy(b.ctx,{...p,age:1.1,attackFx:.20},1.1));
  assert.deepEqual(p,before);assert.equal(a.depth(),0);assert.equal(b.depth(),0);assert.notDeepEqual(a.calls,b.calls,p.id);
 }
 const a=legacyDetailPose({age:.2}),b=legacyDetailPose({age:1.2});
 assert.notEqual(a.left,b.left);assert.notEqual(a.left,a.right);
 const f=legacyDetailPose({age:1.2},1.2,true);assert.equal(f.left,0);assert.equal(f.right,0);assert.equal(f.headX,0);
});
test('3x static organ layers are reused across motion frames, bounded independently from entity count',()=>{
 const original=globalThis.document;let count=0;const layers=[];
 globalThis.document={createElement(tag){assert.equal(tag,'canvas');count++;const cv={getContext:()=>record(false).ctx};layers.push(cv);return cv;}};
 try{
  const c=record(false).ctx;
  for(const p of models)drawR257Legacy(c,{...p,age:.25},.25);
  const warm=count;
  for(let i=0;i<300;i++)for(const p of models)drawR257Legacy(c,{...p,age:i*.1,attackFx:i%4*.05},i*.1);
  assert.equal(count,warm);assert.ok(layers.every(cv=>cv.width%3===0&&cv.height%3===0));
  assert.ok(r257CacheSize()>0&&r257CacheSize()<=36);assert.ok(isR257LegacyLayer(layers.at(-1)));
 }finally{if(original===undefined)delete globalThis.document;else globalThis.document=original;}
});
test('atlas profiles differentiate different locomotion styles and keep floating reduced motion neutral',()=>{
 const z={type:'normal',anim:.41},q=zombieLimbPose(z);
 const normal=atlasBodyPose(z,q,110,180),dancer=atlasBodyPose({...z,type:'dancer'},q,110,180),screen=atlasBodyPose({...z,type:'screen'},q,110,180);
 assert.notDeepEqual(normal,dancer);assert.notDeepEqual(normal,screen);
 for(const t of ['balloon','dolphin','snorkel']){
  const a=atlasFloatPose({type:t,anim:1},q),b=atlasFloatPose({type:t,anim:2},q);
  assert.notDeepEqual(a,b);assert.deepEqual(atlasFloatPose({type:t,anim:1},{...q,stopped:true}),{bob:0,shear:0});
 }
});
test('atlas keeps the same draw-call count as R2-55, with continuous connected bands',async()=>{
 const previous=globalThis.Image;
 globalThis.Image=class{set src(url){this.naturalWidth=url.includes('zombies-16')?1024:852;this.naturalHeight=url.includes('zombies-16')?1024:436;this.onload?.();}};
 try{
  const atlas=await import('../src/sprite-atlas.js?r257'),a=record(),b=record(),d=record();
  assert.ok(atlas.drawZombieSprite(a.ctx,{type:'dancer',anim:.33},.33));
  assert.ok(atlas.drawZombieSprite(b.ctx,{type:'dancer',anim:.33,frozen:1},.33));
  assert.ok(atlas.drawZombieSprite(d.ctx,{type:'dolphin',anim:.33},.33));
  assert.equal(a.calls.filter(x=>x[0]==='drawImage').length,3);
  assert.equal(b.calls.filter(x=>x[0]==='drawImage').length,1);
  assert.equal(d.calls.filter(x=>x[0]==='drawImage').length,1);
  assert.equal(a.depth()+b.depth()+d.depth(),0);
 }finally{if(previous===undefined)delete globalThis.Image;else globalThis.Image=previous;}
});

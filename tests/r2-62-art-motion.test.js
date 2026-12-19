import test from 'node:test';
import assert from 'node:assert/strict';
import {createPlant} from '../src/model.js';
import {drawR257Legacy,legacyDetailKind,r262LegacyIds,r262HeadCacheSize,r257CacheSize} from '../src/r2-57-legacy-art.js';
import {atlasBodyPose,atlasFloatPose,ZOMBIE_ATLAS_IDS} from '../src/sprite-atlas.js';
import {zombieLimbPose} from '../src/animation.js';
function recordingCanvas(){
 let depth=0,draws=0;const gradient={addColorStop(){}};
 const c=new Proxy({createRadialGradient(){return gradient;},save(){depth++},restore(){assert.ok(--depth>=0)},drawImage(){draws++}},{get(o,k){return k in o?o[k]:(...args)=>{for(const a of args)if(typeof a==='number')assert.ok(Number.isFinite(a),String(k));};},set(o,k,v){o[k]=v;return true}});
 return {c,depth:()=>depth,draws:()=>draws};
}
test('R2-62 explicit fallback identities are real plants, eight original families, no new HD identities claimed',()=>{
 const families=new Set();for(const id of r262LegacyIds){const p=createPlant(id);assert.ok(p,id);families.add(legacyDetailKind(id,p.icon));}
 assert.equal(families.size,8);assert.ok(r262LegacyIds.length>=40);
 for(const id of ['ultimate-melon-dart','melon-dart','small-mushroom-colony','long-boomerang-shooter','starfruit','cactus','kernel','blover','garlic','puff','puff-squash'])assert.equal(legacyDetailKind(id),null,id);
});
test('R2-62 mixed full boards reuse baked 3x heads with no additional layer draws or mutation',()=>{
 const prior=globalThis.document;let allocated=0;globalThis.document={createElement(){allocated++;return {getContext:()=>recordingCanvas().c};}};
 try{
  const models=r262LegacyIds.map(id=>createPlant(id));const before=JSON.stringify(models);const r=recordingCanvas();
  for(const p of models)assert.ok(drawR257Legacy(r.c,p,.3));
  const warm=allocated,initialDraws=r.draws();assert.equal(initialDraws,models.length*4);
  for(let i=0;i<180;i++)for(const p of models)assert.ok(drawR257Legacy(r.c,{...p,age:i*.03,attackFx:i%8*.03},i*.03));
  assert.equal(allocated,warm);assert.equal(r.depth(),0);assert.equal(r.draws()-initialDraws,models.length*4*180);assert.equal(JSON.stringify(models),before);
  assert.ok(r262HeadCacheSize()>0&&r262HeadCacheSize()<=64);assert.ok(r257CacheSize()<=36);
 }finally{if(prior===undefined)delete globalThis.document;else globalThis.document=prior;}
});
test('R2-62 all sixteen atlas zombies have visual hit response, frozen and reduced poses remain still',()=>{
 for(const type of ZOMBIE_ATLAS_IDS){const z={type,anim:.61,hitFx:0},hit={...z,hitFx:.20};const q=zombieLimbPose(z),h=zombieLimbPose(hit);const pose=['balloon','snorkel','dolphin'].includes(type)?atlasFloatPose:(z,q)=>atlasBodyPose(z,q,110,180);
 assert.notDeepEqual(pose(z,q),pose(hit,h),type);
 for(const flag of [{frozen:1},{butter:1}]){const a={...z,...flag},b={...hit,...flag};assert.deepEqual(pose(a,zombieLimbPose(a)),pose(b,zombieLimbPose(b)),type);}
 assert.deepEqual(pose(z,zombieLimbPose(z,true)),pose(hit,zombieLimbPose(hit,true)),type);
 }
});

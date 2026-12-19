import {PVZ2_IDS} from '../src/r53-plants.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createPlant,getPlant} from '../src/model.js';
import {R15_IDS,R15_REFERENCE,drawR15Plant,drawR15Payload,r15Pose,r15PayloadPosition} from '../src/plant-art-r15.js';
import {R2_42_IDS} from '../src/r2-42-art.js';
import {R2_3_IDS} from '../src/r2-3-art.js';
import {ART_ROSTER,artCounts,artStatus,artReference} from '../src/art-audit.js';
import {newGame,spawn,tick} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
function record(){let depth=0;const calls=[];const c=new Proxy({save(){depth++;},restore(){depth--;assert.ok(depth>=0);},createRadialGradient(){return {addColorStop(...a){calls.push(['gradient',...a]);}}},createLinearGradient(){return {addColorStop(...a){calls.push(['linear',...a]);}}},drawImage(){assert.fail('original vector body must not paste material sprites');}},{get(o,k){return k in o?o[k]:(...a)=>calls.push([k,...a]);},set(o,k,v){o[k]=v;if(typeof v==='string')calls.push([k,v]);return true;}});return {c,calls,depth:()=>depth};}
test('all R15 plants are registered and independent; aliases match the same species',()=>{
 const seen=new Map();
 for(const id of R15_IDS){assert.ok(getPlant(id),id);const p=createPlant(id);p.age=22;p.fireTimer=1;const r=record();assert.ok(drawR15Plant(r.c,p),id);assert.equal(r.depth(),0);assert.ok(r.calls.length>25,id);seen.set(id,JSON.stringify(r.calls));assert.equal(artStatus(id),'redrawn');assert.ok(artReference(id).url);}
 for(const [a,b] of [['melon-ice','wintermelon'],['frost-repeater','ice-repeater'],['v10-ice-repeater','ice-repeater'],['v10-ice-split','ice-split'],['v10-ice-gatling','ice-gatling']]){assert.equal(seen.get(a),seen.get(b),a);seen.delete(a);}
 assert.equal(new Set(seen.values()).size,seen.size);
 assert.equal(artCounts().redrawn,R2_42_IDS.length+R15_IDS.length+PVZ2_IDS.length+ART_ROSTER.filter(p=>R2_3_IDS.includes(p.id)&&!R15_IDS.includes(p.id)&&!PVZ2_IDS.includes(p.id)).length+1);
 assert.equal(drawR15Plant(record().c,{id:'unknown'}),false);
});
test('pult windup, release, empty basket and recoil are local and deterministic',()=>{
 const p=createPlant('melon');p.fireTimer=1;const a=record(),b=record(),d=record();
 assert.equal(r15Pose(p).loaded,true);assert.ok(r15Pose({...p,fireTimer:.01}).arm<0);
 assert.equal(r15Pose({...p,attackFx:.24}).loaded,false);assert.ok(r15Pose({...p,attackFx:.24}).arm>0);
 drawR15Plant(a.c,p);drawR15Plant(b.c,{...p,attackFx:.24});drawR15Plant(d.c,{...p,fireTimer:.01});
 assert.notDeepEqual(a.calls,b.calls);assert.notDeepEqual(a.calls,d.calls);
 assert.equal(a.depth(),0);assert.equal(b.depth(),0);
});
test('independent projectile shape follows source plant ID without changing damage',()=>{
 for(const id of ['melon','melon-cabbage','melon-garlic','v10-ice-cabbage','garlic-cabbage']){const r=record();assert.ok(drawR15Payload(r.c,{artPlantId:id,lob:true,x:1,y:1,icon:'cabbage'}),id);assert.equal(r.depth(),0);}
 assert.equal(drawR15Payload(record().c,{artPlantId:'corn-taco',lob:true,projectileKind:'corn-roll'}),false);
 assert.equal(drawR15Payload(record().c,{artPlantId:'melon',lob:false}),false);
 const s=newGame();s.spawnTimer=999;s.grid[2][1]=createPlant('melon-garlic');s.grid[2][1].fireTimer=0;spawn(s,2,'normal',1300);tick(s,.05);
 assert.equal(s.bullets[0].artPlantId,'melon-garlic');assert.equal(s.bullets[0].damage,getPlant('melon-garlic').damage);
 const t=restoreSnapshot(makeSnapshot(s));assert.equal(t.bullets[0].artPlantId,'melon-garlic');
});
test('real battle uses R15 body and projectile without ingredient overlays',()=>{
 const src=readFileSync(new URL('../src/render.js',import.meta.url),'utf8');assert.ok(src.includes('drawR15Plant(c,p,time,prefersReducedMotion)||drawR14Plant'));assert.ok(src.includes('if(drawR15Payload(c,p))continue'));assert.ok(!src.includes('drawFusionSpriteParts(c,p,time)'));
});

test('new projectile drawing starts at the spoon and converges to unchanged collision coordinates',()=>{
 const b={x:500,y:350,artPlantId:'melon',lob:true,lobElapsed:0};const original={...b};assert.deepEqual(r15PayloadPosition(b),{x:500,y:296});assert.deepEqual(b,original);
 assert.deepEqual(r15PayloadPosition({...b,lobElapsed:.18}),{x:500,y:350});assert.deepEqual(r15PayloadPosition({...b,artPlantId:'corn-taco',bouncesLeft:1}),{x:500,y:350});
 const r=record();drawR15Plant(r.c,createPlant('melon-umbrella'));assert.ok(r.calls.some(x=>x[0]==='clip'));
});

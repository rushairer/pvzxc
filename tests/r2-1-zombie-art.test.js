import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,spawn,ZOMBIE_TYPES} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {R2_1_IDS,drawR2_1Zombie,r2_1Pose,r2_1CacheSize} from '../src/r2-1-zombie-art.js';
import {zombieHealthLayers} from '../src/r106-health.js';
function record(){let depth=0;const calls=[];const grad=()=>({addColorStop(...a){calls.push(['stop',...a]);}});const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient:grad,createLinearGradient:grad},{get(o,k){return k in o?o[k]:(...a)=>calls.push([k,...a]);},set(o,k,v){calls.push([k,v]);o[k]=v;return true;}});return {c,calls,depth:()=>depth};}
test('R2-1 eight special zombie portraits have distinct drawings, state-driven poses and unchanged HP',()=>{
 const s=newGame(),seen=new Set();for(const id of R2_1_IDS){spawn(s,2,id,1200);const z=s.zombies.at(-1);z.anim=0;const before=structuredClone(z),a=record();assert.ok(drawR2_1Zombie(a.c,z));assert.equal(a.depth(),0);assert.deepEqual(z,before);assert.ok(a.calls.length>100);seen.add(JSON.stringify(a.calls));const b=record();drawR2_1Zombie(b.c,{...z,anim:.3,hp:z.maxHp*.3,armor:0,hitFx:.26,biteFx:.24});assert.notDeepEqual(a.calls,b.calls,id);assert.equal(b.depth(),0);}
 assert.equal(seen.size,8);assert.equal(drawR2_1Zombie(null,{type:'zomboss'}),false);assert.equal(r2_1CacheSize(),0);
 assert.deepEqual(s.zombies.map(z=>[z.type,z.hp,z.armor]),R2_1_IDS.map(id=>[id,ZOMBIE_TYPES[id].hp,ZOMBIE_TYPES[id].armor||0]));
 const restored=restoreSnapshot(makeSnapshot(s));assert.deepEqual(restored.zombies.map(z=>[z.type,z.hp,z.armor]),s.zombies.map(z=>[z.type,z.hp,z.armor]));
});
test('R2-1 inherited shell visual is not independent armor and newspaper removal triggers rage pose',()=>{
 const s=newGame();for(const id of ['silver-box','gold-box','diamond-box','iron-nut-zombie','cherry-nut-zombie']){spawn(s,0,id);const z=s.zombies.at(-1);assert.equal(r2_1Pose(z).shell,true);assert.equal(zombieHealthLayers(z).armorMax,0);}
 spawn(s,0,'cherry-newspaper');const z=s.zombies.at(-1);assert.equal(r2_1Pose(z).paper,true);assert.equal(r2_1Pose({...z,armor:0}).rage,true);assert.equal(r2_1Pose({...z,armor:0}).paper,false);
 assert.equal(r2_1Pose({anim:1,frozen:1}).step,0);
});

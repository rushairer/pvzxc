import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,spawn,ZOMBIE_TYPES} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {R107_IDS,drawR107Machine,r107Pose,r107CacheSize} from '../src/r107-machine-art.js';
import {paintZombie} from '../src/render.js';
function record(){let depth=0;const calls=[];const grad=()=>({addColorStop(...a){calls.push(['stop',...a]);}});const c=new Proxy({globalAlpha:1,save(){depth++;},restore(){depth--;},createRadialGradient:grad,createLinearGradient:grad},{get(o,k){return k in o?o[k]:(...a)=>calls.push([k,...a]);},set(o,k,v){calls.push([k,v]);o[k]=v;return true;}});return {c,calls,depth:()=>depth};}
test('R107 only three intended mechanical silhouettes, different poses, no gameplay mutation',()=>{
 const s=newGame(),fingerprints=new Set();
 for(const id of R107_IDS){spawn(s,2,id,1200);const z=s.zombies.at(-1);z.anim=0;const before=structuredClone(z),a=record();assert.ok(drawR107Machine(a.c,z));assert.equal(a.depth(),0);assert.deepEqual(z,before);assert.ok(a.calls.length>100);fingerprints.add(JSON.stringify(a.calls));const b=record();drawR107Machine(b.c,{...z,anim:.3,x:1140,hp:z.maxHp*.4,hitFx:.26,biteFx:.3});assert.notDeepEqual(a.calls,b.calls);assert.equal(b.depth(),0);}
 assert.equal(fingerprints.size,3);assert.equal(drawR107Machine(null,{type:'normal'}),false);assert.equal(r107CacheSize(),0);
 assert.equal(r107Pose({anim:1,frozen:2},false).step,0);assert.equal(r107Pose({type:'mecha-nut',x:1200},true).wheel,0);
 assert.deepEqual(s.zombies.map(z=>[z.type,z.hp,z.armor]),R107_IDS.map(id=>[id,ZOMBIE_TYPES[id].hp,ZOMBIE_TYPES[id].armor||0]));
 const restored=restoreSnapshot(makeSnapshot(s));assert.deepEqual(restored.zombies.map(z=>[z.type,z.hp,z.armor]),s.zombies.map(z=>[z.type,z.hp,z.armor]));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,spawn,ZOMBIE_TYPES} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {R108_IDS,drawR108Leader,r108Pose,r108CacheSize} from '../src/r108-leader-art.js';
import {zombieHealthLayers} from '../src/r106-health.js';
function record(){let depth=0;const calls=[];const grad=()=>({addColorStop(...a){calls.push(['stop',...a]);}});const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient:grad,createLinearGradient:grad},{get(o,k){return k in o?o[k]:(...a)=>calls.push([k,...a]);},set(o,k,v){calls.push([k,v]);o[k]=v;return true;}});return {c,calls,depth:()=>depth};}
test('R108 independent four leader silhouettes and state-driven poses preserve the exact approved combat state',()=>{
 const s=newGame(),seen=new Set();
 for(const id of R108_IDS){spawn(s,2,id,1200);const z=s.zombies.at(-1);z.anim=0;const before=structuredClone(z),a=record();assert.ok(drawR108Leader(a.c,z));assert.equal(a.depth(),0);assert.deepEqual(z,before);assert.ok(a.calls.length>100);seen.add(JSON.stringify(a.calls));const b=record();drawR108Leader(b.c,{...z,anim:.25,biteFx:.3,hitFx:.26,leaderThrowFx:.55,leaderGrowthFx:.45,hp:z.maxHp*.4,armor:0});assert.notDeepEqual(a.calls,b.calls,id);assert.equal(b.depth(),0);}
 assert.equal(seen.size,4);assert.equal(drawR108Leader(null,{type:'mecha-nut'}),false);assert.equal(r108CacheSize(),0);
 assert.deepEqual(s.zombies.map(z=>[z.type,z.hp,z.armor]),R108_IDS.map(id=>[id,ZOMBIE_TYPES[id].hp,ZOMBIE_TYPES[id].armor||0]));
 const t=restoreSnapshot(makeSnapshot(s));assert.deepEqual(t.zombies.map(z=>[z.type,z.hp,z.armor]),s.zombies.map(z=>[z.type,z.hp,z.armor]));
});
test('R108 helmet responds to real armor loss; inherent football shell stays without fake armor',()=>{
 const s=newGame();spawn(s,0,'obsidian-garg');const z=s.zombies[0];const a=record(),b=record();drawR108Leader(a.c,z);drawR108Leader(b.c,{...z,armor:0,hp:30000});assert.notDeepEqual(a.calls,b.calls);assert.equal(r108Pose(z).armor,true);assert.equal(r108Pose({...z,armor:0}).armor,false);
 for(const id of ['football-general','black-football-nut']){spawn(s,0,id);const q=s.zombies.at(-1);assert.equal(q.armor,0);assert.equal(r108Pose(q).shell,true);assert.equal(zombieHealthLayers(q).armorMax,0);}
 assert.equal(r108Pose({type:'obsidian-imp',chargeLeft:100,frozen:1}).charge,false);assert.equal(r108Pose({type:'obsidian-imp',chargeLeft:100}).charge,true);
 assert.equal(r108Pose({anim:1,frozen:2}).step,0);
});

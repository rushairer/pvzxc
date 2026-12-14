import test from 'node:test';import assert from 'node:assert/strict';
import {LEADER_ZOMBIES} from '../src/leader-r33.js';
import {R18_ZOMBIE_IDS,drawR18Zombie,r18Pose} from '../src/zombie-art-r18.js';
import {R17_ZOMBIE_IDS} from '../src/zombie-art-r17.js';
import {ZOMBIE_ATLAS_IDS} from '../src/sprite-atlas.js';
import {ZOMBIE_TYPES,newTravel,spawn} from '../src/engine.js';
import {createPlant} from '../src/model.js';
import {drawR14Plant} from '../src/plant-art-r14.js';
function record(){let d=0;const calls=[];const c=new Proxy({save(){d++;},restore(){d--;},createRadialGradient(){return {addColorStop(...v){calls.push(v);}}}},{get(o,k){return k in o?o[k]:(...a)=>calls.push([k,...a]);},set(o,k,v){o[k]=v;return true;}});return {c,calls,depth:()=>d};}
function zombie(id){const s=newTravel();spawn(s,0,id,500);return {...s.zombies[0],anim:.5};}
test('all registered types have an explicit illustration path, no overlap',()=>{const ids=[...R17_ZOMBIE_IDS,...R18_ZOMBIE_IDS,...ZOMBIE_ATLAS_IDS,...Object.keys(LEADER_ZOMBIES)];assert.equal(new Set(ids).size,ids.length);assert.deepEqual(ids.sort(),Object.keys(ZOMBIE_TYPES).sort());});
test('R18 nine original shapes are distinct and rendering cannot mutate combat state',()=>{const shapes=new Set();for(const id of R18_ZOMBIE_IDS){const z=zombie(id),r=record(),before=structuredClone(z);assert.equal(drawR18Zombie(r.c,z),true);assert.equal(r.depth(),0);assert.deepEqual(z,before);shapes.add(JSON.stringify(r.calls));}assert.equal(shapes.size,9);assert.equal(drawR18Zombie(record().c,zombie('normal')),false);});
test('armour, rage, movement and attack poses follow entity state',()=>{for(const id of ['diamond-box','gold-box','silver-box','iron-nut-zombie','cherry-nut-zombie','cherry-newspaper']){const z=zombie(id),a=record(),b=record();if(z.bodyShellArt){z.armor=z.bodyShellArt;delete z.bodyShellArt;}drawR18Zombie(a.c,z);drawR18Zombie(b.c,{...z,armor:0});assert.notDeepEqual(a.calls,b.calls);}assert.equal(r18Pose({anim:.5,frozen:1,biteFx:.24}).step,0);assert.equal(r18Pose({anim:.5,biteFx:.24}).bite,1);assert.equal(r18Pose({anim:.5,biteFx:.24},true).bite,0);});
test('potato chomper has its own compact integrated jaw and changes with digestion',()=>{const p=createPlant('potato-chomper'),a=record(),b=record();assert.ok(drawR14Plant(a.c,p));assert.ok(drawR14Plant(b.c,{...p,digestTimer:5,age:.2}));assert.notDeepEqual(a.calls,b.calls);assert.equal(a.depth(),0);assert.equal(b.depth(),0);});

import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {createPlant} from '../src/model.js';
import {paintPlant} from '../src/render.js';
import {R94_IDS,drawR94Plant} from '../src/r94-reward-art.js';
test('R94 explicit reward portraits preserve model state and old painters',()=>{
 const signatures=[];
 for(const id of R94_IDS){const p=createPlant(id),before=structuredClone(p),colors=[];let depth=0;const grad=()=>({addColorStop(i,v){colors.push(v);}});const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient:grad,createLinearGradient:grad},{get(o,k){return k in o?o[k]:(()=>{});},set(o,k,v){o[k]=v;if(k==='fillStyle'&&typeof v==='string')colors.push(v);return true;}});paintPlant(c,p,100,160,1,0);assert.equal(depth,0);assert.deepEqual(p,before);assert.ok(colors.includes({'lightning-onion':'#bc92bc','clear-spring-chrysanthemum':'#f4e8ad','ice-blade-snow-lotus':'#defaff'}[id]),id);signatures.push(colors.join(','));}
 assert.equal(new Set(signatures).size,3);
 for(const id of ['triple-sun','cherry-emperor-squash','scaredy-king','scaredy-queen','pea','sun','frozen-pear'])assert.equal(drawR94Plant(null,{id}),false);
 const b=readFileSync(new URL('../src/r93-hostile-art.js',import.meta.url));assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),'e1b487ab34976fead08d2f8a93b80af85b206c61');
});

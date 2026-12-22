import test from 'node:test';
import assert from 'node:assert/strict';
import {getPlant} from '../src/model.js';

test('Super Gatling family uses the correct formal name, never the nickname',()=>{
 for(const id of ['super-gatling','three-super-gatling','potato-super-gatling','nut-super-gatling','ice-super-gatling','cherry-super-gatling','hypno-super-gatling','fume-super-gatling']){
  const p=getPlant(id);
  assert.ok(p,id);
  assert.ok(p.name.includes('超级机枪射手')||p.name==='超级机枪大喷菇',p.name);
  assert.ok(!p.name.includes('大哥'),p.name);
  assert.ok(!p.desc.includes('大哥'),p.desc);
 }
 for(const id of ['southwest-super-gatling','newyan-super-gatling']){
  const p=getPlant(id);
  assert.ok(p,id);
  assert.ok(p.name.includes('超级机枪射手'),p.name);
  assert.ok(!p.name.includes('大哥'),p.name);
  assert.ok(!p.desc.includes('大哥'),p.desc);
 }
});

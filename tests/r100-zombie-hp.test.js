import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,spawn,ZOMBIE_TYPES} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
const confirmed=[["flag",200,0],["pole",200,0],["newspaper",200,400],["screen",200,2000],["dancer",200,0],["backup",200,0],["ducky",200,0],["snorkel",200,0],["zomboni",1500,0],["bobsled",600,0],["dolphin",400,0],["jack",400,0],["balloon",200,0],["digger",400,0],["pogo",200,0],["yeti",1600,0],["bungee",200,0],["ladder",200,600],["catapult",1200,0],["imp",60,0],["normal",200,0],["cone",200,200],["bucket",200,400],["football",200,2000],["garg",3000,0]];
test('R100 explicit body and equipment health for every confirmed classic zombie',()=>{
 const s=newGame();
 for(const [id,body,armor] of confirmed){
  const spec=ZOMBIE_TYPES[id];assert.equal(spec.hp,body+armor,id);assert.equal(spec.armor||0,armor,id);
  spawn(s,0,id);const z=s.zombies.at(-1);assert.equal(z.hp,body+armor,id);assert.equal(z.maxHp,body+armor,id);assert.equal(z.armor,armor,id);
 }
 const restored=restoreSnapshot(makeSnapshot(s));assert.deepEqual(restored.zombies.map(z=>[z.type,z.hp,z.armor]),s.zombies.map(z=>[z.type,z.hp,z.armor]));
});
test('R100 unconfirmed special zombies retain their previous independent health',()=>{
 for(const [id,hp,armor] of [["zomboss",12000,0],["pea-zombie",270,0],["iron-pea-zombie",1350,0],["iron-nut-zombie",2470,2200],["cherry-nut-zombie",1370,1100],["cherry-newspaper",1700,200],["silver-box",2720,720],["gold-box",3350,1350],["diamond-box",5000,3000],["obsidian-garg",64000,32000],["obsidian-imp",1500,0],["mecha-nut",1350,0],["ultimate-mecha-nut",300000,0],["football-general",48000,24000],["black-football-nut",15000,12000]]){
  assert.equal(ZOMBIE_TYPES[id].hp,hp,id);assert.equal(ZOMBIE_TYPES[id].armor||0,armor,id);
 }
});

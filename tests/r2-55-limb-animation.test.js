import test from 'node:test';
import assert from 'node:assert/strict';
import {zombieLimbPose,zombiePose,plantRootPose,basePlantPartsPose} from '../src/animation.js';
import {r2_1Pose,drawR2_1Zombie,R2_1_IDS} from '../src/r2-1-zombie-art.js';
import {r107Pose,drawR107Machine,R107_IDS} from '../src/r107-machine-art.js';
import {r108Pose,drawR108Leader,R108_IDS} from '../src/r108-leader-art.js';
import {r17ZombiePose,drawR17Zombie,R17_ZOMBIE_IDS} from '../src/zombie-art-r17.js';

test('alternating weight-bearing feet, counter-motion, no gait while biting/frozen/dying',()=>{
 const a=zombieLimbPose({anim:0}),b=zombieLimbPose({anim:Math.PI/5.2});
 assert.ok(a.liftLeft>.99&&a.liftRight===0);
 assert.ok(b.liftRight>.99&&b.liftLeft===0);
 const stride=zombieLimbPose({anim:Math.PI/2/5.2});
 assert.ok(stride.step>.99&&stride.arm>.8);
 for(const state of [{frozen:2},{butter:1},{deathElapsed:.3},{rageLeft:1}]){
  const g=zombieLimbPose({anim:.45,biteFx:.3,...state});
  assert.equal(g.step,0);assert.equal(g.liftLeft,0);assert.equal(g.liftRight,0);assert.equal(g.bite,0);
 }
 const bite=zombieLimbPose({anim:.45,eating:true,biteFx:.3});
 assert.equal(bite.step,0);assert.equal(bite.bite,1);assert.equal(bite.liftLeft,0);
 assert.equal(zombiePose({anim:1,deathElapsed:.2}).walking,false);
 assert.equal(zombieLimbPose({anim:1},true).walking,false);
 assert.ok(zombieLimbPose({anim:Math.PI/2/5.2,slow:1}).step<stride.step);
});
test('plant root remains anchored, rigid and sleeping plants move less, reduced motion stops',()=>{
 const a=plantRootPose({id:'pea',age:.4},.4),b=plantRootPose({id:'pea',age:1.4},1.4);
 assert.notDeepEqual(a,b);assert.ok(Math.abs(a.shear)<.1&&a.stretch>.95);
 assert.ok(Math.abs(plantRootPose({id:'wall',age:.4},.4).shear)<Math.abs(a.shear));
 assert.deepEqual(plantRootPose({id:'pea',age:3},3,true),{shear:0,stretch:1});
 assert.deepEqual(plantRootPose({id:'pea'},0),{shear:0,stretch:1});
 const idle=basePlantPartsPose({id:'pea',age:1}),shot=basePlantPartsPose({id:'pea',age:1,attackFx:.24});
 assert.equal(shot.leafLeft,idle.leafLeft);assert.equal(shot.stemX,idle.stemX);
 assert.notEqual(basePlantPartsPose({id:'pea',age:2}).leafLeft,idle.leafLeft);assert.ok(shot.headX<idle.headX);
});
function record(){
 const calls=[];let depth=0;
 const ctx=new Proxy({save(){depth++},restore(){depth--;assert.ok(depth>=0)},createRadialGradient(){return {addColorStop(){}}},createLinearGradient(){return {addColorStop(){}}}},{get(o,k){if(k in o)return o[k];return (...args)=>{for(const a of args)if(typeof a==='number')assert.ok(Number.isFinite(a),String(k));calls.push([k,...args]);}},set(o,k,v){o[k]=v;return true}});
 return {ctx,calls,depth:()=>depth};
}
test('all enhanced, machine, leader and special vector rigs animate without changing entity state',()=>{
 for(const [ids,pose,draw] of [[R2_1_IDS,r2_1Pose,drawR2_1Zombie],[R107_IDS,r107Pose,drawR107Machine],[R108_IDS,r108Pose,drawR108Leader],[R17_ZOMBIE_IDS,r17ZombiePose,drawR17Zombie]]){
  for(const type of ids){
   const z={type,anim:.28,x:800,y:400,armor:100,armorMax:100,hp:1000,maxHp:1000};
   const original=structuredClone(z),walk=pose(z),frozen=pose({...z,frozen:1});
   assert.ok(walk.liftLeft+walk.liftRight>0,type);assert.equal(frozen.liftLeft+frozen.liftRight,0,type);
   const a=record(),b=record();assert.equal(draw(a.ctx,z),true);assert.equal(draw(b.ctx,{...z,anim:.92}),true);
   assert.equal(a.depth(),0,type);assert.equal(b.depth(),0,type);assert.deepEqual(z,original,type);
   if(!type.includes('mecha-nut')&&!['zomboni','catapult','bobsled'].includes(type))assert.notDeepEqual(a.calls,b.calls,type);
  }
 }
});
test('cached step cycles use no more than 12 distinct locomotion poses per speed and type',()=>{
 for(const [pose,rate] of [[r2_1Pose,5.2],[r107Pose,5.2],[r108Pose,5.8]]){
  const poses=new Set();
  for(let i=0;i<240;i++){
   const q=pose({type:'normal',anim:i/240*Math.PI*2/rate,hp:100,maxHp:100});poses.add(JSON.stringify([q.step,q.liftLeft,q.liftRight,q.arm]));
  }
  assert.ok(poses.size<=12,poses.size);
 }
});
test('bitmap zombie artwork uses joined bands for walking and single unchanged tile while frozen',async()=>{
 const before=globalThis.Image;
 globalThis.Image=class{set src(url){this.naturalWidth=url.includes('zombies-16')?1024:852;this.naturalHeight=url.includes('zombies-16')?1024:436;this.onload?.();}};
 try{
  const atlas=await import('../src/sprite-atlas.js?r255-limbs'),a=record(),b=record();
  assert.ok(atlas.drawZombieSprite(a.ctx,{type:'normal',anim:.25},.25));
  assert.ok(atlas.drawZombieSprite(b.ctx,{type:'normal',anim:.25,frozen:1},.25));
  assert.equal(a.calls.filter(x=>x[0]==='drawImage').length,3);
  assert.equal(b.calls.filter(x=>x[0]==='drawImage').length,1);
  assert.equal(a.depth(),0);assert.equal(b.depth(),0);
 }finally{if(before===undefined)delete globalThis.Image;else globalThis.Image=before;}
});

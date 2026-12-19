import test from 'node:test';
import assert from 'node:assert/strict';
import {newSandbox,newTravel,spawn,tick,boardFor,plantHere} from '../src/engine.js';
import {createPlant,getPlant,recipeFor} from '../src/model.js';
import {THUNDER_SHATTER,THUNDERSTORM_MUSHROOM,SHATTER,brotherUltimateRoll,brotherUltimateAngles,BROTHER_ULTIMATE_CHANCE} from '../src/r2-3-combat.js';
import {saveTravel,loadTravel} from '../src/save.js';
import {THUNDER_SHATTER_CHALLENGE_ID} from '../src/r88-mystery.js';

test('thunder god shatter carries brother-ultimate spec fields',()=>{
 const spec=getPlant(THUNDER_SHATTER);
 assert.equal(spec.brotherUltimate,true);
 assert.equal(spec.brotherUltimateChance,BROTHER_ULTIMATE_CHANCE);
 assert.equal(spec.brotherUltimateChance,.03);
 assert.equal(spec.brotherUltimateDuration,5);
 assert.equal(spec.brotherUltimateGap,.04);
 assert.equal(spec.brotherUltimateShots,3);
 assert.equal(spec.brotherUltimateSpread,5);
 // 融合来源与原有机制不变
 assert.equal(recipeFor(THUNDERSTORM_MUSHROOM,SHATTER).id,THUNDER_SHATTER);
 assert.equal(spec.burstShots,6);
 assert.equal(spec.thunderShatter,true);
});

test('brotherUltimateRoll uses the 3% threshold and only fires for brother plants',()=>{
 const spec=getPlant(THUNDER_SHATTER);
 assert.equal(brotherUltimateRoll(spec,()=>0),true);
 assert.equal(brotherUltimateRoll(spec,()=>.029),true);
 assert.equal(brotherUltimateRoll(spec,()=>.03),false);
 assert.equal(brotherUltimateRoll(spec,()=>.5),false);
 assert.equal(brotherUltimateRoll(getPlant('wall'),()=>0),false);
});

test('brotherUltimate angles are independent random values within the spread',()=>{
 const spec=getPlant(THUNDER_SHATTER);
 // 受控随机源：把返回值映射成不同角度，验证每发独立取值、非固定扫描。
 const seq=[0,.25,.5,.75,1,0,.5,1];let i=0;
 const angles=brotherUltimateAngles(spec,()=>seq[i++%seq.length]);
 assert.equal(angles.length,3,'每批应发3发');
 assert.ok(angles.every(a=>Number.isFinite(a)&&Math.abs(a)<=5*Math.PI/180+1e-9));
 assert.equal(angles[0],-5*Math.PI/180);
 assert.equal(angles[1],-2.5*Math.PI/180);
 assert.equal(angles[2],0);
 // 连续两批不同，说明没有固定规律
 const batch2=brotherUltimateAngles(spec,()=>seq[i++%seq.length]);
 assert.notDeepEqual(angles,batch2);
});

test('createPlant initializes brother-ultimate timers only for the brother plant',()=>{
 const p=createPlant(THUNDER_SHATTER);
 assert.equal(p.brotherUltimateTimer,0);
 assert.equal(p.brotherUltimateShotTimer,0);
 assert.equal(createPlant('wall').brotherUltimateTimer,undefined);
});

test('a triggered brother ultimate refills toughness and enters a five-second barrage',()=>{
 const s=newSandbox('lab',{map:'day',deckIds:[THUNDER_SHATTER]});
 const B=boardFor(s),p=createPlant(THUNDER_SHATTER);
 p.hp=50;p.fireTimer=0;s.grid[2][1]=p;
 spawn(s,2,'normal',B.x+3.8*B.cw);
 const z=s.zombies.at(-1);Object.assign(z,{hp:100000,maxHp:100000,speed:0,baseSpeed:0,attack:0});
 // 第一次随机=0 强制开大；之后交替取值，产生散乱的随机角度
 const orig=Math.random;let rc=0;Math.random=()=>rc++===0?0:(rc%2?.1:.9);
 try{
  tick(s,.01);
  assert.equal(p.hp,p.maxHp);
  assert.equal(p.brotherUltimateTimer,5);
  assert.equal(p.brotherUltimateShotTimer,0);
  for(let i=0;i<10;i++)tick(s,.05);
 }finally{Math.random=orig;}
 const shots=s.bullets.filter(b=>b.r23Kind==='thunder-shatter'&&b.r96Owner===p.r96Id);
 assert.ok(shots.length>6,'大招应倾泻超过一轮6发的雷神碎冰弹');
 assert.ok(shots.every(b=>b.damage===100&&b.through&&b.icon==='thunder-god-shatter'));
 assert.ok(shots.some(b=>b.vy>0)&&shots.some(b=>b.vy<0),'大招子弹应扇形散开：上下两个方向都要有');
 assert.ok(shots.every(b=>Number.isFinite(b.vy)),'每发子弹都要有垂直速度');
});

test('ordinary thunder shatter burst stays horizontal while the ultimate fans out',()=>{
 const s=newSandbox('lab',{map:'day',deckIds:[THUNDER_SHATTER]});
 const B=boardFor(s),p=createPlant(THUNDER_SHATTER);
 p.fireTimer=0;s.grid[2][1]=p;
 spawn(s,2,'normal',B.x+3.8*B.cw);
 const z=s.zombies.at(-1);Object.assign(z,{hp:100000,maxHp:100000,speed:0,baseSpeed:0,attack:0});
 // 强制不开大，验证普通 6 连发仍是水平直线
 const orig=Math.random;Math.random=()=>.5;
 try{for(let i=0;i<12;i++)tick(s,.05);}finally{Math.random=orig;}
 const normal=s.bullets.filter(b=>b.r23Kind==='thunder-shatter'&&b.r96Owner===p.r96Id);
 assert.ok(normal.length>=6);
 assert.ok(normal.every(b=>b.vy===0),'普通连发必须水平，不应带散射角');
});

test('brother-ultimate timers survive travel save and load',()=>{
 const values=new Map(),storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};
 const s=newTravel(THUNDER_SHATTER_CHALLENGE_ID);
 assert.ok(plantHere(s,1,1,THUNDER_SHATTER));
 const p=s.grid[1][1];
 p.brotherUltimateTimer=3.2;p.brotherUltimateShotTimer=.02;
 saveTravel(s,storage);
 const q=loadTravel(storage,THUNDER_SHATTER_CHALLENGE_ID).grid[1][1];
 assert.equal(q.id,THUNDER_SHATTER);
 assert.equal(q.brotherUltimateTimer,3.2);
 assert.equal(q.brotherUltimateShotTimer,.02);
});

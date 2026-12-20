import test from 'node:test';
import assert from 'node:assert/strict';
import {newSandbox,newTravel,spawn,tick,boardFor,plantHere,activatePlant,BOARD} from '../src/engine.js';
import {createPlant,getPlant,recipeFor,recipeForMode,premiumRecipeFor,costFor,giftCandidates} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {
  SOUTHWEST_SHROOM,SOUTHWEST_HOLY_SHROOM,HONGBO_SHROOM,GOLD_SHIELD,DAZZLE_SHROOM,
  isSouthwest,isCherry,premiumExtraSun,PREMIUM_RECIPES
} from '../src/r2-67-premium-fusion.js';

const center=(s,r,c)=>({x:BOARD.x+(c+.5)*BOARD.cw,y:BOARD.y+(r+.55)*boardFor(s).ch});
// 放在所有爆炸半径之外，只接受整行辣椒火焰伤害。
function farProbes(s,col=8.2){
 const B=boardFor(s),out=[];
 for(const row of [0,2,4]){
  spawn(s,row,'normal',B.x+col*B.cw);
  const z=s.zombies.at(-1);Object.assign(z,{hp:100000,maxHp:100000,armor:0,speed:0,baseSpeed:0,attack:0});
  out.push({z,hp:z.hp});
 }
 return out;
}
function assertHolyFieldFire(s,probes){
 const dmg=getPlant('jalapeno').instant.damage*2;
 for(const o of probes)assert.equal(o.hp-o.z.hp,dmg,'每排僵尸受到 2 次辣椒伤害');
 assert.deepEqual(s.iceTrails,[],'全场火焰清除冰道');
}

test('all premium recipes are registered with the mechanism fields',()=>{
 assert.equal(premiumRecipeFor('jalapeno','doom').id,SOUTHWEST_SHROOM);
 assert.equal(premiumRecipeFor(SOUTHWEST_SHROOM,SOUTHWEST_SHROOM).id,SOUTHWEST_HOLY_SHROOM);
 assert.equal(premiumRecipeFor(SOUTHWEST_HOLY_SHROOM,'cherry').id,HONGBO_SHROOM);
 assert.equal(premiumRecipeFor(SOUTHWEST_HOLY_SHROOM,GOLD_SHIELD).id,DAZZLE_SHROOM);
 assert.equal(recipeFor('temp-shield','marigold').id,GOLD_SHIELD);
 for(const spec of PREMIUM_RECIPES){
  assert.equal(spec.highCostFusion,true,spec.id+' 应带高价融合标签');
  assert.equal(spec.ultimate,true,spec.id+' 应为究极');
 }
 // 高价融合是可选项，且顺序不决定结果。
 assert.equal(premiumRecipeFor('doom','jalapeno').id,SOUTHWEST_SHROOM,'高价配方顺序无关');
 assert.equal(recipeFor('doom','jalapeno').id,'doom-jalapeno','正常配方表仍保留毁灭辣椒');
 for(const [a,b] of [['jalapeno','doom'],['doom','jalapeno']]){
  assert.equal(recipeForMode('travel',a,b,false).id,'doom-jalapeno','未开启高价时走正常配方');
  assert.equal(recipeForMode('travel',a,b).id,SOUTHWEST_SHROOM,'开启高价时两个方向都只得到高价植物');
 }
 assert.equal(recipeForMode('travel','sun','pea',true).id,'solar-pea','没有高价配方的组合仍是正常融合');
 assert.equal(getPlant(SOUTHWEST_SHROOM).ordered,undefined,'高价配方不再靠先后顺序区分');
 assert.equal(getPlant(SOUTHWEST_SHROOM).fusionSunCost,0,'西南菇额外消耗 0 阳光');
 assert.equal(premiumExtraSun(getPlant(SOUTHWEST_SHROOM)),0);
 // 机制按配方读取不同额外消耗，非高价融合恒为 0
 assert.equal(premiumExtraSun({highCostFusion:true,fusionSunCost:300}),300);
 assert.equal(premiumExtraSun(getPlant('wall')),0);
});

test('premium fusion is opt-in; without the option both orders keep doom-jalapeno',()=>{
 for(const [base,add] of [['jalapeno','doom'],['doom','jalapeno']]){
  const s=newSandbox('lab',{map:'day',deckIds:['doom','jalapeno']});
  assert.equal(s.premiumFusion,false);
  s.grid[2][1]=createPlant(base);
  assert.equal(plantHere(s,2,1,add),true);
  assert.equal(s.grid[2][1].id,'doom-jalapeno','高价融合关闭时不覆盖毁灭辣椒');
 }
});
test('with the option enabled both orders produce only the premium shroom',()=>{
 for(const [base,add] of [['jalapeno','doom'],['doom','jalapeno']]){
  const s=newSandbox('lab',{map:'day',deckIds:['doom','jalapeno']});s.premiumFusion=true;
  s.grid[2][1]=createPlant(base);
  assert.equal(plantHere(s,2,1,add),true);
  assert.equal(s.grid[2][1].id,SOUTHWEST_SHROOM,'高价融合不能合成普通植物');
 }
 // 没有高价配方的材料组合，开启选项后依然是正常融合。
 const t=newSandbox('lab',{map:'day',deckIds:['sun','pea']});t.premiumFusion=true;
 t.grid[2][1]=createPlant('sun');
 assert.equal(plantHere(t,2,1,'pea'),true);
 assert.equal(t.grid[2][1].id,'solar-pea');
});
test('gift box recipes respect the premium fusion option',()=>{
 const off=giftCandidates('travel','jalapeno',false).map(p=>p.id);
 const on=giftCandidates('travel','jalapeno',true).map(p=>p.id);
 assert.ok(off.includes('doom-jalapeno')&&!off.includes(SOUTHWEST_SHROOM));
 assert.ok(on.includes(SOUTHWEST_SHROOM)&&!on.includes('doom-jalapeno'));
});
test('premium fusion option survives saving and loading',()=>{
 const s=newTravel();s.premiumFusion=true;
 const on=restoreSnapshot(JSON.parse(JSON.stringify(makeSnapshot(s))));
 assert.equal(on.premiumFusion,true);
 const off=restoreSnapshot(JSON.parse(JSON.stringify(makeSnapshot(newTravel()))));
 assert.equal(off.premiumFusion,false);
});

test('gold shield is a pure 10000-toughness temporary plant',()=>{
 const spec=getPlant(GOLD_SHIELD);
 assert.equal(spec.hp,10000);
 assert.equal(spec.temporaryPlant,true);
 assert.equal(spec.pureShield,true);
 const p=createPlant(GOLD_SHIELD);
 assert.equal(p.maxHp,10000);
});

test('premium fusion charges extra sun through the fusion path',()=>{
 // Temporarily mark a common recipe as high-cost to verify the charge path.
 const spec=getPlant('repeater');
 const prev={highCostFusion:spec.highCostFusion,fusionSunCost:spec.fusionSunCost};
 spec.highCostFusion=true;spec.fusionSunCost=300;
 try{
  const s=newTravel();s.premiumFusion=true;
  s.sun=1000;s.grid[2][1]=createPlant('pea');
  assert.equal(plantHere(s,2,1,'pea'),true);
  assert.equal(s.grid[2][1].id,'repeater');
  // 基础价 costFor('pea')=100，额外 300，合计 400。
  assert.equal(s.sun,600,'高价融合应额外扣 300 阳光');
 }finally{spec.highCostFusion=prev.highCostFusion;spec.fusionSunCost=prev.fusionSunCost;}
});

test('southwest shroom contact-detonates without a crater and ignites the whole row',()=>{
 const s=newSandbox('lab',{map:'day',deckIds:[SOUTHWEST_SHROOM]});
 const B=boardFor(s),p=createPlant(SOUTHWEST_SHROOM);
 s.grid[2][1]=p;
 const {x,y}=center(s,2,1);
 spawn(s,2,'normal',x);
 const near=s.zombies.at(-1);Object.assign(near,{hp:100000,maxHp:100000,speed:0,baseSpeed:0,attack:0});
 spawn(s,2,'normal',B.x+8.4*B.cw);
 const far=s.zombies.at(-1);Object.assign(far,{hp:100000,maxHp:100000,speed:0,baseSpeed:0,attack:0});
 const nearHp=near.hp,farHp=far.hp;
 tick(s,.05);
 assert.equal(s.grid[2][1],null,'接触引爆后自身消失');
 assert.ok(near.hp<nearHp,'近处僵尸受毁灭菇爆炸伤害');
 assert.ok(far.hp<farHp,'远处僵尸受整行辣椒火焰伤害');
 const jalapenoDmg=getPlant('jalapeno').instant.damage;
 assert.equal(farHp-far.hp,jalapenoDmg,'远处僵尸仅受一次辣椒行火伤害');
 assert.equal(s.craters.length,0,'西南菇爆炸不留坑洞');
});

test('southwest holy shroom click fires two full-field jalapeno waves',()=>{
 const s=newSandbox('lab',{map:'day',deckIds:[SOUTHWEST_HOLY_SHROOM]});
 s.grid[2][1]=createPlant(SOUTHWEST_HOLY_SHROOM);
 s.iceTrails=[{row:1}];
 const probes=farProbes(s);
 assert.equal(activatePlant(s,2,1),true);
 assert.equal(s.grid[2][1],null,'点击后自身消失');
 assertHolyFieldFire(s,probes);
});

test('hongbo shroom click refills cherry plants and toughens every plant',()=>{
 const s=newSandbox('lab',{map:'day',deckIds:[HONGBO_SHROOM]});
 s.grid[2][0]=createPlant(HONGBO_SHROOM);
 const cherry=createPlant('cherry');cherry.hp=10;s.grid[0][1]=cherry;
 const pea=createPlant('pea');pea.hp=100;s.grid[1][1]=pea;
 const wall=createPlant('wall');wall.hp=100;s.grid[3][1]=wall;
 s.iceTrails=[{row:1}];
 const probes=farProbes(s);
 assert.equal(activatePlant(s,2,0),true);
 assert.equal(s.grid[2][0],null);
 assert.equal(cherry.hp,cherry.maxHp,'樱桃植物血量回满');
 assert.equal(pea.hp,200,'所有植物回复 100 韧性');
 assert.equal(wall.hp,200);
 assertHolyFieldFire(s,probes);
});

test('dazzle shroom triggers every plant function once without consuming anything',()=>{
 const s=newSandbox('lab',{map:'day',deckIds:[DAZZLE_SHROOM]});
 const B=boardFor(s);
 s.grid[2][0]=createPlant(DAZZLE_SHROOM);
 // 西南植物残血
 const sw=createPlant(SOUTHWEST_SHROOM);sw.hp=10;s.grid[2][1]=sw;
 // 向日葵（产阳光）
 const sun=createPlant('sun');sun.hp=300;sun.sunTimer=20;s.grid[0][1]=sun;
 const sunHp=sun.hp,sunTimer=sun.sunTimer,sunCount=s.suns.length;
 // 豌豆射手（发子弹）
 const pea=createPlant('pea');pea.hp=300;pea.fireTimer=1.5;s.grid[1][1]=pea;
 const peaHp=pea.hp,peaTimer=pea.fireTimer;
 // 西瓜投手（投西瓜）
 s.grid[3][1]=createPlant('melon');
 // 土豆雷
 s.grid[2][8]=createPlant('potato');
 // 阳光帝果（保龄球）
 s.grid[4][4]=createPlant('imitation-solar-emperor');
 // 供土豆雷爆炸的僵尸（远离西南菇爆炸半径）
 spawn(s,2,'normal',center(s,2,8).x);
 const mineZ=s.zombies.at(-1);Object.assign(mineZ,{hp:100000,maxHp:100000,speed:0,baseSpeed:0,attack:0});
 const mineHp=mineZ.hp;
 // 三排探针同时避开炫炫菇、西南菇与土豆雷的爆炸半径。
 s.iceTrails=[{row:1}];
 const probes=farProbes(s,6.6);

 assert.equal(activatePlant(s,2,0),true);
 assert.equal(s.grid[2][0],null);
 assert.equal(sw.hp,sw.maxHp,'西南植物血量回满');
 assert.equal(sun.hp,sunHp,'向日葵血量未被消耗');
 assert.equal(sun.sunTimer,sunTimer,'向日葵产阳光计时未被消耗');
 assert.ok(s.suns.length>sunCount,'向日葵触发产阳光');
 assert.equal(pea.hp,peaHp,'豌豆射手血量未被消耗');
 assert.equal(pea.fireTimer,peaTimer,'豌豆射手冷却未被消耗');
 assert.ok(s.bullets.some(b=>b.artPlantId==='pea'),'豌豆射手触发发子弹');
 assert.ok(s.bullets.some(b=>b.icon==='melon'||b.artPlantId==='melon'),'西瓜投手触发投西瓜');
 assert.ok(mineZ.hp<mineHp,'土豆雷触发爆炸');
 assert.ok(s.bullets.some(b=>b.visualKind==='solar-emperor-roll'),'阳光帝果触发保龄球');
 assert.ok(s.grid[2][8]&&s.grid[1][1],'被触发的植物不会被移除');
 assertHolyFieldFire(s,probes);
});

test('gold shield does not act on its own',()=>{
 const s=newSandbox('lab',{map:'day',deckIds:[]});
 s.grid[2][1]=createPlant(GOLD_SHIELD);
 for(let i=0;i<20;i++)tick(s,.05);
 assert.equal(s.bullets.length,0,'金盾不发射子弹');
 assert.equal(s.suns.length,0,'金盾不产阳光');
 assert.equal(s.grid[2][1].hp,10000,'金盾保持满韧性');
});

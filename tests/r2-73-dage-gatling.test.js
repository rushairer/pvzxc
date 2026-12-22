import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newGame,plantHere,tick,spawn} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {RECIPES,getPlant,recipeFor,costFor} from '../src/model.js';
import {DAGE_GATLING_RECIPES,DAGE_GATLING_IDS,isDageGatling} from '../src/r2-73-dage-gatling.js';
import {isBwikiPortrait,bwikiPortraitRect} from '../src/bwiki-portraits.js';
import {drawDageRound,dageSpecialRoundKind} from '../src/r2-73-dage-art.js';

const NAMES=['三线超级机枪射手','土豆超级机枪射手','坚果超级机枪射手','寒冰超级机枪射手','樱桃超级机枪射手','魅惑超级机枪射手','超级机枪大喷菇'];
function deckGame(id){const s=newGame();s.spawnTimer=1e9;s.skyTimer=1e9;s.sun=1e6;s.decks=[getPlant(id)];return s;}

test('R2-73 seven Super Gatling plants use official names with no series numbers or fusion label',()=>{
 assert.equal(DAGE_GATLING_RECIPES.length,7);
 assert.deepEqual(DAGE_GATLING_RECIPES.map(p=>p.name),NAMES);
 for(const id of DAGE_GATLING_IDS){
  const p=getPlant(id);assert.ok(p,id);assert.ok(isDageGatling(id),id);
  assert.ok(RECIPES.includes(p),id+' must be a registered recipe');
  assert.ok(p.inputs.includes('super-gatling'),id+' must fuse from the 超级机枪射手');
  assert.ok(!/\d/.test(p.name),id+' name must not carry a series number');
  assert.ok(!/融合版/.test(p.name)&&!/融合版/.test(p.desc),id);
  assert.ok(p.brotherUltimate&&p.dageGatling&&p.ultimate,id);
  assert.ok(costFor(id)>0,id);
  assert.equal(isBwikiPortrait(id),true,id+' needs official portrait art');
  assert.ok(bwikiPortraitRect(id).every(Number.isInteger),id);
 }
 assert.equal(recipeFor('threepeater','super-gatling')?.id,'three-super-gatling');
 assert.equal(recipeFor('super-gatling','potato')?.id,'potato-super-gatling');
 assert.equal(recipeFor('super-gatling','wall')?.id,'nut-super-gatling');
 assert.equal(recipeFor('super-gatling','ice-shroom')?.id,'ice-super-gatling');
 assert.equal(recipeFor('super-gatling','cherry')?.id,'cherry-super-gatling');
 assert.equal(recipeFor('super-gatling','hypno')?.id,'hypno-super-gatling');
 assert.equal(recipeFor('super-gatling','fume')?.id,'fume-super-gatling');
 assert.equal(getPlant('three-super-gatling').triple,true);
 assert.equal(getPlant('ice-super-gatling').freezeHit,10);
 assert.equal(getPlant('nut-super-gatling').hp,2000);
});

test('R2-73 every Super Gatling fires its own marked projectile and charm stays lethal-only',()=>{
 const random=Math.random;Math.random=()=>.9;try{
 for(const id of DAGE_GATLING_IDS){
  const s=deckGame(id);
  assert.ok(plantHere(s,2,0,id),id);
  spawn(s,2,'zomboni',1000);s.zombies[0].speed=0;
  let seen=null;
  for(let i=0;i<40&&!seen;i++){tick(s,.05);seen=s.bullets[0]||null;}
  assert.ok(seen,id+' should fire');
  assert.equal(seen.dageGatling,getPlant(id).dageGatling,id);
  assert.equal(seen.artPlantId,id,id);
  assert.equal(!!seen.charmOnKill,!!getPlant(id).dageCharm,id);
 }
 }finally{Math.random=random;}
});

function recorder(){
 const calls=[];const grad={addColorStop(...a){calls.push(['stop',...a]);}};
 const c=new Proxy({createRadialGradient(){return grad},createLinearGradient(){return grad},drawImage(...a){calls.push(['drawImage',...a.slice(1)]);}},{
  get(o,k){if(k in o)return o[k];return(...a)=>{for(const v of a)if(typeof v==='number')assert.ok(Number.isFinite(v),String(k));calls.push([k,...a]);};},set(o,k,v){o[k]=v;return true;}});
 return {c,calls};
}
test('R2-75 standard rounds bypass the custom painter; hypno and potato share small sprites',()=>{
 const oldDocument=globalThis.document;
 const created=[];
 globalThis.document={createElement:()=>{const r=recorder();created.push(r);return {width:0,height:0,getContext:()=>r.c};}};
 try{
  for(const id of DAGE_GATLING_IDS){
   const spec=getPlant(id),b={x:100,y:200,dageGatling:spec.dageGatling,icon:spec.roundIcon||spec.icon};
   const special=['potato','hypno'].includes(spec.dageGatling);
   assert.equal(drawDageRound(recorder().c,b,.4),special,id);
  }
  assert.equal(created.length,2);
  assert.equal(dageSpecialRoundKind({icon:'hypno-pea',artPlantId:'hypno-pea'}),'hypno');
  assert.equal(dageSpecialRoundKind({icon:'pea',artPlantId:'garlic-pea',poison:5}),'garlic');
  assert.equal(drawDageRound(recorder().c,{x:1,y:2,dageGatling:'three',icon:'fire-pea',torchLevel:1}),false);
  assert.equal(drawDageRound(recorder().c,{x:1,y:2,dageGatling:'ice',icon:'pea'}),false);
 }finally{globalThis.document=oldDocument;}
 const render=readFileSync(new URL('../src/render.js',import.meta.url),'utf8');
 assert.ok(render.includes('if(drawDageRound(c,p,s.t))continue;'));
 assert.ok(render.includes('drawRollingNutRound(c,p);continue;'));
});

test('R2-74 seven Super Gatlings complete all six staggered shots (three lanes: 18)',()=>{
 const random=Math.random;Math.random=()=>.9;
 try{
  for(const id of DAGE_GATLING_IDS){
   const s=deckGame(id);assert.ok(plantHere(s,2,0,id));
   spawn(s,2,'zomboni',1300);s.zombies[0].speed=0;
   const p=s.grid[2][0];
   for(let i=0;i<80&&s.bullets.length===0;i++)tick(s,.025);
   const lanes=id==='three-super-gatling'?3:1;
   assert.equal(s.bullets.length,lanes,id+' first shot');
   assert.equal(p.burstRemaining,5,id+' five pending shots');
   let smokeSeen=false;for(let i=0;i<20;i++){tick(s,.025);smokeSeen ||= !!s.r106Fumes?.length;}
   assert.equal(s.bullets.length,6*lanes,id+' full burst');
   assert.equal(p.burstRemaining,0,id+' complete');
   assert.ok(s.bullets.every(b=>Number.isFinite(b.x)&&Number.isFinite(b.damage)));
   if(lanes===3)for(const r of [1,2,3])assert.equal(s.bullets.filter(b=>b.row===r).length,6);
   if(id==='nut-super-gatling')assert.ok(s.bullets.every(b=>b.visualKind==='rolling-nut'&&b.icon===getPlant('pea-nut').icon&&b.through));
   if(id==='cherry-super-gatling')assert.ok(s.bullets.every(b=>b.icon==='cherry-pea'&&!b.burn&&!b.splash));
   if(id==='ice-super-gatling')assert.ok(s.bullets.every(b=>b.icon==='ice-pea'&&b.freezeHit===10));
   if(id==='hypno-super-gatling')assert.ok(s.bullets.every(b=>b.icon==='hypno-pea'&&b.charmOnKill));
   if(id==='fume-super-gatling'){assert.ok(smokeSeen);assert.ok(s.bullets.some(b=>b.damage>35&&b.speed>325));}
  }
 }finally{Math.random=random;}
});

test('R2-74 directional ultimate bullets move along their actual scattered trajectory',()=>{
 const random=Math.random;Math.random=()=>.9;
 try{
  for(const id of DAGE_GATLING_IDS.filter(x=>x!=='nut-super-gatling')){
   const s=deckGame(id);assert.ok(plantHere(s,2,0,id));
   spawn(s,2,'normal',1300);s.zombies[0].speed=0;
   const p=s.grid[2][0];p.brotherUltimateTimer=5;p.brotherUltimateShotTimer=0;
   tick(s,.02);
   assert.ok(s.bullets.length>=3,id);
   assert.ok(s.bullets.every(b=>b.r68Directed&&b.vy>0&&b.speed<325),id);
   const b=s.bullets[0],y=b.y;tick(s,.02);assert.ok(b.y>y,id);
  }
 }finally{Math.random=random;}
});

test('R2-75 giant walnut ultimate emits exactly six separate rolling walnuts and crushes multiple enemies once per ball',()=>{
 const random=Math.random;Math.random=()=>.9;
 try{
  const id='nut-super-gatling',s=deckGame(id);assert.ok(plantHere(s,2,0,id));
  for(const [row,x] of [[2,600],[2,720],[1,600]]){spawn(s,row,'normal',x);const z=s.zombies.at(-1);z.hp=z.maxHp=10000;z.speed=z.baseSpeed=0;}
  const [first,second,other]=s.zombies,initialSun=s.sun,p=s.grid[2][0];p.brotherUltimateTimer=5;
  tick(s,.02);
  const balls=s.bullets.slice();assert.equal(balls.length,6);
  assert.ok(balls.every(b=>b.visualKind==='dage-giant-nut'&&b.icon==='pea-wall'&&b.through&&b.damage===600));
  assert.equal(new Set(balls.map(b=>b.hit)).size,6);
  assert.equal(new Set(balls.map(b=>b.delay)).size,6);
  for(let i=0;i<160;i++)tick(s,.025);
  assert.equal(first.hp,6400);assert.equal(second.hp,6400);assert.equal(other.hp,10000);
  assert.equal(s.sun,initialSun);assert.equal(s.suns.length,0);
  assert.ok(balls.every(b=>b.hit.size===2));
  assert.ok(s.bullets.every(b=>balls.includes(b)),'no extra bowling balls or ordinary shots during ultimate');
 }finally{Math.random=random;}
});
test('R2-75 ordinary super gatling uses the normal pea icon, rather than its plant id',()=>{
 const random=Math.random;Math.random=()=>.9;
 try{const s=deckGame('super-gatling');assert.ok(plantHere(s,2,0,'super-gatling'));spawn(s,2,'normal',1300);
  for(let i=0;i<60&&!s.bullets.length;i++)tick(s,.025);
  assert.equal(s.bullets[0].icon,'pea');assert.equal(s.bullets[0].artPlantId,'super-gatling');
 }finally{Math.random=random;}
});

test('R2-76 standard and fused Super Gatlings use a single burst clock, six rounds spaced 0.09 s',()=>{
 const random=Math.random;Math.random=()=>.9;
 try{
  for(const id of ['super-gatling',...DAGE_GATLING_IDS]){
   const s=deckGame(id);assert.ok(plantHere(s,2,0,id));
   spawn(s,2,'normal',1430);const z=s.zombies[0];z.speed=z.baseSpeed=0;z.hp=z.maxHp=1e6;
   const counts=[],laneCount=id==='three-super-gatling'?3:1;
   let prev=0;for(let i=0;i<230;i++){tick(s,.01);if(s.bullets.length>prev){assert.equal(s.bullets.length-prev,laneCount,id);counts.push(s.t);prev=s.bullets.length;}}
   assert.ok(counts.length>=7,id);
   for(let i=1;i<6;i++)assert.ok(Math.abs(counts[i]-counts[i-1]-.09)<.011,id+' shot '+i+' gap '+(counts[i]-counts[i-1]));
   assert.ok(Math.abs(counts[6]-counts[0]-1.5)<.021,id+' volley gap');
  }
 }finally{Math.random=random;}
});


test('R2-76 resume a six-shot burst and preserve giant walnut ultimate without duplication',()=>{
 const random=Math.random;Math.random=()=>.9;
 try{
  const id='nut-super-gatling',s=deckGame(id);assert.ok(plantHere(s,2,0,id));
  spawn(s,2,'normal',1430);s.zombies[0].speed=s.zombies[0].baseSpeed=0;
  for(let i=0;i<80&&!s.bullets.length;i++)tick(s,.01);
  assert.equal(s.grid[2][0].burstRemaining,5);
  s.decks=newGame().decks;let restored=restoreSnapshot(makeSnapshot(s));
  assert.equal(restored.grid[2][0].burstRemaining,5);
  for(let i=0;i<50;i++)tick(restored,.01);
  assert.equal(restored.bullets.length,6);
  restored.grid[2][0].brotherUltimateTimer=5;tick(restored,.01);
  const old=restored.bullets.filter(b=>b.visualKind==='dage-giant-nut');assert.equal(old.length,6);
  restored=restoreSnapshot(makeSnapshot(restored));
  assert.equal(restored.grid[2][0].dageNutUltimateFired,true);
  tick(restored,.01);
  assert.equal(restored.bullets.filter(b=>b.visualKind==='dage-giant-nut').length,6);
 }finally{Math.random=random;}
});

test('R2-76 migrate old live bullets on continue without changing transformed bullets',()=>{
 const s=deckGame('nut-super-gatling');
 const shot=(id,props)=>({x:500,y:400,originX:400,row:2,life:3,speed:325,damage:30,artPlantId:id,hit:new Set([7]),torchCells:new Set(),...props});
 s.bullets=[
  shot('nut-super-gatling',{icon:'rolling-nut',visualKind:'rolling-nut',through:false}),
  shot('cherry-super-gatling',{icon:'cherry-super-gatling',burn:3,splash:{damage:5,radius:.45}}),
  shot('three-super-gatling',{icon:'three-super-gatling'}),
  shot('super-gatling',{icon:'super-gatling'}),
  shot('hypno-super-gatling',{icon:'hypno-super-gatling'}),
  shot('ice-super-gatling',{icon:'pea',freezeHit:0,torchCells:new Set([3])})
 ];
 s.decks=newGame().decks;const b=restoreSnapshot(makeSnapshot(s)).bullets;
 assert.deepEqual(b.map(v=>v.icon),['pea-wall','cherry-pea','pea','pea','hypno-pea','pea']);
 assert.equal(b[0].through,true);assert.equal(b[1].burn,0);assert.equal(b[1].splash,undefined);assert.equal(b[4].charmOnKill,true);assert.equal(b[5].freezeHit,0);
 assert.ok(b.every(v=>v.hit.has(7)&&v.damage===30&&v.x===500));
});

test('R2-76 naturally triggered nut ultimate really rolls six balls in real gameplay',()=>{
 const random=Math.random;Math.random=()=>0;
 try{
  const s=deckGame('nut-super-gatling');assert.ok(plantHere(s,2,0,'nut-super-gatling'));
  spawn(s,2,'normal',1300);s.zombies[0].speed=s.zombies[0].baseSpeed=0;
  for(let i=0;i<100&&!s.bullets.length;i++)tick(s,.01);
  assert.equal(s.bullets.length,6);
  assert.ok(s.bullets.every(b=>b.visualKind==='dage-giant-nut'));
  assert.ok(s.grid[2][0].brotherUltimateTimer>0);
 }finally{Math.random=random;}
 });

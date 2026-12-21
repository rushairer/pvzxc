import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newGame,plantHere,tick,spawn} from '../src/engine.js';
import {RECIPES,getPlant,recipeFor,costFor} from '../src/model.js';
import {DAGE_GATLING_RECIPES,DAGE_GATLING_IDS,isDageGatling} from '../src/r2-73-dage-gatling.js';
import {isBwikiPortrait,bwikiPortraitRect} from '../src/bwiki-portraits.js';
import {drawDageRound} from '../src/r2-73-dage-art.js';

const NAMES=['三线超级机枪射手','土豆超级机枪射手','坚果超级机枪射手','寒冰超级机枪射手','樱桃超级机枪射手','魅惑超级机枪射手','超级机枪大喷菇'];
function deckGame(id){const s=newGame();s.spawnTimer=1e9;s.skyTimer=1e9;s.sun=1e6;s.decks=[getPlant(id)];return s;}

test('R2-73 seven Super Gatling plants use official names with no series numbers or fusion label',()=>{
 assert.equal(DAGE_GATLING_RECIPES.length,7);
 assert.deepEqual(DAGE_GATLING_RECIPES.map(p=>p.name),NAMES);
 for(const id of DAGE_GATLING_IDS){
  const p=getPlant(id);assert.ok(p,id);assert.ok(isDageGatling(id),id);
  assert.ok(RECIPES.includes(p),id+' must be a registered recipe');
  assert.ok(p.inputs.includes('super-gatling'),id+' must fuse from the 大哥');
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
});

function recorder(){
 const calls=[];const grad={addColorStop(...a){calls.push(['stop',...a]);}};
 const c=new Proxy({createRadialGradient(){return grad},createLinearGradient(){return grad},drawImage(...a){calls.push(['drawImage',...a.slice(1)]);}},{
  get(o,k){if(k in o)return o[k];return(...a)=>{for(const v of a)if(typeof v==='number')assert.ok(Number.isFinite(v),String(k));calls.push([k,...a]);};},set(o,k,v){o[k]=v;return true;}});
 return {c,calls};
}
test('R2-73 projectile art is distinct for all seven kinds and wired after dedicated rounds',()=>{
 const oldDocument=globalThis.document;
 const created=[];
 globalThis.document={createElement:()=>{const r=recorder();created.push(r);return {width:0,height:0,getContext:()=>r.c};}};
 try{
  const signatures=new Set();
  for(const id of DAGE_GATLING_IDS){
   const kind=getPlant(id).dageGatling,{c}=recorder();
   assert.equal(drawDageRound(c,{x:100,y:200,dageGatling:kind},.4),true,kind);
   const baked=created.at(-1);
   assert.ok(baked.calls.length>20,kind+' should bake a detailed sprite');
   signatures.add(JSON.stringify(baked.calls));
  }
  assert.equal(signatures.size,7,'each projectile kind must look different');
  assert.equal(drawDageRound(recorder().c,{x:1,y:2}),false);
  assert.equal(drawDageRound(recorder().c,{x:1,y:2,dageGatling:'three',icon:'fire-pea',torchLevel:1}),false);
  assert.equal(drawDageRound(recorder().c,{x:1,y:2,dageGatling:'ice',icon:'pea'}),false);
 }finally{globalThis.document=oldDocument;}
 const render=readFileSync(new URL('../src/render.js',import.meta.url),'utf8');
 assert.ok(render.includes("import {drawDageRound} from './r2-73-dage-art.js';"));
 assert.ok(render.indexOf('if(drawDageRound(c,p,s.t))continue;')<render.indexOf('if(drawR2_68Round(c,p,s.t))continue;'));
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
   if(id==='nut-super-gatling')assert.ok(s.bullets.every(b=>b.visualKind==='rolling-nut'));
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

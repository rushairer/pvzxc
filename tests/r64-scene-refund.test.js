import test from 'node:test';import assert from 'node:assert/strict';
import {newTravel,nextSurvivalRound,survivalSceneRefund,plantHere,tick,boardFor} from '../src/engine.js';
import {costFor,createPlant,getPlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot,saveTravel,loadTravel} from '../src/save.js';
import {CLASSIC_BRANCHES,classicRoundList} from '../src/classic-travel.js';
const won=s=>{s.phase='won';s.classic.settled=true;s.classic.offers=[];s.classic.enemyPending=0;return s;};
const db=()=>{const data=new Map();return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};};
test('R64 every scene change in all six classic branches refunds surviving plants once; same stage keeps formation',()=>{
 for(const branch of CLASSIC_BRANCHES){const rounds=classicRoundList(branch.id);for(let i=0;i<rounds.length-1;i++){
  const old=rounds[i],next=rounds[i+1],s=won(newTravel(old.id));s.sun=1000;s.coins=321;s.classic.points=777;s.classic.traits=['临时补种'];s.cooldowns.pea=3;s.grid[0][0]=createPlant('pea');s.grid[0][0].hp=1;s.grid[0][1]=createPlant('xc-end-cherry-gatling');s.grid[0][2]=createPlant('wall');s.grid[0][2].hp=0;const val=costFor('pea')+costFor('xc-end-cherry-gatling'),before=structuredClone(s);
  const quote=survivalSceneRefund(s),n=nextSurvivalRound(s);assert.deepEqual(s,before,'quote and transfer must not mutate old won save');assert.equal(n.levelId,next.id);assert.equal(n.coins,321);assert.equal(n.classic.points,777);assert.deepEqual(n.classic.traits,['临时补种']);assert.equal(n.cooldowns.pea,3);
  if(old.stage===next.stage){assert.equal(quote,null);assert.equal(n.sun,1000);assert.equal(n.grid[0][0].id,'pea');assert.equal(n.grid[0][1].id,'xc-end-cherry-gatling');}
  else{assert.deepEqual(quote,{sun:val,scene:next.sceneName,levelId:next.id});assert.equal(n.sun,1000+val);assert.ok(n.grid.flat().every(p=>p===null));assert.equal(survivalSceneRefund(n),null);assert.equal(nextSurvivalRound(n),null);assert.match(n.message,/返还/);}
 }}
});
test('R64 real fusion and independent layers are fully included, no HP depreciation or extra repair surcharge',()=>{
 const s=newTravel('classic-survival-9',['lilypad','pea','pumpkin','cherry','wall','puff']);s.sun=20000;s.classic.traits=['临时补种'];
 assert.ok(plantHere(s,2,1,'lilypad'));assert.ok(plantHere(s,2,1,'pea'));assert.ok(plantHere(s,2,1,'pea'));assert.equal(s.grid[2][1].id,'repeater');assert.ok(plantHere(s,2,1,'pumpkin'));assert.ok(plantHere(s,2,2,'lilypad'));assert.ok(plantHere(s,0,0,'wall'));s.grid[2][1].hp=10;s.grid[2][1].cover=1;
 const a=s.sun,expected=costFor('repeater')+costFor('pumpkin')+2*costFor('lilypad')+costFor('wall');won(s);const n=nextSurvivalRound(s);assert.equal(n.sun,a+expected);assert.equal(n.levelId,'classic-survival-10');assert.equal(survivalSceneRefund(s).sun,expected);
});
test('R64 standalone flowerpots, occupied fusion bases and separately attached shells count exactly once',()=>{
 const s=won(newTravel('classic-survival-15'));s.sun=10;
 const p=createPlant('pea');p.platform='roof';p.platformPlantId='v6-wall-flowerpot';p.platformHp=100;p.pumpkinShell=true;p.shellPlantId='garlic-pumpkin';p.cover=1;s.grid[0][0]=p;s.grid[0][1]=createPlant('flowerpot');const q=createPlant('wall');q.pumpkinShell=true;q.cover=0;s.grid[0][2]=q;
 const expected=costFor('pea')+costFor('v6-wall-flowerpot')+costFor('garlic-pumpkin')+costFor('flowerpot')+costFor('wall');assert.equal(survivalSceneRefund(s).sun,expected);assert.equal(nextSurvivalRound(s).sun,10+expected);
});
test('R64 stage refund above 50000 survives save/reload and ticks, then ceiling recedes as spent',()=>{
 const s=won(newTravel('classic-survival-3',['pea']));s.sun=49990;s.grid[0][0]=createPlant('xc-end-cherry-gatling');const expected=s.sun+costFor('xc-end-cherry-gatling'),n=nextSurvivalRound(s),storage=db();assert.ok(expected>50000);assert.equal(n.sun,expected);saveTravel(n,storage);const r=loadTravel(storage,'classic-survival');assert.equal(r.sun,expected);assert.equal(r.classic.refundCeiling,expected);r.spawnTimer=999;r.skyTimer=999;tick(r,.05);assert.equal(r.sun,expected);assert.ok(plantHere(r,0,0,'pea'));tick(r,.05);assert.equal(r.sun,expected-100);assert.equal(r.classic.refundCeiling,expected-100);r.sun=49999;tick(r,.05);assert.equal(r.classic.refundCeiling,0);r.sun=51000;tick(r,.05);assert.equal(r.sun,50000);
});
test('R64 final victory and unready intermission cannot advance or credit twice, old snapshots remain compatible',()=>{
 const s=newTravel('classic-survival-3');s.grid[0][0]=createPlant('pea');assert.equal(survivalSceneRefund(s),null);assert.equal(nextSurvivalRound(s),null);s.phase='won';assert.equal(nextSurvivalRound(s),null);won(s);const old=makeSnapshot(s);delete old.state.classic.refundCeiling;const restored=restoreSnapshot(old);assert.equal(restored.classic.refundCeiling,0);assert.equal(nextSurvivalRound(restored).sun,s.sun+100);const last=won(newTravel('classic-survival-21'));assert.equal(survivalSceneRefund(last),null);assert.equal(nextSurvivalRound(last),null);
});

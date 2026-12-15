import test from 'node:test';
import assert from 'node:assert/strict';
import {WIND_MYSTERY_CHALLENGE,readTravelProgress,travelSaveKey,rewardLabel} from '../src/levels.js';
import {newTravel,newAdventure,plantHere,tick} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot,saveTravel,listCampaignSaves} from '../src/save.js';
import {WIND_SUN,WIND_EMPEROR} from '../src/r2-6-wind-sun.js';
import {WIND_CHALLENGE_ID,mysteryAvailable} from '../src/r88-mystery.js';
import {createPlant,getPlant} from '../src/model.js';
import {drawWindSun} from '../src/r2-6-wind-art.js';
test('fifth mystery challenge actually awards Wind Emperor after victory, with isolated save and cross-mode slot',()=>{
 const l=WIND_MYSTERY_CHALLENGE;
 assert.equal(l.id,WIND_CHALLENGE_ID);assert.equal(l.number,5);assert.equal(l.flags,3);assert.equal(l.spawnCount,72);assert.equal(l.name,'神秘挑战 · 风皇向日葵');
 assert.deepEqual(l.required,[WIND_EMPEROR,WIND_SUN,'blover']);assert.ok(l.enemies.includes('balloon')&&l.enemies.includes('garg'));
 assert.equal(rewardLabel(l,getPlant),'神秘卡槽（风皇向日葵）');
 const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
 const trial=newTravel(l.id);assert.equal(mysteryAvailable(trial,WIND_EMPEROR),false);assert.ok(trial.decks.some(p=>p.id===WIND_EMPEROR));
 saveTravel(trial,storage);assert.ok(map.has(travelSaveKey(l.id)));assert.equal(readTravelProgress(storage).completedLevels.includes(l.id),false);
 const resumed=restoreSnapshot(makeSnapshot(trial));assert.equal(resumed.levelId,l.id);
 trial.spawnCount=l.spawnCount;trial.zombies=[];tick(trial,.05);
 assert.equal(trial.phase,'won');assert.ok(mysteryAvailable(trial,WIND_EMPEROR));saveTravel(trial,storage);
 const progress=readTravelProgress(storage);assert.ok(progress.completedLevels.includes(l.id));assert.ok(listCampaignSaves(storage).some(p=>p.id===l.id));
 const next=newTravel('classic-survival',null,progress);assert.ok(mysteryAvailable(next,WIND_EMPEROR));
 next.sun=2000;next.mysterySeed=WIND_EMPEROR;next.mysteryCooldown=0;assert.ok(plantHere(next,0,0,WIND_EMPEROR,{mystery:true}));assert.equal(next.grid[0][0].id,WIND_EMPEROR);
 const adventure=restoreSnapshot(makeSnapshot(newAdventure('adventure-10')),progress);assert.ok(mysteryAvailable(adventure,WIND_EMPEROR));
});
function trace(){
 const calls=[],alpha=[],stack=[];const geometry=new Set(['beginPath','closePath','ellipse','moveTo','lineTo','bezierCurveTo','quadraticCurveTo','translate','rotate','scale']);
 const c=new Proxy({globalAlpha:1,save(){stack.push(this.globalAlpha);},restore(){this.globalAlpha=stack.pop();},createRadialGradient(){return {addColorStop(){}};}},{get(o,k){if(k in o)return o[k];return (...v)=>{if(geometry.has(k))calls.push([k,...v]);};},set(o,k,v){o[k]=v;if(k==='globalAlpha')alpha.push(v);return true;}});
 return {c,calls,alpha,stack};
}
test('Wind Emperor is the same full Sunwind silhouette, only translucent; no crown or extra propeller',()=>{
 for(const blowing of [false,true]){
  const a=trace(),b=trace(),p=createPlant(WIND_SUN),q=createPlant(WIND_EMPEROR);
  p.windBlowing=q.windBlowing=blowing;
  const before=structuredClone(q);assert.ok(drawWindSun(a.c,p,0,true));assert.ok(drawWindSun(b.c,q,0,true));
  assert.deepEqual(b.calls,a.calls,'same geometry including all 21 petals');
  assert.ok(b.alpha.some(x=>x>0&&x<1));assert.ok(a.alpha.every(x=>x===1));
  assert.equal(b.c.globalAlpha,1);assert.equal(a.stack.length,0);assert.equal(b.stack.length,0);assert.deepEqual(q,before);
 }
});

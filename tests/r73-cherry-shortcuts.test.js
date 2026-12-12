import test from 'node:test';import assert from 'node:assert/strict';
import {getPlant,recipeForMode,costFor} from '../src/model.js';
import {newTravel,plantHere} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
const shooters=['pea','cherry-shooter','super-cherry','xc-ultimate-cherry','xc-final-cherry','xc-end-cherry'],bombs=['cherry','second-cherry','third-cherry'];
test('R73 weighted cherry shortcuts preserve existing species, prices, mode restrictions and save',()=>{for(let i=0;i<5;i++)for(let j=0;j<3;j++){const n=i+j+1,a=shooters[i],b=bombs[j];if(n>5){assert.equal(recipeForMode('travel',a,b),null);continue;}const id=shooters[n];for(const [x,y] of [[a,b],[b,a]])assert.equal(recipeForMode('travel',x,y)?.id,id);assert.equal(costFor(a)+costFor(b),costFor(id));assert.equal(recipeForMode('adventure',a,b)?.id??null,n<=2?id:null);const s=newTravel('classic-survival');s.sun=30000;s.sleepPlanting=true;s.decks=[getPlant(a),getPlant(b)];assert.ok(plantHere(s,2,2,a));assert.ok(plantHere(s,2,2,b));assert.equal(s.grid[2][2].id,id);assert.equal(restoreSnapshot(makeSnapshot(s)).grid[2][2].id,id);}});

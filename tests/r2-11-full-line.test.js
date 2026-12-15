import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,newTravel,newAdventure,boardFor,spawn,tick,plantHere} from '../src/engine.js';
import {createPlant,getPlant,recipeFor,costFor} from '../src/model.js';
import {makeSnapshot,restoreSnapshot,saveTravel,listCampaignSaves} from '../src/save.js';
import {FULL_LINE_SHOOTER,FULL_LINE_CHALLENGE_ID,mysteryAvailable,isMysteryPlant} from '../src/r88-mystery.js';
import {FULL_LINE_MYSTERY_CHALLENGE,readTravelProgress,travelSaveKey,rewardLabel} from '../src/levels.js';
import {R2_11_IDS,FULL_LINE_BARREL_PORTS,drawFullLinePlant,drawFullLineRound,fullLinePose} from '../src/r2-11-full-line-art.js';

function trace(){
 const calls=[],stack=[],gradient=()=>({addColorStop(){}});
 const c=new Proxy({globalAlpha:1,save(){stack.push(this.globalAlpha);},restore(){stack.pop();},createLinearGradient:gradient,createRadialGradient:gradient},{
  get(o,k){if(k in o)return o[k];return (...a)=>calls.push([String(k),...a]);},
  set(o,k,v){o[k]=v;return true;}
 });
 return {c,calls,stack};
}
function step(s,seconds){for(let i=0;i<Math.round(seconds/.05);i++)tick(s,.05);}
function firingBoard(rows){
 const s=rows===6?newTravel(FULL_LINE_CHALLENGE_ID):newGame(),B=boardFor(s);
 s.spawnTimer=s.skyTimer=9999;s.sun=10000;s.grid[0][1]=createPlant(FULL_LINE_SHOOTER);
 for(let r=0;r<B.rows;r++){spawn(s,r,'normal',B.x+3.5*B.cw);Object.assign(s.zombies.at(-1),{hp:10000,maxHp:10000,speed:0,baseSpeed:0,attack:0});}
 return {s,B};
}
test('R2-11 registers the fivepeater + threepeater mystery fusion and one-head multi-port portrait',()=>{
 const spec=getPlant(FULL_LINE_SHOOTER);
 assert.equal(recipeFor('fivepeater','threepeater').id,FULL_LINE_SHOOTER);
 assert.equal(spec.name,'全线射手');assert.equal(spec.mystery,true);assert.equal(spec.ultimate,false);
 assert.equal(spec.fullLine,true);assert.equal(spec.interval,getPlant('fivepeater').interval);
 assert.equal(isMysteryPlant(FULL_LINE_SHOOTER),true);assert.deepEqual(R2_11_IDS,[FULL_LINE_SHOOTER]);
 const p=createPlant(FULL_LINE_SHOOTER),before=structuredClone(p),a=trace();
 assert.ok(drawFullLinePlant(a.c,p,0,false));assert.deepEqual(p,before);assert.equal(a.stack.length,0);
 assert.equal(FULL_LINE_BARREL_PORTS.length,15);
 assert.equal(new Set(FULL_LINE_BARREL_PORTS.map(q=>q.x)).size,1,'all 15 barrel mouths share one vertical axis');
 assert.equal(new Set(FULL_LINE_BARREL_PORTS.map(q=>q.y)).size,15,'all barrel mouths occupy distinct vertical positions');
 assert.deepEqual(FULL_LINE_BARREL_PORTS.map(q=>q.y),[...FULL_LINE_BARREL_PORTS.map(q=>q.y)].sort((x,y)=>x-y));
 const ports=a.calls.filter(q=>q[0]==='ellipse'&&Math.abs(q[1]-41)<1e-8&&Math.abs(q[3]-1.65)<1e-8&&Math.abs(q[4]-1.25)<1e-8);
 assert.equal(ports.length,15,'render exactly fifteen separate ports in one column');
 assert.equal(new Set(ports.map(q=>q[1])).size,1);
 assert.equal(new Set(ports.map(q=>q[2])).size,15);
 assert.equal(fullLinePose({attackFx:.24},0,false).attack,1);
 assert.equal(drawFullLinePlant(trace().c,{id:'pea'},0,false),false);
});
test('R2-12 renders full-line peas at the exact shared edge-to-edge spacing',()=>{
 const spacing=540/Math.ceil(540/16),a=trace();
 assert.ok(drawFullLineRound(a.c,{x:100,y:200,speed:325,fullLineVolleyId:7,fullLineSpacing:spacing}));
 const body=a.calls.find(q=>q[0]==='ellipse'&&Math.abs(q[3]-8.5)<1e-8&&Math.abs(q[4]-spacing/2)<1e-8);
 assert.ok(body,'the visible pea has exactly the vertical diameter of one volley interval');
 assert.equal(drawFullLineRound(trace().c,{x:0,y:0,icon:'pea'}),false);
});
test('R2-11 fusion creates the mystery plant and enables its card slot',()=>{
 const s=newGame();s.sun=10000;s.decks=[getPlant('threepeater')];s.grid[2][3]=createPlant('fivepeater');
 assert.ok(plantHere(s,2,3,'threepeater'));assert.equal(s.grid[2][3].id,FULL_LINE_SHOOTER);
 assert.ok(s.mysteryPlants.includes(FULL_LINE_SHOOTER));assert.equal(mysteryAvailable(s,FULL_LINE_SHOOTER),true);
 assert.equal(s.sun,10000-costFor('threepeater'));
});
for(const rows of [5,6])test('R2-11 full-line volley forms one edge-touching column and damages every lane exactly once ('+rows+' rows)',()=>{
 const {s,B}=firingBoard(rows);step(s,.7);
 const volley=s.bullets.filter(b=>b.fullLineVolleyId!==undefined),expected=Math.ceil(B.rows*B.ch/16);
 assert.equal(volley.length,expected);assert.equal(new Set(volley.map(b=>b.fullLineVolleyId)).size,1);
 assert.ok(volley.every(b=>Math.abs(b.fullLineSpacing-B.ch*B.rows/expected)<1e-8),'each rendered pea stores the exact touching diameter');
 const ordered=[...volley].sort((a,b)=>a.y-b.y);
 assert.ok(ordered.every((b,i)=>i===0||Math.abs((b.y-ordered[i-1].y)-B.rows*B.ch/expected)<1e-6));
 assert.deepEqual([...new Set(ordered.map(b=>b.row))],Array.from({length:rows},(_,i)=>i));
 step(s,.7);assert.deepEqual(s.zombies.map(z=>z.hp),Array(rows).fill(9980));
});
test('R2-11 sixth six-row pool mystery challenge saves independently and unlocks Full-line Shooter across modes',()=>{
 const l=FULL_LINE_MYSTERY_CHALLENGE;
 assert.equal(l.id,FULL_LINE_CHALLENGE_ID);assert.equal(l.number,6);assert.equal(l.map,'pool');assert.equal(l.sourceRows,6);
 assert.equal(l.flags,4);assert.equal(l.spawnCount,96);assert.deepEqual(l.required,[FULL_LINE_SHOOTER,'fivepeater','threepeater']);
 assert.equal(rewardLabel(l,getPlant),'神秘卡槽（全线射手）');
 const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
 const trial=newTravel(l.id);assert.equal(boardFor(trial).rows,6);assert.equal(mysteryAvailable(trial,FULL_LINE_SHOOTER),false);
 assert.ok(trial.decks.some(p=>p.id===FULL_LINE_SHOOTER));saveTravel(trial,storage);
 assert.ok(map.has(travelSaveKey(l.id)));assert.equal(readTravelProgress(storage).completedLevels.includes(l.id),false);
 assert.equal(restoreSnapshot(makeSnapshot(trial)).levelId,l.id);
 trial.spawnCount=l.spawnCount;trial.zombies=[];tick(trial,.05);
 assert.equal(trial.phase,'won');assert.equal(mysteryAvailable(trial,FULL_LINE_SHOOTER),true);saveTravel(trial,storage);
 const progress=readTravelProgress(storage);assert.ok(progress.completedLevels.includes(l.id));assert.ok(listCampaignSaves(storage).some(p=>p.id===l.id));
 const next=newTravel('classic-survival',null,progress);assert.equal(mysteryAvailable(next,FULL_LINE_SHOOTER),true);
 next.sun=3000;next.mysterySeed=FULL_LINE_SHOOTER;next.mysteryCooldown=0;
 assert.ok(plantHere(next,0,0,FULL_LINE_SHOOTER,{mystery:true}));assert.equal(next.grid[0][0].id,FULL_LINE_SHOOTER);
 const adventure=restoreSnapshot(makeSnapshot(newAdventure('adventure-10')),progress);assert.ok(mysteryAvailable(adventure,FULL_LINE_SHOOTER));
});

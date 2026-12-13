import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,newAdventure,newTravel,boardFor,plantHere,canPlantHere,r83Targets,fusionTargets,tick,dropGlove} from '../src/engine.js';
import {createPlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {r83Event,r83Prune,drawR83Feedback,R83_FX_LIMIT} from '../src/r83-feedback.js';
const cat='fusion-potato',fort='fortress-nut';
const put=(s,r,c,ids)=>ids.forEach((id,i)=>s.grid[r][c+i]=createPlant(id));
test('R83 catalyst footprint is available in legacy and adventure modes without changing state',()=>{
 for(const s of [newGame(),newAdventure('adventure-11'),newTravel('classic-survival')]){
  s.specialSeed=cat;s.sun=1000;s.graves=[];put(s,0,2,['wall','tallnut','wall']);
  const before=JSON.stringify(makeSnapshot(s).state);
  assert.ok(r83Targets(s,cat,{special:true}).some(q=>q.row===0&&q.col===3&&q.start===2&&q.width===3));
  assert.ok(fusionTargets(s,cat,{special:true}).some(q=>q.row===0&&q.col===3));
  assert.equal(JSON.stringify(makeSnapshot(s).state),before);
  assert.equal(s.r83Fx,undefined);
  assert.ok(plantHere(s,0,3,cat,{special:true}));assert.equal(s.sun,900);
  assert.deepEqual(s.fusionCards,{[fort]:1});assert.equal(s.r83Fx[0].kind,'fusion');
  assert.equal(s.r83Fx[0].start,2);assert.equal(s.r83Fx[0].width,3);
 }
});
test('R83 guided lesson cannot be bypassed by using catalyst on a neighboring center',()=>{
 const s=newAdventure('adventure-13');s.tutorialStep=2;s.sun=1000;s.specialSeed=cat;
 put(s,2,0,['wall','tallnut','wall']);
 const before=JSON.stringify(makeSnapshot(s).state);
 assert.equal(canPlantHere(s,2,1,cat,{special:true}),false);
 assert.equal(plantHere(s,2,1,cat,{special:true}),false);
 assert.equal(JSON.stringify(makeSnapshot(s).state),before);
 assert.equal(s.r83Fx,undefined);
});
test('R83 earned cards highlight complete legal ground and armor from both halves; invalid drops do not emit animation',()=>{
 const s=newTravel('classic-survival');s.sun=5000;s.graves=[];s.fusionCards[fort]=1;
 s.grid[0][1]=createPlant('wall');
 const before=JSON.stringify(makeSnapshot(s).state),opts={fusionCard:true};
 const targets=r83Targets(s,fort,opts);
 assert.ok(targets.some(q=>q.row===1&&q.col===1&&q.width===2));
 assert.ok(!targets.some(q=>q.row===0&&q.col===0));
 assert.ok(!targets.some(q=>q.col===boardFor(s).cols-1));
 assert.equal(JSON.stringify(makeSnapshot(s).state),before);
 assert.equal(plantHere(s,0,0,fort,opts),false);assert.equal(s.r83Fx,undefined);
 s.sleepPlanting=true;assert.ok(plantHere(s,1,1,fort,opts));
 assert.equal(s.grid[1][1],s.grid[1][2]);assert.ok(s.grid[1][1].sleeping);assert.equal(s.sun,5000);
 assert.equal(s.r83Fx[0].kind,'plant');assert.equal(s.r83Fx[0].width,2);
 s.fusionCards['armed-pumpkin']=1;
 assert.deepEqual(r83Targets(s,'armed-pumpkin',opts),[{row:1,col:1,start:1,width:2}]);
 assert.ok(plantHere(s,1,2,'armed-pumpkin',opts));assert.equal(s.r83Fx[1].start,1);assert.equal(s.grid[1][1].cover,12000);
 const restored=restoreSnapshot(makeSnapshot(s));assert.equal(restored.grid[1][1],restored.grid[1][2]);assert.equal(restored.r83Fx,undefined);assert.deepEqual(restored.fusionCards,{});
});
test('R83 roof fusion preserves all three underlying pots; overlapping glove move keeps correct supports',()=>{
 const s=newAdventure('adventure-38');s.grid=s.grid.map(r=>r.map(()=>null));s.specialSeed=cat;s.sun=1000;
 for(let i=1;i<=3;i++){const p=createPlant('chomper');p.platform='roof';p.platformHp=200+i;s.grid[1][i]=p;}
 assert.ok(plantHere(s,1,2,cat,{special:true}));
 assert.deepEqual(s.grid[1].slice(1,4).map(p=>p.id),['flowerpot','flowerpot','flowerpot']);
 assert.ok(plantHere(s,1,1,'giant-chomper',{fusionCard:true}));
 const p=s.grid[1][1];s.tool='glove';s.gloveMode='plant';
 assert.ok(dropGlove(s,{kind:'plant',row:1,col:2,entity:p},1,3));
 assert.equal(s.grid[1][1].id,'flowerpot');assert.equal(s.grid[1][2],p);assert.equal(s.grid[1][3],p);
 assert.deepEqual(p.giantBases.map(b=>b.hp),[202,203]);
});
test('R83 bounded effect queue freezes on pause, expires, supports reduced motion, and never edits state while drawing',()=>{
 const s=newGame();s.skyTimer=999;s.spawnTimer=999;
 for(let i=0;i<30;i++)r83Event(s,'fusion',1,2,3);
 assert.equal(s.r83Fx.length,R83_FX_LIMIT);s.paused=true;tick(s,.05);assert.equal(s.t,0);
 let depth=0,n=0;const c=new Proxy({save(){depth++;},restore(){depth--;}},{get:(o,k)=>k in o?o[k]:(...a)=>{n++;for(const v of a)if(typeof v==='number')assert.ok(Number.isFinite(v));}});
 const before=JSON.stringify(s);drawR83Feedback(c,s,boardFor(s),[{row:1,col:3,start:2,width:3}],false);assert.equal(depth,0);assert.ok(n>30);assert.equal(JSON.stringify(s),before);
 n=0;drawR83Feedback(c,s,boardFor(s),[],true);assert.equal(depth,0);assert.ok(n>0);assert.equal(JSON.stringify(s),before);
 s.paused=false;for(let i=0;i<20;i++)tick(s,.05);assert.deepEqual(s.r83Fx,[]);r83Prune(s);
});

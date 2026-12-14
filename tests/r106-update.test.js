import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,spawn,tick,boardFor,ZOMBIE_TYPES} from '../src/engine.js';
import {getPlant,createPlant} from '../src/model.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {zombieHealthLayers,plantCoverMax} from '../src/r106-health.js';
import {R106_IDS,drawR106Plant,drawR106Fumes,r106FumeDots} from '../src/r106-art.js';
import {paintPlant} from '../src/render.js';
test('R106 actual fume damages every valid zombie immediately, no moving bullet and no extra damage from fixed smoke',()=>{
 const s=newGame(),B=boardFor(s),col=1,row=2,x=B.x+(col+.5)*B.cw;
 s.spawnTimer=999;s.skyTimer=999;s.grid[row][col]=createPlant('fume');s.grid[row][col].fireTimer=0;
 const add=(r,dx,type='normal',extra={})=>{spawn(s,r,type,x+dx);const z=s.zombies.at(-1);Object.assign(z,{speed:0,baseSpeed:0,attack:0},extra);return z;};
 const a=add(row,B.cw,'cone'),b=add(row,4.4*B.cw),outside=add(row,4.6*B.cw),behind=add(row,-B.cw),other=add(row+1,B.cw),ally=add(row,2*B.cw,'normal',{charmed:true}),air=add(row,3*B.cw,'balloon');
 tick(s,.05);assert.equal(a.hp,380);assert.equal(a.armor,180);assert.equal(b.hp,180);assert.equal(outside.hp,200);assert.equal(behind.hp,200);assert.equal(other.hp,200);assert.equal(ally.hp,200);assert.equal(air.hp,ZOMBIE_TYPES.balloon.hp);assert.equal(s.bullets.length,0);assert.equal(s.r106Fumes.length,1);
 const f=s.r106Fumes[0],dots=r106FumeDots(f);assert.ok(dots.every(d=>d.x>=f.x&&d.x<=f.x2));assert.deepEqual(r106FumeDots({...f,life:.1}),dots);for(let i=0;i<8;i++)tick(s,.05);assert.equal(a.hp,380);assert.equal(b.hp,180);assert.equal(s.r106Fumes.length,0);assert.equal(s.bullets.length,0);
 assert.equal(getPlant('fume').range,4.5);assert.equal(getPlant('fume').damage,20);assert.equal(getPlant('fume').interval,1.5);
 assert.equal(restoreSnapshot(makeSnapshot(s)).r106Fumes,undefined);
});
test('R106 separate real HP layers include full armor, damaged armor and body; persisted and legacy armor maxima',()=>{
 const s=newGame();spawn(s,0,'bucket');const z=s.zombies[0];assert.equal(z.armorMax,400);z.hp=500;z.armor=300;
 assert.deepEqual(zombieHealthLayers(z),{body:200,bodyMax:200,armor:300,armorMax:400,bodyRatio:1,armorRatio:.75});
 let r=restoreSnapshot(makeSnapshot(s)).zombies[0];assert.deepEqual(zombieHealthLayers(r),zombieHealthLayers(z));
 const old=makeSnapshot(s);delete old.state.zombies[0].armorMax;r=restoreSnapshot(old).zombies[0];assert.equal(r.armorMax,400);
 z.hp=125;z.armor=0;assert.equal(zombieHealthLayers(z).bodyRatio,.625);assert.equal(zombieHealthLayers(z).armorRatio,0);
 assert.equal(plantCoverMax({cover:1500,pumpkinShell:true},getPlant('pea'),getPlant),4000);
 assert.equal(plantCoverMax({cover:4000,shellPlantId:'travel-omni-pumpkin'},getPlant('pea'),getPlant),8000);
});
function record(){let depth=0;const calls=[];const grad=()=>({addColorStop(...args){calls.push(args)}});const c=new Proxy({save(){depth++},restore(){depth--},createRadialGradient:grad,createLinearGradient:grad},{get(o,k){return k in o?o[k]:(...args)=>calls.push([k,...args]);},set(o,k,v){calls.push([k,v]);o[k]=v;return true;}});return {c,calls,depth:()=>depth};}
test('R106 seven new independent production poses and dense puff rendering, without combat mutation',()=>{
 const fingerprints=new Set();for(const id of R106_IDS){const p=createPlant(id),before=structuredClone(p),a=record();assert.ok(drawR106Plant(a.c,p));assert.equal(a.depth(),0);assert.deepEqual(p,before);assert.ok(a.calls.length>40);fingerprints.add(JSON.stringify(a.calls));const r=record();paintPlant(r.c,p,100,150,1,0);assert.equal(r.depth(),0);assert.deepEqual(p,before);}
 assert.equal(fingerprints.size,7);assert.equal(drawR106Plant(null,{id:'pea'}),false);
 const puff=createPlant('puff');puff.stacks=3;const before=structuredClone(puff),r=record();paintPlant(r.c,puff,100,150,1,0);assert.deepEqual(puff,before);assert.equal(r.depth(),0);
 const fx=record();drawR106Fumes(fx.c,[{x:10,x2:100,y:30,life:.32,seed:1}]);assert.ok(fx.calls.length>20);assert.equal(fx.depth(),0);
});

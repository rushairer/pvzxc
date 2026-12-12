import test from 'node:test';import assert from 'node:assert/strict';
import {getPlant,createPlant,recipeForMode,costFor} from '../src/model.js';
import {newTravel,spawn,tick,boardFor,plantHere} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {TRAVEL_LEVELS,travelCardPool,getTravelLevel} from '../src/levels.js';
import {CLASSIC_BRANCHES} from '../src/classic-travel.js';
import {isClusterGun} from '../src/r25-gun.js';
import {drawR40Plant,drawR40Round} from '../src/r40-art.js';
const normal='super-cherry',old='ultimate-cherry-shooter',u='xc-ultimate-cherry',g='xc-ultimate-cherry-gatling',f='xc-final-cherry',ids=[normal,old,u,g,f];
test('R56 original cherry names, fusion recipes, exact inheritance and travel availability',()=>{
 const a=getPlant(normal),b=getPlant(old),c=getPlant(u),d=getPlant(g),e=getPlant(f),bomb=getPlant('cherry').explosion;
 assert.equal(b.name,'超级樱桃机枪射手');assert.equal(c.name,'究极樱桃射手');assert.equal(d.name,'究极樱桃机枪射手');assert.equal(e.name,'终极樱桃射手');
 assert.equal(recipeForMode('travel',normal,'cherry').id,u);assert.equal(recipeForMode('travel',u,old).id,g);assert.equal(recipeForMode('travel',u,'cherry').id,f);
 assert.equal(c.damage,a.damage*2.5);assert.equal(c.splash.damage,a.splash.damage*2.5);assert.equal(c.splash.radius,a.splash.radius);assert.equal(c.interval,a.interval);assert.equal(c.hp,a.hp);
 assert.equal(d.damage,c.damage);assert.deepEqual(d.splash,c.splash);assert.equal(d.shots,b.shots);assert.equal(d.interval,b.interval);assert.ok(isClusterGun(g));
 assert.equal(e.damage,bomb.damage);assert.equal(e.interval,c.interval);assert.equal(e.splash,undefined);
 for(const l of [...TRAVEL_LEVELS,...CLASSIC_BRANCHES.map(b=>getTravelLevel(b.id))])for(const id of ids)assert.ok(travelCardPool(l,{}).includes(id));
});
function field(id){const l=TRAVEL_LEVELS[0],s=newTravel(l.id,[...new Set([...l.required,id,'cherry',old])],{});s.sun=20000;s.spawnTimer=999;s.skyTimer=999;assert.ok(plantHere(s,2,1,id));return {s,p:s.grid[2][1],B:boardFor(s)};}
test('R56 actual on-cell fusion and direct placement survive save',()=>{for(const [base,material,result] of [[normal,'cherry',u],[u,old,g],[u,'cherry',f]]){const {s}=field(base);assert.ok(plantHere(s,2,1,material));assert.equal(s.grid[2][1].id,result);assert.equal(restoreSnapshot(makeSnapshot(s)).grid[2][1].id,result);}for(const id of ids){const {s}=field(id);assert.equal(s.sun,20000-costFor(id));const p=restoreSnapshot(makeSnapshot(s)).grid[2][1];assert.equal(p.name,getPlant(id).name);}});
test('R56 true four-shot gatling cadence, 750 impact/splash and mid-burst restore',()=>{const {s,p}=field(g);spawn(s,2,'garg',1300);p.fireTimer=0;tick(s,.03);assert.equal(s.bullets.length,1);assert.equal(p.burstRemaining,3);const t=restoreSnapshot(makeSnapshot(s)),times=[t.t];for(let i=0;i<10;i++){const n=t.bullets.length;tick(t,.03);if(t.bullets.length>n)times.push(t.t);}assert.equal(t.bullets.length,4);for(let i=1;i<times.length;i++)assert.ok(Math.abs(times[i]-times[i-1]-.09)<1e-6);assert.ok(t.bullets.every(b=>b.damage===750&&b.splash.damage===750&&b.splash.radius===1));assert.equal(new Set(t.bullets.map(b=>b.visualLaunchX+','+b.visualLaunchY)).size,4);});
test('R56 final cherry detonates one actual bomb: no extra direct hit, no ordinary splash, saved flight intact',()=>{const {s,p,B}=field(f);const x=B.x+5*B.cw;spawn(s,2,'normal',x);spawn(s,2,'normal',x+B.cw*1.2);spawn(s,1,'normal',x);spawn(s,2,'normal',x+B.cw*2);for(const z of s.zombies){z.hp=10000;z.maxHp=10000;z.armor=0;z.speed=0;}p.fireTimer=0;tick(s,.03);assert.equal(s.bullets.length,1);assert.equal(s.bullets[0].icon,'cherry');assert.equal(s.bullets[0].splash,undefined);const t=restoreSnapshot(makeSnapshot(s));for(const z of t.zombies)z.speed=0;t.bullets[0].x=t.zombies[0].x-9;tick(t,.03);assert.equal(t.bullets.length,0);assert.deepEqual(t.zombies.map(z=>z.hp),[8200,8200,8200,10000]);});
function capture(fn){let depth=0;const ops=[];const grad=()=>({addColorStop(...a){ops.push(['color',...a]);}});const c=new Proxy({save(){depth++},restore(){depth--},createRadialGradient:grad,createLinearGradient:grad},{get(o,k){return k in o?o[k]:(...a)=>ops.push([k,...a]);},set(o,k,v){o[k]=v;if(typeof v==='string'||typeof v==='number')ops.push([k,v]);return true;}});fn(c);assert.equal(depth,0);return JSON.stringify(ops);}
test('R56 five real game silhouettes and full bomb projectile render independently',()=>{const all=new Set();for(const id of ids){const p=createPlant(id);all.add(capture(c=>assert.ok(drawR40Plant(c,p,0,true))));}assert.equal(all.size,5);const b={artPlantId:f,icon:'cherry',x:100,y:100,speed:325};assert.notEqual(capture(c=>assert.ok(drawR40Round(c,b,0))),capture(c=>assert.ok(drawR40Round(c,{...b,artPlantId:normal,icon:'super-cherry'},0))));});

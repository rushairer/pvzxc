import test from 'node:test';
import assert from 'node:assert/strict';
import {BLAST_EMPEROR as E,NUCLEAR_NUT as N,canPlaceNuclearNut,validateNuclearNutLayout} from '../src/r84-originals.js';
import {getPlant,createPlant,recipeForMode,canUsePlant,costFor} from '../src/model.js';
import {newTravel,plantHere,canPlantHere,activatePlant,activateTravelPlant,boardFor,spawn,tick,dropGlove} from '../src/engine.js';
import {getTravelLevel,travelCardPool} from '../src/levels.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {drawR84Plant,drawR84Aura,isR84Art} from '../src/r84-art.js';
const progress={completedLevels:['travel-16','travel-1','travel-2']};
const field=(cards=[E,N,'cherry-nut','doom-wall','travel-nuclear-cherry','imitation-solar-emperor','solar-cherry-nut'],p=progress)=>{const s=newTravel('classic-survival',cards,p);s.sun=30000;s.spawnTimer=999;s.skyTimer=999;s.autoCollectSun=false;return s;};
const step=(s,n)=>{for(let i=0;i<n;i++)tick(s,.05);};
const xx=(s,c)=>boardFor(s).x+(c+.5)*boardFor(s).cw;
function foe(s,r,c){spawn(s,r,'normal',xx(s,c));const z=s.zombies.at(-1);z.hp=z.maxHp=100000;z.speed=z.baseSpeed=0;z.attack=0;z.armor=0;return z;}
function hit(s,r,c,damage=100,cherry=false){const B=boardFor(s);s.bullets.push({x:xx(s,c)+25,y:B.y+(r+.55)*B.ch-49,row:r,hostile:true,cherry,damage,life:5,speed:-325,icon:cherry?'cherry-pea':'pea',hit:new Set(),torchCells:new Set()});step(s,1);}
function clicks(s,r,c,n){for(let i=0;i<n;i++)assert.ok(activatePlant(s,r,c));}
test('R84 original symmetric recipes and earned nuclear trial unlock',()=>{
 for(const [id,a,b] of [[E,'imitation-solar-emperor','solar-cherry-nut'],[N,'cherry-nut','travel-nuclear-cherry']]){
  assert.equal(getPlant(id).ultimate,true);assert.equal(recipeForMode('travel',a,b)?.id,id);assert.equal(recipeForMode('travel',b,a)?.id,id);
  assert.equal(canUsePlant('adventure',id),false);assert.equal(costFor(id),costFor(a)+costFor(b));
 }
 assert.equal(getPlant(E).explosionImmune,true);assert.equal(getPlant(N).explosionImmune,false);assert.equal(getPlant(N).hp,8000);
 assert.ok(!travelCardPool(getTravelLevel('classic-survival')).includes(N));assert.ok(travelCardPool(getTravelLevel('classic-survival'),progress).includes(N));
 const locked=field(['cherry-nut'],{});locked.grid[2][2]=createPlant('travel-nuclear-cherry');assert.equal(plantHere(locked,2,2,'cherry-nut'),false);assert.equal(locked.grid[2][2].id,'travel-nuclear-cherry');
 const s=field();assert.ok(plantHere(s,2,2,'cherry-nut'));assert.ok(plantHere(s,2,2,'travel-nuclear-cherry'));assert.equal(s.grid[2][2].id,N);assert.equal(s.grid[2][2].hp,8000);
 assert.ok(plantHere(s,0,4,'imitation-solar-emperor'));assert.ok(plantHere(s,0,4,'solar-cherry-nut'));assert.equal(s.grid[0][4].id,E);
});
test('R84 five exclusive skills, exact payment, no HP healing, cooldown and save',()=>{
 const modes=['solar-emperor-roll',undefined,'sun-blast','blastlight-emperor-roll','solar-emperor-roll'];
 for(let n=1;n<=5;n++){
  let s=field(),p=s.grid[2][1]=createPlant(E);p.hp=3000;p.blastEnergy=30;p.sunTimer=999;const before=s.sun;
  clicks(s,2,1,n);assert.equal(p.blastClicks,n);assert.equal(s.sun,before);assert.equal(p.hp,3000);
  s=restoreSnapshot(makeSnapshot(s));p=s.grid[2][1];step(s,20);
  assert.equal(s.bullets.length,1);assert.equal(s.bullets[0].visualKind,modes[n-1]);
  assert.equal(s.sun,before-(n===3?75:0));assert.equal(p.hp,3000-(n===4?500:0));assert.equal(p.blastEnergy,30-(n===5?25:0));assert.equal(p.blastCooldown,5);
  if(n===3)assert.equal(s.bullets[0].blastLevel,3);
  assert.equal(activatePlant(s,2,1),false);s=restoreSnapshot(makeSnapshot(s));p=s.grid[2][1];step(s,99);assert.ok(p.blastCooldown>0);assert.equal(activatePlant(s,2,1),false);step(s,1);assert.equal(p.blastCooldown,0);assert.ok(activatePlant(s,2,1));
 }
 const s=field(),p=s.grid[2][1]=createPlant(E);p.blastEnergy=24;clicks(s,2,1,5);step(s,20);assert.equal(s.bullets.length,0);assert.equal(p.blastCooldown,0);assert.equal(p.blastEnergy,24);
});
test('R84 emperor immunity, independent periodic sun and successful neighbor release energy',()=>{
 const s=field(),p=s.grid[2][2]=createPlant(E);p.hp=3000;p.sunTimer=999;
 hit(s,2,2,100);assert.equal(p.hp,2900);assert.equal(p.blastEnergy,1);assert.equal(s.suns.length,0);
 hit(s,2,2,100,true);assert.equal(p.hp,2900);assert.equal(p.blastEnergy,1);
 p.sunTimer=.01;step(s,1);assert.equal(p.blastEnergy,2);assert.deepEqual(s.suns.map(x=>x.amount),[25]);p.sunTimer=999;
 const imitation=s.grid[1][1]=createPlant('imitation-solar-emperor');imitation.sunTimer=999;
 clicks(s,1,1,2);assert.equal(p.blastEnergy,2);step(s,20);assert.equal(p.blastEnergy,12);
 const solar=s.grid[1][2]=createPlant('travel-solar-emperor');assert.ok(activateTravelPlant(s,1,2));step(s,21);assert.equal(p.blastEnergy,22);
 const fire=s.grid[1][3]=createPlant('travel-fire-emperor');assert.ok(activateTravelPlant(s,1,3));step(s,21);assert.equal(p.blastEnergy,32);
 const other=s.grid[3][3]=createPlant(E);other.sunTimer=999;clicks(s,3,3,1);step(s,20);assert.equal(p.blastEnergy,32);assert.equal(other.blastEnergy,0);
 // Verify the reverse direction too; independent own charge stays intact.
 p.blastClicks=0;p.blastCooldown=0;p.sunTimer=999;clicks(s,2,2,1);step(s,20);assert.equal(p.blastEnergy,32);assert.equal(other.blastEnergy,0);
});
test('R84 fourth skill gives 25 directly and explodes once per contacted zombie, no charge or healing',()=>{
 const s=field(),p=s.grid[2][0]=createPlant(E);p.sunTimer=999;p.hp=2500;const a=foe(s,2,3),b=foe(s,2,6);
 const sun=s.sun;clicks(s,2,0,4);let guard=100;while(a.hp===100000&&guard-->0)step(s,1);assert.ok(guard>=0,'first rolling impact reached');assert.equal(p.hp,2000);assert.equal(a.hp,99800);assert.equal(b.hp,100000);assert.equal(s.sun,sun+25);step(s,100);assert.equal(b.hp,99800);assert.equal(s.sun,sun+50);assert.equal(p.blastEnergy,0);
});
test('R84 nuclear ring costs HP, adjacency halves damage and reduces cost without stacking, no initial blast or global radiation',()=>{
 const s=field(),p=s.grid[2][2]=createPlant(N);const z=foe(s,0,5);assert.ok(activatePlant(s,2,2));assert.equal(p.hp,7000);assert.equal(z.hp,100000);assert.equal(s.finalEffects.length,36);assert.ok(s.finalEffects.every(x=>x.kind==='nuclear'&&x.damage===3600));assert.equal(s.radiation??null,null);
 hit(s,2,2,200,true);assert.equal(p.hp,6800);
 s.grid[1][1]=createPlant('cherry-nut');s.grid[3][3]=createPlant('cherry-nut');hit(s,2,2,200);assert.equal(p.hp,6700);
 s.grid[1][3]=createPlant('doom-wall');assert.ok(activatePlant(s,2,2));assert.equal(p.hp,6200);
 p.hp=500;const count=s.finalEffects.length;assert.equal(activatePlant(s,2,2),true);assert.equal(p.hp,0);assert.equal(s.grid[2][2],null);assert.equal(s.finalEffects.length,count+36);
});
test('R84 nuclear aura is a 3x3 cell area, 600 per second, no global radiation and persisted fractional timer',()=>{
 let s=field(),p=s.grid[2][3]=createPlant(N);
 for(const [r,c] of [[1,2],[2,3],[3,4],[0,3],[2,5],[4,2]])foe(s,r,c);
 step(s,10);assert.ok(Math.abs(p.nuclearAuraTimer-.5)<1e-8);assert.ok(s.zombies.every(z=>z.hp===100000));
 s=restoreSnapshot(makeSnapshot(s));step(s,10);assert.deepEqual(s.zombies.map(z=>z.hp),[99400,99400,99400,100000,100000,100000]);
 step(s,20);assert.deepEqual(s.zombies.map(z=>z.hp),[98800,98800,98800,100000,100000,100000]);assert.equal(s.radiation??null,null);
 s.grid[2][3].sleeping=true;step(s,20);assert.equal(s.zombies[0].hp,98800);
});
test('R84 limit two and full row/column or adjacent exclusions are enforced at planting, merging and glove movement',()=>{
 const s=field();assert.ok(plantHere(s,0,0,N));s.cooldowns[N]=0;
 for(const [r,c] of [[0,5],[4,0],[1,1]]){assert.equal(canPlantHere(s,r,c,N),false);assert.equal(plantHere(s,r,c,N),false);}
 assert.ok(plantHere(s,2,3,N));s.cooldowns[N]=0;assert.equal(plantHere(s,4,6,N),false);
 s.grid[4][6]=createPlant('cherry-nut');s.cooldowns['travel-nuclear-cherry']=0;const old=s.sun;assert.equal(plantHere(s,4,6,'travel-nuclear-cherry'),false);assert.equal(s.sun,old);assert.equal(s.grid[4][6].id,'cherry-nut');
 s.tool='glove';s.gloveMode='plant';const p=s.grid[2][3];assert.equal(dropGlove(s,{kind:'plant',row:2,col:3,entity:p},0,5),false);assert.equal(s.grid[2][3],p);
 assert.ok(dropGlove(s,{kind:'plant',row:2,col:3,entity:p},4,5));assert.equal(s.grid[4][5],p);assert.ok(validateNuclearNutLayout(s));assert.ok(!canPlaceNuclearNut(s,3,6));
 assert.ok(validateNuclearNutLayout(restoreSnapshot(makeSnapshot(s))));
});
test('R84 new artwork is isolated, read-only, state-sensitive and aura is drawn only when active',()=>{
 let depth=0,ops=[];const grad=()=>({addColorStop(...a){ops.push(a);}});
 const c=new Proxy({save(){depth++;},restore(){depth--;},createRadialGradient:grad,createLinearGradient:grad},{get:(o,k)=>k in o?o[k]:(...a)=>ops.push([k,...a]),set:(o,k,v)=>{o[k]=v;return true;}});
 for(const id of [E,N]){const p=createPlant(id),old=structuredClone(p);ops=[];assert.ok(isR84Art(id));assert.ok(drawR84Plant(c,p,0,true));assert.equal(depth,0);assert.deepEqual(p,old);assert.ok(ops.length>30);}
 const s=field();s.grid[2][2]=createPlant(N);ops=[];drawR84Aura(c,s,boardFor(s),true);assert.ok(ops.length>0);assert.equal(depth,0);s.grid[2][2].sleeping=true;ops=[];drawR84Aura(c,s,boardFor(s),true);assert.equal(ops.length,0);
});

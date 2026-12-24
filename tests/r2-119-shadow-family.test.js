import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {getPlant,createPlant,recipeForMode,premiumRecipeFor,costFor,canUsePlant} from '../src/model.js';
import {newTravel,activatePlant,plantHere,spawn,tick,boardFor} from '../src/engine.js';
import {makeSnapshot,restoreSnapshot} from '../src/save.js';
import {PVZ2_IDS,shadowPowered,updatePvz2Plant} from '../src/r53-plants.js';
import {travelCardPool,getTravelLevel} from '../src/levels.js';
import {R2_119_IDS,BEAM_MOONFLOWER,SUPER_MOONFLOWER,SUMMONER_MOONFLOWER,NIGHTCAP,SHADOW_SQUASH,R2_119_RECIPE_IDS,shadowStateExempt,nightcapIntercept,updateShadowFamilyPlant} from '../src/r2-119-shadow-family.js';
import {isShadowFamilyArt,drawShadowFamilyPlant,drawShadowFamilyRound,drawShadowFamilyEffects,drawShadowFamilyAura,drawShadowFamilySummons,drawShadowFamilyCooldownBars} from '../src/r2-119-shadow-art.js';
import {paintPlant} from '../src/render.js';
import {plantRoute,VISUAL_AUDIT} from '../src/visual-audit.js';
import {artStatus} from '../src/art-audit.js';

const field=(cards=[])=>{const s=newTravel('classic-survival',[...new Set(['pea','wall',...cards])]);s.sun=10000;s.spawnTimer=999;s.skyTimer=999;s.autoCollectSun=false;return s;};
const step=(s,n)=>{for(let i=0;i<n;i++)tick(s,.05);};
function foe(s,row,x,hp=1000,type='normal'){
 spawn(s,row,type,x);const z=s.zombies.at(-1);
 z.hp=z.maxHp=hp;z.speed=z.baseSpeed=0;z.attack=0;z.armor=0;
 return z;
}

test('R2-119 registers five shadow-family plants, recipes, prices and mode restrictions',()=>{
 assert.deepEqual([...R2_119_IDS],[BEAM_MOONFLOWER,SUPER_MOONFLOWER,SUMMONER_MOONFLOWER,NIGHTCAP,SHADOW_SQUASH]);
 for(const id of R2_119_IDS){
  assert.ok(getPlant(id),id);
  assert.equal(isShadowFamilyArt(id),true,id);
  assert.equal(artStatus(id),id===NIGHTCAP?'redrawn':'dedicated',id);
  assert.equal(plantRoute(id),'R2-119 暗影家族',id);
  const row=VISUAL_AUDIT.find(r=>r.kind==='plant'&&r.id===id);
  assert.ok(row,id);assert.equal(row.route,'R2-119 暗影家族');assert.equal(row.accepted,false);assert.equal(row.similarity,null);
 }
 assert.ok(PVZ2_IDS.includes(NIGHTCAP));
 assert.equal(getPlant(NIGHTCAP).cost,175);assert.equal(getPlant(NIGHTCAP).cooldown,10);assert.equal(getPlant(NIGHTCAP).hp,300);
 assert.equal(getPlant(NIGHTCAP).damage,40);assert.equal(getPlant(NIGHTCAP).interval,1.5);
 assert.equal(getPlant(BEAM_MOONFLOWER).hp,300);assert.equal(getPlant(BEAM_MOONFLOWER).cooldown,30);
 assert.equal(getPlant(SUPER_MOONFLOWER).hp,300);assert.equal(getPlant(SUPER_MOONFLOWER).cooldown,30);
 assert.equal(getPlant(SUMMONER_MOONFLOWER).hp,300);assert.equal(getPlant(SUMMONER_MOONFLOWER).cooldown,75);
 assert.equal(getPlant(SHADOW_SQUASH).hp,300);assert.equal(getPlant(SHADOW_SQUASH).cooldown,20);
 assert.deepEqual({...getPlant(SHADOW_SQUASH).squash},{damage:1800,range:1,radius:.37});
 assert.equal(premiumRecipeFor('shadow-pea','moonflower')?.id,BEAM_MOONFLOWER);
 assert.equal(premiumRecipeFor('moonflower','shadow-pea')?.id,BEAM_MOONFLOWER);
 assert.equal(premiumRecipeFor('moonflower','moonflower')?.id,SUPER_MOONFLOWER);
 assert.equal(premiumRecipeFor('beam-moonflower','super-moonflower')?.id,SUMMONER_MOONFLOWER);
 assert.equal(premiumRecipeFor('super-moonflower','beam-moonflower')?.id,SUMMONER_MOONFLOWER);
 assert.equal(recipeForMode('travel','shadow-pea','moonflower',false),null);
 assert.equal(recipeForMode('travel','shadow-pea','moonflower',true)?.id,BEAM_MOONFLOWER);
 assert.equal(recipeForMode('travel','moonflower','moonflower',true)?.id,SUPER_MOONFLOWER);
 assert.equal(recipeForMode('travel','beam-moonflower','super-moonflower',true)?.id,SUMMONER_MOONFLOWER);
 assert.equal(recipeForMode('travel','shadow-pea','squash')?.id,SHADOW_SQUASH);
 assert.equal(costFor(BEAM_MOONFLOWER),500);
 assert.equal(costFor(SUPER_MOONFLOWER),450);
 assert.equal(costFor(SUMMONER_MOONFLOWER),1250);
 assert.equal(costFor(SHADOW_SQUASH),175);
 for(const id of R2_119_RECIPE_IDS){
  assert.equal(canUsePlant('travel',id),true,id);
  assert.equal(canUsePlant('adventure',id),false,id);
  assert.ok(travelCardPool(getTravelLevel('classic-survival')).includes(id),id);
 }
 assert.equal(canUsePlant('adventure',NIGHTCAP),true);
 const s=field([NIGHTCAP,SHADOW_SQUASH]);
 const sun=s.sun;
 assert.ok(plantHere(s,2,0,NIGHTCAP));assert.equal(s.sun,sun-175);assert.equal(s.cooldowns[NIGHTCAP],10);
 assert.ok(plantHere(s,2,2,SHADOW_SQUASH));assert.equal(s.sun,sun-350);assert.equal(s.cooldowns[SHADOW_SQUASH],20);
});

test('beam moonflower summons three temporary peas, fires two 0.4s lane volleys, skips out-of-bounds and saves mid-flight',()=>{
 let s=field([BEAM_MOONFLOWER]);const B=boardFor(s);
 const p=s.grid[2][2]=createPlant(BEAM_MOONFLOWER);
 const zs=[foe(s,1,B.x+7*B.cw),foe(s,2,B.x+7*B.cw),foe(s,3,B.x+7*B.cw),foe(s,0,B.x+7*B.cw)];
 const sun=s.sun;
 assert.equal(activatePlant(s,2,2),true);
 assert.equal(p.beamCooldown,10);assert.equal(s.sun,sun);
 assert.equal(s.shadowSummons.length,3);
 assert.deepEqual(s.shadowSummons.map(u=>[u.kind,u.row,u.col]).sort(),[['beam-pea',1,3],['beam-pea',2,3],['beam-pea',3,3]]);
 assert.equal(activatePlant(s,2,2),false);
 tick(s,.05);
 assert.deepEqual(zs.map(z=>z.hp),[960,960,960,1000]);
 assert.ok(zs.slice(0,3).every(z=>z.slow>4.9&&z.r54Shadow>4.9));
 assert.equal(s.r53Fx.filter(f=>f.kind==='shadow-laser').length,3);
 assert.equal(s.shadowSummons.length,3);
 assert.ok(s.shadowSummons.every(u=>u.shots===1&&u.timer>.35));
 s=restoreSnapshot(makeSnapshot(s));
 assert.ok(Math.abs(s.grid[2][2].beamCooldown-9.95)<1e-6);
 assert.equal(s.shadowSummons.length,3);
 assert.ok(s.shadowSummons.every(u=>u.shots===1&&Math.abs(u.timer-.4)<1e-6));
 step(s,8);
 assert.deepEqual(s.zombies.map(z=>Math.round(z.hp)).sort((a,b)=>a-b),[920,920,920,1000]);
 assert.equal(s.r53Fx.filter(f=>f.kind==='shadow-laser').length,3);
 assert.equal(s.shadowSummons.length,0);

 const top=field([BEAM_MOONFLOWER]);top.grid[0][2]=createPlant(BEAM_MOONFLOWER);
 assert.equal(activatePlant(top,0,2),true);
 assert.equal(top.shadowSummons.length,2);
 assert.deepEqual(top.shadowSummons.map(u=>u.row).sort(),[0,1]);
 const edge=field([BEAM_MOONFLOWER]);const Be=boardFor(edge);const lastCol=Be.cols-1;
 edge.grid[2][lastCol]=createPlant(BEAM_MOONFLOWER);
 assert.equal(activatePlant(edge,2,lastCol),true);
 assert.equal((edge.shadowSummons||[]).length,0);
 tick(edge,.05);assert.equal(edge.r53Fx,undefined);
 assert.equal(getPlant(BEAM_MOONFLOWER).sun,undefined);
 const noPower=field([BEAM_MOONFLOWER]);noPower.grid[2][1]=createPlant(BEAM_MOONFLOWER);noPower.grid[2][2]=createPlant('shadow-pea');
 assert.equal(shadowPowered(noPower,2,2),false);
});

test('super moonflower has a 5x5 shadow aura, fires an armor-ignoring single-hit wave and does not produce sun',()=>{
 let s=field([SUPER_MOONFLOWER]);const B=boardFor(s);
 const p=s.grid[2][2]=createPlant(SUPER_MOONFLOWER);
 s.grid[0][4]=createPlant('shadow-pea');s.grid[0][5]=createPlant('shadow-pea');
 assert.equal(shadowPowered(s,0,4),true);assert.equal(shadowPowered(s,0,5),false);
 assert.equal(shadowPowered(s,2,2),false);
 s.grid[0][4]=null;s.grid[0][5]=null;
 const armored=foe(s,2,B.x+7*B.cw,1000);armored.armor=300;
 const air=foe(s,2,B.x+6*B.cw,1000);air.airborne=true;
 const behind=foe(s,2,B.x+1*B.cw,1000);
 const sun=s.sun;
 assert.equal(activatePlant(s,2,2),true);
 assert.equal(p.waveCooldown,10);assert.equal(s.sun,sun);
 assert.equal(s.bullets.length,1);
 const wave=s.bullets[0];
 assert.equal(wave.shadowWave,true);assert.equal(wave.damage,20);assert.equal(wave.speed,162.5);
 assert.equal(activatePlant(s,2,2),false);
 step(s,80);
 assert.equal(armored.hp,980);assert.equal(armored.armor,300);
 assert.ok(armored.slow>0&&armored.r54Shadow>0);
 assert.equal(air.hp,1000);assert.equal(behind.hp,1000);
 s=restoreSnapshot(makeSnapshot(s));
 assert.equal(s.bullets.filter(b=>b.shadowWave).length,1);
 step(s,50);
 assert.equal(s.zombies.find(z=>z.id===armored.id).hp,980,'saved wave must not hit the same zombie twice');
 assert.equal(s.bullets.filter(b=>b.shadowWave).length,0);
 assert.equal(s.sun,sun);
 assert.equal(getPlant(SUPER_MOONFLOWER).sun,undefined);
 for(const id of ['moonflower',BEAM_MOONFLOWER,SUPER_MOONFLOWER,SUMMONER_MOONFLOWER])assert.equal(shadowStateExempt(id),true,id);
 for(const id of ['shadow-pea',NIGHTCAP,SHADOW_SQUASH])assert.equal(shadowStateExempt(id),false,id);
 const noAura=field([SUMMONER_MOONFLOWER]);noAura.grid[2][2]=createPlant(SUMMONER_MOONFLOWER);noAura.grid[2][4]=createPlant('shadow-pea');
 assert.equal(shadowPowered(noAura,2,4),false);
});

test('normal moonflower sun count includes non-moonflower shadow plants and excludes every moonflower family member',()=>{
 const B={x:0,y:0,w:900,cw:100,ch:100,rows:5,cols:9};
 const s={grid:Array.from({length:5},()=>Array(9).fill(null)),zombies:[],r53Fx:[]};
 const m=s.grid[2][1]=createPlant('moonflower');m.sunTimer=0;
 s.grid[2][2]=createPlant('shadow-pea');s.grid[1][1]=createPlant(NIGHTCAP);s.grid[3][1]=createPlant(SHADOW_SQUASH);
 s.grid[2][0]=createPlant(BEAM_MOONFLOWER);s.grid[1][2]=createPlant(SUPER_MOONFLOWER);s.grid[3][2]=createPlant('moonflower');
 let amount=0;const api={sun:(x,y,a)=>{amount=a;},hit(){},immune:()=>false};
 updatePvz2Plant(s,m,getPlant('moonflower'),2,1,.05,B,api);
 assert.equal(amount,100);
 s.grid[3][1]=null;m.sunTimer=0;
 updatePvz2Plant(s,m,getPlant('moonflower'),2,1,.05,B,api);
 assert.equal(amount,75);
});

test('summoner moonflower counts clicks for one second, triggers the matching skill and keeps three independent cooldowns',()=>{
 let s=field([SUMMONER_MOONFLOWER]);const B=boardFor(s);
 const p=s.grid[2][2]=createPlant(SUMMONER_MOONFLOWER);
 const z=foe(s,2,B.x+7.5*B.cw,5000);
 activatePlant(s,2,2);activatePlant(s,2,2);activatePlant(s,2,2);
 assert.equal(p.summonerClicks,3);assert.equal(p.summonerWait,1);
 step(s,19);
 assert.equal(p.summonerClicks,3);assert.equal(p.skill3Cd,0);assert.equal(s.shadowSummons,undefined);
 s=restoreSnapshot(makeSnapshot(s));
 assert.equal(s.grid[2][2].summonerClicks,3);assert.ok(Math.abs(s.grid[2][2].summonerWait-.05)<1e-6);
 step(s,1);
 assert.equal(s.grid[2][2].summonerClicks,0);
 assert.equal(s.grid[2][2].skill3Cd,30);assert.equal(s.grid[2][2].skill1Cd,0);assert.equal(s.grid[2][2].skill2Cd,0);
 assert.equal(s.shadowSummons.length,1);assert.equal(s.shadowSummons[0].kind,'shadow-squash-summon');

 s=field([SUMMONER_MOONFLOWER]);const B2=boardFor(s);
 const p2=s.grid[2][2]=createPlant(SUMMONER_MOONFLOWER);
 foe(s,2,B2.x+7.5*B2.cw,5000);
 activatePlant(s,2,2);activatePlant(s,2,2);step(s,20);
 assert.equal(p2.skill2Cd,20);assert.equal(p2.skill1Cd,0);assert.equal(p2.skill3Cd,0);
 assert.equal(s.bullets.filter(b=>b.nightBullet).length,1);
 activatePlant(s,2,2);step(s,20);
 assert.ok(p2.skill1Cd>9.9&&p2.skill1Cd<=10);
 assert.ok(p2.skill2Cd>18.9&&p2.skill2Cd<=20);
 assert.equal(p2.skill3Cd,0);
 assert.equal(s.shadowSummons.filter(u=>u.kind==='summoner-pea').length,3);
 // Clicking a skill on cooldown must not create a second summon set.
 activatePlant(s,2,2);step(s,20);
 assert.equal(s.shadowSummons.filter(u=>u.kind==='summoner-pea').length,0);
 assert.ok(p2.skill1Cd>8.9&&p2.skill1Cd<=10);
});

test('summoner skill one auto-aims all three summoned peas at the zombie nearest to the middle',()=>{
 let s=field([SUMMONER_MOONFLOWER]);const B=boardFor(s);
 s.grid[2][2]=createPlant(SUMMONER_MOONFLOWER);
 const farSame=foe(s,2,B.x+6.5*B.cw,1000);
 const nearest=foe(s,3,B.x+4.5*B.cw,1000);
 activatePlant(s,2,2);step(s,20);
 assert.equal(s.shadowSummons.length,3);assert.ok(s.shadowSummons.every(u=>u.kind==='summoner-pea'));
 tick(s,.05);
 assert.equal(nearest.hp,880);assert.equal(farSame.hp,1000);
 assert.ok(nearest.slow>4.8&&nearest.r54Shadow>4.8);
 assert.equal(s.r53Fx.filter(f=>f.kind==='shadow-ray').length,3);
 step(s,8);
 assert.equal(nearest.hp,760);assert.equal(farSame.hp,1000);
 assert.equal(s.r53Fx.filter(f=>f.kind==='shadow-ray').length,3);
 assert.equal(s.shadowSummons.length,0);

 s=field([SUMMONER_MOONFLOWER]);const B2=boardFor(s);
 s.grid[2][2]=createPlant(SUMMONER_MOONFLOWER);
 activatePlant(s,2,2);step(s,20);
 assert.equal(s.shadowSummons.length,3);
 tick(s,.05);
 assert.equal(s.r53Fx.filter(f=>f.kind==='shadow-ray').length,3);
 step(s,8);
 assert.equal(s.r53Fx.filter(f=>f.kind==='shadow-ray').length,3);
 assert.equal(s.shadowSummons.length,0);
});

test('summoner skill two fires one night bullet that hits ten times, knocks back half a cell and works on control-immune enemies',()=>{
 let s=field([SUMMONER_MOONFLOWER]);const B=boardFor(s);
 s.grid[2][2]=createPlant(SUMMONER_MOONFLOWER);
 const z=foe(s,2,B.x+4.5*B.cw,1000);
 const startX=z.x;
 activatePlant(s,2,2);activatePlant(s,2,2);step(s,20);
 const bullet=s.bullets.find(b=>b.nightBullet);
 assert.ok(bullet);assert.equal(bullet.damage,10);assert.equal(bullet.speed,162.5);assert.equal(bullet.hitsLeft,10);
 s=restoreSnapshot(makeSnapshot(s));
 const restoredBullet=s.bullets.find(b=>b.nightBullet);
 assert.ok(restoredBullet);assert.equal(restoredBullet.hitsLeft,10);
 const rz=s.zombies[0];
 let ticks=0;
 while(s.bullets.some(b=>b.nightBullet)&&ticks<300){tick(s,.05);ticks++;}
 assert.equal(rz.hp,900);
 assert.ok(rz.x>=startX+B.cw*4.5-1,'ten knockbacks must push the zombie back about five cells');
 assert.ok(rz.slow>0&&rz.r54Shadow>0);
 assert.ok(restoredBullet.hitsLeft<=0);

 s=field([SUMMONER_MOONFLOWER]);const B2=boardFor(s);
 s.grid[2][2]=createPlant(SUMMONER_MOONFLOWER);
 const a=foe(s,2,B2.x+5.5*B2.cw,1000),b=foe(s,2,B2.x+6.5*B2.cw,1000);
 activatePlant(s,2,2);activatePlant(s,2,2);step(s,20);
 ticks=0;while(s.bullets.some(x=>x.nightBullet)&&ticks<400){tick(s,.05);ticks++;}
 assert.equal(a.hp+b.hp,1900,'one night bullet can only deal ten hits in total');

 for(const type of ['zomboni','football-general']){
  const q=field([SUMMONER_MOONFLOWER]);const Bq=boardFor(q);
  q.grid[2][2]=createPlant(SUMMONER_MOONFLOWER);
  const target=foe(q,2,Bq.x+4.5*Bq.cw,1000,type);
  const before=target.x;
  activatePlant(q,2,2);activatePlant(q,2,2);step(q,20);
  const bullet=q.bullets.find(x=>x.nightBullet);assert.ok(bullet,type);
  let n=0;while(q.bullets.some(x=>x.nightBullet)&&n<300){tick(q,.05);n++;}
  assert.ok(bullet.hitsLeft<=0,type+' bullet must use all ten hits');
  assert.ok(target.x>=before+(type==='zomboni'?3:4)*Bq.cw,type+' must still be knocked back');
  if(type==='zomboni'){assert.equal(target.slow,0,'control immunity still blocks the shadow slow');assert.equal(target.hp,900);}
  else assert.ok(target.hp<1000);
 }
});

test('summoner skill three summons a temporary shadow squash that chases diagonally, slams for 750 and fires 24 rays',()=>{
 let s=field([SUMMONER_MOONFLOWER]);const B=boardFor(s);
 s.grid[2][2]=createPlant(SUMMONER_MOONFLOWER);
 const z=foe(s,2,B.x+6.5*B.cw,5000);
 activatePlant(s,2,2);activatePlant(s,2,2);activatePlant(s,2,2);step(s,20);
 const summon=s.shadowSummons[0];
 assert.equal(summon.kind,'shadow-squash-summon');
 assert.equal(summon.col,3);
 assert.ok(summon.timeLeft>0&&summon.timeLeft<=.55,'summoned squash takes the same 0.55s as a normal squash');
 s=restoreSnapshot(makeSnapshot(s));
 assert.equal(s.shadowSummons[0].kind,'shadow-squash-summon');
 let ticks=0,flight=0;while(s.shadowSummons.length&&ticks<200){tick(s,.05);ticks++;flight+=.05;}
 assert.ok(Math.abs(flight-.5)<.051,'summoned squash always arrives in 0.55s regardless of distance');
 const rz=s.zombies.find(x=>x.id===z.id);
 assert.equal(rz.hp,4250);
 assert.ok(rz.slow>0&&rz.r54Shadow>0);
 assert.equal(s.r53Fx.filter(f=>f.kind==='shadow-ray').length,24);

 s=field([SUMMONER_MOONFLOWER]);const B2=boardFor(s);
 s.grid[2][2]=createPlant(SUMMONER_MOONFLOWER);s.grid[2][3]=createPlant('wall');
 foe(s,2,B2.x+7.5*B2.cw,5000);
 activatePlant(s,2,2);activatePlant(s,2,2);activatePlant(s,2,2);step(s,20);
 assert.equal(s.grid[2][3].id,'wall');
 assert.equal(s.shadowSummons.length,1);
 step(s,60);
 assert.equal(s.grid[2][3].id,'wall');

 s=field([SUMMONER_MOONFLOWER]);const B3=boardFor(s);
 s.grid[2][2]=createPlant(SUMMONER_MOONFLOWER);
 activatePlant(s,2,2);activatePlant(s,2,2);activatePlant(s,2,2);step(s,20);
 assert.equal(s.shadowSummons.length,0);
 assert.equal(s.r53Fx.filter(f=>f.kind==='shadow-ray').length,24);

 s=field([SUMMONER_MOONFLOWER]);const B4=boardFor(s);
 s.grid[2][2]=createPlant(SUMMONER_MOONFLOWER);
 const same=foe(s,2,B4.x+7.5*B4.cw,5000);
 const other=foe(s,4,B4.x+4.5*B4.cw,5000);
 activatePlant(s,2,2);activatePlant(s,2,2);activatePlant(s,2,2);step(s,20);
 let n=0;while(s.shadowSummons.length&&n<250){tick(s,.05);n++;}
 const rs=s.zombies.find(x=>x.id===same.id),ro=s.zombies.find(x=>x.id===other.id);
 assert.equal(rs.hp,4250,'same-row zombie is chased first');
 assert.equal(ro.hp,5000);

 s=field([SUMMONER_MOONFLOWER]);const B5=boardFor(s);
 s.grid[2][2]=createPlant(SUMMONER_MOONFLOWER);
 const lone=foe(s,4,B5.x+6.5*B5.cw,5000);
 activatePlant(s,2,2);activatePlant(s,2,2);activatePlant(s,2,2);step(s,20);
 assert.equal(s.shadowSummons[0].targetId,lone.id);
 n=0;while(s.shadowSummons.length&&n<250){tick(s,.05);n++;}
 assert.equal(s.zombies.find(x=>x.id===lone.id).hp,4250);
});

test('summoned shadow squash tracks a fast moving target instead of slamming its old position',()=>{
 let s=field([SUMMONER_MOONFLOWER]);const B=boardFor(s);
 s.grid[2][2]=createPlant(SUMMONER_MOONFLOWER);
 const z=foe(s,2,B.x+5.5*B.cw,5000);
 const startX=z.x;
 z.speed=z.baseSpeed=B.cw*.85;
 activatePlant(s,2,2);activatePlant(s,2,2);activatePlant(s,2,2);step(s,20);
 const summon=s.shadowSummons[0];assert.equal(summon.kind,'shadow-squash-summon');
 let ticks=0;while(s.shadowSummons.length&&ticks<240){tick(s,.05);ticks++;}
 const rz=s.zombies.find(x=>x.id===z.id);
 assert.ok(rz.x<startX-B.cw,'target kept moving while being chased');
 assert.equal(rz.hp,4250,'summoned squash must catch and slam the moving zombie');
 assert.ok(rz.slow>0&&rz.r54Shadow>0);
 assert.equal(s.r53Fx.filter(f=>f.kind==='shadow-ray').length,24);
});

test('shadow squash uses the squash trigger, deals 1800 with shadow and fires five rays in each of eight directions',()=>{
 let s=field([SHADOW_SQUASH]);const B=boardFor(s);
 s.grid[2][2]=createPlant(SHADOW_SQUASH);
 const center=B.x+2.5*B.cw;
 const target=foe(s,2,center+.6*B.cw,5000);
 const along=foe(s,2,target.x+3*B.cw,1000);
 const off=foe(s,0,target.x+3*B.cw,1000);
 let ticks=0;while(s.grid[2][2]&&ticks<30){tick(s,.05);ticks++;}
 assert.equal(s.grid[2][2],null);
 assert.equal(s.zombies.find(z=>z.id===target.id).hp,3200);
 assert.equal(s.zombies.find(z=>z.id===along.id).hp,800);
 assert.equal(s.zombies.find(z=>z.id===off.id).hp,1000);
 const tz=s.zombies.find(z=>z.id===target.id),az=s.zombies.find(z=>z.id===along.id);
 assert.ok(tz.slow>0&&tz.r54Shadow>0);assert.ok(az.slow>0&&az.r54Shadow>0);
 assert.equal(s.r53Fx.filter(f=>f.kind==='shadow-ray').length,40);

 const far=field([SHADOW_SQUASH]);const Bf=boardFor(far);
 far.grid[2][2]=createPlant(SHADOW_SQUASH);
 const z=foe(far,2,Bf.x+6.5*Bf.cw,1000);
 step(far,20);
 assert.equal(far.grid[2][2].id,SHADOW_SQUASH);
 assert.equal(z.hp,1000);
});

test('nightcap shoots one 40-damage shadow round per 1.5s without piercing and blocks attacks in night form',()=>{
 let s=field([NIGHTCAP]);const B=boardFor(s);
 const p=s.grid[2][2]=createPlant(NIGHTCAP);
 const near=foe(s,2,B.x+6.5*B.cw,1000),behind=foe(s,2,B.x+8.5*B.cw,1000);
 let guard=0;while(!s.bullets.some(b=>b.artPlantId===NIGHTCAP)&&guard<40){tick(s,.05);guard++;}
 const shot=s.bullets.find(b=>b.artPlantId===NIGHTCAP);
 assert.ok(shot);assert.equal(shot.damage,40);assert.ok(!shot.pierce);
 assert.ok(Math.abs(p.fireTimer-(1.5-.05))<.06);
 let n=0;while(s.zombies.find(z=>z.id===near.id).hp===1000&&n<100){tick(s,.05);n++;}
 assert.equal(s.zombies.find(z=>z.id===near.id).hp,960);
 assert.equal(s.zombies.find(z=>z.id===behind.id).hp,1000,'nightcap rounds do not pierce');
 assert.ok(s.zombies.find(z=>z.id===near.id).slow>0&&s.zombies.find(z=>z.id===near.id).r54Shadow>0);

 const unit=createPlant(NIGHTCAP);
 const api={hit(){},immune:()=>false,message(){}};
 const fake={grid:Array.from({length:5},()=>Array(9).fill(null)),zombies:[],bullets:[]};
 assert.equal(nightcapIntercept(unit),true);
 assert.equal(unit.nightForm,5);assert.equal(unit.nightCooldown,0);
 assert.equal(nightcapIntercept(unit),true,'night form keeps blocking every hit');
 updateShadowFamilyPlant(fake,unit,getPlant(NIGHTCAP),2,2,4.9,{rows:5,cols:9},api);
 assert.ok(Math.abs(unit.nightForm-.1)<1e-6);
 updateShadowFamilyPlant(fake,unit,getPlant(NIGHTCAP),2,2,.2,{rows:5,cols:9},api);
 assert.equal(unit.nightForm,0);assert.equal(unit.nightCooldown,30);
 assert.equal(nightcapIntercept(unit),false,'cooldown leaves nightcap vulnerable');
 updateShadowFamilyPlant(fake,unit,getPlant(NIGHTCAP),2,2,30,{rows:5,cols:9},api);
 assert.equal(unit.nightCooldown,0);
 assert.equal(nightcapIntercept(unit),true);

 s=field([NIGHTCAP]);const B2=boardFor(s);
 const nc=s.grid[2][2]=createPlant(NIGHTCAP);
 const biter=foe(s,2,B2.x+2.5*B2.cw+25,1000);biter.attack=10;
 foe(s,2,B2.x+7*B2.cw,1000);
 step(s,4);
 assert.ok(nc.nightForm>4.7);assert.equal(nc.hp,300);
 let firedInForm=false;
 for(let i=0;i<30;i++){tick(s,.05);if(nc.nightForm>0&&s.bullets.some(b=>b.artPlantId===NIGHTCAP))firedInForm=true;}
 assert.equal(firedInForm,true,'nightcap still attacks in night form');
 assert.equal(nc.hp,300,'night form blocks bites');
 step(s,80);
 assert.equal(nc.nightForm,0);assert.ok(nc.nightCooldown>29&&nc.nightCooldown<=30);
 step(s,10);
 assert.ok(nc.hp<300,'nightcap is vulnerable during cooldown');
});

function capture(draw,expectTrue=true){
 const ops=[];let depth=0;
 const record=(k,args)=>{
  for(const v of args)if(typeof v==='number')assert.ok(Number.isFinite(v),k+' finite');
  if(k==='createRadialGradient')assert.ok(args[2]>=0&&args[5]>=0,k+' non-negative radii');
  if(k==='ellipse')assert.ok(args[2]>=0&&args[3]>=0,k+' non-negative radii');
  if(k==='arc')assert.ok(args[2]>=0,k+' non-negative radius');
  if(k==='addColorStop'){assert.equal(typeof args[1],'string',k+' color');assert.match(args[1],/^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,k+' valid hex color');}
  ops.push([k,...args]);
 };
 const grad=()=>({addColorStop:(...v)=>record('stop',v)});
 const c=new Proxy({globalAlpha:1},{get(o,k){
  if(k in o)return o[k];
  if(k==='createRadialGradient'||k==='createLinearGradient')return (...args)=>{record(k,args);return grad();};
  return (...args)=>{if(k==='save')depth++;if(k==='restore')assert.ok(--depth>=0);record(k,args);};
 },set(o,k,v){
  if(typeof v==='number')assert.ok(Number.isFinite(v),String(k));
  if(v===null)assert.fail('null canvas style');
  if(typeof v==='string')record(String(k),[v]);
  o[k]=v;return true;
 }});
 const result=draw(c);assert.equal(depth,0);
 if(expectTrue)assert.equal(result,true);
 return JSON.stringify(ops);
}

test('R2-119 vector art, rounds, effects, aura, summons and cooldown bars are finite, distinct and read-only',()=>{
 const signatures=new Set();
 for(const id of R2_119_IDS){
  const p=createPlant(id);p.age=2;p.attackFx=0;
  const before=structuredClone(p);
  const idle=capture(c=>drawShadowFamilyPlant(c,p,0,true));
  assert.deepEqual(p,before,id);
  signatures.add(idle);
  const active={...p,attackFx:.32,hurtFx:.2,...(id===NIGHTCAP?{nightForm:3}:{})};
  const snapshot=structuredClone(active);
  const moving=capture(c=>drawShadowFamilyPlant(c,active,2.1,false));
  assert.deepEqual(active,snapshot,id);
  assert.notEqual(moving,idle,id+' active pose');
  capture(c=>{paintPlant(c,p,80,145,.9,1);},false);
 }
 assert.equal(signatures.size,5);
 const wave={x:120,y:110,originX:100,shadowWave:true};
 const bullet={x:120,y:110,originX:100,nightBullet:true};
 const nightRound={x:120,y:110,originX:100,artPlantId:NIGHTCAP};
 const roundA=capture(c=>drawShadowFamilyRound(c,wave,.4));
 const roundB=capture(c=>drawShadowFamilyRound(c,bullet,.4));
 const roundC=capture(c=>drawShadowFamilyRound(c,nightRound,.4));
 assert.equal(new Set([roundA,roundB,roundC]).size,3);
 capture(c=>drawShadowFamilyEffects(c,{r53Fx:[{kind:'shadow-ray',x:100,y:200,tx:300,ty:250,left:.2,duration:.32}]}),false);
 const B={x:0,y:0,w:900,cw:100,ch:100,rows:5,cols:9};
 const auraGrid=Array.from({length:5},()=>Array(9).fill(null));
 auraGrid[2][2]=createPlant(SUPER_MOONFLOWER);auraGrid[2][4]=createPlant('shadow-pea');
 capture(c=>drawShadowFamilyAura(c,{grid:auraGrid,t:1},B),false);
 const summons={shadowSummons:[
  {kind:'beam-pea',row:1,col:3,x:350,y:150,timer:.3},
  {kind:'summoner-pea',row:2,col:3,x:350,y:250,timer:.1},
  {kind:'shadow-squash-summon',row:2,col:3,x:350,y:250}
 ]};
 capture(c=>drawShadowFamilySummons(c,summons,B,1,false),false);
 const barGrid=Array.from({length:5},()=>Array(9).fill(null));
 const bm=createPlant(BEAM_MOONFLOWER);bm.beamCooldown=4;barGrid[0][0]=bm;
 const sm=createPlant(SUPER_MOONFLOWER);sm.waveCooldown=6;barGrid[1][0]=sm;
 const mu=createPlant(SUMMONER_MOONFLOWER);mu.summonerClicks=2;mu.summonerWait=.5;mu.skill1Cd=5;mu.skill2Cd=12;mu.skill3Cd=20;barGrid[2][0]=mu;
 const nc=createPlant(NIGHTCAP);nc.nightForm=2;barGrid[3][0]=nc;
 const nc2=createPlant(NIGHTCAP);nc2.nightCooldown=10;barGrid[4][0]=nc2;
 capture(c=>drawShadowFamilyCooldownBars(c,{grid:barGrid},B,1),false);
 const render=readFileSync(new URL('../src/render.js',import.meta.url),'utf8');
 for(const needle of ['isShadowFamilyArt','drawShadowFamilyPlant','drawShadowFamilyRound','drawShadowFamilyAura','drawShadowFamilyEffects','drawShadowFamilySummons','drawShadowFamilyCooldownBars'])assert.ok(render.includes(needle),needle);
});

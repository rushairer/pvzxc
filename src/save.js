import {MAGNETIC_IDS,NUCLEAR_MAGNET,ULTIMATE_MAGNETIC_MINE} from './r2-114-magnetic-series.js';
import {repairDageSavedRound} from './r2-73-dage-gatling.js';
import {GARDENER_FLOWER} from './r2-116-candidates.js';
import {BEAM_MOONFLOWER,SUPER_MOONFLOWER,SUMMONER_MOONFLOWER,NIGHTCAP,normalizeShadowSummons} from './r2-119-shadow-family.js';
import {COLONY,restoreColony} from './r2-51-colony.js';
import {CompactColonyRound,compactColonyRound} from './r2-52-colony-perf.js';
import {restoreTemp,tempSeedId} from './r2-20-temporary.js';
import {BLAST_EMPEROR,NUCLEAR_NUT,validateNuclearNutLayout} from './r84-originals.js';
import {GIANT_PRODUCTS,isGiantBody} from './r82-giants.js';
import {XC_NUT,adventureOriginalDeck,travelTarget} from './r52-data.js';
import {isSurvival,survivalLevel,restoreSurvival,classicSavePrefix,CLASSIC_BRANCHES} from './classic-travel.js';
import {LEADER_ZOMBIES} from './leader-r33.js';
import {ADVENTURE_ONE,ADVENTURE_LEVELS,getAdventureLevel,adventureSaveKey,adventureGloveAvailable,adventureFertilizerAvailable,TRAVEL_ONE,ALL_TRAVEL_LEVELS,getTravelLevel,travelSaveKey,recordTravelVictory,readTravelProgress} from './levels.js';
import {SEEDS,RECIPES,getPlant,createPlant} from './model.js';
import {DEFAULT_DECK,deckFromIds,specialSeedId} from './deck.js';
import {BOARD,boardFor,newGame,newAdventure,newTravel,syncTutorialDeck,ZOMBIE_TYPES} from './engine.js';
import {denseTravel,TRAVEL_RECIPE_IDS} from './travel-r21.js';
import {isClusterGun} from './r25-gun.js';
import {specialPot} from './travel-r29.js';
import {shellType,magneticShell} from './r26-fields.js';
import {ZOMBONI_ENTRY_SECONDS,zomboniSpeed} from './zomboni-motion.js';

export const SAVE_VERSION=1;
export const SAVE_PREFIX='pvzxc.endless.v1.';
export const SAVE_SLOTS=['auto','slot1','slot2','slot3'];
const number=(value,defaultValue=0,min=-1e7,max=1e7)=>typeof value==='number'&&Number.isFinite(value)?Math.min(max,Math.max(min,value)):defaultValue;
const integer=(value,defaultValue=0,min=0,max=1e7)=>Math.round(number(value,defaultValue,min,max));
const clonePlain=(value)=>JSON.parse(JSON.stringify(value));
const safeId=(slot)=>SAVE_SLOTS.includes(slot)?slot:null;
function asObject(value){return value&&typeof value==='object'&&!Array.isArray(value)?value:{};}
const retiredId=id=>id==='cherry-emperor'?'ultimate-cherry-shooter':id;
import {normalizePuffs,isDensePuff} from './r87-dense.js';
import {MYSTERY_KING,isMysteryPlant,mergeMysteryPlants} from './r88-mystery.js';
import {WIND_SUN,WIND_EMPEROR,WIND_PETALS,WAVE_INTERVAL,PETAL_INTERVAL} from './r2-6-wind-sun.js';
function worldPlant(p){
 if(p?.id==='cherry-emperor'){const spec=getPlant('ultimate-cherry-shooter');p={...p,id:spec.id,name:spec.name,icon:spec.icon,parts:[spec.id],hp:spec.hp*Math.max(0,Math.min(1,(p.hp||0)/(p.maxHp||1000))),maxHp:spec.hp,burstRemaining:0,burstTimer:0};}
 if(!p||!getPlant(p.id))return null;
 const base=createPlant(p.id,Array.isArray(p.parts)?p.parts.filter(id=>typeof id==='string').slice(0,8):[p.id]);
 for(const key of Object.keys(base)){
  if(key==='parts'||key==='id'||key==='name'||key==='icon')continue;
  if(typeof base[key]==='number'){
   base[key]=number(p[key],base[key],0,1e8);
  }else if(typeof base[key]==='string'&&typeof p[key]==='string')base[key]=p[key];
  else if(typeof base[key]==='boolean')base[key]=p[key]===true;
 }
 if(base.id===GARDENER_FLOWER){base.gardenPanelOpen=false;base.gardenStorage=Array.isArray(p.gardenStorage)?p.gardenStorage.filter(x=>x&&typeof x.id==='string'&&getPlant(x.id)).map(x=>({id:x.id,...(Number.isFinite(x.hp)?{hp:number(x.hp,0,0,1e8),maxHp:number(x.maxHp,getPlant(x.id).hp,1,1e8)}:{}),generated:x.generated===true})):[];}
 if(getPlant(base.id).temporaryPlant)restoreTemp(base);
 // A platform inherited by its occupant is nullable in createPlant; the generic
 // scalar loop cannot restore it. Keep only recognized legacy platform values.
 if(p.platform==='water'||p.platform==='roof'){
  base.platform=p.platform;
  if(!getPlant(p.id)?.platform){
   const nut=p.platform==='roof'&&(p.platformPlantId==='v6-wall-flowerpot'||specialPot(p.platformPlantId));
   const spec=getPlant(nut?p.platformPlantId:p.platform==='water'?'lilypad':'flowerpot');
   const maxHp=nut?number(p.platformMaxHp,spec.hp,spec.hp,1e7):spec.hp;
   if(nut){base.platformPlantId=spec.id;base.platformMaxHp=maxHp;}
   base.platformHp=number(p.platformHp,spec.hp,1,maxHp);
  }
 }
 if(Number.isInteger(p.r96Id)&&p.r96Id>0)base.r96Id=p.r96Id;
 if(getPlant(base.id)?.scaredy)base.r43Crouch=number(p.r43Crouch,0,0,1);
 const plantSpec=getPlant(base.id);
 const maxBurst=(plantSpec.dageGatling||base.id==='super-gatling')?Math.max(0,(plantSpec.burstShots||plantSpec.shots||1)-1):3;
 base.burstRemaining=(isClusterGun(base.id)||denseTravel(base.id)||plantSpec.r96Gatling)?integer(p.burstRemaining,0,0,maxBurst):0;
 if(plantSpec.dageBowling)base.dageNutUltimateFired=p.dageNutUltimateFired===true;
 base.burstTimer=base.burstRemaining?number(p.burstTimer,0,0,.09):0;
 base.emperorCharge=['travel-solar-emperor','blastlight-nut-shooter'].includes(base.id)?integer(p.emperorCharge,0,0,3):base.id==='travel-fire-emperor'?integer(p.emperorCharge,0,0,30):base.id==='imitation-solar-emperor'?integer(p.emperorCharge,0,0,5):0;
 base.emperorTimer=base.emperorCharge?number(p.emperorTimer,0,0,1):0;
 if(getPlant(base.id)?.squashKelp){base.kelpCharges=integer(p.kelpCharges,3,0,3);base.kelpCooldown=number(p.kelpCooldown,0,0,1);}
 if(base.id===NUCLEAR_NUT)base.nuclearAuraTimer=number(p.nuclearAuraTimer,1,0,1);
 if(base.id===BLAST_EMPEROR){base.blastEnergy=integer(p.blastEnergy,0,0,Number.MAX_SAFE_INTEGER);base.blastCooldown=number(p.blastCooldown,0,0,5);base.blastClicks=base.blastCooldown>0?0:integer(p.blastClicks,0,0,5);base.blastSelectTimer=base.blastClicks?number(p.blastSelectTimer,0,0,1):0;}
 if(base.id===WIND_SUN){base.windPetals=integer(p.windPetals,WIND_PETALS,0,WIND_PETALS);base.windRegrow=base.windPetals?0:number(p.windRegrow,10,0,10);base.windShootClock=number(p.windShootClock,0,0,PETAL_INTERVAL);}
 if(base.id===WIND_EMPEROR){base.windRemaining=integer(p.windRemaining,0,0,400);base.windWave=base.windRemaining?(p.windWave===10?10:5):0;base.windClock=number(p.windClock,0,0,WAVE_INTERVAL);base.windGuardLeft=number(p.windGuardLeft,0,0,WAVE_INTERVAL);}
 base.hp=number(p.hp,base.hp,1,base.id==='travel-fire-emperor'?1e8:base.maxHp);
 if(base.id==='travel-ice-pharos'){base.r52Energy=number(p.r52Energy,0,0,40);base.r52Focus=p.r52Focus===true; base.r52Aim=number(p.r52Aim,0,0,6);}
 // Advanced fusion shields can exceed the classic pumpkin's 4000 HP.
 // Retain the legitimate maximum while rejecting implausible/corrupt values.
 base.cover=number(p.cover,0,0,Math.max(isGiantBody(p.id)&&p.giantArmor?12000:4000,getPlant(p.id)?.coverOnPlant||0,shellType(p.shellPlantId)?getPlant(p.shellPlantId)?.hp||0:0));
 if(base.pumpkinShell&&base.cover>0&&shellType(p.shellPlantId))base.shellPlantId=p.shellPlantId;
 if(isGiantBody(base.id)){base.giantCol=integer(p.giantCol,0,0,20);base.giantArmor=p.giantArmor===true&&base.cover>0;base.pumpkinShell=base.giantArmor;base.cover=base.giantArmor?base.cover:0;base.giantReload=number(p.giantReload,0,0,36);base.giantVolley=integer(p.giantVolley,0,0,100000000);base.giantSpikeTimers=Array.from({length:3},(_,i)=>number(p.giantSpikeTimers?.[i],0,0,30));base.giantBases=Array.from({length:2},(_,i)=>getPlant(p.giantBases?.[i]?.id)?.platform?worldPlant(p.giantBases[i]):null);}
 if(magneticShell(base.id)||magneticShell(base.shellPlantId))base.magneticTimer=number(p.magneticTimer,6,0,6);
 base.magneticShield=number(p.magneticShield,0,0,1e7);base.ultimateTimer=number(p.ultimateTimer,0,0,7.5);base.umbrellaTimer=number(p.umbrellaTimer,0,0,1);
 for(const [k,cap] of [['r31Rest',30],['r31Count',2],['r31Breath',43],['r31Clock',.02],['r31Pulse',43],['r31Power',400],['r29PotTimer',25],['r29Energy',20000],['r29Rest',5],['r29Heal',2],['r29Blast',6],['ironBurst',3],['ironGap',.09],['ironAir',2],['ironSnipe',7.5],['r35Shot',.12],['r35Air',.24],['r35Snipe',.24],['magnetCount',5],['magnetWait',15],['magnetThrow',3],['brotherUltimateTimer',5],['brotherUltimateShotTimer',.04]])if(Number.isFinite(p[k]))base[k]=number(p[k],0,0,cap);
 if(Array.isArray(p.magnetQueue))base.magnetQueue=p.magnetQueue.slice(0,24).filter(q=>q&&Number.isInteger(q.row)&&Number.isFinite(q.x)&&Number.isFinite(q.left)).map(q=>({row:integer(q.row,0,0,5),x:number(q.x,0,0,1700),left:number(q.left,0,0,3)}));
 if(MAGNETIC_IDS.includes(base.id)){base.xcMagFx=number(p.xcMagFx,0,0,.5);if(base.id===NUCLEAR_MAGNET||base.id===ULTIMATE_MAGNETIC_MINE)base.xcMagEnergy=number(p.xcMagEnergy,100,0,100);if(base.id===NUCLEAR_MAGNET)base.xcMagRegen=number(p.xcMagRegen,0,0,1);if(base.id===ULTIMATE_MAGNETIC_MINE){base.xcMagAbsorbed=integer(p.xcMagAbsorbed,0,0,10);base.xcMagSurfaced=p.xcMagSurfaced===true||base.xcMagAbsorbed===10;}}
 if(base.id===BEAM_MOONFLOWER)base.beamCooldown=number(p.beamCooldown,0,0,10);
 if(base.id===SUPER_MOONFLOWER)base.waveCooldown=number(p.waveCooldown,0,0,10);
 if(base.id===SUMMONER_MOONFLOWER){base.summonerClicks=integer(p.summonerClicks,0,0,3);base.summonerWait=base.summonerClicks?number(p.summonerWait,1,0,1):0;base.skill1Cd=number(p.skill1Cd,0,0,10);base.skill2Cd=number(p.skill2Cd,0,0,20);base.skill3Cd=number(p.skill3Cd,0,0,30);}
 if(base.id===NIGHTCAP){base.nightForm=number(p.nightForm,0,0,5);base.nightCooldown=base.nightForm>0?0:number(p.nightCooldown,0,0,30);}
 if(base.id===COLONY)restoreColony(base,p);
 if(isDensePuff(base.id)){
  base.denseCount=integer(p.denseCount,integer(p.stacks,1,1,3),1,3);
  base.denseExtras=Array.isArray(p.denseExtras)?p.denseExtras.slice(0,2):[];
  normalizePuffs(base);
 }
 return base;
}
import {armorMaxFor} from './r106-health.js';
function worldZombie(z,index,board=BOARD,sourceCols=board.cols){
 if(!z||typeof z.type!=='string'||!ZOMBIE_TYPES[z.type])return null;
 const spec=ZOMBIE_TYPES[z.type];
 // Legacy cars have no individual spawn timestamp: resume cruising rather than grant a new boost.
 const entryLeft=number(z.zomboniEntryLeft,0,0,ZOMBONI_ENTRY_SECONDS);
 return {...asObject(z),id:integer(z.id,index),type:z.type,row:integer(z.row,0,0,board.rows-1),
  x:number(z.x,1400,-100,1700),y:0,hp:number(z.hp,spec.hp,-1e4,1e7),
  maxHp:number(z.maxHp,spec.hp,1,1e7),speed:number(z.speed,spec.speed,0,Math.max(200,spec.speed||0)),
  attack:number((z.type==='garg'&&(z.attack===400||z.attack===450)||z.type==='zomboni'&&(z.attack===180||z.attack===400))?spec.attack:z.attack,spec.attack,0,spec.leader?1e6:1e4),period:number(z.period,spec.period,.2,30),
  armor:number(z.armor,0,0,Math.max(2e4,spec.armor||0,Number(z.maxHp)||0)),armorMax:armorMaxFor(z,spec),biting:number(z.biting,0,-1,30),
  slow:spec.coldAndButterImmune?0:number(z.slow,0,0,100),frozen:spec.coldAndButterImmune?0:number(z.frozen,0,0,30),
  butter:spec.coldAndButterImmune?0:number(z.butter,0,0,30),butterSilent:!spec.coldAndButterImmune&&!!z.butterSilent,frost:spec.coldAndButterImmune?0:number(z.frost,0,0,1000),
  frostMax:spec.coldAndButterImmune?100:integer(z.frostMax,100,100,1000),frostCycle:!spec.coldAndButterImmune&&z.frostCycle===true,
  xcMetalLeft:number(z.xcMetalLeft,0,0,10),redHeat:z.redHeat===true,burn:number(z.burn,0,0,100),poison:number(z.poison,0,0,100),
  ...(Number.isFinite(z.r54Frost)?{r54Frost:spec.coldAndButterImmune?0:number(z.r54Frost,0,0,8)}:{}),...(Number.isFinite(z.r54Shadow)?{r54Shadow:spec.coldAndButterImmune?0:number(z.r54Shadow,0,0,5)}:{}),
  ...(Array.isArray(z.r53Poison)?{r53Poison:z.r53Poison.filter(Number.isFinite).map(v=>number(v,0,0,5)).filter(v=>v>0).slice(-5)}:{}),
  garlicLevel:integer(z.garlicLevel,0,0,30),garlicPoisonLeft:number(z.garlicPoisonLeft,0,0,1e7),kelpValue:integer(z.kelpValue,0,0,30),
  ...(spec.peaShot?{peaTimer:number(z.peaTimer,1.5,0,1.5)}:{}),
  ...(z.type==='cherry-newspaper'&&z.armor<=0?{rageLeft:number(z.rageLeft,0,0,2),shootTimer:number(z.shootTimer,.75,0,.75)}:{}),
  specialTimer:number(z.specialTimer,2,-5,60),anim:number(z.anim,0,0,1e7),
  ...(z.type==='imp'&&Number.isFinite(z.impFlightStart)?{impFlight:number(z.impFlight,0,0,.65),impFlightStart:number(z.impFlightStart,z.x,0,1700)}:{}),
  ...(z.type==='catapult'?{catapultFx:Number.isFinite(z.catapultStartX)&&Number.isFinite(z.catapultTargetX)?number(z.catapultFx,0,0,.55):0,catapultStartX:number(z.catapultStartX,0,-100,1700),catapultTargetX:number(z.catapultTargetX,0,-100,1700)}:{}),
  crushCell:(()=>{const i=integer(z.crushCell,-1,-1,sourceCols*board.rows-1);return i<0?-1:Math.floor(i/sourceCols)*board.cols+i%sourceCols;})(),
  ...(z.type==='zomboni'?{zomboniEntryLeft:entryLeft,speed:zomboniSpeed(BOARD.cw,entryLeft),baseSpeed:zomboniSpeed(BOARD.cw)}:{}),
  charmed:!!z.charmed,airborne:z.type==='imp'&&Number.isFinite(z.impFlightStart)?number(z.impFlight,0,0,.65)>0:!!z.airborne,dead:false};
}
// Keep the historical non-colony save budget, but never truncate the real
// shots of a large colony volley (including legacy R2-51 owned spores).
function retainedProjectiles(bullets,stats){return bullets.filter((b,i)=>i<600||b.xcOrbitOwner||b.visualKind==='dage-giant-nut'||b.colonyRound===true||stats?.[b.r96Owner]?.plantId===COLONY);}
function projectile(b,cols=BOARD.cols,rows=BOARD.rows){
 const copy={...asObject(b)};
 const compact=b instanceof CompactColonyRound;
 copy.hit=compact&&b.hitEmpty()?[]:Array.from(compact?b.hitValues():b?.hit||[]).filter(x=>Number.isInteger(x)).slice(0,b.longBoomerang||b.visualKind==='dage-giant-nut'||b.artPlantId==='blastlight-nut-shooter'||b.artPlantId===BLAST_EMPEROR?400:150);
 copy.torchCells=compact&&b.torchEmpty()?[]:Array.from(compact?b.torchValues():b?.torchCells||[]).filter(x=>Number.isInteger(x)).slice(0,cols);
 if(copy.hitSun?.owner){
  copy.hitSun={row:integer(copy.hitSun.row,0,0,rows-1),col:integer(copy.hitSun.col,0,0,cols-1),each:integer(copy.hitSun.each,3,1,50)};
 }
 return copy;
}
function restoreProjectile(b){
 const copy={...asObject(b)};if(copy.artPlantId==='cherry-emperor')copy.artPlantId='ultimate-cherry-shooter';
 copy.hit=new Set(Array.isArray(b.hit)?b.hit:[]);
 copy.torchCells=new Set(Array.isArray(b.torchCells)?b.torchCells:[]);
 repairDageSavedRound(copy);
 if(copy.artPlantId==='spore-shroom'&&copy.visualKind==='spore-shroom-lob'){copy.sporeTarget=integer(copy.sporeTarget,-1,-1,Number.MAX_SAFE_INTEGER);copy.lob=true;copy.lobDuration=number(copy.lobDuration,1,.55,2.4);copy.lobElapsed=number(copy.lobElapsed,0,0,copy.lobDuration);copy.lobHeight=number(copy.lobHeight,60,0,120);copy.damage=number(copy.damage,50,0,1e7);copy.speed=0;}
 if((copy.artPlantId==='imitation-solar-emperor'||copy.artPlantId===BLAST_EMPEROR)&&copy.visualKind==='sun-blast'){copy.blastLevel=integer(copy.blastLevel,1,1,5);copy.damage=0;copy.speed=325;copy.through=true;}
 if(copy.melonDartRound&&['melon-dart','ultimate-melon-dart'].includes(copy.artPlantId)&&!copy.splash){const melon=getPlant('melon');copy.damage=melon.damage;copy.splash={...melon.splash};}
 if(copy.shadowWave){copy.hit=new Set(Array.isArray(b.hit)?b.hit:[]);copy.damage=20;copy.speed=162.5;copy.life=number(copy.life,12,0,12);}
 if(copy.nightBullet){copy.hit=new Set();copy.damage=10;copy.speed=162.5;copy.hitsLeft=integer(copy.hitsLeft,10,0,10);copy.nightHitId=integer(copy.nightHitId,-1,-1,Number.MAX_SAFE_INTEGER);copy.nightHitLock=number(copy.nightHitLock,0,0,.12);copy.life=number(copy.life,20,0,20);}
 if(!Number.isFinite(copy.range))copy.range=Infinity;
 return copy.colonyRound===true?(compactColonyRound(copy)||copy):copy;
}
export function makeSnapshot(s,now=Date.now()){
 if(!s||s.sandbox||!['endless','adventure','travel'].includes(s.mode))throw new Error('无效的战场状态（实验室与自定义关卡不写入正式存档）');
 const source={
  ...(s.mode==='adventure'?{xcOriginal:!!s.xcOriginal}:{}),
  mode:s.mode,phase:['lost','won'].includes(s.phase)?s.phase:'playing',
  ...(s.mode==='adventure'||s.mode==='travel'?{levelId:s.levelId,tutorialStep:s.tutorialStep,bonusPeas:s.bonusPeas,temporaryCards:s.temporaryCards||{}}:{}),
  ...(adventureFertilizerAvailable(s)?{fertilizerCount:s.fertilizerCount,fertilizerTimer:s.fertilizerTimer}:{}),
  ...(s.classic?{classic:s.classic}:{}),
  ...(s.r96Stats?{r96Stats:s.r96Stats,r96Seq:s.r96Seq||0}:{}),
  ...(s.mode==='travel'?{travelUnlocks:s.travelUnlocks,travelCompletedLevels:s.travelCompletedLevels||[],travelLegacyUnlocks:s.travelLegacyUnlocks||[],magicDrones:s.magicDrones||[],finalEffects:s.finalEffects||[],radiation:s.radiation||null,finalDrops:s.finalDrops||[],finalRefunds:s.finalRefunds||{}}:{}),
  ...(getAdventureLevel(s.levelId)?.conveyor?{conveyorTimer:s.conveyorTimer}:{}),
  ...(s.mode==='adventure'&&Array.isArray(s.adventureDeckIds)?{adventureDeckIds:s.adventureDeckIds.slice()}:{}),
  t:s.t,sun:s.sun,xcMagneticFields:s.xcMagneticFields||[],doomLoans:s.doomLoans||[],autoCollectSun:s.autoCollectSun===true,sleepPlanting:s.sleepPlanting===true,premiumFusion:s.premiumFusion===true,specialSeed:specialSeedId(s.specialSeed),tempSeed:tempSeedId(s),specialCooldown:s.specialCooldown||0,mysteryUnlocked:s.mysteryUnlocked===true,mysteryPlants:s.mysteryPlants||[],mysterySeed:s.mysterySeed,mysteryCooldown:s.mysteryCooldown||0,fusionCards:s.fusionCards||{},gardenCards:s.gardenCards||{},shadowSummons:s.shadowSummons||[],grid:s.grid,zombies:s.zombies,fogClear:s.fogClear||0,
  bullets:retainedProjectiles(s.bullets,s.r96Stats).map(b=>projectile(b,boardFor(s).cols,boardFor(s).rows)),
  suns:s.suns.slice(0,200),mowers:s.mowers,
  craters:s.craters,graves:s.graves||[],iceTrails:s.iceTrails||[],coins:s.coins,cooldowns:s.cooldowns,
  kills:s.kills,spawnCount:s.spawnCount,spawnTimer:s.spawnTimer,skyTimer:s.skyTimer,
  wave:s.wave,waveClock:s.waveClock,flags:s.flags,uid:s.uid,solved:Array.from(s.solved),
  totalSuns:s.totalSuns,page:s.page,lastPlanted:s.lastPlanted,record:s.record,
  quickRecipe:s.quickRecipe,selected:null,
  deckIds:s.decks.map(p=>p.id),tool:s.tool,gloveMode:s.gloveMode,gloveCollective:s.gloveCollective===true,
  gloveCooldown:s.gloveCooldown,glovePickup:s.glovePickup
 };
 return {version:SAVE_VERSION,savedAt:now,state:clonePlain(source)};
}
export function restoreSnapshot(snapshot,travelProgress={}){
 if(!snapshot||snapshot.version!==SAVE_VERSION||!snapshot.state||!['endless','adventure','travel'].includes(snapshot.state.mode))
  throw new Error('存档格式不受支持');
 const raw={...asObject(snapshot.state)};
 if(Array.isArray(raw.deckIds)&&raw.deckIds.includes('cherry-emperor')){const ids=[...new Set(raw.deckIds.map(retiredId))];if(raw.mode==='endless'){for(const id of DEFAULT_DECK)if(ids.length<10&&!ids.includes(id))ids.push(id);}raw.deckIds=ids;}
 raw.lastPlanted=retiredId(raw.lastPlanted);if(Array.isArray(raw.solved))raw.solved=raw.solved.map(retiredId);
 // Old saves from Alpha 0.4 lacked a restricted deck; migrate them to a
 // playable ten-card legacy selection while keeping battlefield progression.
 let deckIds=DEFAULT_DECK;
 const adventure=raw.mode==='adventure',travel=raw.mode==='travel';
 if(travel&&!getTravelLevel(raw.levelId))throw new Error('未知旅行关卡');
 if(adventure&&!getAdventureLevel(raw.levelId))throw new Error('未知冒险关卡');
 try{if(!adventure&&!travel&&Array.isArray(raw.deckIds))deckIds=deckFromIds(raw.deckIds).map(p=>p.id);}
 catch{throw new Error('存档携带的十张植物卡无效');}
 const s=adventure?newAdventure(raw.levelId,raw.xcOriginal===true,Array.isArray(raw.adventureDeckIds)?raw.adventureDeckIds:null):travel?newTravel(raw.levelId,Array.isArray(raw.deckIds)?raw.deckIds:null,{completedLevels:[...new Set([...(Array.isArray(raw.travelCompletedLevels)?raw.travelCompletedLevels:[]),...(travelProgress.completedLevels||[])])]},{retainedDeckIds:Array.isArray(raw.deckIds)?raw.deckIds:[],legacyTrialUnlocks:Array.isArray(raw.travelCompletedLevels)?(Array.isArray(raw.travelLegacyUnlocks)?raw.travelLegacyUnlocks:[]):(Array.isArray(raw.travelUnlocks)?raw.travelUnlocks:[])}):newGame(deckIds);
 if(adventure){s.tutorialStep=getAdventureLevel(raw.levelId).tutorial===false?3:integer(raw.tutorialStep,0,0,3);s.bonusPeas=raw.levelId===ADVENTURE_ONE.id?integer(raw.bonusPeas,0,0,3):0;s.temporaryCards=Object.fromEntries(Object.entries(asObject(raw.temporaryCards)).filter(([id])=>id==='cherry-nut').map(([id,v])=>[id,integer(v,0,0,1)]));syncTutorialDeck(s);}
 if(adventure&&getAdventureLevel(raw.levelId).conveyor){const l=getAdventureLevel(raw.levelId);s.decks=(Array.isArray(raw.deckIds)?raw.deckIds:[]).filter(id=>adventureOriginalDeck(l,s.xcOriginal).includes(id)).slice(0,10).map(getPlant);s.conveyorTimer=number(raw.conveyorTimer,l.conveyorInterval||3,0,l.conveyorInterval||3);}
 s.autoCollectSun=raw.autoCollectSun===true;s.sleepPlanting=raw.sleepPlanting===true;s.premiumFusion=raw.premiumFusion===true;s.specialSeed=specialSeedId(raw.specialSeed);s.tempSeed=tempSeedId(raw);s.specialCooldown=number(raw.specialCooldown,0,0,120);s.mysteryPlants=Array.isArray(raw.mysteryPlants)?raw.mysteryPlants.filter(isMysteryPlant):raw.mysteryUnlocked===true?['scaredy-king','scaredy-queen']:[];s.mysterySeed=isMysteryPlant(raw.mysterySeed)?raw.mysterySeed:MYSTERY_KING;mergeMysteryPlants(s,{completedLevels:[...new Set([...(s.travelCompletedLevels||[]),...(travelProgress.completedLevels||[])])]});s.mysteryCooldown=number(raw.mysteryCooldown,0,0,120);
 if(isSurvival(s.levelId))s.classic=restoreSurvival(raw.classic,s.levelId);
 const board=boardFor(s),sourceCols=raw.grid?.[0]?.length;
 if(!Array.isArray(raw.grid)||raw.grid.length!==board.rows||!(sourceCols===board.cols||(adventure&&sourceCols===BOARD.cols))||raw.grid.some(r=>!Array.isArray(r)||r.length!==sourceCols))
  throw new Error('存档草坪结构无效');
 // R1 adventure saves had nine columns. Append only; do not shift entities or clear data.
 s.grid=raw.grid.map(row=>[...row.map(worldPlant),...Array(board.cols-sourceCols).fill(null)]);
 for(const row of s.grid)for(let c=0;c<row.length;c++){const p=row[c];if(!isGiantBody(p?.id))continue;if(p.giantCol!==c||c+1>=row.length||row[c+1]?.id!==p.id||row[c+1]?.giantCol!==c)throw new Error('巨型植物双格存档不完整');row[c+1]=p;c++;}
 if(!validateNuclearNutLayout(s))throw new Error('核爆坚果存档违反数量或间距限制');
 // R2-116 mistakenly put generated cards in the body. Preserve them as unspent cards on migration.
 s.gardenCards=Object.fromEntries(Object.entries(asObject(raw.gardenCards)).filter(([id])=>id!==GARDENER_FLOWER&&getPlant(id)).map(([id,n])=>[id,integer(n,0,0,1000000)]).filter(([,n])=>n>0));
 for(const row of s.grid)for(const p of row)if(p?.id===GARDENER_FLOWER){
  for(const entry of p.gardenStorage)if(entry.generated)s.gardenCards[entry.id]=(s.gardenCards[entry.id]||0)+1;
  p.gardenStorage=p.gardenStorage.filter(entry=>!entry.generated);
 }
 s.fusionCards=Object.fromEntries(GIANT_PRODUCTS.map(p=>[p.id,integer(raw.fusionCards?.[p.id],0,0,1000000)]).filter(([,n])=>n>0));s.giantAim=null;
 s.zombies=(Array.isArray(raw.zombies)?raw.zombies:[]).slice(0,400).map((z,i)=>worldZombie(z,i,board,sourceCols)).filter(Boolean);
 for(const z of s.zombies)z.y=board.y+(z.row+.55)*board.ch;s.hasLeaders=s.zombies.some(z=>LEADER_ZOMBIES[z.type]?.leader);
 s.xcMagneticFields=(Array.isArray(raw.xcMagneticFields)?raw.xcMagneticFields:[]).filter(f=>f&&Number.isFinite(f.left)&&f.left>0).map(f=>({ultimate:f.ultimate===true,left:number(f.left,0,0,f.ultimate===true?10:5),frame:number(f.frame,0,0,1),owner:integer(f.owner,0,0,Number.MAX_SAFE_INTEGER)}));
 s.bullets=retainedProjectiles(Array.isArray(raw.bullets)?raw.bullets:[],raw.r96Stats).map(restoreProjectile).filter(b=>typeof b.x==='number'&&typeof b.y==='number');
 s.shadowSummons=normalizeShadowSummons(raw.shadowSummons,board);
 for(const b of s.bullets)if(b.hitSun){
  const owner=s.grid[b.hitSun.row]?.[b.hitSun.col];
  b.hitSun=owner?{owner,row:b.hitSun.row,col:b.hitSun.col,each:integer(b.hitSun.each,3,1,50)}:null;
 }
 for(const b of s.bullets)if(b.magicSource&&(!travel||!Number.isInteger(b.magicSource.row)||!Number.isInteger(b.magicSource.col)||b.magicSource.row<0||b.magicSource.row>=board.rows||b.magicSource.col<0||b.magicSource.col>=board.cols))delete b.magicSource;
 if(travel)s.magicDrones=(Array.isArray(raw.magicDrones)?raw.magicDrones:[]).slice(0,24).filter(d=>d&&Number.isInteger(d.row)&&d.row>=0&&d.row<board.rows&&Number.isInteger(d.col)&&d.col>=0&&d.col<board.cols).map(d=>({row:d.row,col:d.col,remaining:integer(d.remaining,0,0,60),timer:number(d.timer,.05,0,.05)})).filter(d=>d.remaining>0);
 if(travel){
  s.finalEffects=(Array.isArray(raw.finalEffects)?raw.finalEffects:[]).slice(0,240).filter(e=>e&&['nuclear','bamboo'].includes(e.kind)&&Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.left)&&e.left>0).map(e=>({...e,x:number(e.x,0,-200,1800),y:number(e.y,0,-200,1100),left:number(e.left,1,0,5),damage:number(e.damage,200,0,1e7),...(e.kind==='nuclear'?{vx:number(e.vx,0,-325,325),vy:number(e.vy,0,-325,325),ids:(Array.isArray(e.ids)?e.ids:[]).filter(Number.isInteger).slice(0,3)}:{row:integer(e.row,0,0,board.rows-1),step:e.step===.02?.02:.2,clock:number(e.clock,0,0,.2)})}));
  const q=raw.radiation;if(q&&[q.x,q.y,q.left,q.clock].every(Number.isFinite)&&q.left>0)s.radiation={x:number(q.x,0,0,1700),y:number(q.y,0,0,900),left:number(q.left,0,0,10),clock:number(q.clock,.5,0,.5)};
  s.finalDrops=(Array.isArray(raw.finalDrops)?raw.finalDrops:[]).slice(0,20).filter(d=>d&&s.decks.some(p=>p.id===d.id)&&[d.x,d.y,d.left].every(Number.isFinite)&&d.left>0).map(d=>({...d,left:number(d.left,0,0,20)}));
  s.finalRefunds=Object.fromEntries(Object.entries(asObject(raw.finalRefunds)).filter(([id])=>s.decks.some(p=>p.id===id)).map(([id,n])=>[id,integer(n,0,0,9)]));
  for(const z of s.zombies)if(z.r31Soul){z.r31SoulLeft=number(z.r31SoulLeft,0,0,10);z.r31SoulHp=number(z.r31SoulHp,z.hp,0,z.maxHp);z.r31SoulFactor=z.r31SoulFactor===2?2:1;}
 }
 s.suns=(Array.isArray(raw.suns)?raw.suns:[]).slice(0,200).map(asObject);
 s.mowers=Array.isArray(raw.mowers)&&raw.mowers.length===board.rows?raw.mowers.map(Boolean):Array(board.rows).fill(true);
 s.craters=(Array.isArray(raw.craters)?raw.craters:[]).slice(0,board.rows*board.cols).map(asObject).filter(c=>number(c.life,0)>0);
 s.graves=(Array.isArray(raw.graves)?raw.graves:[]).slice(0,20).map(asObject).filter(g=>Number.isInteger(g.row)&&g.row>=0&&g.row<board.rows&&Number.isInteger(g.col)&&g.col>=0&&g.col<board.cols);
 // Earlier versions wrote multiple overlapping samples per ice-covered cell.
 // Keep the longest remaining life so old saves retain all legal ice terrain.
 const iceCells=new Map();
 for(const t of (Array.isArray(raw.iceTrails)?raw.iceTrails:[])){
  const row=t?.row,x=t?.x,life=number(t?.life,0,0,32);
  if(!Number.isInteger(row)||row<0||row>=board.rows||!Number.isFinite(x)||life<=0)continue;
  const col=Math.floor((x-BOARD.x)/BOARD.cw);
  if(col<0||col>=board.cols)continue;
  const key=row*board.cols+col,prior=iceCells.get(key);
  if(!prior||life>prior.life)iceCells.set(key,{row,x:BOARD.x+(col+.5)*BOARD.cw,life});
 }
 s.iceTrails=[...iceCells.values()];
 s.coins=number(raw.coins,0,0,1e9);
 s.doomLoans=(Array.isArray(raw.doomLoans)?raw.doomLoans:[]).filter(n=>Number.isFinite(n)&&n>=0&&n<=10).sort((a,b)=>a-b);
 const cooldowns=asObject(raw.cooldowns);
 s.cooldowns=Object.fromEntries(Object.entries(cooldowns).filter(([id])=>!!getPlant(id))
   .map(([id,value])=>[id,number(value,0,0,120)]));
 s.fogClear=number(raw.fogClear,0,0,30);s.sun=number(raw.sun,500,-1e9,1e9);s.t=number(raw.t,0,0,1e9);
 s.kills=integer(raw.kills);s.spawnCount=integer(raw.spawnCount);
 s.spawnTimer=number(raw.spawnTimer,4,-1,50);s.skyTimer=number(raw.skyTimer,8,-1,30);
 s.wave=integer(raw.wave,1,1,1e7);s.waveClock=number(raw.waveClock,0,0,3600);
 s.flags=integer(raw.flags);s.uid=integer(raw.uid,1);
 s.totalSuns=integer(raw.totalSuns);s.page=integer(raw.page,0,0,Math.ceil(SEEDS.length/7)-1);
 s.lastPlanted=getPlant(raw.lastPlanted)?.id||null;
 s.quickRecipe=RECIPES.some(recipe=>recipe.id===raw.quickRecipe)?raw.quickRecipe:null;
 s.selected=s.decks.some(p=>p.id===raw.selected)?raw.selected:null;
 s.quickRecipe=s.decks.some(p=>p.id===raw.quickRecipe)?raw.quickRecipe:null;
 if(adventureFertilizerAvailable(s)){s.fertilizerCount=integer(raw.fertilizerCount,s.fertilizerCount,0,1e7);s.fertilizerTimer=number(raw.fertilizerTimer,70,0,70);}
 s.tool=['seed','shovel','glove','fertilizer'].includes(raw.tool)?raw.tool:'seed';
 if(s.tool==='fertilizer'&&(!adventureFertilizerAvailable(s)||s.fertilizerCount<1))s.tool='seed';
 if(s.tool==='glove'&&!adventureGloveAvailable(s))s.tool='seed';
 s.shovel=s.tool==='shovel';
 s.gloveMode=raw.gloveMode==='zombie'?'zombie':'plant';s.gloveCollective=raw.gloveCollective===true;
 s.gloveCooldown={
  plant:number(raw.gloveCooldown?.plant,0,0,10),
  zombie:number(raw.gloveCooldown?.zombie,0,0,30)
 };
 if(travel&&!s.classic)s.gloveCooldown.plant=0;
 s.glovePickup=null; // pending click sequences must be restarted after loading
 s.record=integer(raw.record,s.wave,0);s.solved=new Set((Array.isArray(raw.solved)?raw.solved:[]).filter(x=>!!getPlant(x)));
 if(raw.r96Stats&&typeof raw.r96Stats==='object'){s.r96Stats=Object.fromEntries(Object.entries(raw.r96Stats).filter(([id,v])=>/^\d+$/.test(id)&&v&&getPlant(v.plantId)).slice(0,10000).map(([id,v])=>[id,{plantId:v.plantId,damage:number(v.damage,0,0,1e12),kills:integer(v.kills,0,0,1e9),sun:number(v.sun,0,0,1e12)}]));s.r96Seq=Math.max(integer(raw.r96Seq,0,0,1e9),...Object.keys(s.r96Stats).map(Number));}
 s.phase=raw.phase==='lost'?'lost':(adventure||travel)&&raw.phase==='won'?'won':'playing';s.paused=false;s.hover=null;
 s.message='存档已载入 · 第 '+s.wave+' 波';s.messageLeft=4;
 return s;
}
export function saveGame(s,slot='slot1',storage=globalThis.localStorage){
 if(!safeId(slot)||s?.mode!=='endless')throw new Error('无效无尽存档槽位');
 const snapshot=makeSnapshot(s);
 storage.setItem(SAVE_PREFIX+slot,JSON.stringify(snapshot));
 return snapshot;
}
export function loadGame(slot='slot1',storage=globalThis.localStorage){
 if(!safeId(slot))throw new Error('无效存档槽位');
 const raw=storage.getItem(SAVE_PREFIX+slot);
 if(!raw)return null;
 try{const s=restoreSnapshot(JSON.parse(raw));if(s.mode!=='endless')throw new Error('非旧战场存档');return s;}
 catch(error){throw new Error('存档读取失败：'+error.message);}
}
export function listSaves(storage=globalThis.localStorage){
 return SAVE_SLOTS.map(slot=>{
  try{
   const raw=storage.getItem(SAVE_PREFIX+slot);
   if(!raw)return {slot,exists:false};
   const snap=JSON.parse(raw);
   return {slot,exists:snap.version===SAVE_VERSION,savedAt:snap.savedAt,
    wave:snap.state?.wave||1,kills:snap.state?.kills||0,phase:snap.state?.phase||'playing'};
  }catch{return {slot,exists:false,invalid:true};}
 });
}
export function exportLegacySave(slot,storage=globalThis.localStorage){
 if(!safeId(slot))throw new Error('无效存档槽位');
 return storage.getItem(SAVE_PREFIX+slot);
}
export function deleteSave(slot,storage=globalThis.localStorage){
 if(!safeId(slot))throw new Error('无效存档槽位');
 storage.removeItem(SAVE_PREFIX+slot);
}

// Separate key: starting or saving adventure must never overwrite a legacy slot.
export function saveAdventure(s,storage=globalThis.localStorage){
 if(s?.mode!=='adventure')throw new Error('无效冒险存档');
 const snapshot=makeSnapshot(s);storage.setItem(adventureSaveKey(s.levelId),JSON.stringify(snapshot));return snapshot;
}
export function loadAdventure(storage=globalThis.localStorage,id=ADVENTURE_ONE.id){
 const raw=storage.getItem(adventureSaveKey(id));if(!raw)return null;
 const s=restoreSnapshot(JSON.parse(raw),readTravelProgress(storage));if(s.mode!=='adventure'||s.levelId!==id)throw new Error('无效冒险存档');return s;
}

export const TRAVEL_SAVE_KEY='pvzxc.travel.battle.v1';
export function saveTravel(s,storage=globalThis.localStorage){
 if(s?.mode!=='travel'||!getTravelLevel(s.levelId))throw new Error('无效旅行存档');
 if(s.classic){const snapshot=makeSnapshot(s);storage.setItem(travelSaveKey(s.levelId),JSON.stringify(snapshot));const key=classicSavePrefix(s.levelId)+'.progress.v1';let old={};try{old=JSON.parse(storage.getItem(key))||{};}catch{}const round=survivalLevel(s.levelId).number-(s.phase==='won'?0:1);storage.setItem(key,JSON.stringify({bestRound:Math.max(Number(old.bestRound)||0,round),bestPoints:Math.max(Number(old.bestPoints)||0,s.classic.points),completed:old.completed===true||round===survivalLevel(s.levelId).totalRounds}));return snapshot;}
 // Preserve a previously completed R19 battle before replacing its active slot.
 const prior=readTravelProgress(storage);for(const id of prior.completedLevels)recordTravelVictory({mode:'travel',levelId:id,phase:'won',kills:prior.bestByLevel[id]},storage);
 const snapshot=makeSnapshot(s);storage.setItem(travelSaveKey(s.levelId),JSON.stringify(snapshot));if(s.phase==='won')recordTravelVictory(s,storage);return snapshot;
}
export function loadTravel(storage=globalThis.localStorage,id=TRAVEL_ONE.id){
 const raw=storage.getItem(travelSaveKey(id));if(!raw)return null;
 const s=restoreSnapshot(JSON.parse(raw),readTravelProgress(storage));if(s.mode!=='travel'||(isSurvival(id)?survivalLevel(s.levelId)?.branch!==survivalLevel(id).branch:s.levelId!==id))throw new Error('非旅行存档');return s;
}


// R61: enumerate the existing per-level and per-branch keys without writing,
// migrating, deleting or creating any browser save. Empty slots are not results.
export function listCampaignSaves(storage=globalThis.localStorage){
 const candidates=[
  ...ADVENTURE_LEVELS.map(l=>({mode:'adventure',id:l.id,key:adventureSaveKey(l.id),label:l.name})),
  ...ALL_TRAVEL_LEVELS.map(l=>({mode:'travel',id:l.id,key:travelSaveKey(l.id),label:travelTarget(l.id)?(getPlant(travelTarget(l.id))?.name||l.name):l.name})),
  ...CLASSIC_BRANCHES.map(b=>({mode:'classic',id:b.id,key:travelSaveKey(b.id),label:b.name}))
 ];
 const results=[];
 for(const slot of candidates){
  const raw=storage.getItem(slot.key);
  if(raw===null||raw===undefined)continue;
  try{
   const snap=JSON.parse(raw),s=restoreSnapshot(snap,readTravelProgress(storage));
   if(slot.mode==='adventure'?(s.mode!=='adventure'||s.levelId!==slot.id):s.mode!=='travel'||(slot.mode==='classic'?survivalLevel(s.levelId)?.branch!==survivalLevel(slot.id)?.branch:s.levelId!==slot.id))throw Error('存档关卡不匹配');
   const round=slot.mode==='classic'?survivalLevel(s.levelId):null;
   const plants=s.grid.flat().filter(p=>p&&p.hp>0).length;
   results.push({...slot,levelId:s.levelId,savedAt:Number.isFinite(snap.savedAt)?snap.savedAt:null,phase:s.phase,wave:s.wave,flags:s.flags,kills:s.kills,sun:s.sun,coins:s.coins,plants,round:round?.number??null,totalRounds:round?.totalRounds??null,deckIds:s.decks.map(p=>p.id),resumable:s.phase==='playing'||(slot.mode==='classic'&&s.phase==='won'&&round.number<round.totalRounds)});
  }catch(e){results.push({...slot,invalid:true,resumable:false,error:'存档无法读取：'+e.message});}
 }
 return results.sort((a,b)=>(b.savedAt??-1)-(a.savedAt??-1)||a.key.localeCompare(b.key));
}
export function exportCampaignSave(mode,id,storage=globalThis.localStorage){
 if(mode==='adventure'&&getAdventureLevel(id))return storage.getItem(adventureSaveKey(id));
 if(mode==='travel'&&ALL_TRAVEL_LEVELS.some(l=>l.id===id))return storage.getItem(travelSaveKey(id));
 if(mode==='classic'&&CLASSIC_BRANCHES.some(b=>b.id===id))return storage.getItem(travelSaveKey(id));
 throw Error('未知战场存档槽位');
}

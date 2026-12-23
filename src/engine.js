import {plainVolleyRound,melonTargetIndex} from './r2-49-melon-index.js';
import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,TEMP_SHIELD,temporarySeed,settleLoans,updateTemporary} from './r2-20-temporary.js';
import {WIND_EMPEROR,isWindSun,startWindEmperor,updateWindSun,advanceWindPetal,windDamage,windInvincible} from './r2-6-wind-sun.js';
import {ICE_ELECTRIC,DOOM_THUNDER,SHATTER,THUNDER_MUSHROOM,THUNDERSTORM_MUSHROOM,THUNDER_SHATTER,launchR23,advanceR23,thunderDamage,brotherUltimateRoll,brotherUltimateAngles} from './r2-3-combat.js';
import {pvz2Fx} from './r53-plants.js';
import {BLAST_EMPEROR,NUCLEAR_NUT,BLAST_SKILLS,BLAST_COOLDOWN,BLAST_SELECTION_TIME,grantBlastEnergy,notifyEmperorRelease,nuclearNutCost,nuclearNutDamage,canPlaceNuclearNut,NUCLEAR_NUT_DPS} from './r84-originals.js';
import {r83Event,r83Prune} from './r83-feedback.js';
import {FUSION_POTATO,giantSpec,isGiantBody,giantRecipe} from './r82-giants.js';
import {updateR55Plant,r55DamageScale,r55TickBuff} from './r55-subtypes.js';
import {updatePvz2Plant,pvz2Impact,tickPvz2Poison,prunePvz2Fx,tickPvz2VisualStatus,isPvz2,pvz2Muzzle,shadowPowered} from './r53-plants.js';
import {XC_NUT,adventureOriginalDeck,r52HasTrait,travelTitle,ALL_TRAVEL_SUBTYPES,r55HasTrait} from './r52-data.js';
import {r52Launch} from './r52-art.js';
import {r51CatLaunch,R51_DRONE_OFFSET} from './r51-art.js';
import {isR48Art,r48MagnetAnchor} from './r48-art.js';
import {r47Launch} from './r47-art.js';
import {isR46Art,r46Launch} from './r46-art.js';
import {isR45Art,r45Launch} from './r45-art.js';
import {r44Launch} from './r44-art.js';
import {r38Launch} from './r38-art.js';
import {CLASSIC_ROUNDS,isSurvival,survivalState,survivalScore,settleSurvival,survivalShop,survivalLevel,classicConfig,classicRoundList,classicCanContinue,classicNextState,classicZombieScale,classicIncoming,classicHealing,classicFlagAward} from './classic-travel.js';
import {LEADER_ZOMBIES,leaderDamage,prepareLeaderDamage,leaderImmune,leaderActive,initLeader,advanceLeader,generalConversion} from './leader-r33.js';
import {updateR31Plant,advanceR31,activateGrim,collectFinalCard,r31Chain,nuclear,emitNuclearRing} from './travel-r31.js';
import {ironFusionAllowed,ironImpact,updateR30Plant} from './travel-r30.js';
import {r35Prune,r35Event} from './travel-r35-fx.js';
import {specialPot,specialPotId,upgradeSilver,exchangeOverflow,moneyConvert,moneyFlight,moneyHit,lightDamage,lightBlock,updateR29Plant,lightLevel} from './travel-r29.js';
import {r43Launch,r43Afraid,isR43Art} from './r43-art.js';
import {r42Launch} from './r42-art.js';
import {r41Launch} from './r41-art.js';
import {r40Launch} from './r40-art.js';
import {r37Launch} from './travel-r37-art.js';
import {gunLaunchOffset,isClusterGun} from './r25-gun.js';
import {magneticShell,shellType,omni,roofTerrain,updateMagneticShell,applyMagneticShield,updateTravelUmbrella,umbrellaUltimate,umbrellaTarget,launchUmbrella,bounceUmbrella} from './r26-fields.js';
import {ADVENTURE_LEVELS,TRAVEL_LEVELS,ADVENTURE_ONE,ADVENTURE_TWO,ADVENTURE_FOUR,getAdventureLevel,adventureEnemy,adventureGloveAvailable,rewardLabel,advanceTutorial,tutorialHint,TRAVEL_ONE,battleLevel,travelDoomShot,travelDoomInterval,travelSunValue,travelCardCooldown,temporaryReplant,travelGloveCooldown,GATLING_SHOT_GAP,getTravelLevel,travelDeckIds,travelUnlocks,adventureFertilizerAvailable,ICE_TUTORIAL_CELLS} from './levels.js';
import {coldImpactDamage,applyFrostHit,finishFrostCycle} from './frost.js';
import {SEEDS,RECIPES,getPlant,recipeFor,recipeForMode,canUsePlant,giftCandidates,createPlant,unlockedSeeds,costFor,temporaryQuote} from './model.js';
import {deckFromIds,DEFAULT_DECK,SPECIAL_SEEDS,specialSeedId} from './deck.js';
// Keep the original logical cell coordinates and physics for historical endless saves.
import {COLONY,colonyPopulation,loseColonyBody,growColony} from './r2-51-colony.js';
import {plainColonyRound,colonyRoundIndex,cloneColonyRound,compactColonyRound,recordColonyHit,colonyHitTarget,colonyTargetRows,colonyHasTarget} from './r2-52-colony-perf.js';
import {puffCount,puffMembers,normalizePuffs,appendPuff,takePuff,singlePuff,puffGeometry,puffBodyScale,isDensePuff} from './r87-dense.js';
import {MYSTERY_CHALLENGE_ID,MYSTERY_KING,MYSTERY_QUEEN,isMysteryPlant,isMysteryScaredy,CHERRY_EMPEROR,CHERRY_CHALLENGE_ID,CHERRY_SPIKE_EMPEROR,SPIKE_CHALLENGE_ID,SHATTER_CHALLENGE_ID,WIND_CHALLENGE_ID,FULL_LINE_SHOOTER,FULL_LINE_CHALLENGE_ID,FULL_LINE_CANNON,FULL_LINE_CANNON_CHALLENGE_ID,MYSTERY_PLANTS,mergeMysteryPlants,mysteryAvailable,mysteryForm} from './r88-mystery.js';
import {ALL_TRAVEL_LEVELS} from './levels.js';
import {SOUTHWEST_SHROOM,SOUTHWEST_HOLY_SHROOM,HONGBO_SHROOM,GOLD_SHIELD,DAZZLE_SHROOM,isSouthwest,isCherry,premiumExtraSun} from './r2-67-premium-fusion.js';
import {MAGNETIC_IDS,updateMagneticPlant,advanceMagneticFields,magneticTarget} from './r2-114-magnetic-series.js';
import {GOLD_BALL_PITCHER,MAGNET_CHARM_SHROOM,SUPER_GATLING_SCAREDY,BLOOD_NUT,GARDENER_FLOWER,goldBallSplashDamage,scaredyGatlingMode,creditBloodLoss,gardenPool,gardenStore} from './r2-116-candidates.js';
import {HIGH_NUT_SHROOM,POT_EMPEROR,DIAMOND_SHIELD,METAL_SHROOM,MAGNET_NUT,livingPlants,hasHighNut,guardianFor,shareHealing,healRecent,metalized,pullMetalized} from './r2-113-recent-plants.js';
import {BEAM_MOONFLOWER,SUPER_MOONFLOWER,SUMMONER_MOONFLOWER,NIGHTCAP,SHADOW_SQUASH,SHADOW_WAVE_DAMAGE,activateShadowFamilyPlant,updateShadowFamilyPlant,advanceShadowSummons,shadowSquashAfterSlam,nightcapIntercept} from './r2-119-shadow-family.js';
import {validateAdventureDeck} from './r95-adventure-deck.js';
import {withPlantSource,beginBulletSource,endBulletSource,recordPlantDamage,recordDirectBulletDamage,sourceDamageScale,damageScaleForStats,plantSunAmount,creditPlantSun,hasR96Trait,statFor} from './r96-combat.js';
export const BOARD=Object.freeze({x:184,y:188,w:1053,h:540,rows:5,cols:9,cw:117,ch:108});
export const ADVENTURE_BOARD=Object.freeze({...BOARD,cols:ADVENTURE_ONE.sourceCols,w:BOARD.cw*ADVENTURE_ONE.sourceCols});
export const POOL_BOARD=Object.freeze({...ADVENTURE_BOARD,rows:6,ch:90});
export const ROOF_BOARD=Object.freeze({...POOL_BOARD,terrain:'roof'});
export const ROOF_FIVE_BOARD=Object.freeze({...ADVENTURE_BOARD,terrain:'roof'});
const SIX_BOARD=Object.freeze({...ADVENTURE_BOARD,rows:6,ch:90});
const levelBoards=new Map([...ADVENTURE_LEVELS,...ALL_TRAVEL_LEVELS,...CLASSIC_ROUNDS].map(l=>[l.id,l.map==='roof'?(l.sourceRows===5?ROOF_FIVE_BOARD:ROOF_BOARD):['pool','fog'].includes(l.map)?POOL_BOARD:l.sourceRows===6?SIX_BOARD:ADVENTURE_BOARD]));
export function boardFor(s){if(s?.sandbox){const map=s.sandbox.level.map;return map==='roof'?ROOF_FIVE_BOARD:map==='pool'||map==='fog'?POOL_BOARD:ADVENTURE_BOARD;}return s&&(s.mode==='adventure'||s.mode==='travel')?(levelBoards.get(s.levelId)||BOARD):BOARD;}
export const waterRow=(s,row)=>boardFor(s)===POOL_BOARD&&(row===2||row===3);
// A land mine or spike can absorb aquatic kelp as an ingredient on dry ground.
// Other recipes must still validate the incoming card (including pot upgrades).
function landKelp(spec){return !!(spec?.tangleLandMine||spec?.landKelpSpike);}
function kelpTerrain(s,row,spec){
 if(landKelp(spec))return !waterRow(s,row);
 if(spec?.waterOnly||spec?.doomKelp||spec?.spicyKelp||spec?.squashKelp)return waterRow(s,row);
 return true;
}
function materialTerrain(s,row,item,cur,recipe){
 if(recipe?.id===POT_EMPEROR)return !!cur&&(getPlant(cur.id)?.platform==='roof'||cur.id==='travel-solar-emperor');
 return poolTerrain(s,row,item.id==='tangle'&&landKelp(recipe)?recipe:item,cur);
}
function poolTerrain(s,row,item,cur){if(!kelpTerrain(s,row,item))return false;if(boardFor(s).terrain==='roof')return roofTerrain(item,cur);if(boardFor(s)!==POOL_BOARD)return true;if(s.mode==='travel'&&['travel-ice-rock','travel-fire-rock','travel-steel-rock','travel-magic-cattail'].includes(item.id)&&waterRow(s,row))return false;const aquatic=item.platform==='water'||item.waterPreferred;if(!waterRow(s,row))return !aquatic;if(aquatic)return item.platform!=='water'||!cur;return item.platform!=='roof'&&!!cur&&(cur.platform==='water'||getPlant(cur.id)?.waterPreferred);}
function zombieTerrain(s,row,type){return boardFor(s)!==POOL_BOARD||!!ZOMBIE_TYPES[type]?.water===waterRow(s,row)||!!ZOMBIE_TYPES[type]?.airborne;}
import {TRAVEL_RECIPE_IDS,travelAllows,denseTravel,emperorCost,emperorDamage,frostTravelFlags,travelRock,steelDamage,steelIncoming,magicDamage} from './travel-r21.js';
import {CLASSIC_ZOMBIES} from './classic.js';
import {applySpecialZombie,pickEndlessEnemy} from './zombie-special.js';
import {ZOMBIE_DEATH_DURATION} from './animation.js';
import {ZOMBONI_ENTRY_SECONDS,zomboniSpeed,advanceZomboniMotion} from './zomboni-motion.js';
export const ENDLESS={name:'植物大战僵尸 新刺版',initialSun:500,waveDuration:34,initialSpawn:9,minimumSpawn:1.25};
// Keep the 26 classic legacy IDs separate from Fusion-specific enemies.
export const ZOMBIE_TYPES={...CLASSIC_ZOMBIES,...LEADER_ZOMBIES,'pea-zombie':{name:'豌豆射手僵尸',hp:200,speed:.16*BOARD.cw,attack:50,period:.5,peaShot:true},
 'duck-cone':{...CLASSIC_ZOMBIES.cone,name:'鸭子救生圈路障僵尸',speed:.16*BOARD.cw,attack:50,period:.5,water:true},
 'duck-bucket':{...CLASSIC_ZOMBIES.bucket,name:'鸭子救生圈铁桶僵尸',speed:.16*BOARD.cw,attack:50,period:.5,water:true},
 'diamond-box':{name:'钻石套娃僵尸',hp:5000,bodyShellArt:3000,speed:.13*BOARD.cw,attack:50,period:.5,nextForm:'gold-box'},
 'gold-box':{name:'黄金套娃僵尸',hp:3000,bodyShellArt:1350,speed:.13*BOARD.cw,attack:50,period:.5,nextForm:'silver-box'},
 'silver-box':{name:'白银套娃僵尸',hp:2000,bodyShellArt:720,speed:.13*BOARD.cw,attack:50,period:.5,nextForm:'cone'},
 'cherry-newspaper':{name:'樱桃读报僵尸',hp:600,armor:400,speed:.13*BOARD.cw,attack:50,period:.5,shootDamage:1000,shootInterval:.75,shootWhenUnarmored:true,cherryShot:true},
 'iron-pea-zombie':{name:'铁豌豆射手僵尸',hp:1000,speed:.16*BOARD.cw,attack:50,period:.5,shootDamage:80,shootInterval:1.5},
 'iron-nut-zombie':{name:'铁坚果僵尸',hp:3000,bodyShellArt:2200,speed:.16*BOARD.cw,attack:50,period:.5,approximate:true},
 'cherry-nut-zombie':{name:'樱桃坚果僵尸',hp:1000,bodyShellArt:1100,speed:.16*BOARD.cw,attack:50,period:.5}
};
const controlImmune=z=>!!ZOMBIE_TYPES[z.type]?.coldAndButterImmune;
export const ZOMBIE_IDS=Object.freeze(Object.keys(CLASSIC_ZOMBIES));
let seedIndex=1;
function rnd(a,b){return a+Math.random()*(b-a);}
export function newGame(deckIds=DEFAULT_DECK){
 const chosen=deckFromIds(deckIds);
 return {mode:'endless',phase:'playing',paused:false,t:0,sun:ENDLESS.initialSun,
  grid:Array.from({length:5},()=>Array(9).fill(null)),zombies:[],deadZombies:[],bullets:[],suns:[],effects:[],autoCollectSun:false,sleepPlanting:false,premiumFusion:false,specialSeed:SPECIAL_SEEDS[0],specialCooldown:0,mysteryUnlocked:false,mysteryPlants:[],mysterySeed:MYSTERY_KING,mysteryCooldown:0,
  mowers:Array(5).fill(true),xcMagneticFields:[],craters:[],iceTrails:[],coins:0,screenFlash:0,windLeft:0,
  decks:chosen,cooldowns:{},fusionCards:{},gardenCards:{},giantAim:null,selected:null,shovel:false,hover:null,page:0,lastPlanted:null,quickRecipe:null,graves:[],
  tool:'seed',gloveMode:'plant',gloveCollective:false,gloveCooldown:{plant:0,zombie:0},glovePickup:null,
  kills:0,spawnCount:0,spawnTimer:9,skyTimer:8,wave:1,flags:0,message:'无尽融合开始！本局10张植物卡组已锁定。',messageLeft:5,
  shake:0,uid:0,totalSuns:0,solved:new Set(),waveClock:0,record:0,failed:false};
}
export function newAdventure(id=ADVENTURE_ONE.id,xcOriginal=false,deckIds=null,progress=null){
 const level=getAdventureLevel(id);if(!level)throw new Error('未知冒险关卡');
 const s=newGame();
 s.mode='adventure';s.levelId=level.id;s.xcOriginal=xcOriginal===true;
 s.grid=Array.from({length:boardFor(s).rows},()=>Array(boardFor(s).cols).fill(null));s.mowers=Array(boardFor(s).rows).fill(true);
 s.adventureDeckIds=deckIds===null?null:validateAdventureDeck(level,deckIds,s.xcOriginal,progress);
 s.decks=(s.adventureDeckIds||adventureOriginalDeck(level,s.xcOriginal)).map(id=>{const p=getPlant(id);if(!p)throw new Error('未注册卡牌 '+id);return p;});
 s.temporaryCards={};
 if(level.conveyor){s.conveyorTimer=level.conveyorInterval||3;s.decks=level.number===45?[getPlant('flowerpot')]:[];if(s.xcOriginal)s.decks.push(getPlant(XC_NUT));}
 if(level.number===37)for(let r=0;r<boardFor(s).rows;r++)for(let c=0;c<3;c++)s.grid[r][c]=createPlant('flowerpot');
 if(adventureFertilizerAvailable(s)){s.fertilizerCount=level.number===13?1:0;s.fertilizerTimer=70;}
 if(level.number===13)s.grid[2][2]=createPlant('wall');
 s.sun=level.initialSun;s.coins=level.initialCoins;
 s.tutorialStep=level.tutorial===false?3:0;s.bonusPeas=0;s.spawnTimer=level.spawnInterval;
 s.message=level.conveyor?'传送带每3秒发放一张植物卡牌，卡牌免费使用。':tutorialHint(0,id);s.messageLeft=5;
 if(level===ADVENTURE_FOUR){s.grid[2][5]=createPlant('cherry-nut');s.grid[2][9]=createPlant('twin-sun');}
 if(level.number===7)s.grid[2][1]=createPlant('repeater');
 if(level.number===10){s.grid[2][2]=createPlant('puff');s.grid[2][2].stacks=3;}
 if(level.map==='night'){
  const cells=[];for(let row=0;row<5;row++)for(let col=5;col<10;col++)cells.push({row,col});
  for(let i=0,n=3+Math.floor(Math.random()*2);i<n;i++)s.graves.push(cells.splice(Math.floor(Math.random()*cells.length),1)[0]);
 }
 if(level.number===15){
  for(const [row,col,id] of ICE_TUTORIAL_CELLS)if(!s.graves.some(g=>g.row===row&&g.col===col))s.grid[row][col]=createPlant(id);
  for(const row of [1,2,3])spawn(s,row,'cone');
 }
 return s;
}
export function newTravel(id=TRAVEL_ONE.id,ids=null,progress={},restore={}){
 const s=newGame(),level=getTravelLevel(id);if(!level)throw new Error('未知旅行关卡');
 s.travelCompletedLevels=ALL_TRAVEL_LEVELS.filter(l=>progress.completedLevels?.includes(l.id)).map(l=>l.id);mergeMysteryPlants(s,progress);s.travelLegacyUnlocks=level.classic?[]:TRAVEL_RECIPE_IDS.filter(id=>restore.legacyTrialUnlocks?.includes(id));s.travelUnlocks=[...new Set([...travelUnlocks(level,progress),...s.travelLegacyUnlocks])];s.travelRetainedCards=TRAVEL_RECIPE_IDS.filter(id=>restore.retainedDeckIds?.includes(id)&&ids?.includes(id)&&!s.travelUnlocks.includes(id));s.magicDrones=[];s.finalEffects=[];s.finalDrops=[];s.finalRefunds={};s.radiation=null;
 s.mode='travel';s.levelId=level.id;if(level.classic)s.classic=survivalState(level.id);
 s.grid=Array.from({length:boardFor(s).rows},()=>Array(boardFor(s).cols).fill(null));s.mowers=Array(boardFor(s).rows).fill(true);
 const chosenIds=travelDeckIds(level,ids||level.deckIds,[...s.travelUnlocks,...s.travelRetainedCards]);s.r55Direct=ALL_TRAVEL_SUBTYPES.filter(p=>chosenIds.includes(p.id)).map(p=>p.id);
 s.decks=chosenIds.map(id=>{const p=getPlant(id);if(!p||!travelAllows(s,id))throw new Error('未注册或未解锁旅行卡牌 '+id);return p;});
 s.sun=level.initialSun;s.coins=level.initialCoins;s.tutorialStep=3;s.bonusPeas=0;
 s.spawnTimer=level.spawnInterval;s.message=travelTitle(level)+' · '+level.flags+'旗战斗';s.messageLeft=5;
 if(id==='travel-9')s.grid[0][0]=createPlant('travel-oblivion');
 if(id==='travel-10'){const p=createPlant('travel-solar-god');copyPlatform(p,createPlant('flowerpot'));s.grid[0][0]=p;}
 if(id==='travel-11')for(let c=0;c<2;c++){const p=createPlant('travel-turret');copyPlatform(p,createPlant('flowerpot'));s.grid[0][c]=p;}
 return s;
}
// Isolated test games use the same battle engine, not a second simulated UI.
// They are never registered as campaign levels and cannot be serialized.
export function newSandbox(kind='lab',config={}){
 const s=newGame(),map=['day','night','pool','fog','roof'].includes(config.map)?config.map:'day';
 const int=(v,d,min,max)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Math.trunc(Number(v)))):d;
 const flags=int(config.flags,3,1,10),spawnCount=int(config.spawnCount,flags*20,flags,300);
 const enemies=[...new Set((Array.isArray(config.enemies)?config.enemies:['normal','cone','bucket','garg']).filter(id=>Object.hasOwn(ZOMBIE_TYPES,id)))];
 const lab=kind==='lab',ids=(Array.isArray(config.deckIds)?config.deckIds:DEFAULT_DECK).filter(id=>getPlant(id)).slice(0,10);
 const level={id:'sandbox-'+(lab?'lab':'custom'),name:lab?'实验室':'自定义关卡',map,number:1,sourceRows:map==='pool'||map==='fog'?6:5,sourceCols:10,flags,spawnCount:lab?Infinity:spawnCount,spawnInterval:lab?Infinity:int(config.interval,6,1,60),enemies:enemies.length?enemies:['normal'],flagTraits:[],required:[],deckIds:ids,initialSun:lab?999999:int(config.sun,1000,0,999999),initialCoins:0,sunCap:999999,coinCap:999999,tutorial:false};
 s.sandbox={kind:lab?'lab':'custom',level};s.mode='travel';s.levelId=level.id;s.tutorialStep=3;
 s.travelUnlocks=TRAVEL_RECIPE_IDS.slice();s.travelCompletedLevels=[];s.travelRetainedCards=[];s.r55Direct=ALL_TRAVEL_SUBTYPES.map(p=>p.id);s.magicDrones=[];s.finalEffects=[];s.finalDrops=[];s.finalRefunds={};s.radiation=null;
 s.mysteryPlants=MYSTERY_PLANTS.slice();s.mysteryUnlocked=true;s.mysterySeed=s.mysteryPlants[0];
 s.decks=ids.map(getPlant);s.grid=Array.from({length:boardFor(s).rows},()=>Array(boardFor(s).cols).fill(null));s.mowers=Array(boardFor(s).rows).fill(true);
 s.sun=level.initialSun;s.spawnTimer=level.spawnInterval;s.skyTimer=lab?Infinity:8;s.autoCollectSun=true;s.message=lab?'实验室：无限阳光、无卡牌冷却，自由召唤僵尸':'自定义关卡：独立测试，不影响正式进度';return s;
}
export function sandboxSetCard(s,id,index=0){if(!s?.sandbox||s.sandbox.kind!=='lab'||!getPlant(id))return false;const n=Math.max(0,Math.min(9,s.decks.length,Math.trunc(index)||0)),old=s.decks.findIndex(p=>p.id===id);if(old>=0){if(n<s.decks.length)[s.decks[n],s.decks[old]]=[s.decks[old],s.decks[n]];}else s.decks[n]=getPlant(id);s.cooldowns={};return true;}
// R64: quote the surviving formation at normal catalog prices, including
// separately purchased layers. The quote is read-only and never credits sun.
export function survivalSceneRefund(s){
 const old=survivalLevel(s?.levelId);
 if(!old||!s.classic||s.phase!=='won'||old.number>=old.totalRounds)return null;
 const next=classicRoundList(old.id)[old.number];
 if(!next||old.stage===next.stage)return null;
 let sun=0;const seen=new Set();
 for(const row of s.grid)for(const p of row){
  if(!p||seen.has(p))continue;seen.add(p);
  if(isGiantBody(p.id)){if(p.hp>0)sun+=costFor(p.id);for(const base of p.giantBases||[])if(base?.hp>0)sun+=costFor(base.id);if(p.giantArmor&&p.cover>0)sun+=costFor('armed-pumpkin');continue;}
  if(p.hp>0&&getPlant(p.id)){
   sun+=(p.id==='spore-shroom'&&p.sporeSpawned?0:costFor(p.id))*puffCount(p);
  }
  const platform=attachedPlatform(p);
  if(platform&&(p.platformHp??getPlant(platform)?.hp??0)>0)sun+=costFor(platform);
  if(p.pumpkinShell&&p.cover>0)sun+=costFor(shellId(p));
 }
 return {sun,scene:next.sceneName,levelId:next.id};
}
export function nextSurvivalRound(s){
 const old=getTravelLevel(s.levelId);if(!classicCanContinue(s))return null;
 const next=classicRoundList(old.id)[old.number],n=newTravel(next.id,s.decks.map(p=>p.id),{completedLevels:s.travelCompletedLevels||[]},{retainedDeckIds:s.travelRetainedCards||[]});n.classic=classicNextState(s);n.autoCollectSun=s.autoCollectSun===true;n.sleepPlanting=s.sleepPlanting===true;n.specialSeed=specialSeedId(s.specialSeed);n.tempSeed=s.tempSeed;n.specialCooldown=s.specialCooldown||0;n.fusionCards={...s.fusionCards};n.gardenCards={...s.gardenCards};n.sun=s.sun;n.doomLoans=[...(s.doomLoans||[])];n.coins=s.coins;n.kills=s.kills;n.totalSuns=s.totalSuns;n.solved=new Set(s.solved);n.cooldowns={...s.cooldowns};n.gloveCooldown={...s.gloveCooldown};n.gloveCollective=s.gloveCollective===true;n.mysteryUnlocked=s.mysteryUnlocked===true;n.mysteryPlants=[...(s.mysteryPlants||[])];n.mysterySeed=s.mysterySeed;n.mysteryCooldown=s.mysteryCooldown||0;n.r96Stats=s.r96Stats;n.r96Seq=s.r96Seq||0;
 // The formation is preserved within a stage. On scene change, convert the
 // old living formation into spendable sun once, in the new round only.
 if(old.stage===next.stage){n.grid=s.grid;n.mowers=s.mowers;n.craters=s.craters;n.graves=s.graves;n.iceTrails=s.iceTrails;n.suns=s.suns;n.cooldowns={...s.cooldowns};}
 else{
  const refund=survivalSceneRefund(s);
  n.sun+=refund.sun;
  n.classic.refundCeiling=n.sun>next.sunCap?n.sun:0;
  message(n,'进入'+refund.scene+' · 场上植物返还 '+refund.sun+' 阳光',6);
 }
 return n;
}
export function syncTutorialDeck(s){if(s.mode!=='adventure')return;const ids=s.adventureDeckIds||adventureOriginalDeck(getAdventureLevel(s.levelId),s.xcOriginal);s.decks=[...ids,...Object.keys(s.temporaryCards||{}).filter(id=>s.temporaryCards[id]>0&&!ids.includes(id))].map(getPlant);}
export function message(s,t,seconds=2.8){s.message=t;s.messageLeft=seconds;}
function center(s,r,c){return{x:BOARD.x+(c+.5)*BOARD.cw,y:BOARD.y+(r+.55)*boardFor(s).ch};}
export function addSun(s,x,y,amount=25,sky=false,fixed=false){
 if(survivalLevel(s.levelId)?.branch==='classic-guard')return;
 const value=fixed?amount:plantSunAmount(s,travelSunValue(s,amount),sky);if(!sky)creditPlantSun(s,value);s.suns.push({id:seedIndex++,x,y:sky?-30:y-22,target:y,amount:value,life:11,phase:rnd(0,5)});
}
function temporarySun(s,x,y,amount){addSun(s,x+56,y,amount,false,true);}
export const MAX_EFFECTS=480;
export function particles(s,x,y,color='#fee48e',count=12){
 const budget=Math.max(0,Math.min(count,MAX_EFFECTS-s.effects.length));
 for(let i=0;i<budget;i++){let a=rnd(0,Math.PI*2),speed=rnd(35,130);
 s.effects.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-30,life:rnd(.3,.8),color,size:rnd(2,6)});}
}
// Legacy snapshots store ice as {row,x,life}; use the same spatial cell
// for visual and planting rules, without changing the snapshot format.
function icyCell(s,row,col){
 return (s.iceTrails||[]).some(t=>t.life>0&&t.row===row&&Math.floor((t.x-BOARD.x)/BOARD.cw)===col);
}
// Base platforms are separate from their passenger, even though the legacy
// grid keeps a single primary plant per cell. Old saves have no platformHp.
function platformId(kind){return kind==='roof'?'flowerpot':kind==='water'?'lilypad':null;}
const NUT_POT='v6-wall-flowerpot';
// Only the verified garlic shell is represented as an independent fusion so far.
const GARLIC_SHELL='garlic-pumpkin';
function shellId(p){return shellType(p?.shellPlantId)?p.shellPlantId:'pumpkin';}
function copyShell(target,source,bare=false){
 target.pumpkinShell=true;
 target.cover=bare?source.hp:source.cover;
 const kind=bare?source.id:shellId(source);if(shellType(kind))target.shellPlantId=kind;
 else delete target.shellPlantId;
}
function attachedPlatform(p){
 if(!p?.platform||getPlant(p.id)?.platform)return null;
 return p.platform==='roof'&&(p.platformPlantId===NUT_POT||specialPot(p.platformPlantId))?p.platformPlantId:platformId(p.platform);
}
function copyPlatform(target,source){
 const base=platformId(source?.platform);if(!base)return;
 const standalone=!!getPlant(source.id)?.platform;
 const id=standalone?(source.id===NUT_POT||specialPot(source.id)?source.id:base):attachedPlatform(source);
 target.platform=source.platform;
 if(id===NUT_POT||specialPot(id)){
  if(specialPot(id))target.r29PotTimer=source.r29PotTimer||0;target.platformPlantId=id;
  target.platformMaxHp=standalone?source.maxHp:(source.platformMaxHp??getPlant(id).hp);
 }else{delete target.platformPlantId;delete target.platformMaxHp;}
 target.platformHp=standalone?source.hp:(source.platformHp??getPlant(id).hp);
}
function battleCanUse(s,id,forFusion=false,mysterySlot=false){if(!forFusion&&id===DIAMOND_SHIELD&&temporarySeed(id,s))return true;return s.sandbox?.kind==='lab'?!!getPlant(id):canUsePlant(s.mode,id)&&travelAllows(s,id,forFusion)&&(!(s.mode==='travel'&&isMysteryPlant(id))||mysteryAvailable(s,id)||(battleLevel(s)?.mystery===true&&battleLevel(s).required.includes(id)));}
// 高价融合开关只影响战场配方解析，图鉴与融合树仍展示全部配方。
function stateRecipe(s,a,b){return recipeForMode(s.mode,a,b,s.premiumFusion===true);}
function battleRecipe(s,a,b){const p=stateRecipe(s,a,b);return p&&battleCanUse(s,p.id,true)?p:null;}
function bodyDamage(p,amount){
 return amount*(getPlant(attachedPlatform(p))?.passengerDamageScale??1);
}
// A bare pumpkin or basic flowerpot has no main plant. Normal planting
// (including glove placement) takes precedence over a lower-layer recipe.
// Lily pads have separate assimilation rules and are deliberately excluded.
function vacantBody(target,item,allowLily=false){
 return !!target&&((['pumpkin',GARLIC_SHELL,'flowerpot',NUT_POT].includes(target.id)||magneticShell(target.id)||specialPot(target.id))||(allowLily&&target.id==='lilypad'))&&!item.platform&&!item.pumpkin;
}
function residualLayers(p){
 const id=attachedPlatform(p);
 const base=id?createPlant(id):null;
 if(base){
  if(id===NUT_POT)base.maxHp=Math.max(base.maxHp,p.platformMaxHp??base.maxHp);
  base.hp=Math.min(base.maxHp,p.platformHp??base.maxHp);if(specialPot(id))base.r29PotTimer=p.r29PotTimer||0;
 }
 if(p.pumpkinShell&&p.cover>0){
  const shell=createPlant(shellId(p));shell.hp=Math.min(p.cover,shell.maxHp);
  if(base)copyPlatform(shell,base);
  return shell;
 }
 return base;
}
// Conveyor cards are inventory, not reusable cooldown cards. Consume only after a committed placement.
// One logical plant, shared by its two grid cells. All active updates run at
// the left anchor; the right cell is a reservation and a real damage target.
function validGiantGround(s,r,c,spec,ignore=null){
 if(r<0||r>=boardFor(s).rows||c<0||c+1>=boardFor(s).cols)return null;
 const bases=[];
 for(let k=c;k<=c+1;k++){
  if(icyCell(s,r,k)||s.craters.some(q=>q.row===r&&q.col===k&&q.life>0)||s.graves?.some(q=>q.row===r&&q.col===k))return null;
  if(s.mode==='adventure'&&s.levelId==='adventure-13'&&s.tutorialStep<3&&r===2&&(k===2||k===3))return null;
  const old=s.grid[r][k],p=ignore&&old===ignore?ignore.giantBases?.[k-ignore.giantCol]||null:old;
  if(p&&(!getPlant(p.id)?.platform||p.cover>0))return null;
  if(spec.waterPreferred){if(!waterRow(s,r)||p&&p.platform!=='water')return null;}
  else if(boardFor(s).terrain==='roof'){if(p?.platform!=='roof'||spec.low)return null;}
  else if(waterRow(s,r)){if(p?.platform!=='water'||spec.low)return null;}
  else if(p)return null;
  bases.push(p||null);
 }
 return bases;
}
function putGiant(s,r,c,p,bases){
 p.giantCol=c;p.giantBases=bases;s.grid[r][c]=p;s.grid[r][c+1]=p;
}
function clearGiant(s,r,p){
 if(!isGiantBody(p?.id))return false;
 for(let i=0;i<2;i++){
  const c=p.giantCol+i;if(c<0||c>=boardFor(s).cols)continue;
  if(s.grid[r][c]===p||!s.grid[r][c]){
   const blocked=s.craters.some(q=>q.row===r&&q.col===c&&q.life>0)||icyCell(s,r,c);
   s.grid[r][c]=blocked?null:p.giantBases?.[i]||null;
  }
 }
 if(s.giantAim?.plant===p)s.giantAim=null;
 return true;
}
export function reconcileGiantFootprints(s){
 const seen=new Set();
 for(let r=0;r<s.grid.length;r++)for(let c=0;c<s.grid[r].length;c++){
  const p=s.grid[r][c];if(!isGiantBody(p?.id)||seen.has(p))continue;seen.add(p);
  if(p.hp<=0||s.grid[r][p.giantCol]!==p||s.grid[r][p.giantCol+1]!==p)clearGiant(s,r,p);
 }
}
function catalystTarget(s,row,col){
 if(col<1||col+1>=boardFor(s).cols)return null;
 const plants=[s.grid[row][col-1],s.grid[row][col],s.grid[row][col+1]];
 if(plants.some(p=>!p||p.hp<=0||isGiantBody(p.id)))return null;
 if(new Set(plants).size!==3)return null;
 const recipe=giantRecipe(...plants.map(p=>p.id)),spec=recipe?.implemented&&getPlant(recipe.id);
 if(!spec||!battleCanUse(s,spec.id,true)||plants.some(p=>!battleCanUse(s,p.id,true)))return null;
 for(let c=col-1;c<=col+1;c++)if((s.mode==='adventure'&&s.levelId==='adventure-13'&&s.tutorialStep<3&&row===2&&(c===2||c===3))||icyCell(s,row,c)||s.craters.some(q=>q.row===row&&q.col===c&&q.life>0)||s.graves?.some(q=>q.row===row&&q.col===c))return null;
 return {plants,spec};
}
function useFusionProduct(s,row,col,id,options){
 const spec=giantSpec(id);
 if(!spec||!(s.fusionCards?.[id]>0)||!battleCanUse(s,id,true))return false;
 if(spec.giantShell){
  const p=s.grid[row][col];if(!isGiantBody(p?.id)||p.hp<=0||p.cover>0)return false;
  if(options.preview)return true;
  p.giantArmor=true;p.pumpkinShell=true;p.cover=spec.hp;
 }else if(spec.giant===false){
  if(s.grid[row][col])return false;
  if(options.preview)return true;
  const p=createPlant(spec);p.sleeping=!!s.sleepPlanting;s.grid[row][col]=p;
 }else{
  const bases=validGiantGround(s,row,col,spec);if(!bases)return false;
  if(options.preview)return true;
  const p=createPlant(spec);p.sleeping=!!s.sleepPlanting;putGiant(s,row,col,p,bases);
 }
 s.fusionCards[id]--;if(!s.fusionCards[id])delete s.fusionCards[id];s.solved.add(id);
 const anchor=spec.giantShell?s.grid[row][col].giantCol:col;
 r83Event(s,spec.giantShell?'armor':'plant',row,anchor,spec.giant===false&&!spec.giantShell?1:2);
 const {x,y}=center(s,row,col);particles(s,x,y-35,'#ffe47e',24);message(s,'已使用融合卡：'+spec.name);return true;
}
// Generated cards are prepaid, single-use plants, never entries in the gardener's body.
function gardenPlantAt(s,row,col,id,options={}){
 const item=getPlant(id),cur=s.grid[row]?.[col];
 if(!item||id===GARDENER_FLOWER||!battleCanUse(s,id,true)||icyCell(s,row,col)||s.graves?.some(g=>g.row===row&&g.col===col)||s.craters.some(k=>k.row===row&&k.col===col&&k.life>0))return false;
 if(s.mode==='adventure'&&s.levelId==='adventure-13'&&s.tutorialStep<3&&row===2&&(col===2||col===3))return false;
 if(cur?.id===GARDENER_FLOWER&&options.allowStore&&!item.giantProduct){
  if(!options.preview){const fresh=createPlant(item);gardenStore(cur,{id,hp:fresh.hp,maxHp:fresh.maxHp,generated:false});message(s,'已存入园丁花体内特殊卡槽：'+item.name);}
  return true;
 }
 if(item.giantProduct){
  const shadow={...s,fusionCards:{[id]:1}};
  return useFusionProduct(shadow,row,col,id,options);
 }
 if(id===HIGH_NUT_SHROOM&&hasHighNut(s)||id===NUCLEAR_NUT&&!canPlaceNuclearNut(s,row,col))return false;
 if(cur&&!vacantBody(cur,item,waterRow(s,row)))return false;
 if(!poolTerrain(s,row,item,cur))return false;
 if(options.preview)return true;
 const fresh=createPlant(item,item.inputs||[id]);
 if(cur?.pumpkinShell&&cur.cover>0)copyShell(fresh,cur);else if(cur&&(cur.id==='pumpkin'||shellType(cur.id)))copyShell(fresh,cur,true);
 if(cur&&(attachedPlatform(cur)||getPlant(cur.id)?.platform))copyPlatform(fresh,cur);
 fresh.cover=Math.max(fresh.cover,item.coverOnPlant||0);
 fresh.sleeping=!!s.sleepPlanting;s.grid[row][col]=fresh;s.solved.add(id);
 applyMagneticShield(s,row,col,getPlant);
 if(!fresh.sleeping)withPlantSource(s,fresh,()=>plantEntryEffect(s,fresh,row));
 return true;
}
function useGardenCard(s,row,col,id,options={}){
 if(!(s.gardenCards?.[id]>0))return false;
 // An internal gardener card behaves like a normal seed at the target cell:
 // it can plant on empty ground or fuse immediately with the existing plant.
 // Its sun cost was paid when the card was generated, so no second charge.
 const item=getPlant(id);
 const placed=item?.giantProduct
  ?gardenPlantAt(s,row,col,id,options)
  :plantHereInternal(s,row,col,id,{...options,gardenCard:false,prepaidGardenCard:true});
 if(!placed)return false;
 if(!options.preview){if(--s.gardenCards[id]===0)delete s.gardenCards[id];message(s,'已使用园丁花生成卡：'+getPlant(id).name);}
 return true;
}
export function plantHere(s,row,col,id,options={}){
 const fromTempSlot=temporarySeed(id,s);
 const belt=!fromTempSlot&&!!battleLevel(s)?.conveyor&&!s.shovel&&!options.special&&!options.mystery&&!options.fusionCard&&!options.gardenCard;
 const refund=!fromTempSlot&&s.mode==='travel'&&!s.shovel&&!options.special&&!options.mystery&&!options.fusionCard&&!options.gardenCard&&(s.finalRefunds?.[id]||0)>0;
 const previous=s.grid[row]?.[col],previousId=previous?.id,placed=plantHereInternal(s,row,col,id,options);
 if(placed&&!options.preview&&previous&&id&&hasR96Trait(s,'融合治疗')){const next=s.grid[row]?.[col],recipe=stateRecipe(s,previousId,id);if(next&&recipe?.id===next.id)next.hp=Math.max(next.hp,next.maxHp);}
 if(placed&&!options.preview&&s.sandbox?.kind==='lab'){s.sun=999999;s.cooldowns={};s.specialCooldown=s.mysteryCooldown=0;}
 if(placed&&!options.preview&&id&&id!==FUSION_POTATO&&!options.fusionCard&&s.sleepPlanting&&s.grid[row]?.[col]&&!getPlant(s.grid[row][col].id)?.temporaryPlant&&s.grid[row][col]!==previous)s.grid[row][col].sleeping=true;
 if(refund&&placed&&!options.preview)s.finalRefunds[id]--;
 if(belt&&placed&&!options.preview){const i=s.decks.findIndex(p=>p.id===id);if(i>=0)s.decks.splice(i,1);delete s.cooldowns[id];}
 return placed;
}
function inheritDensity(source,result){
 if(!source||!isDensePuff(source.id))return;
 if(!isDensePuff(result.id)){
  // Iron squad consumes three members to create a single new unit.
  if(result.id==='sun-shroom')result.stacks=puffCount(source);
  return;
 }
 const [first,...rest]=puffMembers(source);
 // Converting a healthy mushroom to the armoured variant must give it
 // its new max HP. Carry the fraction already missing on each body.
 const inherit=m=>({hp:Math.max(1,Math.round(result.maxHp*m.hp/source.maxHp)),fireTimer:m.fireTimer});
 Object.assign(result,inherit(first));
 for(const m of rest)appendPuff(result,inherit(m));
}
function plantHereInternal(s,row,col,id,options={}){
 if(s.phase!=='playing'||s.paused)return false;
 if(!Number.isInteger(row)||!Number.isInteger(col)||row<0||row>=boardFor(s).rows||col<0||col>=boardFor(s).cols)return false;
 const cur=s.grid[row][col];
 // Protect only the two guided cells until the fertilizer lesson is completed.
 if(s.mode==='adventure'&&s.levelId==='adventure-13'&&s.tutorialStep<3&&row===2&&(col===2||col===3))return false;
 if(s.craters.some(k=>k.row===row&&k.col===col&&k.life>0)){message(s,'弹坑尚未恢复，无法种植！');return false;}
 if(s.shovel){
   if(!cur)return false;
 if(options.preview)return true;
   if(s.mode==='travel'&&cur.id==='travel-flying-phoenix'){const original=createPlant('travel-phoenix');original.hp=Math.min(original.maxHp,cur.hp);if(attachedPlatform(cur))copyPlatform(original,cur);if(cur.pumpkinShell)copyShell(original,cur);s.grid[row][col]=original;s.shovel=false;s.tool='seed';message(s,'飞火三线射手切回浴火三线射手');return true;}
   if(hasR96Trait(s,'植物回收'))s.sun+=Math.floor(costFor(cur.id)/2);
   leavePumpkinShell(s,row,col,cur);s.shovel=false;s.tool='seed';message(s,'植物已移除');return true;
 }
 if(options.fusionCard)return useFusionProduct(s,row,col,id,options);
 if(options.gardenCard)return useGardenCard(s,row,col,id,options);
 if(icyCell(s,row,col)){message(s,'冰道尚未消失，无法种植或融合！');return false;}
 const selected=getPlant(id),fromTempSlot=temporarySeed(id,s),special=options.special===true,mystery=options.mystery===true;
 const prepaidGardenCard=options.prepaidGardenCard===true;
 if(!selected||!battleCanUse(s,id,false,mystery)||(mystery?(!mysteryAvailable(s,id)||id!==s.mysterySeed):special?(!SPECIAL_SEEDS.includes(id)||id!==specialSeedId(s.specialSeed)):!prepaidGardenCard&&!fromTempSlot&&(selected.temporaryPlant||!s.decks.some(x=>x.id===id))))return false;
 if(mystery&&(s.mysteryCooldown||0)>1e-8){message(s,'神秘卡槽尚在冷却');return false;}
 const bonus=!special&&s.mode==='adventure'&&s.levelId===ADVENTURE_ONE.id&&id==='pea'&&s.tutorialStep===2&&s.bonusPeas>0;
 const replant=!prepaidGardenCard&&!mystery&&temporaryReplant(s,id,special),cd=prepaidGardenCard?0:mystery?s.mysteryCooldown||0:special?s.specialCooldown||0:s.cooldowns[id]||0;
 if(id===LOAN_DOOM&&cd>1e-8){if(!options.preview)message(s,'贷款毁灭菇冷却中');return false;}
 if(id!==LOAN_DOOM&&cd>0&&!replant&&(special||!bonus&&!(s.finalRefunds?.[id]>0)&&!battleLevel(s)?.conveyor)){message(s,'植物尚在冷却');return false;}
 const imitation=id==='imitater'?getPlant(s.lastPlanted):null;
 if(id==='imitater'&&(!imitation||imitation.id==='imitater'||imitation.temporaryPlant||imitation.giantProduct||imitation.id===FUSION_POTATO)){message(s,'先成功种植一种植物，再使用模仿者');return false;}
 const quote=fromTempSlot?temporaryQuote(s,id):null;
 const item=imitation||selected,temporary=!fromTempSlot&&!special&&!mystery&&(s.temporaryCards?.[id]||0)>0,price=prepaidGardenCard?0:quote?quote.now:s.sandbox?.kind==='lab'?0:mystery?costFor(item.id):special?costFor(item.id)*2*(replant?2:1):bonus||temporary||s.finalRefunds?.[id]>0||battleLevel(s)?.conveyor?0:costFor(item.id)*(replant?2:1);
 // Every successful placement branch uses the same policy. Early use never changes the existing timer.
 const resetCooldown=(seconds=s.mode==='travel'&&id==='doom-gatling'?50:selected.cooldown??14)=>{if(prepaidGardenCard)return;if(!replant){const value=fromTempSlot?5:travelCardCooldown(s,seconds);if(mystery)s.mysteryCooldown=value;else if(special)s.specialCooldown=value;else s.cooldowns[id]=value;}};
 if(!battleCanUse(s,item.id,false,mystery))return false;
 // Plant a selected seed directly into the body's special slot, at its normal quoted cost.
 if(cur?.id===GARDENER_FLOWER&&item.id!==GARDENER_FLOWER&&!item.giantProduct&&id!==FUSION_POTATO&&id!==LOAN_DOOM){
  if(s.sun<price){if(!options.preview)message(s,'阳光不足');return false;}
  if(options.preview)return true;
  const fresh=createPlant(item);gardenStore(cur,{id:item.id,hp:fresh.hp,maxHp:fresh.maxHp,generated:false});
  s.sun-=price;resetCooldown();s.lastPlanted=item.id;
  if(temporary)s.temporaryCards[id]--;
  message(s,'已存入园丁花体内特殊卡槽：'+item.name);return true;
 }
 if(item.id===NUCLEAR_NUT&&!canPlaceNuclearNut(s,row,col)){if(!options.preview)message(s,'核爆坚果：最多2株，不能同一行、同一列或相邻');return false;}
 if(id===FUSION_POTATO){
  const target=catalystTarget(s,row,col);
  if(!target){if(!options.preview)message(s,'融合洋芋：需要正确的左、中、右三株植物');return false;}
  if(s.sun<price){if(!options.preview)message(s,'阳光不足');return false;}
  if(options.preview)return true;
  for(let i=0;i<3;i++)leavePumpkinShell(s,row,col+i-1,target.plants[i]);
  s.sun-=price;resetCooldown();s.fusionCards??={};s.fusionCards[target.spec.id]=(s.fusionCards[target.spec.id]||0)+1;s.solved.add(target.spec.id);
  r83Event(s,'fusion',row,col-1,3);
  const {x,y}=center(s,row,col);particles(s,x,y-45,'#ffe88b',30);message(s,'三株融合成功：'+target.spec.name+' · 特殊卡槽内领取种植');return true;
 }
 if(isGiantBody(cur?.id)){
  if(id==='pumpkin'&&cur.giantArmor&&cur.cover>0&&cur.cover<8000&&s.sun>=price){if(options.preview)return true;cur.cover=12000;s.sun-=price;resetCooldown();message(s,'武装南瓜护甲修复');return true;}
  return false;
 }
 if(item.giantProduct&&s.sandbox?.kind==='lab'){
  if(options.preview)return useFusionProduct({...s,fusionCards:{...s.fusionCards,[item.id]:1}},row,col,item.id,options);
  const old=s.fusionCards[item.id]||0;s.fusionCards[item.id]=old+1;
  try{return useFusionProduct(s,row,col,item.id,options);}finally{if(old)s.fusionCards[item.id]=old;else delete s.fusionCards[item.id];}
 }
 const candidate=cur?stateRecipe(s,cur.id,item.id):null;
 if((item.id===HIGH_NUT_SHROOM||candidate?.id===HIGH_NUT_SHROOM)&&(hasHighNut(s)||cur?.id==='puff-nut'&&puffCount(cur)!==1)){if(!options.preview)message(s,'高坚菇：全场最多一株，必须使用一株坚果小蘑菇');return false;}
 // 高价融合按配方追加额外阳光消耗；西南菇为 0，不改变既有扣费。
 const chargePrice=price+premiumExtraSun(candidate);
 if(candidate?.id===COLONY){if(!options.preview)message(s,'小蘑菇菌群需要两组三株密植，使用整格手套融合');return false;}
 if(candidate&&!battleCanUse(s,candidate.id,true)){if(!options.preview)message(s,'尚未解锁：'+candidate.name+'，请先完成对应试炼或获得所需词条');return false;}
 if(item.giantProduct||!materialTerrain(s,row,item,cur,candidate))return false;
 const blockedByGrave=s.graves?.some(g=>g.row===row&&g.col===col);
 if(blockedByGrave&&!selected.graveBuster){message(s,'墓碑占据草坪，先用墓碑吞噬者清理！');return false;}
 if(s.sun<chargePrice){if(!options.preview)message(s,'阳光不足');return false;}
 if(id===LOAN_DOOM){
  if(cur&&!vacantBody(cur,item,waterRow(s,row)))return false;
  if(options.preview)return true;
  const {x,y}=center(s,row,col),blast=getPlant('doom').instant;
  withPlantSource(s,createPlant(item),()=>boom(s,x,y,blast.damage,blast.radius));
  s.screenFlash=1;s.shake=20;resetCooldown(item.cooldown);s.cooldowns[id]=5;
  if(quote.loan){
   const {seconds,normal,shortfall}=quote.loan;
   (s.doomLoans??=[]).push(seconds);
   message(s,'贷款毁灭菇 · '+seconds+' 秒后扣 '+normal+'，阳光不足则扣 '+shortfall);
  }
  return true;
 }
 if(price>0&&s.sun<price){message(s,'阳光不足');return false;}
 if(temporary){
  if(cur)return false;if(options.preview)return true;
  s.grid[row][col]=createPlant(item);s.temporaryCards[id]--;syncTutorialDeck(s);s.lastPlanted=id;resetCooldown(item.cooldown);s.cooldowns[id]=5;return true;
 }
 if((s.mode==='adventure'&&['tallnut','spikerock'].includes(id))||(s.mode==='travel'&&id==='spikerock')){
  if(cur?.id!==(id==='tallnut'?'wall':'spikeweed'))return false;if(options.preview)return true;
  const next=createPlant(item);if(cur.pumpkinShell)copyShell(next,cur);if(attachedPlatform(cur))copyPlatform(next,cur);
  s.grid[row][col]=next;s.sun-=price;resetCooldown();advanceTutorial(s);return true;
 }
 if(id==='gift-box'){
  const candidates=giftCandidates(s.mode,cur?.id,s.premiumFusion===true).filter(p=>(p.id!==HIGH_NUT_SHROOM||!hasHighNut(s)&&puffCount(cur)===1)&&battleCanUse(s,p.id,true)&&poolTerrain(s,row,p,cur)&&(p.id!==NUCLEAR_NUT||canPlaceNuclearNut(s,row,col)));
  if(!candidates.length)return false;if(options.preview)return true;
  const result=candidates[Math.floor(Math.random()*candidates.length)],next=createPlant(result);
  if(cur){if(cur.pumpkinShell)copyShell(next,cur);if(attachedPlatform(cur))copyPlatform(next,cur);inheritDensity(cur,next);s.solved.add(result.id);}
  s.grid[row][col]=next;s.sun-=price;resetCooldown();s.lastPlanted=result.id;
  message(s,'礼盒：'+result.name);return true;
 }
 if(cur&&(getPlant(cur.id)?.absorbsShots||item.absorbsShots))return false;
 if(selected.coffee){
  if(!cur){message(s,'咖啡豆需要种在植物上');return false;}
 if(options.preview)return true;
  cur.boostLeft=16;cur.fireTimer=0;if(isDensePuff(cur.id))for(const m of cur.denseExtras||[])m.fireTimer=0;cur.sunTimer=Math.min(cur.sunTimer||8,2);
  s.sun-=price;resetCooldown();s.lastPlanted=id;
  particles(s,center(s,row,col).x,center(s,row,col).y-40,'#dcac77',12);return true;
 }
 if(selected.graveBuster){
  const grave=s.graves?.find(g=>g.row===row&&g.col===col);
  if(!grave){message(s,'请把墓碑吞噬者种在墓碑上');return false;}
 if(options.preview)return true;
  if(s.mode==='adventure'||s.sleepPlanting){if(cur)return false;s.grid[row][col]=createPlant(selected);s.sun-=price;resetCooldown();s.lastPlanted=id;return true;}
  s.graves=s.graves.filter(g=>g!==grave);s.sun-=price;resetCooldown();s.lastPlanted=id;
  particles(s,center(s,row,col).x,center(s,row,col).y,'#bca17c',24);return true;
 }
 const fusion=cur?battleRecipe(s,cur.id,item.id):null;
 if(cur?.id===TEMP_CLIP&&cur.tempActive&&fusion?.temporaryPlant)return false;
 if(!kelpTerrain(s,row,fusion))return false;
 if(cur&&mysteryForm(cur.id,item.id)&&fusion&&isMysteryPlant(fusion.id)){
  if(options.preview)return true;
  // Switch in place, preserving HP, supports, armor, age and firing timer.
  cur.id=fusion.id;cur.name=fusion.name;cur.icon=fusion.icon;cur.parts=[...fusion.inputs];
  s.solved.add(fusion.id);s.sun-=price;resetCooldown();s.lastPlanted=id;message(s,'神秘形态切换：'+fusion.name);return true;
 }
 if(fusion?.id===NUCLEAR_NUT&&!canPlaceNuclearNut(s,row,col)){if(!options.preview)message(s,'核爆坚果：最多2株，不能同一行、同一列或相邻');return false;}
 if(!ironFusionAllowed(fusion,cur,item))return false;
 if(s.mode==='travel'&&specialPot(fusion?.id)&&getPlant(cur?.id)?.platform){if(options.preview)return true;const next=createPlant(fusion);if(cur.pumpkinShell)copyShell(next,cur);s.grid[row][col]=next;s.sun-=price;resetCooldown(selected.cooldown??14);s.solved.add(fusion.id);s.lastPlanted=id;return true;}
 // Body first, then the shell, then the basic pot. Only the verified Nut Pot
 // upgrade is supported in the independent lower layer. Alt selects it explicitly.
 const lowerRecipe=attachedPlatform(cur)==='flowerpot'&&cur.id!=='pumpkin'?battleRecipe(s,'flowerpot',item.id):null;
 const shellRecipe=cur?.pumpkinShell&&cur.cover>0?battleRecipe(s,shellId(cur),item.id):null;
 // A real body recipe wins unless the player explicitly selects the shell.
 // The garlic recipe is ordered pumpkin -> garlic; other shell families remain pending.
 if(shellType(shellRecipe?.id)&&!options.forcePotFusion&&(options.forceFusion||!fusion)){
 if(options.preview)return true;
  cur.shellPlantId=shellRecipe.id;cur.cover=shellRecipe.hp;cur.magneticTimer=6;applyMagneticShield(s,row,col,getPlant);
  s.solved.add(shellRecipe.id);s.sun-=price;resetCooldown();s.lastPlanted=id;
  const {x,y}=center(s,row,col);particles(s,x,y,'#d9e6a3',18);
  message(s,'外壳融合成功：'+shellRecipe.name);return true;
 }
 // A directly selected garlic shell may be fitted around a vacant outer layer.
 if(cur&&shellType(item.id)&&!fusion&&!cur.cover&&!getPlant(cur.id)?.pumpkin&&!getPlant(cur.id)?.platform){
 if(options.preview)return true;
  copyShell(cur,createPlant(item),true);cur.magneticTimer=6;applyMagneticShield(s,row,col,getPlant);
  s.sun-=price;resetCooldown();s.lastPlanted=id;
  message(s,'大蒜南瓜护甲装配完成');return true;
 }
 if(lowerRecipe?.id===NUT_POT&&(options.forcePotFusion||(!fusion&&!shellRecipe))){
 if(options.preview)return true;
  copyPlatform(cur,createPlant(lowerRecipe));
  s.solved.add(lowerRecipe.id);s.sun-=price;resetCooldown();s.lastPlanted=id;
  const {x,y}=center(s,row,col);particles(s,x,y,'#ffe17a',18);
  message(s,'底座融合成功：'+lowerRecipe.name);return true;
 }
 // Fusion Wiki: the pumpkin repair skill requires strictly more than 1/3 damage.
 // Existing outer shells are repaired independently of their occupants; only
 // explicitly marked pumpkin-family plants use their own HP for this repair.
 if(item.id==='pumpkin'&&cur&&(!options.forceFusion||!fusion)){
   const fitted=cur.pumpkinShell&&cur.cover>0;
   const native=!fitted&&getPlant(cur.id)?.pumpkin;
   if(fitted||native){
     const max=fitted?getPlant(shellId(cur)).hp:cur.maxHp;
     const current=fitted?cur.cover:cur.hp;
     if(current*3>=max*2){message(s,'南瓜受损超过三分之一后才可修补');return false;}
 if(options.preview)return true;
     if(fitted)cur.cover=max;
     else cur.hp=max;
     s.sun-=price;resetCooldown();s.lastPlanted=id;
     const {x,y}=center(s,row,col);particles(s,x,y-22,'#ffba6c',18);
     message(s,'南瓜护甲修补完成');return true;
   }
 }
 // The pumpkin is an outer shell unless Shift explicitly requests a fusion.
 if((cur?.id==='pumpkin'&&(!fusion||!magneticShell(fusion.id))||(shellType(cur?.id)&&!fusion&&vacantBody(cur,item)))&&!options.forceFusion){
 if(options.preview)return true;
   const inside=createPlant(item,item.inputs||[item.id]);
   copyShell(inside,cur,true);
   inside.cover=Math.max(inside.cover,item.coverOnPlant||0);
   if(cur.platform)copyPlatform(inside,cur);
   s.grid[row][col]=inside;
   message(s,'已将'+item.name+'种进南瓜');
   s.sun-=price;resetCooldown();s.lastPlanted=id;
   const {x,y}=center(s,row,col);particles(s,x,y-22,'#ffba6c',18);
   return true;
 }
 if(item.id==='pumpkin'&&cur&&!fusion){
   const max=getPlant('pumpkin').hp;
   if(cur.cover>=max){message(s,'南瓜护甲已经完好');return false;}
 if(options.preview)return true;
   cur.cover=max;cur.pumpkinShell=true;delete cur.shellPlantId;s.sun-=price;resetCooldown();s.lastPlanted=id;
   const {x,y}=center(s,row,col);particles(s,x,y,'#ffba6c',18);
   message(s,'南瓜护甲装配完成');return true;
 }
 if(cur&&cur.id===item.id&&isDensePuff(cur.id)){
  if(puffCount(cur)>=3)return false;
  if(options.preview)return true;
  appendPuff(cur);
  s.sun-=price;resetCooldown();s.lastPlanted=id;
  message(s,'密植 '+puffCount(cur)+'/3');return true;
 }
 if(cur&&(!fusion||(!(options.forceFusion||(options.forcePotFusion&&cur.id==='flowerpot'&&fusion?.id===NUT_POT))&&vacantBody(cur,item,waterRow(s,row))&&fusion?.id!==POT_EMPEROR))&&getPlant(cur.id)?.platform&&item.id!=='lilypad'&&item.id!=='flowerpot'){
 if(options.preview)return true;
   const newPlant=createPlant(item,[item.id]);
   copyPlatform(newPlant,cur);
   if(cur.pumpkinShell&&cur.cover>0){copyShell(newPlant,cur);newPlant.cover=Math.max(newPlant.cover,item.coverOnPlant||0);}
   s.grid[row][col]=newPlant;
   s.sun-=price;resetCooldown();s.lastPlanted=id;if(item.id==='travel-phoenix'&&!s.sleepPlanting)phoenixFieldFire(s);return true;
 }
 if(cur&&!fusion){message(s,s.premiumFusion===true&&recipeForMode(s.mode,cur.id,item.id,false)?'高价融合已开启：普通融合配方暂不可用':'这两种植物没有对应融合配方',3);return false;}
 if(options.preview)return true;
 const created=createPlant(fusion||item,cur?[...cur.parts,item.id]:(item.inputs||[item.id]));
 if(cur?.pumpkinShell&&cur.cover>0)copyShell(created,cur);
 if(created.id===POT_EMPEROR&&getPlant(cur?.id)?.platform==='roof')copyPlatform(created,cur);
 if(attachedPlatform(cur))copyPlatform(created,cur);
 if(fusion)inheritDensity(cur,created);
 if(fusion){
   // Fusion inherits the surviving existing plant's damage and planting age only where appropriate.
   s.solved.add(fusion.id);
   if(isMysteryPlant(fusion.id)&&s.mode!=='travel'){s.mysteryPlants=[...new Set([...(s.mysteryPlants||[]),fusion.id])];s.mysteryUnlocked=true;s.mysterySeed=fusion.id;}
   message(s,'融合成功：'+fusion.name,3);
 }
 if((fusion||item).coverOnPlant)created.cover=Math.max(created.cover,(fusion||item).coverOnPlant);
 if(created.id==='travel-fire-emperor'&&r52HasTrait(s,'妙手回春'))created.hp+=3000;
 s.grid[row][col]=created;applyMagneticShield(s,row,col,getPlant);s.sun-=chargePrice;resetCooldown();s.lastPlanted=id;
 if(bonus){s.bonusPeas--;if(s.bonusPeas>0)s.cooldowns[id]=0;}
 if(s.mode==='adventure')advanceTutorial(s);
 const {x,y}=center(s,row,col);particles(s,x,y-26,fusion?'#ffe17a':'#d0ef84',fusion?22:8);
 if(!s.sleepPlanting)withPlantSource(s,created,()=>plantEntryEffect(s,created,row));
 
 return true;
}
// Read-only preview uses the same branching as real planting, without RNG,
 // particle creation, resource changes, cooldowns or mutations of nested cells.
export function canPlantHere(s,row,col,id,options={}){
 if(!s||!Number.isInteger(row)||!Number.isInteger(col))return false;
 return plantHere({...s,shovel:false},row,col,id,{...options,preview:true});
}
// Only valid, occupied fusion targets glow; preview must not mutate battle state.
// The catalyst and earned cards use their complete footprints, in every mode.
export function r83Targets(s,id,options={}){
 if(!s||s.phase!=='playing'||s.paused||!(id===FUSION_POTATO||options.fusionCard&&giantSpec(id)))return [];
 const out=[],armor=giantSpec(id)?.giantShell;
 for(let row=0;row<s.grid.length;row++)for(let col=0;col<s.grid[row].length;col++){
  const p=s.grid[row][col];
  if(id===FUSION_POTATO&&(!p||col===0||col===s.grid[row].length-1))continue;
  if(armor&&(!isGiantBody(p?.id)||p.giantCol!==col))continue;
  if(canPlantHere(s,row,col,id,options)){const gs=giantSpec(id),width=id===FUSION_POTATO?3:gs?.giant===false&&!gs?.giantShell?1:2;out.push({row,col,start:id===FUSION_POTATO?col-1:col,width});}
 }
 return out;
}
export function fusionTargets(s,id,options={}){
 if(id===FUSION_POTATO||options.fusionCard&&giantSpec(id))return r83Targets(s,id,options).map(({row,col})=>({row,col}));
 if(!battleLevel(s)||(s.mode==='adventure'&&getAdventureLevel(s.levelId).number<2)||s.phase!=='playing'||s.paused)return [];
 const targets=[];
 for(let row=0;row<s.grid.length;row++)for(let col=0;col<s.grid[row].length;col++){
  const p=s.grid[row][col];
  if(p&&(id===FUSION_POTATO||id==='gift-box'||id==='tallnut'||battleRecipe(s,p.id,id))&&canPlantHere(s,row,col,id,options))targets.push({row,col});
 }
 return targets;
}
const FERTILIZER_UPGRADES=Object.freeze({wall:'tallnut',fume:'gloom',spikeweed:'spikerock',lilypad:'cattail',kernel:'cobcannon'});
export function applyFertilizer(s,row,col){
 if(!adventureFertilizerAvailable(s)||s.phase!=='playing'||s.paused||s.fertilizerCount<1||!Number.isInteger(row)||!Number.isInteger(col))return false;
 const p=s.grid[row]?.[col];if(!p||p.hp<=0)return false;
 const teaching=s.levelId==='adventure-13'&&s.tutorialStep<3;
 if(teaching&&!(row===2&&col===(s.tutorialStep===0?2:3)))return false;
 const spec=getPlant(p.id);if(!spec)return false;
 const upgrade=FERTILIZER_UPGRADES[p.id],up=upgrade&&getPlant(upgrade);
 let result=p;
 if(up&&canUsePlant(s.mode,upgrade)){
  result=createPlant(up);
  if(p.pumpkinShell)copyShell(result,p);
  if(attachedPlatform(p))copyPlatform(result,p);
  s.grid[row][col]=result;
 }
 if(result===p)healRecent(s,result,Infinity);else shareHealing(s,result,Math.max(0,p.maxHp-p.hp));
 if(result.pumpkinShell)result.cover=Math.max(result.cover,getPlant(shellId(result))?.hp||4000);
 else if(getPlant(result.id)?.coverOnPlant)result.cover=Math.max(result.cover,getPlant(result.id).coverOnPlant);
 if(attachedPlatform(result))result.platformHp=result.platformMaxHp||getPlant(attachedPlatform(result)).hp;
 const nextSpec=getPlant(result.id);
 if(nextSpec.growAfter){result.age=Math.max(result.age,nextSpec.growAfter+.01);result.grown=true;}
 if(result.digestTimer>0)result.digestTimer=0;
 // No sun, seed cooldown, or legacy save mutation.
 s.fertilizerCount--;s.tool='seed';s.shovel=false;
 const {x,y}=center(s,row,col);particles(s,x,y-30,'#b7e472',16);
 if(teaching&&s.tutorialStep===0&&result.id==='tallnut'){
  s.tutorialStep=1;s.grid[2][3]=createPlant('nut-chomper');s.grid[2][3].hp=1;s.fertilizerCount++;
 }else if(teaching&&s.tutorialStep===1&&result.id==='nut-chomper'&&result.hp===result.maxHp){
  s.tutorialStep=3;s.spawnTimer=getAdventureLevel(s.levelId).spawnInterval;s.fertilizerTimer=70;
 }
 message(s,upgrade&&result!==p?'肥料升级：'+result.name:'肥料：恢复与成长');return true;
}
export function setTool(s,tool='seed'){
 s.giantAim=null;
 if(!['seed','shovel','glove','fertilizer'].includes(tool))return false;
 if(tool==='fertilizer'&&(!adventureFertilizerAvailable(s)||!(s.fertilizerCount>0))){message(s,'暂无可用肥料');return false;}
 if(tool==='glove'&&s.levelId==='adventure-13'&&s.tutorialStep<3)return false;
 if(tool==='glove'&&!adventureGloveAvailable(s)){message(s,'通关冒险第3关后解锁手套');return false;}
 s.tool=s.tool===tool&&tool!=='seed'?'seed':tool;
 s.shovel=s.tool==='shovel';s.glovePickup=null;
 if(s.tool!=='seed')s.selected=null;
 return true;
}
export function switchGloveMode(s){
 if(s.levelId==='adventure-13'&&s.tutorialStep<3)return s.gloveMode;
 if(!adventureGloveAvailable(s)){message(s,'通关冒险第3关后解锁手套');return s.gloveMode;}
 s.gloveMode=s.gloveMode==='plant'?'zombie':'plant';
 s.glovePickup=null;
 s.tool='glove';s.shovel=false;s.selected=null;
 return s.gloveMode;
}
export function cancelTool(s){s.giantAim=null;s.tool='seed';s.shovel=false;s.glovePickup=null;s.selected=null;}
function emptyCell(s,row,col){
 return row>=0&&row<boardFor(s).rows&&col>=0&&col<boardFor(s).cols&&!s.grid[row][col]&&!s.graves?.some(g=>g.row===row&&g.col===col)&&!s.craters.some(k=>k.row===row&&k.col===col&&k.life>0);
}
export function gloveMowerAction(s,row,targetCol=null){
 if(s.phase!=='playing'||s.paused||s.tool!=='glove'||!adventureGloveAvailable(s)||!Number.isInteger(row)||row<0||row>=boardFor(s).rows)return false;
 if(!s.mowers[row]){message(s,'这一行的小推车已经使用');return false;}
 const p=Number.isInteger(targetCol)?s.grid[row]?.[targetCol]:null;
 if(p?.id==='super-gatling'){
  const result=createPlant('mower-super-gatling',[...(p.parts||[]),'lawnmower']);
  result.hp=p.hp;result.maxHp=p.maxHp;result.age=p.age||0;result.fireTimer=0;
  s.grid[row][targetCol]=result;s.mowers[row]=false;s.glovePickup=null;s.solved.add(result.id);
  s.gloveCooldown??={};s.gloveCooldown.plant=travelGloveCooldown(s,'plant',10);
  const B=boardFor(s);particles(s,B.x+(targetCol+.5)*B.cw,B.y+(row+.45)*B.ch,'#a8ed67',26);
  message(s,'融合成功：小推车超级机枪射手！消耗一辆小推车',3);return true;
 }
 s.mowers[row]=false;s.glovePickup=null;s.shake=16;
 for(const z of s.zombies)if(z.row===row&&!z.charmed){z.hp=0;z.nestOpened=false;}
 message(s,'手套未完成融合，小推车自动启动！',3);
 return true;
}
export function gloveAction(s,row,col,options={}){
 if(s.phase!=='playing'||s.paused||s.tool!=='glove'||!adventureGloveAvailable(s))return false;
 if(row<0||row>=boardFor(s).rows||col<0||col>=boardFor(s).cols)return false;
 const mode=s.gloveMode||'plant',cooldown=s.gloveCooldown?.[mode]||0;
 if(cooldown>0){message(s,'手套冷却 '+cooldown.toFixed(1)+' 秒');return false;}
 const x=BOARD.x+(col+.5)*BOARD.cw,y=BOARD.y+(row+.55)*boardFor(s).ch;
 const pickup=s.glovePickup;
 if(mode==='plant'){
  if(!pickup){
   const plant=s.grid[row][col];if(!plant){message(s,'请先选择一株植物');return false;}
   s.glovePickup={kind:'plant',row,col,memberIndex:0,collective:s.gloveCollective===true};message(s,'手套已抓起 '+plant.name+'，请选择目标格');return true;
  }
  if(pickup.kind==='mower')return gloveMowerAction(s,row,col);
  if(pickup.kind!=='plant'){s.glovePickup=null;return false;}
  const source=s.grid[pickup.row]?.[pickup.col];
  if(!source){s.glovePickup=null;message(s,'原位置植物已消失');return false;}
  if(row===pickup.row&&col===pickup.col){if(options.preview)return false;s.glovePickup=null;message(s,'取消手套搬运');return true;}
  if(icyCell(s,row,col)||s.craters.some(k=>k.row===row&&k.col===col&&k.life>0)||s.graves?.some(g=>g.row===row&&g.col===col)){
   message(s,'目标格不可放置植物');return false;
  }
  const other=s.grid[row][col];
  const collective=pickup.collective??s.gloveCollective===true;
  const split=!collective&&isDensePuff(source.id)&&puffCount(source)>1;
  const memberIndex=Math.max(0,Math.min(puffCount(source)-1,Math.trunc(pickup.memberIndex)||0));
  const plant=split?singlePuff(source,memberIndex):source;
  const movingSpec=getPlant(plant.id);
  if(Number.isInteger(pickup.gardenIndex)){
   if(plant.id!==GARDENER_FLOWER)return false;
   const index=pickup.gardenIndex,entry=plant.gardenStorage?.[index],spec=getPlant(entry?.id);
   if(!entry||!spec||(other&&!vacantBody(other,spec,waterRow(s,row))||!poolTerrain(s,row,spec,other))||spec.giantProduct||entry.id===HIGH_NUT_SHROOM&&hasHighNut(s)||entry.id===NUCLEAR_NUT&&!canPlaceNuclearNut(s,row,col))return false;
   if(options.preview)return true;
   const out=createPlant(entry.id);
   if(Number.isFinite(entry.hp)){out.maxHp=entry.maxHp??out.maxHp;out.hp=entry.hp;}
   if(other?.pumpkinShell&&other.cover>0)copyShell(out,other);else if(other&&(other.id==='pumpkin'||shellType(other.id)))copyShell(out,other,true);
   if(other&&(attachedPlatform(other)||getPlant(other.id)?.platform))copyPlatform(out,other);
   plant.gardenStorage.splice(index,1);
   s.grid[row][col]=out;s.gloveCooldown.plant=travelGloveCooldown(s,'plant',10);s.glovePickup=null;message(s,'园丁花取出：'+out.name+'（保留韧性）');return true;
  }
  if(other?.id===GARDENER_FLOWER&&plant.id!==GARDENER_FLOWER&&!movingSpec.giantProduct){
   const members=collective&&isDensePuff(source.id)?puffMembers(source):[plant],price=costFor(plant.id)*members.length;
   if(s.sun<price){message(s,'放入园丁花需要 '+price+' 阳光');return false;}
   if(options.preview)return true;
   for(const member of members)gardenStore(other,{id:plant.id,hp:member.hp,maxHp:plant.maxHp,generated:false});
   s.sun-=price;if(split)takePuff(source,memberIndex);else s.grid[pickup.row][pickup.col]=residualLayers(plant);
   s.gloveCooldown.plant=travelGloveCooldown(s,'plant',10);s.glovePickup=null;message(s,'已存入园丁花体内特殊卡槽：'+plant.name+'（保留韧性）');return true;
  }
  // Move all layers intact, only into legal unoccupied ground.
  const colonyPair=other&&stateRecipe(s,other.id,plant.id)?.id===COLONY;
  if(collective&&!isGiantBody(plant.id)&&!colonyPair){
   if(other)return false;
   const base=attachedPlatform(plant);
   if(base&&!poolTerrain(s,row,getPlant(base),null))return false;
   if(!poolTerrain(s,row,movingSpec,base?plant:null))return false;
   if(plant.id===NUCLEAR_NUT&&!canPlaceNuclearNut(s,row,col,plant))return false;
   if(options.preview)return true;
   s.grid[row][col]=plant;s.grid[pickup.row][pickup.col]=null;
   const short=!!movingSpec?.platform||['dense','floating'].includes(movingSpec?.gloveClass);
   s.gloveCooldown.plant=travelGloveCooldown(s,'plant',short?10/3:10);
   s.glovePickup=null;message(s,'手套集体搬运完成（含底座和护甲）');particles(s,x,y-30,'#bce79d',12);
   if(s.mode==='adventure')advanceTutorial(s);return true;
  }
  if(isGiantBody(plant.id)){
   const anchor=col-(pickup.col-plant.giantCol),bases=validGiantGround(s,row,anchor,movingSpec,row===pickup.row?plant:null);
   if(!bases)return false;if(options.preview)return true;
   clearGiant(s,pickup.row,plant);putGiant(s,row,anchor,plant,bases);s.gloveCooldown.plant=travelGloveCooldown(s,'plant',10);s.glovePickup=null;message(s,'巨型植物整体搬运完成');return true;
  }
  if(isGiantBody(other?.id))return false;
  const proposed=other?stateRecipe(s,other.id,plant.id):null;
  if(!materialTerrain(s,row,movingSpec,other,proposed))return false;
  if(isDensePuff(plant.id)&&other?.id===plant.id){
   if(puffCount(other)>=3)return false;
   if(options.preview)return true;
   appendPuff(other,plant);
   if(split)takePuff(source,memberIndex);else s.grid[pickup.row][pickup.col]=residualLayers(plant);
   s.gloveCooldown.plant=travelGloveCooldown(s,'plant',10/3);s.glovePickup=null;
   message(s,'密植 '+puffCount(other)+'/3');if(s.mode==='adventure')advanceTutorial(s);return true;
  }
  if(proposed&&!battleCanUse(s,proposed.id,true)){if(!options.preview)message(s,'尚未解锁：'+proposed.name+'，无法融合');return false;}
  const bodyRecipe=other?battleRecipe(s,other.id,plant.id):null;
  const emptyBody=vacantBody(other,movingSpec,waterRow(s,row))&&!options.forceFusion&&!magneticShell(bodyRecipe?.id)&&bodyRecipe?.id!==POT_EMPEROR;
  const recipe=other&&!emptyBody?battleRecipe(s,other.id,plant.id):null;
  if(recipe?.id===HIGH_NUT_SHROOM&&(hasHighNut(s)||[plant,other].some(q=>q?.id==='puff-nut'&&puffCount(q)!==1))){if(!options.preview)message(s,'高坚菇：仅一株坚果小蘑菇，全场唯一');return false;}
  if(recipe?.highCostFusion&&s.sun<premiumExtraSun(recipe))return false;
  if(recipe?.id===COLONY&&(puffCount(plant)!==3||puffCount(other)!==3)){if(!options.preview)message(s,'小蘑菇菌群必须由两组三株密植融合');return false;}
  if(recipe?.temporaryPlant&&(plant.tempActive||other?.tempActive))return false;
  if(!kelpTerrain(s,row,recipe))return false;
  if((plant.id===NUCLEAR_NUT||recipe?.id===NUCLEAR_NUT)&&!canPlaceNuclearNut(s,row,col,plant)){if(!options.preview)message(s,'核爆坚果：最多2株，不能同一行、同一列或相邻');return false;}
  if(!ironFusionAllowed(recipe,other,plant))return false;
  const barePlatform=other&&getPlant(other.id)?.platform;
  const bareShell=emptyBody&&(other.id==='pumpkin'||shellType(other.id));
  // Mirror the verified 3.2+ layer order for moved materials as well as cards.
  // Only the two already verified independent layer recipes are executable.
  const shellRecipe=other&&!emptyBody&&other.pumpkinShell&&other.cover>0?battleRecipe(s,shellId(other),plant.id):null;
  const lowerRecipe=other&&!emptyBody&&attachedPlatform(other)==='flowerpot'?battleRecipe(s,'flowerpot',plant.id):null;
  const fuseShell=shellType(shellRecipe?.id)&&!options.forcePotFusion&&(options.forceFusion||!recipe);
  const fusePot=lowerRecipe?.id===NUT_POT&&(options.forcePotFusion||(!recipe&&!shellRecipe));
  if(other&&!recipe&&!bareShell&&!fuseShell&&!fusePot&&(!barePlatform||movingSpec.platform)){message(s,'目标植物不支持该融合或底座已被占用');return false;}
  if(options.preview)return true;
  // Do not move or discard the support and fitted shell when moving a passenger.
  // Validate destination first so a rejected move never mutates either cell.
  const remains=split?source:residualLayers(plant);
  if(fuseShell||fusePot){
   const layerRecipe=fuseShell?shellRecipe:lowerRecipe;
   if(fuseShell){other.shellPlantId=layerRecipe.id;other.cover=layerRecipe.hp;other.magneticTimer=6;applyMagneticShield(s,row,col,getPlant);}
   else copyPlatform(other,createPlant(layerRecipe));
   s.solved.add(layerRecipe.id);
   message(s,'手套融合成功：'+layerRecipe.name,3);
   particles(s,x,y-45,'#ffcf78',24);
  }else if(recipe){
   const result=createPlant(recipe,[...other.parts,...plant.parts]);
   inheritDensity(other,result);
   if(attachedPlatform(other))copyPlatform(result,other);
   if(other.pumpkinShell&&other.cover>0)copyShell(result,other);
   result.cover=Math.max(result.cover,recipe.coverOnPlant||0);
   s.grid[row][col]=result;
   s.sun-=premiumExtraSun(recipe);
   s.solved.add(recipe.id);message(s,'手套融合成功：'+recipe.name,3);
   particles(s,x,y-45,'#ffcf78',24);
  }else{
   if(attachedPlatform(plant)){plant.platform=null;delete plant.platformHp;delete plant.platformPlantId;delete plant.platformMaxHp;}
   if(plant.pumpkinShell){plant.pumpkinShell=false;plant.cover=0;delete plant.shellPlantId;}
   if(barePlatform){
    copyPlatform(plant,other);
    if(other.pumpkinShell&&other.cover>0){const prior=plant.cover;copyShell(plant,other);plant.cover=Math.max(prior,plant.cover);}
   }
   if(bareShell){
    if(other.platform)copyPlatform(plant,other);
    const prior=plant.cover;copyShell(plant,other,true);plant.cover=Math.max(prior,plant.cover);
   }
   s.grid[row][col]=plant;
   message(s,'植物搬运完成',2);
   particles(s,x,y-30,'#bce79d',12);
  }
  if(split)takePuff(source,memberIndex);
  s.grid[pickup.row][pickup.col]=remains;
  // The reference distinguishes placement classes from low-profile collision geometry.
  // A passenger on a platform is not itself a platform plant.
  const isShort=!!movingSpec?.platform||['dense','floating'].includes(movingSpec?.gloveClass);
  s.gloveCooldown.plant=travelGloveCooldown(s,'plant',isShort?10/3:10);
  s.glovePickup=null;if(s.mode==='adventure')advanceTutorial(s);return true;
 }
 if(!pickup){
  const candidate=s.zombies.filter(z=>z.hp>0&&!z.dead&&z.row===row)
   .sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];
  if(!candidate||Math.abs(candidate.x-x)>75){message(s,'请点击要搬运的僵尸所在格');return false;}
  if(['zomboss','garg'].includes(candidate.type)){message(s,'当前无法用僵尸手套搬运巨人或领袖');return false;}
  s.glovePickup={kind:'zombie',id:candidate.id};message(s,'已抓起 '+(ZOMBIE_TYPES[candidate.type]?.name||'僵尸')+'，选择投放位置');return true;
 }
 const zombie=s.zombies.find(z=>z.id===pickup.id&&z.hp>0);
 if(!zombie){s.glovePickup=null;message(s,'僵尸已经消失');return false;}
 if(!zombieTerrain(s,row,zombie.type))return false;
 if(options.preview)return true;
 zombie.row=row;zombie.x=x;zombie.y=y;zombie.biting=0;zombie.crushCell=-1;
 s.gloveCooldown.zombie=travelGloveCooldown(s,'zombie',zombie.charmed?15:30);
 s.glovePickup=null;message(s,'僵尸手套搬运完成');particles(s,x,y-60,'#d4abe3',20);return true;
}
export function canDropGlove(s,pickup,row,col,options={}){
 if(!pickup||pickup.kind!==s.gloveMode||!Number.isInteger(row)||!Number.isInteger(col))return false;
 if(pickup.kind==='plant'&&s.grid[pickup.row]?.[pickup.col]!==pickup.entity)return false;
 if(pickup.kind==='plant'&&Number.isInteger(pickup.gardenIndex)&&(!pickup.entity||pickup.entity.id!==GARDENER_FLOWER||!pickup.entity.gardenStorage?.[pickup.gardenIndex]))return false;
 if(pickup.kind==='zombie'&&!s.zombies.some(z=>z===pickup.entity&&z.hp>0&&!z.dead))return false;
 return gloveAction({...s,glovePickup:pickup},row,col,{...options,preview:true});
}
export function dropGlove(s,pickup,row,col,options={}){
 if(!canDropGlove(s,pickup,row,col,options))return false;
 s.glovePickup=pickup;
 try{return gloveAction(s,row,col,options);}finally{s.glovePickup=null;}
}
// Shared collection path: manual and automatic pickup consume each sun only once.
function collectSun(s,index,x,y){
 const u=s.suns[index];if(!u)return false;
 s.sun+=u.amount;if(s.mode==='adventure')s.sun=Math.min(getAdventureLevel(s.levelId).sunCap,s.sun);s.totalSuns+=u.amount;s.suns.splice(index,1);particles(s,x,y,'#ffdd62',6);return true;
}
export const AUTO_SUN_DELAY=.6;
export function autoCollectSuns(s,flush=false){
 if(s.autoCollectSun!==true||s.phase!=='playing'||s.paused)return 0;
 let count=0;
 for(let i=s.suns.length-1;i>=0;i--){const u=s.suns[i];if(u.life>0&&(flush||u.life<=11-AUTO_SUN_DELAY+1e-8)){collectSun(s,i,u.x,Math.max(0,u.y));count++;}}
 return count;
}
export function collectAt(s,x,y){
 if(collectFinalCard(s,x,y))return true;
 for(let i=s.suns.length-1;i>=0;i--){
  const u=s.suns[i];
  if(Math.hypot(u.x-x,u.y-y)<44){
   return collectSun(s,i,x,y);
  }
 }
 return false;
}
export function spawn(s,row,type='normal',x=1418){
 let actualRow=Math.min(boardFor(s).rows-1,Math.max(0,Math.trunc(row)));
 if(boardFor(s)===POOL_BOARD){if(waterRow(s,actualRow))type=({normal:'ducky',cone:'duck-cone',bucket:'duck-bucket'})[type]||type;if(!zombieTerrain(s,actualRow,type))actualRow=ZOMBIE_TYPES[type]?.water?2+(actualRow%2):[0,1,4,5][actualRow%4];}
 const spec=boardFor(s)===POOL_BOARD&&type==='ducky'?{...ZOMBIE_TYPES.ducky,speed:.16*BOARD.cw,attack:50,period:.5}:ZOMBIE_TYPES[type]||ZOMBIE_TYPES.normal;
 const isZomboni=type==='zomboni';
 s.zombies.push(initLeader({id:s.uid++,row:actualRow,x,y:BOARD.y+(actualRow+.55)*boardFor(s).ch,type,
  hp:spec.hp,maxHp:spec.hp,speed:isZomboni?zomboniSpeed(BOARD.cw,ZOMBONI_ENTRY_SECONDS):spec.speed,
  baseSpeed:isZomboni?zomboniSpeed(BOARD.cw):spec.speed,
  ...(isZomboni?{zomboniEntryLeft:ZOMBONI_ENTRY_SECONDS}:{}),
  airborne:!!spec.airborne,charmed:false,armor:spec.armor||0,armorMax:spec.armor||0,...(spec.bodyShellArt?{bodyShellArt:spec.bodyShellArt}:{}),attack:spec.attack,period:spec.period,
  biting:0,slow:0,burn:0,dead:false,anim:rnd(0,6),eating:false,hitFx:0,biteFx:0,specialTimer:spec.bungee?.5:spec.summon?4:spec.catapult?2.6:3,
  ...(spec.peaShot?{peaTimer:1.5}:{}),
  jumped:false,returning:false,thrown:false,summoned:0,iceDamage:0,shield:!!spec.shield}));if(spec.leader)s.hasLeaders=true;
 if(hasR96Trait(s,'极限挑战')&&!s.zombies.at(-1).charmed){const z=s.zombies.at(-1);z.hp*=2;z.maxHp*=2;z.armor*=2;z.armorMax*=2;}
}
function markBodyNestOpened(z){if(z.hp<=0&&!z.charmed&&z.nestOpened!==false&&ZOMBIE_TYPES[z.type]?.nextForm&&!ZOMBIE_TYPES[z.type].armor)z.nestOpened=true;}
function leaderAwareDamage(s,z,damage,leaderPool=null){const before=z.hp,n=leaderDamage(s,z,damage*sourceDamageScale(s),leaderPool);z.hp-=n;if(LEADER_ZOMBIES[z.type])z.armor=Math.max(0,(z.armor||0)-n);if(before>0)markBodyNestOpened(z);recordPlantDamage(s,z,before);}
// Fixed-value damage, recorded without ordinary damage modifiers.
function r23Exact(s,z,amount){if(z.dead||z.charmed||z.hp<=0)return;const before=z.hp,n=Math.max(0,Math.min(before,amount));z.hp-=n;z.armor=Math.max(0,(z.armor||0)-n);z.hitFx=.26;markBodyNestOpened(z);recordPlantDamage(s,z,before);}
function rowFire(s,row,damage,hostileOnly=false){
 for(const p of s.grid[row]||[])if(p?.id==='travel-fire-emperor'){const amount=classicHealing(s,r52HasTrait(s,'妙手回春')?6000:3000);p.hp+=amount;shareHealing(s,p,amount);}
 for(const z of s.zombies)if(z.row===row&&z.hp>0&&(!hostileOnly||!z.charmed&&!z.dead))leaderAwareDamage(s,z,damage);
 for(let i=0;i<30;i++)particles(s,BOARD.x+i*boardFor(s).w/30,BOARD.y+(row+.52)*boardFor(s).ch,'#ffad45',2);
 s.shake=6;
}
// Reuse the existing jalapeno effect on every lane; red heat is a distinct status.
function plantEntryEffect(s,p,row){
 if(p.id==='travel-phoenix')phoenixFieldFire(s);
 else if(getPlant(p.id)?.onPlantRowFire)for(let rr=Math.max(0,row-1);rr<=Math.min(boardFor(s).rows-1,row+1);rr++)rowFire(s,rr,300);
}
function phoenixFieldFire(s){for(let rr=0;rr<boardFor(s).rows;rr++)rowFire(s,rr,getPlant('jalapeno').instant.damage);s.iceTrails=[];}
function phoenixFlags(s){return s.mode==='travel'&&s.levelId==='travel-6'?s.flags:0;}
function applyRedHeat(z){z.redHeat=true;z.slow=0;z.frozen=0;z.frost=0;z.frostCycle=false;z.poison=0;z.r54Frost=0;z.r54Shadow=0;delete z.r53Poison;z.garlicLevel=0;z.garlicPoisonLeft=0;}
function heatBlast(s,z,damage){for(const other of s.zombies){if(other===z||other.charmed||other.dead||other.hp<=0||Math.hypot((other.x-z.x)/BOARD.cw,(other.row-z.row))>1)continue;r29Hit(s,other,damage*(other.redHeat?(phoenixFlags(s)>=1?2.5:1.5):1));applyRedHeat(other);}particles(s,z.x,z.y-25,'#ff9143',8);}
function boom(s,x,y,damage,radius,index=null){
 // Old explosion call sites sometimes supply an unused numeric sixth argument.
 if(typeof index?.candidates!=='function')index=null;
 const reach=radius*BOARD.cw;
 // Cheap AABB rejection before the original exact circular test. Preserve
 // spawn order, allied/dead filtering and all damage attribution.
 for(const z of index?index.candidates(x,y,reach,reach/1.22):s.zombies){if(z.dead)continue;const dx=z.x-x,dy=(z.y-y)*1.22;if(Math.abs(dx)>=reach||Math.abs(dy)>=reach)continue;if(Math.hypot(dx,dy)<reach)leaderAwareDamage(s,z,damage,index?.leaders);}
 particles(s,x,y,'#fcb04e',28);s.shake=12;
}
function leavePumpkinShell(s,r,c,p){
 if(clearGiant(s,r,p))return;
 // Remove only the primary plant. Crater-producing attacks destroy the cell;
 // otherwise surviving independent support and protective shell remain.
 s.grid[r][c]=s.craters.some(k=>k.row===r&&k.col===c&&k.life>0)?null:residualLayers(p);
}
function removePlant(s,r,c,p){
 const {x,y}=center(s,r,c),spec=getPlant(p.id);
 if(p.id===COLONY&&loseColonyBody(p)){particles(s,x,y,'#c4dc88',10);return;}
 if(isDensePuff(p.id)&&puffCount(p)>1&&!s.craters.some(k=>k.row===r&&k.col===c&&k.life>0)){
  if(!p.sleeping&&spec.onDeathExplosion)boom(s,x,y,spec.onDeathExplosion.damage,spec.onDeathExplosion.radius);
  takePuff(p,0);particles(s,x,y,'#c4dc88',10);return;
 }
 if(p.sleeping){particles(s,x,y,'#c4dc88',10);leavePumpkinShell(s,r,c,p);return;}
 if(p.id==='endoflame'&&adventureFertilizerAvailable(s))s.fertilizerCount++;
 if(spec.sunOnDeath)addSun(s,x,y-23,spec.sunOnDeath);
 if(spec.onDeathExplosion)boom(s,x,y,spec.onDeathExplosion.damage,spec.onDeathExplosion.radius);
 if(spec.spicyKelp){rowFire(s,r,spec.onDeathRowFire,true);s.iceTrails=(s.iceTrails||[]).filter(t=>t.row!==r);for(const z of s.zombies)if(z.row===r&&z.type==='zomboni'&&!z.charmed)z.hp=0;}
 if(p.id==='travel-flying-phoenix'){for(let rr=Math.max(0,r-1);rr<=Math.min(boardFor(s).rows-1,r+1);rr++)rowFire(s,rr,1800);}
 if(p.id==='hypno-emperor')for(let rr=Math.max(0,r-1);rr<=Math.min(boardFor(s).rows-1,r+1);rr++)for(let cc=Math.max(0,c-1);cc<=Math.min(boardFor(s).cols-1,c+1);cc++){const q=s.grid[rr]?.[cc];if(q?.id==='travel-hypno-queen')q.summonTimer=0;}
 if(spec.deathRowFire){if(p.id==='travel-phoenix')phoenixFieldFire(s);else rowFire(s,r,600);}
 particles(s,x,y,'#c4dc88',10);leavePumpkinShell(s,r,c,p);
}
// Special damage must use the same death path as ordinary bites.
// A direct hit is intercepted by an existing cover; already-created blast
// damage is separate. No overflow into the body on the same direct hit.
function redirectTempShieldDamage(s,p,r,c,damage){
 if(!p||!(damage>0))return false;
 const guard=guardianFor(s,p,r,c);
 if(guard){const q=guard.p;q.hurtFx=.28;const dealt=q.id===HIGH_NUT_SHROOM?Math.min(10,damage):damage;q.hp-=dealt;creditBloodLoss(s,q,dealt);if(q.hp<=0)removePlant(s,guard.row,guard.col,q);return true;}
 if(p.id===TEMP_SHIELD||p.id===DIAMOND_SHIELD)return false;
 const B=boardFor(s),target=center(s,r,c),range=3.7*B.cw;
 let shield=null,sr=-1,sc=-1,best=Infinity;
 for(let rr=0;rr<s.grid.length;rr++)for(let cc=0;cc<s.grid[rr].length;cc++){
  const q=s.grid[rr][cc];if(q?.id!==TEMP_SHIELD||q.hp<=0)continue;
  const pos=center(s,rr,cc),d=Math.hypot(pos.x-target.x,(pos.y-target.y)*1.22);
  if(d<range&&d<best){shield=q;sr=rr;sc=cc;best=d;}
 }
 if(!shield)return false;
 shield.hurtFx=.28;shield.hp-=damage;creditBloodLoss(s,shield,damage);
 if(shield.hp<=0)removePlant(s,sr,sc,shield);
 return true;
}
function plantHit(s,p,r,c,damage){if(windInvincible(s,r,c))return 0;if(p?.id===NIGHTCAP&&nightcapIntercept(p))return 0;if(redirectTempShieldDamage(s,p,r,c,damage))return 0;const dealt=windDamage(s,r,c,plantHitCore(s,p,r,c,damage));if(dealt>0)creditBloodLoss(s,p,dealt);return dealt;}
function plantHitCore(s,p,r,c,damage){if(p.id===NUCLEAR_NUT)damage=nuclearNutDamage(s,r,c,damage);if(p.id===BLAST_EMPEROR){const actual=classicIncoming(s,bodyDamage(p,damage));if(actual>0)grantBlastEnergy(p,1);return actual;}if(p.id==='fortress-nut'){const types=new Set(s.grid.flat().filter(q=>q&&nutLineage(q.id)).map(q=>q.id));types.add(p.id);damage=Math.min(damage,p.maxHp/3)/(1+.1*types.size);}if(p.sleeping)return classicIncoming(s,bodyDamage(p,damage));if(p.id==='travel-fire-emperor'&&damage>0&&s.sun>=15){s.sun-=15;const amount=classicHealing(s,r52HasTrait(s,'妙手回春')?100:50);p.hp+=amount;shareHealing(s,p,amount);return 0;}if(s.mode==='travel'&&p.id==='travel-bamboom')return 0;if(s.mode==='travel')damage=lightDamage(s,p,damage);if(s.mode==='travel'&&p.id==='travel-steel-nut')return classicIncoming(s,bodyDamage(p,Math.min(r55HasTrait(s,'百炼成钢')?50:1000,damage)));if(s.mode==='travel'&&p.id==='travel-ruby-umbrella')return classicIncoming(s,bodyDamage(p,damage*.1));if(s.mode==='travel'&&p.id==='travel-steel-rock')return classicIncoming(s,bodyDamage(p,steelIncoming(s,damage)));if(p.id==='imitation-solar-emperor'){const actual=classicIncoming(s,bodyDamage(p,damage));if(actual>0){const {x,y}=center(s,r,c);addSun(s,x,y-55,getPlant(p.id).sunOnDamage);}return actual;}if(s.mode==='travel'&&p.id==='travel-solar-emperor'&&damage>0){const {x,y}=center(s,r,c);addSun(s,x,y-55,15);return classicIncoming(s,emperorDamage(s));}return classicIncoming(s,bodyDamage(p,damage));}
function launchBlastEmperor(s,p,r,c){
 const level=p.blastClicks,skill=BLAST_SKILLS[level-1];
 if(!skill)return false;
 if(s.bullets.length>=600){p.blastSelectTimer=.05;return false;}
 p.blastClicks=0;p.blastSelectTimer=0;
 if(s.sun<skill.sun||p.hp<=skill.hp||p.blastEnergy<skill.energy){
  message(s,'资源不足：'+skill.name+(skill.sun?'需 '+skill.sun+' 阳光':skill.hp?'需 '+skill.hp+' 韧性（保留本体）':'需 '+skill.energy+' 充能'));return false;
 }
 const {x,y}=center(s,r,c),rolling=level===1||level===4||level===5,bx=rolling?x+BOARD.cw:x+24,by=rolling?y-22:y-38;
 const b={x:bx,y:by,originX:bx,originY:by,row:r,artPlantId:BLAST_EMPEROR,blastSkill:level,damage:0,life:6,speed:325,hit:new Set(),torchCells:new Set()};
 if(level===1||level===5){const charge=level===1?1:3;Object.assign(b,{icon:'solar-emperor-roll',visualKind:'solar-emperor-roll',damage:charge===1?600:1644,charge,rollClock:0});}
 else if(level===2){const spec=getPlant('super-cherry');Object.assign(b,{icon:spec.icon,damage:spec.damage,splash:{...spec.splash},artPlantId:spec.id,life:4.6});}
 else if(level===3)Object.assign(b,{icon:'sun-blast',visualKind:'sun-blast',blastLevel:3,through:true});
 else Object.assign(b,{icon:'blastlight-emperor-roll',visualKind:'blastlight-emperor-roll',through:true});
 s.sun-=skill.sun;p.hp-=skill.hp;p.blastEnergy-=skill.energy;s.bullets.push(b);
 p.blastCooldown=BLAST_COOLDOWN;p.attackFx=.24;notifyEmperorRelease(s,r,c,p.id);message(s,'终极爆光帝果 · '+level+'级 '+skill.name);return true;
}
// Waking has priority over any manual skill; the next click activates it.
export function activatePlant(s,r,c,options={}){const p=s.grid[r]?.[c];if(options.doubleClick&&p?.id===GARDENER_FLOWER&&s.phase==='playing'&&!s.paused&&p.hp>0){p.gardenMode=p.gardenMode==='internal'?'external':'internal';message(s,'园丁花：'+(p.gardenMode==='internal'?'内部生成卡片':'外部自动种植'));return true;}return p?withPlantSource(s,p,()=>activatePlantInternal(s,r,c)):false;}
// 炫炫菇：触发某株植物的一次自身功能，只读其攻击参数，不消耗血量、
// 阳光、冷却、充能，也不移除植物。产生真实的子弹/爆炸/阳光等战场效果。
function triggerOnePlantFunction(s,p,r,c){
 const spec=getPlant(p.id);if(!spec||p.hp<=0)return;
 const {x,y}=center(s,r,c);
 if(spec.sun){const num=Math.max(1,Math.ceil(spec.sun/25));for(let n=0;n<num;n++)addSun(s,x+(n-(num-1)/2)*24,y-45,spec.sun<num*25?spec.sun:25);}
 if(spec.instant){
  if(spec.instant.kind==='row')rowFire(s,r,spec.instant.damage);
  else if(spec.instant.kind==='doom'||spec.instant.kind==='ice-doom')boom(s,x,y,spec.instant.damage,spec.instant.radius||3.7);
 }
 if(spec.explosion)boom(s,x,y,spec.explosion.damage,spec.explosion.radius);
 if(spec.mine)boom(s,x,y,spec.mine.damage,spec.mine.radius);
 if(spec.damage&&spec.interval&&!spec.instant&&!spec.mine&&!spec.explosion)shoot(s,p,spec,r,c);
 if(p.id===BLAST_EMPEROR||p.id==='travel-solar-emperor'||p.id==='blastlight-nut-shooter'||p.id==='imitation-solar-emperor'){
  const bx=x+BOARD.cw;s.bullets.push({x:bx,y:y-22,originX:bx,row:r,icon:'solar-emperor-roll',visualKind:'solar-emperor-roll',damage:600,life:6,speed:325,charge:1,rollClock:0,hit:new Set(),torchCells:new Set()});
 }
}
function triggerAllPlantFunctionsOnce(s,skipR,skipC){
 const B=boardFor(s);
 for(let r=0;r<B.rows;r++)for(let c=0;c<B.cols;c++){
  if(r===skipR&&c===skipC)continue;
  const p=s.grid[r]?.[c];if(p)triggerOnePlantFunction(s,p,r,c);
 }
}
// 全场植物回复韧性（不超过上限）。match 为空时作用于所有植物。
function healPlants(s,match,amount){
 for(const {p} of livingPlants(s)){if(!match||match(p))healRecent(s,p,amount);}
}
// 西南神圣菇同款爆炸：全场每一排各造成 rounds 次辣椒伤害，并清除冰道。
// 西南神圣菇 3 次，宏波菇与炫炫菇各 1 次。
function holyFieldFire(s,rounds){
 const dmg=getPlant('jalapeno').instant.damage,B=boardFor(s);
 for(let k=0;k<rounds;k++)for(let rr=0;rr<B.rows;rr++)rowFire(s,rr,dmg);
 s.iceTrails=[];
}
// 高价融合点击技能：爆炸自身并处理专属效果。
function premiumClickEffect(s,p,r,c,spec){
 const {x,y}=center(s,r,c),blast=spec.premiumBlast;
 if(blast)boom(s,x,y,blast.damage,blast.radius);
 holyFieldFire(s,spec.holyFieldFireRounds||getPlant(SOUTHWEST_HOLY_SHROOM).holyFieldFireRounds||3);
 if(spec.premiumClick==='cherryHeal'){
  healPlants(s,q=>isCherry(getPlant(q.id)),Infinity);
  healPlants(s,null,spec.healAllToughness||100);
 }else if(spec.premiumClick==='dazzleTrigger'){
  healPlants(s,q=>isSouthwest(q.id),Infinity);
  triggerAllPlantFunctionsOnce(s,r,c);
 }
 p.attackFx=.3;leavePumpkinShell(s,r,c,p);return true;
}

function potEmperorProduce(s,p,r,c,manual){
 const {x,y}=center(s,r,c);
 if(manual){
  s.sun+=500;creditPlantSun(s,500);
  let left=1000,entries=livingPlants(s);
  while(left>1e-8&&entries.length){
   const share=left/entries.length;let paid=0;
   for(const e of entries){const n=Math.min(e.p.hp,share);e.p.hp-=n;creditBloodLoss(s,e.p,n);paid+=n;e.p.hurtFx=.26;}
   left-=paid;entries=entries.filter(e=>e.p.hp>1e-8);
   if(paid<1e-8)break;
  }
 }else addSun(s,x,y-50,getPlant(POT_EMPEROR).sun,false,true);
 p.attackFx=.24;
 if(Math.random()<.03){
  // Reuse the existing ultimate solar bowling projectile and collision system.
  const bx=x+BOARD.cw;
  s.bullets.push({x:bx,y:y-22,originX:bx,row:r,icon:'solar-emperor-roll',visualKind:'solar-emperor-roll',damage:1644,life:6,speed:325,charge:3,rollClock:0,hit:new Set(),torchCells:new Set()});
  for(const e of livingPlants(s))e.p.hp=Math.max(e.p.hp,e.p.maxHp);
  particles(s,x,y-35,'#ffe17a',35);message(s,'花盆大帝 · 巨型阳光坚果！全场回满血');
 }
 if(manual)for(let rr=0;rr<s.grid.length;rr++)for(let cc=0;cc<s.grid[rr].length;cc++){
  const q=s.grid[rr][cc];if(q&&q.hp<=1e-8)removePlant(s,rr,cc,q);
 }
}
function activatePlantInternal(s,r,c){
 const p=s.grid[r]?.[c];if(s.phase!=='playing'||s.paused||!p||p.hp<=0)return false;
 if(p.id===COLONY){s.colonyInspect=s.colonyInspect?.plant===p?null:{row:r,col:c,plant:p};return true;}
 if(p.sleeping){p.sleeping=false;plantEntryEffect(s,p,r);message(s,p.name+' 已苏醒');return true;}
 if([BEAM_MOONFLOWER,SUPER_MOONFLOWER,SUMMONER_MOONFLOWER].includes(p.id))return activateShadowFamilyPlant(s,p,r,c,boardFor(s),{message:t=>message(s,t)});
 if(p.id===GARDENER_FLOWER){p.gardenPanelOpen=!p.gardenPanelOpen;message(s,p.gardenPanelOpen?'园丁花：已打开体内特殊卡槽':'园丁花：已关闭体内特殊卡槽');return true;}
 if(p.id===POT_EMPEROR){potEmperorProduce(s,p,r,c,true);return true;}
 if(p.id===METAL_SHROOM){for(const z of s.zombies)if(z.hp>0&&!z.dead&&!z.charmed)z.xcMetalLeft=10;const {x,y}=center(s,r,c);particles(s,x,y-35,'#b9e1ef',32);leavePumpkinShell(s,r,c,p);message(s,'金属菇 · 全场金属化10秒');return true;}
 if(p.id===TEMP_SUN){
  if(p.hp<250){message(s,'韧性不足 250，无法补给');return false;}
  const {x,y}=center(s,r,c);
  p.hp-=250;p.attackFx=.24;temporarySun(s,x,y-15,25);
  particles(s,x,y-28,'#ffe276',10);
  if(p.hp<=0)leavePumpkinShell(s,r,c,p);
  return true;
 }
 if(p.id===TEMP_CLIP){
  if(p.tempActive)return false;
  p.tempActive=true;p.tempClock=0;message(s,'临时弹夹 · 5 轮环射');return true;
 }
 if(p.id==='coconut-cannon'){
  if((p.coconutReload||0)>1e-8){message(s,'椰子加农炮装填 '+Math.ceil(p.coconutReload)+' 秒');return false;}
  if(s.bullets.length>=600){message(s,'炮弹仍在飞行，请稍后');return false;}
  const B=boardFor(s),pos=center(s,r,c),spec=getPlant(p.id),bx=pos.x+34,by=pos.y-28;
  s.bullets.push({x:bx,y:by,originX:bx,originY:by,row:r,artPlantId:p.id,visualKind:'coconut-shell',icon:'coconut-cannon',damage:spec.damage,life:6,speed:280,hit:new Set(),torchCells:new Set(),splash:{...spec.splash}});
  p.coconutReload=15;p.attackFx=.32;message(s,'椰子加农炮 · 开火！装填15秒');particles(s,bx,by,'#d6a05a',8);return true;
 }
 if(p.id===WIND_EMPEROR){if(!startWindEmperor(s,p,r,c)){message(s,s.sun<150?'阳光不足，需要150':'风皇向日葵正在发射');return false;}windBlow(s,.12);message(s,'风皇向日葵 · '+p.windRemaining+'枚花瓣');return true;}
 if(p.id===BLAST_EMPEROR){
  if(p.blastCooldown>1e-8){message(s,'技能冷却 '+p.blastCooldown.toFixed(1)+' 秒');return false;}
  if(p.blastClicks>=5){message(s,'已选择5级技能');return false;}
  p.blastClicks++;p.blastSelectTimer=BLAST_SELECTION_TIME;p.attackFx=.16;message(s,'已选择 '+p.blastClicks+'级 '+BLAST_SKILLS[p.blastClicks-1].name);return true;
 }
 if(p.id===THUNDER_MUSHROOM||p.id===THUNDERSTORM_MUSHROOM){
  if((p.thunderRingsLeft||0)>0){message(s,'雷电弹幕仍在释放');return false;}
  const spec=getPlant(p.id),B=boardFor(s),{x,y}=center(s,r,c),radius=getPlant(DOOM_THUNDER).instant?.radius||getPlant('doom').instant.radius;
  for(const z of s.zombies)if(!z.dead&&!z.charmed&&z.hp>0&&Math.hypot(z.x-x,(z.y-y)*1.22)<radius*B.cw){pvz2Fx(s,'electric',z.x-18,B.y-18,z.x,z.y-25);pvz2Fx(s,'thunder',z.x,z.y-35,z.x,z.y-35);r23Exact(s,z,thunderDamage(z.hp));}
  for(let wave=0;wave<spec.ringRounds;wave++)emitElectricRing(s,p,r,c,spec.ringCount,wave*.22);leavePumpkinShell(s,r,c,p);s.shake=10;p.attackFx=.3;message(s,p.name+' · '+spec.ringRounds+'轮雷电环射');return true;
 }
 if(p.id===NUCLEAR_NUT){
  const cost=nuclearNutCost(s,r,c);
  if((s.finalEffects?.length||0)>204){message(s,'核爆弹仍在飞行，请稍后');return false;}
  const {x,y}=center(s,r,c);p.hp=Math.max(0,p.hp-cost);emitNuclearRing(s,x,y);p.attackFx=.24;
  if(!p.hp)leavePumpkinShell(s,r,c,p);
  particles(s,x,y-35,'#d9ee9a',18);message(s,'核爆坚果 · 释放36枚核爆弹');return true;
 }
 if(p.id==='imitation-solar-emperor'){
  const n=p.emperorCharge||0;if(n>=5){message(s,'阳光爆破弹已蓄至5级');return false;}
  if(s.sun<100){message(s,'阳光不足，需要 100');return false;}
  s.sun-=100;p.emperorCharge=n+1;p.emperorTimer=1;p.attackFx=.24;message(s,'阳光爆破弹 · '+p.emperorCharge+'级');return true;
 }
 if(p.id==='giant-melon-cannon'){if(p.giantReload>0){message(s,'榴弹炮装填 '+Math.ceil(p.giantReload)+' 秒');return false;}s.giantAim={row:r,col:p.giantCol,plant:p};message(s,'西瓜榴弹炮：点击目标格发射');return true;}
 if(p.id==='cobcannon'){
  if(p.cannonTimer>1e-8){message(s,'玉米加农炮装填 '+Math.ceil(p.cannonTimer)+' 秒');return false;}
  s.giantAim={row:r,col:c,plant:p,kind:'cob'};message(s,'玉米加农炮：点击目标格发射');return true;
 }
 if(p.id===DOOM_THUNDER){
  const {x,y}=center(s,r,c),radius=getPlant('doom').instant.radius;
  for(const z of s.zombies)if(!z.dead&&!z.charmed&&z.hp>0&&Math.hypot(z.x-x,(z.y-y)*1.22)<radius*BOARD.cw){
   pvz2Fx(s,'electric',z.x-18,BOARD.y-18,z.x,z.y-25);pvz2Fx(s,'thunder',z.x,z.y-35,z.x,z.y-35);r23Exact(s,z,thunderDamage(z.hp));
  }
  s.shake=10;particles(s,x,y,'#e7edff',24);leavePumpkinShell(s,r,c,p);message(s,'毁雷菇 · 落雷');return true;
 }
 if(getPlant(p.id)?.premiumClick)return premiumClickEffect(s,p,r,c,getPlant(p.id));
 if(getPlant(p.id)?.manualCherry){
  const {x,y}=center(s,r,c),big=getPlant('second-cherry').explosion,small=p.id==='third-cherry'?getPlant('cherry').explosion:big;
  boom(s,x,y,big.damage,big.radius);boom(s,x,y,small.damage,small.radius);leavePumpkinShell(s,r,c,p);return true;
 }
 if(p.id==='blastlight-chomper'&&p.digestTimer>0){
  if(s.sun<50){message(s,'阳光不足，需要 50');return false;}
  s.sun-=50;p.digestTimer=0;message(s,'爆光大嘴花：秒咽完成');return true;
 }
 return false;
}
export function activateCherrySplit(s,r,c){
 const p=s.grid[r]?.[c];if(s.phase!=='playing'||s.paused||p?.id!=='cherry-split'||p.sleeping||p.age<15)return false;
 const next=getPlant('cherry-gatling');Object.assign(p,{id:next.id,name:next.name,icon:next.icon,parts:[next.id],age:0,fireTimer:.65,attackFx:0,burstRemaining:0,burstTimer:0,shotsFired:0});s.solved.add(next.id);message(s,'增生豆荚：樱桃机枪射手');return true;
}
export function activateTravelPlant(s,r,c){const p=s.grid[r]?.[c];return p?withPlantSource(s,p,()=>activateTravelPlantInternal(s,r,c)):false;}
function activateTravelPlantInternal(s,r,c){
 const p=s.grid[r]?.[c];if(s.mode!=='travel'||s.phase!=='playing'||s.paused||!p||p.sleeping)return false;
 if(p.id==='travel-grim-chomper')return activateGrim(s,p,r,c,boardFor(s),(z,d)=>r29Hit(s,z,d),removePlant);
 if(specialPotId(p)==='travel-silver-pot')return upgradeSilver(s,p);
 if(['travel-super-umbrella','travel-emerald-umbrella'].includes(p.id)){const before=p.hp,ok=umbrellaUltimate(s,p,r,c,boardFor(s));if(ok)shareHealing(s,p,p.hp-before);return ok;}
 if(p.id==='travel-fire-emperor'){const cost=r52HasTrait(s,'无关痛痒')?200:500;if(c>=boardFor(s).cols-1||p.hp<=cost||(p.emperorCharge||0)>=30)return false;p.hp-=cost;p.emperorCharge=(p.emperorCharge||0)+1;p.emperorTimer=1;p.attackFx=.24;return true;}
 if(p.id!=='travel-solar-emperor'&&p.id!=='blastlight-nut-shooter')return false;
 if((p.emperorCharge||0)>=3){message(s,'本轮预览最多蓄力3次');return false;}
 const cost=emperorCost(s);if(s.sun<cost){message(s,'阳光不足，需要 '+cost);return false;}
 s.sun-=cost;const general=s.hasLeaders?leaderActive(s,'football-general'):null;if(general)general.hp-=Math.min(general.maxHp*.01,(p.maxHp-p.hp)*.1);else healRecent(s,p,Infinity);p.emperorCharge=Math.min(3,(p.emperorCharge||0)+1);p.emperorTimer=1;p.attackFx=.24;return true;
}
function damagePlantFromSpecial(s,r,c,damage,bypassCover=false,explosion=false){
 const p=s.grid[r]?.[c];if(windInvincible(s,r,c))return;
 if(p?.id===NIGHTCAP&&nightcapIntercept(p))return;
 if(redirectTempShieldDamage(s,p,r,c,damage))return;
 if(explosion&&p?.giantArmor&&p.cover>0){p.cover=12000;return;}
 if(explosion&&getPlant(p?.id)?.jackImmune)return;
 if(!p||p.hp<=0||explosion&&getPlant(p.id)?.explosionImmune)return;
 if(p.magneticShield>0){const n=Math.min(damage,p.magneticShield);p.magneticShield-=n;damage-=n;}
 p.hurtFx=.26;
 if(!bypassCover&&p.cover>0){
  p.cover=Math.max(0,p.cover-windDamage(s,r,c,classicIncoming(s,damage)));
 }else{
  p.hp-=plantHit(s,p,r,c,damage);
  if(p.hp<=0)removePlant(s,r,c,p);
 }
}
export function cornPayload(spec,damage,random=Math.random){
 if(!['kernel','melon-kernel','corn-taco'].includes(spec.id))return null;
 const butter=random()<spec.butterChance;
 const cob=spec.id==='melon-kernel';
 return {kind:spec.id==='corn-taco'?(butter?'butter-roll':'corn-roll'):cob?(butter?'butter-cob':'corn-cob'):(butter?'butter':'corn-kernel'),
  damage:butter?spec.butterDamage:damage,
  butterStun:butter?spec.butterStun:0};
}
function shootSporeShroom(s,p,spec,row,col){
 const B=boardFor(s),centerX=B.x+(col+.5)*B.cw;
 const target=s.zombies.filter(z=>z.hp>0&&!z.dead&&!z.charmed&&!z.airborne&&!z.submerged&&!z.r31Soul&&z.row===row&&z.x>=centerX).sort((a,b)=>a.x-b.x)[0];
 if(!target||s.bullets.length>=600)return;
 const pos=pvz2Muzzle(p,B,row,col),duration=Math.max(.55,Math.min(2.4,Math.abs(target.x-pos.x)/290));
 s.bullets.push({x:pos.x,y:pos.y,originX:pos.x,originY:pos.y,row,icon:'spore-shroom',artPlantId:spec.id,visualKind:'spore-shroom-lob',sporeTarget:target.id,damage:spec.damage*r55DamageScale(p),life:duration+.5,speed:0,lob:true,lobElapsed:0,lobDuration:duration,lobHeight:Math.min(120,42+Math.abs(target.x-pos.x)*.12),lobTargetX:target.x,lobTargetY:target.y-35,hit:new Set(),torchCells:new Set()});
}
function spawnSporeAtDefeat(s,z,sourceId='spore-shroom'){
 const B=boardFor(s),r=z.row,c=Math.floor((z.x-B.x)/B.cw);
 if(r<0||r>=B.rows||c<0||c>=B.cols||z.nestOpened||z.airborne||z.submerged||z.r31Soul||['chicken','weasel','medusa','medusa-statue'].includes(z.type)||s.craters.some(q=>q.row===r&&q.col===c&&q.life>0)||s.graves?.some(g=>g.row===r&&g.col===c)||icyCell(s,r,c))return false;
 const prev=s.grid[r][c],spec=getPlant(sourceId==='small-spore-shroom'?'puff':'spore-shroom');
 if(prev&&(!getPlant(prev.id)?.platform||prev.cover>0))return false;
 if(!poolTerrain(s,r,spec,prev))return false;
 const q=createPlant(spec);if(sourceId==='spore-shroom')q.sporeSpawned=true;q.sleeping=false;
 if(prev)copyPlatform(q,prev);
 s.grid[r][c]=q;s.solved.add(q.id);particles(s,z.x,z.y-40,'#d98be5',20);return true;
}
// R92: use the existing super-cherry payload and impact path. These rounds
// are free 2D trajectories, not homing, not a row-only visual effect.
export function fireCherryEmperorRing(s,row,x,y){
 const spec=getPlant('super-cherry'),speed=325;
 for(let i=0;i<20;i++){
  const angle=i*Math.PI/10,dx=Math.cos(angle),dy=Math.sin(angle);
  s.bullets.push({x:x+dx*28,y:y-38+dy*28,originX:x,originY:y-38,row,angle,
   radialCherry:true,speed:dx*speed,vy:dy*speed,damage:spec.damage,icon:spec.icon,artPlantId:spec.id,
   splash:{...spec.splash},life:4.6,range:Infinity,through:false,hit:new Set(),torchCells:new Set()});
 }
}
function fumeTargets(s,row,x,range){
 return s.zombies.filter(z=>z.hp>0&&!z.dead&&!z.charmed&&!z.airborne&&!z.submerged&&!(z.type==='obsidian-imp'&&z.chargeLeft>0)&&z.row===row&&z.x>x+8&&z.x<=x+range);
}
function fireFume(s,p,spec,row,col){
 const B=boardFor(s),{x}=center(s,row,col),reach=spec.range*B.cw,targets=fumeTargets(s,row,x,reach);
 if(!targets.length)return;
 for(const z of targets)r29Hit(s,z,spec.damage*r55DamageScale(p)*(z.redHeat?(phoenixFlags(s)>=1?2.5:1.5):1));
 // Damage is instantaneous. These fixed-position spores are purely visual.
 const scale=B.rows===6?.8:.9;
 (s.r106Fumes??=[]).push({x:x+34*scale,x2:Math.min(x+reach,B.x+B.w+45),y:B.y+(row+.78)*B.ch-34*scale-(p.platform?8:0),life:.32,seed:(row*31+col*17+Math.round(s.t*100))%97});
 if(s.r106Fumes.length>80)s.r106Fumes.shift();
}
function shootFullLine(s,p,spec,row,col){
 const B=boardFor(s),height=B.ch*B.rows,count=Math.ceil(height/16),spacing=height/count;
 if(s.bullets.length+count>600)return false;
 const {x}=center(s,row,col),origin=x+35,volley=s.uid++;
 for(let i=0;i<count;i++){
  const y=B.y+(i+.5)*spacing,targetRow=Math.min(B.rows-1,Math.max(0,Math.floor((y-B.y)/B.ch)));
  const bullet={x:origin,y,originX:origin,originY:y,row:targetRow,damage:spec.damage*r55DamageScale(p),artPlantId:FULL_LINE_SHOOTER,life:4.6,speed:325,icon:'pea',range:Infinity,fullLineVolleyId:volley,fullLineSpacing:spacing,hit:new Set(),torchCells:new Set()};
  s.bullets.push(bullet);
  if(s.mode==='travel')launchUmbrella(s,bullet,row,col,B);
 }
 return true;
}
function emitElectricRing(s,p,r,c,count,delay=0){
 const B=boardFor(s),{x,y}=center(s,r,c),originX=x+24,originY=y-36;
 if(s.bullets.length+count>600)return false;
 for(let i=0;i<count;i++){const a=i*Math.PI*2/count,dx=Math.cos(a),dy=Math.sin(a);s.bullets.push({x:originX,y:originY,originX,originY,row:r,damage:20,life:6,speed:325*dx,vy:325*dy,icon:'electric-pea',artPlantId:'electric-pea',radialPea:true,electricRing:true,delay,through:true,hit:new Set(),torchCells:new Set()});}
 p.attackFx=.28;particles(s,x,y-35,'#a9edff',12);return true;
}
function shoot(s,p,spec,row,col,burstIndex=null,spread=0){
 if(spec.goldBall){
  if(s.bullets.length>=600)return;
  const {x,y}=center(s,row,col),bx=x+34,by=y-34;
  s.bullets.push({x:bx,y:by,originX:bx,originY:by,row,damage:10,life:6,speed:325,icon:'melon',artPlantId:GOLD_BALL_PITCHER,visualKind:'gold-ball',goldBall:true,goldBallRadius:1.1,hit:new Set(),torchCells:new Set()});return;
 }
 if(spec.longBoomerang){
  if(s.bullets.length>=600)return;
  const B=boardFor(s),{x,y}=center(s,row,col),bx=x+34,by=y-34,right=B.x+B.w;
  s.bullets.push({x:bx,y:by,originX:bx,originY:by,row,damage:spec.damage*r55DamageScale(p),life:2*Math.max(0,right-bx)/325+1,speed:325,icon:spec.icon,artPlantId:p.id,boomerang:true,longBoomerang:true,boomerangTurnX:right,boomerangOriginX:bx,boomerangReturn:false,through:true,hit:new Set(),torchCells:new Set(),...(spec.ultimateMelonDart?{ultimateMelonDart:true,melonScatterTimer:.2}:{})});return;
 }
 if(spec.id==='melon-dart'){
  if(s.bullets.length>=600)return;
  const B=boardFor(s),{x,y}=center(s,row,col),bx=x+34,by=y-34;
  s.bullets.push({x:bx,y:by,originX:bx,originY:by,row,damage:spec.damage*r55DamageScale(p),life:6,speed:325,icon:'boomerang-shooter',artPlantId:p.id,boomerang:true,boomerangTurnX:Math.min(bx+4.5*B.cw,B.x+B.w+70),boomerangOriginX:bx,boomerangReturn:false,boomerangHits:0,through:true,hit:new Set(),torchCells:new Set()});return;
 }
 if(spec.fullLine){shootFullLine(s,p,spec,row,col);return;}
 if(spec.mowerSuperGatling){
  if(s.bullets.length>=594)return;
  const {x,y}=center(s,row,col),bx=x+48,by=y-18;
  s.bullets.push({x:bx,y:by,originX:bx,originY:by,row,icon:'mower-super-gatling',artPlantId:spec.id,r110Kind:'mower',visualKind:'mower-projectile',mowerProjectile:true,damage:600,life:6,speed:420,through:true,hit:new Set(),torchCells:new Set()});
  return;
 }
 if(spec.sniper){
  if(s.bullets.length>=600)return;
  const {x,y}=center(s,row,col),alive=s.zombies.filter(z=>z.hp>0&&!z.dead&&!z.charmed&&(!spec.sniperGroundOnly||!z.airborne));
  const target=alive.filter(z=>z.x>=x-20).sort((a,b)=>a.x-b.x)[0]||alive.sort((a,b)=>b.x-a.x)[0];
  if(spec.sniperGroundOnly&&!target)return;
  s.bullets.push({x:x+42,y:y-44,originX:x+42,originY:y-44,row,damage:spec.damage,life:6,speed:900,
   icon:spec.icon,artPlantId:p.id,sniper:true,homing:true,antiAir:spec.sniperGroundOnly?false:!!spec.antiAir,
   freezeHit:spec.freezeHit||0,splash:spec.splash?{...spec.splash}:undefined,
   charmOnKill:!!spec.charmOnKill,r110Kind:spec.r110Kind,
   r52Target:target?.id,hit:new Set(),torchCells:new Set()});
  return;
 }
 if(spec.id===ICE_ELECTRIC||spec.id===SHATTER){const B=boardFor(s);launchR23(s,p,row,B.x+(col+.5)*B.cw+30,B.y+(row+.55)*B.ch-38);return;}
 if((spec.id==='fume'||spec.id==='long-fume')){fireFume(s,p,spec,row,col);return;}
 if(spec.r53Mode==='spore'||spec.r53Mode==='small-spore'){shootSporeShroom(s,p,spec,row,col);return;}
 if(spec.thunderShatter){
  const B=boardFor(s),muzzleX=center(s,row,col).x+54,muzzleY=center(s,row,col).y-42;
  const speed=325*Math.cos(spread),vy=325*Math.sin(spread);
  s.bullets.push({x:muzzleX,y:muzzleY,originX:muzzleX,originY:muzzleY,row,damage:100,life:6,speed,vy,icon:'thunder-god-shatter',artPlantId:'electric-pea',r23Kind:'thunder-shatter',through:true,hit:new Set(),torchCells:new Set()});return;
 }
 if(spec.windDart){
  const B=boardFor(s),{x,y}=center(s,row,col),bx=x+35,by=y-36;
  s.bullets.push({x:bx,y:by,originX:bx,originY:by,row,damage:spec.ultimateDartWave?spec.damage:0,life:45,speed:32.5,icon:spec.ultimateDartWave?'ultimate-dart-wave':'wind-dart',artPlantId:spec.id,windDart:true,through:true,antiAir:true,...(spec.ultimateDartWave?{ultimateDartWave:true,waveFirstRow:Math.max(0,row-spec.laneReach),waveLastRow:Math.min(B.rows-1,row+spec.laneReach)}:{}),hit:new Set(),torchCells:new Set()});
  if(battleLevel(s)?.map==='fog')s.fogClear=Math.max(s.fogClear||0,1);
  particles(s,bx,by,'#d9f3a1',7);return;
 }
 const travelDoom=s.mode==='travel'&&spec.id==='doom-gatling';const doomFlags=s.levelId===TRAVEL_ONE.id?s.flags:0;
 const {x,y}=center(s,row,col),count=burstIndex!==null?1:spec.shots||1;
 const reach=spec.laneReach??(spec.triple?1:0);
 const rows=Array.from({length:2*reach+1},(_,i)=>row-reach+i).filter(r=>r>=0&&r<boardFor(s).rows);
 const edge=spec.triple&&(row===0||row===boardFor(s).rows-1);
 if(edge&&spec.edgeCompensation==='extra-shot')rows.push(row);
 for(const targetRow of rows)for(let k=0;k<count;k++){
  const shot=travelDoom?travelDoomShot(p.shotsFired=(p.shotsFired||0)+1,doomFlags):null;
  const damage=shot?.damage??(spec.id==='travel-magic-cattail'?magicDamage(s):spec.damage)*(edge&&targetRow===row&&spec.edgeCompensation==='double-damage'?2:1);
  const origin=burstIndex!==null?x+47:x+35-(count>2?k%2*8:0);
  const target=spec.lob?s.zombies.filter(z=>z.hp>0&&!z.dead&&!z.charmed&&z.row===targetRow&&z.x>origin)
   .sort((a,b)=>a.x-b.x)[0]:null;
  const distance=target?Math.max(110,target.x-origin):BOARD.cw*4.5;
  const flightDuration=spec.lob?Math.max(.55,Math.min(2.4,distance/290)):0;
  const rolling=spec.id==='pea-nut'||spec.id===XC_NUT||spec.dageGatling==='nut';
  const launchY=y+(rolling?15:-24)+(targetRow-row)*boardFor(s).ch+(rolling?0:burstIndex!==null?0:(k-(count-1)/2)*12);
  const payload=cornPayload(spec,damage);
  const r54Muzzle=isPvz2(spec.id)?pvz2Muzzle(p,boardFor(s),row,col):null;
  s.bullets.push({...(r54Muzzle?{r54Dx:r54Muzzle.x-origin,r54Dy:r54Muzzle.y-launchY}:{}),x:origin,originX:origin,y:launchY,originY:launchY,row:targetRow,
   damage:(payload?.damage??damage)*r55DamageScale(p),artPlantId:spec.projectilePlantId||spec.id,...(spec.r110Kind?{r110Kind:spec.r110Kind}:{}),...(spec.r55SunHit?{r55SunHit:true,r29HitLimit:3}:{}),...((spec.r53Powered||spec.dageGatling==='shadow'&&shadowPowered(s,row,col))?{r53Powered:true}:{}),projectileKind:payload?.kind,selectedButterStun:payload?.butterStun||0,life:4.6,speed:spec.lob?distance/flightDuration:325,icon:spec.roundIcon||spec.icon,visualKind:spec.id==='blastlight-nut-shooter'?'blastlight':rolling?'rolling-nut':shot?(shot.large?'doom-large':'doom'):spec.id==='doom-gatling'?'doom':undefined,
   delay:0,...(spec.id==='travel-magic-cattail'?{magicSource:{row,col}}:{}),...(burstIndex!==null?gunLaunchOffset(p,burstIndex,boardFor(s),origin,launchY,x,y):{}),...r37Launch(p,boardFor(s),row,targetRow,burstIndex,k,origin,launchY,x,y),...r38Launch(p,boardFor(s),row,targetRow,k,origin,launchY,x,y),...r40Launch(p,boardFor(s),row,targetRow,burstIndex,k,origin,launchY,x,y),...r41Launch(p,boardFor(s),row,targetRow,burstIndex,k,origin,launchY,x,y),...r42Launch(p,boardFor(s),row,targetRow,burstIndex,k,origin,launchY,x,y),...r43Launch(p,boardFor(s),row,targetRow,burstIndex,k,origin,launchY,x,y),...r44Launch(p,boardFor(s),origin,launchY,x,y),...r45Launch(p,boardFor(s),origin,launchY,x,y),...r46Launch(p,boardFor(s),row,targetRow,origin,launchY,x,y),...r47Launch(p,boardFor(s),row,targetRow,origin,launchY,x,y),...r51CatLaunch(p,boardFor(s),row,origin,launchY,x,y),...r52Launch(p,boardFor(s),origin,launchY,x,y),
   through:!!(spec.pierce||spec.spray),...(spec.id==='travel-frost-gatling'?{iceTrait:frostTravelFlags(s),hitLimit:frostTravelFlags(s)>=1?Infinity:3}:{}),range:spec.range?spec.range*BOARD.cw:Infinity,
   freezeHit:spec.freezeHit||0,burn:spec.burn||0,spore:!!spec.spore,
   ...(spec.dageGatling?{dageGatling:spec.dageGatling,dageCharm:!!spec.dageCharm}:{}),
   hit:new Set(),torchCells:new Set(),splash:shot?shot.splash:spec.splash,lob:!!spec.lob,antiAir:!!spec.antiAir,
   bouncesLeft:spec.kelpBounce?1:spec.id==='corn-taco'?2:0,lobElapsed:0,lobDuration:flightDuration,lobHeight:spec.lob?Math.min(118,38+distance*.11):0,
   lobTargetX:target?.x??origin+distance,
   butterChance:payload?0:spec.butterChance||0,butterDamage:spec.butterDamage||0,butterStun:spec.butterStun||0,
   poison:spec.poison||0,charmChance:spec.charmChance||0,homing:!!spec.homing,kelpHit:!!spec.kelpHit,kelpLandHit:!!spec.landKelpSpike,kelpSplash:!!spec.kelpSplash,kelpBounce:!!spec.kelpBounce,garlicCactus:!!spec.garlicCactus,
   hitSun:spec.hitSunEvery?{owner:p,row,col,each:spec.hitSunEvery}:null});
  if(spec.dageCharm)s.bullets.at(-1).charmOnKill=true;
  if(spec.dageGatling&&spread&&spec.dageGatling!=='nut'){
   const bullet=s.bullets.at(-1);bullet.speed=325*Math.cos(spread);bullet.vy=325*Math.sin(spread);bullet.r68Directed=true;
  }
  if(s.mode==='travel'&&!spec.cherryBombShot&&spec.id!=='blastlight-nut-shooter')launchUmbrella(s,s.bullets.at(-1),row,col,boardFor(s));
 }
 if(spec.reboundShots){
  for(let k=0;k<spec.reboundShots;k++)s.bullets.push({x:x-32+k*13,y:y-24+k*7,row,damage:spec.damage,life:12,speed:-325,icon:spec.icon,artPlantId:spec.id,reboundLeft:true,hit:new Set(),torchCells:new Set(),originX:x,range:Infinity});
 }else if(spec.backShot)s.bullets.push({x:x-26,y:y-20,row,damage:20,life:3.8,speed:-280,icon:'pea',hit:new Set(),torchCells:new Set(),originX:x,range:Infinity});
}
// R2-68 超级机枪射手大招：倾泻的每发随机切换为普通/火/冰/蒜毒/魅惑五种豌豆，保留散乱方向。
function r68VaryBullet(b,angle=0,random=Math.random){
 const variants=[
  {icon:'pea',artPlantId:'super-gatling'},
  {icon:'fire-pea',artPlantId:'fire-peashooter',firePeaShot:true,burn:3},
  {icon:'ice-pea',artPlantId:'ice-pea',freezeHit:10},
  {icon:'pea',artPlantId:'garlic-pea',poison:5},
  {icon:'hypno-pea',artPlantId:'hypno-pea',charmOnKill:true}
 ];
 const v=variants[Math.floor(random()*variants.length)];
 const speed=325*Math.cos(angle),vy=325*Math.sin(angle);
 Object.assign(b,v,{speed,vy,r68Directed:true,through:!!v.pierce,noIgnite:!!v.poison,torchCells:new Set()});
}
function fireStars(s,p,spec,row,col){
 const {x,y}=center(s,row,col);
 const directions=[[-1,0],[0,-1],[0,1],[.76,-.65],[.76,.65]];
 if(spec.frontal)directions.push([1,0]);
 for(const [dx,dy] of directions){
  const speed=290;
  s.bullets.push({x:x+dx*18,y:y-28+dy*15,originX:x,originY:y-28,
   speed:speed*dx,vy:speed*dy,damage:spec.damage,life:5.8,icon:spec.icon,
   star:true,artPlantId:spec.id,freezeHit:spec.freezeHit||0,through:false,hit:new Set(),torchCells:new Set()});
 }
 particles(s,x,y-40,'#ffe589',4);
}
function createCrater(s,x,y,duration){
 if(s.mode==='travel'&&s.levelId==='travel-5'&&s.flags>=1)return;
 const col=Math.floor((x-BOARD.x)/BOARD.cw),row=Math.floor((y-BOARD.y)/boardFor(s).ch);
 if(row<0||row>=boardFor(s).rows||col<0||col>=boardFor(s).cols)return;
 s.craters=s.craters.filter(k=>k.row!==row||k.col!==col);
 s.craters.push({row,col,life:duration});
}
function charmZombie(s,z,keepType=false){
 if(leaderImmune(z))return;z.charmed=true;z.airborne=false;if(!keepType&&!waterRow(s,z.row))z.type=z.type==='bucket'||z.type==='cone'?z.type:'normal';
 z.frozen=0;z.slow=0;z.biting=0;
 particles(s,z.x,z.y-85,'#f1a0ff',24);
}
// Curse chains are resolved once per dead hostile; the queue is bounded by the current roster.
function calamityBlast(s,x,y,damage,radius){
 for(const z of s.zombies){if(z.charmed||z.hp<=0||z.dead||Math.hypot(z.x-x,(z.y-y)*1.22)>=radius*BOARD.cw)continue;
  if(z.hp/z.maxHp<=(z.calamity?.75:.5)){charmZombie(s,z,true);z.calamity=false;}
  else{z.calamity=true;z.hp-=damage;}
 }
 particles(s,x,y,'#c392ee',28);s.shake=12;
}
function zombieCanBeEaten(z){return !z.dead&&z.hp>0&&!z.charmed&&!leaderImmune(z);}
// R52 official subtypes. Use verified numeric skills; original animation
// timing, special SP variants, and exact source wave tables remain previews.
function updateR52Plant(s,p,r,c,dt){
 const B=boardFor(s),{x,y}=center(s,r,c),live=z=>z.hp>0&&!z.dead&&!z.charmed;
 if(p.id==='travel-nuclear-squash'){
  const target=s.zombies.filter(z=>live(z)&&z.row===r&&!z.airborne&&!z.submerged&&z.x>=x-2*B.cw&&z.x<=x+3*B.cw).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];
  if(!target){p.squashWindup=0;return true;}p.squashWindup+=dt;
  if(p.squashWindup>=.55-1e-8){r29Hit(s,target,3600);nuclear(s,target.x,y,B,(z,d)=>r29Hit(s,z,d),Math.max(0,(r52HasTrait(s,'核能射线')?10:7)-.25*p.age));if(!r52HasTrait(s,'可控核聚变'))createCrater(s,x,y,180);removePlant(s,r,c,p);}return true;
 }
 if(p.id==='travel-fire-emperor'){
  if(p.hp>p.maxHp)p.hp=Math.max(p.maxHp,p.hp*(1-.1*dt/3));
  if(p.emperorCharge>0){p.emperorTimer-=dt;if(p.emperorTimer<=1e-8){if(s.bullets.length>=600){p.emperorTimer=.05;return true;}const n=p.emperorCharge;let damage=0;for(let i=0;i<n;i++)damage+=600*Math.max(.1,Math.exp(-.3*i));const bx=x+B.cw;s.bullets.push({x:bx,y:y-22,originX:bx,row:r,icon:'fire-emperor-roll',visualKind:'fire-emperor-roll',damage,life:6,speed:325,charge:n,rollClock:0,hit:new Set(),torchCells:new Set()});p.emperorCharge=0;p.emperorTimer=0;notifyEmperorRelease(s,r,c,p.id);}}return true;
 }
 if(p.id==='travel-ice-pharos'){
  const targets=s.zombies.filter(z=>live(z)&&!z.submerged&&Math.abs(z.row-r)<=1).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y));
  if(targets.length)p.r52Aim=Math.min(6,(p.r52Aim||0)+dt);else p.r52Aim=0;
  p.fireTimer=Math.max(0,p.fireTimer-dt);if(p.fireTimer>1e-8||!targets.length)return true;
  p.r52Energy=Math.min(40,Math.max(0,p.r52Energy||0));if(p.r52Energy>=40)p.r52Focus=true;const focus=!!p.r52Focus;
  const damage=(80+20*Math.min(10,lightLevel(s,r,c,getPlant)))*(focus?6:1)*(r52HasTrait(s,'量子护盾')?(focus?4:1+3*p.r52Energy/40):1);
  for(const z of targets.slice(0,focus?1:6)){
   if(s.bullets.length>=600)break;
   if(!controlImmune(z)){z.slow=Math.max(z.slow||0,5);if(focus&&r52HasTrait(s,'高能射线'))z.frozen=Math.max(z.frozen||0,1);}
   r35Event(s,'beam',{x,y:y-52},{x:z.x,y:z.y-38},.25);
   s.bullets.push({x,y:y-52,originX:x,originY:y-52,row:r,icon:'ice-pea',artPlantId:p.id,r52Target:z.id,damage,speed:325,life:5,homing:true,antiAir:true,hit:new Set(),torchCells:new Set()});
  }
  p.r52Energy=focus?Math.max(0,p.r52Energy-2):Math.min(40,p.r52Energy+1);p.r52Focus=p.r52Energy===40||focus&&p.r52Energy>0;p.fireTimer=.5;p.attackFx=.24;return true;
 }
 return false;
}
function queueGiantLob(s,p,r,c,targetRow,targetX,targetY,kind,damage,delay=0,targetId=null){
 if(s.bullets.length>=600)return false;
 const {x,y}=center(s,r,c),sx=x+BOARD.cw*.5,sy=y-55,distance=Math.hypot(targetX-sx,targetY-sy);
 const duration=Math.max(.65,Math.min(2.2,distance/320));
 s.bullets.push({x:sx,y:sy,originX:sx,originY:sy,row:targetRow,lob:true,lobElapsed:0,lobDuration:duration,lobHeight:Math.min(180,80+distance*.09),lobTargetX:targetX,lobTargetY:targetY,damage,delay,life:4.6,speed:0,icon:kind==='giant-melon-shell'?'melon':'cabbage',visualKind:kind,artPlantId:p.id,giantTarget:targetId,hit:new Set(),torchCells:new Set(),antiAir:true});return true;
}
export function fireGiantCannon(s,row,col){
 const aim=s.giantAim,p=aim?.plant,B=boardFor(s);
 if(aim?.kind==='cob'){
  if(!p||p.hp<=0||s.grid[aim.row]?.[aim.col]!==p){s.giantAim=null;return false;}
  if(s.phase!=='playing'||s.paused||p.sleeping||p.id!=='cobcannon'||p.cannonTimer>1e-8||!Number.isInteger(row)||!Number.isInteger(col)||row<0||row>=B.rows||col<0||col>=B.cols||s.bullets.length>=600)return false;
  const from=center(s,aim.row,aim.col),to=center(s,row,col),spec=getPlant(p.id).cannon;
  const sx=from.x+30,sy=from.y-42,duration=Math.max(.7,Math.min(2,Math.abs(to.x-sx)/320));
  withPlantSource(s,p,()=>s.bullets.push({x:sx,y:sy,originX:sx,originY:sy,row,lob:true,lobElapsed:0,lobDuration:duration,lobHeight:120,lobTargetX:to.x,lobTargetY:to.y,damage:spec.damage,r23Radius:spec.radius,visualKind:'manual-cob',artPlantId:p.id,icon:'cobcannon',life:duration+1,speed:0,hit:new Set(),torchCells:new Set()}));
  p.cannonTimer=spec.interval;p.attackFx=.3;s.giantAim=null;message(s,'玉米加农炮 · 发射！');return true;
 }
 if(!aim||s.phase!=='playing'||s.paused||p.hp<=0||p.sleeping||p.giantReload>0||s.grid[aim.row]?.[aim.col]!==p||!Number.isInteger(row)||!Number.isInteger(col)||row<0||row>=B.rows||col<0||col>=B.cols||s.bullets.length>556)return false;
 for(let i=0;i<44;i++){
  const r=i<4?row:Math.max(0,Math.min(B.rows-1,row+Math.floor(Math.random()*3)-1));
  const c=i<4?col:Math.max(0,Math.min(B.cols-1,col+Math.floor(Math.random()*5)-2));
  const pos=center(s,r,c);queueGiantLob(s,p,aim.row,aim.col,r,pos.x,pos.y-30,'giant-melon-shell',200,i*.035);
 }
 p.giantReload=36;p.attackFx=.24;s.giantAim=null;message(s,'西瓜榴弹炮 · 44枚西瓜');return true;
}
function updateGiant(s,p,r,c,dt){
 const spec=giantSpec(p.id),B=boardFor(s),centerPos=center(s,r,c),x=centerPos.x+B.cw*.5,y=centerPos.y;
 const live=z=>!z.dead&&z.hp>0&&!z.charmed;
 if(p.hp<=0){removePlant(s,r,c,p);return;}
 if(p.cover<=0){p.giantArmor=false;p.pumpkinShell=false;p.cover=0;}
 p.giantReload=Math.max(0,(p.giantReload||0)-dt);p.fireTimer=Math.max(0,p.fireTimer-dt);
 if(p.id==='giant-melon-cannon'||p.id==='fortress-nut')return;
 if(p.id==='giant-chomper'){
  p.digestTimer=Math.max(0,p.digestTimer-dt);if(p.digestTimer>0)return;
  if(!s.zombies.some(z=>live(z)&&zombieCanBeEaten(z)&&z.row===r&&z.x>=x&&z.x<=x+2.22*B.cw))return;
  const victims=s.zombies.filter(z=>live(z)&&zombieCanBeEaten(z)&&z.row===r&&z.x>=x-B.cw*.5&&z.x<=x+3.07*B.cw);
  let hp=0;for(const z of victims){hp+=z.hp;z.hp=0;particles(s,z.x,z.y-38,'#a9db75',6);}p.digestTimer=8+3*Math.log(Math.max(1,hp));p.attackFx=.3;return;
 }
 if(p.id==='giant-spikerock'){
  p.giantSpikeTimers=(p.giantSpikeTimers||[0,0,0]).map(t=>Math.max(0,t-dt));if(p.fireTimer>0)return;
  const targets=s.zombies.filter(z=>live(z)&&!z.airborne&&!z.submerged),local=targets.filter(z=>z.row===r&&Math.abs(z.x-x)<B.cw);
  for(const z of local)r29Hit(s,z,120);
  const remote=targets.filter(z=>z.hp>0&&!local.includes(z)).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y));
  for(let i=0;i<3;i++){if(p.giantSpikeTimers[i]>0)continue;const z=remote.shift();if(!z)break;if(z.type==='zomboni'){z.hp=0;p.giantSpikeTimers[i]=30;}else r29Hit(s,z,120);r35Event(s,'beam',{x,y:y-12},{x:z.x,y:z.y-12},.2);}
  p.fireTimer=1;if(targets.length)p.attackFx=.24;return;
 }
 if(p.id==='giant-pea-turret'){
  const target=s.zombies.some(z=>live(z)&&z.row===r&&!z.airborne&&z.x>x+15);
  if(!target){p.giantVolley=0;p.fireTimer=0;return;}
  if(p.fireTimer>0)return;
  const count=p.giantVolley>=300?14:p.giantVolley>=100?10:7;
  if(s.bullets.length+count>600)return;
  for(let i=0;i<count;i++)s.bullets.push({x:x+32,y:y-25+(i%3-1)*13,originX:x+32,row:r,damage:20,life:4.6,speed:325,delay:i*.5/count,icon:'pea',artPlantId:p.id,hit:new Set(),torchCells:new Set()});
  p.giantVolley++;p.fireTimer=.5;p.attackFx=.24;return;
 }
 if(p.id==='giant-sea-shroom'){
  if(p.fireTimer>0)return;
  const foes=s.zombies.filter(z=>live(z)&&z.row===r&&!z.airborne&&z.x>=x-10).sort((a,b)=>a.x-b.x);
  if(!foes.length)return;
  const enemy=foes[0];if(enemy.x-x<=3.33*B.cw){r29Hit(s,enemy,100);if(!controlImmune(enemy))enemy.x+=B.cw*.55;particles(s,enemy.x,enemy.y-26,'#69c8cf',12);}
  if(s.bullets.length<=598)shoot(s,p,spec,r,c+1);
  p.fireTimer=1.5;p.attackFx=.24;return;
 }
 if(p.id==='giant-gloom'){
  if(p.fireTimer>0||!s.zombies.some(z=>live(z)&&(Math.hypot(z.x-x,(z.y-y)*1.22)<=2.22*B.cw||z.row===r&&z.x>=x)))return;
  for(const z of s.zombies)if(live(z)&&Math.hypot(z.x-x,(z.y-y)*1.22)<=2.22*B.cw)r29Hit(s,z,80);
  for(let i=0;i<8;i++)for(let j=0;j<4;j++){if(s.bullets.length>=600)break;const a=i*Math.PI/4;s.bullets.push({x:x+Math.cos(a)*20,y:y-32+Math.sin(a)*20,originX:x,originY:y-32,row:r,speed:290*Math.cos(a),vy:290*Math.sin(a),damage:20,life:4.6,delay:j*.09,icon:'puff',artPlantId:p.id,star:true,hit:new Set(),torchCells:new Set()});}
  p.fireTimer=1.9;p.attackFx=.24;return;
 }
 if(p.id==='giant-cabbage-mortar'){
  if(p.fireTimer>0)return;
  const targets=s.zombies.filter(z=>live(z)&&Math.abs(z.row-r)<=1&&z.x>=x);
  if(!targets.length)return;
  for(const z of targets)queueGiantLob(s,p,r,c,z.row,z.x,z.y-30,'giant-cabbage-shell',40,0,z.id);
  p.fireTimer=.75;p.attackFx=.24;
 }
}
function windBlow(s,seconds=2.5){for(const z of s.zombies)if(z.airborne&&z.hp>0&&!z.dead){z.hp=0;particles(s,z.x,z.y-108,'#baf1f6',22);}s.windLeft=Math.max(s.windLeft||0,seconds);if(battleLevel(s)?.map==='fog')s.fogClear=30;}
function updatePlant(s,p,r,c,dt,colonyTargets=null){
 const spec=getPlant(p.id),{x,y}=center(s,r,c);
 if(!spec)return;
 if(p.id===COLONY&&p.hp>0)growColony(p,dt);
 if(p.id===POT_EMPEROR&&!p.sleeping&&p.hp>0){p.age+=dt;p.hurtFx=Math.max(0,(p.hurtFx||0)-dt);p.attackFx=Math.max(0,(p.attackFx||0)-dt);p.sunTimer-=dt;while(p.sunTimer<=1e-8&&p.hp>0){p.sunTimer+=1;potEmperorProduce(s,p,r,c,false);}return;}
 if(p.sleeping){if(p.hp<=0)removePlant(s,r,c,p);return;}
 p.age+=dt;r55TickBuff(p,dt);
 if(spec.scaredy&&(isR43Art(p.id)||isMysteryPlant(p.id))){const afraid=r43Afraid(s,r,x,BOARD.cw);p.r43Crouch=Math.max(0,Math.min(1,(p.r43Crouch||0)+(afraid?1:-1)*dt*5));}
 if(s.mode==='travel'){updateMagneticShell(s,p,r,c,dt,boardFor(s),getPlant);updateTravelUmbrella(s,p,r,c,dt,boardFor(s));if(p.hp<=0){removePlant(s,r,c,p);return;}}
 if(p.id==='gravebuster'){
  if(p.age>=5-1e-8){s.graves=s.graves.filter(g=>g.row!==r||g.col!==c);s.grid[r][c]=null;particles(s,center(s,r,c).x,center(s,r,c).y,'#bca17c',16);}
  return;
 }
 p.attackFx=Math.max(0,(p.attackFx||0)-dt);
 p.hurtFx=Math.max(0,(p.hurtFx||0)-dt);
 if(MAGNETIC_IDS.includes(p.id)){
  if(p.hp<=0){removePlant(s,r,c,p);return;}
  const B=boardFor(s),doom=getPlant('doom').instant,magnet=getPlant('magnet').magnet;
  updateMagneticPlant(s,p,r,c,dt,B,{
   types:ZOMBIE_TYPES,range:magnet.range,interval:magnet.interval,armTime:getPlant('potato').mine.arm,
   blast:(bx,by)=>{boom(s,bx,by,doom.damage,doom.radius);s.screenFlash=Math.max(s.screenFlash,.5);},
   pull:(z,bx,by)=>{r35Event(s,'metal',{x:z.x,y:z.y-115},{x:bx,y:by-46},.45);particles(s,z.x,z.y-100,'#c0e0f0',18);},
   effect:(bx,by,color)=>{particles(s,bx,by-20,color,24);s.shake=8;},
   remove:()=>leavePumpkinShell(s,r,c,p)
  });return;
 }
 if(spec.temporaryPlant){
  if(p.hp<=0){removePlant(s,r,c,p);return;}
  if(spec.pureShield)return; // 金盾：纯挡伤害，无主动功能
  if(updateTemporary(s,p,r,x,y,dt,{getPlant,hit:r29Hit,addSun:temporarySun,width:boardFor(s).cw}))leavePumpkinShell(s,r,c,p);
  return;
 }
 if(isWindSun(p.id)){if(p.hp<=0){removePlant(s,r,c,p);return;}updateWindSun(s,p,r,c,dt,boardFor(s),()=>windBlow(s,.1));return;}
 if(spec.giant){updateGiant(s,p,r,c,dt);return;}
 if(p.id===COLONY){
  if(p.hp<=0){removePlant(s,r,c,p);return;}
  const puff=getPlant('puff');
  // One target lookup per tile, independent firing clocks, real projectiles.
  // No volley truncation: a colony retains every living member's shot.
  const target=colonyTargets?colonyHasTarget(colonyTargets,r,x+8,x+puff.range*BOARD.cw):s.zombies.some(z=>!z.dead&&z.hp>0&&!z.charmed&&!z.submerged&&!z.airborne&&z.row===r&&z.x>x+8&&z.x<x+puff.range*BOARD.cw);
  const interval=puff.interval*(p.boostLeft>0?.55:1),members=p.colonyMembers;
  let fired=0;
  // All 250 independent timers are still evaluated, with exactly the same
  // rounding and cooldown. Allocate the real shots after counting due clocks.
  for(let i=-1;i<members.length;i++){
   const m=i<0?p:members[i];m.fireTimer=Math.max(0,m.fireTimer-dt);
   if(target&&m.fireTimer<=1e-8){m.fireTimer=interval;fired++;}
  }
  if(fired){
   shoot(s,p,puff,r,c);const last=s.bullets.length-1,original=s.bullets[last];original.colonyRound=true;
   const template=compactColonyRound(original)||original;s.bullets[last]=template;
   for(let i=1;i<fired;i++)s.bullets.push(cloneColonyRound(template));
   p.attackFx=.24;
  }
  return;
 }
 if(isDensePuff(p.id)&&!spec.instant&&(p.id==='puff'||puffCount(p)>1)){
  if(p.hp<=0){removePlant(s,r,c,p);return;}
  if(!Array.isArray(p.denseExtras)||p.denseExtras.length!==puffCount(p)-1||p.stacks!==1)normalizePuffs(p);
  const members=puffMembers(p),B=boardFor(s),boost=p.boostLeft;
  const spent=[];
  for(let i=0;i<members.length;i++){
   const m=members[i];
   if(i){
    m.age+=dt;m.attackFx=Math.max(0,m.attackFx-dt);m.hurtFx=Math.max(0,m.hurtFx-dt);
    // The original combat modules read these tile properties, while their
    // action clocks live on the member. Never update armour/buffs twice.
    m.id=p.id;m.stacks=1;m.platform=p.platform;m.boostLeft=boost;
    m.r55MagnetLeft=p.r55MagnetLeft;m.r55MagnetStacks=p.r55MagnetStacks;
   }
   const start=s.bullets.length;
   if(updatePlantAction(s,m,spec,r,c,dt,x,y,true))spent.push(i);
   if(s.bullets.length>start){
    const g=puffGeometry(p,B,r,c,i);
    const y0=B.y+(r+.78)*B.ch-(p.platform?8:0),scale=members.length===1?1:puffBodyScale(p.id);
    for(let j=start;j<s.bullets.length;j++){
     const b=s.bullets[j];
     if(b.artPlantId!==p.id)continue;
     // Project each body's own ports using the same transform as paintPlant.
     if(b.visualLaunchX!=null&&b.visualLaunchY!=null){
      // Travel bursts interpolate from their individual ports to a common
      // collision lane. Preserve that lane and rescale only the visual offset.
      b.visualLaunchX=g.x+(b.x+b.visualLaunchX-x)*scale-b.x;
      b.visualLaunchY=g.y+(b.y+b.visualLaunchY-y0)*scale-b.y;
      continue;
     }
     const dx=b.r35X!=null?b.r35X-x:32*g.scale/scale;
     const dy=b.r35Y!=null?b.r35Y-y0:-31*g.scale/scale;
     b.x=b.originX=g.x+dx*scale;
     b.y=b.originY=g.y+dy*scale+(spec.shots>1&&!denseTravel(p.id)?(j-start-(spec.shots-1)/2)*9:0);
     b.visualLaunchX=0;b.visualLaunchY=0;
     if(b.r35X!=null){b.r35X=b.x;b.r35Y=b.y;}
    }
   }
  }
  for(let i=spent.length-1;i>=0;i--)if(!takePuff(p,spent[i]))leavePumpkinShell(s,r,c,p);
  return;
 }
 updatePlantAction(s,p,spec,r,c,dt,x,y,false);
}
// Run the original action (including travel traits, timed bursts, chewing,
// and mine triggers) once per body. A consumed member leaves its neighbours.
function updatePlantAction(s,p,spec,r,c,dt,x,y,denseMember){
 if([BEAM_MOONFLOWER,SUPER_MOONFLOWER,SUMMONER_MOONFLOWER,NIGHTCAP,SHADOW_SQUASH].includes(p.id)){
  if(updateShadowFamilyPlant(s,p,spec,r,c,dt,boardFor(s),{hit:(z,d)=>r29Hit(s,z,d),immune:controlImmune,message:t=>message(s,t),boom:(bx,by,d,rad)=>boom(s,bx,by,d,rad)}))return;
 }
 if(p.id===GARDENER_FLOWER){
  p.gardenTimer=(p.gardenTimer??10)-dt;
  if(p.gardenTimer>1e-8)return;
  p.gardenTimer+=10;
  const entries=p.gardenStorage||[];
  const pool=entries.length?entries.map(e=>e.id):gardenPool(s,getPlant,(mode,id)=>battleCanUse(s,id,true),[...SEEDS,...RECIPES]);
  if(!pool.length)return;
  const id=pool[Math.floor(Math.random()*pool.length)],price=costFor(id);
  if(!getPlant(id)||!battleCanUse(s,id,true))return;
  let target=-1;
  if(p.gardenMode==='external'){
   const B=boardFor(s),valid=cc=>!s.grid[r][cc]&&gardenPlantAt(s,r,cc,id,{preview:true});
   for(let cc=c+1;cc<B.cols;cc++)if(valid(cc)){target=cc;break;}
   if(target<0)for(let cc=c-1;cc>=0;cc--)if(valid(cc)){target=cc;break;}
   if(target<0){p.gardenMode='internal';message(s,'园丁花：前后无可种植位置，自动切回内部模式');}
  }
  if(s.sun<price){message(s,'园丁花：阳光不足，无法生成 '+getPlant(id).name);return;}
  if(p.gardenMode==='external'&&target>=0){
   if(!gardenPlantAt(s,r,target,id))return;
   s.sun-=price;p.attackFx=.24;message(s,'园丁花自动种植：'+getPlant(id).name);
  }else{
   s.sun-=price;s.gardenCards??={};s.gardenCards[id]=(s.gardenCards[id]||0)+1;
   p.attackFx=.2;message(s,'园丁花生成卡片：'+getPlant(id).name+'（已付阳光）');
  }
  return;
 }
 if(spec.magneticCharm){
  p.magnetTimer=(p.magnetTimer??3)-dt;
  if(p.magnetTimer<=1e-8){
   for(const z of s.zombies){if(!magneticTarget(z,ZOMBIE_TYPES)||z.charmed)continue;z.charmed=true;z.airborne=false;z.frozen=0;z.slow=0;z.biting=0;particles(s,z.x,z.y-85,'#f1a0ff',24);}
   p.magnetTimer+=3;p.attackFx=.3;
  }
  return;
 }
 if(spec.scaredyGatling){
  const B=boardFor(s),distance=s.zombies.filter(z=>z.hp>0&&!z.dead&&!z.charmed).reduce((best,z)=>Math.min(best,Math.hypot(z.x-x,(z.y-y)*1.22)),Infinity);
  const beingBittenFromBehind=s.zombies.some(z=>z.hp>0&&!z.dead&&!z.charmed&&z.eating&&z.row===r&&z.x<x&&z.x>x-B.cw*1.1);
  const mode=beingBittenFromBehind?'ultimate':scaredyGatlingMode(distance,B.cw);
  // A close-range trigger starts the same five-second brother-ultimate used by
  // Super Gatling: full HP, three random +/-5-degree pea shots every 0.04s.
  // Unlike Super Gatling, this branch deliberately never varies pea elements.
  if(p.brotherUltimateTimer>0||mode==='ultimate'){
   if(!(p.brotherUltimateTimer>0)){p.hp=p.maxHp;p.brotherUltimateTimer=spec.brotherUltimateDuration||5;p.brotherUltimateShotTimer=0;}
   p.brotherUltimateTimer=Math.max(0,p.brotherUltimateTimer-dt);
   p.brotherUltimateShotTimer=(p.brotherUltimateShotTimer||0)-dt;
   while(p.brotherUltimateTimer>0&&p.brotherUltimateShotTimer<=1e-8&&s.bullets.length<594){
    const angles=brotherUltimateAngles(spec);
    for(const angle of angles){if(s.bullets.length>=594)break;shoot(s,p,spec,r,c,0,angle);}
    p.brotherUltimateShotTimer+=spec.brotherUltimateGap||.04;p.attackFx=spec.brotherUltimateGap||.04;
   }
   return;
  }
  p.brotherUltimateShotTimer=0;p.fireTimer=(p.fireTimer??0)-dt;
  const interval=mode==='far'?1.5:mode==='mid'?1:.15,shots=mode==='far'?2:mode==='mid'?6:1;
  if(p.fireTimer<=1e-8&&s.bullets.length+shots<594){for(let i=0;i<shots;i++)shoot(s,p,{...spec,shots},r,c,i);p.fireTimer=interval;p.attackFx=.18;}
  return;
 }
 if(spec.ultimateDartWave){
  p.fireTimer-=dt;
  if(p.fireTimer<=1e-8&&s.bullets.length<600){shoot(s,p,spec,r,c);p.fireTimer+=spec.interval;p.attackFx=.32;}
  return;
 }
 if(spec.protectiveUmbrella){
  p.fireTimer-=dt;
  if(p.fireTimer<=1e-8&&s.bullets.length<600){const bx=x+26,by=y-52;s.bullets.push({x:bx,y:by,originX:bx,originY:by,row:r,damage:0,life:8,speed:325,icon:'protection-boomerang',artPlantId:p.id,protectionBoomerang:true,boomerang:true,boomerangTurnX:bx+4.5*BOARD.cw,boomerangOriginX:bx,boomerangReturn:false,boomerangHits:0,hit:new Set(),torchCells:new Set()});p.fireTimer=spec.interval;p.attackFx=.25;}
  return;
 }
 if(spec.fullLineWave){
  p.fullLineWaveTimer=(p.fullLineWaveTimer??spec.waveInterval)-dt;
  if(p.fullLineWaveTimer<=1e-8&&s.bullets.length<590){
   const B=boardFor(s);s.bullets.push({x:B.x-12,originX:B.x-12,y:B.y+B.h*.5,originY:B.y+B.h*.5,row:-1,damage:spec.waveDamage,life:B.w/180+1,speed:180,icon:'full-line-wave',artPlantId:spec.id,fullLineWave:true,fullLineWaveId:s.uid++,pulseTimer:0,pulse:.5,hit:new Set(),torchCells:new Set()});
   p.fullLineWaveTimer+=spec.waveInterval;p.attackFx=.32;
  }
  return;
 }
 if(p.id===NUCLEAR_NUT){
  p.nuclearAuraTimer=(p.nuclearAuraTimer??1)-dt;
  while(p.nuclearAuraTimer<=1e-8){p.nuclearAuraTimer+=1;
   const B=boardFor(s),left=B.x+(c-1)*B.cw,right=B.x+(c+2)*B.cw;
   for(const z of s.zombies)if(z.hp>0&&!z.dead&&!z.charmed&&Math.abs(z.row-r)<=1&&z.x>=left&&z.x<right)r29Hit(s,z,NUCLEAR_NUT_DPS);
  }
 }
 if(p.id===BLAST_EMPEROR){p.blastCooldown=Math.max(0,p.blastCooldown-dt);if(p.blastCooldown<1e-8)p.blastCooldown=0;if(p.blastClicks>0){p.blastSelectTimer=Math.max(0,p.blastSelectTimer-dt);if(p.blastSelectTimer<=1e-8)launchBlastEmperor(s,p,r,c);}}
 if(p.r48VacuumFx>0)p.r48VacuumFx=Math.max(0,p.r48VacuumFx-dt);
 if(p.r45MagnetFx>0)p.r45MagnetFx=Math.max(0,p.r45MagnetFx-dt);
 if((s.mode==='travel'||p.id===NIGHTCAP)&&updatePvz2Plant(s,p,spec,r,c,dt,boardFor(s),{hit:(z,d)=>r29Hit(s,z,d),sun:(sx,sy,a)=>addSun(s,sx,sy,a),immune:controlImmune,shoot:next=>shoot(s,p,next,r,c)}))return;
 if(s.mode==='travel'&&updateR55Plant(s,p,r,c,dt,boardFor(s),{hit:(z,d)=>r29Hit(s,z,d),heal:d=>classicHealing(s,d),immune:z=>controlImmune(z)||leaderImmune(z),terrain:(rr,type)=>zombieTerrain(s,rr,type),sun:(x,y,a)=>addSun(s,x,y,a),trait:n=>r55HasTrait(s,n),light:(rr,cc)=>lightLevel(s,rr,cc,getPlant),fx:(kind,x,y)=>r35Event(s,kind,{x,y},undefined,.35),link:(x,y,X,Y)=>r35Event(s,'metal',{x,y},{x:X,y:Y},.45)}))return;
 if(s.mode==='travel'&&updateR52Plant(s,p,r,c,dt))return;
 if(s.mode==='travel'&&updateR31Plant(s,p,r,c,dt,boardFor(s),(z,d)=>r29Hit(s,z,d),removePlant,controlImmune))return;
 if(s.mode==='travel'&&updateR30Plant(s,p,r,c,dt,boardFor(s),getPlant,(z,d)=>r29Hit(s,z,d)))return;
 if(s.mode==='travel'&&updateR29Plant(s,p,r,c,dt,boardFor(s),getPlant,(s,x,y,a)=>addSun(s,x,y,a),(z,d)=>r29Hit(s,z,d)))return;
 if(p.id==='imitation-solar-emperor'&&p.emperorCharge>0){p.emperorTimer=Math.max(0,p.emperorTimer-dt);if(p.emperorTimer<=1e-8&&s.bullets.length<600){const n=p.emperorCharge,bx=x+24,by=y-38;s.bullets.push({x:bx,y:by,originX:bx,originY:by,row:r,icon:'sun-blast',artPlantId:p.id,visualKind:'sun-blast',blastLevel:n,damage:0,life:6,speed:325,through:true,hit:new Set(),torchCells:new Set()});p.hp=Math.min(p.maxHp,p.hp+500*n);p.emperorCharge=0;p.emperorTimer=0;p.attackFx=.24;notifyEmperorRelease(s,r,c,p.id);}}
 const gatling=isClusterGun(spec.id)||denseTravel(spec.id)||spec.r96Gatling;
 if(s.mode==='travel'&&['travel-solar-emperor','blastlight-nut-shooter'].includes(p.id)&&p.emperorCharge>0){p.emperorTimer-=dt;if(p.emperorTimer<=0){const n=p.emperorCharge,damage=n===1?600:n===2?1200:1644;const bx=x+BOARD.cw;s.bullets.push({x:bx,y:y-22,originX:bx,row:r,icon:'solar-emperor-roll',visualKind:'solar-emperor-roll',damage,life:6,speed:325,charge:n,rollClock:0,hit:new Set(),torchCells:new Set()});p.emperorCharge=0;p.emperorTimer=0;notifyEmperorRelease(s,r,c,p.id);}}
 // Emit actual individual rounds from the plant's current cell, not four
 // simultaneous bullets or a pre-created projectile queue. Save scalar timers.
 if(gatling&&!spec.dageGatling&&spec.id!=='super-gatling'&&p.burstRemaining>0){
  p.burstTimer-=dt;
  while(p.burstRemaining>0&&p.burstTimer<=1e-8){
   shoot(s,p,spec,r,c,(spec.burstShots||4)-p.burstRemaining);if(spec.id!=='doom-gatling'||s.mode!=='travel')p.shotsFired=(p.shotsFired||0)+1;
   p.burstRemaining--;p.burstTimer+=GATLING_SHOT_GAP;p.attackFx=GATLING_SHOT_GAP;
   if(s.mode==='travel'&&spec.id==='doom-gatling'&&travelDoomInterval(p.shotsFired,s.levelId===TRAVEL_ONE.id?s.flags:0)>1.5)p.fireTimer=4.5+dt;
  }
  if(!p.burstRemaining)p.burstTimer=0;
 }
 p.boostLeft=Math.max(0,(p.boostLeft||0)-dt);
 if(spec.summonAlly){
  p.summonTimer-=dt;
  if(p.summonTimer<=0){
   const queen=s.mode==='travel'&&p.id==='travel-hypno-queen';const travelHypno=s.mode==='travel'&&p.id==='hypno-emperor';const type=queen?'cherry-newspaper':travelHypno?(Math.random()<.5?'garg':'cherry-newspaper'):spec.summonAlly.type||'normal';
   const start=Math.min(BOARD.x+boardFor(s).w-10,x+BOARD.cw*1.6);
   spawn(s,r,type,start);
   const ally=s.zombies[s.zombies.length-1];
   ally.charmed=true;ally.biting=0;ally.frozen=0;if((travelHypno||queen)&&type==='cherry-newspaper'){ally.hp-=ally.armor;ally.armor=0;ally.rageLeft=0;}
   particles(s,x,y-60,'#caa0f6',18);if(travelHypno||queen)p.attackFx=.24;
   p.summonTimer+=travelHypno&&s.levelId==='travel-4'&&s.flags>=1?10:spec.summonAlly.interval;
  }
 }
 // Passive element traits remain functional even on defense-only fusions.
 if(spec.freezeAura||spec.burnAura||spec.poisonAura){
  p.auraTimer=(p.auraTimer??0)-dt;
  if(p.auraTimer<=0){
   const radius=(spec.gloom?.range||1.25)*BOARD.cw;
   for(const z of s.zombies){
    if(z.hp<=0||z.charmed||Math.hypot(z.x-x,(z.row-r)*boardFor(s).ch)>radius)continue;
    if(spec.freezeAura&&!controlImmune(z))z.slow=Math.max(z.slow,spec.freezeAura);
    if(spec.burnAura)z.burn=Math.max(z.burn,spec.burnAura);
    if(spec.poisonAura)z.poison=Math.max(z.poison,spec.poisonAura);
   }
   p.auraTimer=.75;
  }
 }
 if(spec.windPulse){
  p.windTimer=(p.windTimer??spec.windPulse.interval)-dt;
  if(p.windTimer<=0){
   const airborne=s.zombies.filter(z=>z.hp>0&&!z.charmed&&z.airborne);
   for(const z of airborne){z.hp-=180;particles(s,z.x,z.y-95,'#c4eeed',6);}
   if(airborne.length)s.windLeft=.8;
   p.windTimer=spec.windPulse.interval;
  }
 }
 if(spec.gravePulse){
  p.graveTimer=(p.graveTimer??spec.gravePulse.interval)-dt;
  if(p.graveTimer<=0){
   const grave=s.graves.find(g=>Math.hypot((g.col-c)*BOARD.cw,(g.row-r)*boardFor(s).ch)<=spec.gravePulse.radius*BOARD.cw);
   if(grave){
    s.graves=s.graves.filter(g=>g!==grave);
    particles(s,BOARD.x+(grave.col+.5)*BOARD.cw,BOARD.y+(grave.row+.5)*boardFor(s).ch,'#bfaa82',16);
   }
   p.graveTimer=spec.gravePulse.interval;
  }
 }
 if(spec.coinVacuum){
  if(isR48Art(p.id)&&s.suns.length)p.r48VacuumFx=.32;
  for(let i=s.suns.length-1;i>=0;i--){const u=s.suns[i];s.sun+=u.amount;s.totalSuns+=u.amount;s.suns.splice(i,1);}
 }
 if(spec.growAfter&&p.age>spec.growAfter)p.grown=true;
 if(spec.tangleWaterMine){
  if(waterRow(s,r)){
   const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);
   if(victim){
    if(!leaderImmune(victim)){const before=victim.hp;victim.hp=0;victim.armor=0;markBodyNestOpened(victim);recordPlantDamage(s,victim,before);}
    boom(s,x,y,600,1.5);leavePumpkinShell(s,r,c,p);return;
   }
  }
  return;
 }
 if(spec.tangleLandMine){
  if(p.age>=((spec.mine?.arm)||9.5)){
   const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);
   if(victim){
    if(!leaderImmune(victim)){const before=victim.hp;victim.hp=0;victim.armor=0;markBodyNestOpened(victim);recordPlantDamage(s,victim,before);}
    boom(s,x,y,600,.74);leavePumpkinShell(s,r,c,p);return;
   }
  }
  return;
 }
 if(spec.waterSeedling){
  const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);
  if(victim){
   // A target directly on the seedling can already be behind its tip.
   const originX=Math.min(x+22,victim.x-8);
   for(let i=0;i<30&&s.bullets.length<600;i++){
    const originY=y-24+((i%6)-2.5)*5;
    s.bullets.push({x:originX,y:originY,originX,originY,row:r,damage:20,life:2.4,speed:325,icon:'pea',artPlantId:p.id,kelpHit:true,hit:new Set(),torchCells:new Set(),range:Infinity});
   }
   removePlant(s,r,c,p);p.attackFx=.5;particles(s,x,y-28,'#80d8ca',24);
  }
  return;
 }
 if(spec.kelpBurst){
  p.kelpBurstTimer=Math.max(0,(p.kelpBurstTimer??1)-dt);
  if(p.kelpBurstTimer<=1e-8){
   const targets=s.zombies.filter(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&waterRow(s,z.row)&&z.x>x&&z.x-x<=spec.kelpBurstRange*BOARD.cw);
   if(targets.length){
    const phase=p.kelpBurstPhase||0;
    for(const z of targets){
     const bonus=applyKelpStack(s,z,false,phase===0?1:0);
     leaderAwareDamage(s,z,spec.kelpBurstDamage||30);
     if(phase===1&&z.hp>0)leaderAwareDamage(s,z,5*(z.kelpValue||0));
     if(phase===2&&z.hp>0)z.x=Math.min(BOARD.x+boardFor(s).w+50,z.x+35);
     if(bonus>0&&z.hp>0)leaderAwareDamage(s,z,bonus);
     if(z.hp<=0)spawnKelpSeedling(s,z);
    }
    p.kelpBurstPhase=(phase+1)%3;p.kelpBurstTimer=1;p.attackFx=.24;particles(s,x,y-36,'#8ccee0',12);
   }else{p.kelpBurstPhase=0;p.kelpBurstTimer=.15;}
  }
  return;
 }
 if(spec.kelpSpike||spec.landKelpSpike){
  p.kelpSpikeTimer=Math.max(0,(p.kelpSpikeTimer??0)-dt);
  if(p.kelpSpikeTimer<=1e-8){
   const hits=s.zombies.filter(z=>z.hp>0&&!z.dead&&!z.charmed&&!z.airborne&&z.row===r&&Math.abs(z.x-x)<BOARD.cw*.52&&(!spec.kelpSpike||waterRow(s,z.row))&&(!spec.landKelpSpike||!waterRow(s,z.row)));
   for(const z of hits){
    const bonus=applyKelpStack(s,z,!!spec.landKelpSpike);
    leaderAwareDamage(s,z,spec.spike.damage);
    if(bonus>0&&z.hp>0)leaderAwareDamage(s,z,bonus);
    if(z.hp<=0)spawnKelpSeedling(s,z);
    if(spec.kelpSpike&&['zomboni','bobsled'].includes(z.type))p.hp=Math.max(1,p.hp-10);
    particles(s,z.x,z.y-14,'#8bc9b4',2);
   }
   if(hits.length){p.kelpSpikeTimer=spec.spike.interval;p.attackFx=.2;}
  }
  return;
 }
 if(spec.cactusKelp){
  p.cactusKelpTimer=Math.max(0,(p.cactusKelpTimer??10)-dt);
  if(p.cactusKelpTimer<=1e-8){
   const flyer=s.zombies.find(z=>z.hp>0&&!z.dead&&!z.charmed&&z.airborne&&z.row===r);
   if(flyer){
    const maxHp=flyer.maxHp,before=flyer.hp;flyer.hp=0;flyer.airborne=false;recordPlantDamage(s,flyer,before);markBodyNestOpened(flyer);
    const below=s.zombies.find(z=>z.hp>0&&!z.dead&&!z.charmed&&!z.airborne&&z.row===r&&Math.abs(z.x-flyer.x)<BOARD.cw*.55);
    if(below)leaderAwareDamage(s,below,maxHp);
    particles(s,flyer.x,flyer.y,'#74d8c7',18);
   }
   p.cactusKelpTimer=10;
  }
 }
 if(spec.squashKelp){
  if(p.hp<=0||p.kelpCharges<=0){removePlant(s,r,c,p);return;}
  p.kelpCooldown=Math.max(0,p.kelpCooldown-dt);
  if(!waterRow(s,r)){if(!spec.superKelp)return;}
  else if(p.kelpCooldown<=1e-8){
   const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&!leaderImmune(z)&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);
   if(victim){
    const hitX=victim.x,before=victim.hp;victim.hp=0;victim.armor=0;markBodyNestOpened(victim);recordPlantDamage(s,victim,before);
    for(const z of s.zombies)if(z!==victim&&!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&Math.abs(z.x-hitX)<=BOARD.cw*21/135)leaderAwareDamage(s,z,600);
    p.kelpCharges--;p.kelpCooldown=1;p.attackFx=.24;particles(s,hitX,y,'#73d9ce',14);
    if(!p.kelpCharges){removePlant(s,r,c,p);return;}
   }else if(!spec.superKelp)return;
  }else if(!spec.superKelp)return;
  if(!spec.superKelp)return;
 }
 if(spec.doomKelp||spec.spicyKelp){
  if(p.hp<=0){removePlant(s,r,c,p);return;}
  if(waterRow(s,r)){
   const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&!leaderImmune(z)&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);
   if(victim){const before=victim.hp;victim.hp=0;victim.armor=0;markBodyNestOpened(victim);recordPlantDamage(s,victim,before);particles(s,x,y,'#6b8a93',14);removePlant(s,r,c,p);}
  }
  return;
 }
 if(spec.tangle){
  const victim=s.zombies.find(z=>!z.charmed&&z.hp>0&&!leaderImmune(z)&&z.row===r&&Math.abs(z.x-x)<spec.tangle.range*BOARD.cw);
  if(victim){leaderAwareDamage(s,victim,spec.tangle.damage);leavePumpkinShell(s,r,c,p);particles(s,x,y,'#73d9ce',14);return;}
 }
 if(spec.kelpTorch||spec.cactusKelp)return;
 if(spec.gloom){
  p.gloomTimer=(p.gloomTimer??0)-dt;
  if(p.gloomTimer<=0){
   const targets=s.zombies.filter(z=>!z.charmed&&z.hp>0&&(p.id!=='travel-oblivion'||Math.abs(z.row-r)<=1)&&Math.hypot(z.x-x,(z.row-r)*boardFor(s).ch)<spec.gloom.range*BOARD.cw);
   if(targets.length){for(const z of targets){
    leaderAwareDamage(s,z,spec.gloom.damage);
    if(spec.freezeAura&&!controlImmune(z)){z.slow=Math.max(z.slow,spec.freezeAura);if(p.id==='travel-oblivion')applyFrostHit(z,{freezeHit:5});}
    if(spec.burnAura)z.burn=Math.max(z.burn,spec.burnAura);
    if(spec.poisonAura)z.poison=Math.max(z.poison,spec.poisonAura);
   }
   p.gloomTimer=spec.gloom.interval;p.attackFx=.24;particles(s,x,y-40,'#bba1e9',16);
   }else p.gloomTimer=.15;
  }
 }
 if(spec.cannon){
  if(p.id==='cobcannon')p.cannonTimer=Math.max(0,(p.cannonTimer||0)-dt);
  else{
   p.cannonTimer-=dt;
   if(p.cannonTimer<=0){
    const targets=s.zombies.filter(z=>!z.charmed&&z.hp>0);
    if(targets.length){
     const victim=targets.reduce((best,z)=>s.zombies.filter(other=>other.hp>0&&Math.hypot(other.x-z.x,(other.row-z.row)*boardFor(s).ch)<spec.cannon.radius*BOARD.cw).length>
      s.zombies.filter(other=>other.hp>0&&Math.hypot(other.x-best.x,(other.row-best.row)*boardFor(s).ch)<spec.cannon.radius*BOARD.cw).length?z:best,targets[0]);
     boom(s,victim.x,victim.y,spec.cannon.damage,spec.cannon.radius);
     p.cannonTimer=spec.cannon.interval;p.attackFx=.3;particles(s,victim.x,victim.y-40,'#ffd173',36);
    }else p.cannonTimer=.3;
   }
  }
 }
 if(spec.coinProduction){
  p.coinTimer-=dt;
  if(p.coinTimer<=0){
   const rarity=Math.random(),value=rarity<.04?100:rarity<.25?25:5;
   s.coins+=value;if(survivalLevel(s.levelId)?.branch!=='classic-guard')s.sun+=(value===100?50:value===25?15:5)*(survivalLevel(s.levelId)?.branch==='classic-curse'?4:1);
   particles(s,x,y-56,value===100?'#b5eaff':'#ffe578',12);
   p.coinTimer+=spec.coinProduction.interval;
  }
 }
 if(spec.magnet){
  p.magnetTimer-=dt;
  if(p.magnetTimer<=0){
   const z=s.zombies.find(z=>!z.charmed&&z.hp>0&&(z.armor>0||metalized(z))&&
     Math.hypot(z.x-x,(z.row-r)*boardFor(s).ch)<spec.magnet.range*BOARD.cw);
   if(z){
    if(isR48Art(p.id)){p.r45MagnetFx=.45;r35Event(s,'metal',{x:z.x,y:z.y-129},r48MagnetAnchor(p,boardFor(s),r,c),.45);}
    else if(isR45Art(p.id)||isR46Art(p.id)){p.r45MagnetFx=.45;const B=boardFor(s),scale=B.rows===6?.8:.9;const top=p.id==='v6-wall-magnet'?-94:p.id==='magnet-cabbage'?-87:p.id==='melon-magnet'?-84:-106;r35Event(s,'metal',{x:z.x,y:z.y-129},{x,y:y+.23*B.ch-(p.platform?8:0)+top*scale},.45);}
    if(!pullMetalized(z)){z.hp-=z.armor;z.armor=0;z.type='normal';}particles(s,z.x,z.y-129,'#c0e0f0',24);
    message(s,'磁力菇吸走了金属防具！',1.5);
    p.magnetTimer=spec.magnet.interval;
   }else p.magnetTimer=1;
  }
 }
 if(spec.proximityDoom){
  if(s.zombies.some(z=>!z.charmed&&z.hp>0&&z.row===r&&Math.abs(z.x-x)<BOARD.cw)){
   boom(s,x,y,spec.proximityDoom.damage,spec.proximityDoom.radius);
   leavePumpkinShell(s,r,c,p);return;
  }
 }
 if(spec.miniSquash){
  p.miniTimer-=dt;
  if(p.miniTimer<=0){
   const z=s.zombies.find(z=>!z.charmed&&z.hp>0&&z.row===r&&Math.abs(z.x-x)<spec.miniSquash.range*BOARD.cw);
   if(z){leaderAwareDamage(s,z,spec.miniSquash.damage);particles(s,z.x,z.y-30,'#b5ec7b',14);p.miniTimer=spec.miniSquash.interval;}
   else p.miniTimer=.3;
  }
 }
 if(spec.sun){
  p.sunTimer-=dt;
  if(p.sunTimer<=0){
   const amount=p.grown?25:spec.sun;
   const num=Math.max(1,Math.ceil(amount/25));
   for(let n=0;n<num;n++)addSun(s,x+(n-(num-1)/2)*24,y-45,amount<num*25?amount:25);
   if(p.id===BLAST_EMPEROR&&survivalLevel(s.levelId)?.branch!=='classic-guard')grantBlastEnergy(p,1);
   if(['solar-scared','solar-pumpkin','solar-spike','snow-sun','doom-sun','solar-magnet'].includes(p.id))p.attackFx=.24;
   p.sunTimer+=(spec.sunInterval||25)*(p.boostLeft>0?.7:1);
  }
 }
 if(spec.instant){
   p.instantTimer-=dt;
   if(p.instantTimer<=0){
     if(spec.instant.kind==='ice')for(const z of s.zombies){leaderAwareDamage(s,z,spec.instant.damage);if(!controlImmune(z)){z.frozen=Math.max(z.frozen||0,spec.instant.freeze);z.slow=Math.max(z.slow,spec.instant.chill);}}
     if(spec.instant.kind==='row'){
       const targets=s.zombies.filter(z=>z.row===r&&z.hp>0);
       rowFire(s,r,spec.instant.damage);
       // Verified for the base Jalapeno only; other row-fire fusions are not
       // automatically granted the same terrain and vehicle effects.
       if(p.id==='jalapeno'){
        s.iceTrails=(s.iceTrails||[]).filter(t=>t.row!==r);
        for(const z of s.zombies)if(z.row===r&&z.type==='zomboni'&&!z.charmed)z.hp=0;
       }
       if(spec.instant.sunOnHit)for(const z of targets)addSun(s,z.x,z.y-40,spec.instant.sunOnHit);
     }
     if(spec.instant.kind==='doom'||spec.instant.kind==='ice-doom'){
       for(let member=0;member<puffCount(p);member++)boom(s,x,y,spec.instant.damage,spec.instant.radius||3.7,3.7);
       if(spec.instant.kind==='ice-doom')for(const z of s.zombies){
        if(!controlImmune(z)){z.frozen=Math.max(z.frozen||0,spec.instant.freeze||4);z.slow=Math.max(z.slow,8);}
       }
       if(spec.instant.crater)createCrater(s,x,y,spec.instant.crater);
       s.screenFlash=1;s.shake=20;
     }
     if(spec.instant.kind==='calamity'){
       calamityBlast(s,x,y,spec.instant.damage,spec.instant.radius);
       // Registered ordinary giant is a temporary subset of the documented special summon.
       const n=s.levelId==='travel-5'&&s.flags>=2?3:1;
       for(let i=0;i<n;i++){spawn(s,Math.max(0,Math.min(boardFor(s).rows-1,r+i-((n-1)>>1))), 'garg',x+BOARD.cw);s.zombies.at(-1).charmed=true;}
       createCrater(s,x,y,spec.instant.crater);s.screenFlash=1;
     }
     if(spec.instant.kind==='wind'){
       windBlow(s);particles(s,x,y-40,'#aee9e7',26);
     }
     particles(s,x,y,'#b5eef7',24);leavePumpkinShell(s,r,c,p);return;
   }
 }
 if(spec.lightSquash){
  const level=lightLevel(s,r,c,getPlant),B=boardFor(s);
  const minX=level>=2?B.x:level===1?x-2*B.cw:x-.24*B.cw;
  const maxX=level>=2?B.x+B.w:level===1?x+2*B.cw:x+spec.squash.range*B.cw;
  const enemy=s.zombies.find(z=>z.hp>0&&!z.dead&&!z.charmed&&z.row===r&&z.x>=minX&&z.x<=maxX);
  if(enemy){
   p.squashWindup+=dt;
   if(p.squashWindup>.55){
    boom(s,enemy.x,y,1800+600*level,spec.squash.radius);
    if(level>0&&Math.random()<.02*(level+1))s.cooldowns[p.id]=0;
    leavePumpkinShell(s,r,c,p);return;
   }
  }else if(level>0){
   p.squashWindup+=dt;
   if(p.squashWindup>.55){s.cooldowns[p.id]=0;leavePumpkinShell(s,r,c,p);return;}
  }else p.squashWindup=0;
  return;
 }
 if(spec.squash){
   const enemy=s.zombies.find(z=>z.hp>0&&!z.dead&&!z.charmed&&z.row===r&&Math.abs(z.x-x)<spec.squash.range*BOARD.cw);
   if(enemy){p.squashWindup+=dt;if(p.squashWindup>.55){boom(s,enemy.x,y,spec.squash.damage,spec.squash.radius);
     if(p.id===SHADOW_SQUASH)shadowSquashAfterSlam(s,enemy.x,y,boardFor(s),{hit:(z,d)=>r29Hit(s,z,d),immune:controlImmune});
     if(p.id===CHERRY_EMPEROR)fireCherryEmperorRing(s,r,enemy.x,y);
     if(spec.sunOnExplode)addSun(s,x,y-38,spec.sunOnExplode);
     if(denseMember)return true;
     leavePumpkinShell(s,r,c,p);return;}}
   else p.squashWindup=0;
 }
 if(spec.id==='travel-steel-rock'){p.steelHeal=(p.steelHeal||0)+dt;if(p.steelHeal>=15-1e-8){p.steelHeal=Math.max(0,p.steelHeal-15);p.hp=Math.min(p.maxHp,p.hp+classicHealing(s,500));}}
 if(spec.spike){
   p.spikeTimer=(p.spikeTimer??0)-dt;
   if(p.spikeTimer<=0){const hits=s.zombies.filter(z=>z.hp>0&&z.row===r&&Math.abs(z.x-x)<BOARD.cw*.52&&(!(travelRock(p.id)||spec.sunOnSpike||spec.spikeCharge)||(!z.charmed&&!z.airborne)));
   for(const z of hits){const before=z.hp;leaderAwareDamage(s,z,p.id==='travel-steel-rock'?steelDamage(s,spec.spike.damage):spec.spike.damage);const actual=Math.max(0,before-Math.max(0,z.hp));if(actual>0&&spec.sunOnSpike)addSun(s,x,y-35,spec.sunOnSpike);if(spec.spikeCharge)p.spikeChargeTotal=(p.spikeChargeTotal||0)+actual;if(p.id==='travel-ice-rock'&&!controlImmune(z))applyFrostHit(z,{freezeHit:5});if(p.id==='travel-fire-rock')z.burn=Math.max(z.burn||0,4);particles(s,z.x,z.y-15,'#c6e36b',2);}
   if(hits.length){p.spikeTimer=spec.spike.interval;if(travelRock(p.id)||p.id==='solar-spike'||spec.spikeCharge)p.attackFx=.24;}
   if(spec.spikeCharge)while((p.spikeChargeTotal||0)>=spec.spikeCharge){p.spikeChargeTotal-=spec.spikeCharge;boom(s,x,y,spec.spikeBlast.damage,spec.spikeBlast.radius);p.attackFx=.5;}
   }
 }
 if(spec.explosion){
  p.fuseTimer-=dt;
  if(p.fuseTimer<=1e-8){
   boom(s,x,y,spec.explosion.damage,spec.explosion.radius);
   if(spec.explosion.sunOnHit){
    const within=s.zombies.filter(z=>Math.hypot(z.x-x,(z.y-y)*1.22)<spec.explosion.radius*BOARD.cw);
    for(const z of within)addSun(s,z.x,z.y-55,spec.explosion.sunOnHit);
   }
   leavePumpkinShell(s,r,c,p);return;
  }
 }
 if(spec.mine&&p.age>=spec.mine.arm){
  const enemy=s.zombies.find(z=>!z.dead&&z.row===r&&Math.abs(z.x-x)<43);
  if(enemy){
   boom(s,x,y,spec.mine.damage,spec.mine.radius);
   if(spec.mineRowFire)rowFire(s,r,getPlant('jalapeno').instant.damage);
   if(spec.mine.freeze){
    for(const z of s.zombies){
     if(z.hp>0&&!controlImmune(z)&&Math.hypot(z.x-x,(z.row-r)*boardFor(s).ch)<spec.mine.radius*BOARD.cw){
      z.frozen=Math.max(z.frozen||0,spec.mine.freeze);
      z.slow=Math.max(z.slow,8);
     }
    }
   }
   if(spec.sunOnExplode)addSun(s,x,y-40,spec.sunOnExplode);
   if(denseMember)return true;
   leavePumpkinShell(s,r,c,p);return;
  }
 }
 if(spec.chomp){
  p.digestTimer=Math.max(0,p.digestTimer-dt);
  if(p.digestTimer===0){
   const enemy=s.zombies.find(z=>zombieCanBeEaten(z)&&z.row===r&&z.x>=x-14&&z.x<x+spec.chomp.range*BOARD.cw);
   if(enemy){enemy.hp=0;p.digestTimer=spec.chomp.digest;p.attackFx=.3;if(spec.digestRoll)p.fireTimer=spec.interval+dt;
    if(p.id==='blastlight-chomper'){const a=plantSunAmount(s,50);s.sun+=a;creditPlantSun(s,a);}
    if(spec.sunOnChomp)addSun(s,x,y-40,spec.sunOnChomp);
    if(spec.onChompExplosion)boom(s,enemy.x,enemy.y,spec.onChompExplosion.damage,spec.onChompExplosion.radius);
    particles(s,enemy.x,enemy.y-30,'#a6d95d',12);
   }
  }
 }
 if(spec.digestRoll){
  if(p.digestTimer>0){p.fireTimer-=dt;
   if(p.fireTimer<=1e-8){s.bullets.push({x:x+35,y:y-12,row:r,damage:spec.damage,life:6,speed:325,icon:'corpse-roll',projectileKind:'corpse-roll',through:true,hit:new Set(),torchCells:new Set()});p.fireTimer+=spec.interval;p.attackFx=.24;}
  }
  return;
 }
 if(spec.dageGatling==='fume'&&(p.burstRemaining>0||p.brotherUltimateTimer>0)){
  const B=boardFor(s),powered=p.brotherUltimateTimer>0;
  p.dageFumeClock=(p.dageFumeClock||0)+dt;
  const pulses=Math.floor((p.dageFumeClock+1e-8)/.02);p.dageFumeClock-=pulses*.02;
  if(pulses){
   const factor=Math.pow(powered?1.04:1.01,pulses);
   for(const b of s.bullets)if(b.row===r&&b.x>x+8&&b.speed>0&&!b.hostile&&!b.lob&&!b.star&&!b.homing&&!b.radialPea&&!b.vy&&!b.projectileKind&&!b.windDart&&!b.fullLineWave&&!b.boomerang&&!b.fullLineVolleyId&&b.visualKind!=='rolling-nut'&&['pea','ice','fire','charm','poison','cherry','kelp','electric'].includes(torchBulletKind(b))){
    b.damage*=factor;b.speed+=pulses*2;
   }
  }
  if((p.dageFumeFx||0)<=s.t){
   const scale=B.rows===6?.8:.9;
   (s.r106Fumes??=[]).push({x:x+34*scale,x2:B.x+B.w+45,y:B.y+(r+.78)*B.ch-34*scale-(p.platform?8:0),life:.32,seed:(r*31+c*17+Math.round(s.t*100))%97});
   p.dageFumeFx=s.t+.24;
  }
 }else if(spec.dageGatling==='fume'){p.dageFumeClock=0;}
 if(spec.thunderShatter||spec.brotherUltimate){
  // 超级机枪射手特性：大招期间以更密间隔倾泻弹幕，直到计时结束。
  if(p.brotherUltimateTimer>0){
   p.brotherUltimateTimer=Math.max(0,p.brotherUltimateTimer-dt);
   if(p.brotherUltimateTimer<=0){p.brotherUltimateTimer=0;p.brotherUltimateShotTimer=0;p.fireTimer=spec.interval;}
   if(spec.dageGatling==='shadow'){
    p.shadowUltimateClock=(p.shadowUltimateClock||0)-dt;
    if(p.shadowUltimateClock<=1e-8&&s.bullets.length<500){
     const bx=x+40,by=y-35;
     for(let i=0;i<36&&s.bullets.length<594;i++){
      const a=i*Math.PI*2/36;
      s.bullets.push({x:bx,y:by,originX:bx,originY:by,row:r,damage:30,life:1.15,speed:520*Math.cos(a),vy:520*Math.sin(a),icon:'shadow-pea',artPlantId:'shadow-pea',r110Kind:'shadow',radialPea:true,through:true,angle:a,hit:new Set(),torchCells:new Set()});
     }
     p.shadowUltimateClock=.2;p.attackFx=.2;
    }
    if(p.brotherUltimateTimer<=0){p.shadowUltimateClock=0;p.brotherUltimateShotTimer=0;p.fireTimer=spec.interval;}
    return;
   }
   // The nut variant replaces the generic pea barrage with one six-ball bowling volley.
   // Every ball owns its hit set; delayed launch keeps the six separate and visible.
   if(spec.mowerSuperGatling){
    if(p.brotherUltimateTimer>0&&!p.mowerUltimateFired){
     p.mowerUltimateFired=true;const bx=x+50,by=y-22;
     for(let i=0;i<6;i++)s.bullets.push({x:bx,y:by+(i-2.5)*5,originX:bx,originY:by+(i-2.5)*5,row:r,icon:'mower-super-gatling',artPlantId:spec.id,r110Kind:'mower',visualKind:'mower-projectile',mowerProjectile:true,damage:600,speed:420,life:6,through:true,hit:new Set(),torchCells:new Set()});
     p.attackFx=.4;
    }
    if(p.brotherUltimateTimer<=0){p.mowerUltimateFired=false;p.brotherUltimateShotTimer=0;p.fireTimer=spec.interval;}
    return;
   }
   if(spec.dageBowling){
    if(p.brotherUltimateTimer>0&&!p.dageNutUltimateFired){
     p.dageNutUltimateFired=true;const bx=x+47,by=y+15;
     for(let i=0;i<6;i++)s.bullets.push({x:bx,y:by,originX:bx,originY:by,row:r,
      icon:'pea-wall',visualKind:'dage-giant-nut',artPlantId:spec.id,damage:spec.damage*20,
      speed:325,life:6,delay:i*.28,through:true,hit:new Set(),torchCells:new Set()});
     p.attackFx=.24;
    }
    if(p.brotherUltimateTimer<=0)p.dageNutUltimateFired=false;
    return;
   }
   const gap=spec.brotherUltimateGap||GATLING_SHOT_GAP;
   p.brotherUltimateShotTimer=(p.brotherUltimateShotTimer||0)-dt;
   while(p.brotherUltimateTimer>0&&p.brotherUltimateShotTimer<=1e-8&&s.bullets.length<594){
    // 超级机枪射手倾泻：每批多发，每发独立随机角度（±5°），散乱无规律。
    const first=s.bullets.length;
    const angles=brotherUltimateAngles(spec);
    for(const angle of angles){if(s.bullets.length>=594)break;shoot(s,p,spec,r,c,0,angle);}
    // 超级机枪射手：倾泻的每发随机切换属性并保留散乱方向（雷神碎冰无此标记，保持原样）。
    if(spec.brotherUltimateVariety)for(let k=first;k<s.bullets.length;k++)r68VaryBullet(s.bullets[k],angles[k-first]);
    p.brotherUltimateShotTimer+=gap;p.attackFx=gap;
   }
   return;
  }
  if(p.burstRemaining>0){if(spec.dageGatling||spec.id==='super-gatling')p.fireTimer-=dt;p.burstTimer=(p.burstTimer||GATLING_SHOT_GAP)-dt;while(p.burstRemaining>0&&p.burstTimer<=1e-8){shoot(s,p,spec,r,c,(spec.burstShots??spec.shots??1)-p.burstRemaining);p.burstRemaining--;p.burstTimer+=GATLING_SHOT_GAP;p.attackFx=GATLING_SHOT_GAP;}if(!p.burstRemaining)p.burstTimer=0;return;}
  p.fireTimer-=dt;
  const target=spec.sniper
   ?s.zombies.some(z=>!z.dead&&z.hp>0&&!z.charmed&&!z.submerged&&(!spec.sniperGroundOnly||!z.airborne)&&z.x>x+8)
   :s.zombies.some(z=>!z.dead&&z.hp>0&&!z.charmed&&!z.airborne&&!z.submerged&&(z.row===r||spec.dageGatling==='three'&&Math.abs(z.row-r)<=1||spec.dageGatling==='five'&&Math.abs(z.row-r)<=2)&&z.x>x+8);
  if(p.fireTimer<=1e-8&&target&&s.bullets.length<594){
   if(brotherUltimateRoll(spec)){p.hp=p.maxHp;if(spec.dageBowling)p.dageNutUltimateFired=false;p.brotherUltimateTimer=spec.brotherUltimateDuration||5;p.brotherUltimateShotTimer=0;p.fireTimer=spec.interval;p.attackFx=.24;return;}
   shoot(s,p,spec,r,c,0);p.burstRemaining=Math.max(0,(spec.burstShots??spec.shots??1)-1);p.burstTimer=GATLING_SHOT_GAP;p.fireTimer=spec.interval;p.attackFx=GATLING_SHOT_GAP;
  }
  return;
 }
 if(spec.damage||spec.splash||spec.mowerSuperGatling){
  p.fireTimer-=dt;
  if(p.fireTimer<=(denseMember?1e-8:0)&&!(p.burstRemaining>0)&&(!denseMember||s.bullets.length<600)){
   const afraid=spec.scaredy&&r43Afraid(s,r,x,BOARD.cw);
   const target=spec.fullLine
    ? s.zombies.some(z=>!z.dead&&z.hp>0&&!z.charmed&&!z.airborne&&!z.submerged&&z.x>x+8)
    : (spec.id==='fume'||spec.id==='long-fume')?fumeTargets(s,r,x,spec.range*boardFor(s).cw).length>0:spec.star||spec.homing||spec.sniper
    ? s.zombies.some(z=>z.hp>0&&!z.charmed&&(!spec.sniperGroundOnly||!z.airborne))
    : s.zombies.some(z=>!z.dead&&!z.charmed&&(!denseMember||(z.hp>0&&!z.submerged))&&
      Math.abs(z.row-r)<=(spec.laneReach??(spec.triple?1:0))&&
      (z.x>x+8||spec.backShot&&z.x<x)&&
      (!spec.range||z.x<x+spec.range*BOARD.cw)&&(!z.airborne||spec.antiAir));
   if(!afraid&&(target||(s.mode==='travel'&&spec.lob&&umbrellaTarget(s,r,c,boardFor(s))))){
    if(gatling){
     shoot(s,p,spec,r,c,0);if(spec.id!=='doom-gatling'||s.mode!=='travel')p.shotsFired=(p.shotsFired||0)+1;
     p.burstRemaining=Math.max(0,(spec.burstShots||4)-1);p.burstTimer=GATLING_SHOT_GAP;p.attackFx=GATLING_SHOT_GAP;
     p.fireTimer=s.mode==='travel'&&spec.id==='doom-gatling'?travelDoomInterval(p.shotsFired,s.levelId===TRAVEL_ONE.id?s.flags:0):isClusterGun(spec.id)?1.5:(spec.interval||1.5);
    }else{
     if(spec.star)fireStars(s,p,spec,r,c);else shoot(s,p,spec,r,c);
     p.attackFx=.24;p.fireTimer=spec.id===SHATTER?3:(spec.interval||1.5)*(spec.accelerateNear?.7:1)*(p.boostLeft>0?.55:1);
    }
   }else p.fireTimer=0;
  }
 }
}
// The community reference confirms the 1/3 baseline and population decay,
// but not its exact curve. Use equal sharing among secondary targets for now.
export function cornMelonSplash(s,b,x,y,primary=null){
 const victims=s.zombies.filter(z=>z!==primary&&!z.dead&&z.hp>0&&!z.charmed&&!z.airborne&&Math.hypot(z.x-x,(z.y-y)*1.22)<=1.11*BOARD.cw);
 const duration=Math.max(.5,4/Math.max(1,victims.length));
 for(const z of victims){
  const damage=b.damage/3/Math.max(1,victims.length);
  leaderAwareDamage(s,z,damage);z.hitFx=.26;
  if(b.projectileKind==='butter-cob'&&!controlImmune(z)){
   if(duration>=(z.butter||0)){z.butter=duration;z.butterSilent=duration===.5;}
  }
 }
 particles(s,x,y,'#e4ba45',12);
}
// No.056/057: two additional rightward bounces, at most 1.11 cells per hop.
export function bounceCornRoll(s,b,from){
 if(!b.kelpBounce&&!['corn-roll','butter-roll'].includes(b.projectileKind)||!(b.bouncesLeft>0))return false;
 const radius=1.11*BOARD.cw;
 const target=s.zombies.filter(z=>z.hp>0&&!z.dead&&!z.charmed&&!z.airborne&&z.row===from.row&&!b.hit.has(z.id)&&z.x>from.x&&z.x-from.x<=radius).sort((a,z)=>a.x-z.x)[0];
 if(!target)return false;
 const distance=target.x-from.x;
 b.bouncesLeft--;b.bounceStartX=from.x;
 b.x=b.originX=from.x;b.y=b.originY=BOARD.y+(from.row+.55)*boardFor(s).ch-24;
 b.lobTargetX=target.x;b.lobElapsed=0;b.lobDuration=Math.max(.28,Math.min(.65,distance/220));
 b.lobHeight=30+distance*.18;b.speed=distance/b.lobDuration;b.life=Math.max(b.life,b.lobDuration+.1);
 return true;
}
function absorbShot(s,row,col,p){const {x,y}=center(s,row,col);p.absorbedShots=(p.absorbedShots||0)+1;if(!redirectTempShieldDamage(s,p,row,col,200)){const dealt=windDamage(s,row,col,200);p.hp-=dealt;creditBloodLoss(s,p,dealt);}addSun(s,x,y-35,25);p.hurtFx=.26;if(p.hp<=0||p.absorbedShots>=6)removePlant(s,row,col,p);}
// Cherry splash prevention is a property of the nut lineage, not HP.
function nutLineage(id,depth=0){
 if(id==='wall'||id==='tallnut')return true;
 return depth<12&&(getPlant(id)?.inputs||[]).some(part=>nutLineage(part,depth+1));
}
function cherryImpact(s,r,c,damage,splash=false){
 const p=s.grid[r]?.[c];if(!p||p.hp<=0)return;
 if(p.giantArmor&&p.cover>0){p.cover=Math.min(12000,p.cover+200);return;}
 if(p.id==='v6-cherry-pumpkin'){healRecent(s,p,200);return;}
 if((p.id===BLAST_EMPEROR||getPlant(p.id)?.doomKelp||getPlant(p.id)?.spicyKelp||getPlant(p.id)?.squashKelp)&&(splash||!(p.cover>0)))return;
 if(getPlant(p.id)?.explosionImmune&&(splash||!(p.cover>0))){healRecent(s,p,classicHealing(s,200));return;}
 damagePlantFromSpecial(s,r,c,omni(p)?damage*.5:damage,splash&&!omni(p));
}
function r29Hit(s,z,damage){if(z.hp<=0||z.charmed||z.dead)return;const before=z.hp;damage=leaderDamage(s,z,damage*sourceDamageScale(s));z.hitFx=.26;if(ZOMBIE_TYPES[z.type]?.nextForm&&z.armor>0){const n=Math.min(z.armor,damage);z.armor-=n;z.hp-=n;if(z.armor<=0){z.nestOpened=true;z.hp=0;}}else{z.hp-=damage;z.armor=Math.max(0,(z.armor||0)-damage);}markBodyNestOpened(z);recordPlantDamage(s,z,before);}
function emitProtectionRing(s,p,r,c){
 const B=boardFor(s),{x,y}=center(s,r,c),originX=x,originY=y-54;
 if(s.bullets.length+20>600)return;
 for(let i=0;i<20;i++){const a=i*Math.PI/10;s.bullets.push({x:originX,y:originY,originX,originY,row:r,speed:300*Math.cos(a),vy:300*Math.sin(a),damage:0,life:3.8,icon:'protection-boomerang',artPlantId:'boomerang-umbrella',protectionRay:true,hit:new Set(),torchCells:new Set()});}
 p.protectionBurstFx=.45;p.attackFx=.32;particles(s,x,y-54,'#d8f5a0',18);
}
function movingProtectionCovers(s,row,col,B){
 const x=B.x+(col+.5)*B.cw,y=B.y+(row+.55)*B.ch;
 return s.bullets.some(b=>(b.protectionBoomerang||b.protectionRay)&&b.life>0&&row>b.row&&Math.abs(b.x-x)<=B.cw*.58&&b.y<y);
}
function nearbyUmbrella(s,row,col){
 for(let rr=Math.max(0,row-1);rr<=Math.min(s.grid.length-1,row+1);rr++)for(let cc=Math.max(0,col-1);cc<=Math.min((s.grid[rr]||[]).length-1,col+1);cc++){
  const p=s.grid[rr]?.[cc],spec=p&&getPlant(p.id);if(p&&p.hp>0&&(p.id==='boomerang-umbrella'||spec?.protectiveUmbrella||spec?.umbrella&&p.id==='umbrella'))return {p,row:rr,col:cc,burst:p.id==='boomerang-umbrella'||!!spec?.protectiveUmbrella};
 }
 return null;
}
function advanceHostilePea(s,b,dt){
 const oldX=b.x;b.x+=b.speed*dt;b.life-=dt;
 if(b.life<=0)return;
 if(s.mode==='travel'&&lightBlock(s,b,oldX,boardFor(s)))return;
 // Scan right-to-left: the first body intersected takes the hit. Low bodies
 // are ignored unless a protective shell covers them. No friendly hits.
 for(let c=boardFor(s).cols-1;c>=0;c--){
  const p=s.grid[b.row]?.[c],spec=p&&getPlant(p.id);
  if(!p||p.hp<=0||(!p.cover&&(spec?.low||spec?.spike)))continue;
  const x=center(s,b.row,c).x;
  if(oldX<x-24||b.x>x+24)continue;
  if(movingProtectionCovers(s,b.row,c,boardFor(s))){b.life=-1;particles(s,x,b.y,'#d8f5a0',7);return;}
  const guard=nearbyUmbrella(s,b.row,c);if(guard){b.life=-1;if(guard.burst)emitProtectionRing(s,guard.p,guard.row,guard.col);particles(s,x,b.y,'#d8f5a0',8);return;}
  if(spec?.absorbsShots){absorbShot(s,b.row,c,p);b.life=-1;break;}
  if(s.mode==='travel'&&p.id==='travel-ruby-umbrella'){const cherry=!!b.cherry;b.hostile=false;b.cherry=false;b.speed=Math.abs(b.speed||325);b.x=x+28;b.originX=b.x;b.hit=new Set();b.torchCells=new Set();b.icon=cherry?'super-cherry':'pea';b.damage=Math.max(1,b.damage);if(cherry){b.splash={damage:b.damage,radius:1};damagePlantFromSpecial(s,b.row,c,200);}p.attackFx=.32;s.coins+=50;r35Event(s,'shield',{x,y:b.y},undefined,.3);return;}
  if(b.cherry){
   // Snapshot the contacted layer BEFORE damage; breaking the shell cannot generate splash.
   // Preview has no difficulty selector; use the documented <=4 nut behavior.
   const blocks=(p.pumpkinShell&&p.cover>0)||spec?.pumpkin||nutLineage(p.id);
   cherryImpact(s,b.row,c,b.damage);
   if(!blocks){
    for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1]])cherryImpact(s,b.row+dr,c+dc,b.damage,true);
    for(const z of s.zombies)if(z.charmed&&z.hp>0&&Math.hypot(z.x-x,z.y-center(s,b.row,c).y)<=BOARD.cw){z.hp-=300;z.hitFx=.26;}
    particles(s,x,b.y,'#ff8867',16);
   }
  }else damagePlantFromSpecial(s,b.row,c,b.damage);
  b.life=-1;
  particles(s,x,b.y,b.cherry?'#ef6261':'#b9e98a',4);break;
 }
}
// Long boomerangs sweep each travelled segment, including an exact reflection
// at the right edge. The hit ledger is reset only when the return leg starts.
// Both melon dart families share these immutable, exact 18-degree velocity vectors.
const MELON_RING_VELOCITIES=Object.freeze(Array.from({length:20},(_,i)=>{const a=i*Math.PI/10;return Object.freeze([325*Math.cos(a),325*Math.sin(a)]);}));
function advanceLongBoomerang(s,b,dt,lanes){
 let remaining=dt;
 const speed=325,targets=lanes[b.row]||[];
 while(remaining>1e-8&&b.life>0){
  const direction=b.boomerangReturn?-1:1,end=b.boomerangReturn?b.boomerangOriginX:b.boomerangTurnX;
  const toEnd=Math.max(0,(end-b.x)*direction/speed);
  const toScatter=b.ultimateMelonDart?Math.max(0,b.melonScatterTimer??.2):Infinity;
  const elapsed=Math.min(remaining,toEnd,toScatter,b.life),start=b.x;
  b.x+=direction*speed*elapsed;remaining-=elapsed;b.life-=elapsed;
  if(elapsed>0){
   const left=Math.min(start,b.x)-22,right=Math.max(start,b.x)+22;
   for(const z of targets){
    if(z.dead||z.hp<=0||z.charmed||z.airborne||z.submerged||z.type==='obsidian-imp'&&z.chargeLeft>0||b.hit.has(z.id)||z.x<left||z.x>right||Math.abs(z.y-b.y)>=58)continue;
    b.hit.add(z.id);r29Hit(s,z,b.damage*(z.redHeat?(phoenixFlags(s)>=1?2.5:1.5):1));
   }
  }
  if(b.ultimateMelonDart){
   b.melonScatterTimer=(b.melonScatterTimer??.2)-elapsed;
   if(b.melonScatterTimer<=1e-8){
    b.melonScatterTimer+=.2;
    // Allocate full circles only, sharing the established projectile budget.
    if(s.bullets.length<=580){
     const ringId=s.uid++,melon=getPlant('melon');
     for(const [vx,vy] of MELON_RING_VELOCITIES){s.bullets.push({x:b.x,y:b.y,originX:b.x,originY:b.y,row:b.row,damage:melon.damage,splash:{...melon.splash},life:4,speed:vx,vy,icon:'melon',artPlantId:b.artPlantId,melonDartRound:true,melonRingId:ringId,r96Owner:b.r96Owner,radialPea:true,hit:new Set(),torchCells:new Set()});}
    }
   }
  }
  if(toEnd<=elapsed+1e-8){
   b.x=end;
   if(b.boomerangReturn){b.life=0;break;}
   b.boomerangReturn=true;b.speed=-speed;b.hit=new Set();
  }
  if(elapsed<=1e-8&&toEnd>1e-8&&toScatter>1e-8)break;
 }
}
// Same torch/lotus windows as the shared projectile path. An interacting
// spore must go through that path: its damage, element and side effects
// are not approximated by the colony fast path.
function colonyHazards(s){
 return s.grid.map(lane=>{const cells=[];for(let c=0;c<lane.length;c++){
  const spec=getPlant(lane[c]?.id);
  if(spec?.absorbsShots||spec?.torchBonus||spec?.id==='travel-money-torch')cells.push(c);
 }return cells;});
}
function colonyCrossesHazard(b,dt,hazards,B){
 const cells=hazards[b.row];if(!cells?.length)return false;
 const x=b.x+325*dt;
 const first=Math.max(0,Math.min(Math.floor((b.x-BOARD.x-20)/BOARD.cw),Math.floor((b.x-22-BOARD.x)/BOARD.cw-.5)));
 const last=Math.min(B.cols-1,Math.max(Math.floor((x-BOARD.x+20)/BOARD.cw),Math.ceil((x+7-BOARD.x)/BOARD.cw-.5)));
 return cells.some(c=>c>=first&&c<=last);
}
function colonyCombatContext(s){
 return {stats:s.r96Stats,veteran:hasR96Trait(s,'越战越勇'),heat:phoenixFlags(s)>=1?2.5:1.5,leader:prepareLeaderDamage(s),lastKills:NaN,scale:1};
}
function advanceColonySpore(s,b,dt,lanes,index,run){

 b.x+=b.speed*dt;b.life-=dt;
 if(Math.abs(b.x-b.originX)>b.range||b.y<BOARD.y-60||b.y>BOARD.y+BOARD.h+60||b.life<=0){b.life=-1;return;}
 let z=index?index.first(b.row,b.x,b.y):null;
 if(!index){for(const candidate of lanes[b.row]||[])if(colonyHitTarget(candidate,b.row,b.x,b.y)){z=candidate;break;}}
 if(z){
  // This unmodified puff has exactly the normal one-body, one-hit damage
  // path. Leader protection, nested armour, heat, score and hit FX remain.
  const combat=run.combat??=colonyCombatContext(s),owner=combat.stats?.[b.r96Owner];
  recordColonyHit(b,z.id);z.hitFx=.26;
  const beforeHit=z.hp;
  // Each kill still changes the owner's veteran multiplier before the next
  // shot. The scale is cached only while its exact input remains unchanged.
  if(combat.veteran){const kills=owner?.kills||0;if(kills!==combat.lastKills){combat.lastKills=kills;combat.scale=damageScaleForStats(owner,true);}}
  // A plain puff never has the cold-projectile multiplier.
  const outgoing=combat.scale*b.damage*(z.redHeat?combat.heat:1);
  const hitDamage=combat.leader?combat.leader(z,outgoing):outgoing;
  const spec=ZOMBIE_TYPES[z.type],nest=spec?.nextForm;
  if(nest&&z.armor>0){const damage=Math.min(z.armor,hitDamage);z.armor-=damage;z.hp-=damage;if(z.armor<=0){z.nestOpened=true;z.hp=0;}}
  else{z.hp-=hitDamage;if(z.armor>0)z.armor=Math.max(0,z.armor-hitDamage);}
  if(z.hp<=0&&!z.charmed&&z.nestOpened!==false&&nest&&!spec.armor)z.nestOpened=true;
  recordDirectBulletDamage(owner,z,beforeHit);
  // The existing effects budget is unchanged; once it is full the original
  // particles() also emits zero and consumes no random numbers.
  if(s.effects.length<MAX_EFFECTS)particles(s,b.x,b.y,'#c3dc7b',4);
  b.life=-1;
 }
}
// R2-70 正版过火矩阵：同一子弹经过不同树桩结果不同，同一树桩遇到不同子弹也不同。
// 依据 Wikidot「游戏机制」点燃表、火爆/超级火炬树桩、极寒树桩、三线火炬树桩、
// 余烬树桩、蒜毒树桩与火炬水草的官方特性，不再让属性弹过火后一律不变。
const TORCH_TIER_ICONS=Object.freeze(['fire-pea','orange-fire-pea','red-fire-pea','purple-fire-pea']);
const SUPER_TORCH_IDS=new Set(['super-torch','ultimate-flame-torch','volcano-torch','inferno-prism']);
// 官方「豌豆子弹」：三线/五线射手只是弹道占多行，发射的仍是豌豆子弹
// （20 伤害；焦黑三线射手 40；三线超级机枪射手大招 60）。
const TORCH_PEA_ICONS=new Set(['pea','threepeater','fivepeater','charred-three']);
const TORCH_ICE_ICONS=new Set(['ice-pea','snow-pea','deep-ice-pea','ice-three']);
const TORCH_CHERRY_ICONS=new Set(['cherry-pea','super-cherry','cherry-three']);
function torchFamily(spec){
 if(spec.freezeAura)return 'polar';
 if(spec.kelpTorch)return 'kelp';
 if(spec.garlic||spec.poisonAura)return 'garlic';
 if(spec.hypno)return 'hypno';
 if(spec.triple)return 'three';
 if(spec.id==='ember-torch')return 'ember';
 if(spec.deathRowFire)return 'blaze';
 if(SUPER_TORCH_IDS.has(spec.id))return 'super';
 if(spec.id==='cherry-torch')return 'cherry';
 return 'normal';
}
function torchBulletKind(b){
 const icon=String(b.icon||'');
 if(TORCH_ICE_ICONS.has(icon)||icon==='pea'&&b.freezeHit>0)return 'ice';
 if(b.torchLevel||TORCH_TIER_ICONS.includes(icon))return 'fire';
 if(b.charmOnKill||icon==='hypno-pea')return 'charm';
 if(b.poison||b.noIgnite)return 'poison';
 if(icon==='electric-pea'||b.artPlantId==='electric-pea'&&icon.includes('electric'))return 'electric';
 if(TORCH_CHERRY_ICONS.has(icon))return 'cherry';
 if(b.kelpHit&&(TORCH_PEA_ICONS.has(icon)||icon==='three-kelp'))return 'kelp';
 if(TORCH_PEA_ICONS.has(icon))return 'pea';
 return 'other';
}
// 极寒树桩与官方「清除所有 BUFF」：只回退火炬附加的增伤/溅射与属性弹特性。
function torchClearBuffs(b){
 b.damage=Math.max(20,b.damage-(b.torchDamage||0));
 b.torchDamage=0;b.torchLevel=0;b.firePeaShot=false;b.noIgnite=false;
 b.freezeHit=0;if(b.iceTrait)b.iceTrait=0;b.burn=0;b.poison=0;
 b.charmOnKill=false;b.kelpHit=false;b.kelpSplash=false;b.emberHit=false;b.polarPea=false;
 if(b.torchSplash){delete b.splash;b.torchSplash=false;}
}
function torchIgnite(s,b,spec,tier,bonus,extra){
 const amount=bonus??spec.torchBonus;
 b.damage+=amount;b.torchDamage=(b.torchDamage||0)+amount;
 b.torchLevel=tier;b.icon=TORCH_TIER_ICONS[tier-1]||'fire-pea';
 b.firePeaShot=true;b.freezeHit=0;if(b.iceTrait)b.iceTrait=0;b.noIgnite=false;
 b.splash={damage:Math.round(b.damage*.25),radius:.6};b.torchSplash=true;
 if(extra)Object.assign(b,extra);
 particles(s,b.x,b.y,'#ffb84f',6);
}
function torchMelt(s,b){torchClearBuffs(b);b.icon='pea';particles(s,b.x,b.y,'#d8f4ff',6);}
function torchChill(s,b){torchClearBuffs(b);b.damage=20;b.icon='ice-pea';b.freezeHit=10;particles(s,b.x,b.y,'#b5f2ff',6);}
function torchDeepFreeze(s,b){
 const damage=b.damage,freeze=b.freezeHit||0;
 torchClearBuffs(b);b.damage=damage*2;b.freezeHit=Math.max(20,freeze*2);b.icon='deep-ice-pea';b.polarPea=true;
 particles(s,b.x,b.y,'#b5f2ff',8);
}
// 蒜毒树桩：剧毒火球 40 伤害、5 点毒伤、25% 单格溅射。
function torchToxic(s,b,spec){
 torchClearBuffs(b);b.damage=20+spec.torchBonus;b.icon='poison-fire-pea';
 b.torchLevel=1;b.firePeaShot=true;b.poison=5;b.garlicTorchShot=true;
 b.splash={damage:Math.round(b.damage*.25),radius:.6};b.torchSplash=true;
 particles(s,b.x,b.y,'#e2ff9a',6);
}
// 三线火炬树桩：分裂成上下中三路火焰三线小豌豆，且不能融化寒冰豌豆。
function torchSplit(s,b,spec){
 torchIgnite(s,b,spec,1,spec.torchBonus,{icon:'fire-three-pea',threeTorchSplit:true});
 const B=boardFor(s);
 for(const row of [b.row-1,b.row+1]){
  if(row<0||row>=B.rows||s.bullets.length>=600)continue;
  const y=b.y+(row-b.row)*B.ch;
  s.bullets.push({...b,x:b.x,y,originX:b.x,originY:y,row,vy:0,
   hit:new Set(),torchCells:new Set(b.torchCells)});
 }
}
// 火爆/超级/樱桃树桩：樱桃子弹变成 120 伤害的火焰樱桃。
function torchFireCherry(s,b,family){
 torchClearBuffs(b);b.damage=120;b.icon='fire-cherry-pea';
 b.torchLevel=family==='super'?3:family==='blaze'?2:1;b.firePeaShot=true;
 b.splash={damage:Math.round(b.damage*.25),radius:.6};b.torchSplash=true;
 particles(s,b.x,b.y,'#ffb84f',6);
}
function torchTransform(s,b,p,spec,c,tx){
 const family=torchFamily(spec),kind=torchBulletKind(b);
 if(kind==='other')return;
 if(family==='polar'){
  if(kind==='fire'){torchClearBuffs(b);b.icon='pea';particles(s,b.x,b.y,'#d8f4ff',6);}
  else if(kind==='ice')torchDeepFreeze(s,b);
  else torchChill(s,b);
  return;
 }
 if(family==='three'){
  if(kind!=='ice'&&['pea','fire','poison','charm','kelp'].includes(kind))torchSplit(s,b,spec);
  return;
 }
 if(family==='garlic'){
  if(kind!=='cherry')torchToxic(s,b,spec);
  return;
 }
 if(kind==='ice'){torchMelt(s,b);return;}
 if(kind==='cherry'){if(['blaze','super','cherry'].includes(family))torchFireCherry(s,b,family);return;}
 // 官方点燃表中的「/」：普通火炬不点燃电能豌豆，也不重复点燃火焰豌豆。
 if(kind==='electric'&&['normal','cherry','kelp'].includes(family))return;
 if(kind==='fire'&&['normal','cherry'].includes(family))return;
 if(kind==='kelp'&&family!=='kelp'&&family!=='hypno')return;
 const tier=family==='blaze'?2:family==='super'?3:family==='ember'?4:1;
 const bonus=kind==='charm'&&family==='super'?30:spec.torchBonus;
 const extra={};
 if(family==='hypno')extra.charmOnKill=true;
 if(family==='kelp'){extra.kelpHit=true;extra.kelpSplash=true;}
 if(family==='ember')extra.emberHit=true;
 if(kind==='electric')extra.icon=family==='ember'?'purple-electric-pea':'electric-fire-pea';
 torchIgnite(s,b,spec,tier,bonus,extra);
 if(family==='ember')b.splash={damage:Math.floor(b.damage/3),radius:.6};
 if(family==='kelp'){
  b.kelpHit=true;b.kelpSplash=true;
  p.kelpTorchCount=(p.kelpTorchCount||0)+1;
  if(p.kelpTorchCount>=100){const nextCol=c+1;if(nextCol<boardFor(s).cols&&!s.grid[b.row][nextCol]){s.grid[b.row][nextCol]=createPlant('glowing-kelp');p.kelpTorchCount-=100;particles(s,tx+BOARD.cw,b.y,'#f6d77c',16);}}
 }
}
export function magneticNutTorchSweep(prevX,x,torchX){
 return Math.max(prevX,x)>=torchX-7&&Math.min(prevX,x)<=torchX+22;
}
function advanceProjectiles(s,dt){
 // Row lists preserve original spawn order, but avoid scanning unrelated rows.
 const B=boardFor(s),lanes=Array.from({length:B.rows},()=>[]),initialRows=new Map();
 for(const z of s.zombies){lanes[z.row]?.push(z);initialRows.set(z,z.row);}
 let melonIndex=null,melonRun=0,volleyArray=null,volleyLength=-1,volleyMembers=null;
 let colonyIndex=null,colonyRun=0,hazards=null;
 const colonyHitRun={combat:null}, magnets=[];
 for(let r=0;r<B.rows;r++)for(let c=0;c<B.cols;c++){
  const p=s.grid[r][c];if(p?.id!==MAGNET_NUT||p.hp<=0||p.sleeping)continue;
  if(!p.xcOrbitId)p.xcOrbitId=++s.uid;
  const {x,y}=center(s,r,c);magnets.push({p,r,c,x,y:y-38});
 }
 for(const b of s.bullets){
  let orbit=b.xcOrbitOwner?magnets.find(m=>m.p.xcOrbitId===b.xcOrbitOwner):null;
  if(b.xcOrbitOwner&&!orbit){
   // Keep the exact last orbital offset and projectile properties on release.
   b.speed=Math.max(1,Math.abs(b.xcOrbitSpeed||325));b.xcReleased=true;
   b.hostile=false;b.row=Math.max(0,Math.min(B.rows-1,Math.round((b.y+38-B.y)/B.ch-.55)));
   b.originX=b.x;b.originY=b.y;delete b.xcOrbitOwner;
  }
  if(!orbit&&!b.xcReleased&&magnets.length&&b.life>0&&b.damage>0&&!b.delay&&!b.lob&&!b.homing&&!b.star&&!b.radialPea&&!b.radialCherry&&!b.vy&&!b.projectileKind&&!b.windDart&&!b.fullLineWave&&!b.boomerang&&!b.foldback&&!b.longBoomerang&&!b.mowerProjectile&&!b.protectionRay&&!b.protectionBoomerang&&!b.r23Kind&&!b.r68Directed&&!/roll|bowling|doom|wave|blast|mower|shell|melon/i.test(b.visualKind||'')){
   orbit=magnets.find(m=>Math.hypot(b.x-m.x,b.y-m.y)<=B.cw||Math.hypot(b.x+(b.speed||0)*dt-m.x,b.y-m.y)<=B.cw);
   if(orbit){
    b.xcOrbitOwner=orbit.p.xcOrbitId;b.xcOrbitSpeed=b.speed;
    b.xcOrbitAngle=Math.atan2(b.y-orbit.y,b.x-orbit.x);b.xcOrbitRadius=Math.max(28,Math.min(B.cw,Math.hypot(b.x-orbit.x,b.y-orbit.y)));
    b.speed=0;b.hostile=false;b.row=orbit.r;
   }
  }
  if(orbit){
   b.xcOrbitAngle=(b.xcOrbitAngle||0)+dt*Math.PI;
   b.x=orbit.x+Math.cos(b.xcOrbitAngle)*b.xcOrbitRadius;b.y=orbit.y+Math.sin(b.xcOrbitAngle)*b.xcOrbitRadius;
   b.row=Math.max(0,Math.min(B.rows-1,Math.round((b.y+38-B.y)/B.ch-.55)));
   b.xcOrbitOwner=orbit.p.xcOrbitId;
  }

  if(!orbit&&plainColonyRound(b)){
   hazards??=colonyHazards(s);
   if(!colonyCrossesHazard(b,dt,hazards,B)){
    if(++colonyRun>=3)colonyIndex??=colonyRoundIndex(lanes,s.zombies);
    advanceColonySpore(s,b,dt,lanes,colonyIndex,colonyHitRun);continue;
   }
  }
  // Any generic projectile can modify the grid or move a target; never
  // reuse a colony index or hazard snapshot across such a projectile.
  colonyIndex=null;colonyRun=0;hazards=null;colonyHitRun.combat=null;
  const melon=plainVolleyRound(b)&&b.artPlantId!==XC_NUT&&!isMysteryScaredy(b.artPlantId);if(melon)melonRun++;else{melonIndex=null;melonRun=0;}
  const radial=b.radialCherry||b.radialPea;
  const previousSource=beginBulletSource(s,b);try{
  if(b.delay>0){b.delay=Math.max(0,b.delay-dt);if(b.delay>0)continue;}
  if(b.hostile){advanceHostilePea(s,b,dt);continue;}
  if(b.longBoomerang){advanceLongBoomerang(s,b,dt,lanes);continue;}
  if(advanceWindPetal(s,b,dt,lanes,(z,d)=>r29Hit(s,z,d),(x,y,a)=>addSun(s,x,y,a)))continue;
   if(advanceR23(s,b,dt,boardFor(s),{exact:(z,d)=>r23Exact(s,z,d),hit:(z,d)=>r29Hit(s,z,d),immune:controlImmune,electric:(b,z)=>pvz2Impact(s,b,z,boardFor(s),{hit:(target,d)=>r29Hit(s,target,d),immune:controlImmune,leader:leaderImmune}),fx:(kind,x,y,tx,ty)=>pvz2Fx(s,kind,x,y,tx,ty)}))continue;
  const prevX=b.x;
  if(b.homing){
   let target=b.artPlantId==='travel-ice-pharos'?s.zombies.find(z=>z.id===b.r52Target&&z.hp>0&&!z.charmed&&!z.dead):null,best=Infinity;
   if(!target)for(const z of s.zombies){if(z.hp<=0||z.charmed)continue;const d=(z.x-b.x)**2+(z.y-b.y)**2;if(d<best){best=d;target=z;}}
   if(target){
    const d=Math.hypot(target.x-b.x,target.y-40-b.y)||1,shotSpeed=b.sniper?900:370;
    const vx=(target.x-b.x)/d*shotSpeed,vy=(target.y-40-b.y)/d*shotSpeed;
    if(b.tempThorn||b.artPlantId==='travel-magic-cattail'||b.artPlantId==='travel-ice-pharos'){b.visualVX=vx;b.visualVY=vy;}
    b.x+=vx*dt;b.y+=vy*dt;
   }else b.x+=b.speed*dt;
  }else b.x+=b.speed*dt;
  if(b.shadowWave){
   b.life-=dt;
   const lane=lanes[b.row]||[];
   for(const z of lane){
    if(z.dead||z.hp<=0||z.charmed||z.airborne||z.submerged||z.r31Soul||b.hit.has(z.id))continue;
    if(z.x<prevX-26||z.x>b.x+26)continue;
    b.hit.add(z.id);
    const before=z.hp,n=leaderDamage(s,z,SHADOW_WAVE_DAMAGE*sourceDamageScale(s));
    z.hp-=n;z.hitFx=.26;markBodyNestOpened(z);recordPlantDamage(s,z,before);
    if(!controlImmune(z)){z.slow=Math.max(z.slow||0,5);z.r54Shadow=5;}
   }
   if(b.x>B.x+B.w+80||b.life<=0)b.life=-1;
   continue;
  }
  if(b.nightBullet){
   b.life-=dt;b.nightHitLock=Math.max(0,(b.nightHitLock||0)-dt);
   const lane=lanes[b.row]||[];
   for(const z of lane){
    if(z.dead||z.hp<=0||z.charmed||z.airborne||z.submerged||z.r31Soul)continue;
    if(b.nightHitId===z.id&&b.nightHitLock>0)continue;
    if(z.x<prevX-24||z.x>b.x+24)continue;
    r29Hit(s,z,10);z.hitFx=.26;
    if(!controlImmune(z)){z.slow=Math.max(z.slow||0,5);z.r54Shadow=5;}
    z.x=Math.min(B.x+B.w+120,z.x+B.cw*.5);z.biting=0;
    b.hitsLeft=(b.hitsLeft??10)-1;b.nightHitId=z.id;b.nightHitLock=.12;
    particles(s,z.x,z.y-35,'#b18cff',6);
    if(b.hitsLeft<=0){b.life=-1;break;}
   }
   if(b.x>B.x+B.w+140||b.life<=0)b.life=-1;
   continue;
  }
  if(b.boomerang&&!b.boomerangReturn&&b.x>=b.boomerangTurnX){b.boomerangReturn=true;b.speed=-Math.abs(b.speed);b.hit=new Set();b.boomerangHits=0;}
  if(b.boomerang&&b.boomerangReturn&&b.x<=b.boomerangOriginX){b.life=0;continue;}
  // Screen-edge reflection: preserve remaining motion in the same tick.
  if(b.reboundLeft&&b.speed<0&&b.x<=12){b.x=24-b.x;b.speed=Math.abs(b.speed);b.reboundLeft=false;b.reflectedPea=true;}
  if(b.moneyCoin)moneyFlight(b,dt,boardFor(s));
  if(b.protectionBoomerang||b.protectionRay){
   const B=boardFor(s);if(b.protectionRay)b.y+=(b.vy||0)*dt;
   if(b.protectionBoomerang&&b.x>B.x+B.w+80&&!b.boomerangReturn){b.boomerangReturn=true;b.speed=-Math.abs(b.speed);}
   if(b.protectionBoomerang&&b.boomerangReturn&&b.x<=b.boomerangOriginX){b.life=0;continue;}
   if(b.protectionRay&&(b.x<B.x-80||b.x>B.x+B.w+80||b.y<B.y-90||b.y>B.y+B.h+90))b.life=0;
   continue;
  }
  if(b.windDart){
   const B=boardFor(s);
   if(battleLevel(s)?.map==='fog')s.fogClear=Math.max(s.fogClear||0,.25);
   const windTargets=b.ultimateDartWave?lanes.slice(b.waveFirstRow,b.waveLastRow+1).flat():lanes[b.row]||[];
   for(const z of windTargets){
    if(z.hp<=0||z.dead||z.charmed||Math.abs(z.x-b.x)>26)continue;
    if(z.type==='balloon'&&z.airborne){const before=z.hp;z.hp=0;z.airborne=false;markBodyNestOpened(z);recordPlantDamage(s,z,before);particles(s,z.x,z.y-105,'#d9f4ff',18);continue;}
    if(z.airborne||z.submerged)continue;
    r29Hit(s,z,b.ultimateDartWave?b.damage:1);z.hitFx=.08;
   }
   if(b.x>B.x+B.w+70)b.life=0;
   continue;
  }
  if(b.fullLineWave){
   const B=boardFor(s);
   b.pulseTimer-=dt;
   if(b.pulseTimer<=1e-8){
    const front=b.x;
    for(const z of s.zombies){
     if(z.hp<=0||z.dead||z.charmed||leaderImmune(z))continue;
     if(z.x<front-190||z.x>front+34)continue;
     leaderAwareDamage(s,z,10);
     // One immediate half-tile displacement per wave; later 0.5s damage pulses do not push again.
     if(z.fullLineKnockbackWaveId!==b.fullLineWaveId){z.x+=B.cw*.5;z.fullLineKnockbackWaveId=b.fullLineWaveId;z.biting=0;}
     z.hitFx=.18;
     particles(s,z.x,z.y-36,'#d9e9a0',3);
    }
    b.pulseTimer+=b.pulse||.5;
   }
   if(b.x>B.x+B.w+110)b.life=0;
   continue;
  }

  if(b.star||b.iceSplit||radial||b.foldback)b.y+=(b.vy||0)*dt;
  if(b.r68Directed){b.y+=(b.vy||0)*dt;b.row=Math.max(0,Math.min(boardFor(s).rows-1,Math.floor((b.y-BOARD.y+24)/boardFor(s).ch)));}
  if(b.radialPea&&(b.y<BOARD.y-36||b.y>BOARD.y+boardFor(s).h+36)){b.life=0;continue;}
  if(radial)b.row=Math.max(0,Math.min(boardFor(s).rows-1,Math.floor((b.y-BOARD.y+24)/boardFor(s).ch)));
  if(b.iceSplit)b.row=Math.max(0,Math.min(boardFor(s).rows-1,Math.floor((b.y-BOARD.y+24)/boardFor(s).ch)));
  if(b.visualKind==='giant-cabbage-shell'){const target=s.zombies.find(z=>z.id===b.giantTarget&&z.hp>0&&!z.dead&&!z.charmed);if(target){b.lobTargetX=target.x;b.lobTargetY=target.y-30;}}
  if(b.visualKind==='spore-shroom-lob'){const z=s.zombies.find(z=>z.id===b.sporeTarget&&z.hp>0&&!z.dead&&!z.charmed&&!z.submerged&&!z.airborne);if(z){b.lobTargetX=z.x;b.lobTargetY=z.y-35;}}
  if(b.lob){
   b.lobElapsed=Math.min(b.lobDuration,b.lobElapsed+dt);
   const t=Math.max(0,Math.min(1,b.lobElapsed/b.lobDuration));
   b.x=b.originX+(b.lobTargetX-b.originX)*t;
   b.y=b.originY+((b.lobTargetY??b.originY)-b.originY)*t-4*b.lobHeight*t*(1-t);
  }
  if(!orbit)b.life-=dt; 
  if(b.visualKind==='manual-cob'){
   if(b.lobElapsed>=b.lobDuration-1e-8){boom(s,b.lobTargetX,b.lobTargetY,b.damage,b.r23Radius);b.life=-1;}continue;
  }
  if(b.visualKind==='spore-shroom-lob'){
   if(b.lobElapsed>=b.lobDuration-1e-8){const z=s.zombies.find(z=>z.id===b.sporeTarget&&z.hp>0&&!z.dead&&!z.charmed&&!z.submerged&&!z.airborne);if(z){r29Hit(s,z,b.damage);if(z.hp<=0)spawnSporeAtDefeat(s,z,b.artPlantId);}particles(s,b.x,b.y,'#d78bde',9);b.life=-1;}continue;
  }
  if(b.visualKind==='giant-melon-shell'||b.visualKind==='giant-cabbage-shell'){
   if(b.lobElapsed>=b.lobDuration-1e-8){
    if(b.visualKind==='giant-melon-shell'){for(const z of s.zombies)if(z.hp>0&&!z.dead&&!z.charmed&&Math.abs(z.row-b.row)<=1&&Math.abs(z.x-b.lobTargetX)<BOARD.cw*1.5)r29Hit(s,z,b.damage);}
    else{const z=s.zombies.find(z=>z.id===b.giantTarget);if(z)r29Hit(s,z,b.damage);}
    particles(s,b.x,b.y,'#acd669',8);b.life=-1;
   }continue;
  }
  if(Number.isInteger(b.umbrellaCol)){bounceUmbrella(s,b,boardFor(s));continue;}
  // A giant ordinary walnut rolls through the row, with swept collision
  // and a single 600-point crush per ball per enemy (no solar or blast effects).
  if(b.visualKind==='dage-giant-nut'){
   if(b.life<=0)continue;
   for(const z of lanes[b.row]||[]){
    if(z.dead||z.hp<=0||z.charmed||z.airborne||z.submerged||b.hit.has(z.id)||z.x<prevX-46||z.x>b.x+46)continue;
    b.hit.add(z.id);r29Hit(s,z,b.damage);z.hitFx=.26;
   }
   continue;
  }
  if(b.visualKind==='solar-emperor-roll'||b.visualKind==='fire-emperor-roll'){b.rollClock=(b.rollClock||0)+dt;const pulses=Math.floor((b.rollClock+1e-8)/.02);b.rollClock=Math.max(0,b.rollClock-pulses*.02);if(pulses)for(const z of lanes[b.row]||[])if(z.hp>0&&!z.charmed&&!z.airborne&&Math.abs(z.x-b.x)<50){leaderAwareDamage(s,z,b.damage*pulses*(b.visualKind==='fire-emperor-roll'&&z.redHeat?2:1));z.hitFx=.26;}continue;}
  if(!orbit&&b.range!==undefined&&Math.abs(b.x-b.originX)>b.range)b.life=-1;
  if(b.y<BOARD.y-60||b.y>BOARD.y+BOARD.h+60)b.life=-1;
  if(b.life<=0||b.artPlantId===XC_NUT&&b.hit.size>=3){b.life=-1;continue;}
  // Restrict to actually crossed columns. Fire lotus absorbs both allegiances.
  for(let c=Math.max(0,Math.floor((Math.min(prevX,b.x)-BOARD.x-20)/BOARD.cw));c<Math.min(boardFor(s).cols,Math.floor((Math.max(prevX,b.x)-BOARD.x+20)/BOARD.cw)+1);c++){
   const p=s.grid[b.row]?.[c],cx=center(s,b.row,c).x;
   if(getPlant(p?.id)?.absorbsShots&&Math.min(prevX,b.x)<=cx+20&&Math.max(prevX,b.x)>=cx-20){absorbShot(s,b.row,c,p);melonIndex=null;melonRun=0;b.life=-1;break;}
  }
  if(b.life<=0)continue;
  // Sun blast: one explosion per distinct contacted zombie, nearest first.
  // Sweep the segment to avoid missed hits at normal frame rates; splash alone
  // does not consume a level, and no extra direct damage is added.
  if((b.artPlantId==='imitation-solar-emperor'||b.artPlantId===BLAST_EMPEROR)&&b.visualKind==='sun-blast'){
   const {damage,radius}=getPlant('super-cherry').splash;
   for(const z of [...(lanes[b.row]||[])].sort((a,z)=>a.x-z.x||a.id-z.id)){
    if(z.dead||z.hp<=0||z.charmed||z.airborne||z.submerged||z.type==='obsidian-imp'&&z.chargeLeft>0||b.hit.has(z.id)||z.x<prevX-22||z.x>b.x+22||Math.abs(z.y-b.y)>=58)continue;
    b.hit.add(z.id);z.hitFx=.26;boom(s,z.x,z.y,damage,radius);b.blastLevel--;
    if(b.blastLevel<=0){b.life=-1;break;}
   }
   continue;
  }
  if(b.artPlantId===BLAST_EMPEROR&&b.visualKind==='blastlight-emperor-roll'){
   const {damage,radius}=getPlant('super-cherry').splash;
   for(const z of [...(lanes[b.row]||[])].sort((a,z)=>a.x-z.x||a.id-z.id)){
    if(z.dead||z.hp<=0||z.charmed||z.airborne||z.submerged||z.type==='obsidian-imp'&&z.chargeLeft>0||b.hit.has(z.id)||z.x<prevX-36||z.x>b.x+36)continue;
    b.hit.add(z.id);boom(s,z.x,z.y,damage,radius);const a=plantSunAmount(s,25);s.sun+=a;creditPlantSun(s,a);
   }continue;
  }
  // A right-moving shot can only touch torches in columns whose center
  // intersects its original sweep/torch window. Money torches retain their
  // full swept-segment check, and all other exact conditions are unchanged.
  const torchStart=Math.max(0,Math.floor((Math.min(prevX,b.x)-22-BOARD.x)/BOARD.cw-.5));
  const torchEnd=Math.min(B.cols-1,Math.ceil((Math.max(prevX,b.x)+7-BOARD.x)/BOARD.cw-.5));
  const torchEligible=b.speed>0&&!b.star&&!b.homing&&!radial&&!b.projectileKind&&!getPlant(b.artPlantId)?.cherryBombShot&&!['rolling-nut','doom','doom-large','blastlight'].includes(b.visualKind);
  for(let c=torchStart;torchEligible&&c<=torchEnd;c++){
   const p=s.grid[b.row][c],spec=p&&getPlant(p.id),tx=BOARD.x+(c+.5)*BOARD.cw;
   if(spec?.id==='travel-money-torch'&&moneyConvert(s,b,b.row,c,boardFor(s),prevX))break;
   if(b.moneyCoin||!spec?.torchBonus||b.torchCells.has(c)||b.speed<=0)continue;
   if(magneticNutTorchSweep(prevX,b.x,tx)){
    b.torchCells.add(c);if(p.id==='blaze-torch')p.attackFx=.24;
    // R2-70 按「子弹类型 × 树桩类型」分派过火效果，属性弹不再一律穿过不变。
    torchTransform(s,b,p,spec,c,tx);
   }
  }
  if(b.life<=0)continue;
  if(melon&&!plainVolleyRound(b)){melonIndex=null;melonRun=0;}
  const crossLane=!!orbit||b.star||b.homing||radial||b.foldback;
  // Normal shots and radial volleys share a broad phase only across runs
  // of position-invariant projectiles. Preserve initial lane membership for
  // straight shots, and original global order for cross-lane shots.
  const hitIndex=melon&&melonRun>=3&&s.zombies.length>=24?(melonIndex??=melonTargetIndex(s.zombies)):null;
  for(const z of (hitIndex?hitIndex.candidates(b.x,b.y+(crossLane?38:0),crossLane?35:22,crossLane?35:58):b.artPlantId===XC_NUT||b.artPlantId==='blastlight-nut-shooter'?[...(lanes[b.row]||[])].sort((a,z)=>a.x-z.x||a.id-z.id):crossLane?s.zombies:lanes[b.row]||[])){
   if(hitIndex&&!crossLane&&initialRows.get(z)!==b.row)continue;
   // No eligibility or hit order changes: reject only points provably beyond the exact hit radius.
   if(!b.lob&&(Math.abs(z.x-b.x)>=(crossLane?35:22)||Math.abs(z.y-(crossLane?38:0)-b.y)>=(crossLane?35:58)))continue;
   if(z.dead||z.hp<=0||z.charmed||z.type==='obsidian-imp'&&z.chargeLeft>0||(!orbit&&!b.star&&!b.homing&&!radial&&!b.foldback&&z.row!==b.row)||b.hit.has(z.id))continue;
   if(b.bounceStartX!==undefined&&(z.x<=b.bounceStartX||z.x>b.bounceStartX+1.11*BOARD.cw))continue;
   if(z.submerged&&!b.lob&&!b.homing&&!b.star)continue;
   if(z.airborne&&!b.antiAir&&!b.star&&!b.homing)continue;
   const hit=b.lob
    ? b.lobElapsed>=b.lobDuration*.92&&Math.abs(z.x-b.x)<48&&Math.abs(z.y-(BOARD.y+(b.row+.55)*boardFor(s).ch))<58
    : crossLane?Math.hypot(z.x-b.x,(z.y-38)-b.y)<35
    :Math.abs(z.x-b.x)<22&&Math.abs(z.y-b.y)<58;
   if(!hit)continue;
   if(b.fullLineVolleyId!==undefined){
    // Lazily group only if needed. Projectiles can be appended mid-step, so
    // rebuild whenever the list changes before sharing the original hit ID.
    if(volleyArray!==s.bullets||volleyLength!==s.bullets.length){volleyArray=s.bullets;volleyLength=s.bullets.length;volleyMembers=new Map();for(const q of s.bullets)if(q.fullLineVolleyId!==undefined){let group=volleyMembers.get(q.fullLineVolleyId);if(!group)volleyMembers.set(q.fullLineVolleyId,group=[]);group.push(q);}}
    for(const q of volleyMembers.get(b.fullLineVolleyId)||[])q.hit.add(z.id);
   }else b.hit.add(z.id);z.hitFx=.26;
   if(b.artPlantId==='blastlight-nut-shooter'){
    r29Hit(s,z,b.damage);const {damage,radius}=getPlant('super-cherry').splash;
    for(const other of s.zombies)if(!other.dead&&!other.charmed&&other.hp>0&&Math.hypot(other.x-z.x,(other.y-z.y)*1.22)<radius*BOARD.cw)r29Hit(s,other,damage);
    addSun(s,z.x,z.y-38,5);particles(s,z.x,z.y,'#ffbc35',28);s.shake=8;continue;
   }
   if(getPlant(b.artPlantId)?.cherryBombShot){
    // Full cherry bomb: exactly one detonation, with no additional direct impact.
    const bomb=getPlant('cherry').explosion;boom(s,z.x,z.y,getPlant(b.artPlantId).damage??bomb.damage,bomb.radius,hitIndex);b.life=-1;break;
   }
   const flying=b.artPlantId==='travel-flying-phoenix',phoenix=b.artPlantId==='travel-phoenix'||flying,heatFlags=phoenixFlags(s);
   if(b.artPlantId==='foldback-shooter'&&!b.foldback&&s.bullets.length<597){
    // Three independent rearward peas: rear-left-up, rear-left-down and directly rear.
    for(const angle of [Math.PI*7/6,Math.PI,Math.PI*5/6]){
     const speed=325;s.bullets.push({x:b.x,y:b.y,originX:b.x,originY:b.y,row:z.row,damage:20,life:4.6,speed:speed*Math.cos(angle),vy:Math.abs(speed*Math.sin(angle))<1e-8?0:speed*Math.sin(angle),icon:'pea',artPlantId:'foldback-shooter',foldback:true,hit:new Set([z.id]),torchCells:new Set()});
    }
   }
   const beforeHit=z.hp,garlicLevelBefore=z.garlicLevel||0,kelpBonus=b.kelpHit?applyKelpStack(s,z,!!b.kelpLandHit):0,hitDamage=leaderDamage(s,z,sourceDamageScale(s)*coldImpactDamage(b,z)*(b.garlicCactus?Math.min(5,1+garlicLevelBefore):1)*(b.artPlantId==='travel-ice-pharos'?(z.frozen>0?4:z.slow>0?2:1):1)*(z.redHeat?(heatFlags>=1?2.5:1.5):1),hitIndex?.leaders);
   if(b.artPlantId==='travel-frost-gatling'&&b.iceTrait>=1&&!b.iceSplit&&b.hit.size<=5&&s.bullets.length<590){for(const d of [-1,1])s.bullets.push({...b,x:b.x+4,originX:b.x,y:b.y,damage:b.damage*(1+.2*b.hit.size),speed:325*Math.cos(Math.PI/12),vy:d*325*Math.sin(Math.PI/12),iceSplit:true,hit:new Set([z.id]),torchCells:new Set(),life:Math.min(3,b.life)});}
   // A direct hit opens the first armor layer, not every nested form at once.
   const nest=ZOMBIE_TYPES[z.type]?.nextForm;
   if(nest&&z.armor>0){const damage=Math.min(z.armor,hitDamage);z.armor-=damage;z.hp-=damage;
    if(z.armor<=0){z.nestOpened=true;z.hp=0;}
   }else{z.hp-=hitDamage;if(z.armor>0)z.armor=Math.max(0,z.armor-hitDamage);}
   markBodyNestOpened(z);recordPlantDamage(s,z,beforeHit);
   if(b.garlicCactus){z.garlicLevel=Math.min(30,garlicLevelBefore+1);if(z.airborne)z.garlicPoisonLeft=Math.max(z.garlicPoisonLeft||0,5);}
   if(kelpBonus>0&&z.hp>0)leaderAwareDamage(s,z,kelpBonus);
   if(b.kelpHit&&z.hp<=0)spawnKelpSeedling(s,z);
   if(s.mode==='travel'&&b.artPlantId!==XC_NUT)r31Chain(s,b,z,(z,d)=>r29Hit(s,z,d),boardFor(s));
   if(b.moneyCoin)moneyHit(s,b,z,boardFor(s),(z,d)=>r29Hit(s,z,d));
   if(b.ironRound)ironImpact(s,b,z,boardFor(s));
   if(b.magicSource&&z.hp<=0&&!z.nestOpened&&s.mode==='travel'&&(s.magicDrones?.length||0)<24){const {row,col}=b.magicSource;s.magicDrones??=[];s.magicDrones.push({row,col,remaining:60,timer:.05});}
   if(isMysteryScaredy(b.artPlantId)){
    if(!controlImmune(z))z.slow=Math.max(z.slow||0,5);
    if(b.artPlantId===MYSTERY_KING)addSun(s,z.x,z.y-38,5);
    else if(z.hp<=0&&!z.nestOpened&&!leaderImmune(z)){z.hp=Math.max(1,Math.ceil(z.maxHp*.5));z.armor=0;charmZombie(s,z);z.burn=0;z.poison=0;}
   }
   if(b.primalKnockback&&z.hp>0&&!z.airborne&&!z.submerged&&!controlImmune(z)&&!leaderImmune(z)&&Math.random()<.3){z.x=Math.min(boardFor(s).x+boardFor(s).w+100,z.x+.65*boardFor(s).cw);z.biting=0;particles(s,z.x-.65*boardFor(s).cw,z.y-35,'#b8d58a',8);}
   if(b.charmChance&&Math.random()<b.charmChance)charmZombie(s,z);
   // R2-68 魅惑弹：击杀后魅惑。命中致死后将僵尸恢复半血并转为魅惑，而非命中即魅惑。
   if(b.charmOnKill&&z.hp<=0&&!z.nestOpened&&!leaderImmune(z)){z.hp=Math.max(1,Math.ceil((z.maxHp||200)*.5));z.armor=0;charmZombie(s,z);z.burn=0;z.poison=0;}
   if(b.selectedButterStun&&!controlImmune(z)){
    z.butter=Math.max(z.butter||0,b.selectedButterStun*(z.type==='obsidian-garg'?.5:1));z.butterSilent=false;
    particles(s,z.x,z.y-100,'#ffe883',12);
   }
   if(b.butterChance&&Math.random()<b.butterChance){leaderAwareDamage(s,z,b.butterDamage);if(!controlImmune(z)){z.frozen=Math.max(z.frozen||0,b.butterStun);z.butter=Math.max(z.butter||0,b.butterStun);particles(s,z.x,z.y-100,'#ffe883',12);}}
   if(b.poison)z.poison=Math.max(z.poison||0,b.poison);
   pvz2Impact(s,b,z,boardFor(s),{hit:(target,d)=>r29Hit(s,target,d),immune:controlImmune,leader:leaderImmune});
   if(b.boomerang&&b.artPlantId==='melon-dart'&&s.bullets.length<=580){const melon=getPlant('melon');for(const [vx,vy] of MELON_RING_VELOCITIES){s.bullets.push({x:z.x,y:z.y-38,originX:z.x,originY:z.y-38,row:z.row,damage:melon.damage,splash:{...melon.splash},life:4,speed:vx,vy,icon:'melon',artPlantId:'melon-dart',melonDartRound:true,r96Owner:b.r96Owner,radialPea:true,hit:new Set([z.id]),torchCells:new Set()});}}
   if(b.boomerang){b.boomerangHits=(b.boomerangHits||0)+1;if(b.boomerangHits>=3){if(!b.boomerangReturn){b.boomerangReturn=true;b.speed=-Math.abs(b.speed);b.hit=new Set();b.boomerangHits=0;}else b.life=-1;}break;}
   if(b.firePeaShot||b.icon==='fire-pea'){z.slow=0;z.frost=0;z.frostCycle=false;if(!(z.butter>0))z.frozen=0;z.r54Frost=0;}
   if(b.freezeHit&&!controlImmune(z)){if(z.redHeat)z.redHeat=false;else{const before=z.frozen||0;applyFrostHit(z,b);if(z.type==='obsidian-garg'&&z.frozen>before)z.frozen=Math.max(before,z.frozen/2);}}
   if(phoenix||heatFlags>=1&&(b.icon==='fire-pea'||b.torchLevel))applyRedHeat(z);
   if(phoenix&&heatFlags>=2)heatBlast(s,z,b.damage);
   if(b.burn&&!phoenix)z.burn=Math.max(z.burn,b.burn);
   particles(s,b.x,b.y,b.freezeHit?'#b5f2ff':b.burn?'#ffbb54':'#c3dc7b',4);
   // A direct fire-pea impact on a Zomboni does not create splash.
   // Already-created splash from other targets and other projectile families remains valid.
   if(b.artPlantId===XC_NUT){if(b.hit.size>=3){const {damage,radius}=getPlant('super-cherry').splash;for(const other of s.zombies)if(!other.dead&&!other.charmed&&other.hp>0&&Math.hypot(other.x-z.x,(other.y-z.y)*1.22)<radius*BOARD.cw)r29Hit(s,other,damage);particles(s,z.x,z.y,'#ff5837',28);s.shake=8;b.life=-1;break;}}else if(['corn-cob','butter-cob'].includes(b.projectileKind))cornMelonSplash(s,b,z.x,z.y,z);
   else if(b.visualKind==='doom-large'){
    // Large shells deal 1800 direct plus 1800 area to the impact target.
    // Keep the existing nested armor and control handling on the direct hit.
    const before=z.hp;leaderAwareDamage(s,z,1800);if(!LEADER_ZOMBIES[z.type])z.armor=Math.max(0,(z.armor||0)-(before-z.hp));
    for(const other of s.zombies)if(other!==z&&!other.dead&&other.hp>0&&!other.charmed&&Math.hypot(other.x-z.x,(other.y-z.y)*1.22)<2.96*BOARD.cw)leaderAwareDamage(s,other,1800);
    particles(s,z.x,z.y,'#ba84dd',28);s.shake=12;
   }else if(b.goldBall){
    const radius=(b.goldBallRadius||1.1)*BOARD.cw;
    const victims=s.zombies.filter(q=>q!==z&&q.hp>0&&!q.dead&&!q.charmed&&!q.airborne&&Math.hypot(q.x-z.x,(q.y-z.y)*1.22)<=radius);
    const damage=goldBallSplashDamage(victims.length);
    for(const other of victims){leaderAwareDamage(s,other,damage);other.hitFx=.26;}
    particles(s,z.x,z.y,'#f6d66b',18);s.shake=Math.max(s.shake,3);
   }else if(b.splash&&!(b.icon==='fire-pea'&&ZOMBIE_TYPES[z.type]?.blocksFirePeaSplash)){
    if(b.kelpSplash){const victims=s.zombies.filter(q=>q!==z&&q.hp>0&&!q.dead&&!q.charmed&&waterRow(s,q.row)&&Math.hypot(q.x-z.x,(q.y-z.y)*1.22)<b.splash.radius*BOARD.cw).map(q=>[q,applyKelpStack(s,q,false)]);boom(s,z.x,z.y,b.splash.damage,b.splash.radius);for(const [q,bonus] of victims){if(bonus>0&&q.hp>0)leaderAwareDamage(s,q,bonus);if(q.hp<=0)spawnKelpSeedling(s,q);}}
    else boom(s,z.x,z.y,b.splash.damage,b.splash.radius,hitIndex);
   }
   if(b.r55SunHit&&b.hit.size<=2)addSun(s,z.x,z.y-38,5);
   if(b.hitSun){b.hitSun.owner.shotsHit++;if(b.hitSun.owner.shotsHit%b.hitSun.each===0)addSun(s,z.x,z.y-38,5);}
   if(bounceCornRoll(s,b,z))break;
   if(b.artPlantId==='foldback-shooter'||(!b.through&&!(b.garlicCactus&&garlicLevelBefore>0))||(b.r29HitLimit&&b.hit.size>=b.r29HitLimit)||(phoenix&&(flying||heatFlags<2)&&b.hit.size>=3)||(b.artPlantId==='puff-ice'&&b.hit.size>=3)||(b.artPlantId==='travel-frost-gatling'&&!(b.iceTrait>=1)&&b.hit.size>=3)){b.life=-1;break;}
  }
  if(b.life>0&&b.lob&&b.projectileKind&&b.lobElapsed>=b.lobDuration){
   if(['corn-cob','butter-cob'].includes(b.projectileKind))cornMelonSplash(s,b,b.x,BOARD.y+(b.row+.55)*boardFor(s).ch);
   b.life=-1;
  }
  }finally{endBulletSource(s,previousSource);}
 }
 // Stable in-place compaction: keep every surviving shot in its exact order.
 const bullets=s.bullets;let liveCount=0;
 for(let i=0;i<bullets.length;i++){const b=bullets[i];if(b.life>0&&(b.xcOrbitOwner||b.windPetal&&b.x>=0||b.reboundLeft||b.reflectedPea&&b.x>=12||b.x>70)&&b.x<1480)bullets[liveCount++]=b;}
 bullets.length=liveCount;
}
// Scoped Fusion garlic status: only the two verified toxic-bite plants use
// this system. Legacy experimental poison remains independent for compatibility.
function applyToxicBite(z){
 z.garlicLevel=Math.min(30,(z.garlicLevel||0)+1);
 z.garlicPoisonLeft=(z.garlicPoisonLeft||0)+10;
}
function spawnKelpSeedling(s,z){
 if(!z||!waterRow(s,z.row))return false;
 const B=boardFor(s),col=Math.floor((z.x-BOARD.x)/B.cw);
 if(col<0||col>=B.cols||s.grid[z.row]?.[col])return false;
 s.grid[z.row][col]=createPlant('water-seedling');return true;
}
function applyKelpStack(s,z,land=false,extra=0){
 if(!z||z.hp<=0||z.dead||z.charmed||leaderImmune(z))return 0;
 const aquatic=waterRow(s,z.row);if(!aquatic&&!land)return 0;
 z.kelpValue=Math.min(30,(z.kelpValue||0)+1+extra);
 if(!controlImmune(z))z.slow=Math.max(z.slow||0,2);
 const scale=aquatic?1:1/3;
 return z.kelpValue>=30?z.maxHp*scale:z.kelpValue>5?z.maxHp*.01*scale:0;
}
function advanceToxicPoison(z,dt){
 if(!(z.garlicPoisonLeft>0))return;
 // Existing burn is the engine's approximate representation of heat.
 if(z.burn>0){z.garlicPoisonLeft=0;z.garlicLevel=0;return;}
 const elapsed=Math.min(dt,z.garlicPoisonLeft);
 z.hp-=20*(z.garlicLevel||0)*elapsed;
 z.garlicPoisonLeft=Math.max(0,z.garlicPoisonLeft-elapsed);
 if(z.garlicPoisonLeft<1e-8){z.garlicPoisonLeft=0;z.garlicLevel=0;}
}
function advanceZombies(s,dt){
 for(const z of s.zombies){
  z.hitFx=Math.max(0,(z.hitFx||0)-dt);
  z.biteFx=Math.max(0,(z.biteFx||0)-dt);
  if(z.catapultFx>0)z.catapultFx=Math.max(0,z.catapultFx-dt);
  z.eating=false;
  if(z.xcMetalLeft>0)z.xcMetalLeft=Math.max(0,z.xcMetalLeft-dt);
  if(z.r31Soul||z.hp<=0)continue;
  if(z.type==='imp'&&z.impFlight>0){z.impFlight=Math.max(0,z.impFlight-dt);z.x=z.impFlightStart-2.96*BOARD.cw*(1-z.impFlight/.65);if(z.impFlight<=1e-8){z.impFlight=0;z.airborne=false;}continue;}
  // Normalize obsolete control state even when an old snapshot or future attack supplies it.
  if(controlImmune(z)){z.slow=0;z.frozen=0;z.butter=0;z.frost=0;}else if(z.kelpValue>0)z.slow=Math.max(z.slow||0,2);
  tickPvz2VisualStatus(z,dt);
  advanceToxicPoison(z,dt);
  tickPvz2Poison(z,dt,(target,d)=>r29Hit(s,target,d));
  if(z.hp<=0){markBodyNestOpened(z);continue;}
  // Advance phase before special-zombie hooks: diggers, pogo jumpers and
  // bungees otherwise skipped gait and status animation indefinitely.
  const shooter=ZOMBIE_TYPES[z.type];
  let rageBlocked=false;
  if(z.type==='cherry-newspaper'&&z.armor<=0){
   // Losing paper starts a control-sensitive two-second stationary roar.
   z.rageLeft??=2;
   if(z.rageLeft>0){
    rageBlocked=true;
    if(!(z.frozen>0||z.butter>0))z.rageLeft=Math.max(0,z.rageLeft-dt*(z.slow>0?.5:1));
    if(z.rageLeft<1e-8)z.rageLeft=0;
   }
   if(z.rageLeft===0){z.speed=shooter.speed*2.5;z.period=shooter.period/1.5;}
  }
  if(!rageBlocked&&!(z.frozen>0||z.butter>0))z.anim+=dt*(z.slow>0?.55:1);
  if(!rageBlocked&&shooter?.shootDamage&&!z.charmed&&!(z.frozen>0||z.butter>0)&&(!shooter.shootWhenUnarmored||z.armor<=0)){
   z.shootTimer=(z.shootTimer??shooter.shootInterval)-dt;
   if(z.shootTimer<=1e-8){z.shootTimer+=shooter.shootInterval;z.biteFx=.24;s.bullets.push({x:z.x-30,y:z.y-49,row:z.row,hostile:true,cherry:!!shooter.cherryShot,damage:shooter.shootDamage,life:5,speed:-325,icon:shooter.cherryShot?'cherry-pea':'pea',visualKind:shooter.cherryShot?'cherry':'iron-pea',hit:new Set(),torchCells:new Set()});}
  }
  if(ZOMBIE_TYPES[z.type]?.peaShot&&!z.charmed&&!(z.frozen>0||z.butter>0)){
   z.peaTimer=(z.peaTimer??1.5)-dt;
   if(z.peaTimer<=1e-8){
    z.peaTimer+=1.5;z.biteFx=.24;
    s.bullets.push({x:z.x-30,y:z.y-49,row:z.row,hostile:true,damage:20,life:5,speed:-325,icon:'pea',hit:new Set(),torchCells:new Set()});
   }
  }
  if(advanceLeader(s,z,dt,{B:boardFor(s),spawn,getPlant,damagePlant:damagePlantFromSpecial,particles}))continue;
  if(!(z.butter>0)&&applySpecialZombie(s,z,dt,{BOARD:boardFor(s),spawn,getPlant,particles,damagePlantFromSpecial,removePlant,guardianDamage:(p,r,c,amount)=>!!guardianFor(s,p,r,c)&&redirectTempShieldDamage(s,p,r,c,amount)}))continue;
  if(z.fleeing&&z.x>1520){z.hp=0;continue;}
  z.slow=Math.max(0,z.slow-dt);z.frozen=Math.max(0,(z.frozen||0)-dt);finishFrostCycle(z);
  z.butter=Math.max(0,(z.butter||0)-dt);if(!z.butter)z.butterSilent=false;
  if(z.burn>0){z.hp-=7*dt;z.burn=Math.max(0,z.burn-dt);}
  if(z.poison>0){z.hp-=6*dt;z.poison=Math.max(0,z.poison-dt);}
  if(z.hp<=0){markBodyNestOpened(z);continue;}if(rageBlocked)continue;
  if(z.charmed){
   const enemy=s.zombies.find(other=>!other.charmed&&other.hp>0&&other.row===z.row&&Math.abs(other.x-z.x)<44);
   if(enemy){
    z.eating=true;
    z.biting-=dt;
    if(z.biting<=0){enemy.hp-=z.attack;markBodyNestOpened(enemy);enemy.hitFx=.26;z.biteFx=.3;z.biting=z.period;}
   }else z.x+=z.speed*dt;
   if(z.x>BOARD.x+boardFor(s).w+170)z.hp=0;
   continue;
  }
  const c=Math.floor((z.x-BOARD.x)/BOARD.cw);
  const plant=c>=0&&c<boardFor(s).cols?s.grid[z.row][c]:null;
  const px=BOARD.x+(c+.5)*BOARD.cw;
  if(z.frozen>0||z.butter>0)continue;
  if(!['zomboni','mecha-nut','ultimate-mecha-nut'].includes(z.type)&&plant&&(!getPlant(plant.id)?.low||(plant.pumpkinShell&&plant.cover>0))&&!z.airborne&&Math.abs(z.x-px)<49){
   z.eating=true;z.biting-=dt;
   if(z.biting<=0){
    const spec=getPlant(plant.id);
    // The bite contacts the active independent shell, not the protected body.
    const contact=plant.cover>0?getPlant(plant.pumpkinShell?shellId(plant):'pumpkin'):spec;
    const garlicContact=contact?.garlic;
    let hit=garlicContact?Math.min(15,z.attack):z.attack;if(plant.magneticShield>0){const n=Math.min(hit,plant.magneticShield);plant.magneticShield-=n;hit-=n;}
    plant.hurtFx=.26;z.biteFx=.3;
    if(redirectTempShieldDamage(s,plant,z.row,c,hit)){
     // The shield within 3.7 cells takes the entire bite; the protected plant is untouched.
    }else if(plant.cover>0){
     plant.cover=Math.max(0,plant.cover-windDamage(s,z.row,c,classicIncoming(s,hit)));
     particles(s,px,z.y-45,'#ffac5d',4);
    }else{
     const was=plant.hp;
     if(!windInvincible(s,z.row,c)&&!(plant.id===NIGHTCAP&&nightcapIntercept(plant))&&generalConversion(z,plant,spec)){creditBloodLoss(s,plant,Math.max(0,plant.hp));plant.hp=0;spawn(s,z.row,'black-football-nut',z.x-15);}else plant.hp-=plantHit(s,plant,z.row,c,hit);
     if(!plant.sleeping&&plant.id==='travel-steel-nut')r29Hit(s,z,100);
     if(!plant.sleeping&&plant.id==='travel-fire-emperor'){r29Hit(s,z,20);if(z.hp>0)applyRedHeat(z);}
     if(!plant.sleeping&&spec.hypno){charmZombie(s,z);if(s.mode==='travel'&&['hypno-emperor','travel-hypno-queen'].includes(plant.id)){plant.hp=was;plant.charmCharges=Math.max(0,(plant.charmCharges??5)-1);if(!plant.charmCharges)plant.hp=0;}else plant.hp=0;}
     if(!plant.sleeping&&spec.sunOnCrack&&Math.floor(was/(plant.maxHp/4))>Math.floor(Math.max(0,plant.hp)/(plant.maxHp/4)))
      addSun(s,px,z.y-55,spec.sunOnCrack);
     if(plant.hp<=0)removePlant(s,z.row,c,plant);
    }
    z.biting=z.period;
    if(contact?.waterNut&&!z.charmed){const bonus=applyKelpStack(s,z,false);if(bonus>0&&z.hp>0)leaderAwareDamage(s,z,bonus);if(z.hp<=0)spawnKelpSeedling(s,z);}
    if(garlicContact&&!z.charmed){
     if(contact.toxicBite)applyToxicBite(z);
     const newRow=z.row===0?1:z.row===boardFor(s).rows-1?boardFor(s).rows-2:z.row+(Math.random()<.5?-1:1);
     if(zombieTerrain(s,newRow,z.type)){z.row=newRow;z.y=BOARD.y+(newRow+.55)*boardFor(s).ch;z.x+=20;}
     particles(s,z.x,z.y-48,'#e9c394',6);
    }
   }
  }else{
   z.biting=0;
   if(z.type==='zomboni')advanceZomboniMotion(z,dt,BOARD.cw);
   else z.x-=z.speed*(z.slow>0?.5:1)*dt;
  }
  // A digger that has surfaced at the left edge walks back toward its
  // original entrance. Once it leaves the right side, it has escaped the
  // lawn and must no longer keep a finite adventure level alive off-screen.
  if(z.type==='digger'&&z.returning&&z.x>BOARD.x+boardFor(s).w+170){z.escaped=true;z.hp=0;continue;}
  if(z.x<BOARD.x-30&&s.mowers[z.row]&&!z.charmed){
   s.mowers[z.row]=false;s.shake=16;
   for(const other of s.zombies)if(other.row===z.row){other.hp=0;other.nestOpened=false;}
   message(s,'第 '+(z.row+1)+' 行割草机启动！',3);
  }else if(z.x<BOARD.x-96&&!s.mowers[z.row]&&!z.charmed){
   s.phase='lost';message(s,'僵尸吃掉了你的脑子！');
  }
 }
 // Resolve all curse deaths, including chain reactions, before collecting survivors.
 if(s.mode==='travel'){
  const processed=new Set();let next;
  while((next=s.zombies.find(z=>z.hp<=0&&!z.charmed&&z.calamity&&!processed.has(z)))){
   processed.add(next);next.calamity=false;calamityBlast(s,next.x,next.y,3600,3.7);
  }
 }
 // Resolve heat death explosions once, including newly killed heated targets.
 const heated=new Set();let heatDead;while((heatDead=s.zombies.find(z=>z.hp<=0&&!z.charmed&&z.redHeat&&!heated.has(z)))){heated.add(heatDead);heatBlast(s,heatDead,100);}
 const alive=[],nested=[];
 for(const z of s.zombies){
  // Escaped diggers are removed without being counted as player kills or
  // retaining a death sprite; they have already left the playable board.
  if(z.escaped)continue;
  if(z.hp<=0){
   if(z.nestOpened&&ZOMBIE_TYPES[z.type]?.nextForm&&!z.charmed)nested.push({row:z.row,x:z.x,type:ZOMBIE_TYPES[z.type].nextForm});
   s.kills++;if(s.classic&&z.r96KillReward>0&&!z.charmed)s.classic.points=Math.round((s.classic.points+z.r96KillReward)*10000)/10000;
   particles(s,z.x,z.y-35,'#889f7b',8);
   // Only keep a detached visual copy: dead zombies must never block hits,
   // attack plants, consume save data, or count twice as kills.
   s.deadZombies??=[];
   s.deadZombies.push({...z,hp:0,deathElapsed:0,hitFx:0,biteFx:0,eating:false});
   if(s.deadZombies.length>90)s.deadZombies.splice(0,s.deadZombies.length-90);
  }else alive.push(z);
 }
 s.zombies=alive;
 for(const n of nested)spawn(s,n.row,n.type,n.x);
}
function spawnWave(s){
 const wave=s.wave;
 const type=pickEndlessEnemy(wave);
 const row=Math.floor(rnd(0,5));
 spawn(s,row,type);
 if(wave>=6&&Math.random()<Math.min(.48,wave*.025)){
  spawn(s,Math.floor(rnd(0,5)),pickEndlessEnemy(wave),1480);
 }
 if(wave>=10&&Math.random()<.14)spawn(s,row,'imp',1500);
 s.spawnCount++;
 const speedup=ENDLESS.initialSpawn*Math.pow(.97,Math.min(wave,90));
 s.spawnTimer=Math.max(ENDLESS.minimumSpawn,speedup)+rnd(-.2,1.1);
}
export function tick(s,dt){
 if(!s||s.phase!=='playing'||s.paused)return;
 const level=battleLevel(s);
 // Retain above-cap scene refunds until spent, but never raise the temporary ceiling through ordinary income.
 if(s.classic&&s.classic.refundCeiling>0)s.classic.refundCeiling=s.sun>(level?.sunCap??50000)?Math.min(s.classic.refundCeiling,s.sun):0;
 dt=Math.min(.05,Math.max(0,dt));s.t+=dt;
 settleLoans(s,dt,message);
 if(s.tempMelons?.length)s.tempMelons=s.tempMelons.filter(m=>s.t-m.time<.24);
 if(s.r106Fumes){for(const f of s.r106Fumes)f.life-=dt;s.r106Fumes=s.r106Fumes.filter(f=>f.life>0);}r35Prune(s);r83Prune(s);prunePvz2Fx(s,dt);s.messageLeft=Math.max(0,s.messageLeft-dt);
 s.deadZombies??=[];
 for(const z of s.deadZombies)z.deathElapsed+=dt;
 s.deadZombies=s.deadZombies.filter(z=>z.deathElapsed<ZOMBIE_DEATH_DURATION);
 s.shake=Math.max(0,s.shake-dt*27);
 s.screenFlash=Math.max(0,s.screenFlash-dt*2.2);
 s.windLeft=Math.max(0,s.windLeft-dt);s.fogClear=Math.max(0,(s.fogClear||0)-dt);
 for(const crater of s.craters)crater.life-=dt;
 s.craters=s.craters.filter(crater=>crater.life>0);
 for(const id of Object.keys(s.cooldowns))s.cooldowns[id]=Math.max(0,(s.cooldowns[id]||0)-dt);
 s.specialCooldown=Math.max(0,(s.specialCooldown||0)-dt);s.mysteryCooldown=Math.max(0,(s.mysteryCooldown||0)-dt);
 for(const type of ['plant','zombie'])s.gloveCooldown[type]=Math.max(0,(s.gloveCooldown?.[type]||0)-dt);
 if(adventureFertilizerAvailable(s)&&s.tutorialStep>=3){s.fertilizerTimer-=dt;if(s.fertilizerTimer<=1e-8){s.fertilizerCount++;s.fertilizerTimer+=70;message(s,'新的肥料已出现');}}
 s.skyTimer-=dt;
 if(level?.conveyor){
  if(s.decks.length<10){s.conveyorTimer-=dt;if(s.conveyorTimer<=1e-8){const base=adventureOriginalDeck(level,s.xcOriginal),pool=level.number===36?[...base,...base.filter(id=>id!=='ice-shroom')]:base;const id=pool[Math.floor(Math.random()*pool.length)];s.decks.push(getPlant(id));s.conveyorTimer=level.conveyorInterval||3;}}
 }
 if(s.skyTimer<=0&&(level?.conveyor||!level?.night&&!['night','fog'].includes(level?.map))){addSun(s,rnd(BOARD.x+45,BOARD.x+boardFor(s).w-45),rnd(BOARD.y+70,BOARD.y+BOARD.h-30),25,true);s.skyTimer=rnd(7,11);}
 s.waveClock+=dt;
 if(level){
  if(s.mode==='adventure'){
  advanceTutorial(s);
  if(level.number===7&&s.tutorialStep===0&&s.grid[2][1]?.id!=='repeater'){s.tutorialStep=1;spawn(s,0,'cherry-newspaper',1340);s.temporaryCards['cherry-nut']=1;syncTutorialDeck(s);}
  else if(level.number===7&&s.tutorialStep===1&&!s.zombies.some(z=>z.type==='cherry-newspaper'&&z.hp>0)){s.tutorialStep=3;s.spawnTimer=level.spawnInterval;}
  if(level.number===15&&s.tutorialStep<3&&!s.zombies.some(z=>z.hp>0&&!z.dead)){
   for(const [row,col] of ICE_TUTORIAL_CELLS)s.grid[row][col]=null;
   s.tutorialStep=3;s.spawnTimer=level.spawnInterval;message(s,tutorialHint(3,s.levelId),5);
  }
  if(s.tutorialStep<3){s.message=tutorialHint(s.tutorialStep,s.levelId);s.messageLeft=2;}
  }
 }else{
 const nextWave=1+Math.floor(s.t/ENDLESS.waveDuration);
 if(nextWave>s.wave){
  s.wave=nextWave;s.flags++;s.record=Math.max(s.record,s.wave);
  message(s,s.wave%10===0?'首领来袭！ 第 '+s.wave+' 波':'无尽尸潮 · 第 '+s.wave+' 波',3.5);
  s.shake=6;
  for(let r=0;r<boardFor(s).rows;r++)spawn(s,r,s.wave%10===0?'football':'flag',1470+r*26);
  if(s.wave%10===0)spawn(s,Math.floor(rnd(0,5)),'zomboss',1540);
  if(s.wave%4===0&&s.graves.length<6){
   const empties=[];
   for(let r=0;r<boardFor(s).rows;r++)for(let c=5;c<boardFor(s).cols;c++)
    if(!s.grid[r][c]&&!s.graves.some(g=>g.row===r&&g.col===c))empties.push({row:r,col:c});
   if(empties.length)s.graves.push(empties[Math.floor(Math.random()*empties.length)]);
  }
 }
 }
 if(s.iceTrails){for(const trail of s.iceTrails)trail.life-=dt;s.iceTrails=s.iceTrails.filter(x=>x.life>0);}

 if(level){
  if(s.tutorialStep>=3&&s.spawnCount<level.spawnCount&&!(level.branch==='classic-guard'&&s.flags>s.classic.guardPaid)){
   s.spawnTimer-=dt;
   if(s.spawnTimer<=0){
    // Provisional finite schedule uses only level-documented enemy types.
    const flags=Math.floor((s.spawnCount+1)*level.flags/level.spawnCount);
    if(flags>s.flags){s.flags=flags;
     if(s.mode==='travel'&&s.levelId===TRAVEL_ONE.id&&flags===1)for(const row of s.grid)for(const p of row)if(p?.id==='doom-gatling')p.fireTimer=Math.min(p.fireTimer,1.5);
     if(s.mode==='travel'&&s.levelId==='travel-4'&&flags===1)for(const row of s.grid)for(const p of row)if(p?.id==='hypno-emperor')p.summonTimer=Math.min(p.summonTimer,10);
     message(s,s.mode==='travel'&&level.flagTraits[flags-1]?(level.flagTraits[flags-1]?'解锁词条：'+level.flagTraits[flags-1]:'第 '+flags+' 旗来袭！'):(flags===level.flags?'最后一波僵尸！':'第 '+flags+' 波僵尸来袭！'),4);}
    const final=s.spawnCount===level.spawnCount-1,enemy=s.classic?.enemies?.at(-1);const type=level.classic&&final&&(enemy&&level.number%3===0||[15,18,21].includes(level.number))?(enemy||'obsidian-garg'):s.mode==='travel'?level.enemies[s.spawnCount%level.enemies.length]:adventureEnemy(level,s.spawnCount);
    spawn(s,s.spawnCount%boardFor(s).rows,type);if(level.classic){const z=s.zombies.at(-1),scale=classicZombieScale(s);z.hp*=scale;z.maxHp*=scale;z.armor*=scale;z.armorMax*=scale;survivalScore(s,z);}
    s.spawnCount++;s.spawnTimer=level.spawnInterval;
   }
  }
 }else{s.spawnTimer-=dt;if(s.spawnTimer<=0)spawnWave(s);}
 advanceMagneticFields(s,dt,ZOMBIE_TYPES,(owner,z,before)=>recordDirectBulletDamage(s.r96Stats?.[owner],z,before));
 const general=s.hasLeaders?leaderActive(s,'football-general'):null;
 const plantBoard=boardFor(s);let colonyTargets=null;
 for(let r=0;r<plantBoard.rows;r++)for(let c=0;c<plantBoard.cols;c++){
  const p=s.grid[r][c];if(!p||isGiantBody(p.id)&&p.giantCol!==c)continue;
  const before=p.hp;
  // Ordinary colony updates cannot alter enemy health/position. A magnetic
  // shell, death or any other plant must retain the full attribution path
  // and invalidate the shared target lookup before the next colony.
  const projectileOnly=p.id===COLONY&&p.hp>0&&!(s.mode==='travel'&&p.cover>0&&magneticShell(p.shellPlantId));
  if(projectileOnly)colonyTargets??=colonyTargetRows(s.zombies,plantBoard.rows);else colonyTargets=null;
  withPlantSource(s,p,()=>updatePlant(s,p,r,c,dt,colonyTargets),projectileOnly);
  if(general&&general.hp>0&&s.grid[r][c]===p&&p.hp>before){general.hp-=Math.min(general.maxHp*.01,(p.hp-before)*.1);p.hp=before;colonyTargets=null;}
  else if(s.grid[r][c]===p&&p.hp>before&&p.id!==POT_EMPEROR)shareHealing(s,p,p.hp-before);
 }
 if(s.mode==='travel'&&s.magicDrones?.length){for(const d of s.magicDrones){d.timer-=dt;while(d.remaining>0&&d.timer<=1e-8){d.remaining--;d.timer+=.05;if(s.bullets.length>=590)continue;const {x,y}=center(s,d.row,d.col);s.bullets.push({x:x-32,y:y-34,originX:x-32,originY:y-34,visualLaunchX:25+R51_DRONE_OFFSET[0],visualLaunchY:-2+R51_DRONE_OFFSET[1],row:d.row,icon:'pea',artPlantId:'travel-magic-drone',damage:magicDamage(s,true),speed:325,life:4.6,hit:new Set(),torchCells:new Set()});}}s.magicDrones=s.magicDrones.filter(d=>d.remaining>0);}
 advanceShadowSummons(s,dt,boardFor(s),{hit:(z,d)=>r29Hit(s,z,d),immune:controlImmune,boom:(bx,by,d,rad)=>boom(s,bx,by,d,rad)});
 advanceProjectiles(s,dt);advanceR31(s,dt,boardFor(s),(z,d)=>r29Hit(s,z,d));advanceZombies(s,dt);reconcileGiantFootprints(s);
 for(const u of s.suns){u.phase+=dt*4;u.y+=Math.min(Math.max(0,u.target-u.y),dt*75);u.life-=dt;}
 autoCollectSuns(s);
 s.suns=s.suns.filter(u=>u.life>0);
 for(const p of s.effects){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=190*dt;p.life-=dt;}
 s.effects=s.effects.filter(p=>p.life>0).slice(-MAX_EFFECTS);
 if(s.phase==='playing')classicFlagAward(s);
 if(s.sandbox?.kind==='lab'){s.sun=999999;s.cooldowns={};s.specialCooldown=s.mysteryCooldown=0;s.gloveCooldown={plant:0,zombie:0};if(s.phase==='lost'){s.phase='playing';s.zombies=s.zombies.filter(z=>z.x>=BOARD.x-96);s.mowers.fill(true);}}
 if(s.phase==='lost')s.failed=true;
 else if(level&&s.tutorialStep>=3&&s.spawnCount>=level.spawnCount&&!s.zombies.some(z=>z.hp>0&&!z.charmed&&!z.dead&&!z.r31Soul)){
  autoCollectSuns(s,true);s.phase='won';if(level.mystery)mergeMysteryPlants(s,{completedLevels:[s.levelId]});if(level.classic){settleSurvival(s);message(s,level.number===level.totalRounds?classicConfig(level.id).name+' · 全轮完成！':'本轮胜利，获得'+classicConfig(level.id).roundPoints+'积分',5);}else message(s,travelTitle(level)+'通关！奖杯 · '+rewardLabel(level,getPlant),5);
 }
 if(level){if(s.mode==='travel')exchangeOverflow(s,level.coinCap);s.sun=Math.min(Math.max(level.sunCap,s.classic?.refundCeiling||0),s.sun);s.coins=Math.min(level.coinCap,s.coins);if(s.classic&&s.classic.refundCeiling>0)s.classic.refundCeiling=s.sun>level.sunCap?Math.min(s.classic.refundCeiling,s.sun):0;}
 // A stopped simulation cannot decay transient screen effects.
 if(s.phase!=='playing'){s.shake=0;s.screenFlash=0;s.windLeft=0;}
}

export const R96_ENGINE_EDITS={
  "src/engine.js": [
    [
      "import {validateAdventureDeck} from './r95-adventure-deck.js';\nimport {withPlantSource,beginBulletSource,endBulletSource,recordPlantDamage,sourceDamageScale,plantSunAmount,creditPlantSun,hasR96Trait,statFor} from './r96-combat.js';",
      "import {validateAdventureDeck} from './r95-adventure-deck.js';"
    ],
    [
      "CHERRY_EMPEROR,CHERRY_CHALLENGE_ID,CHERRY_SPIKE_EMPEROR,SPIKE_CHALLENGE_ID,MYSTERY_PLANTS,mergeMysteryPlants",
      "CHERRY_EMPEROR,CHERRY_CHALLENGE_ID,mergeMysteryPlants"
    ],
    [
      "export function boardFor(s){if(s?.sandbox){const map=s.sandbox.level.map;return map==='roof'?ROOF_FIVE_BOARD:map==='pool'||map==='fog'?POOL_BOARD:ADVENTURE_BOARD;}return s&&",
      "export function boardFor(s){return s&&"
    ],
    [
      " return s;\n}\n// Isolated test games use the same battle engine, not a second simulated UI.\n// They are never registered as campaign levels and cannot be serialized.\nexport function newSandbox(kind='lab',config={}){\n const s=newGame(),map=['day','night','pool','fog','roof'].includes(config.map)?config.map:'day';\n const int=(v,d,min,max)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Math.trunc(Number(v)))):d;\n const flags=int(config.flags,3,1,10),spawnCount=int(config.spawnCount,flags*20,flags,300);\n const enemies=[...new Set((Array.isArray(config.enemies)?config.enemies:['normal','cone','bucket','garg']).filter(id=>Object.hasOwn(ZOMBIE_TYPES,id)))];\n const lab=kind==='lab',ids=(Array.isArray(config.deckIds)?config.deckIds:DEFAULT_DECK).filter(id=>getPlant(id)).slice(0,10);\n const level={id:'sandbox-'+(lab?'lab':'custom'),name:lab?'实验室':'自定义关卡',map,number:1,sourceRows:map==='pool'||map==='fog'?6:5,sourceCols:10,flags,spawnCount:lab?Infinity:spawnCount,spawnInterval:lab?Infinity:int(config.interval,6,1,60),enemies:enemies.length?enemies:['normal'],flagTraits:[],required:[],deckIds:ids,initialSun:lab?999999:int(config.sun,1000,0,999999),initialCoins:0,sunCap:999999,coinCap:999999,tutorial:false};\n s.sandbox={kind:lab?'lab':'custom',level};s.mode='travel';s.levelId=level.id;s.tutorialStep=3;\n s.travelUnlocks=TRAVEL_RECIPE_IDS.slice();s.travelCompletedLevels=[];s.travelRetainedCards=[];s.r55Direct=ALL_TRAVEL_SUBTYPES.map(p=>p.id);s.magicDrones=[];s.finalEffects=[];s.finalDrops=[];s.finalRefunds={};s.radiation=null;\n s.mysteryPlants=MYSTERY_PLANTS.slice();s.mysteryUnlocked=true;s.mysterySeed=s.mysteryPlants[0];\n s.decks=ids.map(getPlant);s.grid=Array.from({length:boardFor(s).rows},()=>Array(boardFor(s).cols).fill(null));s.mowers=Array(boardFor(s).rows).fill(true);\n s.sun=level.initialSun;s.spawnTimer=level.spawnInterval;s.skyTimer=lab?Infinity:8;s.autoCollectSun=true;s.message=lab?'实验室：无限阳光、无卡牌冷却，自由召唤僵尸':'自定义关卡：独立测试，不影响正式进度';return s;\n}\nexport function sandboxSetCard(s,id,index=0){if(!s?.sandbox||s.sandbox.kind!=='lab'||!getPlant(id))return false;const n=Math.max(0,Math.min(s.decks.length,Math.trunc(index)||0)),old=s.decks.findIndex(p=>p.id===id);if(old>=0&&old!==n)s.decks.splice(old,1);s.decks.splice(Math.min(n,s.decks.length),1,getPlant(id));s.decks=s.decks.slice(0,10);s.cooldowns={};return true;}\n// R64: quote",
      " return s;\n}\n// R64: quote"
    ],
    [
      "n.mysteryCooldown=s.mysteryCooldown||0;n.r96Stats=s.r96Stats;n.r96Seq=s.r96Seq||0;\n // The formation",
      "n.mysteryCooldown=s.mysteryCooldown||0;\n // The formation"
    ],
    [
      "const value=plantSunAmount(s,travelSunValue(s,amount),sky);if(!sky)creditPlantSun(s,value);s.suns.push({id:seedIndex++,x,y:sky?-30:y-22,target:y,amount:value,life:11,phase:rnd(0,5)});",
      "s.suns.push({id:seedIndex++,x,y:sky?-30:y-22,target:y,amount:travelSunValue(s,amount),life:11,phase:rnd(0,5)});"
    ],
    [
      "const previous=s.grid[row]?.[col],previousId=previous?.id,placed=plantHereInternal(s,row,col,id,options);\n if(placed&&!options.preview&&previous&&id&&hasR96Trait(s,'融合治疗')){const next=s.grid[row]?.[col],recipe=recipeForMode(s.mode,previousId,id);if(next&&recipe?.id===next.id)next.hp=Math.max(next.hp,next.maxHp);}\n if(placed&&!options.preview&&s.sandbox?.kind==='lab'){s.sun=999999;s.cooldowns={};s.specialCooldown=s.mysteryCooldown=0;}",
      "const previous=s.grid[row]?.[col],placed=plantHereInternal(s,row,col,id,options);"
    ],
    [
      "if(hasR96Trait(s,'植物回收'))s.sun+=Math.floor(costFor(cur.id)/2);\n   leavePumpkinShell(s,row,col,cur);s.shovel=false;s.tool='seed';message(s,'植物已移除');return true;",
      "leavePumpkinShell(s,row,col,cur);s.shovel=false;s.tool='seed';message(s,'植物已移除');return true;"
    ],
    [
      "price=s.sandbox?.kind==='lab'?0:mystery?costFor(item.id):",
      "price=mystery?costFor(item.id):"
    ],
    [
      "if(!s.sleepPlanting)withPlantSource(s,created,()=>plantEntryEffect(s,created,row));",
      "if(!s.sleepPlanting)plantEntryEffect(s,created,row);"
    ],
    [
      "function leaderAwareDamage(s,z,damage){const before=z.hp,n=leaderDamage(s,z,damage*sourceDamageScale(s));z.hp-=n;if(LEADER_ZOMBIES[z.type])z.armor=Math.max(0,(z.armor||0)-n);recordPlantDamage(s,z,before);}",
      "function leaderAwareDamage(s,z,damage){const n=leaderDamage(s,z,damage);z.hp-=n;if(LEADER_ZOMBIES[z.type])z.armor=Math.max(0,(z.armor||0)-n);}"
    ],
    [
      "export function activatePlant(s,r,c){const p=s.grid[r]?.[c];return p?withPlantSource(s,p,()=>activatePlantInternal(s,r,c)):false;}\nfunction activatePlantInternal(s,r,c){",
      "export function activatePlant(s,r,c){"
    ],
    [
      "export function activateTravelPlant(s,r,c){const p=s.grid[r]?.[c];return p?withPlantSource(s,p,()=>activateTravelPlantInternal(s,r,c)):false;}\nfunction activateTravelPlantInternal(s,r,c){",
      "export function activateTravelPlant(s,r,c){"
    ],
    [
      "const gatling=isClusterGun(spec.id)||denseTravel(spec.id)||spec.r96Gatling;",
      "const gatling=isClusterGun(spec.id)||denseTravel(spec.id);"
    ],
    [
      "const hits=s.zombies.filter(z=>z.hp>0&&z.row===r&&Math.abs(z.x-x)<BOARD.cw*.52&&(!(travelRock(p.id)||spec.sunOnSpike||spec.spikeCharge)||(!z.charmed&&!z.airborne)));",
      "const hits=s.zombies.filter(z=>z.hp>0&&z.row===r&&Math.abs(z.x-x)<BOARD.cw*.52&&(!travelRock(p.id)||(!z.charmed&&!z.airborne)));"
    ],
    [
      "for(const z of hits){const before=z.hp;leaderAwareDamage(s,z,p.id==='travel-steel-rock'?steelDamage(s,spec.spike.damage):spec.spike.damage);const actual=Math.max(0,before-Math.max(0,z.hp));if(actual>0&&spec.sunOnSpike)addSun(s,x,y-35,spec.sunOnSpike);if(spec.spikeCharge)p.spikeChargeTotal=(p.spikeChargeTotal||0)+actual;",
      "for(const z of hits){leaderAwareDamage(s,z,p.id==='travel-steel-rock'?steelDamage(s,spec.spike.damage):spec.spike.damage);"
    ],
    [
      "if(hits.length){p.spikeTimer=spec.spike.interval;if(travelRock(p.id)||p.id==='solar-spike'||spec.spikeCharge)p.attackFx=.24;}\n   if(spec.spikeCharge)while((p.spikeChargeTotal||0)>=spec.spikeCharge){p.spikeChargeTotal-=spec.spikeCharge;boom(s,x,y,spec.spikeBlast.damage,spec.spikeBlast.radius);p.attackFx=.5;}",
      "if(hits.length){p.spikeTimer=spec.spike.interval;if(travelRock(p.id)||p.id==='solar-spike')p.attackFx=.24;}"
    ],
    [
      "if(p.id==='blastlight-chomper'){const a=plantSunAmount(s,50);s.sun+=a;creditPlantSun(s,a);}",
      "if(p.id==='blastlight-chomper')s.sun+=50;"
    ],
    [
      "b.hit.add(z.id);boom(s,z.x,z.y,damage,radius);const a=plantSunAmount(s,25);s.sun+=a;creditPlantSun(s,a);",
      "b.hit.add(z.id);boom(s,z.x,z.y,damage,radius);s.sun+=25;"
    ],
    [
      "function r29Hit(s,z,damage){if(z.hp<=0||z.charmed||z.dead)return;const before=z.hp;damage=leaderDamage(s,z,damage*sourceDamageScale(s));z.hitFx=.26;if(ZOMBIE_TYPES[z.type]?.nextForm&&z.armor>0){const n=Math.min(z.armor,damage);z.armor-=n;z.hp-=n;if(z.armor<=0){z.nestOpened=true;z.hp=0;}}else{z.hp-=damage;z.armor=Math.max(0,(z.armor||0)-damage);}recordPlantDamage(s,z,before);}",
      "function r29Hit(s,z,damage){if(z.hp<=0||z.charmed||z.dead)return;damage=leaderDamage(s,z,damage);z.hitFx=.26;if(ZOMBIE_TYPES[z.type]?.nextForm&&z.armor>0){const n=Math.min(z.armor,damage);z.armor-=n;z.hp-=n;if(z.armor<=0){z.nestOpened=true;z.hp=0;}}else{z.hp-=damage;z.armor=Math.max(0,(z.armor||0)-damage);}}"
    ],
    [
      "for(const b of s.bullets){\n  const previousSource=beginBulletSource(s,b);try{\n  if(b.delay>0)",
      "for(const b of s.bullets){\n  if(b.delay>0)"
    ],
    [
      "const beforeHit=z.hp,hitDamage=leaderDamage(s,z,sourceDamageScale(s)*coldImpactDamage(b,z)*",
      "const hitDamage=leaderDamage(s,z,coldImpactDamage(b,z)*"
    ],
    [
      "}else{z.hp-=hitDamage;if(z.armor>0)z.armor=Math.max(0,z.armor-hitDamage);}\n   recordPlantDamage(s,z,beforeHit);\n   if(s.mode==='travel'",
      "}else{z.hp-=hitDamage;if(z.armor>0)z.armor=Math.max(0,z.armor-hitDamage);}\n   if(s.mode==='travel'"
    ],
    [
      " s.bullets=s.bullets.filter(b=>b.life>0",
      " s.bullets=s.bullets.filter(b=>b.life>0"
    ],
    [
      "   b.life=-1;\n  }\n  }finally{endBulletSource(s,previousSource);}\n }\n s.bullets=s.bullets.filter",
      "   b.life=-1;\n  }\n }\n s.bullets=s.bullets.filter"
    ],
    [
      "s.kills++;if(s.classic&&z.r96KillReward>0&&!z.charmed)s.classic.points=Math.round((s.classic.points+z.r96KillReward)*10000)/10000;\n   particles",
      "s.kills++;\n   particles"
    ],
    [
      "if(spec.leader)s.hasLeaders=true;\n if(hasR96Trait(s,'极限挑战')&&!s.zombies.at(-1).charmed){const z=s.zombies.at(-1);z.hp*=2;z.maxHp*=2;z.armor*=2;}\n}",
      "if(spec.leader)s.hasLeaders=true;\n}"
    ],
    [
      "const before=p.hp;withPlantSource(s,p,()=>updatePlant(s,p,r,c,dt));",
      "const before=p.hp;updatePlant(s,p,r,c,dt);"
    ],
    [
      "if(s.sandbox?.kind==='lab'){s.sun=999999;s.cooldowns={};s.specialCooldown=s.mysteryCooldown=0;s.gloveCooldown={plant:0,zombie:0};if(s.phase==='lost'){s.phase='playing';s.zombies=s.zombies.filter(z=>z.x>=BOARD.x-96);s.mowers.fill(true);}}\n if(s.phase==='lost')s.failed=true;\n else if(level",
      "if(s.phase==='lost')s.failed=true;\n else if(level"
    ],
    [
      "s.levelId===MYSTERY_CHALLENGE_ID||s.levelId===CHERRY_CHALLENGE_ID||s.levelId===SPIKE_CHALLENGE_ID)",
      "s.levelId===MYSTERY_CHALLENGE_ID||s.levelId===CHERRY_CHALLENGE_ID)"
    ]
  ]
};

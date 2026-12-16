// Exact R2-19 deltas against 0161aee. Every earlier source and image hash stays pinned.
export const R2_19_EDITS={
  "src/art-audit.js": [
    [
      "2-11-full-line-art.js';\nimport {R2_19_PUFF_IDS} from './r2-19-puff-art.js';\nconst current=new Set([.",
      "2-11-full-line-art.js';\nconst current=new Set([."
    ],
    [
      "dicated=new Set([...R2_19_PUFF_IDS,...R2_18_GARLIC_IDS,...R2_17_ME",
      "dicated=new Set([...R2_18_GARLIC_IDS,...R2_17_ME"
    ]
  ],
  "src/engine.js": [
    [
      "storical endless saves.\nimport {puffCount,puffMembers,normalizePuffs,appendPuff,takePuff,singlePuff,puffGeometry,puffBodyScale,isDensePuff} from './r87-dense.js';\nimport {MYSTERY_CHALLENG",
      "storical endless saves.\nimport {puffCount,puffMembers,normalizePuffs,appendPuff,takePuff,singlePuff,puffGeometry} from './r87-dense.js';\nimport {MYSTERY_CHALLENG"
    ],
    [
      "RD&&(row===2||row===3);\n// A land mine or spike can absorb aquatic kelp as an ingredient on dry ground.\n// Other recipes must still validate the incoming card (including pot upgrades).\nfunction landKelp(spec){return !!(spec?.tangleLandMine||spec?.landKelpSpike);}\nfunction kelpTerrain(s,row,spec){\n if(landKelp(spec))return !waterRow(s,row);\n if(spec?.waterOnly||spec?.doomKelp||spec?.spicyKelp||spec?.squashKelp)return waterRow(s,row);\n return true;\n}\nfunction materialTerrain(s,row,item,cur,recipe){\n return poolTerrain(s,row,item.id==='tangle'&&landKelp(recipe)?recipe:item,cur);\n}\nfunction poolTerrain(s,row,item,cur){if(!kelpTerrain(s,row,item))return false;if(boardFor(s).terrain==='roof')return roofTerrain(item,cur);if(boardFor(s)!==POOL_BOARD)return true;if(s.mode==='travel'&&['travel-ice-rock','travel-fire-rock','travel-steel-rock','travel-magic-cattail'].includes(item.id)&&waterRow(s,row))return false;const aquatic=item.platform==='water'||item.waterPreferred;if(!waterRow(s,row))return !aquatic;if(aquatic)return item.platform!=='water'||!cur;return item.platform!=='roof'&&!!cur&&(cur.platform==='water'||getPlant(cur.id)?.waterPreferred);}\nfunction zombieTerrain(s",
      "RD&&(row===2||row===3);\nfunction poolTerrain(s,row,item,cur){if((item.doomKelp||item.spicyKelp||item.squashKelp)&&!waterRow(s,row))return false;if(boardFor(s).terrain==='roof')return roofTerrain(item,cur);if(boardFor(s)!==POOL_BOARD)return true;if(s.mode==='travel'&&['travel-ice-rock','travel-fire-rock','travel-steel-rock','travel-magic-cattail'].includes(item.id)&&waterRow(s,row))return false;const aquatic=item.platform==='water'||item.waterPreferred;if(!waterRow(s,row))return !aquatic;if(aquatic)return item.platform!=='water'||!cur;return item.platform!=='roof'&&!!cur&&(cur.platform==='water'||getPlant(cur.id)?.waterPreferred);}\nfunction zombieTerrain(s"
    ],
    [
      ".hp>0&&getPlant(p.id)){\n   sun+=(p.id==='spore-shroom'&&p.sporeSpawned?0:costFor(p.id))*puffCount(p);\n  }\n  const platform=att",
      ".hp>0&&getPlant(p.id)){\n   sun+=(p.id==='spore-shroom'&&p.sporeSpawned?0:costFor(p.id))*(denseTravel(p.id)?Math.max(1,Math.min(3,Math.floor(p.stacks||1))):1);\n  }\n  const platform=att"
    ],
    [
      "id];}\n return placed;\n}\nfunction inheritDensity(source,result){\n if(!source||!isDensePuff(source.id))return;\n if(!isDensePuff(result.id)){\n  // Iron squad consumes three members to create a single new unit.\n  if(result.id==='sun-shroom')result.stacks=puffCount(source);\n  return;\n }\n const [first,...rest]=puffMembers(source);\n // Converting a healthy mushroom to the armoured variant must give it\n // its new max HP. Carry the fraction already missing on each body.\n const inherit=m=>({hp:Math.max(1,Math.round(result.maxHp*m.hp/source.maxHp)),fireTimer:m.fireTimer});\n Object.assign(result,inherit(first));\n for(const m of rest)appendPuff(result,inherit(m));\n}\nfunction plantHereIntern",
      "id];}\n return placed;\n}\nfunction plantHereIntern"
    ],
    [
      "sionCards[item.id];}\n }\n const candidate=cur?recipeForMode(s.mode,cur.id,item.id):null;\n if(candidate&&!battleCanUse(s,candidate.id,true)){if(!options.preview)message(s,'尚未解锁：'+candidate.name+'，请先完成对应试炼或获得所需词条');return false;}\n if(item.giantProduct||!materialTerrain(s,row,item,cur,candidate))return false;\n const blockedByGrave=s.",
      "sionCards[item.id];}\n }\n if(item.giantProduct||!poolTerrain(s,row,item,cur))return false;\n const blockedByGrave=s."
    ],
    [
      "xt=createPlant(result);\n  if(cur){if(cur.pumpkinShell)copyShell(next,cur);if(attachedPlatform(cur))copyPlatform(next,cur);inheritDensity(cur,next);s.solved.add(result.id);}\n  s.grid[row][col]=next;",
      "xt=createPlant(result);\n  if(cur){if(cur.pumpkinShell)copyShell(next,cur);if(attachedPlatform(cur))copyPlatform(next,cur);next.stacks=cur.stacks||1;s.solved.add(result.id);}\n  s.grid[row][col]=next;"
    ],
    [
      "ns.preview)return true;\n  cur.boostLeft=16;cur.fireTimer=0;if(isDensePuff(cur.id))for(const m of cur.denseExtras||[])m.fireTimer=0;cur.sunTimer=Math.min(cur.sunTimer||8,2);\n  s.sun-=price;resetCool",
      "ns.preview)return true;\n  cur.boostLeft=16;cur.fireTimer=0;cur.sunTimer=Math.min(cur.sunTimer||8,2);\n  s.sun-=price;resetCool"
    ],
    [
      "7c',24);return true;\n }\n const fusion=cur?battle",
      "7c',24);return true;\n }\n const candidate=cur?recipeForMode(s.mode,cur.id,item.id):null;\n if(candidate&&!battleCanUse(s,candidate.id,true)){if(!options.preview)message(s,'尚未解锁：'+candidate.name+'，请先完成对应试炼或获得所需词条');return false;}\n const fusion=cur?battle"
    ],
    [
      "s,cur.id,item.id):null;\n if(!kelpTerrain(s,row,fusion))return false;\n if(cur&&mysteryForm(cur",
      "s,cur.id,item.id):null;\n if((fusion?.doomKelp||fusion?.spicyKelp||fusion?.squashKelp)&&!waterRow(s,row))return false;\n if(cur&&mysteryForm(cur"
    ],
    [
      "甲装配完成');return true;\n }\n if(cur&&cur.id===item.id&&isDensePuff(cur.id)){\n  if(puffCount(cur)>=3)return false;\n  if(options.preview)return true;\n  appendPuff(cur);\n  s.sun-=price;resetCooldown();s.lastPlanted=id;\n  message(s,'密植 '+puffCount(cur)+'/3');return true;\n }\n if(cur&&(!fusion||(!",
      "甲装配完成');return true;\n }\n if(cur&&cur.id===item.id&&(cur.id==='puff'||denseTravel(cur.id))&&cur.stacks<3){\n if(options.preview)return true;\n  if(cur.id==='puff')appendPuff(cur);else cur.stacks++;if(denseTravel(cur.id)||replant)s.sun-=price;resetCooldown();s.lastPlanted=id;message(s,'小喷菇密植 '+cur.stacks+'/3');return true;\n }\n if(cur&&(!fusion||(!"
    ],
    [
      "yPlatform(created,cur);\n if(fusion)inheritDensity(cur,created);\n if(fusion){\n   // Fusio",
      "yPlatform(created,cur);\n if(cur&&(cur.id==='puff'||denseTravel(cur.id))&&fusion)created.stacks=cur.stacks||1;\n if(fusion){\n   // Fusio"
    ],
    [
      "gloveCollective===true;\n  const split=!collective&&isDensePuff(source.id)&&puffCount(source)>1;\n  const memberIndex=Math",
      "gloveCollective===true;\n  const split=!collective&&source.id==='puff'&&puffCount(source)>1;\n  const memberIndex=Math"
    ],
    [
      "ther?.id))return false;\n  const proposed=other?recipeForMode(s.mode,other.id,plant.id):null;\n  if(!materialTerrain(s,row,movingSpec,other,proposed))return false;\n  if(isDensePuff(plant.id)&&other?.id===plant.id){\n   if(puffCount(other)>=",
      "ther?.id))return false;\n  if(!poolTerrain(s,row,movingSpec,other))return false;\n  if(plant.id==='puff'&&other?.id==='puff'){\n   if(puffCount(other)>="
    ],
    [
      "/3);s.glovePickup=null;\n   message(s,'密植 '+puffCount(other)+'/3');if(s.mode==='adventure')advanceTutorial(s);return true;\n  }\n  const proposed=oth",
      "/3);s.glovePickup=null;\n   message(s,'小喷菇密植 '+other.stacks+'/3');if(s.mode==='adventure')advanceTutorial(s);return true;\n  }\n  const proposed=oth"
    ],
    [
      "ial(s);return true;\n  }\n  if(proposed&&!battleCa",
      "ial(s);return true;\n  }\n  const proposed=other?recipeForMode(s.mode,other.id,plant.id):null;\n  if(proposed&&!battleCa"
    ],
    [
      "ther.id,plant.id):null;\n  if(!kelpTerrain(s,row,recipe))return false;\n  if((plant.id===NUCLEAR",
      "ther.id,plant.id):null;\n  if((recipe?.doomKelp||recipe?.spicyKelp||recipe?.squashKelp)&&!waterRow(s,row))return false;\n  if((plant.id===NUCLEAR"
    ],
    [
      "parts,...plant.parts]);\n   inheritDensity(other,result);\n   if(attachedPlatform(o",
      "parts,...plant.parts]);\n   if(attachedPlatform(o"
    ],
    [
      "c),spec=getPlant(p.id);\n if(isDensePuff(p.id)&&puffCount(p)>1&&!s.craters.some(k=>k.row===r&&k.col===c&&k.life>0)){\n  if(!p.sleeping&&spec.onDeathExplosion)boom(s,x,y,spec.onDeathExplosion.damage,spec.onDeathExplosion.radius);\n  takePuff(p,0);particle",
      "c),spec=getPlant(p.id);\n if(p.id==='puff'&&puffCount(p)>1&&!s.craters.some(k=>k.row===r&&k.col===c&&k.life>0)){\n  takePuff(p,0);particle"
    ],
    [
      ",spec,row,col);return;}\n const travelDoom=s.mode==='travel'&&spec.id==='doom-gatling';const doomFlags=s.levelId===TRAVEL_ONE.id?s.flags:0;\n const {x,y}=center(s,row,col),count=burstIndex!==null?1:spec.shots||1;\n const reach=spec.laneRe",
      ",spec,row,col);return;}\n const travelDoom=s.mode==='travel'&&spec.id==='doom-gatling';const doomFlags=s.levelId===TRAVEL_ONE.id?s.flags:0;const dense=denseTravel(spec.id);\n const {x,y}=center(s,row,col),count=burstIndex!==null?(dense?Math.min(3,p.stacks||1):1):spec.shots||1;\n const reach=spec.laneRe"
    ],
    [
      "antiAir:!!spec.antiAir,\n   bouncesLeft:spec.kelpBounce?1:spec.id==='corn-taco'?2:0,lobElapsed:0,lobDuration:flightDuration,lobHeight:spec.lob?Math.min(118,38+distance*.11):0,\n   lobTargetX:target?.x?",
      "antiAir:!!spec.antiAir,\n   bouncesLeft:spec.id==='corn-taco'?2:0,lobElapsed:0,lobDuration:flightDuration,lobHeight:spec.lob?Math.min(118,38+distance*.11):0,\n   lobTargetX:target?.x?"
    ],
    [
      "tun:spec.butterStun||0,\n   poison:spec.poison||0,charmChance:spec.charmChance||0,homing:!!spec.homing,kelpHit:!!spec.kelpHit,kelpLandHit:!!spec.landKelpSpike,kelpSplash:!!spec.kelpSplash,kelpBounce:!!spec.kelpBounce,garlicCactus:!!spec.garlicCactus,\n   hitSun:spec.hitSunEve",
      "tun:spec.butterStun||0,\n   poison:spec.poison||0,charmChance:spec.charmChance||0,homing:!!spec.homing,\n   hitSun:spec.hitSunEve"
    ],
    [
      "nt(s,p,r,c,dt);return;}\n if(isDensePuff(p.id)&&!spec.instant&&(p.id==='puff'||puffCount(p)>1)){\n  if(p.hp<=0){removePlan",
      "nt(s,p,r,c,dt);return;}\n if(p.id==='puff'){\n  if(p.hp<=0){removePlan"
    ],
    [
      "Plant(s,r,c,p);return;}\n  if(!Array.isArray(p.denseExtras)||p.denseExtras.length!==puffCount(p)-1||p.stacks!==1)normalizePuffs(p);\n  const members=puffMembers(p),B=boardFor(s),boost=p.boostLeft;\n  const spent=[];\n  for(let i=0;i<members.",
      "Plant(s,r,c,p);return;}\n  if(!Array.isArray(p.denseExtras)||p.denseExtras.length!==puffCount(p)-1)normalizePuffs(p);\n  const members=puffMembers(p),B=boardFor(s);\n  p.boostLeft=Math.max(0,(p.boostLeft||0)-dt);\n  const target=s.zombies.some(z=>z.hp>0&&!z.dead&&!z.charmed&&!z.airborne&&!z.submerged&&z.row===r&&z.x>x+8&&z.x<x+spec.range*B.cw);\n  for(let i=0;i<members."
    ],
    [
      ";i<members.length;i++){\n   const m=members[i];\n   if(i){\n    m.age+=dt;m.attackFx=Math.max(0,m.attackFx-dt);m.hurtFx=Math.max(0,m.hurtFx-dt);\n    // The original combat modules read these tile properties, while their\n    // action clocks live on the member. Never update armour/buffs twice.\n    m.id=p.id;m.stacks=1;m.platform=p.platform;m.boostLeft=boost;\n    m.r55MagnetLeft=p.r55MagnetLeft;m.r55MagnetStacks=p.r55MagnetStacks;\n   }\n   m.attackFx=.24;m",
      ";i<members.length;i++){\n   const m=members[i];if(i){m.age+=dt;m.attackFx=Math.max(0,(m.attackFx||0)-dt);m.hurtFx=Math.max(0,(m.hurtFx||0)-dt);}\n   m.fireTimer=Math.max(0,(m.fireTimer||0)-dt);\n   if(!target||m.fireTimer>1e-8||s.bullets.length>=600)continue;\n   const before=s.bullets.length;shoot(s,p,spec,r,c);\n   const g=puffGeometry(p,B,r,c,i);\n   for(let j=before;j<s.bullets.length;j++){\n    const b=s.bullets[j];b.x=b.originX=g.x+32*g.scale;b.y=b.originY=g.y-31*g.scale;\n   }\n   m.attackFx=.24;m"
    ],
    [
      "p.r55MagnetStacks;\n   }\n   const start=s.bullets.length;\n   if(updatePlantAction(s,m,spec,r,c,dt,x,y,true))spent.push(i);\n   if(s.bullets.length>start){\n    const g=puffGeometry(p,B,r,c,i);\n    const y0=B.y+(r+.78)*B.ch-(p.platform?8:0),scale=members.length===1?1:puffBodyScale(p.id);\n    for(let j=start;j<s.bullets.length;j++){\n     const b=s.bullets[j];\n     if(b.artPlantId!==p.id)continue;\n     // Project each body's own ports using the same transform as paintPlant.\n     if(b.visualLaunchX!=null&&b.visualLaunchY!=null){\n      // Travel bursts interpolate from their individual ports to a common\n      // collision lane. Preserve that lane and rescale only the visual offset.\n      b.visualLaunchX=g.x+(b.x+b.visualLaunchX-x)*scale-b.x;\n      b.visualLaunchY=g.y+(b.y+b.visualLaunchY-y0)*scale-b.y;\n      continue;\n     }\n     const dx=b.r35X!=null?b.r35X-x:32*g.scale/scale;\n     const dy=b.r35Y!=null?b.r35Y-y0:-31*g.scale/scale;\n     b.x=b.originX=g.x+dx*scale;\n     b.y=b.originY=g.y+dy*scale+(spec.shots>1&&!denseTravel(p.id)?(j-start-(spec.shots-1)/2)*9:0);\n     b.visualLaunchX=0;b.visualLaunchY=0;\n     if(b.r35X!=null){b.r35X=b.x;b.r35Y=b.y;}\n    }\n   }\n  }\n  return;\n }\n if(p.i",
      "p.r55MagnetStacks;\n   }\n   m.attackFx=.24;m.fireTimer=(spec.interval||1.5)*(p.boostLeft>0?.55:1);\n  }\n  return;\n }\n if(p.i"
    ],
    [
      "5Y=b.y;}\n    }\n   }\n  }\n  for(let i=spent.length-1;i>=0;i--)if(!takePuff(p,spent[i]))leavePumpkinShell(s,r,c,p);\n  return;\n }\n if(p.id===",
      "5Y=b.y;}\n    }\n   }\n  }\n  return;\n }\n if(p.id==="
    ],
    [
      "(s,r,c,p);\n  return;\n }\n updatePlantAction(s,p,spec,r,c,dt,x,y,false);\n}\n// Run the original action (including travel traits, timed bursts, chewing,\n// and mine triggers) once per body. A consumed member leaves its neighbours.\nfunction updatePlantAction(s,p,spec,r,c,dt,x,y,denseMember){\n if(p.id===NUCLEAR_NUT){",
      "(s,r,c,p);\n  return;\n }\n if(p.id===NUCLEAR_NUT){"
    ],
    [
      "growAfter)p.grown=true;\n if(spec.tangleWaterMine){\n  if(waterRow(s,r)){\n   const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);\n   if(victim){\n    if(!leaderImmune(victim)){const before=victim.hp;victim.hp=0;victim.armor=0;markBodyNestOpened(victim);recordPlantDamage(s,victim,before);}\n    boom(s,x,y,600,1.5);leavePumpkinShell(s,r,c,p);return;\n   }\n  }\n  return;\n }\n if(spec.tangleLandMine){\n  if(p.age>=((spec.mine?.arm)||9.5)){\n   const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);\n   if(victim){\n    if(!leaderImmune(victim)){const before=victim.hp;victim.hp=0;victim.armor=0;markBodyNestOpened(victim);recordPlantDamage(s,victim,before);}\n    boom(s,x,y,600,.74);leavePumpkinShell(s,r,c,p);return;\n   }\n  }\n  return;\n }\n if(spec.waterSeedling){\n  const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);\n  if(victim){\n   // A target directly on the seedling can already be behind its tip.\n   const originX=Math.min(x+22,victim.x-8);\n   for(let i=0;i<30&&s.bullets.length<600;i++){\n    const originY=y-24+((i%6)-2.5)*5;\n    s.bullets.push({x:originX,y:originY,originX,originY,row:r,damage:20,life:2.4,speed:325,icon:'pea',artPlantId:p.id,kelpHit:true,hit:new Set(),torchCells:new Set(),range:Infinity});\n   }\n   removePlant(s,r,c,p);p.attackFx=.5;particles(s,x,y-28,'#80d8ca',24);\n  }\n  return;\n }\n if(spec.kelpBurst){\n  p.kelpBurstTimer=Math.max(0,(p.kelpBurstTimer??1)-dt);\n  if(p.kelpBurstTimer<=1e-8){\n   const targets=s.zombies.filter(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&waterRow(s,z.row)&&z.x>x&&z.x-x<=spec.kelpBurstRange*BOARD.cw);\n   if(targets.length){\n    const phase=p.kelpBurstPhase||0;\n    for(const z of targets){\n     const bonus=applyKelpStack(s,z,false,phase===0?1:0);\n     leaderAwareDamage(s,z,spec.kelpBurstDamage||30);\n     if(phase===1&&z.hp>0)leaderAwareDamage(s,z,5*(z.kelpValue||0));\n     if(phase===2&&z.hp>0)z.x=Math.min(BOARD.x+boardFor(s).w+50,z.x+35);\n     if(bonus>0&&z.hp>0)leaderAwareDamage(s,z,bonus);\n     if(z.hp<=0)spawnKelpSeedling(s,z);\n    }\n    p.kelpBurstPhase=(phase+1)%3;p.kelpBurstTimer=1;p.attackFx=.24;particles(s,x,y-36,'#8ccee0',12);\n   }else{p.kelpBurstPhase=0;p.kelpBurstTimer=.15;}\n  }\n  return;\n }\n if(spec.kelpSpike||spec.landKelpSpike){\n  p.kelpSpikeTimer=Math.max(0,(p.kelpSpikeTimer??0)-dt);\n  if(p.kelpSpikeTimer<=1e-8){\n   const hits=s.zombies.filter(z=>z.hp>0&&!z.dead&&!z.charmed&&!z.airborne&&z.row===r&&Math.abs(z.x-x)<BOARD.cw*.52&&(!spec.kelpSpike||waterRow(s,z.row))&&(!spec.landKelpSpike||!waterRow(s,z.row)));\n   for(const z of hits){\n    const bonus=applyKelpStack(s,z,!!spec.landKelpSpike);\n    leaderAwareDamage(s,z,spec.spike.damage);\n    if(bonus>0&&z.hp>0)leaderAwareDamage(s,z,bonus);\n    if(z.hp<=0)spawnKelpSeedling(s,z);\n    if(spec.kelpSpike&&['zomboni','bobsled'].includes(z.type))p.hp=Math.max(1,p.hp-10);\n    particles(s,z.x,z.y-14,'#8bc9b4',2);\n   }\n   if(hits.length){p.kelpSpikeTimer=spec.spike.interval;p.attackFx=.2;}\n  }\n  return;\n }\n if(spec.cactusKelp){\n  p.cactusKelpTimer=Math.max(0,(p.cactusKelpTimer??10)-dt);\n  if(p.cactusKelpTimer<=1e-8){\n   const flyer=s.zombies.find(z=>z.hp>0&&!z.dead&&!z.charmed&&z.airborne&&z.row===r);\n   if(flyer){\n    const maxHp=flyer.maxHp,before=flyer.hp;flyer.hp=0;flyer.airborne=false;recordPlantDamage(s,flyer,before);markBodyNestOpened(flyer);\n    const below=s.zombies.find(z=>z.hp>0&&!z.dead&&!z.charmed&&!z.airborne&&z.row===r&&Math.abs(z.x-flyer.x)<BOARD.cw*.55);\n    if(below)leaderAwareDamage(s,below,maxHp);\n    particles(s,flyer.x,flyer.y,'#74d8c7',18);\n   }\n   p.cactusKelpTimer=10;\n  }\n }\n if(spec.squashKelp){\n  ",
      "growAfter)p.grown=true;\n if(spec.squashKelp){\n  "
    ],
    [
      "x(0,p.kelpCooldown-dt);\n  if(!waterRow(s,r)){if(!spec.superKelp)return;}\n  else if(p.kelpCooldown<=1e-8){\n   const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&!leaderImmune(z)&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);\n   if(victim){\n    const hitX=victim.x,before=victim.hp;victim.hp=0;victim.armor=0;markBodyNestOpened(victim);recordPlantDamage(s,victim,before);\n    for(const z of s.zombies)if(z!==victim&&!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&Math.abs(z.x-hitX)<=BOARD.cw*21/135)leaderAwareDamage(s,z,600);\n    p.kelpCharges--;p.kelpCooldown=1;p.attackFx=.24;particles(s,hitX,y,'#73d9ce',14);\n    if(!p.kelpCharges){removePlant(s,r,c,p);return;}\n   }else if(!spec.superKelp)return;\n  }else if(!spec.superKelp)return;\n  if(!spec.superKelp)return;\n }\n if(spec.doomKelp||sp",
      "x(0,p.kelpCooldown-dt);\n  if(!waterRow(s,r)||p.kelpCooldown>1e-8)return;\n  const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&!leaderImmune(z)&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);\n  if(!victim)return;\n  const hitX=victim.x,before=victim.hp;victim.hp=0;victim.armor=0;markBodyNestOpened(victim);recordPlantDamage(s,victim,before);\n  // Wiki mechanism specifies 21px of the original 135px tile, centered on the drowned target.\n  for(const z of s.zombies)if(z!==victim&&!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&Math.abs(z.x-hitX)<=BOARD.cw*21/135)leaderAwareDamage(s,z,600);\n  p.kelpCharges--;p.kelpCooldown=1;p.attackFx=.24;particles(s,hitX,y,'#73d9ce',14);\n  if(!p.kelpCharges)removePlant(s,r,c,p);\n  return;\n }\n if(spec.doomKelp||sp"
    ],
    [
      "tangle.range*BOARD.cw);\n  if(victim){leaderAwareDamage(s,victim,spec.tangle.damage);leavePumpkinShell(s,r,c,p);particles(s,x,y,'#73d9ce',14);return;}\n }\n if(spec.gloom){\n  p.",
      "tangle.range*BOARD.cw);\n  if(victim){victim.hp-=spec.tangle.damage;leavePumpkinShell(s,r,c,p);particles(s,x,y,'#73d9ce',14);return;}\n }\n if(spec.gloom){\n  p."
    ],
    [
      "73d9ce',14);return;}\n }\n if(spec.kelpTorch||spec.cactusKelp)return;\n if(spec.gloom){\n  p.glo",
      "73d9ce',14);return;}\n }\n if(spec.gloom){\n  p.glo"
    ],
    [
      "ant.kind==='ice-doom'){\n       for(let member=0;member<puffCount(p);member++)boom(s,x,y,spec.instant.damage,spec.instant.radius||3.7);\n       if(spec.instant.k",
      "ant.kind==='ice-doom'){\n       boom(s,x,y,spec.instant.damage,spec.instant.radius||3.7);\n       if(spec.instant.k"
    ],
    [
      ",r,c,p);return;\n   }\n }\n if(spec.lightSquash){\n  const level=lightLevel(s,r,c,getPlant),B=boardFor(s);\n  const minX=level>=2?B.x:level===1?x-2*B.cw:x-.24*B.cw;\n  const maxX=level>=2?B.x+B.w:level===1?x+2*B.cw:x+spec.squash.range*B.cw;\n  const enemy=s.zombies.find(z=>z.hp>0&&!z.dead&&!z.charmed&&z.row===r&&z.x>=minX&&z.x<=maxX);\n  if(enemy){\n   p.squashWindup+=dt;\n   if(p.squashWindup>.55){\n    boom(s,enemy.x,y,1800+600*level,spec.squash.radius);\n    if(level>0&&Math.random()<.02*(level+1))s.cooldowns[p.id]=0;\n    leavePumpkinShell(s,r,c,p);return;\n   }\n  }else if(level>0){\n   p.squashWindup+=dt;\n   if(p.squashWindup>.55){s.cooldowns[p.id]=0;leavePumpkinShell(s,r,c,p);return;}\n  }else p.squashWindup=0;\n  return;\n }\n if(spec.squash){\n   con",
      ",r,c,p);return;\n   }\n }\n if(spec.squash){\n   con"
    ],
    [
      "-38,spec.sunOnExplode);\n     if(denseMember)return true;\n     leavePumpkinShell(s",
      "-38,spec.sunOnExplode);\n     leavePumpkinShell(s"
    ],
    [
      "-40,spec.sunOnExplode);\n   if(denseMember)return true;\n   leavePumpkinShell(s,r",
      "-40,spec.sunOnExplode);\n   leavePumpkinShell(s,r"
    ],
    [
      "ge){\n  p.fireTimer-=dt;\n  if(p.fireTimer<=(denseMember?1e-8:0)&&!(p.burstRemaining>0)&&(!denseMember||s.bullets.length<600)){\n   const afraid=spec.sca",
      "ge){\n  p.fireTimer-=dt;\n  if(p.fireTimer<=0&&!(p.burstRemaining>0)){\n   const afraid=spec.sca"
    ],
    [
      "(z=>z.hp>0&&!z.charmed)\n    : s.zombies.some(z=>!z.dead&&!z.charmed&&(!denseMember||(z.hp>0&&!z.submerged))&&\n      Math.abs(z.row-r)<",
      "(z=>z.hp>0&&!z.charmed)\n    : s.zombies.some(z=>!z.dead&&!z.charmed&&\n      Math.abs(z.row-r)<"
    ],
    [
      "unceCornRoll(s,b,from){\n if(!b.kelpBounce&&!['corn-roll','butter-roll'].includes(b.projectileKind)||!(b.bouncesLeft>0))return false;\n const radius=1.11*BOARD",
      "unceCornRoll(s,b,from){\n if(!['corn-roll','butter-roll'].includes(b.projectileKind)||!(b.bouncesLeft>0))return false;\n const radius=1.11*BOARD"
    ],
    [
      "cludes('ice'))continue;\n   if(b.x>=tx-7&&b.x<=tx+22){b.torchCells.add(c);b.damage+=spec.torchBonus;if(p.id==='blaze-torch')p.attackFx=.24;if(spec.kelpTorch){b.kelpHit=true;b.kelpSplash=true;p.kelpTorchCount=(p.kelpTorchCount||0)+1;if(p.kelpTorchCount>=100){const nextCol=c+1;if(nextCol<boardFor(s).cols&&!s.grid[b.row][nextCol]){s.grid[b.row][nextCol]=createPlant('glowing-kelp');p.kelpTorchCount-=100;particles(s,tx+BOARD.cw,b.y,'#f6d77c',16);}}}\n     b.splash??={damage:",
      "cludes('ice'))continue;\n   if(b.x>=tx-7&&b.x<=tx+22){b.torchCells.add(c);b.damage+=spec.torchBonus;if(p.id==='blaze-torch')p.attackFx=.24;\n     b.splash??={damage:"
    ],
    [
      "tFlags=phoenixFlags(s);\n   const beforeHit=z.hp,garlicLevelBefore=z.garlicLevel||0,kelpBonus=b.kelpHit?applyKelpStack(s,z,!!b.kelpLandHit):0,hitDamage=leaderDamage(s,z,sourceDamageScale(s)*coldImpactDamage(b,z)*(b.garlicCactus?Math.min(5,1+garlicLevelBefore):1)*(b.artPlantId==='travel-ice-pharos'?(z.frozen>0?4:z.slow>0?2:1):1)*(z.redHeat?(heatFlags>=1?2.5:1.5):1));\n   if(b.artPlantId==='tr",
      "tFlags=phoenixFlags(s);\n   const beforeHit=z.hp,hitDamage=leaderDamage(s,z,sourceDamageScale(s)*coldImpactDamage(b,z)*(b.artPlantId==='travel-ice-pharos'?(z.frozen>0?4:z.slow>0?2:1):1)*(z.redHeat?(heatFlags>=1?2.5:1.5):1));\n   if(b.artPlantId==='tr"
    ],
    [
      "tDamage(s,z,beforeHit);\n   if(b.garlicCactus){z.garlicLevel=Math.min(30,garlicLevelBefore+1);if(z.airborne)z.garlicPoisonLeft=Math.max(z.garlicPoisonLeft||0,5);}\n   if(kelpBonus>0&&z.hp>0)leaderAwareDamage(s,z,kelpBonus);\n   if(b.kelpHit&&z.hp<=0)spawnKelpSeedling(s,z);\n   if(s.mode==='travel'&",
      "tDamage(s,z,beforeHit);\n   if(s.mode==='travel'&"
    ],
    [
      "ba84dd',28);s.shake=12;\n   }else if(b.splash&&!(b.icon==='fire-pea'&&ZOMBIE_TYPES[z.type]?.blocksFirePeaSplash)){\n    if(b.kelpSplash){const victims=s.zombies.filter(q=>q!==z&&q.hp>0&&!q.dead&&!q.charmed&&waterRow(s,q.row)&&Math.hypot(q.x-z.x,(q.y-z.y)*1.22)<b.splash.radius*BOARD.cw).map(q=>[q,applyKelpStack(s,q,false)]);boom(s,z.x,z.y,b.splash.damage,b.splash.radius);for(const [q,bonus] of victims){if(bonus>0&&q.hp>0)leaderAwareDamage(s,q,bonus);if(q.hp<=0)spawnKelpSeedling(s,q);}}\n    else boom(s,z.x,z.y,b.splash.damage,b.splash.radius);\n   }\n   if(b.r55SunHit&&b.hit",
      "ba84dd',28);s.shake=12;\n   }else if(b.splash&&!(b.icon==='fire-pea'&&ZOMBIE_TYPES[z.type]?.blocksFirePeaSplash))boom(s,z.x,z.y,b.splash.damage,b.splash.radius);\n   if(b.r55SunHit&&b.hit"
    ],
    [
      "eCornRoll(s,b,z))break;\n   if((!b.through&&!(b.garlicCactus&&garlicLevelBefore>0))||(b.r29HitLimit&&b.hit.size>=b.r29HitLimit)||(phoenix&&(flying||heatFlags<2)&&b.hit.size>=3)||(b.artPlantId==='puff-ice'&&b.hit.size>=3)||(b.artPlantId==='travel-frost-gatling'&&!(b.iceTrait>=1)&&b.hit.size>=3)){b.life=-1;break;}\n  }\n  if(b.life>0&&b.lob",
      "eCornRoll(s,b,z))break;\n   if(!b.through||(b.r29HitLimit&&b.hit.size>=b.r29HitLimit)||(phoenix&&(flying||heatFlags<2)&&b.hit.size>=3)||(b.artPlantId==='puff-ice'&&b.hit.size>=3)||(b.artPlantId==='travel-frost-gatling'&&!(b.iceTrait>=1)&&b.hit.size>=3)){b.life=-1;break;}\n  }\n  if(b.life>0&&b.lob"
    ],
    [
      "arlicPoisonLeft||0)+10;\n}\nfunction spawnKelpSeedling(s,z){\n if(!z||!waterRow(s,z.row))return false;\n const B=boardFor(s),col=Math.floor((z.x-BOARD.x)/B.cw);\n if(col<0||col>=B.cols||s.grid[z.row]?.[col])return false;\n s.grid[z.row][col]=createPlant('water-seedling');return true;\n}\nfunction applyKelpStack(s,z,land=false,extra=0){\n if(!z||z.hp<=0||z.dead||z.charmed||leaderImmune(z))return 0;\n const aquatic=waterRow(s,z.row);if(!aquatic&&!land)return 0;\n z.kelpValue=Math.min(30,(z.kelpValue||0)+1+extra);\n if(!controlImmune(z))z.slow=Math.max(z.slow||0,2);\n const scale=aquatic?1:1/3;\n return z.kelpValue>=30?z.maxHp*scale:z.kelpValue>5?z.maxHp*.01*scale:0;\n}\nfunction advanceToxicP",
      "arlicPoisonLeft||0)+10;\n}\nfunction advanceToxicP"
    ],
    [
      "ure attack supplies it.\n  if(controlImmune(z)){z.slow=0;z.frozen=0;z.butter=0;z.frost=0;}else if(z.kelpValue>0)z.slow=Math.max(z.slow||0,2);\n  tickPvz2VisualStatus(z",
      "ure attack supplies it.\n  if(controlImmune(z)){z.slow=0;z.frozen=0;z.butter=0;z.frost=0;}\n  tickPvz2VisualStatus(z"
    ],
    [
      "\n    z.biting=z.period;\n    if(contact?.waterNut&&!z.charmed){const bonus=applyKelpStack(s,z,false);if(bonus>0&&z.hp>0)leaderAwareDamage(s,z,bonus);if(z.hp<=0)spawnKelpSeedling(s,z);}\n    if(garlicContact&&!z",
      "\n    z.biting=z.period;\n    if(garlicContact&&!z"
    ]
  ],
  "src/fusions6.js": [
    [
      "e,ingredient,icon]=row;\n if(id==='v6-wall-tangle')return {id,name:'水草坚果',inputs:['tangle','wall'],ordered:true,icon,\n  hp:4000,cost:75,cooldown:30,waterPreferred:true,waterOnly:true,crushImmune:true,jackImmune:true,explosionImmune:true,waterNut:true,\n  approximate:true,source:'wiki-formula',desc:'有序融合：缠绕水草为底座。4000韧性；被啃咬或碾压时向攻击者附加水草值。'};\n if(id==='v6-potato-tangle')return {id,name:'缠绕地雷',inputs:['potato','tangle'],ordered:true,icon,\n  hp:300,cost:50,cooldown:30,low:true,mine:{arm:9.5,damage:600,radius:.74},tangleLandMine:true,\n  approximate:true,source:'wiki-formula',desc:'有序融合：土豆雷为底座。出土后触发，非领袖目标溺死并造成600范围伤害。'};\n // Fusion Wiki Seed.131",
      "e,ingredient,icon]=row;\n // Fusion Wiki Seed.131"
    ]
  ],
  "src/levels.js": [
    [
      "import {R2_19_RECIPES} from './r2-19-fusion-completion.js';\nconst r219Cards=R2_19_RECIPES.map(p=>p.id);\nimport {BLAST_EMPEROR,NU",
      "import {BLAST_EMPEROR,NU"
    ],
    [
      "','squash-kelp','tangle','garlic','v6-wall-tangle','v6-potato-tangle',...r219Cards])];}\nexport function tr",
      "','squash-kelp','tangle'])];}\nexport function tr"
    ]
  ],
  "src/model.js": [
    [
      " from './fusions10.js';\nimport {R2_19_RECIPES,R2_19_DERIVED_PLANTS} from './r2-19-fusion-completion.js';\nimport {TRAVEL_VARIANTS,",
      " from './fusions10.js';\nimport {TRAVEL_VARIANTS,"
    ],
    [
      "秒一次，每次对极近的同排敌人造成600伤害。'),\n  ...R2_19_RECIPES\n]);\nexport function fus",
      "秒一次，每次对极近的同排敌人造成600伤害。')\n]);\nexport function fus"
    ],
    [
      "L_VARIANTS,...R82_PLANTS,...R2_19_DERIVED_PLANTS].map(x=>[x.id,x]));\n// ",
      "L_VARIANTS,...R82_PLANTS].map(x=>[x.id,x]));\n// "
    ],
    [
      "s:3,kelpCooldown:0}:{}),...(spec.kelpBurst?{kelpBurstTimer:1,kelpBurstPhase:0}:{}),...(spec.cactusKelp?{cactusKelpTimer:10}:{}),...(spec.kelpTorch?{kelpTorchCount:0}:{}),...(spec.spike?{spikeTimer:0}:{}),...(spec.kelpSpike||spec.landKelpSpike?{kelpSpikeTimer:0}:{}),\n    ...(spec.id===BLAST",
      "s:3,kelpCooldown:0}:{}),\n    ...(spec.id===BLAST"
    ]
  ],
  "src/r87-dense.js": [
    [
      "// The tile owns the platform, armour and buffs. The first body is the tile\n// object itself. Each further body stores only its own health and action state.\nexport const DENSE_PUFF_IDS=Object.freeze([\n 'puff','puff-pea','puff-nut','puff-ice','puff-fume','puff-squash','doom-puff',\n 'frost-gatling-puff','v6-chomper-puff','v6-cherry-puff','v6-potato-puff',\n 'travel-gatling-puff','travel-frost-gatling','travel-sun-gatling','travel-iron-puff'\n]);\nconst denseIds=new Set(DENSE_PUFF_IDS);\nexport const isDensePuff=id=>denseIds.has(id);\nconst bound=(n,f,max)=>Number.isFinite(n)?Math.max(0,Math.min(n,max)):f;\nexport function puffCount(p){\n if(!isDensePuff(p?.id))return 1;\n // R2-18 encoded density in stacks. Only consult it for legacy objects.\n return Math.max(1,Math.trunc(bound(p.denseCount??p.stacks,1,3)));\n}\nfunction memberState(p,q={}){\n const m={\n  hp:Math.max(1,bound(q.hp,p.maxHp,p.maxHp)),\n  fireTimer:bound(q.fireTimer,.65,30),age:bound(q.age,0,1e8),\n  attackFx:bound(q.attackFx,0,1),hurtFx:bound(q.hurtFx,0,1)\n };\n if(p.id==='v6-chomper-puff')m.digestTimer=bound(q.digestTimer,0,19);\n if(p.id==='puff-squash')m.squashWindup=bound(q.squashWindup,0,.55);\n if(p.id==='travel-iron-puff')m.r35Shot=bound(q.r35Shot,0,.12);\n if(p.id.startsWith('travel-')&&p.id!=='travel-iron-puff'){\n  m.burstRemaining=Math.trunc(bound(q.burstRemaining,0,3));\n  m.burstTimer=m.burstRemaining?bound(q.burstTimer,0,.09):0;\n  m.shotsFired=Math.trunc(bound(q.shotsFired,0,1e8));\n }\n return m;\n}\nfunction legacyMember(p,i){\n // Legacy travel units shared a single running volley. Finish that volley\n // once per body on load. The original puff used staggered initial clocks.\n return memberState(p,{...p,hp:p.maxHp,fireTimer:(p.fireTimer??.65)+(p.id==='puff'?.12*(i+1):0)});\n}\nexport function puffMemb",
      "// R87: individual state for a dense puff-shroom tile. The first member is the existing plant object.\nexport const puffCount=p=>p?.id==='puff'?Math.max(1,Math.min(3,Math.trunc(p.stacks)||1)):1;\nconst finite=(v,f)=>Number.isFinite(v)?v:f;\nconst memberState=(p,q={})=>({hp:Math.max(1,Math.min(p.maxHp,finite(q.hp,p.maxHp))),fireTimer:Math.max(0,finite(q.fireTimer,.65)),age:Math.max(0,finite(q.age,p.age||0)),attackFx:Math.max(0,finite(q.attackFx,0)),hurtFx:Math.max(0,finite(q.hurtFx,0))});\nexport function puffMemb"
    ],
    [
      "unction puffMembers(p){\n const members=[p],n=puffCount(p);\n for(let i=0;i<n-1;i++)members.push(p.denseExtras?.[i]||legacyMember(p,i));\n return members;\n}\nexport function normal",
      "unction puffMembers(p){\n return [p,...Array.from({length:puffCount(p)-1},(_,i)=>p.denseExtras?.[i]||memberState(p,{fireTimer:Math.max(0,finite(p.fireTimer,.65))+.12*(i+1)}))];\n}\nexport function normal"
    ],
    [
      "tion normalizePuffs(p){\n if(!isDensePuff(p?.id))return p;\n p.denseCount=puffCount(p);\n p.stacks=1;\n p.denseExtras=Array.from({length:p.denseCount-1},(_,i)=>{\n  const q=p.denseExtras?.[i];\n  return q&&typeof q==='object'?memberState(p,q):legacyMember(p,i);\n });\n return p;\n}\nexport func",
      "tion normalizePuffs(p){\n if(p?.id!=='puff')return p;\n p.stacks=puffCount(p);\n p.denseExtras=Array.from({length:p.stacks-1},(_,i)=>memberState(p,p.denseExtras?.[i]||{fireTimer:Math.max(0,finite(p.fireTimer,.65))+.12*(i+1)}));\n return p;\n}\nexport func"
    ],
    [
      "n appendPuff(p,member){\n if(!isDensePuff(p?.id)||puffCount(p)>=3)return false;\n normalizePuffs(p);\n p.denseExtras.push(memberState(p,member));\n p.denseCount++;\n return true;\n}\nexport function takePu",
      "n appendPuff(p,member){\n normalizePuffs(p);if(p.stacks>=3)return false;\n p.denseExtras.push(memberState(p,member||{age:0,fireTimer:.65}));p.stacks++;return true;\n}\nexport function takePu"
    ],
    [
      "on takePuff(p,index=0){\n if(!isDensePuff(p?.id)||puffCount(p)<=1)return false;\n normalizePuffs(p);\n index=Math.max(0,Math.min(p.denseCount-1,Math.trunc(index)||0));\n if(index===0)Object.assign(p,p.denseExtras.shift());\n else p.denseExtras.splice(index-1,1);\n p.denseCount--;\n return true;\n}\nexport function single",
      "on takePuff(p,index=0){\n normalizePuffs(p);if(p.stacks<=1)return false;\n index=Math.max(0,Math.min(p.stacks-1,Math.trunc(index)||0));\n if(index===0)Object.assign(p,p.denseExtras.shift());else p.denseExtras.splice(index-1,1);\n p.stacks--;return true;\n}\nexport function single"
    ],
    [
      "ath.trunc(index)||0))];\n return {...p,...memberState(p,m),stacks:1,denseCount:1,denseExtras:[],parts:[...p.parts]};\n}\nexport function puffOf",
      "ath.trunc(index)||0))];\n return {...p,...memberState(p,m),stacks:1,denseExtras:[],parts:[...p.parts]};\n}\nexport function puffOf"
    ],
    [
      ",parts:[...p.parts]};\n}\nconst offsets=[[],[[0,0]],[[-22,-13],[22,2]],[[-22,-19],[23,-18],[0,9]]];\nexport function puffOffsets(n){return offsets[n]||offsets[1];}\n// Taller artwork needs extra room in a three-member tile. Use one scale\n// for the renderer, the glove hit test and each projectile origin.\nexport function puffBodyScale(id){\n if(id==='puff-squash')return .55;\n if(id==='travel-sun-gatling')return .59;\n return .76;\n}\nexport function puffGeom",
      ",parts:[...p.parts]};\n}\nexport function puffOffsets(n){return n===3?[[-22,-19],[23,-18],[0,9]]:n===2?[[-22,-13],[22,2]]:[[0,0]];}\nexport function puffGeom"
    ],
    [
      "try(p,B,row,col,index){\n const n=puffCount(p),[dx,dy]=puffOffsets(n)[index]||[0,0],scale=B.rows===6?.8:.9,unitScale=n>1?puffBodyScale(p.id):1;\n return {x:B.x+(col+.5)*",
      "try(p,B,row,col,index){\n const n=puffCount(p),[dx,dy]=puffOffsets(n)[index]||[0,0],scale=B.rows===6?.8:.9,unitScale=n>1?.76:1;\n return {x:B.x+(col+.5)*"
    ]
  ],
  "src/render.js": [
    [
      "t(p){return p.spec||p;}\nimport {puffCount,puffMembers,singlePuff,puffOffsets,puffBodyScale,isDensePuff} from './r87-dense.js';\nimport {drawMysteryPlant",
      "t(p){return p.spec||p;}\nimport {puffCount,puffMembers,singlePuff,puffOffsets} from './r87-dense.js';\nimport {drawMysteryPlant"
    ],
    [
      "./r2-18-garlic-art.js';\nimport {isR2_19PuffArt,drawR2_19Puff} from './r2-19-puff-art.js';\nexport function paintPla",
      "./r2-18-garlic-art.js';\nexport function paintPla"
    ],
    [
      ",p,x,y,scale=1,time=0){\n // Render every dense puff body independently; denseCount is not the projectile stack count.\n if(isDensePuff(p.id)&&puffCount(p)>1){\n  const offsets=puffOffsets(puffCount(p)),unit=scale*puffBodyScale(p.id);\n  puffMembers(p).forEach((m,i)=>{\n   const [dx,dy]=offsets[i];\n   paintPlant(c,{...p,...m,stacks:1,denseCount:1,denseExtras:[]},x+dx*scale,y+dy*scale,unit,time);\n  });\n  return;\n }\n if(isR2_19PuffArt(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_19Puff(c,p,time,prefersReducedMotion);c.restore();return;}\n if(isR2_18GarlicArt(p.i",
      ",p,x,y,scale=1,time=0){\n if(isR2_18GarlicArt(p.i"
    ],
    [
      "n);c.restore();return;}\n\n if(isR106Art(p.id)){c.s",
      "n);c.restore();return;}\n // Render every puff member with its own attack and damage pose.\n if(p.id==='puff'&&puffCount(p)>1){const offsets=puffOffsets(puffCount(p));puffMembers(p).forEach((m,i)=>{const [dx,dy]=offsets[i];paintPlant(c,{...p,...m,stacks:1},x+dx*scale,y+dy*scale,scale*.76,time);});return;}\n if(isR106Art(p.id)){c.s"
    ],
    [
      "htPlant(c,icon,bob);\n }\n if(isDensePuff(p.id)&&puffCount(p)>1)text(c,'×'+puffCount(p),28,-16,22,'#fbf4b4','900','center');else if(p.stacks>1&&!isR13DensePlant(p.id)&&p.id!=='puff-pea'&&!['travel-iron-puff','travel-gatling-puff','travel-frost-gatling'].includes(p.id))text(c,'×'+p.stacks,28,-16,22,'#fbf4b4','900','center');\n if(p.sleeping){text(c,'",
      "htPlant(c,icon,bob);\n }\n if(p.stacks>1&&p.id!=='travel-iron-puff'&&!isR13DensePlant(p.id)&&p.id!=='puff-pea'&&!['travel-gatling-puff','travel-frost-gatling'].includes(p.id))text(c,'×'+p.stacks,28,-16,22,'#fbf4b4','900','center');\n if(p.sleeping){text(c,'"
    ],
    [
      "x),4,2,'#6ed2ed');\n   }\n   if(isDensePuff(p.id)&&puffCount(p)>1){\n    // Each member keeps",
      "x),4,2,'#6ed2ed');\n   }\n   if(p.id==='puff'&&puffCount(p)>1){\n    // Each member keeps"
    ],
    [
      "l has its own blue bar.\n    // Bars follow the same left-to-right order as the visible bodies.\n    const members=puffMembers(p),order=members.length===3?[0,2,1]:[0,1];\n    order.forEach((index,i)=>{const m=members[index],bx=x+(i-(members.length-1)/2)*25,by=y+10;box(c,bx-11,by,22,6,3,'#30352a');box(c,bx-10,by+1,20*Math.max(0,Math.min(1,m.hp/p.maxHp)),4,2,'#b5db76');});\n   }else if(p.cover>0||p",
      "l has its own blue bar.\n    puffMembers(p).forEach((m,i)=>{const bx=x+(i-(puffCount(p)-1)/2)*25,by=y+10;box(c,bx-11,by,22,6,3,'#30352a');box(c,bx-10,by+1,20*Math.max(0,Math.min(1,m.hp/p.maxHp)),4,2,'#b5db76');});\n   }else if(p.cover>0||p"
    ],
    [
      ");\n if(s?.dragPreview){\n  const d=s.dragPreview,entity=d.pickup?.entity,seed=d.kind==='glove'?(isDensePuff(entity?.id)&&!d.pickup.collective?singlePuff(entity,d.pickup.memberIndex):entity):options.getPlant(d.id);\n  if(seed){c.save();c.gl",
      ");\n if(s?.dragPreview){\n  const d=s.dragPreview,entity=d.pickup?.entity,seed=d.kind==='glove'?(entity?.id==='puff'&&!d.pickup.collective?singlePuff(entity,d.pickup.memberIndex):entity):options.getPlant(d.id);\n  if(seed){c.save();c.gl"
    ]
  ],
  "src/save.js": [
    [
      "ate-cherry-shooter':id;\nimport {normalizePuffs,isDensePuff} from './r87-dense.js';\nimport {MYSTERY_KING,isM",
      "ate-cherry-shooter':id;\nimport {normalizePuffs} from './r87-dense.js';\nimport {MYSTERY_KING,isM"
    ],
    [
      ".emperorTimer,0,0,1):0;\n if(getPlant(base.id)?.squashKelp){base.kelpCharges=integer(p.kelpCharges,3,0,3);base.kelpCooldown=number(p.kelpCooldown,0,0,1);}\n if(base.id===NUCLEAR_NU",
      ".emperorTimer,0,0,1):0;\n if(base.id==='squash-kelp'){base.kelpCharges=integer(p.kelpCharges,3,0,3);base.kelpCooldown=number(p.kelpCooldown,0,0,1);}\n if(base.id===NUCLEAR_NU"
    ],
    [
      "umber(q.left,0,0,3)}));\n if(isDensePuff(base.id)){\n  base.denseCount=integer(p.denseCount,integer(p.stacks,1,1,3),1,3);\n  base.denseExtras=Array.isArray(p.denseExtras)?p.denseExtras.slice(0,2):[];\n  normalizePuffs(base);\n }\n return base;\n}\nimport {",
      "umber(q.left,0,0,3)}));\n if(base.id==='puff'){base.denseExtras=Array.isArray(p.denseExtras)?p.denseExtras.slice(0,2).map(q=>({hp:number(q?.hp,base.maxHp,1,base.maxHp),fireTimer:number(q?.fireTimer,.65,0,30),age:number(q?.age,base.age,0,1e8),attackFx:number(q?.attackFx,0,0,1),hurtFx:number(q?.hurtFx,0,0,1)})):[];normalizePuffs(base);}\n return base;\n}\nimport {"
    ],
    [
      "v=>v>0).slice(-5)}:{}),\n  garlicLevel:integer(z.garlicLevel,0,0,30),garlicPoisonLeft:number(z.garlicPoisonLeft,0,0,1e7),kelpValue:integer(z.kelpValue,0,0,30),\n  ...(spec.peaShot?{peaT",
      "v=>v>0).slice(-5)}:{}),\n  garlicLevel:integer(z.garlicLevel,0,0,30),garlicPoisonLeft:number(z.garlicPoisonLeft,0,0,1e7),\n  ...(spec.peaShot?{peaT"
    ]
  ],
  "src/visual-audit.js": [
    [
      "2-11-full-line-art.js';\nimport {isR2_19PuffArt} from './r2-19-puff-art.js';\nconst routeChecks=[[26,i",
      "2-11-full-line-art.js';\nconst routeChecks=[[26,i"
    ],
    [
      "plantRoute(id){if(isR2_19PuffArt(id))return 'R2-19 独立矢量';if(isR2_18GarlicArt(id))return 'R",
      "plantRoute(id){if(isR2_18GarlicArt(id))return 'R"
    ]
  ],
  "src/travel-r30.js": [
    [
      "ts[1]===a))?.id||null;}\nexport const ironFusionAllowed=(fusion,cur,item)=>fusion?.id!=='travel-iron-team'||(cur?.id==='travel-iron-puff'&&(cur.denseCount??cur.stacks)===3&&item?.id==='magnet');\nconst trait=(s,n,f)=>s.l",
      "ts[1]===a))?.id||null;}\nexport const ironFusionAllowed=(fusion,cur,item)=>fusion?.id!=='travel-iron-team'||(cur?.id==='travel-iron-puff'&&cur.stacks===3&&item?.id==='magnet');\nconst trait=(s,n,f)=>s.l"
    ],
    [
      ").sort((a,b)=>a.x-b.x);\n if(p.id==='travel-iron-puff'){delay(p,'fireTimer',dt);if(!p.fireTimer&&lane.length){shot(s,p,r,c,B,x,y,80,'pea');p.fireTimer=2.25;}return true;}\n if(p.id==='travel-iron-",
      ").sort((a,b)=>a.x-b.x);\n if(p.id==='travel-iron-puff'){delay(p,'fireTimer',dt);if(!p.fireTimer&&lane.length){for(let i=0;i<Math.min(3,p.stacks||1);i++)shot(s,p,r,c,B,x,y,80,'pea',i);p.fireTimer=2.25;}return true;}\n if(p.id==='travel-iron-"
    ]
  ]
};

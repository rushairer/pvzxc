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
      ",singlePuff,puffGeometry,isDensePuff} from './r87-dense.js';",
      ",singlePuff,puffGeometry} from './r87-dense.js';"
    ],
    [
      "RD&&(row===2||row===3);\n// A land mine or spike can absorb aquatic kelp as an ingredient on dry ground.\n// Other recipes must still validate the incoming card (including pot upgrades).\nfunction landKelp(spec){return !!(spec?.tangleLandMine||spec?.landKelpSpike);}\nfunction kelpTerrain(s,row,spec){\n if(landKelp(spec))return !waterRow(s,row);\n if(spec?.waterOnly||spec?.doomKelp||spec?.spicyKelp||spec?.squashKelp)return waterRow(s,row);\n return true;\n}\nfunction materialTerrain(s,row,item,cur,recipe){\n return poolTerrain(s,row,item.id==='tangle'&&landKelp(recipe)?recipe:item,cur);\n}\nfunction poolTerrain(s,row,item,cur){if(!kelpTerrain(s,row,item))return false;if(boardF",
      "RD&&(row===2||row===3);\nfunction poolTerrain(s,row,item,cur){if((item.doomKelp||item.spicyKelp||item.squashKelp)&&!waterRow(s,row))return false;if(boardF"
    ],
    [
      "id];}\n return placed;\n}\nfunction inheritDensity(source,result){\n if(!source)return;\n if(isDensePuff(result.id)&&puffCount(source)>1){\n  const [first,...rest]=puffMembers(source);\n  result.hp=Math.min(result.maxHp,first.hp);\n  result.fireTimer=first.fireTimer;\n  for(const member of rest)appendPuff(result,member);\n }else if(denseTravel(source.id)||isDensePuff(source.id))result.stacks=isDensePuff(source.id)?puffCount(source):source.stacks||1;\n}\nfunction plantHereIntern",
      "id];}\n return placed;\n}\nfunction plantHereIntern"
    ],
    [
      "ionCards[item.id];}\n }\n const candidate=cur?recipeForMode(s.mode,cur.id,item.id):null;\n if(candidate&&!battleCanUse(s,candidate.id,true)){if(!options.preview)message(s,'尚未解锁：'+candidate.name+'，请先完成对应试炼或获得所需词条');return false;}\n if(item.giantProduct||!materialTerrain(s,row,item,cur,candidate))return false;\n const b",
      "ionCards[item.id];}\n }\n if(item.giantProduct||!poolTerrain(s,row,item,cur))return false;\n const b"
    ],
    [
      "xt.stacks=cur.stacks||1;inheritDensity(cur,next);s.solved.add(result.id);",
      "xt.stacks=cur.stacks||1;s.solved.add(result.id);"
    ],
    [
      "7c',24);return true;\n }\n const fusion=cur?battle",
      "7c',24);return true;\n }\n const candidate=cur?recipeForMode(s.mode,cur.id,item.id):null;\n if(candidate&&!battleCanUse(s,candidate.id,true)){if(!options.preview)message(s,'尚未解锁：'+candidate.name+'，请先完成对应试炼或获得所需词条');return false;}\n const fusion=cur?battle"
    ],
    [
      "r.id,item.id):null;\n if(!kelpTerrain(s,row,fusion))return false;\n if(cur&",
      "r.id,item.id):null;\n if((fusion?.doomKelp||fusion?.spicyKelp||fusion?.squashKelp)&&!waterRow(s,row))return false;\n if(cur&"
    ],
    [
      "cur&&cur.id===item.id&&(isDensePuff(cur.id)||denseTravel(cur.id))&&(isDensePuff(cur.id)?puffCount(cur):cur.stacks)<3){\n if(options.preview",
      "cur&&cur.id===item.id&&(cur.id==='puff'||denseTravel(cur.id))&&cur.stacks<3){\n if(options.preview"
    ],
    [
      "eview)return true;\n  if(isDensePuff(cur.id))appendPuff(cur);else cur.stacks++;\n  s.sun-=price;resetCooldown();s.lastPlanted=id;\n  message(s,'密植 '+(isDensePuff(cur.id)?puffCount(cur):cur.stacks)+'/3');return true;\n }\n ",
      "eview)return true;\n  if(cur.id==='puff')appendPuff(cur);else cur.stacks++;if(denseTravel(cur.id)||replant)s.sun-=price;resetCooldown();s.lastPlanted=id;message(s,'小喷菇密植 '+cur.stacks+'/3');return true;\n }\n "
    ],
    [
      "tform(created,cur);\n if(fusion)inheritDensity(cur,created);\n if(fusion){\n   // Fus",
      "tform(created,cur);\n if(cur&&(cur.id==='puff'||denseTravel(cur.id))&&fusion)created.stacks=cur.stacks||1;\n if(fusion){\n   // Fus"
    ],
    [
      "onst split=!collective&&isDensePuff(source.id)&&puffCount(source)>1;\n ",
      "onst split=!collective&&source.id==='puff'&&puffCount(source)>1;\n "
    ],
    [
      "er?.id))return false;\n  const proposed=other?recipeForMode(s.mode,other.id,plant.id):null;\n  if(!materialTerrain(s,row,movingSpec,other,proposed))return false;\n  if(isDensePuff(plant.id)&&other?.id===plant.id){\n   if(puffCount(other",
      "er?.id))return false;\n  if(!poolTerrain(s,row,movingSpec,other))return false;\n  if(plant.id==='puff'&&other?.id==='puff'){\n   if(puffCount(other"
    ],
    [
      "kup=null;\n   message(s,'密植 '+puffCount(other)+'/3');if(s.mode==='adve",
      "kup=null;\n   message(s,'小喷菇密植 '+other.stacks+'/3');if(s.mode==='adve"
    ],
    [
      "ial(s);return true;\n  }\n  if(proposed&&!battleCa",
      "ial(s);return true;\n  }\n  const proposed=other?recipeForMode(s.mode,other.id,plant.id):null;\n  if(proposed&&!battleCa"
    ],
    [
      "id,plant.id):null;\n  if(!kelpTerrain(s,row,recipe))return false;\n  if((pl",
      "id,plant.id):null;\n  if((recipe?.doomKelp||recipe?.spicyKelp||recipe?.squashKelp)&&!waterRow(s,row))return false;\n  if((pl"
    ],
    [
      "parts,...plant.parts]);\n   inheritDensity(other,result);\n   if(attachedPlatform(o",
      "parts,...plant.parts]);\n   if(attachedPlatform(o"
    ],
    [
      "pec=getPlant(p.id);\n if(isDensePuff(p.id)&&puffCount(p)>1&&!s.cra",
      "pec=getPlant(p.id);\n if(p.id==='puff'&&puffCount(p)>1&&!s.cra"
    ],
    [
      "ir,\n   bouncesLeft:spec.kelpBounce?1:spec.id==='corn-taco'?2:0,lob",
      "ir,\n   bouncesLeft:spec.id==='corn-taco'?2:0,lob"
    ],
    [
      "|0,homing:!!spec.homing,kelpHit:!!spec.kelpHit,kelpLandHit:!!spec.landKelpSpike,kelpSplash:!!spec.kelpSplash,kelpBounce:!!spec.kelpBounce,garlicCactus:!!spec.garlicCactus,\n   hitSun:spec.hitSunEv",
      "|0,homing:!!spec.homing,\n   hitSun:spec.hitSunEv"
    ],
    [
      "turn;}\n if(p.id==='puff'||(isDensePuff(p.id)&&!spec.instant&&puffCount(p)>1)){\n  if(p.hp<=0){removeP",
      "turn;}\n if(p.id==='puff'){\n  if(p.hp<=0){removeP"
    ],
    [
      "ed&&z.row===r&&z.x>x+8&&(!spec.range||z.x<x+spec.range*B.cw));\n  for(let i=0;i<membe",
      "ed&&z.row===r&&z.x>x+8&&z.x<x+spec.range*B.cw);\n  for(let i=0;i<membe"
    ],
    [
      "growAfter)p.grown=true;\n if(spec.tangleWaterMine){\n  if(waterRow(s,r)){\n   const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);\n   if(victim){\n    if(!leaderImmune(victim)){const before=victim.hp;victim.hp=0;victim.armor=0;markBodyNestOpened(victim);recordPlantDamage(s,victim,before);}\n    boom(s,x,y,600,1.5);leavePumpkinShell(s,r,c,p);return;\n   }\n  }\n  return;\n }\n if(spec.tangleLandMine){\n  if(p.age>=((spec.mine?.arm)||9.5)){\n   const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);\n   if(victim){\n    if(!leaderImmune(victim)){const before=victim.hp;victim.hp=0;victim.armor=0;markBodyNestOpened(victim);recordPlantDamage(s,victim,before);}\n    boom(s,x,y,600,.74);leavePumpkinShell(s,r,c,p);return;\n   }\n  }\n  return;\n }\n if(spec.waterSeedling){\n  const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);\n  if(victim){\n   for(let i=0;i<30;i++)s.bullets.push({x:x+22,y:y-24+((i%6)-2.5)*5,row:r,damage:20,life:2.4,speed:325,icon:'pea',artPlantId:p.id,kelpHit:true,hit:new Set(),torchCells:new Set(),range:Infinity});\n   removePlant(s,r,c,p);p.attackFx=.5;particles(s,x,y-28,'#80d8ca',24);\n  }\n  return;\n }\n if(spec.kelpBurst){\n  p.kelpBurstTimer=Math.max(0,(p.kelpBurstTimer??1)-dt);\n  if(p.kelpBurstTimer<=1e-8){\n   const targets=s.zombies.filter(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&waterRow(s,z.row)&&z.x>x&&z.x-x<=spec.kelpBurstRange*BOARD.cw);\n   if(targets.length){\n    const phase=p.kelpBurstPhase||0;\n    for(const z of targets){\n     const bonus=applyKelpStack(s,z,false,phase===0?1:0);\n     leaderAwareDamage(s,z,spec.kelpBurstDamage||30);\n     if(phase===1&&z.hp>0)leaderAwareDamage(s,z,5*(z.kelpValue||0));\n     if(phase===2&&z.hp>0)z.x=Math.min(BOARD.x+boardFor(s).w+50,z.x+35);\n     if(bonus>0&&z.hp>0)leaderAwareDamage(s,z,bonus);\n     if(z.hp<=0)spawnKelpSeedling(s,z);\n    }\n    p.kelpBurstPhase=(phase+1)%3;p.kelpBurstTimer=1;p.attackFx=.24;particles(s,x,y-36,'#8ccee0',12);\n   }else{p.kelpBurstPhase=0;p.kelpBurstTimer=.15;}\n  }\n  return;\n }\n if(spec.kelpSpike||spec.landKelpSpike){\n  p.kelpSpikeTimer=Math.max(0,(p.kelpSpikeTimer??0)-dt);\n  if(p.kelpSpikeTimer<=1e-8){\n   const hits=s.zombies.filter(z=>z.hp>0&&!z.dead&&!z.charmed&&!z.airborne&&z.row===r&&Math.abs(z.x-x)<BOARD.cw*.52&&(!spec.kelpSpike||waterRow(s,z.row))&&(!spec.landKelpSpike||!waterRow(s,z.row)));\n   for(const z of hits){\n    const bonus=applyKelpStack(s,z,!!spec.landKelpSpike);\n    leaderAwareDamage(s,z,spec.spike.damage);\n    if(bonus>0&&z.hp>0)leaderAwareDamage(s,z,bonus);\n    if(z.hp<=0)spawnKelpSeedling(s,z);\n    if(spec.kelpSpike&&['zomboni','bobsled'].includes(z.type))p.hp=Math.max(1,p.hp-10);\n    particles(s,z.x,z.y-14,'#8bc9b4',2);\n   }\n   if(hits.length){p.kelpSpikeTimer=spec.spike.interval;p.attackFx=.2;}\n  }\n  return;\n }\n if(spec.cactusKelp){\n  p.cactusKelpTimer=Math.max(0,(p.cactusKelpTimer??10)-dt);\n  if(p.cactusKelpTimer<=1e-8){\n   const flyer=s.zombies.find(z=>z.hp>0&&!z.dead&&!z.charmed&&z.airborne&&z.row===r);\n   if(flyer){\n    const maxHp=flyer.maxHp,before=flyer.hp;flyer.hp=0;flyer.airborne=false;recordPlantDamage(s,flyer,before);markBodyNestOpened(flyer);\n    const below=s.zombies.find(z=>z.hp>0&&!z.dead&&!z.charmed&&!z.airborne&&z.row===r&&Math.abs(z.x-flyer.x)<BOARD.cw*.55);\n    if(below)leaderAwareDamage(s,below,maxHp);\n    particles(s,flyer.x,flyer.y,'#74d8c7',18);\n   }\n   p.cactusKelpTimer=10;\n  }\n }\n if(spec.squashKelp){\n  ",
      "growAfter)p.grown=true;\n if(spec.squashKelp){\n  "
    ],
    [
      "dt);\n  if(!waterRow(s,r)){if(!spec.superKelp)return;}\n  else if(p.kelpCooldown<=1e-8){\n   const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&!leaderImmune(z)&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);\n   if(victim){\n    const hitX=victim.x,before=victim.hp;victim.hp=0;victim.armor=0;markBodyNestOpened(victim);recordPlantDamage(s,victim,before);\n    for(const z of s.zombies)if(z!==victim&&!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&Math.abs(z.x-hitX)<=BOARD.cw*21/135)leaderAwareDamage(s,z,600);\n    p.kelpCharges--;p.kelpCooldown=1;p.attackFx=.24;particles(s,hitX,y,'#73d9ce',14);\n    if(!p.kelpCharges){removePlant(s,r,c,p);return;}\n   }else if(!spec.superKelp)return;\n  }else if(!spec.superKelp)return;\n  if(!spec.superKelp)return;\n }\n if(spec.doom",
      "dt);\n  if(!waterRow(s,r)||p.kelpCooldown>1e-8)return;\n  const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&!leaderImmune(z)&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);\n  if(!victim)return;\n  const hitX=victim.x,before=victim.hp;victim.hp=0;victim.armor=0;markBodyNestOpened(victim);recordPlantDamage(s,victim,before);\n  // Wiki mechanism specifies 21px of the original 135px tile, centered on the drowned target.\n  for(const z of s.zombies)if(z!==victim&&!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&z.row===r&&Math.abs(z.x-hitX)<=BOARD.cw*21/135)leaderAwareDamage(s,z,600);\n  p.kelpCharges--;p.kelpCooldown=1;p.attackFx=.24;particles(s,hitX,y,'#73d9ce',14);\n  if(!p.kelpCharges)removePlant(s,r,c,p);\n  return;\n }\n if(spec.doom"
    ],
    [
      "BOARD.cw);\n  if(victim){leaderAwareDamage(s,victim,spec.tangle.damage);leavePumpkinShell(s,r,c",
      "BOARD.cw);\n  if(victim){victim.hp-=spec.tangle.damage;leavePumpkinShell(s,r,c"
    ],
    [
      "73d9ce',14);return;}\n }\n if(spec.kelpTorch||spec.cactusKelp)return;\n if(spec.gloom){\n  p.glo",
      "73d9ce',14);return;}\n }\n if(spec.gloom){\n  p.glo"
    ],
    [
      "d==='ice-doom'){\n       for(let member=0;member<puffCount(p);member++)boom(s,x,y,spec.instant.",
      "d==='ice-doom'){\n       boom(s,x,y,spec.instant."
    ],
    [
      "l(s,r,c,p);return;\n   }\n }\n if(spec.lightSquash){\n  const level=lightLevel(s,r,c,getPlant),B=boardFor(s);\n  const minX=level>=2?B.x:level===1?x-2*B.cw:x-.24*B.cw;\n  const maxX=level>=2?B.x+B.w:level===1?x+2*B.cw:x+spec.squash.range*B.cw;\n  const enemy=s.zombies.find(z=>z.hp>0&&!z.dead&&!z.charmed&&z.row===r&&z.x>=minX&&z.x<=maxX);\n  if(enemy){\n   p.squashWindup+=dt;\n   if(p.squashWindup>.55){\n    boom(s,enemy.x,y,1800+600*level,spec.squash.radius);\n    if(level>0&&Math.random()<.02*(level+1))s.cooldowns[p.id]=0;\n    leavePumpkinShell(s,r,c,p);return;\n   }\n  }else if(level>0){\n   p.squashWindup+=dt;\n   if(p.squashWindup>.55){s.cooldowns[p.id]=0;leavePumpkinShell(s,r,c,p);return;}\n  }else p.squashWindup=0;\n  return;\n }\n if(spec.squash){\n   ",
      "l(s,r,c,p);return;\n   }\n }\n if(spec.squash){\n   "
    ],
    [
      "ornRoll(s,b,from){\n if(!b.kelpBounce&&!['corn-roll','butter-rol",
      "ornRoll(s,b,from){\n if(!['corn-roll','butter-rol"
    ],
    [
      "e-torch')p.attackFx=.24;if(spec.kelpTorch){b.kelpHit=true;b.kelpSplash=true;p.kelpTorchCount=(p.kelpTorchCount||0)+1;if(p.kelpTorchCount>=100){const nextCol=c+1;if(nextCol<boardFor(s).cols&&!s.grid[b.row][nextCol]){s.grid[b.row][nextCol]=createPlant('glowing-kelp');p.kelpTorchCount-=100;particles(s,tx+BOARD.cw,b.y,'#f6d77c',16);}}}\n     b.splash??={damage",
      "e-torch')p.attackFx=.24;\n     b.splash??={damage"
    ],
    [
      "   const beforeHit=z.hp,garlicLevelBefore=z.garlicLevel||0,kelpBonus=b.kelpHit?applyKelpStack(s,z,!!b.kelpLandHit):0,hitDamage=leaderDamage(s,z,sourceDamageScale(s)*coldImpactDamage(b,z)*(b.garlicCactus?Math.min(5,1+garlicLevelBefore):1)*(b.artPlantId==='trave",
      "   const beforeHit=z.hp,hitDamage=leaderDamage(s,z,sourceDamageScale(s)*coldImpactDamage(b,z)*(b.artPlantId==='trave"
    ],
    [
      "tDamage(s,z,beforeHit);\n   if(b.garlicCactus){z.garlicLevel=Math.min(30,garlicLevelBefore+1);if(z.airborne)z.garlicPoisonLeft=Math.max(z.garlicPoisonLeft||0,5);}\n   if(kelpBonus>0&&z.hp>0)leaderAwareDamage(s,z,kelpBonus);\n   if(b.kelpHit&&z.hp<=0)spawnKelpSeedling(s,z);\n   if(s.mode==='travel'&",
      "tDamage(s,z,beforeHit);\n   if(s.mode==='travel'&"
    ],
    [
      "]?.blocksFirePeaSplash)){\n    if(b.kelpSplash){const victims=s.zombies.filter(q=>q!==z&&q.hp>0&&!q.dead&&!q.charmed&&waterRow(s,q.row)&&Math.hypot(q.x-z.x,(q.y-z.y)*1.22)<b.splash.radius*BOARD.cw).map(q=>[q,applyKelpStack(s,q,false)]);boom(s,z.x,z.y,b.splash.damage,b.splash.radius);for(const [q,bonus] of victims){if(bonus>0&&q.hp>0)leaderAwareDamage(s,q,bonus);if(q.hp<=0)spawnKelpSeedling(s,q);}}\n    else boom(s,z.x,z.y,b.splash.damage,b.splash.radius);\n   }\n   if(b.r55SunHit&&b.hi",
      "]?.blocksFirePeaSplash))boom(s,z.x,z.y,b.splash.damage,b.splash.radius);\n   if(b.r55SunHit&&b.hi"
    ],
    [
      "oll(s,b,z))break;\n   if((!b.through&&!(b.garlicCactus&&garlicLevelBefore>0))||(b.r29HitLimit&&b.hit.",
      "oll(s,b,z))break;\n   if(!b.through||(b.r29HitLimit&&b.hit."
    ],
    [
      "arlicPoisonLeft||0)+10;\n}\nfunction spawnKelpSeedling(s,z){\n if(!z||!waterRow(s,z.row))return false;\n const B=boardFor(s),col=Math.floor((z.x-BOARD.x)/B.cw);\n if(col<0||col>=B.cols||s.grid[z.row]?.[col])return false;\n s.grid[z.row][col]=createPlant('water-seedling');return true;\n}\nfunction applyKelpStack(s,z,land=false,extra=0){\n if(!z||z.hp<=0||z.dead||z.charmed||leaderImmune(z))return 0;\n const aquatic=waterRow(s,z.row);if(!aquatic&&!land)return 0;\n z.kelpValue=Math.min(30,(z.kelpValue||0)+1+extra);\n if(!controlImmune(z))z.slow=Math.max(z.slow||0,2);\n const scale=aquatic?1:1/3;\n return z.kelpValue>=30?z.maxHp*scale:z.kelpValue>5?z.maxHp*.01*scale:0;\n}\nfunction advanceToxicP",
      "arlicPoisonLeft||0)+10;\n}\nfunction advanceToxicP"
    ],
    [
      "0;z.butter=0;z.frost=0;}else if(z.kelpValue>0)z.slow=Math.max(z.slow||0,2);\n  tickPvz2VisualStatus(",
      "0;z.butter=0;z.frost=0;}\n  tickPvz2VisualStatus("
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
      "\nexport const DENSE_PUFF_IDS=Object.freeze(['puff','puff-pea','puff-ice','puff-fume','doom-puff','frost-gatling-puff']);\nconst denseIds=new Set(DENSE_PUFF_IDS);\nexport const isDensePuff=id=>denseIds.has(id);\nexport const puffCount=p=>isDensePuff(p?.id)?Math.max(1,Math.min(3,Math.trunc(p.denseCount??p.stacks)||1)):1;\nconst ",
      "// R87: individual state for a dense puff-shroom tile. The first member is the existing plant object.\nexport const puffCount=p=>p?.id==='puff'?Math.max(1,Math.min(3,Math.trunc(p.stacks)||1)):1;\nconst "
    ],
    [
      "function puffMembers(p){return [p,...Array.from({length:puffCount(p)-1},(_,i)=>p.denseExtras?.[i]||memberState(p,{fireTimer:Math.max(0,finite(p.fireTimer,.65))+.12*(i+1)}))];}\nexport function normalizePuffs(p){if(!isDensePuff(p?.id))return p;p.denseCount=puffCount(p);p.stacks=1;p.denseExtras=Array.from({length:p.denseCount-1},(_,i)=>memberState(p,p.denseExtras?.[i]||{fireTimer:Math.max(0,finite(p.fireTimer,.65))+.12*(i+1)}));return p;}\nexport function appendPuff(p,member){normalizePuffs(p);if(!isDensePuff(p?.id)||p.denseCount>=3)return false;p.denseExtras.push(memberState(p,member||{age:0,fireTimer:.65}));p.denseCount++;p.stacks=1;return true;}\nexport function takePuff(p,index=0){normalizePuffs(p);if(!isDensePuff(p?.id)||p.denseCount<=1)return false;index=Math.max(0,Math.min(p.denseCount-1,Math.trunc(index)||0));if(index===0)Object.assign(p,p.denseExtras.shift());else p.denseExtras.splice(index-1,1);p.denseCount--;p.stacks=1;return true;}\nexport function singlePuff(p,index=0){const members=puffMembers(p),m=members[Math.max(0,Math.min(members.length-1,Math.trunc(index)||0))];return {...p,...memberState(p,m),stacks:1,denseCount:1,denseExtras:[],parts:[...p.parts]};}\nexport function puffOf",
      "function puffMembers(p){\n return [p,...Array.from({length:puffCount(p)-1},(_,i)=>p.denseExtras?.[i]||memberState(p,{fireTimer:Math.max(0,finite(p.fireTimer,.65))+.12*(i+1)}))];\n}\nexport function normalizePuffs(p){\n if(p?.id!=='puff')return p;\n p.stacks=puffCount(p);\n p.denseExtras=Array.from({length:p.stacks-1},(_,i)=>memberState(p,p.denseExtras?.[i]||{fireTimer:Math.max(0,finite(p.fireTimer,.65))+.12*(i+1)}));\n return p;\n}\nexport function appendPuff(p,member){\n normalizePuffs(p);if(p.stacks>=3)return false;\n p.denseExtras.push(memberState(p,member||{age:0,fireTimer:.65}));p.stacks++;return true;\n}\nexport function takePuff(p,index=0){\n normalizePuffs(p);if(p.stacks<=1)return false;\n index=Math.max(0,Math.min(p.stacks-1,Math.trunc(index)||0));\n if(index===0)Object.assign(p,p.denseExtras.shift());else p.denseExtras.splice(index-1,1);\n p.stacks--;return true;\n}\nexport function singlePuff(p,index=0){\n const members=puffMembers(p),m=members[Math.max(0,Math.min(members.length-1,Math.trunc(index)||0))];\n return {...p,...memberState(p,m),stacks:1,denseExtras:[],parts:[...p.parts]};\n}\nexport function puffOf"
    ],
    [
      "etry(p,B,row,col,index){const n=puffCount(p),[dx,dy]=puffOffsets(n)[index]||[0,0],scale=B.rows===6?.8:.9,unitScale=n>1?.76:1;return {x:B.x+(col+.5)*B.cw+dx*scale,y:B.y+(row+.78)*B.ch+dy*scale-(p.platform?8:0),scale:scale*unitScale};}\nexport function pickPuffMember(p,B,row,col,x,y){let best=Infinity,index=0;for(let i=0;i<puffCount(p);i++){const g=puffGeometry(p,B,row,col,i),d=Math.hypot(x-g.x,y-(g.y-34*g.scale));if(d<=best){best=d;index=i;}}return index;}\n",
      "etry(p,B,row,col,index){\n const n=puffCount(p),[dx,dy]=puffOffsets(n)[index]||[0,0],scale=B.rows===6?.8:.9,unitScale=n>1?.76:1;\n return {x:B.x+(col+.5)*B.cw+dx*scale,y:B.y+(row+.78)*B.ch+dy*scale-(p.platform?8:0),scale:scale*unitScale};\n}\nexport function pickPuffMember(p,B,row,col,x,y){\n let best=Infinity,index=0;\n for(let i=0;i<puffCount(p);i++){const g=puffGeometry(p,B,row,col,i),d=Math.hypot(x-g.x,y-(g.y-34*g.scale));if(d<=best){best=d;index=i;}}\n return index;\n}\n"
    ]
  ],
  "src/render.js": [
    [
      "s,singlePuff,puffOffsets,isDensePuff} from './r87-dense.js';",
      "s,singlePuff,puffOffsets} from './r87-dense.js';"
    ],
    [
      "./r2-18-garlic-art.js';\nimport {isR2_19PuffArt,drawR2_19Puff} from './r2-19-puff-art.js';\nexport function paintPla",
      "./r2-18-garlic-art.js';\nexport function paintPla"
    ],
    [
      ",p,x,y,scale=1,time=0){\n // Render every dense puff body independently; denseCount is not the projectile stack count.\n if(isDensePuff(p.id)&&puffCount(p)>1){const offsets=puffOffsets(puffCount(p));puffMembers(p).forEach((m,i)=>{const [dx,dy]=offsets[i];paintPlant(c,{...p,...m,stacks:p.id==='puff'?1:p.stacks,denseCount:1,denseExtras:[]},x+dx*scale,y+dy*scale,scale*.76,time);});return;}\n if(isR2_19PuffArt(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawR2_19Puff(c,p,time,prefersReducedMotion);c.restore();return;}\n if(isR2_18GarlicArt(p.i",
      ",p,x,y,scale=1,time=0){\n if(isR2_18GarlicArt(p.i"
    ],
    [
      "n);c.restore();return;}\n\n if(isR106Art(p.id)){c.",
      "n);c.restore();return;}\n // Render every puff member with its own attack and damage pose.\n if(p.id==='puff'&&puffCount(p)>1){const offsets=puffOffsets(puffCount(p));puffMembers(p).forEach((m,i)=>{const [dx,dy]=offsets[i];paintPlant(c,{...p,...m,stacks:1},x+dx*scale,y+dy*scale,scale*.76,time);});return;}\n if(isR106Art(p.id)){c."
    ],
    [
      "ant(c,icon,bob);\n }\n if(isDensePuff(p.id)&&puffCount(p)>1)text(c,'×'+puffCount(p),28,-16,22,'#fbf4b4','900','center');else if(p.stacks>1&&!isR13DensePlant(p.id)&&p.id!=='puff-pea'&&!['travel-iron-puff','travel-gatling-puff','t",
      "ant(c,icon,bob);\n }\n if(p.stacks>1&&p.id!=='travel-iron-puff'&&!isR13DensePlant(p.id)&&p.id!=='puff-pea'&&!['travel-gatling-puff','t"
    ],
    [
      ",'#6ed2ed');\n   }\n   if(isDensePuff(p.id)&&puffCount(p)>1){\n    /",
      ",'#6ed2ed');\n   }\n   if(p.id==='puff'&&puffCount(p)>1){\n    /"
    ],
    [
      ",seed=d.kind==='glove'?(isDensePuff(entity?.id)&&!d.pickup.collective?s",
      ",seed=d.kind==='glove'?(entity?.id==='puff'&&!d.pickup.collective?s"
    ]
  ],
  "src/save.js": [
    [
      ";\nimport {normalizePuffs,isDensePuff} from './r87-dense.js';",
      ";\nimport {normalizePuffs} from './r87-dense.js';"
    ],
    [
      "erorTimer,0,0,1):0;\n if(getPlant(base.id)?.squashKelp){base.kelpCharges=integ",
      "erorTimer,0,0,1):0;\n if(base.id==='squash-kelp'){base.kelpCharges=integ"
    ],
    [
      "r(q.left,0,0,3)}));\n if(isDensePuff(base.id)){base.denseCount=integer(p.denseCount,p.stacks,1,3);base.denseExtras=Array.i",
      "r(q.left,0,0,3)}));\n if(base.id==='puff'){base.denseExtras=Array.i"
    ],
    [
      "rlicPoisonLeft,0,0,1e7),kelpValue:integer(z.kelpValue,0,0,30),\n  ...(spec.peaShot?{pea",
      "rlicPoisonLeft,0,0,1e7),\n  ...(spec.peaShot?{pea"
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
  ]
};

export const R2_20_EDITS={
  "src/main.js": [
    [
      "import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,TEMP_RECIPES,tempAtPoint} from './r2-20-temporary.js';\nimport {GIANT_RECIPES,fu",
      "import {GIANT_RECIPES,fu"
    ],
    [
      "LineChallengeResume']];\nlet tempArmed=false;\nlet layerMode='auto',tra",
      "LineChallengeResume']];\nlet layerMode='auto',tra"
    ],
    [
      "ia-expanded','false');}\nfunction clearSpecialAim(){tempArmed=false;specialArmed=false;fusionArmed=null;mysteryArmed=null;closeMysteryPanel();refreshMysterySlot();syncSpecialAim();if(game){game.giantAim=null;if(!drag){game.specialSelected=false;game.selected=null;}}closeSpecialPanel();}\nfunction updateSpecialPa",
      "ia-expanded','false');}\nfunction clearSpecialAim(){specialArmed=false;fusionArmed=null;mysteryArmed=null;closeMysteryPanel();refreshMysterySlot();syncSpecialAim();if(game){game.giantAim=null;if(!drag){game.specialSelected=false;game.selected=null;}}closeSpecialPanel();}\nfunction updateSpecialPa"
    ],
    [
      "nt').value||'pea');});\n\nconst guideRecipes=[...RECIPES,...TEMP_RECIPES];\nfor(const recipe of guideRecipes){\n const card=document.cre",
      "nt').value||'pea');});\n\nfor(const recipe of RECIPES){\n const card=document.cre"
    ],
    [
      "peGrid').append(card);}\n$('recipeCount').textContent=guideRecipes.length+' 条（另有 '+TRAVEL_VARIANTS.length+' 条旅行专项、'+GIANT_RECIPES.length+' 条三株配方）';\n$('recipeSearch').addEve",
      "peGrid').append(card);}\n$('recipeCount').textContent=RECIPES.length+' 条（另有 '+TRAVEL_VARIANTS.length+' 条旅行专项、'+GIANT_RECIPES.length+' 条三株配方）';\n$('recipeSearch').addEve"
    ],
    [
      ".search.includes(term);\n $('recipeCount').textContent=count+' / '+guideRecipes.length+' 条';\n});\nfunction point(ev){\n",
      ".search.includes(term);\n $('recipeCount').textContent=count+' / '+RECIPES.length+' 条';\n});\nfunction point(ev){\n"
    ],
    [
      "el');tone(330);return;}\n  if(x>=1252&&x<=1409&&y<56&&adventureFertilizerAvailable(game)){setTool(game,'fertilizer');tone(420);return;}\n }\n const cell=game.tool",
      "el');tone(330);return;}\n  if(x>=1252&&x<=1409&&adventureFertilizerAvailable(game)){setTool(game,'fertilizer');tone(420);return;}\n }\n const cell=game.tool"
    ],
    [
      "\n const {row,col}=cell;\n if(tempArmed){\n  const target=seedDropCell(game,boardFor(game),x,y,(p,r,c)=>canPlantHere(game,r,c,tempArmed,options))||cell;\n  if(plantHere(game,target.row,target.col,tempArmed,options)){tone(540);clearSpecialAim();}\n  return;\n }\n if(mysteryArmed){const ",
      "\n const {row,col}=cell;\n if(mysteryArmed){const "
    ],
    [
      ".tool==='glove')return;\n if(game.shovel&&plantHere(game,row,col,null,options))tone(540);else if(game.tool==='seed'){const target=visualPlantCell(game,boardFor(game),x,y,p=>p.sleeping||specialPotId(p)==='travel-silver-pot'||[TEMP_CLIP,TEMP_SUN,'xc-blastlight-emperor','xc-nuclear-nut','giant-melon-cannon','cobcannon','doom-thunder',WIND_EMPEROR,'imitation-solar-emperor','third-cherry','fourth-cherry','fifth-cherry','blastlight-chomper','cherry-split','travel-grim-chomper','travel-solar-emperor','blastlight-nut-shooter','travel-fire-emperor','travel-super-umbrella','travel-emerald-umbrella'].includes(p.id))||cell;if(activatePlant(game,target.row,target.col)||activateCherrySplit(game,target.row,target.col)||activateTravelPlant(game,target.row,target.col))tone(620);}\n}\n// Mouse and pen use P",
      ".tool==='glove')return;\n if(game.shovel&&plantHere(game,row,col,null,options))tone(540);else if(game.tool==='seed'){const target=visualPlantCell(game,boardFor(game),x,y,p=>p.sleeping||specialPotId(p)==='travel-silver-pot'||['xc-blastlight-emperor','xc-nuclear-nut','giant-melon-cannon','cobcannon','doom-thunder',WIND_EMPEROR,'imitation-solar-emperor','third-cherry','fourth-cherry','fifth-cherry','blastlight-chomper','cherry-split','travel-grim-chomper','travel-solar-emperor','blastlight-nut-shooter','travel-fire-emperor','travel-super-umbrella','travel-emerald-umbrella'].includes(p.id))||cell;if(activatePlant(game,target.row,target.col)||activateCherrySplit(game,target.row,target.col)||activateTravelPlant(game,target.row,target.col))tone(620);}\n}\n// Mouse and pen use P"
    ],
    [
      "\n if(drag)return false;\n const {x,y}=point(ev),special=specialSeedAtPoint(x,y),index=seedAtPoint(x,y),temp=tempAtPoint(x,y),seed=temp?getPlant(temp):special?getPlant(specialSeedId(game?.specialSeed)):index>=0&&game?.decks[index];\n if(!playable())return f",
      "\n if(drag)return false;\n const {x,y}=point(ev),special=specialSeedAtPoint(x,y),index=seedAtPoint(x,y),seed=special?getPlant(specialSeedId(game?.specialSeed)):index>=0&&game?.decks[index];\n if(!playable())return f"
    ],
    [
      "v),special};\n if(seed){\n  const wasTemp=tempArmed;clearSpecialAim();game.selected=seed.id;game.specialSelected=special;game.shovel=false;game.tool='seed';game.glovePickup=null;\n  drag={kind:'seed',wasTemp,source,pointerId:id,id:seed.id,x,y,startX:x,startY:y,special,moved:false,options};\n }else if(game.tool==='g",
      "v),special};\n if(seed){\n  clearSpecialAim();game.selected=seed.id;game.specialSelected=special;game.shovel=false;game.tool='seed';game.glovePickup=null;\n  drag={kind:'seed',source,pointerId:id,id:seed.id,x,y,startX:x,startY:y,special,moved:false,options};\n }else if(game.tool==='g"
    ],
    [
      "pecial:!!drag.special};\n if(drag.kind==='seed'&&!drag.moved&&tempAtPoint(x,y)===id&&playable()){\n  const arm=drag.wasTemp!==id;cancelDrag();\n  if(arm){tempArmed=id;game.selected=id;notify(id===LOAN_DOOM?'选空地立即爆炸，10 秒后扣 200，阳光不足扣 300':'选择空地或叠在猫尾草、机枪射手、西瓜投手、向日葵上');}\n  return true;\n }\n if(drag.special&&!drag.",
      "pecial:!!drag.special};\n if(drag.special&&!drag."
    ]
  ],
  "src/engine.js": [
    [
      "import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,temporarySeed,settleLoans,updateTemporary} from './r2-20-temporary.js';\nimport {WIND_EMPEROR,isW",
      "import {WIND_EMPEROR,isW"
    ],
    [
      "ontinue(s))return null;\n const next=classicRoundList(old.id)[old.number],n=newTravel(next.id,s.decks.map(p=>p.id),{completedLevels:s.travelCompletedLevels||[]},{retainedDeckIds:s.travelRetainedCards||[]});n.classic=classicNextState(s);n.autoCollectSun=s.autoCollectSun===true;n.sleepPlanting=s.sleepPlanting===true;n.specialSeed=specialSeedId(s.specialSeed);n.specialCooldown=s.specialCooldown||0;n.fusionCards={...s.fusionCards};n.sun=s.sun;n.doomLoans=[...(s.doomLoans||[])];n.coins=s.coins;n.kills=s.kills;n.totalSuns=s.totalSuns;n.solved=new Set(s.solved);n.cooldowns={...s.cooldowns};n.gloveCooldown={...s.gloveCooldown};n.gloveCollective=s.gloveCollective===true;n.mysteryUnlocked=s.mysteryUnlocked===true;n.mysteryPlants=[...(s.mysteryPlants||[])];n.mysterySeed=s.mysterySeed;n.mysteryCooldown=s.mysteryCooldown||0;n.r96Stats=s.r96Stats;n.r96Seq=s.r96Seq||0;\n // The formation is pre",
      "ontinue(s))return null;\n const next=classicRoundList(old.id)[old.number],n=newTravel(next.id,s.decks.map(p=>p.id),{completedLevels:s.travelCompletedLevels||[]},{retainedDeckIds:s.travelRetainedCards||[]});n.classic=classicNextState(s);n.autoCollectSun=s.autoCollectSun===true;n.sleepPlanting=s.sleepPlanting===true;n.specialSeed=specialSeedId(s.specialSeed);n.specialCooldown=s.specialCooldown||0;n.fusionCards={...s.fusionCards};n.sun=s.sun;n.coins=s.coins;n.kills=s.kills;n.totalSuns=s.totalSuns;n.solved=new Set(s.solved);n.cooldowns={...s.cooldowns};n.gloveCooldown={...s.gloveCooldown};n.gloveCollective=s.gloveCollective===true;n.mysteryUnlocked=s.mysteryUnlocked===true;n.mysteryPlants=[...(s.mysteryPlants||[])];n.mysterySeed=s.mysterySeed;n.mysteryCooldown=s.mysteryCooldown||0;n.r96Stats=s.r96Stats;n.r96Seq=s.r96Seq||0;\n // The formation is pre"
    ],
    [
      "+.55)*boardFor(s).ch};}\nexport function addSun(s,x,y,amount=25,sky=false,fixed=false){\n if(survivalLevel(s.leve",
      "+.55)*boardFor(s).ch};}\nexport function addSun(s,x,y,amount=25,sky=false){\n if(survivalLevel(s.leve"
    ],
    [
      "'classic-guard')return;\n const value=fixed?amount:plantSunAmount(s,travelSunValue(s,amount),sky);if(!sky)creditPlantSun(s,value);s.suns.push({id:seedIndex++,x,y:sky?-30:y-22,target:y,amount:value,life:11,phase:rnd(0,5)});\n}\nexport const MAX_EFFEC",
      "'classic-guard')return;\n const value=plantSunAmount(s,travelSunValue(s,amount),sky);if(!sky)creditPlantSun(s,value);s.suns.push({id:seedIndex++,x,y:sky?-30:y-22,target:y,amount:value,life:11,phase:rnd(0,5)});\n}\nexport const MAX_EFFEC"
    ],
    [
      ":11,phase:rnd(0,5)});\n}\nfunction temporarySun(s,x,y,amount){addSun(s,x+56,y,amount,false,true);}\nexport const MAX_EFFECTS",
      ":11,phase:rnd(0,5)});\n}\nexport const MAX_EFFECTS"
    ],
    [
      "row,col,id,options={}){\n const belt=!temporarySeed(id)&&!!battleLevel(s)?.conveyor&&!s.shovel&&!options.special&&!options.mystery&&!options.fusionCard;\n const refund=!temporarySeed(id)&&s.mode==='travel'&&!s.shovel&&!options.special&&!options.mystery&&!options.fusionCard&&(s.finalRefunds?.[id]||0)>0;\n const previous=s.grid[r",
      "row,col,id,options={}){\n const belt=!!battleLevel(s)?.conveyor&&!s.shovel&&!options.special&&!options.mystery&&!options.fusionCard;\n const refund=s.mode==='travel'&&!s.shovel&&!options.special&&!options.mystery&&!options.fusionCard&&(s.finalRefunds?.[id]||0)>0;\n const previous=s.grid[r"
    ],
    [
      "n=s.mysteryCooldown=0;}\n if(placed&&!options.preview&&id&&id!==FUSION_POTATO&&!options.fusionCard&&s.sleepPlanting&&s.grid[row]?.[col]&&!getPlant(s.grid[row][col].id)?.temporaryPlant&&s.grid[row][col]!==previous)s.grid[row][col].sleeping=true;\n if(refund&&placed&&!opt",
      "n=s.mysteryCooldown=0;}\n if(placed&&!options.preview&&id&&id!==FUSION_POTATO&&!options.fusionCard&&s.sleepPlanting&&s.grid[row]?.[col]&&s.grid[row][col]!==previous)s.grid[row][col].sleeping=true;\n if(refund&&placed&&!opt"
    ],
    [
      "options.mystery===true;\n if(!selected||!battleCanUse(s,id)||(mystery?(!mysteryAvailable(s,id)||id!==s.mysterySeed):special?(!SPECIAL_SEEDS.includes(id)||id!==specialSeedId(s.specialSeed)):!temporarySeed(id)&&(selected.temporaryPlant||!s.decks.some(x=>x.id===id))))return false;\n if(mystery&&(s.mysteryC",
      "options.mystery===true;\n if(!selected||!battleCanUse(s,id)||(mystery?(!mysteryAvailable(s,id)||id!==s.mysterySeed):special?(!SPECIAL_SEEDS.includes(id)||id!==specialSeedId(s.specialSeed)):!s.decks.some(x=>x.id===id)))return false;\n if(mystery&&(s.mysteryC"
    ],
    [
      "||0:s.cooldowns[id]||0;\n if(id===LOAN_DOOM&&cd>1e-8){if(!options.preview)message(s,'贷款毁灭菇冷却中');return false;}\n if(id!==LOAN_DOOM&&cd>0&&!replant&&(special||!bonus&&!(s.finalRefunds?.[id]>0)&&!battleLevel(s)?.conveyor)){message(s,'植物尚在冷却');return false;}\n const imitation=id==='i",
      "||0:s.cooldowns[id]||0;\n if(cd>0&&!replant&&(special||!bonus&&!(s.finalRefunds?.[id]>0)&&!battleLevel(s)?.conveyor)){message(s,'植物尚在冷却');return false;}\n const imitation=id==='i"
    ],
    [
      "nt(s.lastPlanted):null;\n if(id==='imitater'&&(!imitation||imitation.id==='imitater'||imitation.temporaryPlant||imitation.giantProduct||imitation.id===FUSION_POTATO)){message(s,'先成功种植一种植物，再使用模仿者');return false;}\n const item=imitation||selected,temporary=!temporarySeed(id)&&!special&&!mystery&&(s.temporaryCards?.[id]||0)>0,price=s.sandbox?.kind==='lab'?0:temporarySeed(id)?selected.cost:mystery?costFor(item.id):special?costFor(item.id)*2*(replant?2:1):bonus||temporary||s.finalRefunds?.[id]>0||battleLevel(s)?.conveyor?0:costFor(item.id)*(replant?2:1);\n // Every successful pla",
      "nt(s.lastPlanted):null;\n if(id==='imitater'&&(!imitation||imitation.id==='imitater'||imitation.giantProduct||imitation.id===FUSION_POTATO)){message(s,'先成功种植一种植物，再使用模仿者');return false;}\n const item=imitation||selected,temporary=!special&&!mystery&&(s.temporaryCards?.[id]||0)>0,price=s.sandbox?.kind==='lab'?0:mystery?costFor(item.id):special?costFor(item.id)*2*(replant?2:1):bonus||temporary||s.finalRefunds?.[id]>0||battleLevel(s)?.conveyor?0:costFor(item.id)*(replant?2:1);\n // Every successful pla"
    ],
    [
      "吞噬者清理！');return false;}\n if(id===LOAN_DOOM){\n  if(cur&&!vacantBody(cur,item,waterRow(s,row)))return false;\n  if(options.preview)return true;\n  const {x,y}=center(s,row,col),blast=getPlant('doom').instant;\n  withPlantSource(s,createPlant(item),()=>boom(s,x,y,blast.damage,blast.radius));\n  s.screenFlash=1;s.shake=20;s.cooldowns[id]=item.cooldown;\n  (s.doomLoans??=[]).push(10);\n  message(s,'贷款毁灭菇 · 10 秒后扣 200，阳光不足则扣 300');\n  return true;\n }\n if(price>0&&s.sun<price){message(s,'阳光不足');return false;}\n if(temporary){\n  if(cur",
      "吞噬者清理！');return false;}\n if(s.sun<price){message(s,'阳光不足');return false;}\n if(temporary){\n  if(cur"
    ],
    [
      "s,cur.id,item.id):null;\n if(cur?.id===TEMP_CLIP&&cur.tempActive&&fusion?.temporaryPlant)return false;\n if(!kelpTerrain(s,row,f",
      "s,cur.id,item.id):null;\n if(!kelpTerrain(s,row,f"
    ],
    [
      "ther.id,plant.id):null;\n  if(recipe?.temporaryPlant&&(plant.tempActive||other?.tempActive))return false;\n  if(!kelpTerrain(s,row,",
      "ther.id,plant.id):null;\n  if(!kelpTerrain(s,row,"
    ],
    [
      "e+' 已苏醒');return true;}\n if(p.id===TEMP_SUN){\n  if(p.hp<1000){message(s,'韧性不足 1000，无法补给');return false;}\n  const {x,y}=center(s,r,c);\n  p.hp-=1000;p.attackFx=.24;temporarySun(s,x,y-15,25);\n  particles(s,x,y-28,'#ffe276',10);\n  if(p.hp<=0)leavePumpkinShell(s,r,c,p);\n  return true;\n }\n if(p.id===TEMP_CLIP){\n  if(p.tempActive)return false;\n  p.tempActive=true;p.tempClock=0;message(s,'临时弹夹 · 5 轮环射');return true;\n }\n if(p.id===WIND_EMPEROR)",
      "e+' 已苏醒');return true;}\n if(p.id===WIND_EMPEROR)"
    ],
    [
      "if(p.id===NUCLEAR_NUT){\n  const cost=nuclearNutCost(s,r,c);\n  if((s.finalEffects?.le",
      "if(p.id===NUCLEAR_NUT){\n  const cost=nuclearNutCost(s,r,c);if(p.hp<=cost){message(s,'韧性不足：需 '+cost+' 韧性并保留本体');return false;}\n  if((s.finalEffects?.le"
    ],
    [
      "飞行，请稍后');return false;}\n  const {x,y}=center(s,r,c);p.hp=Math.max(0,p.hp-cost);emitNuclearRing(s,x,y);p.attackFx=.24;\n  if(!p.hp)leavePumpkinShell(s,r,c,p);\n  particles(s,x,y-35,'#d9ee9a',18);message(s,'核爆坚果 · 释放36枚核爆弹');return true;\n }\n if(p.id==='imitation",
      "飞行，请稍后');return false;}\n  const {x,y}=center(s,r,c);p.hp-=cost;emitNuclearRing(s,x,y);p.attackFx=.24;particles(s,x,y-35,'#d9ee9a',18);message(s,'核爆坚果 · 释放36枚核爆弹');return true;\n }\n if(p.id==='imitation"
    ],
    [
      "ax(0,(p.hurtFx||0)-dt);\n if(spec.temporaryPlant){\n  if(p.hp<=0){removePlant(s,r,c,p);return;}\n  if(updateTemporary(s,p,r,x,y,dt,{getPlant,hit:r29Hit,addSun:temporarySun,width:boardFor(s).cw}))leavePumpkinShell(s,r,c,p);\n  return;\n }\n if(isWindSun(p.id)){if(",
      "ax(0,(p.hurtFx||0)-dt);\n if(isWindSun(p.id)){if("
    ],
    [
      "(const b of s.bullets){\n  const radial=b.radialCherry||b.radialPea;\n  const previousSource=b",
      "(const b of s.bullets){\n  const previousSource=b"
    ],
    [
      "target.y-40-b.y)/d*370;\n    if(b.tempThorn||b.artPlantId==='travel-magic-cattail'||b.artPlantId==='travel-ice-pharos'){b.visualVX=vx;b.visualVY=vy;}\n    b.x+=vx*dt;\n    b.y+",
      "target.y-40-b.y)/d*370;\n    if(b.artPlantId==='travel-magic-cattail'||b.artPlantId==='travel-ice-pharos'){b.visualVX=vx;b.visualVY=vy;}\n    b.x+=vx*dt;\n    b.y+"
    ],
    [
      "ight(b,dt,boardFor(s));\n  if(b.star||b.iceSplit||radial)b.y+=(b.vy||0)*dt;\n  if(b.radialPea&&(b.y<BOARD.y-36||b.y>BOARD.y+boardFor(s).h+36)){b.life=0;continue;}\n  if(radial)b.row=Math.max(0,Math.min(boardFor(s).rows-1,Math.floor((b.y-BOARD.y+24)/boardFor(s).ch)));\n  if(b.iceSplit)b.row=Ma",
      "ight(b,dt,boardFor(s));\n  if(b.star||b.iceSplit||b.radialCherry)b.y+=(b.vy||0)*dt;\n  if(b.radialCherry)b.row=Math.max(0,Math.min(boardFor(s).rows-1,Math.floor((b.y-BOARD.y+24)/boardFor(s).ch)));\n  if(b.iceSplit)b.row=Ma"
    ],
    [
      "s,a);\n   }continue;\n  }\n  for(let c=0;c<boardFor(s).cols&&!b.star&&!b.homing&&!radial&&!b.projectileKind&&!getPlant(b.artPlantId)?.cherryBombShot&&!['rolling-nut','doom','doom-large','blastlight'].includes(b.visualKind);c++){\n   const p=s.grid[b.row]",
      "s,a);\n   }continue;\n  }\n  for(let c=0;c<boardFor(s).cols&&!b.star&&!b.homing&&!b.radialCherry&&!b.projectileKind&&!getPlant(b.artPlantId)?.cherryBombShot&&!['rolling-nut','doom','doom-large','blastlight'].includes(b.visualKind);c++){\n   const p=s.grid[b.row]"
    ],
    [
      " if(b.life<=0)continue;\n  for(const z of (b.artPlantId===XC_NUT||b.artPlantId==='blastlight-nut-shooter'?[...(lanes[b.row]||[])].sort((a,z)=>a.x-z.x||a.id-z.id):b.star||b.homing||radial?s.zombies:lanes[b.row]||[])){\n   if(z.dead||z.hp<=0||z.charmed||z.type==='obsidian-imp'&&z.chargeLeft>0||(!b.star&&!b.homing&&!radial&&z.row!==b.row)||b.hit.has(z.id))continue;\n   if(b.bounceStartX!==u",
      " if(b.life<=0)continue;\n  for(const z of (b.artPlantId===XC_NUT||b.artPlantId==='blastlight-nut-shooter'?[...(lanes[b.row]||[])].sort((a,z)=>a.x-z.x||a.id-z.id):b.star||b.homing||b.radialCherry?s.zombies:lanes[b.row]||[])){\n   if(z.dead||z.hp<=0||z.charmed||z.type==='obsidian-imp'&&z.chargeLeft>0||(!b.star&&!b.homing&&!b.radialCherry&&z.row!==b.row)||b.hit.has(z.id))continue;\n   if(b.bounceStartX!==u"
    ],
    [
      "55)*boardFor(s).ch))<58\n    : b.star||b.homing||radial?Math.hypot(z.x-b.x,(z.y-38)-b.y)<35\n    :Math.abs(z.x-b.x)<2",
      "55)*boardFor(s).ch))<58\n    : b.star||b.homing||b.radialCherry?Math.hypot(z.x-b.x,(z.y-38)-b.y)<35\n    :Math.abs(z.x-b.x)<2"
    ],
    [
      "refundCeiling,s.sun):0;\n dt=Math.min(.05,Math.max(0,dt));s.t+=dt;\n settleLoans(s,dt,message);\n if(s.tempMelons?.length)s.tempMelons=s.tempMelons.filter(m=>s.t-m.time<.24);\n if(s.r106Fumes){for(const f of s.r106Fumes)f.life-=dt;s.r106Fumes=s.r106Fumes.filter(f=>f.life>0);}r35Prune(s);r83Prune(s);prunePvz2Fx(s,dt);s.messageLeft=Math.max(0,s.messageLeft-dt);\n s.deadZombies??=[];\n fo",
      "refundCeiling,s.sun):0;\n dt=Math.min(.05,Math.max(0,dt));s.t+=dt;if(s.r106Fumes){for(const f of s.r106Fumes)f.life-=dt;s.r106Fumes=s.r106Fumes.filter(f=>f.life>0);}r35Prune(s);r83Prune(s);prunePvz2Fx(s,dt);s.messageLeft=Math.max(0,s.messageLeft-dt);\n s.deadZombies??=[];\n fo"
    ]
  ],
  "src/render.js": [
    [
      "import {TEMP_CLIP,LOAN_DOOM,tempAtPoint} from './r2-20-temporary.js';\nimport {temporaryLabel,drawTemporary,drawTempMelons} from './r2-20-temporary-art.js';\nimport {isWindSun} from ",
      "import {isWindSun} from "
    ],
    [
      ",p,x,y,scale=1,time=0){\n if(p.id?.startsWith('temp-')){drawTemporary(c,p,x,y,scale,prefersReducedMotion?0:time);return;}\n // Render every dense p",
      ",p,x,y,scale=1,time=0){\n // Render every dense p"
    ],
    [
      "fefae','900','center');\n text(c,String(s?.sun??500),128,37,25,s?.sun<0?'#ffafa0':'#f9e29d','900','center');\n text(c,battleLevel(s)?.",
      "fefae','900','center');\n text(c,String(s?.sun??500),128,37,25,'#f9e29d','900','center');\n text(c,battleLevel(s)?."
    ],
    [
      "0eac8','800','center');\n const fertilizer=adventureFertilizerAvailable(s);\n box(c,1252,14,157,36,8,fertilizer&&s.tool==='fertilizer'?'#ad8949':'#304d37','#a8b58a',2);\n const top=fertilizer?'肥料 ×'+(s.fertilizerCount||0)+(s.tutorialStep<3?' · 点植物':' · '+Math.ceil(s.fertilizerTimer||0)+'s')\n  :s?.bonusPeas>0?'赠送豌豆 ×'+s.bonusPeas:'已带 '+cards.length+' 张';\n text(c,top,1330,32,14,'#fff1c5','900','center');\n for(const [id,x] of [[TEMP_CLIP,1252],[LOAN_DOOM,1333]]){\n  const armed=s?.selected===id,loan=id===LOAN_DOOM,cd=s?.cooldowns?.[id]||0;\n  const ready=loan?cd<=1e-8:(s?.sun||0)>=25;\n  box(c,x,56,76,90,8,armed?'#886025':!ready?'#37463f':loan?'#54346f':'#165c4c',armed?'#ffe892':loan?'#edb7fc':'#91c9a2',2);\n  paintPlant(c,{id},x+38,102,.56,s?.t||0);\n  text(c,armed?'点地种植':getPlant(id).name,x+38,112,13,'#fff9d7','900','center');\n  text(c,loan&&cd>1e-8?cd.toFixed(1)+'s':loan?'0 阳光':'25 阳光',x+38,133,14,ready?'#ffe07b':'#ffc1b6','800','center');\n }\n if(s?.doomLoans?.length){\n  box(c,20,162,212,32,9,'#3c214aef','#ffd895',1.5);\n  text(c,'待扣 '+s.doomLoans.length+' 笔 · 下一笔 '+s.doomLoans[0].toFixed(1)+'s',126,178,15,'#fff1b4','900','center');\n }\n}\nfunction status(c,s",
      "0eac8','800','center');\n box(c,1252,30,157,100,9,'#304d37','#7d9c68',2);\n if(adventureFertilizerAvailable(s)){\n  box(c,1252,30,157,100,9,s.tool==='fertilizer'?'#ad8949':'#46653b','#d6b777',2);\n  box(c,1264,48,40,45,6,'#c8aa6c','#846238',2);\n  text(c,'叶',1284,70,19,'#35572a','900','center');\n  text(c,'肥料 ×'+(s.fertilizerCount||0),1353,60,16,'#fff1c5','900','center');\n  text(c,s.tutorialStep<3?'点击植物':'下袋 '+Math.ceil(s.fertilizerTimer||0)+'s',1353,94,12,'#e6edc9','750','center');\n }else{\n  text(c,battleLevel(s)?'携带 '+s.decks.length+' 张':'携带 10 / 10',1330,59,16,'#fff1c5','900','center');\n  text(c,s?.mode==='adventure'&&s.bonusPeas>0?'赠送豌豆 ×'+s.bonusPeas:'5列 × 2行',1330,95,14,'#cce1bb','750','center');\n }\n}\nfunction status(c,s"
    ],
    [
      "Scale,s.t);c.restore();\n   if(spec?.temporaryPlant){\n    box(c,x-34,y-11,68,20,9,'#153e34ed','#ffde80',1);\n    text(c,temporaryLabel(p),x,y-1,13,'#fff2ae','900','center');\n   }\n   if(p.cover>0){\n    c.",
      "Scale,s.t);c.restore();\n   if(p.cover>0){\n    c."
    ],
    [
      "06Fumes(c,s.r106Fumes);\n  drawTempMelons(c,s);\n  if(s.dragPreview){\n   ",
      "06Fumes(c,s.r106Fumes);\n  if(s.dragPreview){\n   "
    ],
    [
      " if(p.delay>0)continue;\n    if(p.tempThorn){\n     c.save();c.translate(p.x,p.y);c.rotate(Math.atan2(p.visualVY||0,p.visualVX||325));\n     oval(c,-5,0,15,3,'#faffb370');oval(c,0,0,11,4,'#934431');oval(c,1,-1,10,2.3,'#ffd786');c.restore();continue;\n    }\n    if(drawFullLineRound",
      " if(p.delay>0)continue;\n    if(drawFullLineRound"
    ],
    [
      "t(s.hover.x,s.hover.y);\n  const special=specialSeedAtPoint(s.hover.x,s.hover.y),temp=tempAtPoint(s.hover.x,s.hover.y),seed=temp?getPlant(temp):special?getPlant(specialSeedId(s.specialSeed)):index>=0?s.decks[index]:null;\n  if(seed){\n   const x=s",
      "t(s.hover.x,s.hover.y);\n  const special=specialSeedAtPoint(s.hover.x,s.hover.y),seed=special?getPlant(specialSeedId(s.specialSeed)):index>=0?s.decks[index]:null;\n  if(seed){\n   const x=s"
    ],
    [
      "ndex]:null;\n  if(seed){\n   const x=temp?1030:special?25:Math.max(220,Math.min(1030,L_DECK_X(index)));\n   box(c,x,162,386,79,12",
      "ndex]:null;\n  if(seed){\n   const x=special?25:Math.max(220,Math.min(1030,L_DECK_X(index)));\n   box(c,x,162,386,79,12"
    ],
    [
      "82,16,'#ffe5a5','900');\n   text(c,'冷却 '+(seed.cooldown??14)+'秒',x+364,182,13,'#f1e1bc','750','right');\n   const desc=special?'特",
      "82,16,'#ffe5a5','900');\n   text(c,'冷却 '+(seed.cooldown||14)+'秒',x+364,182,13,'#f1e1bc','750','right');\n   const desc=special?'特"
    ]
  ],
  "src/model.js": [
    [
      "import {TEMP_PLANTS,TEMP_RECIPES,tempState} from './r2-20-temporary.js';\nimport {WIND_EMPEROR_SPE",
      "import {WIND_EMPEROR_SPE"
    ],
    [
      "充能；终极爆光帝果之间不能互相提供充能。'),\n  f(NUCLEAR_NUT,'核爆坚果',['cherry-nut','travel-nuclear-cherry'],{icon:'cherry-wall',hp:8000,cooldown:50,ultimate:true,xcOriginal:true,explosionImmune:false,nuclearAura:600},'新刺原创究极，8000韧性，不免疫爆炸。点击消耗1000韧性发射核爆樱桃同款36枚环形穿透核弹，不附带起始爆炸或辐射场。韧性小于或等于本次消耗时，仍可发射并消失。相邻八格有樱桃坚果减伤50%，有毁灭坚果改耗500韧性；两种效果可同时生效。以本体为中心3×3辐射区每秒600伤害；全场最多2株，禁止同一行、同一列及相邻八格。随核爆樱桃试炼解锁。'),\n  f('imitation-solar-emp",
      "充能；终极爆光帝果之间不能互相提供充能。'),\n  f(NUCLEAR_NUT,'核爆坚果',['cherry-nut','travel-nuclear-cherry'],{icon:'cherry-wall',hp:8000,cooldown:50,ultimate:true,xcOriginal:true,explosionImmune:false,nuclearAura:600},'新刺原创究极，8000韧性，不免疫爆炸。点击消耗1000韧性发射核爆樱桃同款36枚环形穿透核弹，不附带起始爆炸或辐射场。相邻八格有樱桃坚果减伤50%，有毁灭坚果改耗500韧性；两种效果可同时生效。以本体为中心3×3辐射区每秒600伤害；全场最多2株，禁止同一行、同一列及相邻八格。随核爆樱桃试炼解锁。'),\n  f('imitation-solar-emp"
    ],
    [
      "附加灼烧，原版范围与热量机制待核。'}\n]);\nconst plantMap=new Map([...SEEDS,...ADVENTURE_SEEDS,...PVZ2_SEEDS,...RECIPES,...TRAVEL_VARIANTS,...R82_PLANTS,...R2_19_DERIVED_PLANTS,...TEMP_PLANTS].map(x=>[x.id,x]));\n// Conservative classifi",
      "附加灼烧，原版范围与热量机制待核。'}\n]);\nconst plantMap=new Map([...SEEDS,...ADVENTURE_SEEDS,...PVZ2_SEEDS,...RECIPES,...TRAVEL_VARIANTS,...R82_PLANTS,...R2_19_DERIVED_PLANTS].map(x=>[x.id,x]));\n// Conservative classifi"
    ],
    [
      "get('cherry-gatling'));\nfor(const p of TEMP_RECIPES)recipes.set(fusionKey(...p.inputs),p);\nexport function getPlant",
      "get('cherry-gatling'));\nexport function getPlant"
    ],
    [
      "parts:parts||[spec.id],\n    hp:spec.id==='travel-fire-emperor'?spec.hp+3000:spec.hp,maxHp:spec.hp,age:0,attackFx:0,hurtFx:0,fireTimer:.65,sunTimer:spec.sun?6:Infinity,...windState(spec.id),...(spec.temporaryPlant?tempState(spec.id):{}),...(spec.squashKelp?{kelpCharges:3,kelpCooldown:0}:{}),...(spec.kelpBurst?{kelpBurstTimer:1,kelpBurstPhase:0}:{}),...(spec.cactusKelp?{cactusKelpTimer:10}:{}),...(spec.kelpTorch?{kelpTorchCount:0}:{}),...(spec.spike?{spikeTimer:0}:{}),...(spec.kelpSpike||spec.landKelpSpike?{kelpSpikeTimer:0}:{}),\n    ...(spec.id===BLAST_",
      "parts:parts||[spec.id],\n    hp:spec.id==='travel-fire-emperor'?spec.hp+3000:spec.hp,maxHp:spec.hp,age:0,attackFx:0,hurtFx:0,fireTimer:.65,sunTimer:spec.sun?6:Infinity,...windState(spec.id),...(spec.squashKelp?{kelpCharges:3,kelpCooldown:0}:{}),...(spec.kelpBurst?{kelpBurstTimer:1,kelpBurstPhase:0}:{}),...(spec.cactusKelp?{cactusKelpTimer:10}:{}),...(spec.kelpTorch?{kelpTorchCount:0}:{}),...(spec.spike?{spikeTimer:0}:{}),...(spec.kelpSpike||spec.landKelpSpike?{kelpSpikeTimer:0}:{}),\n    ...(spec.id===BLAST_"
    ]
  ],
  "src/r96-fusion-tree.js": [
    [
      "import {TEMP_PLANTS,TEMP_RECIPES} from './r2-20-temporary.js';\nimport {SEEDS,ADVENTURE_",
      "import {SEEDS,ADVENTURE_"
    ],
    [
      "} from './r52-data.js';\nexport function allR96Plants(){return [...new Map([...SEEDS,...ADVENTURE_SEEDS,...PVZ2_SEEDS,...RECIPES,...TRAVEL_VARIANTS,...R82_PLANTS,...TEMP_PLANTS].map(p=>[p.id,p])).values()];}\nconst routes=[],seen=new",
      "} from './r52-data.js';\nexport function allR96Plants(){return [...new Map([...SEEDS,...ADVENTURE_SEEDS,...PVZ2_SEEDS,...RECIPES,...TRAVEL_VARIANTS,...R82_PLANTS].map(p=>[p.id,p])).values()];}\nconst routes=[],seen=new"
    ],
    [
      "slice(),unavailable});}\nfor(const p of [...RECIPES,...TRAVEL_VARIANTS,...TEMP_RECIPES]){add(p.id,p.inputs,p.ordered);for(const pair of p.alternateInputs||[])add(p.id,pair,p.ordered);}\nfor(const p of GIANT_REC",
      "slice(),unavailable});}\nfor(const p of [...RECIPES,...TRAVEL_VARIANTS]){add(p.id,p.inputs,p.ordered);for(const pair of p.alternateInputs||[])add(p.id,pair,p.ordered);}\nfor(const p of GIANT_REC"
    ]
  ],
  "src/save.js": [
    [
      "import {restoreTemp} from './r2-20-temporary.js';\nimport {BLAST_EMPEROR,NU",
      "import {BLAST_EMPEROR,NU"
    ],
    [
      "[key]=p[key]===true;\n }\n if(getPlant(base.id).temporaryPlant)restoreTemp(base);\n // A platform inherited",
      "[key]=p[key]===true;\n }\n // A platform inherited"
    ],
    [
      "reDeckIds.slice()}:{}),\n  t:s.t,sun:s.sun,doomLoans:s.doomLoans||[],autoCollectSun:s.autoCollectSun===true,sleepPlanting:s.sleepPlanting===true,specialSeed:specialSeedId(s.specialSeed),specialCooldown:s.specialCooldown||0,mysteryUnlocked:s.mysteryUnlocked===true,mysteryPlants:s.mysteryPlants||[],mysterySeed:s.mysterySeed,mysteryCooldown:s.mysteryCooldown||0,fusionCards:s.fusionCards||{},grid:s.grid,zombies:s.zombies,fogClear:s.fogClear||0,\n  bullets:s.bullets.slic",
      "reDeckIds.slice()}:{}),\n  t:s.t,sun:s.sun,autoCollectSun:s.autoCollectSun===true,sleepPlanting:s.sleepPlanting===true,specialSeed:specialSeedId(s.specialSeed),specialCooldown:s.specialCooldown||0,mysteryUnlocked:s.mysteryUnlocked===true,mysteryPlants:s.mysteryPlants||[],mysterySeed:s.mysterySeed,mysteryCooldown:s.mysteryCooldown||0,fusionCards:s.fusionCards||{},grid:s.grid,zombies:s.zombies,fogClear:s.fogClear||0,\n  bullets:s.bullets.slic"
    ],
    [
      "ber(raw.coins,0,0,1e9);\n s.doomLoans=(Array.isArray(raw.doomLoans)?raw.doomLoans:[]).filter(n=>Number.isFinite(n)&&n>=0&&n<=10).sort((a,b)=>a-b);\n const cooldowns=asObjec",
      "ber(raw.coins,0,0,1e9);\n const cooldowns=asObjec"
    ],
    [
      "mber(value,0,0,120)]));\n s.fogClear=number(raw.fogClear,0,0,30);s.sun=number(raw.sun,500,-1e9,1e9);s.t=number(raw.t,0,0,1e9);\n s.kills=integer(raw.kil",
      "mber(value,0,0,120)]));\n s.fogClear=number(raw.fogClear,0,0,30);s.sun=number(raw.sun,500,0,1e9);s.t=number(raw.t,0,0,1e9);\n s.kills=integer(raw.kil"
    ]
  ],
  "index.html": [
    [
      "m>PVZXC</em></span></a>\n   <div class=\"header-right\"><span class=\"version\">WEB · 0.3 正式版 · R2-20</span><button class=\"landscape-toggle\" id=\"landscapeToggle\" type=\"button\" aria-pressed=\"false\" aria-label=\"切换横屏布局\">横屏</button><button class=\"aux-entry\" id=\"specialSlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"specialSlotPanel\" aria-pressed=\"false\">特殊卡槽</button><button class=\"aux-entry\" id=\"mysterySlotButton\" type=\"button\" hidden aria-expanded=\"false\" aria-controls=\"mysterySlotPanel\" aria-pressed=\"false\">神秘卡槽</button><button class=\"aux-entry\" id=\"labToolsButton\" type=\"button\" hidden>实验室工具</button><button class=\"aux-entry\" id=\"plantStatsButton\" type=\"button\" hidden>植物统计</button><button class=\"plain-button\" id=\"headerHelp\" type=\"button\">图鉴与说明 <span aria-hidden=\"true\">?</span></button></div>\n   <section class=\"aux-p",
      "m>PVZXC</em></span></a>\n   <div class=\"header-right\"><span class=\"version\">WEB · 0.3 正式版 · R2-19</span><button class=\"landscape-toggle\" id=\"landscapeToggle\" type=\"button\" aria-pressed=\"false\" aria-label=\"切换横屏布局\">横屏</button><button class=\"aux-entry\" id=\"specialSlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"specialSlotPanel\" aria-pressed=\"false\">特殊卡槽</button><button class=\"aux-entry\" id=\"mysterySlotButton\" type=\"button\" hidden aria-expanded=\"false\" aria-controls=\"mysterySlotPanel\" aria-pressed=\"false\">神秘卡槽</button><button class=\"aux-entry\" id=\"labToolsButton\" type=\"button\" hidden>实验室工具</button><button class=\"aux-entry\" id=\"plantStatsButton\" type=\"button\" hidden>植物统计</button><button class=\"plain-button\" id=\"headerHelp\" type=\"button\">图鉴与说明 <span aria-hidden=\"true\">?</span></button></div>\n   <section class=\"aux-p"
    ],
    [
      "a-hidden=\"true\">✿</div>\n      <h1 id=\"overlayTitle\">植物大战僵尸 新刺版</h1><div class=\"aux-release\">0.3 · R2-20　临时植物 · 六种临时植物 · 贷款毁灭菇</div>\n      <p id=\"overlayDesc",
      "a-hidden=\"true\">✿</div>\n      <h1 id=\"overlayTitle\">植物大战僵尸 新刺版</h1><div class=\"aux-release\">0.3 · R2-19　新增 11 个融合配方 · 小喷菇家族密植</div>\n      <p id=\"overlayDesc"
    ],
    [
      "3 条</span>\n      </div>\n      <div class=\"guide-section-title\">融合洋芋 · 左中右三株配方</div><div class=\"recipe-grid\" id=\"giantRecipeGrid\"></div><div class=\"guide-section-title\">旅行冒险专项配方（通关解锁）</div><div class=\"recipe-grid\" id=\"travelRecipeGrid\"></div><div class=\"guide-section-title\">历史配方图鉴</div><p>贷款毁灭菇　0 阳光，冷却 3 秒。种下立刻爆炸，不留坑。10 秒后阳光达到 200 扣 200，否则扣 300，可为负数。每笔独立计时。</p><p>临时植物　右上角临时卡槽可点选或拖放。临时弹夹消耗 25 阳光，无需合成。种下后点击启动，每 0.15 秒向四周发射 20 颗豌豆，共 5 轮。也可在启动前进行下列融合。弹药用完后植物消失。</p>\n      <div class=\"recipe-grid\" id=\"recipeGrid\"></div>\n      <div class=\"guide-",
      "3 条</span>\n      </div>\n      <div class=\"guide-section-title\">融合洋芋 · 左中右三株配方</div><div class=\"recipe-grid\" id=\"giantRecipeGrid\"></div><div class=\"guide-section-title\">旅行冒险专项配方（通关解锁）</div><div class=\"recipe-grid\" id=\"travelRecipeGrid\"></div><div class=\"guide-section-title\">历史配方图鉴</div><div class=\"recipe-grid\" id=\"recipeGrid\"></div>\n      <div class=\"guide-"
    ]
  ]
};

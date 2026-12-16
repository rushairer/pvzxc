export const R2_21_EDITS={
  "src/main.js": [
    [
      "import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,TEMP_RECIPES,tempSeedId,tempAtPoint} from './r2-20-temporary.js';\nimport {GIANT_RECIPES,fu",
      "import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,TEMP_RECIPES,tempAtPoint} from './r2-20-temporary.js';\nimport {GIANT_RECIPES,fu"
    ],
    [
      "=$('mysterySlotPanel');\nconst temporaryButton=$('temporarySlotButton'),temporaryPanel=$('temporarySlotPanel');\nconst temporaryChoices=[[TEMP_CLIP,$('temporaryClip')],[LOAN_DOOM,$('temporaryLoan')]];\nfunction closeTemporaryPanel(){\n temporaryPanel.hidden=true;temporaryButton.setAttribute('aria-expanded','false');\n}\nfunction syncTemporaryAim(){\n temporaryButton.setAttribute('aria-pressed',String(!!tempArmed));\n temporaryButton.textContent=tempArmed?'临时卡槽 · 选地':'临时卡槽';\n}\nfunction refreshTemporaryPanel(){\n const ready=playable(),current=tempSeedId(game),cd=game?.cooldowns?.[LOAN_DOOM]||0;\n const info=!ready?'进入或继续一局游戏后即可使用。':cd>1e-8?'贷款毁灭菇冷却 '+Math.ceil(cd)+' 秒 · 切换不刷新':'选择临时植物，再点击草坪种植。';\n if($('temporarySlotInfo').textContent!==info)$('temporarySlotInfo').textContent=info;\n for(const [id,b] of temporaryChoices){\n  labelPlantButton(b,getPlant(id).name+' ☀'+costFor(id),id);\n  b.disabled=!ready||(game.sandbox?.kind!=='lab'&&costFor(id)>0&&game.sun<costFor(id))||(game.cooldowns?.[id]||0)>1e-8;\n  b.setAttribute('aria-pressed',String(current===id));\n }\n}\ntemporaryButton.addEventListener('click',()=>{\n if(!temporaryPanel.hidden){closeTemporaryPanel();return;}\n cancelDrag();sandboxPanel.hidden=statsPanel.hidden=true;\n temporaryPanel.hidden=false;temporaryButton.setAttribute('aria-expanded','true');refreshTemporaryPanel();\n});\n$('temporarySlotClose').addEventListener('click',closeTemporaryPanel);\nfor(const [id,b] of temporaryChoices)b.addEventListener('click',()=>{\n if(!playable()||b.disabled||temporaryPanel.hidden)return;\n cancelDrag();game.tempSeed=id;tempArmed=id;game.selected=id;\n game.tool='seed';game.shovel=false;game.glovePickup=null;syncTemporaryAim();\n notify('已选 '+getPlant(id).name+'，点击目标格种植');\n});\ncloseTemporaryPanel();syncTemporaryAim();\nfunction closeMysteryPan",
      "=$('mysterySlotPanel');\nfunction closeMysteryPan"
    ],
    [
      "ia-expanded','false');}\nfunction clearSpecialAim(){tempArmed=false;closeTemporaryPanel();syncTemporaryAim();specialArmed=false;fusionArmed=null;mysteryArmed=null;closeMysteryPanel();refreshMysterySlot();syncSpecialAim();if(game){game.giantAim=null;if(!drag){game.specialSelected=false;game.selected=null;}}closeSpecialPanel();}\nfunction updateSpecialPa",
      "ia-expanded','false');}\nfunction clearSpecialAim(){tempArmed=false;specialArmed=false;fusionArmed=null;mysteryArmed=null;closeMysteryPanel();refreshMysterySlot();syncSpecialAim();if(game){game.giantAim=null;if(!drag){game.specialSelected=false;game.selected=null;}}closeSpecialPanel();}\nfunction updateSpecialPa"
    ],
    [
      "Panel.hidden=false;\n});\n$('labToolsButton').addEventListener('click',()=>{cancelDrag();sandboxPanel.hidden=!sandboxPanel.hidden;statsPanel.hidden=true;});\n$('labToolsClose').addEv",
      "Panel.hidden=false;\n});\n$('labToolsButton').addEventListener('click',()=>{sandboxPanel.hidden=!sandboxPanel.hidden;statsPanel.hidden=true;});\n$('labToolsClose').addEv"
    ],
    [
      ".textContent=content;\n}\n$('plantStatsButton').addEventListener('click',()=>{cancelDrag();statsPanel.hidden=!statsPanel.hidden;sandboxPanel.hidden=true;renderStats();});\n$('plantStatsClose').add",
      ".textContent=content;\n}\n$('plantStatsButton').addEventListener('click',()=>{statsPanel.hidden=!statsPanel.hidden;sandboxPanel.hidden=true;renderStats();});\n$('plantStatsClose').add"
    ],
    [
      "\n if(drag)return false;\n const {x,y}=point(ev),special=specialSeedAtPoint(x,y),index=seedAtPoint(x,y),temp=tempAtPoint(x,y,game),seed=temp?getPlant(temp):special?getPlant(specialSeedId(game?.specialSeed)):index>=0&&game?.decks[index];\n if(!playable())return f",
      "\n if(drag)return false;\n const {x,y}=point(ev),special=specialSeedAtPoint(x,y),index=seedAtPoint(x,y),temp=tempAtPoint(x,y),seed=temp?getPlant(temp):special?getPlant(specialSeedId(game?.specialSeed)):index>=0&&game?.decks[index];\n if(!playable())return f"
    ],
    [
      "v),special};\n if(seed){\n  clearSpecialAim();game.selected=seed.id;game.specialSelected=special;game.shovel=false;game.tool='seed';game.glovePickup=null;\n  drag={kind:'seed',source,pointerId:id,id:seed.id,x,y,startX:x,startY:y,special,moved:false,options};\n }else if(game.tool==='g",
      "v),special};\n if(seed){\n  const wasTemp=tempArmed;clearSpecialAim();game.selected=seed.id;game.specialSelected=special;game.shovel=false;game.tool='seed';game.glovePickup=null;\n  drag={kind:'seed',wasTemp,source,pointerId:id,id:seed.id,x,y,startX:x,startY:y,special,moved:false,options};\n }else if(game.tool==='g"
    ],
    [
      "pecial:!!drag.special};\n if(drag.kind==='seed'&&!drag.moved&&tempAtPoint(x,y,game)===id&&playable()){\n  cancelDrag();game.tempSeed=id===TEMP_CLIP?LOAN_DOOM:TEMP_CLIP;\n  notify('临时卡槽 · '+getPlant(game.tempSeed).name+' · 拖放种植');return true;\n }\n if(drag.special&&!dr",
      "pecial:!!drag.special};\n if(drag.kind==='seed'&&!drag.moved&&tempAtPoint(x,y)===id&&playable()){\n  const arm=drag.wasTemp!==id;cancelDrag();\n  if(arm){tempArmed=id;game.selected=id;notify(id===LOAN_DOOM?'选空地立即爆炸，10 秒后扣 200，阳光不足扣 300':'选择空地或叠在猫尾草、机枪射手、西瓜投手、向日葵上');}\n  return true;\n }\n if(drag.special&&!dr"
    ],
    [
      "e openSave();return;\n }\n if(ev.key==='Escape'&&!temporaryPanel.hidden){closeTemporaryPanel();temporaryButton.focus();return;}\n if(ev.key==='Escape'&&!",
      "e openSave();return;\n }\n if(ev.key==='Escape'&&!"
    ],
    [
      "sh=now;renderStats();}}\n if(!temporaryPanel.hidden)refreshTemporaryPanel();\n if(!specialPanel.hidden",
      "sh=now;renderStats();}}\n if(!specialPanel.hidden"
    ]
  ],
  "src/engine.js": [
    [
      "ontinue(s))return null;\n const next=classicRoundList(old.id)[old.number],n=newTravel(next.id,s.decks.map(p=>p.id),{completedLevels:s.travelCompletedLevels||[]},{retainedDeckIds:s.travelRetainedCards||[]});n.classic=classicNextState(s);n.autoCollectSun=s.autoCollectSun===true;n.sleepPlanting=s.sleepPlanting===true;n.specialSeed=specialSeedId(s.specialSeed);n.tempSeed=s.tempSeed;n.specialCooldown=s.specialCooldown||0;n.fusionCards={...s.fusionCards};n.sun=s.sun;n.doomLoans=[...(s.doomLoans||[])];n.coins=s.coins;n.kills=s.kills;n.totalSuns=s.totalSuns;n.solved=new Set(s.solved);n.cooldowns={...s.cooldowns};n.gloveCooldown={...s.gloveCooldown};n.gloveCollective=s.gloveCollective===true;n.mysteryUnlocked=s.mysteryUnlocked===true;n.mysteryPlants=[...(s.mysteryPlants||[])];n.mysterySeed=s.mysterySeed;n.mysteryCooldown=s.mysteryCooldown||0;n.r96Stats=s.r96Stats;n.r96Seq=s.r96Seq||0;\n // The formation is pre",
      "ontinue(s))return null;\n const next=classicRoundList(old.id)[old.number],n=newTravel(next.id,s.decks.map(p=>p.id),{completedLevels:s.travelCompletedLevels||[]},{retainedDeckIds:s.travelRetainedCards||[]});n.classic=classicNextState(s);n.autoCollectSun=s.autoCollectSun===true;n.sleepPlanting=s.sleepPlanting===true;n.specialSeed=specialSeedId(s.specialSeed);n.specialCooldown=s.specialCooldown||0;n.fusionCards={...s.fusionCards};n.sun=s.sun;n.doomLoans=[...(s.doomLoans||[])];n.coins=s.coins;n.kills=s.kills;n.totalSuns=s.totalSuns;n.solved=new Set(s.solved);n.cooldowns={...s.cooldowns};n.gloveCooldown={...s.gloveCooldown};n.gloveCollective=s.gloveCollective===true;n.mysteryUnlocked=s.mysteryUnlocked===true;n.mysteryPlants=[...(s.mysteryPlants||[])];n.mysterySeed=s.mysterySeed;n.mysteryCooldown=s.mysteryCooldown||0;n.r96Stats=s.r96Stats;n.r96Seq=s.r96Seq||0;\n // The formation is pre"
    ]
  ],
  "src/render.js": [
    [
      "import {tempSeedId,tempAtPoint} from './r2-20-temporary.js';\nimport {temporaryLabel,d",
      "import {TEMP_CLIP,LOAN_DOOM,tempAtPoint} from './r2-20-temporary.js';\nimport {temporaryLabel,d"
    ],
    [
      "ff1c5','900','center');\n const temp=getPlant(tempSeedId(s)),armed=s?.selected===temp.id,cd=s?.cooldowns?.[temp.id]||0;\n const ready=cd<=1e-8&&(!temp.cost||s?.sandbox?.kind==='lab'||(s?.sun||0)>=temp.cost);\n box(c,1252,56,157,90,8,armed?'#ffe4a3':ready?'#d7dfb4':'#a4ae91',armed?'#fff8bb':'#a0ba84',2);\n paintPlant(c,{id:temp.id},1283,119,.71,s?.t||0);\n text(c,temp.name,1356,79,15,'#293e26','900','center');\n text(c,cd>1e-8?'冷却 '+cd.toFixed(1)+'s':'☀ '+temp.cost,1356,103,14,ready?'#704719':'#832c24','900','center');\n text(c,armed?'临时卡槽 · 点地种植':'临时卡槽 · 点按切换 / 拖放',1330,132,11,'#35472b','800','center');\n if(s?.doomLoans?.length",
      "ff1c5','900','center');\n for(const [id,x] of [[TEMP_CLIP,1252],[LOAN_DOOM,1333]]){\n  const armed=s?.selected===id,loan=id===LOAN_DOOM,cd=s?.cooldowns?.[id]||0;\n  const ready=loan?cd<=1e-8:(s?.sun||0)>=25;\n  box(c,x,56,76,90,8,armed?'#886025':!ready?'#37463f':loan?'#54346f':'#165c4c',armed?'#ffe892':loan?'#edb7fc':'#91c9a2',2);\n  paintPlant(c,{id},x+38,102,.56,s?.t||0);\n  text(c,armed?'点地种植':getPlant(id).name,x+38,112,13,'#fff9d7','900','center');\n  text(c,loan&&cd>1e-8?cd.toFixed(1)+'s':loan?'0 阳光':'25 阳光',x+38,133,14,ready?'#ffe07b':'#ffc1b6','800','center');\n }\n if(s?.doomLoans?.length"
    ],
    [
      "t(s.hover.x,s.hover.y);\n  const special=specialSeedAtPoint(s.hover.x,s.hover.y),temp=tempAtPoint(s.hover.x,s.hover.y,s),seed=temp?getPlant(temp):special?getPlant(specialSeedId(s.specialSeed)):index>=0?s.decks[index]:null;\n  if(seed){\n   const x=t",
      "t(s.hover.x,s.hover.y);\n  const special=specialSeedAtPoint(s.hover.x,s.hover.y),temp=tempAtPoint(s.hover.x,s.hover.y),seed=temp?getPlant(temp):special?getPlant(specialSeedId(s.specialSeed)):index>=0?s.decks[index]:null;\n  if(seed){\n   const x=t"
    ]
  ],
  "src/r2-20-temporary.js": [
    [
      "P_CLIP||id===LOAN_DOOM;\nexport const tempSeedId=s=>temporarySeed(s?.tempSeed)?s.tempSeed:TEMP_CLIP;\nexport const tempAtPoint=(x,y,s)=>x>=1252&&x<=1409&&y>=56&&y<=146?tempSeedId(s):null;\nexport function settleLo",
      "P_CLIP||id===LOAN_DOOM;\nexport const tempAtPoint=(x,y)=>x>=1252&&x<=1409&&y>=56&&y<=146?(x<1331?TEMP_CLIP:LOAN_DOOM):null;\nexport function settleLo"
    ]
  ],
  "src/save.js": [
    [
      "import {restoreTemp,tempSeedId} from './r2-20-temporary.js';\nimport {BLAST_EMPEROR,NU",
      "import {restoreTemp} from './r2-20-temporary.js';\nimport {BLAST_EMPEROR,NU"
    ],
    [
      "reDeckIds.slice()}:{}),\n  t:s.t,sun:s.sun,doomLoans:s.doomLoans||[],autoCollectSun:s.autoCollectSun===true,sleepPlanting:s.sleepPlanting===true,specialSeed:specialSeedId(s.specialSeed),tempSeed:tempSeedId(s),specialCooldown:s.specialCooldown||0,mysteryUnlocked:s.mysteryUnlocked===true,mysteryPlants:s.mysteryPlants||[],mysterySeed:s.mysterySeed,mysteryCooldown:s.mysteryCooldown||0,fusionCards:s.fusionCards||{},grid:s.grid,zombies:s.zombies,fogClear:s.fogClear||0,\n  bullets:s.bullets.slic",
      "reDeckIds.slice()}:{}),\n  t:s.t,sun:s.sun,doomLoans:s.doomLoans||[],autoCollectSun:s.autoCollectSun===true,sleepPlanting:s.sleepPlanting===true,specialSeed:specialSeedId(s.specialSeed),specialCooldown:s.specialCooldown||0,mysteryUnlocked:s.mysteryUnlocked===true,mysteryPlants:s.mysteryPlants||[],mysterySeed:s.mysterySeed,mysteryCooldown:s.mysteryCooldown||0,fusionCards:s.fusionCards||{},grid:s.grid,zombies:s.zombies,fogClear:s.fogClear||0,\n  bullets:s.bullets.slic"
    ],
    [
      ".conveyorInterval||3);}\n s.autoCollectSun=raw.autoCollectSun===true;s.sleepPlanting=raw.sleepPlanting===true;s.specialSeed=specialSeedId(raw.specialSeed);s.tempSeed=tempSeedId(raw);s.specialCooldown=number(raw.specialCooldown,0,0,120);s.mysteryPlants=Array.isArray(raw.mysteryPlants)?raw.mysteryPlants.filter(isMysteryPlant):raw.mysteryUnlocked===true?['scaredy-king','scaredy-queen']:[];s.mysterySeed=isMysteryPlant(raw.mysterySeed)?raw.mysterySeed:MYSTERY_KING;mergeMysteryPlants(s,{completedLevels:[...new Set([...(s.travelCompletedLevels||[]),...(travelProgress.completedLevels||[])])]});s.mysteryCooldown=number(raw.mysteryCooldown,0,0,120);\n if(isSurvival(s.levelId",
      ".conveyorInterval||3);}\n s.autoCollectSun=raw.autoCollectSun===true;s.sleepPlanting=raw.sleepPlanting===true;s.specialSeed=specialSeedId(raw.specialSeed);s.specialCooldown=number(raw.specialCooldown,0,0,120);s.mysteryPlants=Array.isArray(raw.mysteryPlants)?raw.mysteryPlants.filter(isMysteryPlant):raw.mysteryUnlocked===true?['scaredy-king','scaredy-queen']:[];s.mysterySeed=isMysteryPlant(raw.mysterySeed)?raw.mysterySeed:MYSTERY_KING;mergeMysteryPlants(s,{completedLevels:[...new Set([...(s.travelCompletedLevels||[]),...(travelProgress.completedLevels||[])])]});s.mysteryCooldown=number(raw.mysteryCooldown,0,0,120);\n if(isSurvival(s.levelId"
    ]
  ],
  "index.html": [
    [
      "m>PVZXC</em></span></a>\n   <div class=\"header-right\"><span class=\"version\">WEB · 0.3 正式版 · R2-21</span><button class=\"landscape-toggle\" id=\"landscapeToggle\" type=\"button\" aria-pressed=\"false\" aria-label=\"切换横屏布局\">横屏</button><button class=\"aux-entry\" id=\"specialSlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"specialSlotPanel\" aria-pressed=\"false\">特殊卡槽</button><button class=\"aux-entry\" id=\"mysterySlotButton\" type=\"button\" hidden aria-expanded=\"false\" aria-controls=\"mysterySlotPanel\" aria-pressed=\"false\">神秘卡槽</button><button class=\"aux-entry\" id=\"temporarySlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"temporarySlotPanel\" aria-pressed=\"false\">临时卡槽</button><button class=\"aux-entry\" id=\"labToolsButton\" type=\"button\" hidden>实验室工具</button><button class=\"aux-entry\" id=\"plantStatsButton\" type=\"button\" hidden>植物统计</button><button class=\"plain-button\" id=\"headerHelp\" type=\"button\">图鉴与说明 <span aria-hidden=\"true\">?</span></button></div>\n   <section class=\"aux-p",
      "m>PVZXC</em></span></a>\n   <div class=\"header-right\"><span class=\"version\">WEB · 0.3 正式版 · R2-20</span><button class=\"landscape-toggle\" id=\"landscapeToggle\" type=\"button\" aria-pressed=\"false\" aria-label=\"切换横屏布局\">横屏</button><button class=\"aux-entry\" id=\"specialSlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"specialSlotPanel\" aria-pressed=\"false\">特殊卡槽</button><button class=\"aux-entry\" id=\"mysterySlotButton\" type=\"button\" hidden aria-expanded=\"false\" aria-controls=\"mysterySlotPanel\" aria-pressed=\"false\">神秘卡槽</button><button class=\"aux-entry\" id=\"labToolsButton\" type=\"button\" hidden>实验室工具</button><button class=\"aux-entry\" id=\"plantStatsButton\" type=\"button\" hidden>植物统计</button><button class=\"plain-button\" id=\"headerHelp\" type=\"button\">图鉴与说明 <span aria-hidden=\"true\">?</span></button></div>\n   <section class=\"aux-p"
    ],
    [
      "den>全线射手</button></div>\n   </section>\n   <section class=\"aux-panel\" id=\"temporarySlotPanel\" hidden aria-label=\"临时卡槽选择\">\n    <div class=\"aux-panel-head\"><strong>临时卡槽 · 仅1张</strong><button type=\"button\" id=\"temporarySlotClose\" aria-label=\"关闭临时卡槽\">×</button></div>\n    <div id=\"temporarySlotInfo\">选卡后点击草坪种植。</div>\n    <div class=\"aux-options\">\n     <button id=\"temporaryClip\" type=\"button\">临时弹夹 ☀25</button>\n     <button id=\"temporaryLoan\" type=\"button\">贷款毁灭菇 ☀0</button>\n    </div>\n    <small>弹夹可点击启动或用于融合。贷款毁灭菇 10 秒后扣 200 阳光，不足时扣 300。</small>\n   </section>\n   <sectio",
      "den>全线射手</button></div>\n   </section>\n   <sectio"
    ],
    [
      "a-hidden=\"true\">✿</div>\n      <h1 id=\"overlayTitle\">植物大战僵尸 新刺版</h1><div class=\"aux-release\">0.3 · R2-21　临时卡槽 · 选卡与切换</div>\n      <p id=\"overlayDesc",
      "a-hidden=\"true\">✿</div>\n      <h1 id=\"overlayTitle\">植物大战僵尸 新刺版</h1><div class=\"aux-release\">0.3 · R2-20　临时植物 · 六种临时植物 · 贷款毁灭菇</div>\n      <p id=\"overlayDesc"
    ],
    [
      "3 条</span>\n      </div>\n      <div class=\"guide-section-title\">融合洋芋 · 左中右三株配方</div><div class=\"recipe-grid\" id=\"giantRecipeGrid\"></div><div class=\"guide-section-title\">旅行冒险专项配方（通关解锁）</div><div class=\"recipe-grid\" id=\"travelRecipeGrid\"></div><div class=\"guide-section-title\">历史配方图鉴</div><p>贷款毁灭菇　0 阳光，冷却 3 秒。种下立刻爆炸，不留坑。10 秒后阳光达到 200 扣 200，否则扣 300，可为负数。每笔独立计时。</p><p>临时植物　点顶部「临时卡槽」选卡，再点草坪种植。战场右上角的卡片也可点按切换、拖放种植。临时弹夹消耗 25 阳光，无需合成。种下后点击启动，每 0.15 秒向四周发射 20 颗豌豆，共 5 轮。也可在启动前进行下列融合。弹药用完后植物消失。</p>\n      <div class=\"recipe",
      "3 条</span>\n      </div>\n      <div class=\"guide-section-title\">融合洋芋 · 左中右三株配方</div><div class=\"recipe-grid\" id=\"giantRecipeGrid\"></div><div class=\"guide-section-title\">旅行冒险专项配方（通关解锁）</div><div class=\"recipe-grid\" id=\"travelRecipeGrid\"></div><div class=\"guide-section-title\">历史配方图鉴</div><p>贷款毁灭菇　0 阳光，冷却 3 秒。种下立刻爆炸，不留坑。10 秒后阳光达到 200 扣 200，否则扣 300，可为负数。每笔独立计时。</p><p>临时植物　右上角临时卡槽可点选或拖放。临时弹夹消耗 25 阳光，无需合成。种下后点击启动，每 0.15 秒向四周发射 20 颗豌豆，共 5 轮。也可在启动前进行下列融合。弹药用完后植物消失。</p>\n      <div class=\"recipe"
    ]
  ],
  "styles.css": [
    [
      "ddle;margin-left:3px}\n\n\n#temporarySlotPanel .aux-options{grid-template-columns:repeat(2,minmax(0,1fr))}\n#temporarySlotPanel .aux-options button{display:flex;align-items:center;justify-content:center;gap:4px}\n#temporarySlotPanel .menu-portrait{order:-1;margin:0}\n.site-head .wordmark{min-width:0;overflow:hidden;white-space:nowrap}\n.site-head .header-right{flex-shrink:0;gap:clamp(4px,1vw,12px)}\n@media(max-width:1040px){.site-head .version{display:none}}\n@media(max-width:620px) and (orientation:portrait){\n .site-head:not(.landscape-layout .site-head) .header-right{flex-wrap:wrap;justify-content:flex-end;max-width:100%;gap:3px}\n .site-head:not(.landscape-layout .site-head){height:auto;min-height:32px;flex-basis:auto}\n .site-head .aux-entry{font-size:11px;padding:4px}\n}\n/* R2-18: keep selected-",
      "ddle;margin-left:3px}\n\n\n/* R2-18: keep selected-"
    ]
  ]
};

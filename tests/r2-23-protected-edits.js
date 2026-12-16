export const R2_23_EDITS={
  "src/main.js": [
    [
      "import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,TEMP_RECIPES,nextTempSeed,tempSeedId,tempAtPoint} from './r2-20-temporary.js';\nimport {GIANT_RECIPES,fu",
      "import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,TEMP_RECIPES,tempMaterial,nextTempSeed,tempSeedId,tempAtPoint} from './r2-20-temporary.js';\nimport {GIANT_RECIPES,fu"
    ],
    [
      "] of temporaryChoices){\n  const price=costFor(id);\n  labelPlantButton(b,get",
      "] of temporaryChoices){\n  const seed=tempMaterial(id),price=costFor(seed);\n  labelPlantButton(b,get"
    ],
    [
      "d).name+' ☀'+price,id);\n  b.disabled=!ready||(game.sandbox?.kind!=='lab'&&price>0&&game.sun<price)||(game.cooldowns?.[id]||0)>1e-8;\n  b.setAttribute('aria-p",
      "d).name+' ☀'+price,id);\n  b.disabled=!ready||(game.sandbox?.kind!=='lab'&&price>0&&game.sun<price)||(game.cooldowns?.[seed]||0)>1e-8;\n  b.setAttribute('aria-p"
    ]
  ],
  "src/engine.js": [
    [
      "import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,temporarySeed,settleLoans,updateTemporary} from './r2-20-temporary.js';\nimport {WIND_EMPEROR,isW",
      "import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,temporarySeed,tempRecipe,settleLoans,updateTemporary} from './r2-20-temporary.js';\nimport {WIND_EMPEROR,isW"
    ],
    [
      "row,col,id,options={}){\n const fromTempSlot=temporarySeed(id,s);\n const belt=!fromTempSlot&&!!battleLevel(s)?.conveyor&&!s.shovel&&!options.special&&!options.mystery&&!options.fusionCard;\n const refund=!fromTempSlot&&s.mode==='travel'&&!s.shovel&&!options.special&&!options.mystery&&!options.fusionCard&&(s.finalRefunds?.[id]||0)>0;\n const previous=s.grid[r",
      "row,col,id,options={}){\n const target=id&&id===s.tempSeed&&!s.shovel&&tempRecipe(id);\n if(target){\n  const base=s.grid[row]?.[col]?.id;\n  if(!base||battleRecipe(s,base,TEMP_CLIP)?.id!==target.id)return false;\n  id=TEMP_CLIP;\n }\n const belt=!temporarySeed(id)&&!!battleLevel(s)?.conveyor&&!s.shovel&&!options.special&&!options.mystery&&!options.fusionCard;\n const refund=!temporarySeed(id)&&s.mode==='travel'&&!s.shovel&&!options.special&&!options.mystery&&!options.fusionCard&&(s.finalRefunds?.[id]||0)>0;\n const previous=s.grid[r"
    ],
    [
      "种植或融合！');return false;}\n const selected=getPlant(id),fromTempSlot=temporarySeed(id,s),special=options.special===true,mystery=options.mystery===true;\n if(!selected||!battleCanUse(s,id)||(mystery?(!mysteryAvailable(s,id)||id!==s.mysterySeed):special?(!SPECIAL_SEEDS.includes(id)||id!==specialSeedId(s.specialSeed)):!fromTempSlot&&(selected.temporaryPlant||!s.decks.some(x=>x.id===id))))return false;\n if(mystery&&(s.mysteryC",
      "种植或融合！');return false;}\n const selected=getPlant(id),special=options.special===true,mystery=options.mystery===true;\n if(!selected||!battleCanUse(s,id)||(mystery?(!mysteryAvailable(s,id)||id!==s.mysterySeed):special?(!SPECIAL_SEEDS.includes(id)||id!==specialSeedId(s.specialSeed)):!temporarySeed(id)&&(selected.temporaryPlant||!s.decks.some(x=>x.id===id))))return false;\n if(mystery&&(s.mysteryC"
    ],
    [
      "再使用模仿者');return false;}\n const item=imitation||selected,temporary=!fromTempSlot&&!special&&!mystery&&(s.temporaryCards?.[id]||0)>0,price=s.sandbox?.kind==='lab'?0:fromTempSlot||mystery?costFor(item.id):special?costFor(item.id)*2*(replant?2:1):bonus||temporary||s.finalRefunds?.[id]>0||battleLevel(s)?.conveyor?0:costFor(item.id)*(replant?2:1);\n // Every successful pla",
      "再使用模仿者');return false;}\n const item=imitation||selected,temporary=!temporarySeed(id)&&!special&&!mystery&&(s.temporaryCards?.[id]||0)>0,price=s.sandbox?.kind==='lab'?0:temporarySeed(id)?selected.cost:mystery?costFor(item.id):special?costFor(item.id)*2*(replant?2:1):bonus||temporary||s.finalRefunds?.[id]>0||battleLevel(s)?.conveyor?0:costFor(item.id)*(replant?2:1);\n // Every successful pla"
    ],
    [
      "ow,col})=>({row,col}));\n if(!battleLevel(s)||(s.mode==='adventure'&&getAdventureLevel(s.levelId).number<2)||s.phase!=='playing'||s.paused)return [];\n const targets=[];\n for(",
      "ow,col})=>({row,col}));\n const target=id===s.tempSeed&&tempRecipe(id);\n if((!target&&(!battleLevel(s)||(s.mode==='adventure'&&getAdventureLevel(s.levelId).number<2)))||s.phase!=='playing'||s.paused)return [];\n const targets=[];\n for("
    ],
    [
      "nst p=s.grid[row][col];\n  if(p&&(id===FUSION_POTATO||id==='gift-box'||id==='tallnut'||battleRecipe(s,p.id,id))&&canPlantHere(s,row,col,id,options))targets.push({row,col});\n }\n return targets;\n}\nco",
      "nst p=s.grid[row][col];\n  if(p&&(id===FUSION_POTATO||id==='gift-box'||id==='tallnut'||target||battleRecipe(s,p.id,id))&&canPlantHere(s,row,col,id,options))targets.push({row,col});\n }\n return targets;\n}\nco"
    ]
  ],
  "src/render.js": [
    [
      "import {tempSeedId,tempAtPoint} from './r2-20-temporary.js';\nimport {temporaryLabel,d",
      "import {tempMaterial,tempSeedId,tempAtPoint} from './r2-20-temporary.js';\nimport {temporaryLabel,d"
    ],
    [
      "ff1c5','900','center');\n const temp=getPlant(tempSeedId(s)),price=costFor(temp.id),armed=s?.selected===temp.id,cd=s?.cooldowns?.[temp.id]||0;\n const ready=cd<=1e-8&&(!price||s?.sandbox?.kind==='lab'||(s?.sun||0)>=price);\n box(c,1252,56,157,90,8,",
      "ff1c5','900','center');\n const temp=getPlant(tempSeedId(s)),material=getPlant(tempMaterial(temp.id)),armed=s?.selected===temp.id,cd=s?.cooldowns?.[material.id]||0;\n const ready=cd<=1e-8&&(!material.cost||s?.sandbox?.kind==='lab'||(s?.sun||0)>=material.cost);\n box(c,1252,56,157,90,8,"
    ],
    [
      "93e26','900','center');\n text(c,cd>1e-8?'冷却 '+cd.toFixed(1)+'s':'☀ '+price,1356,103,14,ready?'#704719':'#832c24','900','center');\n text(c,armed?'临时卡槽 · 点地",
      "93e26','900','center');\n text(c,cd>1e-8?'冷却 '+cd.toFixed(1)+'s':'☀ '+material.cost,1356,103,14,ready?'#704719':'#832c24','900','center');\n text(c,armed?'临时卡槽 · 点地"
    ],
    [
      "82,16,'#ffe5a5','900');\n   text(c,'冷却 '+(seed.cooldown??14)+'秒',x+364,182,13,'#f1e1bc','750','right');\n   const desc=special?'特",
      "82,16,'#ffe5a5','900');\n   text(c,'冷却 '+(temp?getPlant(tempMaterial(temp)).cooldown:seed.cooldown??14)+'秒',x+364,182,13,'#f1e1bc','750','right');\n   const desc=special?'特"
    ]
  ],
  "src/r2-20-temporary.js": [
    [
      "否则扣 300，可欠至负数。每次独立结算。'}\n].map(p=>({...p,icon:p.id,hp:p.id===TEMP_SUN?4000:300,temporaryPlant:true,cooldown:p.cooldown??0,ultimate:false,xcOriginal:true}));\nexport const TEMP_RECIPE",
      "否则扣 300，可欠至负数。每次独立结算。'}\n].map(p=>({...p,icon:p.id,hp:p.id===TEMP_SUN?4000:300,temporaryPlant:true,ultimate:false,xcOriginal:true}));\nexport const TEMP_RECIPE"
    ],
    [
      "TS.filter(p=>p.inputs);\nexport const TEMP_SLOT_I",
      "TS.filter(p=>p.inputs);\nexport const temporarySeed=id=>id===TEMP_CLIP||id===LOAN_DOOM;\n// Product choices target an existing plant with a clip. They are never standalone seeds.\nexport const TEMP_SLOT_I"
    ],
    [
      "%TEMP_SLOT_IDS.length];\n// Fusion products can be bought only through the selected temporary slot.\nexport const temporarySeed=(id,s)=>id===TEMP_CLIP||id===LOAN_DOOM||(id===s?.tempSeed&&TEMP_SLOT_IDS.includes(id));\nexport const tempAtPoint",
      "%TEMP_SLOT_IDS.length];\nexport const tempMaterial=id=>temporarySeed(id)?id:TEMP_CLIP;\nexport const tempRecipe=id=>TEMP_RECIPES.find(p=>p.id===id);\nexport const tempAtPoint"
    ]
  ],
  "index.html": [
    [
      "m>PVZXC</em></span></a>\n   <div class=\"header-right\"><span class=\"version\">WEB · 0.3 正式版 · R2-23</span><button class=\"landscape-toggle\" id=\"landscapeToggle\" type=\"button\" aria-pressed=\"false\" aria-label=\"切换横屏布局\">横屏</button><button class=\"aux-entry\" id=\"specialSlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"specialSlotPanel\" aria-pressed=\"false\">特殊卡槽</button><button class=\"aux-entry\" id=\"mysterySlotButton\" type=\"button\" hidden aria-expanded=\"false\" aria-controls=\"mysterySlotPanel\" aria-pressed=\"false\">神秘卡槽</button><button class=\"aux-entry\" id=\"temporarySlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"temporarySlotPanel\" aria-pressed=\"false\">临时卡槽</button><button class=\"aux-entry\" id=\"labToolsButton\" type=\"button\" hidden>实验室工具</button><button class=\"aux-entry\" id=\"plantStatsButton\" type=\"button\" hidden>植物统计</button><button class=\"plain-button\" id=\"headerHelp\" type=\"button\">图鉴与说明 <span aria-hidden=\"true\">?</span></button></div>\n   <section class=\"aux-p",
      "m>PVZXC</em></span></a>\n   <div class=\"header-right\"><span class=\"version\">WEB · 0.3 正式版 · R2-22</span><button class=\"landscape-toggle\" id=\"landscapeToggle\" type=\"button\" aria-pressed=\"false\" aria-label=\"切换横屏布局\">横屏</button><button class=\"aux-entry\" id=\"specialSlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"specialSlotPanel\" aria-pressed=\"false\">特殊卡槽</button><button class=\"aux-entry\" id=\"mysterySlotButton\" type=\"button\" hidden aria-expanded=\"false\" aria-controls=\"mysterySlotPanel\" aria-pressed=\"false\">神秘卡槽</button><button class=\"aux-entry\" id=\"temporarySlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"temporarySlotPanel\" aria-pressed=\"false\">临时卡槽</button><button class=\"aux-entry\" id=\"labToolsButton\" type=\"button\" hidden>实验室工具</button><button class=\"aux-entry\" id=\"plantStatsButton\" type=\"button\" hidden>植物统计</button><button class=\"plain-button\" id=\"headerHelp\" type=\"button\">图鉴与说明 <span aria-hidden=\"true\">?</span></button></div>\n   <section class=\"aux-p"
    ],
    [
      "a-hidden=\"true\">✿</div>\n      <h1 id=\"overlayTitle\">植物大战僵尸 新刺版</h1><div class=\"aux-release\">0.3 · R2-23　临时卡槽</div>\n      <p id=\"overlayDesc",
      "a-hidden=\"true\">✿</div>\n      <h1 id=\"overlayTitle\">植物大战僵尸 新刺版</h1><div class=\"aux-release\">0.3 · R2-22　临时卡槽</div>\n      <p id=\"overlayDesc"
    ]
  ]
};

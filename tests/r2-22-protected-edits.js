export const R2_22_EDITS={
  "src/main.js": [
    [
      "import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,TEMP_RECIPES,tempMaterial,nextTempSeed,tempSeedId,tempAtPoint} from './r2-20-temporary.js';\nimport {GIANT_RECIPES,fu",
      "import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,TEMP_RECIPES,tempSeedId,tempAtPoint} from './r2-20-temporary.js';\nimport {GIANT_RECIPES,fu"
    ],
    [
      "('temporarySlotPanel');\nconst temporaryChoices=[[TEMP_CLIP,$('temporaryClip')],[LOAN_DOOM,$('temporaryLoan')],...TEMP_RECIPES.map(p=>[p.id,$(p.id)])];\nfunction closeTemporaryP",
      "('temporarySlotPanel');\nconst temporaryChoices=[[TEMP_CLIP,$('temporaryClip')],[LOAN_DOOM,$('temporaryLoan')]];\nfunction closeTemporaryP"
    ],
    [
      "] of temporaryChoices){\n  const seed=tempMaterial(id),price=costFor(seed);\n  labelPlantButton(b,getPlant(id).name+' ☀'+price,id);\n  b.disabled=!ready||(game.sandbox?.kind!=='lab'&&price>0&&game.sun<price)||(game.cooldowns?.[seed]||0)>1e-8;\n  b.setAttribute('aria-p",
      "] of temporaryChoices){\n  labelPlantButton(b,getPlant(id).name+' ☀'+costFor(id),id);\n  b.disabled=!ready||(game.sandbox?.kind!=='lab'&&costFor(id)>0&&game.sun<costFor(id))||(game.cooldowns?.[id]||0)>1e-8;\n  b.setAttribute('aria-p"
    ],
    [
      "tent+=' / 裂荚射手 + 豌豆射手';\n const detail=document.createElement('small');detail.textContent=(recipe.ultimate?'【究极】 ':'')+(recipe.xcOriginal&&!recipe.temporaryPlant?'【新刺版原创】 ':recipe.subtype?'【旅行可直选；未携带时需词条：'+recipe.requiresTrait+'】 ':recipe.requiresTrait?'【需要词条：'+recipe.requiresTrait+'】 ':'')+recipe.desc+(recipe.alternateInputs?' 其他配方：'+recipe.alternateInputs.map(pair=>pair.map(id=>getPlant(id)?.name||id).join(' + ')).join('；'):'');\n if(recipe.approximate){",
      "tent+=' / 裂荚射手 + 豌豆射手';\n const detail=document.createElement('small');detail.textContent=(recipe.ultimate?'【究极】 ':'')+(recipe.xcOriginal?'【新刺版原创】 ':recipe.subtype?'【旅行可直选；未携带时需词条：'+recipe.requiresTrait+'】 ':recipe.requiresTrait?'【需要词条：'+recipe.requiresTrait+'】 ':'')+recipe.desc+(recipe.alternateInputs?' 其他配方：'+recipe.alternateInputs.map(pair=>pair.map(id=>getPlant(id)?.name||id).join(' + ')).join('；'):'');\n if(recipe.approximate){"
    ],
    [
      "ame)===id&&playable()){\n  cancelDrag();game.tempSeed=nextTempSeed(game);\n  notify('临时卡槽 · '+getPl",
      "ame)===id&&playable()){\n  cancelDrag();game.tempSeed=id===TEMP_CLIP?LOAN_DOOM:TEMP_CLIP;\n  notify('临时卡槽 · '+getPl"
    ]
  ],
  "src/engine.js": [
    [
      "import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,temporarySeed,tempRecipe,settleLoans,updateTemporary} from './r2-20-temporary.js';\nimport {WIND_EMPEROR,isW",
      "import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,temporarySeed,settleLoans,updateTemporary} from './r2-20-temporary.js';\nimport {WIND_EMPEROR,isW"
    ],
    [
      "row,col,id,options={}){\n const target=id&&id===s.tempSeed&&!s.shovel&&tempRecipe(id);\n if(target){\n  const base=s.grid[row]?.[col]?.id;\n  if(!base||battleRecipe(s,base,TEMP_CLIP)?.id!==target.id)return false;\n  id=TEMP_CLIP;\n }\n const belt=!temporarySe",
      "row,col,id,options={}){\n const belt=!temporarySe"
    ],
    [
      "ow,col})=>({row,col}));\n const target=id===s.tempSeed&&tempRecipe(id);\n if((!target&&(!battleLevel(s)||(s.mode==='adventure'&&getAdventureLevel(s.levelId).number<2)))||s.phase!=='playing'||s.paused)return [];\n const targets=[];\n for(",
      "ow,col})=>({row,col}));\n if(!battleLevel(s)||(s.mode==='adventure'&&getAdventureLevel(s.levelId).number<2)||s.phase!=='playing'||s.paused)return [];\n const targets=[];\n for("
    ],
    [
      "nst p=s.grid[row][col];\n  if(p&&(id===FUSION_POTATO||id==='gift-box'||id==='tallnut'||target||battleRecipe(s,p.id,id))&&canPlantHere(s,row,col,id,options))targets.push({row,col});\n }\n return targets;\n}\nco",
      "nst p=s.grid[row][col];\n  if(p&&(id===FUSION_POTATO||id==='gift-box'||id==='tallnut'||battleRecipe(s,p.id,id))&&canPlantHere(s,row,col,id,options))targets.push({row,col});\n }\n return targets;\n}\nco"
    ]
  ],
  "src/render.js": [
    [
      "import {tempMaterial,tempSeedId,tempAtPoint} from './r2-20-temporary.js';\nimport {temporaryLabel,d",
      "import {tempSeedId,tempAtPoint} from './r2-20-temporary.js';\nimport {temporaryLabel,d"
    ],
    [
      "ff1c5','900','center');\n const temp=getPlant(tempSeedId(s)),material=getPlant(tempMaterial(temp.id)),armed=s?.selected===temp.id,cd=s?.cooldowns?.[material.id]||0;\n const ready=cd<=1e-8&&(!material.cost||s?.sandbox?.kind==='lab'||(s?.sun||0)>=material.cost);\n box(c,1252,56,157,90,8,",
      "ff1c5','900','center');\n const temp=getPlant(tempSeedId(s)),armed=s?.selected===temp.id,cd=s?.cooldowns?.[temp.id]||0;\n const ready=cd<=1e-8&&(!temp.cost||s?.sandbox?.kind==='lab'||(s?.sun||0)>=temp.cost);\n box(c,1252,56,157,90,8,"
    ],
    [
      ",1283,119,.71,s?.t||0);\n text(c,temp.name,1356,79,temp.name.length>5?12:15,'#293e26','900','center');\n text(c,cd>1e-8?'冷却 '+cd.toFixed(1)+'s':'☀ '+material.cost,1356,103,14,ready?'#704719':'#832c24','900','center');\n text(c,armed?'临时卡槽 · 点地",
      ",1283,119,.71,s?.t||0);\n text(c,temp.name,1356,79,15,'#293e26','900','center');\n text(c,cd>1e-8?'冷却 '+cd.toFixed(1)+'s':'☀ '+temp.cost,1356,103,14,ready?'#704719':'#832c24','900','center');\n text(c,armed?'临时卡槽 · 点地"
    ],
    [
      "82,16,'#ffe5a5','900');\n   text(c,'冷却 '+(temp?getPlant(tempMaterial(temp)).cooldown:seed.cooldown??14)+'秒',x+364,182,13,'#f1e1bc','750','right');\n   const desc=special?'特",
      "82,16,'#ffe5a5','900');\n   text(c,'冷却 '+(seed.cooldown??14)+'秒',x+364,182,13,'#f1e1bc','750','right');\n   const desc=special?'特"
    ]
  ],
  "src/r2-20-temporary.js": [
    [
      "P_CLIP||id===LOAN_DOOM;\n// Product choices target an existing plant with a clip. They are never standalone seeds.\nexport const TEMP_SLOT_IDS=[TEMP_CLIP,LOAN_DOOM,...TEMP_RECIPES.map(p=>p.id)];\nexport const tempSeedId=s=>TEMP_SLOT_IDS.includes(s?.tempSeed)?s.tempSeed:TEMP_CLIP;\nexport const nextTempSeed=s=>TEMP_SLOT_IDS[(TEMP_SLOT_IDS.indexOf(tempSeedId(s))+1)%TEMP_SLOT_IDS.length];\nexport const tempMaterial=id=>temporarySeed(id)?id:TEMP_CLIP;\nexport const tempRecipe=id=>TEMP_RECIPES.find(p=>p.id===id);\nexport const tempAtPoint",
      "P_CLIP||id===LOAN_DOOM;\nexport const tempSeedId=s=>temporarySeed(s?.tempSeed)?s.tempSeed:TEMP_CLIP;\nexport const tempAtPoint"
    ]
  ],
  "index.html": [
    [
      "m>PVZXC</em></span></a>\n   <div class=\"header-right\"><span class=\"version\">WEB · 0.3 正式版 · R2-22</span><button class=\"landscape-toggle\" id=\"landscapeToggle\" type=\"button\" aria-pressed=\"false\" aria-label=\"切换横屏布局\">横屏</button><button class=\"aux-entry\" id=\"specialSlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"specialSlotPanel\" aria-pressed=\"false\">特殊卡槽</button><button class=\"aux-entry\" id=\"mysterySlotButton\" type=\"button\" hidden aria-expanded=\"false\" aria-controls=\"mysterySlotPanel\" aria-pressed=\"false\">神秘卡槽</button><button class=\"aux-entry\" id=\"temporarySlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"temporarySlotPanel\" aria-pressed=\"false\">临时卡槽</button><button class=\"aux-entry\" id=\"labToolsButton\" type=\"button\" hidden>实验室工具</button><button class=\"aux-entry\" id=\"plantStatsButton\" type=\"button\" hidden>植物统计</button><button class=\"plain-button\" id=\"headerHelp\" type=\"button\">图鉴与说明 <span aria-hidden=\"true\">?</span></button></div>\n   <section class=\"aux-p",
      "m>PVZXC</em></span></a>\n   <div class=\"header-right\"><span class=\"version\">WEB · 0.3 正式版 · R2-21</span><button class=\"landscape-toggle\" id=\"landscapeToggle\" type=\"button\" aria-pressed=\"false\" aria-label=\"切换横屏布局\">横屏</button><button class=\"aux-entry\" id=\"specialSlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"specialSlotPanel\" aria-pressed=\"false\">特殊卡槽</button><button class=\"aux-entry\" id=\"mysterySlotButton\" type=\"button\" hidden aria-expanded=\"false\" aria-controls=\"mysterySlotPanel\" aria-pressed=\"false\">神秘卡槽</button><button class=\"aux-entry\" id=\"temporarySlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"temporarySlotPanel\" aria-pressed=\"false\">临时卡槽</button><button class=\"aux-entry\" id=\"labToolsButton\" type=\"button\" hidden>实验室工具</button><button class=\"aux-entry\" id=\"plantStatsButton\" type=\"button\" hidden>植物统计</button><button class=\"plain-button\" id=\"headerHelp\" type=\"button\">图鉴与说明 <span aria-hidden=\"true\">?</span></button></div>\n   <section class=\"aux-p"
    ],
    [
      "tton\">贷款毁灭菇 ☀0</button>\n     <button id=\"temp-cattail\" type=\"button\"></button>\n     <button id=\"temp-gatling\" type=\"button\"></button>\n     <button id=\"temp-melon\" type=\"button\"></button>\n     <button id=\"temp-sun\" type=\"button\"></button>\n    </div>\n    <small>弹夹",
      "tton\">贷款毁灭菇 ☀0</button>\n    </div>\n    <small>弹夹"
    ],
    [
      "a-hidden=\"true\">✿</div>\n      <h1 id=\"overlayTitle\">植物大战僵尸 新刺版</h1><div class=\"aux-release\">0.3 · R2-22　临时卡槽</div>\n      <p id=\"overlayDesc",
      "a-hidden=\"true\">✿</div>\n      <h1 id=\"overlayTitle\">植物大战僵尸 新刺版</h1><div class=\"aux-release\">0.3 · R2-21　临时卡槽 · 选卡与切换</div>\n      <p id=\"overlayDesc"
    ]
  ]
};

export const R2_24_EDITS={
  "src/main.js": [
    [
      "import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,TEMP_RECIPES,temporarySeed,nextTempSeed,tempSeedId,tempAtPoint} from './r2-20-temporary.js';\nimport {GIANT_RECIPES,fu",
      "import {TEMP_CLIP,TEMP_SUN,LOAN_DOOM,TEMP_RECIPES,nextTempSeed,tempSeedId,tempAtPoint} from './r2-20-temporary.js';\nimport {GIANT_RECIPES,fu"
    ],
    [
      "nt} from './levels.js';\nimport {SEEDS,RECIPES,getPlant,recipeFor,costFor,temporaryQuote} from './model.js';\nimport {TRAVEL_VARIANTS}",
      "nt} from './levels.js';\nimport {SEEDS,RECIPES,getPlant,recipeFor,costFor} from './model.js';\nimport {TRAVEL_VARIANTS}"
    ],
    [
      "nfo').textContent=info;\n const {loan}=temporaryQuote(game,LOAN_DOOM);\n const note=loan?'贷款毁灭菇种下时不扣费，'+loan.seconds+' 秒后扣 '+loan.normal+' 阳光，到期余额不足 '+loan.normal+' 时扣 '+loan.shortfall+'。':'实验室内种植不扣阳光，贷款毁灭菇也不产生欠款。';\n if($('temporaryCostInfo').textContent!==note)$('temporaryCostInfo').textContent=note;\n for(const [id,b] of tem",
      "nfo').textContent=info;\n for(const [id,b] of tem"
    ],
    [
      "] of temporaryChoices){\n  const {now,label}=temporaryQuote(game,id);\n  labelPlantButton(b,getPlant(id).name+' '+label,id);\n  b.disabled=!ready||(now>0&&game.sun<now)||(game.cooldowns?.[id]||0)>1e-8;\n  b.setAttribute('aria-p",
      "] of temporaryChoices){\n  const price=costFor(id);\n  labelPlantButton(b,getPlant(id).name+' ☀'+price,id);\n  b.disabled=!ready||(game.sandbox?.kind!=='lab'&&price>0&&game.sun<price)||(game.cooldowns?.[id]||0)>1e-8;\n  b.setAttribute('aria-p"
    ],
    [
      "]};\n game.hover=null;\n}\n// Capture the transaction before the next frame collects sun or settles pending loans.\nfunction placeSeed(row,col,id,options){\n const before=game.sun;\n if(!plantHere(game,row,col,id,options))return false;\n if(temporarySeed(id,game)){\n  const {loan}=temporaryQuote(game,id);\n  const detail=loan?'本次扣 0，'+loan.seconds+' 秒后扣 '+loan.normal+' 或 '+loan.shortfall:'实扣 '+(before-game.sun)+' 阳光（'+before+' → '+game.sun+'）';\n  notify(getPlant(id).name+' · '+detail);\n }\n return true;\n}\nfunction canvasAction(x,",
      "]};\n game.hover=null;\n}\nfunction canvasAction(x,"
    ],
    [
      "pArmed,options))||cell;\n  if(placeSeed(target.row,target.col,tempArmed,options)){tone(540);clearSpecialAim();}\n  return;\n }\n if(mystery",
      "pArmed,options))||cell;\n  if(plantHere(game,target.row,target.col,tempArmed,options)){tone(540);clearSpecialAim();}\n  return;\n }\n if(mystery"
    ],
    [
      "ol,options))tone(760);}\n  else{const before=game.grid[row][col];if(placeSeed(row,col,id,options))tone(before?820:540);}\n }\n cancelDrag();return ",
      "ol,options))tone(760);}\n  else{const before=game.grid[row][col];if(plantHere(game,row,col,id,options))tone(before?820:540);}\n }\n cancelDrag();return "
    ]
  ],
  "src/engine.js": [
    [
      "if(cd>1e-8&&!replant&&(special||!bonus&&!(s.finalRefunds?.[id]>0)&&!battleLevel(s)?.conveyor)){if(!options.preview)message(s,'植物尚在冷却');return false;}\n const imitation=id==='imitater'?getPlant(s.lastPlanted):null;\n if(id==='imitater'&&(!imitation||imitation.id==='imitater'||imitation.temporaryPlant||imitation.giantProduct||imitation.id===FUSION_POTATO)){message(s,'先成功种植一种植物，再使用模仿者');return false;}\n const quote=fromTempSlot?temporaryQuote(s,id):null;\n const item=imitation||selected,temporary=!fromTempSlot&&!special&&!mystery&&(s.temporaryCards?.[id]||0)>0,price=quote?quote.now:s.sandbox?.kind==='lab'?0:mystery?costFor(item.id):special?costFor(item.id)*2*(replant?2:1):bonus||temporary||s.finalRefunds?.[id]>0||battleLevel(s)?.conveyor?0:costFor(item.id)*(replant?2:1);\n if(s.sun<price){if(!options.preview)message(s,'阳光不足');return false;}",
      "if(id===LOAN_DOOM&&cd>1e-8){if(!options.preview)message(s,'贷款毁灭菇冷却中');return false;}\n if(id!==LOAN_DOOM&&cd>0&&!replant&&(special||!bonus&&!(s.finalRefunds?.[id]>0)&&!battleLevel(s)?.conveyor)){message(s,'植物尚在冷却');return false;}\n const imitation=id==='imitater'?getPlant(s.lastPlanted):null;\n if(id==='imitater'&&(!imitation||imitation.id==='imitater'||imitation.temporaryPlant||imitation.giantProduct||imitation.id===FUSION_POTATO)){message(s,'先成功种植一种植物，再使用模仿者');return false;}\n const quote=fromTempSlot?temporaryQuote(s,id):null;\n const item=imitation||selected,temporary=!fromTempSlot&&!special&&!mystery&&(s.temporaryCards?.[id]||0)>0,price=quote?quote.now:s.sandbox?.kind==='lab'?0:mystery?costFor(item.id):special?costFor(item.id)*2*(replant?2:1):bonus||temporary||s.finalRefunds?.[id]>0||battleLevel(s)?.conveyor?0:costFor(item.id)*(replant?2:1);"
    ],
    [
      "cle} from './frost.js';\nimport {SEEDS,RECIPES,getPlant,recipeFor,recipeForMode,canUsePlant,giftCandidates,createPlant,unlockedSeeds,costFor,temporaryQuote} from './model.js';\nimport {deckFromIds,DEFA",
      "cle} from './frost.js';\nimport {SEEDS,RECIPES,getPlant,recipeFor,recipeForMode,canUsePlant,giftCandidates,createPlant,unlockedSeeds,costFor} from './model.js';\nimport {deckFromIds,DEFA"
    ],
    [
      "再使用模仿者');return false;}\n const quote=fromTempSlot?temporaryQuote(s,id):null;\n const item=imitation||selected,temporary=!fromTempSlot&&!special&&!mystery&&(s.temporaryCards?.[id]||0)>0,price=quote?quote.now:s.sandbox?.kind==='lab'?0:mystery?costFor(item.id):special?costFor(item.id)*2*(replant?2:1):bonus||temporary||s.finalRefunds?.[id]>0||battleLevel(s)?.conveyor?0:costFor(item.id)*(replant?2:1);\n // Every successful pla",
      "再使用模仿者');return false;}\n const item=imitation||selected,temporary=!fromTempSlot&&!special&&!mystery&&(s.temporaryCards?.[id]||0)>0,price=s.sandbox?.kind==='lab'?0:fromTempSlot||mystery?costFor(item.id):special?costFor(item.id)*2*(replant?2:1):bonus||temporary||s.finalRefunds?.[id]>0||battleLevel(s)?.conveyor?0:costFor(item.id)*(replant?2:1);\n // Every successful pla"
    ],
    [
      "owns[id]=item.cooldown;\n  if(quote.loan){\n   const {seconds,normal,shortfall}=quote.loan;\n   (s.doomLoans??=[]).push(seconds);\n   message(s,'贷款毁灭菇 · '+seconds+' 秒后扣 '+normal+'，阳光不足则扣 '+shortfall);\n  }\n  return true;\n }\n if(pr",
      "owns[id]=item.cooldown;\n  (s.doomLoans??=[]).push(10);\n  message(s,'贷款毁灭菇 · 10 秒后扣 200，阳光不足则扣 300');\n  return true;\n }\n if(pr"
    ]
  ],
  "src/render.js": [
    [
      "import {tempSeedId,tempAtPoint,LOAN_DOOM} from './r2-20-temporary.js';\nimport {temporaryLabel,d",
      "import {tempSeedId,tempAtPoint} from './r2-20-temporary.js';\nimport {temporaryLabel,d"
    ],
    [
      "t} from './r86-art.js';\nimport {costFor,getPlant,temporaryQuote} from './model.js';\nimport {drawR55Plant,dra",
      "t} from './r86-art.js';\nimport {costFor,getPlant} from './model.js';\nimport {drawR55Plant,dra"
    ],
    [
      "ff1c5','900','center');\n const temp=getPlant(tempSeedId(s)),quote=temporaryQuote(s,temp.id),armed=s?.selected===temp.id,cd=s?.cooldowns?.[temp.id]||0;\n const ready=cd<=1e-8&&(!quote.now||(s?.sun||0)>=quote.now);\n box(c,1252,56,157,90,8,",
      "ff1c5','900','center');\n const temp=getPlant(tempSeedId(s)),price=costFor(temp.id),armed=s?.selected===temp.id,cd=s?.cooldowns?.[temp.id]||0;\n const ready=cd<=1e-8&&(!price||s?.sandbox?.kind==='lab'||(s?.sun||0)>=price);\n box(c,1252,56,157,90,8,"
    ],
    [
      "93e26','900','center');\n text(c,cd>1e-8?'冷却 '+cd.toFixed(1)+'s':quote.label,1356,103,quote.loan?11:14,ready?'#704719':'#832c24','900','center');\n text(c,armed?'临时卡槽 · 点地",
      "93e26','900','center');\n text(c,cd>1e-8?'冷却 '+cd.toFixed(1)+'s':'☀ '+price,1356,103,14,ready?'#704719':'#832c24','900','center');\n text(c,armed?'临时卡槽 · 点地"
    ],
    [
      "f1e1bc','750','right');\n   const desc=temp&&s.sandbox?.kind==='lab'&&temp===LOAN_DOOM?'种下立刻爆炸，实验室不扣阳光。':special?'特殊卡槽：点按切换，拖种双倍阳光。':seed.desc||'按住卡牌拖至草坪种植';\n   text(c,desc.length>28",
      "f1e1bc','750','right');\n   const desc=special?'特殊卡槽：点按切换，拖种双倍阳光。':seed.desc||'按住卡牌拖至草坪种植';\n   text(c,desc.length>28"
    ]
  ],
  "src/model.js": [
    [
      "import {TEMP_PLANTS,TEMP_RECIPES,tempState,LOAN_DOOM,DOOM_LOAN} from './r2-20-temporary.js';\nimport {WIND_EMPEROR_SPE",
      "import {TEMP_PLANTS,TEMP_RECIPES,tempState} from './r2-20-temporary.js';\nimport {WIND_EMPEROR_SPE"
    ],
    [
      "th+1),0);\n return 0;\n}\n\n// Keep the price charged at placement separate from a balance-dependent future loan.\nexport function temporaryQuote(s,id){\n const lab=s?.sandbox?.kind==='lab';\n const now=lab?0:costFor(id);\n const loan=!lab&&id===LOAN_DOOM?DOOM_LOAN:null;\n const label=loan?loan.seconds+'秒后 ☀'+loan.normal+'/'+loan.shortfall:'☀'+now;\n return {now,loan,label};\n}\n\nexport function createPl",
      "th+1),0);\n return 0;\n}\n\nexport function createPl"
    ]
  ],
  "src/r2-20-temporary.js": [
    [
      "_DOOM='temp-loan-doom';\nexport const DOOM_LOAN=Object.freeze({seconds:10,normal:200,shortfall:300});\nexport const TEMP_PLANTS",
      "_DOOM='temp-loan-doom';\nexport const TEMP_PLANTS"
    ],
    [
      "\n  s.doomLoans.shift();\n  const amount=s.sun>=DOOM_LOAN.normal?DOOM_LOAN.normal:DOOM_LOAN.shortfall;\n  s.sun-=amount;notify(s",
      "\n  s.doomLoans.shift();\n  const amount=s.sun>=200?200:300;\n  s.sun-=amount;notify(s"
    ]
  ],
  "index.html": [
    [
      "m>PVZXC</em></span></a>\n   <div class=\"header-right\"><span class=\"version\">WEB · 0.3 正式版 · R2-24</span><button class=\"landscape-toggle\" id=\"landscapeToggle\" type=\"button\" aria-pressed=\"false\" aria-label=\"切换横屏布局\">横屏</button><button class=\"aux-entry\" id=\"specialSlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"specialSlotPanel\" aria-pressed=\"false\">特殊卡槽</button><button class=\"aux-entry\" id=\"mysterySlotButton\" type=\"button\" hidden aria-expanded=\"false\" aria-controls=\"mysterySlotPanel\" aria-pressed=\"false\">神秘卡槽</button><button class=\"aux-entry\" id=\"temporarySlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"temporarySlotPanel\" aria-pressed=\"false\">临时卡槽</button><button class=\"aux-entry\" id=\"labToolsButton\" type=\"button\" hidden>实验室工具</button><button class=\"aux-entry\" id=\"plantStatsButton\" type=\"button\" hidden>植物统计</button><button class=\"plain-button\" id=\"headerHelp\" type=\"button\">图鉴与说明 <span aria-hidden=\"true\">?</span></button></div>\n   <section class=\"aux-p",
      "m>PVZXC</em></span></a>\n   <div class=\"header-right\"><span class=\"version\">WEB · 0.3 正式版 · R2-23</span><button class=\"landscape-toggle\" id=\"landscapeToggle\" type=\"button\" aria-pressed=\"false\" aria-label=\"切换横屏布局\">横屏</button><button class=\"aux-entry\" id=\"specialSlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"specialSlotPanel\" aria-pressed=\"false\">特殊卡槽</button><button class=\"aux-entry\" id=\"mysterySlotButton\" type=\"button\" hidden aria-expanded=\"false\" aria-controls=\"mysterySlotPanel\" aria-pressed=\"false\">神秘卡槽</button><button class=\"aux-entry\" id=\"temporarySlotButton\" type=\"button\" aria-expanded=\"false\" aria-controls=\"temporarySlotPanel\" aria-pressed=\"false\">临时卡槽</button><button class=\"aux-entry\" id=\"labToolsButton\" type=\"button\" hidden>实验室工具</button><button class=\"aux-entry\" id=\"plantStatsButton\" type=\"button\" hidden>植物统计</button><button class=\"plain-button\" id=\"headerHelp\" type=\"button\">图鉴与说明 <span aria-hidden=\"true\">?</span></button></div>\n   <section class=\"aux-p"
    ],
    [
      "tton\">临时弹夹 ☀25</button>\n     <button id=\"temporaryLoan\" type=\"button\">贷款毁灭菇</button>\n     <button id=\"temp-ca",
      "tton\">临时弹夹 ☀25</button>\n     <button id=\"temporaryLoan\" type=\"button\">贷款毁灭菇 ☀0</button>\n     <button id=\"temp-ca"
    ],
    [
      "n\"></button>\n    </div>\n    <small>弹夹可点击启动或用于融合。<span id=\"temporaryCostInfo\"></span></small>\n   </section>\n   <sectio",
      "n\"></button>\n    </div>\n    <small>弹夹可点击启动或用于融合。贷款毁灭菇 10 秒后扣 200 阳光，不足时扣 300。</small>\n   </section>\n   <sectio"
    ],
    [
      "a-hidden=\"true\">✿</div>\n      <h1 id=\"overlayTitle\">植物大战僵尸 新刺版</h1><div class=\"aux-release\">0.3 · R2-24　临时卡槽</div>\n      <p id=\"overlayDesc",
      "a-hidden=\"true\">✿</div>\n      <h1 id=\"overlayTitle\">植物大战僵尸 新刺版</h1><div class=\"aux-release\">0.3 · R2-23　临时卡槽</div>\n      <p id=\"overlayDesc"
    ]
  ]
};

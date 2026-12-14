export const R96_FIX_EDITS={
  "src/classic-travel.js": [
    [
      "'高能射线','双重收获','越战越勇','植物回收','融合治疗','冷却革命','极限挑战','临时补种'",
      "'高能射线','临时补种','双重收获','越战越勇','植物回收','融合治疗','冷却革命','极限挑战'"
    ]
  ],
  "src/engine.js": [
    [
      "function battleCanUse(s,id,forFusion=false){return s.sandbox?.kind==='lab'?!!getPlant(id):canUsePlant(s.mode,id)&&travelAllows(s,id,forFusion);}",
      "function battleCanUse(s,id,forFusion=false){return canUsePlant(s.mode,id)&&travelAllows(s,id,forFusion);}"
    ],
    [
      " if(item.giantProduct&&s.sandbox?.kind==='lab'){\n  if(options.preview)return useFusionProduct({...s,fusionCards:{...s.fusionCards,[item.id]:1}},row,col,item.id,options);\n  const old=s.fusionCards[item.id]||0;s.fusionCards[item.id]=old+1;\n  try{return useFusionProduct(s,row,col,item.id,options);}finally{if(old)s.fusionCards[item.id]=old;else delete s.fusionCards[item.id];}\n }\n if(item.giantProduct||!poolTerrain(s,row,item,cur))return false;",
      " if(item.giantProduct||!poolTerrain(s,row,item,cur))return false;"
    ],
    [
      "export function sandboxSetCard(s,id,index=0){if(!s?.sandbox||s.sandbox.kind!=='lab'||!getPlant(id))return false;const n=Math.max(0,Math.min(9,s.decks.length,Math.trunc(index)||0)),old=s.decks.findIndex(p=>p.id===id);if(old>=0){if(n<s.decks.length)[s.decks[n],s.decks[old]]=[s.decks[old],s.decks[n]];}else s.decks[n]=getPlant(id);s.cooldowns={};return true;}",
      "export function sandboxSetCard(s,id,index=0){if(!s?.sandbox||s.sandbox.kind!=='lab'||!getPlant(id))return false;const n=Math.max(0,Math.min(s.decks.length,Math.trunc(index)||0)),old=s.decks.findIndex(p=>p.id===id);if(old>=0&&old!==n)s.decks.splice(old,1);s.decks.splice(Math.min(n,s.decks.length),1,getPlant(id));s.decks=s.decks.slice(0,10);s.cooldowns={};return true;}"
    ]
  ],
  "src/main.js": [
    [
      "const plantCatalog=allR96Plants(),sandboxDefaults=['sun','pea','wall','cherry','threepeater','fivepeater','puff','lilypad','flowerpot','ice-shroom'];\nfunction option(select,value,label){const o=document.createElement('option');o.value=value;o.textContent=label;select.append(o);return o;}\nfor(const item of plantCatalog){option($('labPlant'),item.id,item.name);option($('treePlant'),item.id,item.name);if(!item.giantProduct)option($('customPlants'),item.id,item.name).selected=sandboxDefaults.includes(item.id);}\nfor(const [id,z] of Object.entries(ZOMBIE_TYPES)){option($('labZombie'),id,z.name);option($('customEnemies'),id,z.name).selected=['normal','cone','bucket','garg'].includes(id);}",
      "const plantCatalog=allR96Plants();\nfunction option(select,value,label){const o=document.createElement('option');o.value=value;o.textContent=label;select.append(o);}\nfor(const item of plantCatalog){option($('labPlant'),item.id,item.name);option($('treePlant'),item.id,item.name);}\nfor(const [id,z] of Object.entries(ZOMBIE_TYPES)){option($('labZombie'),id,z.name);option($('customEnemies'),id,z.name);}"
    ],
    [
      " const deckIds=sandboxKind==='lab'?sandboxDefaults.slice():Array.from($('customPlants').options||[]).filter(o=>o.selected).map(o=>o.value);\n if(!deckIds.length||deckIds.length>10){$('sandboxSetupInfo').textContent='请选择1至10张植物卡牌后开始。';return;}",
      " const deckIds=['sun','pea','wall','cherry','threepeater','fivepeater','puff','lilypad','flowerpot','ice-shroom'];"
    ],
    [
      "选择地图、旗帜、僵尸数量、初始阳光、出怪种类及1至10张植物；独立战场，不写入正式存档。",
      "选择地图、旗帜、僵尸数量、初始阳光与出怪种类；独立战场，不写入正式存档。"
    ]
  ],
  "index.html": [
    [
      "<label>出现的僵尸（可多选）<select id=\"customEnemies\" multiple size=\"5\"></select></label><label>植物卡组（1–10张，可多选）<select id=\"customPlants\" multiple size=\"6\"></select></label>",
      "<label>出现的僵尸（可多选）<select id=\"customEnemies\" multiple size=\"5\"></select></label>"
    ]
  ]
};

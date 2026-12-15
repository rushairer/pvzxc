export const R2_14_EDITS={
  "src/model.js": [
    [
      "  f('doom-kelp','毁灭水草',['tangle','doom'],{icon:'doom-kelp',ordered:true,cost:150,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,doomKelp:true,onDeathExplosion:{damage:1800,radius:3.7}},'有序融合：缠绕水草为底座。仅水路种植，拖走近处可溺死的僵尸后释放1800伤害毁灭爆炸，不留坑。'),\n  f('fivepeater','五线射手'",
      "  f('fivepeater','五线射手'"
    ],
    [
      "  f('fivepeater','五线射手'",
      "  f('doom-kelp','毁灭水草',['tangle','doom'],{icon:'doom-kelp',ordered:true,cost:150,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,doomKelp:true,onDeathExplosion:{damage:1800,radius:3.7}},'有序融合：缠绕水草为底座。仅水路种植，拖走近处可溺死的僵尸后释放1800伤害毁灭爆炸，不留坑。'),\n  f('fivepeater','五线射手'"
    ],
    [
      "  WIND_EMPEROR_SPEC,\n  f('doom-kelp','毁灭水草',['tangle','doom'],{icon:'doom-kelp',ordered:true,cost:150,cooldown:30,hp:300,waterPreferred:true,low:true,crushImmune:true,jackImmune:true,explosionImmune:true,doomKelp:true,onDeathExplosion:{damage:1800,radius:3.7}},'有序融合：缠绕水草为底座。仅水路种植，拖走近处可溺死的僵尸后释放1800伤害毁灭爆炸，不留坑。')\n]);",
      "  WIND_EMPEROR_SPEC\n]);"
    ]
  ],
  "src/engine.js": [
    [
      "function poolTerrain(s,row,item,cur){if(item.doomKelp&&!waterRow(s,row))return false;if(boardFor(s).terrain",
      "function poolTerrain(s,row,item,cur){if(boardFor(s).terrain"
    ],
    [
      " const fusion=cur?battleRecipe(s,cur.id,item.id):null;\n if(fusion?.doomKelp&&!waterRow(s,row))return false;\n if(cur&&mysteryForm",
      " const fusion=cur?battleRecipe(s,cur.id,item.id):null;\n if(cur&&mysteryForm"
    ],
    [
      "  const recipe=other&&!emptyBody?battleRecipe(s,other.id,plant.id):null;\n  if(recipe?.doomKelp&&!waterRow(s,row))return false;\n",
      "  const recipe=other&&!emptyBody?battleRecipe(s,other.id,plant.id):null;\n"
    ],
    [
      " if(spec.doomKelp){\n  if(p.hp<=0){removePlant(s,r,c,p);return;}\n  if(waterRow(s,r)){\n   const victim=s.zombies.find(z=>!z.charmed&&!z.dead&&!z.airborne&&z.hp>0&&!leaderImmune(z)&&z.row===r&&Math.abs(z.x-x)<BOARD.cw);\n   if(victim){const before=victim.hp;victim.hp=0;victim.armor=0;markBodyNestOpened(victim);recordPlantDamage(s,victim,before);particles(s,x,y,'#6b8a93',14);removePlant(s,r,c,p);}\n  }\n  return;\n }\n if(spec.tangle){\n",
      " if(spec.tangle){\n"
    ],
    [
      " if((p.id===BLAST_EMPEROR||getPlant(p.id)?.doomKelp)&&(splash||!(p.cover>0)))return;",
      " if(p.id===BLAST_EMPEROR&&(splash||!(p.cover>0)))return;"
    ]
  ],
  "src/zombie-special.js": [
    [
      "     }else if(getPlant(nearby.id)?.crushImmune){\n     }else if(nearby.id==='travel-flying-phoenix'){",
      "     }else if(nearby.id==='travel-flying-phoenix'){"
    ],
    [
      "    if(nearby&&(!getPlant(nearby.id)?.crushImmune||nearby.cover>0)){\n     if(windInvincible",
      "    if(nearby){\n     if(windInvincible"
    ],
    [
      "     }else if(nearby.id==='travel-flying-phoenix'){",
      "     }else if(getPlant(nearby.id)?.crushImmune){\n     }else if(nearby.id==='travel-flying-phoenix'){"
    ]
  ],
  "src/leader-r33.js": [
    [
      "z.crushCell=cell;const p=s.grid[z.row]?.[col];if(!getPlant(p?.id)?.crushImmune||p?.cover>0)damagePlant(s,z.row,col,1000);z.biteFx=.3;",
      "z.crushCell=cell;damagePlant(s,z.row,col,1000);z.biteFx=.3;"
    ],
    [
      "filter(q=>q.p&&(!getPlant(q.p.id)?.crushImmune||q.p.cover>0)&&q.x<=z.x+12",
      "filter(q=>q.p&&q.x<=z.x+12"
    ]
  ],
  "src/render.js": [
    [
      "import {drawDoomKelp,DOOM_KELP} from './r2-14-kelp-art.js';\nexport function paintPlant(c,p,x,y,scale=1,time=0){\n if(p.id===DOOM_KELP){c.save();c.translate(x,y);c.scale(scale,scale);drawDoomKelp(c,p,time,prefersReducedMotion);c.restore();return;}\n",
      "export function paintPlant(c,p,x,y,scale=1,time=0){\n"
    ]
  ],
  "src/art-audit.js": [
    [
      "const dedicated=new Set(['doom-kelp','solar-blover'",
      "const dedicated=new Set(['solar-blover'"
    ]
  ],
  "src/visual-audit.js": [
    [
      "export function plantRoute(id){if(id==='doom-kelp')return 'R2-14 独立矢量';if(isFullLineArt",
      "export function plantRoute(id){if(isFullLineArt"
    ],
    [
      "data=R44_REFERENCE[p.id];if(p.id==='doom-kelp')return visual('plant',p.id,p.name,plantRoute(p.id),{url:'https://wiki.biligame.com/pvzrh/毁灭水草',note:'3.7 实装、4.0 不留毁灭睡莲；文字机制已核对'},'link-only','新增独立深灰水草与毁灭菇冠、红眼；原版逐帧及实机相似度未验收','待机摆动、受击色彩、触发水草与毁灭粒子');if(isFullLineArt",
      "data=R44_REFERENCE[p.id];if(isFullLineArt"
    ]
  ],
  "tests/alpha13.test.js": [
    [
      "RECIPES.length,456",
      "RECIPES.length,455"
    ]
  ],
  "tests/fusion-high-tier.test.js": [
    [
      "RECIPES.length,456",
      "RECIPES.length,455"
    ]
  ],
  "tests/fusions10.test.js": [
    [
      "RECIPES.length,456",
      "RECIPES.length,455"
    ],
    [
      "new Set(keys).size,456",
      "new Set(keys).size,455"
    ],
    [
      "ids.size,456",
      "ids.size,455"
    ]
  ],
  "tests/fusions8.test.js": [
    [
      "RECIPES.length,456",
      "RECIPES.length,455"
    ]
  ],
  "tests/fusions9.test.js": [
    [
      "RECIPES.length,456",
      "RECIPES.length,455"
    ]
  ],
  "tests/model.test.js": [
    [
      "RECIPES.length,456",
      "RECIPES.length,455"
    ],
    [
      "const s=recipe.doomKelp?newTravel('travel-8',['cattail','travel-cat-squash','travel-magic-cattail',recipe.id]):allowed?generous(recipe.id):newTravel('classic-survival'",
      "const s=allowed?generous(recipe.id):newTravel('classic-survival'"
    ]
  ],
  "tests/plant-art.test.js": [
    [
      "RECIPES.length,456",
      "RECIPES.length,455"
    ],
    [
      "RECIPES.length-R2_3_RECIPE_IDS.size,453",
      "RECIPES.length-R2_3_RECIPE_IDS.size,452"
    ]
  ],
  "tests/plant-art-r13.test.js": [
    [
      "ART_ROSTER.length,524+PVZ2_IDS.length",
      "ART_ROSTER.length,523+PVZ2_IDS.length"
    ],
    [
      "new Set(ART_ROSTER.map(p=>p.id)).size,524+PVZ2_IDS.length",
      "new Set(ART_ROSTER.map(p=>p.id)).size,523+PVZ2_IDS.length"
    ],
    [
      "(a,b)=>a+b,0),524+PVZ2_IDS.length",
      "(a,b)=>a+b,0),523+PVZ2_IDS.length"
    ]
  ],
  "src/levels.js": [
    [
      "'travel-ash-three','lilypad','doom-kelp','tangle'])];}",
      "'travel-ash-three','lilypad'])];}"
    ]
  ],
  "tests/r48-art.test.js": [
    [
      "auditSummary().total,652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1+1+1",
      "auditSummary().total,652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1+1"
    ]
  ],
  "tests/r51-art.test.js": [
    [
      "auditSummary().total,652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1+1+1",
      "auditSummary().total,652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1+1"
    ]
  ],
  "tests/ui.test.js": [
    [
      "el('recipeGrid').children.length,456",
      "el('recipeGrid').children.length,455"
    ]
  ]
};

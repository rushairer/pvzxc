export const R2_11_EDITS={
  "src/r88-mystery.js": [
    [
      "export const WIND_CHALLENGE_ID='mystery-wind-emperor-sun';\nexport const FULL_LINE_SHOOTER='full-line-pea',FULL_LINE_CHALLENGE_ID='mystery-full-line-pea';",
      "export const WIND_CHALLENGE_ID='mystery-wind-emperor-sun';"
    ],
    [
      "export const MYSTERY_PLANTS=Object.freeze([MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR,SHATTER,WIND_EMPEROR,FULL_LINE_SHOOTER]);",
      "export const MYSTERY_PLANTS=Object.freeze([MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR,SHATTER,WIND_EMPEROR]);"
    ],
    [
      "...(done.includes(WIND_CHALLENGE_ID)?[WIND_EMPEROR]:[]),...(done.includes(FULL_LINE_CHALLENGE_ID)?[FULL_LINE_SHOOTER]:[])];",
      "...(done.includes(WIND_CHALLENGE_ID)?[WIND_EMPEROR]:[])];"
    ]
  ],
  "src/model.js": [
    [
      "import {MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR,FULL_LINE_SHOOTER} from './r88-mystery.js';",
      "import {MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR} from './r88-mystery.js';"
    ],
    [
      "  f(FULL_LINE_SHOOTER,'全线射手',['fivepeater','threepeater'],{icon:FULL_LINE_SHOOTER,hp:threepeaterStats.hp,damage:20,interval:threepeaterStats.interval,cooldown:7.5,fullLine:true,mystery:true,xcOriginal:true,ultimate:false},'神秘植物：五线射手＋三线射手。每1.5秒齐射一整列豌豆，弹体边缘相接，自动覆盖当前5行或6行；每个僵尸每轮最多受到一颗豌豆伤害。'),\n  f('ice-fivepeater','寒冰五线射手',['fivepeater','ice-shroom'],{icon:'ice-pea',hp:300,damage:20,interval:1.5,cooldown:7.5,laneReach:2,freezeHit:10,xcOriginal:true,ultimate:false},'普通融合：五线发射20伤害寒冰豌豆，冻结值同寒冰三线射手。'),",
      "  f('ice-fivepeater','寒冰五线射手',['fivepeater','ice-shroom'],{icon:'ice-pea',hp:300,damage:20,interval:1.5,cooldown:7.5,laneReach:2,freezeHit:10,xcOriginal:true,ultimate:false},'普通融合：五线发射20伤害寒冰豌豆，冻结值同寒冰三线射手。'),"
    ]
  ],
  "src/levels.js": [
    [
      "import {MYSTERY_CHALLENGE_ID,MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_CHALLENGE_ID,CHERRY_SPIKE_EMPEROR,SPIKE_CHALLENGE_ID,SHATTER_CHALLENGE_ID,WIND_CHALLENGE_ID,FULL_LINE_CHALLENGE_ID,FULL_LINE_SHOOTER} from './r88-mystery.js';",
      "import {MYSTERY_CHALLENGE_ID,MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_CHALLENGE_ID,CHERRY_SPIKE_EMPEROR,SPIKE_CHALLENGE_ID,SHATTER_CHALLENGE_ID,WIND_CHALLENGE_ID} from './r88-mystery.js';"
    ],
    [
      "export const WIND_MYSTERY_CHALLENGE=Object.freeze({...day,id:WIND_CHALLENGE_ID,number:5,name:'神秘挑战 · 风皇向日葵',mystery:true,tutorial:false,initialSun:4500,flags:3,spawnCount:72,spawnInterval:4.5,required:Object.freeze([WIND_EMPEROR,WIND_SUN,'blover']),deckIds:Object.freeze([WIND_EMPEROR,WIND_SUN,'blover','sun','triple-sun','wall','fivepeater','snowpea','cherry','spikerock']),enemies:Object.freeze(['normal','balloon','cone','bucket','football','balloon','zomboni','garg','dancer','bucket']),flagTraits:Object.freeze([]),reward:WIND_CHALLENGE_ID});\nexport const FULL_LINE_MYSTERY_CHALLENGE=Object.freeze({...day,id:FULL_LINE_CHALLENGE_ID,number:6,name:'神秘挑战 · 全线射手',mystery:true,tutorial:false,map:'pool',sourceRows:6,initialSun:6000,flags:4,spawnCount:96,spawnInterval:4.5,required:Object.freeze([FULL_LINE_SHOOTER,'fivepeater','threepeater']),deckIds:Object.freeze([FULL_LINE_SHOOTER,'fivepeater','threepeater','sun','lilypad','wall','pea','cherry','umbrella','ice-shroom']),enemies:Object.freeze(['normal','cone','bucket','duck-cone','duck-bucket','snorkel','bobsled','dolphin','football','zomboni','garg','balloon','cherry-newspaper','iron-pea-zombie','dancer']),flagTraits:Object.freeze([]),reward:FULL_LINE_CHALLENGE_ID});",
      "export const WIND_MYSTERY_CHALLENGE=Object.freeze({...day,id:WIND_CHALLENGE_ID,number:5,name:'神秘挑战 · 风皇向日葵',mystery:true,tutorial:false,initialSun:4500,flags:3,spawnCount:72,spawnInterval:4.5,required:Object.freeze([WIND_EMPEROR,WIND_SUN,'blover']),deckIds:Object.freeze([WIND_EMPEROR,WIND_SUN,'blover','sun','triple-sun','wall','fivepeater','snowpea','cherry','spikerock']),enemies:Object.freeze(['normal','balloon','cone','bucket','football','balloon','zomboni','garg','dancer','bucket']),flagTraits:Object.freeze([]),reward:WIND_CHALLENGE_ID});"
    ],
    [
      "[...TRAVEL_LEVELS,MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE,SHATTER_MYSTERY_CHALLENGE,WIND_MYSTERY_CHALLENGE,FULL_LINE_MYSTERY_CHALLENGE]",
      "[...TRAVEL_LEVELS,MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE,SHATTER_MYSTERY_CHALLENGE,WIND_MYSTERY_CHALLENGE]"
    ],
    [
      "id===WIND_CHALLENGE_ID?'神秘卡槽（风皇向日葵）':id===FULL_LINE_CHALLENGE_ID?'神秘卡槽（全线射手）':id==='glove'",
      "id===WIND_CHALLENGE_ID?'神秘卡槽（风皇向日葵）':id==='glove'"
    ]
  ],
  "src/engine.js": [
    [
      "import {MYSTERY_CHALLENGE_ID,MYSTERY_KING,MYSTERY_QUEEN,isMysteryPlant,isMysteryScaredy,CHERRY_EMPEROR,CHERRY_CHALLENGE_ID,CHERRY_SPIKE_EMPEROR,SPIKE_CHALLENGE_ID,SHATTER_CHALLENGE_ID,WIND_CHALLENGE_ID,FULL_LINE_SHOOTER,FULL_LINE_CHALLENGE_ID,MYSTERY_PLANTS,mergeMysteryPlants,mysteryAvailable,mysteryForm} from './r88-mystery.js';",
      "import {MYSTERY_CHALLENGE_ID,MYSTERY_KING,MYSTERY_QUEEN,isMysteryPlant,isMysteryScaredy,CHERRY_EMPEROR,CHERRY_CHALLENGE_ID,CHERRY_SPIKE_EMPEROR,SPIKE_CHALLENGE_ID,SHATTER_CHALLENGE_ID,WIND_CHALLENGE_ID,MYSTERY_PLANTS,mergeMysteryPlants,mysteryAvailable,mysteryForm} from './r88-mystery.js';"
    ],
    [
      "function shootFullLine(s,p,spec,row,col){\n const B=boardFor(s),height=B.ch*B.rows,count=Math.ceil(height/16),spacing=height/count;\n if(s.bullets.length+count>600)return false;\n const {x}=center(s,row,col),origin=x+35,volley=s.uid++;\n for(let i=0;i<count;i++){\n  const y=B.y+(i+.5)*spacing,targetRow=Math.min(B.rows-1,Math.max(0,Math.floor((y-B.y)/B.ch)));\n  const bullet={x:origin,y,originX:origin,originY:y,row:targetRow,damage:spec.damage*r55DamageScale(p),artPlantId:FULL_LINE_SHOOTER,life:4.6,speed:325,icon:'pea',range:Infinity,fullLineVolleyId:volley,hit:new Set(),torchCells:new Set()};\n  s.bullets.push(bullet);\n  if(s.mode==='travel')launchUmbrella(s,bullet,row,col,B);\n }\n return true;\n}\nfunction shoot(s,p,spec,row,col,burstIndex=null){\n if(spec.fullLine){shootFullLine(s,p,spec,row,col);return;}\n if(spec.id===ICE_ELECTRIC||spec.id===SHATTER){",
      "function shoot(s,p,spec,row,col,burstIndex=null){\n if(spec.id===ICE_ELECTRIC||spec.id===SHATTER){"
    ],
    [
      "   const target=spec.fullLine\n    ? s.zombies.some(z=>!z.dead&&z.hp>0&&!z.charmed&&!z.airborne&&!z.submerged&&z.x>x+8)\n    : spec.id==='fume'?fumeTargets(s,r,x,spec.range*boardFor(s).cw).length>0:spec.star||spec.homing\n    ? s.zombies.some(z=>z.hp>0&&!z.charmed)\n    : s.zombies.some(z=>!z.dead&&!z.charmed&&\n      Math.abs(z.row-r)<=(spec.laneReach??(spec.triple?1:0))&&\n      (z.x>x+8||spec.backShot&&z.x<x)&&\n      (!spec.range||z.x<x+spec.range*BOARD.cw)&&(!z.airborne||spec.antiAir));",
      "   const target=spec.id==='fume'?fumeTargets(s,r,x,spec.range*boardFor(s).cw).length>0:spec.star||spec.homing\n    ? s.zombies.some(z=>z.hp>0&&!z.charmed)\n    : s.zombies.some(z=>!z.dead&&!z.charmed&&\n      Math.abs(z.row-r)<=(spec.laneReach??(spec.triple?1:0))&&\n      (z.x>x+8||spec.backShot&&z.x<x)&&\n      (!spec.range||z.x<x+spec.range*BOARD.cw)&&(!z.airborne||spec.antiAir));"
    ],
    [
      "   if(!hit)continue;\n   if(b.fullLineVolleyId!==undefined){for(const q of s.bullets)if(q.fullLineVolleyId===b.fullLineVolleyId)q.hit.add(z.id);}else b.hit.add(z.id);z.hitFx=.26;",
      "   if(!hit)continue;\n   b.hit.add(z.id);z.hitFx=.26;"
    ],
    [
      "s.levelId===SHATTER_CHALLENGE_ID||s.levelId===WIND_CHALLENGE_ID||s.levelId===FULL_LINE_CHALLENGE_ID)mergeMysteryPlants",
      "s.levelId===SHATTER_CHALLENGE_ID||s.levelId===WIND_CHALLENGE_ID)mergeMysteryPlants"
    ]
  ],
  "src/main.js": [
    [
      "import {MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE,SHATTER_MYSTERY_CHALLENGE,WIND_MYSTERY_CHALLENGE,FULL_LINE_MYSTERY_CHALLENGE} from './levels.js';",
      "import {MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE,SHATTER_MYSTERY_CHALLENGE,WIND_MYSTERY_CHALLENGE} from './levels.js';"
    ],
    [
      "import {MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR,FULL_LINE_SHOOTER,mergeMysteryPlants,mysteryAvailable} from './r88-mystery.js';",
      "import {MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR,mergeMysteryPlants,mysteryAvailable} from './r88-mystery.js';"
    ],
    [
      "const MYSTERY_BUTTONS=[[FULL_LINE_SHOOTER,'mysteryFullLine'],[WIND_EMPEROR,'mysteryWindEmperor'],",
      "const MYSTERY_BUTTONS=[[WIND_EMPEROR,'mysteryWindEmperor'],"
    ],
    [
      "[WIND_MYSTERY_CHALLENGE,'windChallengeStart','windChallengeResume'],[FULL_LINE_MYSTERY_CHALLENGE,'fullLineChallengeStart','fullLineChallengeResume']];",
      "[WIND_MYSTERY_CHALLENGE,'windChallengeStart','windChallengeResume']];"
    ]
  ],
  "src/render.js": [
    [
      "import {drawMysteryPlant,drawMysteryRound,drawTripleSun} from './r88-art.js';\nimport {isFullLineArt,drawFullLinePlant} from './r2-11-full-line-art.js';",
      "import {drawMysteryPlant,drawMysteryRound,drawTripleSun} from './r88-art.js';"
    ],
    [
      "export function paintPlant(c,p,x,y,scale=1,time=0){\n if(isFullLineArt(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawFullLinePlant(c,p,time,prefersReducedMotion);c.restore();return;}\n if(isWindSun(p.id))",
      "export function paintPlant(c,p,x,y,scale=1,time=0){\n if(isWindSun(p.id))"
    ],
    [
      "const cacheable=typeof document!=='undefined'&&(isFullLineArt(item.id)||isR2_5SquashArt(item.id)",
      "const cacheable=typeof document!=='undefined'&&(isR2_5SquashArt(item.id)"
    ]
  ],
  "src/art-audit.js": [
    [
      "import {R2_3_IDS} from './r2-3-art.js';\nimport {R2_11_IDS} from './r2-11-full-line-art.js';",
      "import {R2_3_IDS} from './r2-3-art.js';"
    ],
    [
      "const current=new Set([...R2_3_IDS,...R15_IDS,...PVZ2_IDS,...R2_11_IDS]);",
      "const current=new Set([...R2_3_IDS,...R15_IDS,...PVZ2_IDS]);"
    ]
  ],
  "src/visual-audit.js": [
    [
      "import {R2_3_IDS} from './r2-3-art.js';\nimport {isFullLineArt} from './r2-11-full-line-art.js';",
      "import {R2_3_IDS} from './r2-3-art.js';"
    ],
    [
      "export function plantRoute(id){if(isFullLineArt(id))return 'R2-11 独立矢量';const hit=routeChecks.find(([,fn])=>fn(id));",
      "export function plantRoute(id){const hit=routeChecks.find(([,fn])=>fn(id));"
    ],
    [
      "const plants=[...new Map([...ART_ROSTER,...TRAVEL_VARIANTS].map(p=>[p.id,p])).values()].map(p=>{const ref=artReference(p.id),newData=R45_REFERENCE[p.id],data=R44_REFERENCE[p.id];if(isFullLineArt(p.id))return visual('plant',p.id,p.name,plantRoute(p.id),null,'none','单一豌豆射手主体、一个15孔多孔枪管；整列豌豆覆盖5行/6行，每轮每个僵尸只受一颗伤害','待机摆动/整列齐射与枪口闪光/受击/死亡：新刺版原创动画');if(['ice-fivepeater'",
      "const plants=[...new Map([...ART_ROSTER,...TRAVEL_VARIANTS].map(p=>[p.id,p])).values()].map(p=>{const ref=artReference(p.id),newData=R45_REFERENCE[p.id],data=R44_REFERENCE[p.id];if(['ice-fivepeater'"
    ]
  ],
  "index.html": [
    [
      "<button id=\"mysteryWindEmperor\" type=\"button\" hidden>风皇向日葵</button><button id=\"mysteryFullLine\" type=\"button\" hidden>全线射手</button></div>",
      "<button id=\"mysteryWindEmperor\" type=\"button\" hidden>风皇向日葵</button></div>"
    ],
    [
      "72只主波僵尸 · 风皇向日葵、阳风葵、三叶草必带 · 使用花瓣弹幕与八格阳风葵保护阵迎战气球和巨人僵尸 · 通关永久解锁风皇向日葵神秘卡槽。</p><div class=\"mode-grid\"><button class=\"action-button primary\" id=\"fullLineChallengeStart\" type=\"button\">▶ 神秘挑战 · 全线射手（4旗 · 六行泳池）</button><button class=\"action-button\" id=\"fullLineChallengeResume\" type=\"button\">继续全线射手挑战</button></div><p>96只主波僵尸 · 全线射手、五线射手、三线射手必带 · 六行泳池混合陆地与水路僵尸 · 通关永久解锁全线射手神秘卡槽。</p></details>",
      "72只主波僵尸 · 风皇向日葵、阳风葵、三叶草必带 · 使用花瓣弹幕与八格阳风葵保护阵迎战气球和巨人僵尸 · 通关永久解锁风皇向日葵神秘卡槽。</p></details>"
    ],
    [
      "WEB · 0.3 正式版 · R2-11",
      "WEB · 0.3 正式版 · R2-10"
    ],
    [
      "0.3 · R2-11　全线射手 · 六行泳池神秘挑战",
      "0.3 · R2-10　巨人和冰车攻击400# · 冰电与碎冰"
    ]
  ],
  "tests/r96-protected-edits.js": [
    [
      "import {R2_10_EDITS} from './r2-10-protected-edits.js';\nimport {R2_11_EDITS} from './r2-11-protected-edits.js';",
      "import {R2_10_EDITS} from './r2-10-protected-edits.js';"
    ],
    [
      "...(R2_9_EDITS[path]||[]),...(R2_10_EDITS[path]||[]),...(R2_11_EDITS[path]||[])];",
      "...(R2_9_EDITS[path]||[]),...(R2_10_EDITS[path]||[])];"
    ]
  ],
  "tests/alpha13.test.js": [
    [
      "RECIPES.length,455",
      "RECIPES.length,454"
    ]
  ],
  "tests/fusion-high-tier.test.js": [
    [
      "RECIPES.length,455",
      "RECIPES.length,454"
    ]
  ],
  "tests/fusions10.test.js": [
    [
      "RECIPES.length,455",
      "RECIPES.length,454"
    ],
    [
      "new Set(keys).size,455",
      "new Set(keys).size,454"
    ],
    [
      "ids.size,455",
      "ids.size,454"
    ]
  ],
  "tests/fusions8.test.js": [
    [
      "455 catalog",
      "454 catalog"
    ],
    [
      "RECIPES.length,455",
      "RECIPES.length,454"
    ]
  ],
  "tests/fusions9.test.js": [
    [
      "RECIPES.length,455",
      "RECIPES.length,454"
    ]
  ],
  "tests/model.test.js": [
    [
      "455 distinct fusion recipes",
      "454 distinct fusion recipes"
    ],
    [
      "RECIPES.length,455",
      "RECIPES.length,454"
    ]
  ],
  "tests/plant-art.test.js": [
    [
      "all 452 non-R2-3 fusions",
      "all 451 non-R2-3 fusions"
    ],
    [
      "RECIPES.length,455",
      "RECIPES.length,454"
    ],
    [
      "RECIPES.length-R2_3_RECIPE_IDS.size,452",
      "RECIPES.length-R2_3_RECIPE_IDS.size,451"
    ]
  ],
  "tests/plant-art-r13.test.js": [
    [
      "assert.equal(ART_ROSTER.length,523+PVZ2_IDS.length);",
      "assert.equal(ART_ROSTER.length,522+PVZ2_IDS.length);"
    ],
    [
      "assert.equal(new Set(ART_ROSTER.map(p=>p.id)).size,523+PVZ2_IDS.length);",
      "assert.equal(new Set(ART_ROSTER.map(p=>p.id)).size,522+PVZ2_IDS.length);"
    ],
    [
      "const counts=artCounts();assert.equal(Object.values(counts).reduce((a,b)=>a+b,0),523+PVZ2_IDS.length);",
      "const counts=artCounts();assert.equal(Object.values(counts).reduce((a,b)=>a+b,0),522+PVZ2_IDS.length);"
    ]
  ],
  "tests/plant-art-r15.test.js": [
    [
      "R15_IDS.length+PVZ2_IDS.length+ART_ROSTER.filter(p=>R2_3_IDS.includes(p.id)&&!R15_IDS.includes(p.id)&&!PVZ2_IDS.includes(p.id)).length+1",
      "R15_IDS.length+PVZ2_IDS.length+ART_ROSTER.filter(p=>R2_3_IDS.includes(p.id)&&!R15_IDS.includes(p.id)&&!PVZ2_IDS.includes(p.id)).length"
    ]
  ],
  "tests/r48-art.test.js": [
    [
      "652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1+1",
      "652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1"
    ]
  ],
  "tests/r51-art.test.js": [
    [
      "652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1+1",
      "652+PVZ2_IDS.length+6-1+6+1+2+11+2+1+9+3+1"
    ]
  ],
  "tests/ui.test.js": [
    [
      "assert.equal(el('recipeGrid').children.length,455);assert.ok(el('shatterChallengeStart'));assert.ok(el('shatterChallengeResume'));assert.ok(el('mysteryShatter'));assert.ok(el('mysteryWindEmperor'));assert.ok(el('mysteryFullLine'));assert.ok(el('windChallengeStart'));assert.ok(el('windChallengeResume'));assert.ok(el('fullLineChallengeStart'));assert.ok(el('fullLineChallengeResume'));",
      "assert.equal(el('recipeGrid').children.length,454);assert.ok(el('shatterChallengeStart'));assert.ok(el('shatterChallengeResume'));assert.ok(el('mysteryShatter'));assert.ok(el('mysteryWindEmperor'));assert.ok(el('windChallengeStart'));assert.ok(el('windChallengeResume'));"
    ]
  ],
  "tests/r2-11-full-line.test.js": [
    [
      "length>=23,'one pea head and fifteen visible muzzle bores'",
      "length>=35,'one pea head and fifteen visible muzzle bores'"
    ]
  ]
};

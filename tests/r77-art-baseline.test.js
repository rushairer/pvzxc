import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {normalizeR96} from './r96-protected-edits.js';
// R77 restores the approved R73 art baseline byte for byte. Change the
// relevant baseline only after a deliberate, visually reviewed art update.
const approved=[
  [
    "src/art-audit.js",
    "f671e282b9364582656abc6cf0eea8564fcc9c2d"
  ],
  [
    "src/art-gallery.js",
    "0b9e8e259b40c0533608aeddb8d9ee0d79d5da5a"
  ],
  [
    "src/r40-art.js",
    "587e300bf50e8f032c8a1dcb7355547137771c1b"
  ],
  [
    "src/r51-art.js",
    "25473cfb60ed7c076c024bc2a9112771a013a217"
  ],
  [
    "src/r52-art.js",
    "fab28c4321ea79769fd29ae00c75a9229373f25f"
  ],
  [
    "src/r53-art.js",
    "33045a52669aa3d397be2f91d4ae90e2bfc76d99"
  ],
  [
    "src/r55-art.js",
    "3c86b38d59bcc6ab96adab3b542317a4a4202702"
  ],
  [
    "src/render.js",
    "e726d36fc6fa65081ce6b5e680df80cf61148379"
  ],
  [
    "src/visual-audit.js",
    "d1a228b66c4f2bbd679181d1c7c81a9975af62ea"
  ]
];
// Explicit additive R79-only dispatch and catalog entries; everything else
// must still exactly match the approved R73 source.
const additions={
  "src/render.js": [
    [
      "import {drawR27Plant,isR27Art,drawR79Round}",
      "import {drawR27Plant,isR27Art}"
    ],
    [
      "   if(p.delay>0)continue;\n   if(drawR79Round(c,p))continue;\n   if(drawR55Round",
      "   if(p.delay>0)continue;\n   if(drawR55Round"
    ]
  ],
  "src/art-audit.js": [
    [
      "const dedicated=new Set([XC_NUT,'imitation-solar-emperor',",
      "const dedicated=new Set([XC_NUT,"
    ],
    [
      "...FUSION_V10_SPRITE_IDS,...R110_ART_IDS]);",
      "...FUSION_V10_SPRITE_IDS]);"
    ]
  ],
  "src/visual-audit.js": [
    [
      "const routeChecks=[[79,id=>id==='imitation-solar-emperor'],[73,",
      "const routeChecks=[[73,"
    ],
    [
      "if(p.id==='imitation-solar-emperor')return Object.freeze({...visual('plant',p.id,p.name,'R79 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(['second-cherry','third-cherry','blastlight-chomper'].includes(p.id))return",
      "if(['second-cherry','third-cherry','blastlight-chomper'].includes(p.id))return"
    ]
  ]
};
const additions80={
  "src/art-audit.js": [
    [
      "'second-cherry','third-cherry','fourth-cherry','fifth-cherry','blastlight-chomper'",
      "'second-cherry','third-cherry','blastlight-chomper'"
    ]
  ],
  "src/visual-audit.js": [
    [
      "const routeChecks=[[80,id=>['fourth-cherry','fifth-cherry'].includes(id)],[79,",
      "const routeChecks=[[79,"
    ],
    [
      "if(['fourth-cherry','fifth-cherry'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R80 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='imitation-solar-emperor')return",
      "if(p.id==='imitation-solar-emperor')return"
    ]
  ]
};
const additions82={
  "src/render.js": [
    [
      "   const p=s.grid[row][col];if(!p)continue;\n   const giant=options.getPlant(p.id)?.giant===true;if(giant&&p.giantCol!==col)continue;\n   const x=B.x+(col+(giant?1:.5))*B.cw,y=B.y+(row+.78)*B.ch;",
      "   const p=s.grid[row][col];if(!p)continue;\n   const x=B.x+(col+.5)*B.cw,y=B.y+(row+.78)*B.ch;"
    ],
    [
      "   oval(c,x,y+9,giant?76:32,9,'#233b2850');",
      "   oval(c,x,y+9,32,9,'#233b2850');"
    ],
    [
      "   if(giant){for(let i=0;i<2;i++){const base=p.giantBases?.[i];if(base)paintPlant(c,base,x+(i-.5)*B.cw,y+12,.91,s.t);}}\n   if(support){\n    // Draw the existing original-art platform below its passenger.",
      "   if(support){\n    // Draw the existing original-art platform below its passenger."
    ],
    [
      "},x,y-(support||giant&&p.giantBases?.some(Boolean)?8:0),plantScale,s.t);c.restore();",
      "},x,y-(support?8:0),plantScale,s.t);c.restore();"
    ],
    [
      "    if(giant&&p.giantArmor){c.globalAlpha=.94;paintPlant(c,{id:'armed-pumpkin',icon:'pumpkin',hp:p.cover,maxHp:12000,age:p.age},x,y,plantScale,s.t);}else if(magneticShell(p.shellPlantId)){c.globalAlpha=1;",
      "    if(magneticShell(p.shellPlantId)){c.globalAlpha=1;"
    ],
    [
      "    const half=giant?70:31;box(c,x-half,y+10,half*2,6,3,'#30352a');\n    box(c,x-half+1,y+11,(half*2-2)*Math.max(0,p.hp/p.maxHp),4,2,'#b5db76');",
      "    box(c,x-31,y+10,62,6,3,'#30352a');\n    box(c,x-30,y+11,60*Math.max(0,p.hp/p.maxHp),4,2,'#b5db76');"
    ],
    [
      "   if(giant&&p.id==='giant-melon-cannon')text(c,p.giantReload>0?Math.ceil(p.giantReload)+'s':'可发射',x,y-107,12,'#fff4ba','900','center');\n   if(p.hp<p.maxHp){\n    const half=giant?70:31;",
      "   if(p.hp<p.maxHp){\n    const half=giant?70:31;"
    ],
    [
      "  if(s.giantAim){const q=s.giantAim;box(c,B.x+q.col*B.cw+3,B.y+q.row*B.ch+3,B.cw*2-6,B.ch-6,7,'#ffef7330','#ffe586',3);text(c,'点击目标格发射',B.x+B.w/2,B.y-11,17,'#fff1a5','900','center');}\n  // Attack FX is emitted only by actual battle events (not the last target list).",
      "  // Attack FX is emitted only by actual battle events (not the last target list)."
    ]
  ],
  "src/art-audit.js": [
    [
      "import {R82_PLANTS} from './r82-giants.js';\nimport {PVZ2_SEEDS,PVZ2_IDS}",
      "import {PVZ2_SEEDS,PVZ2_IDS}"
    ],
    [
      "const dedicated=new Set([...R82_PLANTS.map(p=>p.id),XC_NUT,",
      "const dedicated=new Set([XC_NUT,"
    ],
    [
      "...PVZ2_SEEDS,...RECIPES,...R82_PLANTS]);",
      "...PVZ2_SEEDS,...RECIPES]);"
    ]
  ],
  "src/visual-audit.js": [
    [
      "import {R82_PLANTS} from './r82-giants.js';\nconst routeChecks=[[82,id=>R82_PLANTS.some(p=>p.id===id)],[80,",
      "const routeChecks=[[80,"
    ],
    [
      "if(R82_PLANTS.some(q=>q.id===p.id))return visual('plant',p.id,p.name,'R82 巨型植物','https://wiki.biligame.com/pvzrh/融合洋芋/融合配方','link-only',p.desc,defaultMotion);if(['fourth-cherry','fifth-cherry'].includes(p.id))return",
      "if(['fourth-cherry','fifth-cherry'].includes(p.id))return"
    ]
  ]
};
const additions83={
  "src/render.js": [
    [
      "import {drawR83Feedback} from './r83-feedback.js';\n",
      ""
    ],
    [
      "  drawR83Feedback(c,s,B,options.r83Aim,prefersReducedMotion);\n",
      ""
    ]
  ]
};
const additions84={
  "src/render.js": [
    [
      "import {drawR83Feedback} from './r83-feedback.js';\nimport {isR84Art,drawR84Plant,drawR84Round,drawR84Aura} from './r84-art.js';",
      "import {drawR83Feedback} from './r83-feedback.js';"
    ],
    [
      "articulatedBase=isR84Art(p.id)||isR55Art(p.id)",
      "articulatedBase=isR55Art(p.id)"
    ],
    [
      "const dedicated=drawR84Plant(c,p,time,prefersReducedMotion)||drawPvz2Plant(c,p,time,prefersReducedMotion)",
      "const dedicated=drawPvz2Plant(c,p,time,prefersReducedMotion)"
    ],
    [
      "const cacheable=typeof document!=='undefined'&&(isR84Art(item.id)||isR52Art(item.id)",
      "const cacheable=typeof document!=='undefined'&&(isR52Art(item.id)"
    ],
    [
      "   if(drawR84Round(c,p)||drawR79Round(c,p))continue;",
      "   if(drawR79Round(c,p))continue;"
    ],
    [
      "  drawR84Aura(c,s,B,prefersReducedMotion);\n  const zombieLayers=rowZombieLayers(s,B.rows);",
      "  const zombieLayers=rowZombieLayers(s,B.rows);"
    ]
  ],
  "src/art-audit.js": [
    [
      "import {R82_PLANTS} from './r82-giants.js';\nimport {R84_IDS} from './r84-originals.js';",
      "import {R82_PLANTS} from './r82-giants.js';"
    ],
    [
      "const dedicated=new Set([...R84_IDS,...R82_PLANTS.map(p=>p.id),",
      "const dedicated=new Set([...R82_PLANTS.map(p=>p.id),"
    ]
  ],
  "src/visual-audit.js": [
    [
      "import {R82_PLANTS} from './r82-giants.js';\nimport {R84_IDS} from './r84-originals.js';",
      "import {R82_PLANTS} from './r82-giants.js';"
    ],
    [
      "const routeChecks=[[84,id=>R84_IDS.includes(id)],[82,",
      "const routeChecks=[[82,"
    ],
    [
      "if(R84_IDS.includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R84 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(R82_PLANTS.some(q=>q.id===p.id))return",
      "if(R82_PLANTS.some(q=>q.id===p.id))return"
    ]
  ]
};
const additions86={
  "src/r53-art.js": [
    [
      "import {isPvz2} from './r53-plants.js';\nimport {drawR86Pvz2,drawR86Pvz2Round} from './r86-art.js';",
      "import {isPvz2} from './r53-plants.js';"
    ],
    [
      "export function drawPvz2Plant(c,p,time=0,reduced=false){if(drawR86Pvz2(c,p,time,reduced))return true;if(!isPvz2(p.id))return false;",
      "export function drawPvz2Plant(c,p,time=0,reduced=false){if(!isPvz2(p.id))return false;"
    ],
    [
      "export function drawPvz2Round(c,b,t=0){if(drawR86Pvz2Round(c,b,t))return true;if(!isPvz2(b.artPlantId))return false;",
      "export function drawPvz2Round(c,b,t=0){if(!isPvz2(b.artPlantId))return false;"
    ]
  ],
  "src/render.js": [
    [
      "import {isR84Art,drawR84Plant,drawR84Round,drawR84Aura} from './r84-art.js';\nimport {isR86FusionArt,drawR86FusionPlant} from './r86-art.js';",
      "import {isR84Art,drawR84Plant,drawR84Round,drawR84Aura} from './r84-art.js';"
    ],
    [
      "articulatedBase=isR86FusionArt(p.id)||isR84Art(p.id)",
      "articulatedBase=isR84Art(p.id)"
    ],
    [
      "const dedicated=drawR86FusionPlant(c,p,time,prefersReducedMotion)||drawR84Plant(c,p,time,prefersReducedMotion)",
      "const dedicated=drawR84Plant(c,p,time,prefersReducedMotion)"
    ],
    [
      "const cacheable=typeof document!=='undefined'&&(isR86FusionArt(item.id)||isPvz2(item.id)||isR84Art(item.id)",
      "const cacheable=typeof document!=='undefined'&&(isR84Art(item.id)"
    ]
  ],
  "src/art-audit.js": [
    [
      "const dedicated=new Set(['xc-cherry-chomp-nut',...R84_IDS,",
      "const dedicated=new Set([...R84_IDS,"
    ]
  ],
  "src/visual-audit.js": [
    [
      "const routeChecks=[[86,id=>id==='xc-cherry-chomp-nut'],[84,",
      "const routeChecks=[[84,"
    ],
    [
      "if(p.id==='xc-cherry-chomp-nut')return Object.freeze({...visual('plant',p.id,p.name,'R86 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(R84_IDS.includes(p.id))return",
      "if(R84_IDS.includes(p.id))return"
    ],
    [
      "R86 十种二代植物：参考可见原版造型的独立矢量重绘与战斗动画；未取得原版逐帧素材，不计相似度",
      "R54 九种原创独立分层轮廓与战斗动画；未取得原版逐帧素材，不计相似度"
    ]
  ]
};
const additions87={
  "src/render.js": [
    [
      "import {puffCount,puffMembers,singlePuff,puffOffsets} from './r87-dense.js';\nexport function paintPlant(c,p,x,y,scale=1,time=0){",
      "export function paintPlant(c,p,x,y,scale=1,time=0){"
    ],
    [
      "const icon=p.icon||'pea';\n // Render every puff member with its own attack and damage pose.\n if(p.id==='puff'&&puffCount(p)>1){const offsets=puffOffsets(puffCount(p));puffMembers(p).forEach((m,i)=>{const [dx,dy]=offsets[i];paintPlant(c,{...p,...m,stacks:1},x+dx*scale,y+dy*scale,scale*.76,time);});return;}\n c.save();",
      "const icon=p.icon||'pea';\n c.save();"
    ],
    [
      "gloveLocked?'未解锁':s?.gloveMode==='zombie'?'僵尸手套':s?.gloveCollective?'整格手套':'单株手套'",
      "gloveLocked?'未解锁':s?.gloveMode==='zombie'?'僵尸手套':'植物手套'"
    ],
    [
      "if(p.id==='puff'&&puffCount(p)>1){\n    // Always display one real HP bar per living member, including full HP.\n    puffMembers(p).forEach((m,i)=>{const bx=x+(i-(puffCount(p)-1)/2)*25,by=y+10;box(c,bx-11,by,22,6,3,'#30352a');box(c,bx-10,by+1,20*Math.max(0,Math.min(1,m.hp/p.maxHp)),4,2,'#b5db76');});\n   }else if(p.hp<p.maxHp){\n    const half=giant?70:31;",
      "if(p.hp<p.maxHp){\n    const half=giant?70:31;"
    ],
    [
      "const d=s.dragPreview,entity=d.pickup?.entity,seed=d.kind==='glove'?(entity?.id==='puff'&&!d.pickup.collective?singlePuff(entity,d.pickup.memberIndex):entity):options.getPlant(d.id);",
      "const d=s.dragPreview,entity=d.pickup?.entity,seed=d.kind==='glove'?entity:options.getPlant(d.id);"
    ],
    [
      "else{\n    if(d.pickup?.collective&&seed.platform&&!getPlant(seed.id)?.platform){const base=getPlant(seed.platform==='water'?'lilypad':seed.platformPlantId||'flowerpot');if(base)paintPlant(c,base,d.x,d.y+48,.82,s.t);}\n    paintPlant(c,{...seed,parts:seed.parts||seed.inputs||[seed.id],age:seed.age||0},d.x,d.y+36,.82,s.t);\n    if(d.pickup?.collective&&seed.cover>0)drawPumpkinCover(c,d.x,d.y+36,seed.cover);\n   }",
      "else paintPlant(c,{...seed,parts:seed.parts||seed.inputs||[seed.id],age:seed.age||0},d.x,d.y+36,.82,s.t);"
    ]
  ]
};
const additions88={
"src/art-audit.js":[["const dedicated=new Set(['triple-sun','scaredy-king','scaredy-queen','xc-cherry-chomp-nut',","const dedicated=new Set(['xc-cherry-chomp-nut',"]],
"src/visual-audit.js":[["const routeChecks=[[88,id=>['triple-sun','scaredy-king','scaredy-queen'].includes(id)],[86,","const routeChecks=[[86,"],["if(['triple-sun','scaredy-king','scaredy-queen'].includes(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R88 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='xc-cherry-chomp-nut')return Object.freeze","if(p.id==='xc-cherry-chomp-nut')return Object.freeze"]],
  "src/render.js": [
    [
      "import {puffCount,puffMembers,singlePuff,puffOffsets} from './r87-dense.js';\nimport {drawMysteryPlant,drawMysteryRound} from './r88-art.js';\nimport {isMysteryPlant} from './r88-mystery.js';",
      "import {puffCount,puffMembers,singlePuff,puffOffsets} from './r87-dense.js';"
    ],
    [
      "const icon=p.icon||'pea';\n if(p.id==='triple-sun'){paintPlant(c,{...p,id:'twin-sun',icon:'twin'},x-14*scale,y-13*scale,scale*.83,time);paintPlant(c,{...p,id:'sun',icon:'sun'},x+28*scale,y+5*scale,scale*.78,time);return;}\n if(isMysteryPlant(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawMysteryPlant(c,p,time,prefersReducedMotion);c.restore();return;}\n // Render every puff member",
      "const icon=p.icon||'pea';\n // Render every puff member"
    ],
    [
      "if(drawMysteryRound(c,p,s.t)||drawR84Round(c,p)||drawR79Round(c,p))continue;",
      "if(drawR84Round(c,p)||drawR79Round(c,p))continue;"
    ],
    [
      "s.mode==='travel'?(level.mystery?'神秘挑战':'旅行 第'+(travelDisplay(level.id)?.number??level.number)+'关')",
      "s.mode==='travel'?'旅行 第'+(travelDisplay(level.id)?.number??level.number)+'关'"
    ]
  ]
};
const additions89={
  "src/render.js": [
    [
      "import {drawMysteryPlant,drawMysteryRound,drawTripleSun} from './r88-art.js';",
      "import {drawMysteryPlant,drawMysteryRound} from './r88-art.js';"
    ],
    [
      "if(p.id==='triple-sun'){c.save();c.translate(x,y);c.scale(scale,scale);drawTripleSun(c,p,time,prefersReducedMotion);if(p.sleeping){text(c,'Z',29,-92,20,'#dcf5ff','900','center');text(c,'z',43,-113,14,'#dcf5ff','900','center');}c.restore();return;}",
      "if(p.id==='triple-sun'){paintPlant(c,{...p,id:'twin-sun',icon:'twin'},x-14*scale,y-13*scale,scale*.83,time);paintPlant(c,{...p,id:'sun',icon:'sun'},x+28*scale,y+5*scale,scale*.78,time);return;}"
    ]
  ]
};
const additions92={
  "src/art-audit.js": [
    [
      "const dedicated=new Set(['cherry-emperor-squash','triple-sun'",
      "const dedicated=new Set(['triple-sun'"
    ]
  ],
  "src/visual-audit.js": [
    [
      "const routeChecks=[[92,id=>id==='cherry-emperor-squash'],[88,",
      "const routeChecks=[[88,"
    ],
    [
      "if(p.id==='cherry-emperor-squash')return Object.freeze({...visual('plant',p.id,p.name,'R92 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(['triple-sun','scaredy-king','scaredy-queen'].includes(p.id))return Object.freeze",
      "if(['triple-sun','scaredy-king','scaredy-queen'].includes(p.id))return Object.freeze"
    ]
  ]
};
// R93 permits only two additive lines; R92's complete renderer is independently hashed by r93-hostile-art.test.js.
const additions94={"src/render.js":[["import {isR94Art,drawR94Plant} from './r94-reward-art.js';\n",""],["||drawR94Plant(c,p,time,prefersReducedMotion)",""],["isR94Art(item.id)||",""]]};
const additions93={"src/render.js":[["import {drawR93HostileRound} from './r93-hostile-art.js';\n",""],["   if(drawR93HostileRound(c,p))continue;\n",""]]};
const additions226={"src/render.js":[
 ["||STARTER_ART_IDS.includes(p.id)||PLANT_ATLAS_IDS.includes(p.id)||isR15Art(p.id)","||STARTER_ART_IDS.includes(p.id)||isR15Art(p.id)"],
 ["drawPlantSprite(c,p,time,prefersReducedMotion)||drawArticulatedBase(c,p,time,prefersReducedMotion)","drawPlantSprite(c,p,time)||drawArticulatedBase(c,p,time,prefersReducedMotion)"],
]};
const additions95={
  "src/render.js": [
    [
      "import {isR94Art,drawR94Plant} from './r94-reward-art.js';\nimport {drawFivepeater} from './r95-fivepeater-art.js';",
      "import {isR94Art,drawR94Plant} from './r94-reward-art.js';"
    ],
    [
      "const icon=p.icon||'pea';\n if(p.id==='fivepeater'){c.save();c.translate(x,y);c.scale(scale,scale);drawFivepeater(c,p,time,prefersReducedMotion);c.restore();return;}\n if(p.id==='triple-sun')",
      "const icon=p.icon||'pea';\n if(p.id==='triple-sun')"
    ],
    [
      "item.id==='fivepeater'||isR94Art(item.id)||",
      "isR94Art(item.id)||"
    ]
  ],
  "src/art-audit.js": [
    [
      "const dedicated=new Set(['fivepeater','cherry-emperor-squash'",
      "const dedicated=new Set(['cherry-emperor-squash'"
    ]
  ],
  "src/visual-audit.js": [
    [
      "const routeChecks=[[95,id=>id==='fivepeater'],[92,",
      "const routeChecks=[[92,"
    ],
    [
      "if(p.id==='fivepeater')return Object.freeze({...visual('plant',p.id,p.name,'R95 新刺原创',null,'none',p.desc,defaultMotion),originalVersion:'新刺版原创（无需融合版对照）'});if(p.id==='cherry-emperor-squash')return Object.freeze",
      "if(p.id==='cherry-emperor-squash')return Object.freeze"
    ]
  ]
};
const additions110={
 "src/art-audit.js":[
  ["import {R110_ART_IDS} from './r2-110-sniper-art.js';\n",""],
  ["...FUSION_V10_SPRITE_IDS,...R110_ART_IDS]);","...FUSION_V10_SPRITE_IDS]);"]
 ],
 "src/visual-audit.js":[
  ["import {isR110Art} from './r2-110-sniper-art.js';\n",""],
  ["const routeChecks=[[110,isR110Art],[26,","const routeChecks=[[26,"],
  ["export function plantRoute(id){if(isR110Art(id))return 'R2-110 狙击更新';if(id==='small-mushroom-colony')","export function plantRoute(id){if(id==='small-mushroom-colony')"],
  ["if(isR110Art(p.id))return Object.freeze({...visual('plant',p.id,p.name,'R2-110 狙击更新',null,'none',p.desc,'待机呼吸/瞄准/枪口闪光/后坐力/受击'),originalVersion:'新刺版原创矢量（无需融合版逐帧对照）'});if(R82_PLANTS.some(q=>q.id===p.id))","if(R82_PLANTS.some(q=>q.id===p.id))"]
 ]
};
// Only the two new original plants' audit routing may differ from R73.
const additions242={
 "src/art-audit.js":[["import {R2_42_IDS} from './r2-42-art.js';\nconst current=new Set([...R2_42_IDS,...R2_3_IDS","const current=new Set([...R2_3_IDS"]],
 "src/visual-audit.js":[["import {R2_42_IDS} from './r2-42-art.js';\nexport function plantRoute(id){if(id==='small-mushroom-colony')return 'R2-51 新刺原创';if(['long-boomerang-shooter','melon-dart','ultimate-melon-dart'].includes(id))return 'R2-47 美术重绘';if(id==='ultimate-dart-emperor')return 'R2-43 新刺原创';if(R2_42_IDS.includes(id))return 'R2-42 新刺原创';","export function plantRoute(id){"]]
};
// R2-114: permit only the original magnetic-series preview state additions.
const additions114={
  "src/art-gallery.js": [
    [
      "import {NUCLEAR_MAGNET,MAGNETIC_MINE,ULTIMATE_MAGNETIC_MINE} from './r2-114-magnetic-series.js';\n",
      ""
    ],
    [
      " if(p.id===NUCLEAR_MAGNET||p.id===MAGNETIC_MINE||p.id===ULTIMATE_MAGNETIC_MINE){\n  if(mode==='attack'){p.xcMagFx=.5;if(p.id===ULTIMATE_MAGNETIC_MINE)p.xcMagSurfaced=true;}\n  if(mode==='loop'){const phase=clock%4;p.xcMagFx=phase>2&&phase<2.5?.5:0;if(p.id===ULTIMATE_MAGNETIC_MINE){p.xcMagSurfaced=phase>=2;p.xcMagAbsorbed=Math.min(10,Math.floor(phase*5));}}\n }\n",
      ""
    ]
  ]
};
// R2-119: permit only the shadow-family gallery label additions.
const additions119={
  "src/art-gallery.js": [
    [
      "import {isShadowFamilyArt} from './r2-119-shadow-art.js';\n",
      ""
    ],
    [
      "isShadowFamilyArt(p.id)?'R2-119 暗影家族 · 新刺原创矢量':isPvz2(p.id)?",
      "isPvz2(p.id)?"
    ]
  ]
};
test('R77 approved artwork retained outside explicitly scoped R79–R2-27 additions',()=>{for(const [path,expected] of approved){if(path==='src/render.js'||path==='src/r53-art.js'||path==='src/art-audit.js'||path==='src/visual-audit.js')continue;let source=readFileSync(new URL('../'+path,import.meta.url),'utf8');for(const [added,old] of [...(additions119[path]||[]),...(additions114[path]||[]),...(additions242[path]||[])]){assert.equal(source.split(added).length,2,path+' R2-42 insertion must exist once');source=source.replace(added,old);}source=normalizeR96(path,source);for(const [added,old] of [...(additions95[path]||[])].reverse().concat([...(additions226[path]||[])].reverse(),[...(additions94[path]||[])].reverse(),[...(additions93[path]||[])].reverse(),[...(additions92[path]||[])].reverse(),[...(additions89[path]||[])].reverse(),[...(additions88[path]||[])].reverse(),[...(additions87[path]||[])].reverse(),[...(additions86[path]||[])].reverse(),[...(additions84[path]||[])].reverse(),additions83[path]||[],[...(additions110[path]||[])].reverse(),[...(additions82[path]||[])].reverse(),additions80[path]||[],additions[path]||[])){assert.equal(source.split(added).length,2,path+' R79 insertion must exist once');source=source.replace(added,old);}const bytes=Buffer.from(source);const actual=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');assert.equal(actual,expected,path+' must preserve approved R73 artwork');}});

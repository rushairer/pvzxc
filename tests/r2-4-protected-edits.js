export const R2_4_EDITS={
  "src/r88-mystery.js": [
    [
      "import {SHATTER} from './r2-3-combat.js';\nexport const MYSTERY_CHALLENGE_ID='mystery-scaredy-king';\nexport const SHATTER_CHALLENGE_ID='mystery-shatter-ice-pea';",
      "export const MYSTERY_CHALLENGE_ID='mystery-scaredy-king';"
    ],
    [
      "Object.freeze([MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR,SHATTER])",
      "Object.freeze([MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR])"
    ],
    [
      "...(done.includes(SPIKE_CHALLENGE_ID)?[CHERRY_SPIKE_EMPEROR]:[]),...(done.includes(SHATTER_CHALLENGE_ID)?[SHATTER]:[])];",
      "...(done.includes(SPIKE_CHALLENGE_ID)?[CHERRY_SPIKE_EMPEROR]:[])];"
    ]
  ],
  "src/levels.js": [
    [
      "import {MYSTERY_CHALLENGE_ID,MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_CHALLENGE_ID,CHERRY_SPIKE_EMPEROR,SPIKE_CHALLENGE_ID,SHATTER_CHALLENGE_ID} from './r88-mystery.js';\nimport {ICE_ELECTRIC,DOOM_THUNDER,SHATTER} from './r2-3-combat.js';",
      "import {MYSTERY_CHALLENGE_ID,MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_CHALLENGE_ID,CHERRY_SPIKE_EMPEROR,SPIKE_CHALLENGE_ID} from './r88-mystery.js';"
    ],
    [
      "export const SHATTER_MYSTERY_CHALLENGE=Object.freeze({...day,id:SHATTER_CHALLENGE_ID,number:4,name:'神秘挑战 · 碎冰射手',mystery:true,tutorial:false,map:'night',initialSun:4500,flags:3,spawnCount:72,spawnInterval:4.5,required:Object.freeze([SHATTER,ICE_ELECTRIC,DOOM_THUNDER]),deckIds:Object.freeze([SHATTER,ICE_ELECTRIC,DOOM_THUNDER,'electric-pea','ice-shroom','doom','sun','wall','snowpea','fivepeater']),enemies:Object.freeze(['normal','cone','bucket','football','dancer','zomboni','bobsled','garg','cherry-newspaper','iron-pea-zombie']),flagTraits:Object.freeze([]),reward:'mystery-shatter-ice-pea'});\nexport const ALL_TRAVEL_LEVELS=Object.freeze([...TRAVEL_LEVELS,MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE,SHATTER_MYSTERY_CHALLENGE]);",
      "export const ALL_TRAVEL_LEVELS=Object.freeze([...TRAVEL_LEVELS,MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE]);"
    ],
    [
      "id==='mystery-slot'?'神秘卡槽（胆小菇王、胆小菇后）':id==='mystery-shatter-ice-pea'?'神秘卡槽（碎冰射手）':id==='glove'",
      "id==='mystery-slot'?'神秘卡槽（胆小菇王、胆小菇后）':id==='glove'"
    ]
  ],
  "src/main.js": [
    [
      "import {MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE,SHATTER_MYSTERY_CHALLENGE} from './levels.js';",
      "import {MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE} from './levels.js';"
    ],
    [
      "import {MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR,mergeMysteryPlants,mysteryAvailable} from './r88-mystery.js';\nimport {SHATTER} from './r2-3-combat.js';",
      "import {MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR,mergeMysteryPlants,mysteryAvailable} from './r88-mystery.js';"
    ],
    [
      "[CHERRY_SPIKE_EMPEROR,'mysterySpikeEmperor'],[SHATTER,'mysteryShatter']];",
      "[CHERRY_SPIKE_EMPEROR,'mysterySpikeEmperor']];"
    ],
    [
      "[SPIKE_MYSTERY_CHALLENGE,'spikeChallengeStart','spikeChallengeResume'],[SHATTER_MYSTERY_CHALLENGE,'shatterChallengeStart','shatterChallengeResume']];",
      "[SPIKE_MYSTERY_CHALLENGE,'spikeChallengeStart','spikeChallengeResume']];"
    ]
  ],
  "src/engine.js": [
    [
      "SPIKE_CHALLENGE_ID,SHATTER_CHALLENGE_ID,MYSTERY_PLANTS",
      "SPIKE_CHALLENGE_ID,MYSTERY_PLANTS"
    ],
    [
      "s.levelId===SPIKE_CHALLENGE_ID||s.levelId===SHATTER_CHALLENGE_ID)mergeMysteryPlants",
      "s.levelId===SPIKE_CHALLENGE_ID)mergeMysteryPlants"
    ],
    [
      " if(spec.cannon){\n  if(p.id==='cobcannon')p.cannonTimer=Math.max(0,(p.cannonTimer||0)-dt);\n  else{\n   p.cannonTimer-=dt;\n   if(p.cannonTimer<=0){\n    const targets=s.zombies.filter(z=>!z.charmed&&z.hp>0);\n    if(targets.length){\n     const victim=targets.reduce((best,z)=>s.zombies.filter(other=>other.hp>0&&Math.hypot(other.x-z.x,(other.row-z.row)*boardFor(s).ch)<spec.cannon.radius*BOARD.cw).length>\n      s.zombies.filter(other=>other.hp>0&&Math.hypot(other.x-best.x,(other.row-best.row)*boardFor(s).ch)<spec.cannon.radius*BOARD.cw).length?z:best,targets[0]);\n     boom(s,victim.x,victim.y,spec.cannon.damage,spec.cannon.radius);\n     p.cannonTimer=spec.cannon.interval;p.attackFx=.3;particles(s,victim.x,victim.y-40,'#ffd173',36);\n    }else p.cannonTimer=.3;\n   }\n  }\n }\n",
      " if(spec.cannon){p.cannonTimer=Math.max(0,(p.cannonTimer||0)-dt);}\n"
    ]
  ],
  "src/model.js": [
    [
      "cannonTimer:spec.cannon?(spec.id==='cobcannon'?0:4):Infinity,",
      "cannonTimer:spec.cannon?4:Infinity,"
    ]
  ],
  "src/r2-3-art.js": [
    [
      "'v10-squash-umbrella','v10-squash-marigold','travel-cat-squash'",
      "'v10-squash-umbrella','v10-squash-marigold','travel-cat-squash','cherry-emperor-squash'"
    ]
  ],
  "src/art-gallery.js": [
    [
      "import {ART_ROSTER,artStatus,artReference} from './art-audit.js';\nimport {isR2_3Art} from './r2-3-art.js';",
      "import {ART_ROSTER,artStatus,artReference} from './art-audit.js';"
    ],
    [
      "status.textContent=isR2_3Art(p.id)?'R2-3 窝瓜家族与冰电系列独立矢量重绘 · 待原版验收':p.id==='solar-pea-trio'?",
      "status.textContent=p.id==='solar-pea-trio'?"
    ]
  ],
  "src/visual-audit.js": [
    [
      "import {R84_IDS} from './r84-originals.js';\nimport {R2_3_IDS} from './r2-3-art.js';",
      "import {R84_IDS} from './r84-originals.js';"
    ],
    [
      "const routeChecks=[[23,id=>R2_3_IDS.includes(id)],[96,",
      "const routeChecks=[[96,"
    ]
  ],
  "index.html": [
    [
      "<button id=\"mysterySpikeEmperor\" type=\"button\" hidden>樱桃帝刺</button><button id=\"mysteryShatter\" type=\"button\" hidden>碎冰射手</button>",
      "<button id=\"mysterySpikeEmperor\" type=\"button\" hidden>樱桃帝刺</button>"
    ],
    [
      "<p>72只主波僵尸 · 樱桃帝刺、樱桃地刺必带 · 通关解锁樱桃帝刺。</p><div class=\"mode-grid\"><button class=\"action-button primary\" id=\"shatterChallengeStart\" type=\"button\">▶ 神秘挑战 · 碎冰射手（3旗）</button><button class=\"action-button\" id=\"shatterChallengeResume\" type=\"button\">继续碎冰射手挑战</button></div><p>72只主波僵尸 · 碎冰射手、冰电射手、毁雷菇必带 · 冰冻、减速与普通僵尸混合来袭 · 通关解锁碎冰射手神秘卡槽。</p></details>",
      "<p>72只主波僵尸 · 樱桃帝刺、樱桃地刺必带 · 通关解锁樱桃帝刺。</p></details>"
    ]
  ]
};

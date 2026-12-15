export const R2_8_EDITS={
  "src/r88-mystery.js": [
    [
      "export const SHATTER_CHALLENGE_ID='mystery-shatter-ice-pea';\nexport const WIND_CHALLENGE_ID='mystery-wind-emperor-sun';",
      "export const SHATTER_CHALLENGE_ID='mystery-shatter-ice-pea';"
    ],
    [
      "...(done.includes(SHATTER_CHALLENGE_ID)?[SHATTER]:[]),...(done.includes(WIND_CHALLENGE_ID)?[WIND_EMPEROR]:[])];",
      "...(done.includes(SHATTER_CHALLENGE_ID)?[SHATTER]:[])];"
    ]
  ],
  "src/levels.js": [
    [
      "SPIKE_CHALLENGE_ID,SHATTER_CHALLENGE_ID,WIND_CHALLENGE_ID} from './r88-mystery.js';\nimport {ICE_ELECTRIC,DOOM_THUNDER,SHATTER} from './r2-3-combat.js';\nimport {WIND_SUN,WIND_EMPEROR} from './r2-6-wind-sun.js';",
      "SPIKE_CHALLENGE_ID,SHATTER_CHALLENGE_ID} from './r88-mystery.js';\nimport {ICE_ELECTRIC,DOOM_THUNDER,SHATTER} from './r2-3-combat.js';"
    ],
    [
      "export const WIND_MYSTERY_CHALLENGE=Object.freeze({...day,id:WIND_CHALLENGE_ID,number:5,name:'神秘挑战 · 风皇向日葵',mystery:true,tutorial:false,initialSun:4500,flags:3,spawnCount:72,spawnInterval:4.5,required:Object.freeze([WIND_EMPEROR,WIND_SUN,'blover']),deckIds:Object.freeze([WIND_EMPEROR,WIND_SUN,'blover','sun','triple-sun','wall','fivepeater','snowpea','cherry','spikerock']),enemies:Object.freeze(['normal','balloon','cone','bucket','football','balloon','zomboni','garg','dancer','bucket']),flagTraits:Object.freeze([]),reward:WIND_CHALLENGE_ID});\nexport const ALL_TRAVEL_LEVELS=Object.freeze([...TRAVEL_LEVELS,MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE,SHATTER_MYSTERY_CHALLENGE,WIND_MYSTERY_CHALLENGE]);",
      "export const ALL_TRAVEL_LEVELS=Object.freeze([...TRAVEL_LEVELS,MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE,SHATTER_MYSTERY_CHALLENGE]);"
    ],
    [
      "id==='mystery-shatter-ice-pea'?'神秘卡槽（碎冰射手）':id===WIND_CHALLENGE_ID?'神秘卡槽（风皇向日葵）':id==='glove'",
      "id==='mystery-shatter-ice-pea'?'神秘卡槽（碎冰射手）':id==='glove'"
    ]
  ],
  "src/main.js": [
    [
      "import {MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE,SHATTER_MYSTERY_CHALLENGE,WIND_MYSTERY_CHALLENGE} from './levels.js';",
      "import {MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE,SHATTER_MYSTERY_CHALLENGE} from './levels.js';"
    ],
    [
      "[SHATTER_MYSTERY_CHALLENGE,'shatterChallengeStart','shatterChallengeResume'],[WIND_MYSTERY_CHALLENGE,'windChallengeStart','windChallengeResume']];",
      "[SHATTER_MYSTERY_CHALLENGE,'shatterChallengeStart','shatterChallengeResume']];"
    ]
  ],
  "src/engine.js": [
    [
      "SPIKE_CHALLENGE_ID,SHATTER_CHALLENGE_ID,WIND_CHALLENGE_ID,MYSTERY_PLANTS",
      "SPIKE_CHALLENGE_ID,SHATTER_CHALLENGE_ID,MYSTERY_PLANTS"
    ],
    [
      "s.levelId===SHATTER_CHALLENGE_ID||s.levelId===WIND_CHALLENGE_ID)mergeMysteryPlants",
      "s.levelId===SHATTER_CHALLENGE_ID)mergeMysteryPlants"
    ]
  ],
  "index.html": [
    [
      "通关解锁碎冰射手神秘卡槽。</p><div class=\"mode-grid\"><button class=\"action-button primary\" id=\"windChallengeStart\" type=\"button\">▶ 神秘挑战 · 风皇向日葵（3旗）</button><button class=\"action-button\" id=\"windChallengeResume\" type=\"button\">继续风皇向日葵挑战</button></div><p>72只主波僵尸 · 风皇向日葵、阳风葵、三叶草必带 · 使用花瓣弹幕与八格阳风葵保护阵迎战气球和巨人僵尸 · 通关永久解锁风皇向日葵神秘卡槽。</p></details>",
      "通关解锁碎冰射手神秘卡槽。</p></details>"
    ],
    [
      "WEB · 0.3 正式版 · R2-8",
      "WEB · 0.3 正式版 · R2-6"
    ],
    [
      "0.3 · R2-8　风皇向日葵 · 神秘挑战",
      "0.3 · R2-6　阳风葵 · 风皇向日葵"
    ]
  ]
};

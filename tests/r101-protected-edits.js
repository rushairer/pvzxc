export const R101_EDITS={
  "src/engine.js": [
    [
      "'pea-zombie':{name:'豌豆射手僵尸',hp:200",
      "'pea-zombie':{name:'豌豆射手僵尸',hp:270"
    ],
    [
      "'iron-pea-zombie':{name:'铁豌豆射手僵尸',hp:1000",
      "'iron-pea-zombie':{name:'铁豌豆射手僵尸',hp:1350"
    ],
    [
      "'iron-nut-zombie':{name:'铁坚果僵尸',hp:3000,bodyShellArt:2200",
      "'iron-nut-zombie':{name:'铁坚果僵尸',hp:2470,armor:2200"
    ],
    [
      "'cherry-nut-zombie':{name:'樱桃坚果僵尸',hp:1000,bodyShellArt:1100",
      "'cherry-nut-zombie':{name:'樱桃坚果僵尸',hp:1370,armor:1100"
    ],
    [
      "'cherry-newspaper':{name:'樱桃读报僵尸',hp:600,armor:400",
      "'cherry-newspaper':{name:'樱桃读报僵尸',hp:1700,armor:200"
    ],
    [
      "'silver-box':{name:'白银套娃僵尸',hp:2000,bodyShellArt:720",
      "'silver-box':{name:'白银套娃僵尸',hp:2720,armor:720"
    ],
    [
      "'gold-box':{name:'黄金套娃僵尸',hp:3000,bodyShellArt:1350",
      "'gold-box':{name:'黄金套娃僵尸',hp:3350,armor:1350"
    ],
    [
      "'diamond-box':{name:'钻石套娃僵尸',hp:5000,bodyShellArt:3000",
      "'diamond-box':{name:'钻石套娃僵尸',hp:5000,armor:3000"
    ],
    [
      "airborne:!!spec.airborne,charmed:false,armor:spec.armor||0,...(spec.bodyShellArt?{bodyShellArt:spec.bodyShellArt}:{}),attack:spec.attack,period:spec.period,",
      "airborne:!!spec.airborne,charmed:false,armor:spec.armor||0,attack:spec.attack,period:spec.period,"
    ],
    [
      "function markBodyNestOpened(z){if(z.hp<=0&&!z.charmed&&z.nestOpened!==false&&ZOMBIE_TYPES[z.type]?.nextForm&&!ZOMBIE_TYPES[z.type].armor)z.nestOpened=true;}\nfunction leaderAwareDamage(s,z,damage){const before=z.hp,n=leaderDamage(s,z,damage*sourceDamageScale(s));z.hp-=n;if(LEADER_ZOMBIES[z.type])z.armor=Math.max(0,(z.armor||0)-n);markBodyNestOpened(z);recordPlantDamage(s,z,before);}",
      "function leaderAwareDamage(s,z,damage){const before=z.hp,n=leaderDamage(s,z,damage*sourceDamageScale(s));z.hp-=n;if(LEADER_ZOMBIES[z.type])z.armor=Math.max(0,(z.armor||0)-n);recordPlantDamage(s,z,before);}"
    ],
    [
      "}else{z.hp-=damage;z.armor=Math.max(0,(z.armor||0)-damage);}markBodyNestOpened(z);recordPlantDamage(s,z,before);}",
      "}else{z.hp-=damage;z.armor=Math.max(0,(z.armor||0)-damage);}recordPlantDamage(s,z,before);}"
    ],
    [
      "   markBodyNestOpened(z);recordPlantDamage(s,z,beforeHit);",
      "   recordPlantDamage(s,z,beforeHit);"
    ],
    [
      "if(before>0)markBodyNestOpened(z);recordPlantDamage(s,z,before);}\nfunction rowFire",
      "markBodyNestOpened(z);recordPlantDamage(s,z,before);}\nfunction rowFire"
    ],
    [
      "  tickPvz2Poison(z,dt,(target,d)=>r29Hit(s,target,d));\n  if(z.hp<=0){markBodyNestOpened(z);continue;}",
      "  tickPvz2Poison(z,dt,(target,d)=>r29Hit(s,target,d));\n  if(z.hp<=0)continue;"
    ],
    [
      "  if(z.hp<=0){markBodyNestOpened(z);continue;}if(rageBlocked)continue;\n  if(z.charmed){",
      "  if(z.hp<=0||rageBlocked)continue;\n  if(z.charmed){"
    ],
    [
      "enemy.hp-=z.attack;markBodyNestOpened(enemy);enemy.hitFx=.26;",
      "enemy.hp-=z.attack;enemy.hitFx=.26;"
    ]
  ],
  "src/leader-r33.js": [
    [
      "'obsidian-garg':{name:'究极黑曜石巨人',hp:60000,armor:30000",
      "'obsidian-garg':{name:'究极黑曜石巨人',hp:64000,armor:32000"
    ],
    [
      "'obsidian-imp':{name:'黑曜石小鬼僵尸',hp:600",
      "'obsidian-imp':{name:'黑曜石小鬼僵尸',hp:1500"
    ],
    [
      "'mecha-nut':{name:'机械保龄球僵尸',hp:1500",
      "'mecha-nut':{name:'机械保龄球僵尸',hp:1350"
    ],
    [
      "'football-general':{name:'究极黑橄榄将军',hp:50000,bodyShellArt:24000",
      "'football-general':{name:'究极黑橄榄将军',hp:48000,armor:24000"
    ],
    [
      "'black-football-nut':{name:'黑橄榄高坚果僵尸',hp:5000,bodyShellArt:12000",
      "'black-football-nut':{name:'黑橄榄高坚果僵尸',hp:15000,armor:12000"
    ],
    [
      "z.hp-z.armor<z.maxHp/4",
      "z.hp-z.armor<16000"
    ],
    [
      " if(z.armor>0||imp||(z.bodyShellArt>0&&z.hp>0)){",
      " if(z.armor>0||imp){"
    ]
  ],
  "src/zombie-art-r18.js": [
    [
      "armor:Math.max(0,z.armor||0,z.bodyShellArt>0?z.bodyShellArt*clamp((z.hp||0)/Math.max(1,z.maxHp||1)):0),rage:",
      "armor:Math.max(0,z.armor||0),rage:"
    ]
  ],
  "src/r38-art.js": [
    [
      "else football(c,z.bodyShellArt>0&&z.hp>0?{...z,armor:Math.max(z.armor||0,1)}:z,a,z.type==='black-football-nut');",
      "else football(c,z,a,z.type==='black-football-nut');"
    ]
  ]
};

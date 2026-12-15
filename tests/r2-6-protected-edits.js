export const R2_6_EDITS={
  "src/fusions5.js": [
    [
      "{id:'solar-blover',name:'阳风葵',inputs:['sun','blover'],icon:'solar-blover',hp:300,cooldown:7.5,ultimate:false,xcOriginal:true,desc:'本行前方有僵尸时持续吹风，逐枚消耗21枚花瓣；每枚10伤害、命中产5阳光；耗尽停火，10秒后重新长齐。吹风效果同三叶草。'},",
      "f('solar-blover','阳光三叶草','sun','blover','blover',{sun:25,sunInterval:20,antiAir:true},'产光的三叶草'),"
    ]
  ],
  "src/model.js": [
    [
      "import {WIND_EMPEROR_SPEC,windState} from './r2-6-wind-sun.js';\nimport {R2_3_RECIPES} from './r2-3-combat.js';",
      "import {R2_3_RECIPES} from './r2-3-combat.js';"
    ],
    [
      "  ...R2_3_RECIPES,\n  WIND_EMPEROR_SPEC\n",
      "  ...R2_3_RECIPES\n"
    ],
    [
      "hp:spec.id==='travel-fire-emperor'?spec.hp+3000:spec.hp,maxHp:spec.hp,age:0,attackFx:0,hurtFx:0,fireTimer:.65,sunTimer:spec.sun?6:Infinity,...windState(spec.id),",
      "hp:spec.id==='travel-fire-emperor'?spec.hp+3000:spec.hp,maxHp:spec.hp,age:0,attackFx:0,hurtFx:0,fireTimer:.65,sunTimer:spec.sun?6:Infinity,"
    ]
  ],
  "src/engine.js": [
    [
      "import {WIND_EMPEROR,isWindSun,startWindEmperor,updateWindSun,advanceWindPetal,windDamage,windInvincible} from './r2-6-wind-sun.js';\nimport {ICE_ELECTRIC,DOOM_THUNDER,SHATTER,launchR23,advanceR23,thunderDamage} from './r2-3-combat.js';",
      "import {ICE_ELECTRIC,DOOM_THUNDER,SHATTER,launchR23,advanceR23,thunderDamage} from './r2-3-combat.js';"
    ],
    [
      "function plantHit(s,p,r,c,damage){if(windInvincible(s,r,c))return 0;return windDamage(s,r,c,plantHitCore(s,p,r,c,damage));}\nfunction plantHitCore(s,p,r,c,damage){",
      "function plantHit(s,p,r,c,damage){"
    ],
    [
      "if(p.id===WIND_EMPEROR){if(!startWindEmperor(s,p,r,c)){message(s,s.sun<150?'阳光不足，需要150':'风皇向日葵正在发射');return false;}windBlow(s,.12);message(s,'风皇向日葵 · '+p.windRemaining+'枚花瓣');return true;}\n if(p.id===BLAST_EMPEROR){\n  if(p.blastCooldown",
      "if(p.id===BLAST_EMPEROR){\n  if(p.blastCooldown"
    ],
    [
      "function damagePlantFromSpecial(s,r,c,damage,bypassCover=false,explosion=false){\n const p=s.grid[r]?.[c];if(windInvincible(s,r,c))return;",
      "function damagePlantFromSpecial(s,r,c,damage,bypassCover=false,explosion=false){\n const p=s.grid[r]?.[c];"
    ],
    [
      "p.cover=Math.max(0,p.cover-windDamage(s,r,c,classicIncoming(s,damage)));",
      "p.cover=Math.max(0,p.cover-classicIncoming(s,damage));"
    ],
    [
      "function windBlow(s,seconds=2.5){for(const z of s.zombies)if(z.airborne&&z.hp>0&&!z.dead){z.hp=0;particles(s,z.x,z.y-108,'#baf1f6',22);}s.windLeft=Math.max(s.windLeft||0,seconds);if(battleLevel(s)?.map==='fog')s.fogClear=30;}\nfunction updatePlant(s,p,r,c,dt){",
      "function updatePlant(s,p,r,c,dt){"
    ],
    [
      "p.hurtFx=Math.max(0,(p.hurtFx||0)-dt);\n if(isWindSun(p.id)){if(p.hp<=0){removePlant(s,r,c,p);return;}updateWindSun(s,p,r,c,dt,boardFor(s),()=>windBlow(s,.1));return;}\n if(spec.giant)",
      "p.hurtFx=Math.max(0,(p.hurtFx||0)-dt);\n if(spec.giant)"
    ],
    [
      "windBlow(s);particles(s,x,y-40,'#aee9e7',26);",
      "for(const z of s.zombies)if(z.airborne){z.hp=0;particles(s,z.x,z.y-108,'#baf1f6',22);}\n       s.windLeft=2.5;if(battleLevel(s)?.map==='fog')s.fogClear=30;particles(s,x,y-40,'#aee9e7',26);"
    ],
    [
      "if(advanceWindPetal(s,b,dt,lanes,(z,d)=>r29Hit(s,z,d),(x,y,a)=>addSun(s,x,y,a)))continue;\n   if(advanceR23(s,b,dt,",
      "if(advanceR23(s,b,dt,"
    ],
    [
      "(b.windPetal&&b.x>=0||b.reboundLeft||b.reflectedPea&&b.x>=12||b.x>70)&&b.x<1480",
      "(b.reboundLeft||b.reflectedPea&&b.x>=12||b.x>70)&&b.x<1480"
    ],
    [
      "plant.cover=Math.max(0,plant.cover-windDamage(s,z.row,c,classicIncoming(s,hit)));",
      "plant.cover=Math.max(0,plant.cover-classicIncoming(s,hit));"
    ],
    [
      "if(!windInvincible(s,z.row,c)&&generalConversion(z,plant,spec)){plant.hp=0;",
      "if(generalConversion(z,plant,spec)){plant.hp=0;"
    ],
    [
      "p.absorbedShots=(p.absorbedShots||0)+1;p.hp-=windDamage(s,row,col,200);",
      "p.absorbedShots=(p.absorbedShots||0)+1;p.hp-=200;"
    ]
  ],
  "src/classic.js": [
    [
      "hp:3000,speed:13,attack:400,period:1.6,garg:true",
      "hp:3000,speed:13,attack:450,period:1.6,garg:true"
    ]
  ],
  "src/save.js": [
    [
      "import {WIND_SUN,WIND_EMPEROR,WIND_PETALS,WAVE_INTERVAL,PETAL_INTERVAL} from './r2-6-wind-sun.js';\nfunction worldPlant(p){",
      "function worldPlant(p){"
    ],
    [
      " if(base.id===WIND_SUN){base.windPetals=integer(p.windPetals,WIND_PETALS,0,WIND_PETALS);base.windRegrow=base.windPetals?0:number(p.windRegrow,10,0,10);base.windShootClock=number(p.windShootClock,0,0,PETAL_INTERVAL);}\n if(base.id===WIND_EMPEROR){base.windRemaining=integer(p.windRemaining,0,0,400);base.windWave=base.windRemaining?(p.windWave===10?10:5):0;base.windClock=number(p.windClock,0,0,WAVE_INTERVAL);base.windGuardLeft=number(p.windGuardLeft,0,0,WAVE_INTERVAL);}\n base.hp=number(p.hp,base.hp,1,base.id==='travel-fire-emperor'?1e8:base.maxHp);",
      " base.hp=number(p.hp,base.hp,1,base.id==='travel-fire-emperor'?1e8:base.maxHp);"
    ],
    [
      "attack:number(z.type==='garg'&&z.attack===450?400:z.attack,spec.attack,0,spec.leader?1e6:1e4),",
      "attack:number(z.attack,spec.attack,0,spec.leader?1e6:1e4),"
    ]
  ],
  "src/render.js": [
    [
      "import {isWindSun} from './r2-6-wind-sun.js';\nimport {drawWindSun,drawWindPetal} from './r2-6-wind-art.js';\nimport {isR2_5SquashArt,drawR2_5SquashPlant} from './r2-5-squash-art.js';",
      "import {isR2_5SquashArt,drawR2_5SquashPlant} from './r2-5-squash-art.js';"
    ],
    [
      "export function paintPlant(c,p,x,y,scale=1,time=0){\n if(isWindSun(p.id)){c.save();c.translate(x,y);c.scale(scale,scale);drawWindSun(c,p,time,prefersReducedMotion);c.restore();return;}\n if(isR2_5SquashArt",
      "export function paintPlant(c,p,x,y,scale=1,time=0){\n if(isR2_5SquashArt"
    ],
    [
      "if(drawWindPetal(c,p,s.t))continue;\n     if(drawR2_3Round(c,p))continue;",
      "if(drawR2_3Round(c,p))continue;"
    ]
  ],
  "src/r88-mystery.js": [
    [
      "import {WIND_EMPEROR} from './r2-6-wind-sun.js';\nimport {SHATTER} from './r2-3-combat.js';",
      "import {SHATTER} from './r2-3-combat.js';"
    ],
    [
      "Object.freeze([MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR,SHATTER,WIND_EMPEROR])",
      "Object.freeze([MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR,SHATTER])"
    ]
  ],
  "src/main.js": [
    [
      "import {WIND_EMPEROR} from './r2-6-wind-sun.js';\nconst MYSTERY_BUTTONS=[[WIND_EMPEROR,'mysteryWindEmperor'],[MYSTERY_KING,",
      "const MYSTERY_BUTTONS=[[MYSTERY_KING,"
    ],
    [
      "'cobcannon','doom-thunder',WIND_EMPEROR,'imitation-solar-emperor'",
      "'cobcannon','doom-thunder','imitation-solar-emperor'"
    ]
  ],
  "index.html": [
    [
      "<button id=\"mysteryShatter\" type=\"button\" hidden>碎冰射手</button><button id=\"mysteryWindEmperor\" type=\"button\" hidden>风皇向日葵</button>",
      "<button id=\"mysteryShatter\" type=\"button\" hidden>碎冰射手</button>"
    ],
    [
      "WEB · 0.3 正式版 · R2-6",
      "WEB · 0.3 正式版 · R2-5"
    ],
    [
      "0.3 · R2-6　阳风葵 · 风皇向日葵",
      "0.3 · R2-5　窝瓜家族27种独立矢量重制 · 冰电融合"
    ]
  ],
  "src/levels.js": [
    [
      "'solar-pea','solar-pea-trio','solar-blover','gravebuster'",
      "'solar-pea','solar-pea-trio','gravebuster'"
    ]
  ],
  "src/art-audit.js": [
    [
      "const dedicated=new Set(['solar-blover','wind-emperor-sun',...R2_2_IDS,",
      "const dedicated=new Set([...R2_2_IDS,"
    ]
  ],
  "src/visual-audit.js": [
    [
      "import {isWindSun} from './r2-6-wind-sun.js';\nimport {isR2_5SquashArt} from './r2-5-squash-art.js';",
      "import {isR2_5SquashArt} from './r2-5-squash-art.js';"
    ],
    [
      "const routeChecks=[[26,isWindSun],[25,isR2_5SquashArt]",
      "const routeChecks=[[25,isR2_5SquashArt]"
    ]
  ],
  "src/zombie-special.js": [
    [
      "import {windProtection,windInvincible} from './r2-6-wind-sun.js';\nexport function applySpecialZombie(s,z,dt,",
      "export function applySpecialZombie(s,z,dt,"
    ],
    [
      "if(s.grid[r][c]&&!windInvincible(s,r,c)&&!protectedByUmbrella(s,r,c,getPlant))",
      "if(s.grid[r][c]&&!protectedByUmbrella(s,r,c,getPlant))"
    ],
    [
      "if(nearby){\n     if(windInvincible(s,z.row,col)){z.x+=BOARD.cw*.3;return true;}\n     if(windProtection(s,z.row,col).scale<1){damagePlantFromSpecial(s,z.row,col,nearby.cover>0?nearby.cover:nearby.hp);plot(s,z,'#b9d69e',8);return true;}\n     if(nearby.id==='fortress-nut')",
      "if(nearby){\n     if(nearby.id==='fortress-nut')"
    ]
  ]
};

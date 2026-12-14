export const R96_CORE_EDITS={
  "src/model.js": [
    [
      "import {MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR}",
      "import {MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR}"
    ],
    [
      "  f('ice-fivepeater','寒冰五线射手',['fivepeater','ice-shroom'],{icon:'ice-pea',hp:300,damage:20,interval:1.5,cooldown:7.5,laneReach:2,freezeHit:10,xcOriginal:true,ultimate:false},'普通融合：五线发射20伤害寒冰豌豆，冻结值同寒冰三线射手。'),\n  f('cherry-fivepeater','樱桃五线射手',['fivepeater','cherry'],{icon:'cherry-pea',hp:300,damage:60,interval:1.5,cooldown:7.5,laneReach:2,xcOriginal:true,ultimate:false},'普通融合：每1.5秒五线发射60伤害樱桃子弹，单发效果同樱桃三线射手。'),\n  f('fivepeater-gatling','五线机枪射手',['fivepeater','gatling-pea'],{icon:'pea',hp:300,damage:20,interval:1.5,cooldown:7.5,laneReach:2,shots:4,r96Gatling:true,xcOriginal:true,ultimate:true},'究极融合：每1.5秒五线各连发4颗20伤害豌豆，中路共20发；边缘只射实际存在的线路。'),\n  f(CHERRY_SPIKE_EMPEROR,'樱桃帝刺',['v6-cherry-spikeweed','cherry'],{icon:'cherry-emperor-spike',hp:380,spike:{damage:35,interval:1},low:true,cooldown:30,mystery:true,xcOriginal:true,ultimate:false,spikeCharge:1000,spikeBlast:{damage:1800,radius:1.48},onDeathExplosion:{damage:1100,radius:1.45}},'神秘植物：每秒刺伤35，累计实际刺伤1000触发1800伤害、1.48格范围樱桃爆炸，不自毁；余量继续累计。'),\n  f('repeater','双发射手'",
      "  f('repeater','双发射手'"
    ],
    [
      "...(spec.spike&&spec.id.startsWith('travel-')?{spikeTimer:0}:{}),...(spec.spikeCharge?{spikeChargeTotal:0}:{})",
      "...(spec.spike&&spec.id.startsWith('travel-')?{spikeTimer:0}:{})"
    ]
  ],
  "src/expansion.js": [
    [
      "{icon:'solar-spike',hp:300,spike:{damage:20,interval:1},sunOnSpike:5,low:true},'每次有效刺伤一个僵尸产生5基础阳光，不再定时产光。'",
      "{icon:'solar-spike',hp:300,spike:{damage:20,interval:1},sun:25,sunInterval:25,low:true},'踩踏伤害与持续产光结合。'"
    ]
  ],
  "src/r88-mystery.js": [
    [
      "export const CHERRY_SPIKE_EMPEROR='cherry-emperor-spike',SPIKE_CHALLENGE_ID='mystery-cherry-emperor-spike';\nexport const MYSTERY_PLANTS=Object.freeze([MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR,CHERRY_SPIKE_EMPEROR]);",
      "export const MYSTERY_PLANTS=Object.freeze([MYSTERY_KING,MYSTERY_QUEEN,CHERRY_EMPEROR]);"
    ],
    [
      "...(done.includes(CHERRY_CHALLENGE_ID)?[CHERRY_EMPEROR]:[]),...(done.includes(SPIKE_CHALLENGE_ID)?[CHERRY_SPIKE_EMPEROR]:[])];",
      "...(done.includes(CHERRY_CHALLENGE_ID)?[CHERRY_EMPEROR]:[])];"
    ]
  ],
  "src/levels.js": [
    [
      "CHERRY_EMPEROR,CHERRY_CHALLENGE_ID,CHERRY_SPIKE_EMPEROR,SPIKE_CHALLENGE_ID} from './r88-mystery.js';",
      "CHERRY_EMPEROR,CHERRY_CHALLENGE_ID} from './r88-mystery.js';"
    ],
    [
      "export const SPIKE_MYSTERY_CHALLENGE=Object.freeze({...day,id:SPIKE_CHALLENGE_ID,number:3,name:'神秘挑战 · 樱桃帝刺',mystery:true,tutorial:false,initialSun:3500,flags:3,spawnCount:72,spawnInterval:5,required:Object.freeze([CHERRY_SPIKE_EMPEROR,'v6-cherry-spikeweed']),deckIds:Object.freeze([CHERRY_SPIKE_EMPEROR,'v6-cherry-spikeweed','spikeweed','cherry','solar-spike','sun','wall','fivepeater']),enemies:Object.freeze(['normal','cone','bucket','football','dancer','zomboni','garg','bucket']),flagTraits:Object.freeze([]),reward:'mystery-cherry-spike'});\nexport const ALL_TRAVEL_LEVELS=Object.freeze([...TRAVEL_LEVELS,MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE,SPIKE_MYSTERY_CHALLENGE]);",
      "export const ALL_TRAVEL_LEVELS=Object.freeze([...TRAVEL_LEVELS,MYSTERY_CHALLENGE,CHERRY_MYSTERY_CHALLENGE]);"
    ],
    [
      "'threepeater','fivepeater','ice-fivepeater','cherry-fivepeater','fivepeater-gatling','solar-spike','v6-cherry-spikeweed','spikeweed','scaredy'",
      "'threepeater','fivepeater','scaredy'"
    ],
    [
      "export function battleLevel(s){if(s?.sandbox)return s.sandbox.level;return s?.mode===",
      "export function battleLevel(s){return s?.mode==="
    ],
    [
      "export function travelCardCooldown(s,seconds){if(s?.sandbox?.kind==='lab')return 0;const base=s?.mode==='travel'&&(!s.classic||survivalHas(s,'全息制冷'))?seconds/2:seconds;return s?.mode==='travel'&&survivalHas(s,'冷却革命')?base/2:base;}",
      "export function travelCardCooldown(s,seconds){return s?.mode==='travel'&&(!s.classic||survivalHas(s,'全息制冷'))?seconds/2:seconds;}"
    ],
    [
      "id==='mystery-cherry-spike'?'神秘卡槽（樱桃帝刺）':id==='mystery-cherry-emperor'?'神秘卡槽（樱桃帝瓜）':",
      "id==='mystery-cherry-emperor'?'神秘卡槽（樱桃帝瓜）':"
    ]
  ],
  "src/classic-travel.js": [
    [
      "'高能射线','临时补种','双重收获','越战越勇','植物回收','融合治疗','冷却革命','极限挑战']);",
      "'高能射线','临时补种']);"
    ],
    [
      "export function survivalScore(s,z){const cfg=classicConfig(s.levelId);if(!s.classic||!z)return;\n if(survivalHas(s,'极限挑战')){z.r96KillReward=2*(cfg.spawnScore?cfg.spawnScore*Math.min(1.5,z.maxHp/20000):1);return;}\n if(cfg.spawnScore)s.classic.points=Math.round((s.classic.points+cfg.spawnScore*Math.min(1.5,z.maxHp/10000))*10000)/10000;}",
      "export function survivalScore(s,z){const cfg=classicConfig(s.levelId);if(s.classic&&z&&cfg.spawnScore)s.classic.points=Math.round((s.classic.points+cfg.spawnScore*Math.min(1.5,z.maxHp/10000))*10000)/10000;}"
    ]
  ],
  "src/save.js": [
    [
      "(isClusterGun(base.id)||denseTravel(base.id)||getPlant(base.id)?.r96Gatling)?integer(p.burstRemaining",
      "(isClusterGun(base.id)||denseTravel(base.id))?integer(p.burstRemaining"
    ],
    [
      " if(!s||s.sandbox||!['endless','adventure','travel'].includes(s.mode))throw new Error('无效的战场状态（实验室与自定义关卡不写入正式存档）');",
      " if(!s||!['endless','adventure','travel'].includes(s.mode))throw new Error('无效的战场状态');"
    ],
    [
      "  ...(s.classic?{classic:s.classic}:{}),\n  ...(s.r96Stats?{r96Stats:s.r96Stats,r96Seq:s.r96Seq||0}:{}),",
      "  ...(s.classic?{classic:s.classic}:{}),"
    ],
    [
      " if(raw.r96Stats&&typeof raw.r96Stats==='object'){s.r96Stats=Object.fromEntries(Object.entries(raw.r96Stats).filter(([id,v])=>/^\\d+$/.test(id)&&v&&getPlant(v.plantId)).slice(0,10000).map(([id,v])=>[id,{plantId:v.plantId,damage:number(v.damage,0,0,1e12),kills:integer(v.kills,0,0,1e9),sun:number(v.sun,0,0,1e12)}]));s.r96Seq=Math.max(integer(raw.r96Seq,0,0,1e9),...Object.keys(s.r96Stats).map(Number));}\n s.phase=raw.phase==='lost'?",
      " s.phase=raw.phase==='lost'?"
    ],
    [
      " if(Number.isInteger(p.r96Id)&&p.r96Id>0)base.r96Id=p.r96Id;\n if(getPlant(base.id)?.scaredy)",
      " if(getPlant(base.id)?.scaredy)"
    ]
  ]
};

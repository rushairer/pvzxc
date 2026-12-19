// R2-67 高价融合：更强的融合植物。
// 高价融合植物按配方携带额外阳光消耗（fusionSunCost）；西南菇为 0。
// 机制标签用于开放更多配方，不影响普通融合的既有扣费。
export const SOUTHWEST_SHROOM='southwest-shroom';
export const SOUTHWEST_HOLY_SHROOM='southwest-holy-shroom';
export const HONGBO_SHROOM='hongbo-shroom';
export const GOLD_SHIELD='gold-shield';
export const DAZZLE_SHROOM='dazzle-shroom';

// 西南系列植物，用于炫炫菇「恢复满所有西南植物血量」。
export const SOUTHWEST_FAMILY=Object.freeze([
  SOUTHWEST_SHROOM,SOUTHWEST_HOLY_SHROOM,HONGBO_SHROOM,DAZZLE_SHROOM
]);
export const isSouthwest=id=>SOUTHWEST_FAMILY.includes(id);
// 樱桃植物判定：id 或 icon 含 cherry（樱桃炸弹/射手/坚果等全系）。
export const isCherry=spec=>!!spec&&(/cherry/.test(String(spec.id||''))||/cherry/.test(String(spec.icon||'')));
// 高价融合的额外阳光消耗；非高价融合恒为 0。西南菇为 0。
export const premiumExtraSun=candidate=>candidate&&candidate.highCostFusion?(candidate.fusionSunCost||0):0;

// 每个新植物都通过高价融合标签开放（西南菇额外 0；其余为 0，留给配方扩展）。
const premium=(id,name,inputs,data,desc)=>Object.freeze({
  id,name,icon:data.icon||id,inputs:Object.freeze(inputs.slice()),
  highCostFusion:true,fusionSunCost:0,ultimate:true,xcOriginal:true,
  ...data,desc
});

export const PREMIUM_RECIPES=Object.freeze([
  // 西南菇：毁灭菇 + 火爆辣椒，高价融合额外 0 阳光，究极。
  // 接触引爆：复用 mine 判定（arm 0 武装后接触 43px 内僵尸），
  // 爆炸不留坑（不设 instant.crater），并附带整行辣椒火焰（mineRowFire）。
  // 有序配方：火爆辣椒为底座再放毁灭菇。无序 doom+jalapeno 已被旧「毁灭辣椒」占用，
  // 采用 jalapeno>doom 方向，使两个方向各有归属、旧配方仍可正向解析。
  premium(SOUTHWEST_SHROOM,'西南菇',['jalapeno','doom'],{
    icon:'southwest-shroom',hp:300,cooldown:50,ordered:true,
    mine:{arm:0,damage:1800,radius:3.7},mineRowFire:true
  },'高价融合究极：火爆辣椒＋毁灭菇（有序融合），额外消耗 0 阳光。武装后碰到僵尸即引爆，造成毁灭菇1800伤害、3.7格范围爆炸，不留坑洞；同时引爆整行火爆辣椒火焰。'),
  // 西南神圣菇：西南菇 + 西南菇，普通融合，究极。点击爆炸；全场 2 次辣椒伤害。
  premium(SOUTHWEST_HOLY_SHROOM,'西南神圣菇',[SOUTHWEST_SHROOM,SOUTHWEST_SHROOM],{
    icon:'southwest-holy-shroom',hp:300,cooldown:50,
    premiumClick:'holyFieldFire',holyFieldFireRounds:2,
    premiumBlast:{damage:1800,radius:3.7}
  },'普通融合究极：西南菇＋西南菇。点击引爆，对全场每一排各造成 2 次火爆辣椒伤害，自身不留坑爆炸。'),
  // 宏波菇：西南神圣菇 + 樱桃炸弹，普通融合，究极。点击爆炸；
  // 恢复满所有樱桃植物血量；所有植物回复 100 韧性。
  premium(HONGBO_SHROOM,'宏波菇',[SOUTHWEST_HOLY_SHROOM,'cherry'],{
    icon:'hongbo-shroom',hp:300,cooldown:50,
    premiumClick:'cherryHeal',healCherryFull:true,healAllToughness:100,
    premiumBlast:{damage:1800,radius:3.7}
  },'普通融合究极：西南神圣菇＋樱桃炸弹。点击引爆，恢复满所有樱桃植物血量，并让全场所有植物回复 100 韧性。'),
  // 炫炫菇：西南神圣菇 + 金盾，普通融合，究极。点击爆炸；
  // 恢复满所有西南植物血量；所有植物触发一次自己的功能，不消耗任何东西。
  premium(DAZZLE_SHROOM,'炫炫菇',[SOUTHWEST_HOLY_SHROOM,GOLD_SHIELD],{
    icon:'dazzle-shroom',hp:300,cooldown:50,
    premiumClick:'dazzleTrigger',healSouthwestFull:true,triggerAllOnce:true,
    premiumBlast:{damage:1800,radius:3.7}
  },'普通融合究极：西南神圣菇＋金盾。点击引爆，恢复满所有西南植物血量，并让全场所有植物各自触发一次自身功能（产阳光、发子弹、投西瓜、地雷爆炸、阳光帝果保龄球等），不消耗血量、阳光、冷却或充能。')
]);

// 金盾：临时护盾 + 金盏花 → 纯挡伤害的临时植物。独立注册，不进入
// RECIPES / TEMP_PLANTS / TEMP_RECIPES / TEMP_SLOT_IDS，避免破坏「基础卡＋临时弹夹」体系。
export const GOLD_SHIELD_SPEC=Object.freeze({
  id:GOLD_SHIELD,name:'金盾',icon:GOLD_SHIELD,inputs:Object.freeze(['temp-shield','marigold']),
  hp:10000,cost:0,cooldown:5,temporaryPlant:true,ultimate:false,xcOriginal:true,pureShield:true,
  desc:'临时融合植物：临时护盾＋金盏花。10000 韧性，无其他效果，纯挡伤害。'
});

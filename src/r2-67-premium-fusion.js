// R2-67 高价融合：更强的融合植物。
// 只有带 highCostFusion 的配方进入高价分表；开启高价融合时只解析高价配方，
// 顺序无关、绝不回落成普通植物，也不允许合成任何非高价植物。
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
// 高价融合的额外阳光消耗；非高价融合恒为 0。
export const premiumExtraSun=candidate=>candidate&&candidate.highCostFusion?(candidate.fusionSunCost||0):0;

// 四株究极植物共用基础规格；只有 premium() 会打上高价融合标签。
const fusion=(id,name,inputs,data,desc)=>Object.freeze({
  id,name,icon:data.icon||id,inputs:Object.freeze(inputs.slice()),
  ultimate:true,xcOriginal:true,...data,desc
});
const premium=(id,name,inputs,data,desc)=>fusion(id,name,inputs,{
  highCostFusion:true,fusionSunCost:0,...data
},desc);

export const PREMIUM_RECIPES=Object.freeze([
  // 西南菇：毁灭菇 + 火爆辣椒，高价融合额外 0 阳光，究极。
  // 接触引爆：复用 mine 判定（arm 0 武装后接触 43px 内僵尸），
  // 爆炸不留坑（不设 instant.crater），并附带整行辣椒火焰（mineRowFire）。
  // 高价融合配方与正常配方分表注册，顺序无关：开启高价融合时两个方向
  // 都只能得到西南菇，不会回落成普通「毁灭辣椒」；关闭时才回到普通配方。
  premium(SOUTHWEST_SHROOM,'西南菇',['jalapeno','doom'],{
    icon:'southwest-shroom',hp:300,cooldown:50,
    mine:{arm:0,damage:1800,radius:3.7},mineRowFire:true
  },'高价融合究极：火爆辣椒＋毁灭菇，额外消耗 0 阳光。开启高价融合后不分先后顺序，只合成高价植物；关闭高价融合时这两种材料仍是普通「毁灭辣椒」。武装后碰到僵尸即引爆，造成毁灭菇1800伤害、3.7格范围爆炸，不留坑洞；同时引爆整行火爆辣椒火焰。'),
  // 宏波菇：西南菇 + 樱桃炸弹，普通融合，究极。点击爆炸；全场 1 次辣椒伤害；
  // 恢复满所有樱桃植物血量；所有植物回复 100 韧性。
  fusion(HONGBO_SHROOM,'宏波菇',[SOUTHWEST_SHROOM,'cherry'],{
    icon:'hongbo-shroom',hp:300,cooldown:50,
    premiumClick:'cherryHeal',holyFieldFireRounds:1,healCherryFull:true,healAllToughness:100,
    premiumBlast:{damage:1800,radius:3.7}
  },'普通融合究极：西南菇＋樱桃炸弹。点击引爆，对全场每一排各造成 1 次火爆辣椒伤害；恢复满所有樱桃植物血量，并让全场所有植物回复 100 韧性。'),
  // 炫炫菇：西南菇 + 金盾，普通融合，究极。点击爆炸；全场 1 次辣椒伤害；
  // 恢复满所有西南植物血量；所有植物触发一次自己的功能，不消耗任何东西。
  fusion(DAZZLE_SHROOM,'炫炫菇',[SOUTHWEST_SHROOM,GOLD_SHIELD],{
    icon:'dazzle-shroom',hp:300,cooldown:50,
    premiumClick:'dazzleTrigger',holyFieldFireRounds:1,healSouthwestFull:true,triggerAllOnce:true,
    premiumBlast:{damage:1800,radius:3.7}
  },'普通融合究极：西南菇＋金盾。点击引爆，对全场每一排各造成 1 次火爆辣椒伤害；恢复满所有西南植物血量，并让全场所有植物各自触发一次自身功能（产阳光、发子弹、投西瓜、地雷爆炸、阳光帝果保龄球等），不消耗血量、阳光、冷却或充能。'),
  // 西南神圣菇：宏波菇 + 炫炫菇，普通融合，究极。点击爆炸；全场 3 次辣椒伤害。
  fusion(SOUTHWEST_HOLY_SHROOM,'西南神圣菇',[HONGBO_SHROOM,DAZZLE_SHROOM],{
    icon:'southwest-holy-shroom',hp:300,cooldown:50,
    premiumClick:'holyFieldFire',holyFieldFireRounds:3,
    premiumBlast:{damage:1800,radius:3.7}
  },'普通融合究极：宏波菇＋炫炫菇。点击引爆，对全场每一排各造成 3 次火爆辣椒伤害，自身不留坑爆炸。')
]);

import {NUCLEAR_NUT} from './r84-originals.js';
import {ALL_TRAVEL_SUBTYPES,subtypeRecipe,canUseSubtype} from './r52-data.js';
// Travel adventure migration. Community metadata, not a verified 4.2 wave table.
import {R31_VARIANTS,R31_REWARDS,r31Recipe} from './travel-r31.js';
import {R30_VARIANTS,R30_REWARDS,r30Recipe} from './travel-r30.js';
import {R29_VARIANTS,R29_REWARDS,r29Recipe} from './travel-r29.js';
export const TRAVEL_VARIANTS=Object.freeze([...R29_VARIANTS,...R30_VARIANTS,...R31_VARIANTS,...ALL_TRAVEL_SUBTYPES,
 {id:'travel-solar-emperor',name:'阳光帝果',icon:'sun-wall',inputs:['solar-nut','wall'],hp:4000,cost:150,cooldown:50,travelOnly:true,desc:'受击固定50韧性并产15阳光；点击消耗500阳光回血并召唤巨型阳光坚果。'},
 {id:'travel-gatling-puff',name:'机枪小喷菇',icon:'puff-pea',inputs:['puff','gatling-pea'],ordered:true,hp:300,cost:100,cooldown:50,damage:20,shots:4,interval:2.25,low:true,spore:true,gloveClass:'dense',desc:'每2.25秒每株四连发；可密植。直卡费用暂用100。'},
 {id:'travel-frost-gatling',name:'寒冰机枪小喷菇',icon:'puff-ice',inputs:['travel-gatling-puff','ice-shroom'],ordered:true,hp:300,cost:125,cooldown:50,damage:20,shots:4,interval:1.5,pierce:true,freezeHit:5,low:true,spore:true,gloveClass:'dense',travelOnly:true,desc:'四连发冰锥，最多命中3名敌人，叠加5冻结值；冻结目标4倍伤害。直卡费用125暂定。'},
 {id:'travel-calamity',name:'幻灭菇',icon:'hypno',inputs:['doom-hypno','doom'],hp:300,cost:325,cooldown:90,travelOnly:true,instant:{kind:'calamity',delay:1,damage:3600,radius:3.7,crater:180},desc:'毁灭爆炸并诅咒敌人，符合血量条件则魅惑；死亡连锁爆炸。召唤池与范围为预览。'},
 {id:'travel-ash-three',name:'灰烬三线射手',icon:'charred-three',inputs:['charred-three','jalapeno'],hp:300,cost:400,cooldown:50,travelOnly:true,desc:'浴火三线射手的融合中间态。'},
 {id:'travel-ice-rock',name:'寒冰地刺王',icon:'spikerock',inputs:['spikerock','ice-shroom'],ordered:true,hp:450,cost:300,cooldown:50,low:true,spike:{damage:40,interval:1},desc:'地刺王+寒冰菇；每秒40伤害，累加5冻结值，扎胎消耗50韧性。'},
 {id:'travel-fire-rock',name:'火焰地刺王',icon:'spikerock',inputs:['spikerock','jalapeno'],ordered:true,hp:450,cost:350,cooldown:50,low:true,spike:{damage:80,interval:1},desc:'地刺王+火爆辣椒；每秒80伤害，燃烧效果为红温近似，扎胎消耗50韧性。'},
 {id:'travel-steel-rock',name:'玄钢地刺王',icon:'spikerock',inputs:['travel-ice-rock','travel-fire-rock'],hp:8000,cost:650,cooldown:50,low:true,travelOnly:true,spike:{damage:600,interval:1},desc:'冰火地刺王融合；每秒600伤害，每15秒回复500，扎胎消耗50。'},
 {id:'travel-cat-squash',name:'猫瓜',icon:'squash',hp:300,cost:125,cooldown:30,travelOnly:true,squash:{damage:1800,range:1,radius:.37},desc:'压扁附近僵尸；返还卡牌机制待迁移。'},
 {id:'travel-magic-cattail',name:'魔法猫尾草',icon:'cattail',inputs:['cattail','travel-cat-squash'],hp:300,cost:250,cooldown:50,travelOnly:true,homing:true,antiAir:true,damage:160,shots:2,interval:1.5,desc:'陆地植物，全场追踪，击杀召唤浮游炮；预览受同时浮游炮上限限制。'},
 {id:'travel-phoenix',name:'浴火三线射手',icon:'fire-pea',inputs:['travel-ash-three','jalapeno'],hp:300,cost:650,cooldown:90,travelOnly:true,damage:160,interval:1.5,triple:true,pierce:true,burn:4,onPlantRowFire:true,deathRowFire:true,desc:'三行160伤害火弹、最多贯穿3个目标，种植与死亡触发全场火爆辣椒。旅行6双旗解锁红温增伤与无限穿透爆炸；其他伤害路径及亚种待完善。'},
 {id:'travel-magnetic-pumpkin',name:'磁性南瓜',icon:'pumpkin',inputs:['pumpkin','magnet'],ordered:true,hp:4000,cost:225,cooldown:30,pumpkin:true,desc:'磁力辐射每6秒结算；磁力连接、目标移速与水路倍率。'},
 {id:'travel-omni-pumpkin',name:'多功能南瓜',icon:'pumpkin',inputs:['travel-magnetic-pumpkin','magnet'],ordered:true,hp:8000,cost:325,cooldown:50,pumpkin:true,travelOnly:true,desc:'磁性外壳，免疫玩偶匣爆炸、爆炸樱桃减伤、令矿工提前出土；铁器交互待迁移。'},
 {id:'travel-cabbage-umbrella',name:'卷心菜保护伞',icon:'umbrella',inputs:['umbrella','cabbage'],hp:1000,cost:200,cooldown:15,umbrella:true,desc:'承接前方投手弹道，伤害增加75%；近身击退。直卡费用暂定。'},
 {id:'travel-super-umbrella',name:'超级保护伞',icon:'umbrella',hp:4000,cost:275,cooldown:30,umbrella:true,garlic:true,desc:'主动大招消耗3000金钱，击退、回血及残血处决；雕像及融合前置待迁移。'},
 {id:'travel-emerald-umbrella',name:'绿宝石伞',icon:'umbrella',inputs:['travel-super-umbrella','travel-cabbage-umbrella'],hp:4000,cost:475,cooldown:90,umbrella:true,garlic:true,travelOnly:true,desc:'投掷弹射增伤100%，第一旗增至300%；第二旗靠近自动大招。雕像与红宝石伞待迁移。'},
 {id:'travel-oblivion',name:'究极忧郁菇',icon:'gloom',hp:300,cost:525,cooldown:90,travelOnly:true,gloom:{damage:400,interval:1.9,range:2.96},freezeAura:5,desc:'第9关初始专用；仅实现四次基础烟雾合计伤害，八向扩散与亡语待迁移。'},
 {id:'travel-solar-god',name:'究极太阳神卷心菜',icon:'cabbage',hp:300,cost:0,cooldown:90,travelOnly:true,damage:300,shots:5,interval:2,lob:true,desc:'第10关初始专用；五发投掷，召唤小太阳及连携待迁移。'},
]);
export const TRAVEL_RECIPE_IDS=Object.freeze([NUCLEAR_NUT,'doom-gatling','travel-solar-emperor','travel-frost-gatling','hypno-emperor','travel-calamity','travel-phoenix','travel-steel-rock','travel-magic-cattail','travel-omni-pumpkin','travel-emerald-umbrella',...R29_REWARDS,...R30_REWARDS,...R31_REWARDS]);
const aliases={'sun-emperor-nut':'travel-solar-emperor','frost-gatling-puff':'travel-frost-gatling','steel-spikerock':'travel-steel-rock','pumpkin-magnet':'travel-magnetic-pumpkin'};
export function travelRecipeId(a,b){
 const next=subtypeRecipe(a,b)||r31Recipe(a,b)||r30Recipe(a,b)||r29Recipe(a,b);if(next)return next;
 if(a==='pumpkin'&&b==='magnet')return 'travel-magnetic-pumpkin';
 if(a==='travel-magnetic-pumpkin'&&b==='magnet')return 'travel-omni-pumpkin';
 if((a==='umbrella'&&b==='cabbage')||(b==='umbrella'&&a==='cabbage'))return 'travel-cabbage-umbrella';
 if((a==='travel-super-umbrella'&&b==='travel-cabbage-umbrella')||(b==='travel-super-umbrella'&&a==='travel-cabbage-umbrella'))return 'travel-emerald-umbrella';
 if((a==='solar-nut'&&b==='wall')||(b==='solar-nut'&&a==='wall'))return 'travel-solar-emperor';
 if(a==='puff'&&b==='gatling-pea')return 'travel-gatling-puff';
 if((a==='travel-gatling-puff'&&b==='ice-shroom')||(a==='puff'&&['ice-gatling','v10-ice-gatling'].includes(b)))return 'travel-frost-gatling';
 if((a==='doom-hypno'&&b==='doom')||(b==='doom-hypno'&&a==='doom'))return 'travel-calamity';
 if((a==='charred-three'&&b==='jalapeno')||(b==='charred-three'&&a==='jalapeno'))return 'travel-ash-three';
 if((a==='travel-ash-three'&&b==='jalapeno')||(b==='travel-ash-three'&&a==='jalapeno'))return 'travel-phoenix';
 if(a==='spikerock'||a==='spikerock-upgrade'){if(b==='ice-shroom')return 'travel-ice-rock';if(b==='jalapeno')return 'travel-fire-rock';}
 if((a==='travel-ice-rock'&&b==='travel-fire-rock')||(a==='travel-fire-rock'&&b==='travel-ice-rock'))return 'travel-steel-rock';
 if((a==='cattail'&&b==='travel-cat-squash')||(b==='cattail'&&a==='travel-cat-squash'))return 'travel-magic-cattail';
 return null;
}
export function travelAllows(s,id,forFusion=false){if(s.mode==='travel'&&!canUseSubtype(s,id))return false;if(s.mode!=='travel')return !TRAVEL_VARIANTS.some(p=>p.id===id);if(aliases[id]||['travel-oblivion','travel-solar-god','travel-turret'].includes(id))return false;return !TRAVEL_RECIPE_IDS.includes(id)||!!s.travelUnlocks?.includes(id)||(!forFusion&&!!s.travelRetainedCards?.includes(id));}
export const denseTravel=id=>id==='travel-gatling-puff'||id==='travel-frost-gatling'||id==='travel-iron-puff'||id==='travel-sun-gatling';
export function emperorCost(s){return s.levelId==='travel-2'&&s.flags>=1?200:500;}
export function emperorDamage(s){return s.levelId==='travel-2'&&s.flags>=2?10:50;}
export function frostTravelFlags(s){return s.levelId==='travel-3'?s.flags:0;}
export const travelRock=id=>['travel-ice-rock','travel-fire-rock','travel-steel-rock'].includes(id);
export const steelDamage=(s,amount)=>s.levelId==='travel-7'&&s.flags>=1?amount*5:amount;
export const steelIncoming=(s,amount)=>s.levelId==='travel-7'&&s.flags>=2?amount*.05:amount;
export const magicDamage=(s,drone=false)=>160*(s.levelId==='travel-8'?(drone&&s.flags>=1?3:!drone&&s.flags>=2?5:1):1);

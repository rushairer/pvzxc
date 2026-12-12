import {R55_SUBTYPES,r55Recipe} from './r55-subtypes.js';
// User-approved XC original. Keep this separate from the original Fusion catalog.
export const XC_NUT='cherry-nut-shooter';
export const XC_RECIPES=Object.freeze([['cherry-nut','pea'],['cherry-shooter','wall'],['pea-nut','cherry']].map(Object.freeze));
export const R52_SUBTYPES=Object.freeze([
 {id:'travel-nuclear-squash',name:'核爆窝瓜',icon:'squash',inputs:['travel-nuclear-cherry','squash'],ordered:true,hp:300,cost:425,cooldown:90,travelOnly:true,subtype:true,requiresTrait:'链式反应',desc:'3600碾压，落地核爆并释放36枚核能弹，辐射初始7秒，每待机1秒衰减0.25秒；核能射线延长3秒。'},
 {id:'travel-fire-emperor',name:'火焰帝果',icon:'sun-wall',inputs:['travel-solar-emperor','jalapeno'],ordered:true,hp:4000,cost:150,cooldown:50,travelOnly:true,subtype:true,requiresTrait:'无关痛痒',desc:'4000基础韧性，火爆辣椒回复3000；受伤可耗15阳光免伤并回血50，啃咬反伤20及红温；点击耗血蓄力，1秒后发射巨型火焰坚果。'},
 {id:'travel-ice-pharos',name:'寒晶仙萤伞',icon:'umbrella',inputs:['travel-pharos','ice-shroom'],ordered:true,hp:1000,cost:275,cooldown:50,umbrella:true,lantern:true,travelOnly:true,subtype:true,requiresTrait:'量子护盾',desc:'上下相邻三行追踪冰刺，80/0.5秒；散射最多6目标，40能量转聚焦单目标6倍伤害，每轮耗2能量。量子护盾增伤，高能射线聚焦冻结。'}
]);
export const ALL_TRAVEL_SUBTYPES=Object.freeze([...R52_SUBTYPES,...R55_SUBTYPES]);
export const TRAVEL_SUBTYPE_IDS=Object.freeze(ALL_TRAVEL_SUBTYPES.map(p=>p.id));
// Menu order follows the current community directory, but historic save IDs do
// not change. Existing wave data/traits still use those historical IDs.
export const TRAVEL_ORDER=Object.freeze([
 [1,'毁灭菇机枪射手'],[3,'寒冰机枪小喷菇'],[16,'核爆樱桃'],[2,'阳光帝果'],[8,'魔法猫尾草'],[4,'魅帝菇'],[17,'窝油帝刺'],[6,'浴火三线射手'],[7,'玄钢地刺王'],[9,'多功能南瓜'],[13,'流光仙萤伞'],[14,'铁豆小队'],[5,'幻灭菇'],[15,'磁力菇王'],[12,'太阳能花盆'],[10,'绿宝石伞'],[11,'摇钱三线树桩'],[18,'死神大嘴花'],[19,'烈焰竹龙']].map(([id,name],i)=>Object.freeze({id:'travel-'+id,name,number:i+1})));
export const TRAVEL_TARGETS=Object.freeze(['doom-gatling','travel-frost-gatling','travel-nuclear-cherry','travel-solar-emperor','travel-magic-cattail','hypno-emperor','travel-cornveyor','travel-phoenix','travel-steel-rock','travel-omni-pumpkin','travel-pharos','travel-iron-team','travel-calamity','travel-magnet-king','travel-solar-pot','travel-emerald-umbrella','travel-money-torch','travel-grim-chomper','travel-dragon']);
export const travelTarget=id=>TRAVEL_TARGETS[TRAVEL_ORDER.findIndex(l=>l.id===id)]||null;
export const TRAVEL_ORDER_SOURCE='https://wiki.biligame.com/pvzrh/旅行关卡';
export function travelDisplay(id){return TRAVEL_ORDER.find(l=>l.id===id)||null;}
export function travelTitle(level){const d=travelDisplay(level?.id);return d?'旅行冒险 '+d.number+'. '+d.name+'（迁移预览）':level?.name||'旅行冒险';}
export function subtypeRecipe(a,b){return r55Recipe(a,b)||R52_SUBTYPES.find(p=>p.inputs[0]===a&&p.inputs[1]===b)?.id||({'travel-nuclear-squash>cherry':'travel-nuclear-cherry','travel-fire-emperor>sun':'travel-solar-emperor','travel-ice-pharos>plantern':'travel-pharos'}[a+'>'+b])||null;}
export function r52HasTrait(s,name){if(s.mode!=='travel')return false;if(s.classic)return s.classic.traits.includes(name);const flags=s.flags||0;return ({'链式反应':['travel-16',2],'核能射线':['travel-16',1],'无关痛痒':['travel-2',1],'妙手回春':['travel-2',2],'量子护盾':['travel-13',1],'高能射线':['travel-13',2],'可控核聚变':['travel-5',1]})[name]?.[0]===s.levelId&&flags>=({'链式反应':2,'核能射线':1,'无关痛痒':1,'妙手回春':2,'量子护盾':1,'高能射线':2,'可控核聚变':1}[name]||Infinity);}
export function canUseSubtype(s,id){const spec=ALL_TRAVEL_SUBTYPES.find(p=>p.id===id);return !spec||!!s.r55Direct?.includes(id)||r55HasTrait(s,spec.requiresTrait);}
export function adventureOriginalDeck(level,enabled=false){const ids=level.deckIds.slice();if(!enabled)return ids;if(ids.includes(XC_NUT))return ids;if(ids.length>=10){const i=ids.findLastIndex(id=>!['sun','pea','wall','cherry','lilypad','flowerpot','gravebuster'].includes(id));if(i>=0)ids.splice(i,1,XC_NUT);}else ids.push(XC_NUT);return ids;}

function r55TrialTrait(s,name){if(s.mode!=='travel'||s.classic)return false;const map={'冻彻心扉':['travel-3',2],'撒豆成兵':['travel-4',1],'百步穿杨':['travel-6',2],'尸愁之路':['travel-7',1],'百炼成钢':['travel-7',2],'人工智能':['travel-10',2],'电磁涡轮':['travel-15',1],'万磁王':['travel-15',2]};const t=map[name];return !!t&&s.levelId===t[0]&&s.flags>=t[1];}
export const r55HasTrait=(s,name)=>r52HasTrait(s,name)||r55TrialTrait(s,name);

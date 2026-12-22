import {R82_PLANTS} from './r82-giants.js';
import {R84_IDS} from './r84-originals.js';
import {PVZ2_SEEDS,PVZ2_IDS} from './r53-plants.js';
import {XC_NUT,R52_SUBTYPES} from './r52-data.js';
import {R51_REFERENCE} from './r51-art.js';
import {R48_REFERENCE} from './r48-art.js';
import {R47_REFERENCE} from './r47-art.js';
import {R46_REFERENCE} from './r46-art.js';
import {R45_REFERENCE} from './r45-art.js';
import {R44_REFERENCE} from './r44-art.js';
import {SEEDS,ADVENTURE_SEEDS,RECIPES} from './model.js';
import {PLANT_ATLAS_IDS,STARTER_ART_IDS} from './plant-sprites.js';
import {REFERENCE_FUSION_IDS} from './reference-fusion-art.js';
import {FUSION_SPRITE_IDS} from './fusion-sprites.js';
import {FUSION_V8_SPRITE_IDS} from './fusion-sprites8.js';
import {FUSION_V9_SPRITE_IDS} from './fusion-sprites9.js';
import {FUSION_V10_SPRITE_IDS} from './fusion-sprites10.js';
import {R13_ART_IDS} from './plant-art-r13.js';
import {R110_ART_IDS} from './r2-110-sniper-art.js';
import {R14_ART_IDS,R14_REFERENCE} from './plant-art-r14.js';
import {R15_IDS,R15_REFERENCE} from './plant-art-r15.js';
import {R19_REFERENCE,R20_REFERENCE} from './plant-art-r19.js';
import {R2_2_IDS} from './r2-2-classic-art.js';
import {R2_3_IDS} from './r2-3-art.js';
import {R2_11_IDS} from './r2-11-full-line-art.js';
import {R2_19_PUFF_IDS} from './r2-19-puff-art.js';
import {R2_42_IDS} from './r2-42-art.js';
const current=new Set([...R2_42_IDS,...R2_3_IDS,...R15_IDS,...PVZ2_IDS,...R2_11_IDS]);
const previous=new Set([...STARTER_ART_IDS,...R13_ART_IDS,...R14_ART_IDS,'solar-pea','pea-nut']);
import {R2_17_MELON_IDS} from './r2-17-melon-art.js';
import {R2_18_GARLIC_IDS} from './r2-18-garlic-art.js';
const dedicated=new Set([...R2_19_PUFF_IDS,...R2_18_GARLIC_IDS,...R2_17_MELON_IDS,'squash-kelp','spicy-kelp','doom-kelp','solar-blover','wind-emperor-sun',...R2_2_IDS,'ice-fivepeater','cherry-fivepeater','fivepeater-gatling','cherry-emperor-spike','fivepeater','cherry-emperor-squash','triple-sun','scaredy-king','scaredy-queen','xc-cherry-chomp-nut',...R84_IDS,...R82_PLANTS.map(p=>p.id),XC_NUT,'imitation-solar-emperor','solar-pea-trio','second-cherry','third-cherry','fourth-cherry','fifth-cherry','blastlight-chomper','solar-cherry-nut','blastlight-nut-shooter','xc-ultimate-cherry','xc-ultimate-cherry-gatling','xc-final-cherry','xc-final-cherry-gatling','xc-end-cherry','xc-end-cherry-gatling','cherry-split',...R110_ART_IDS,...REFERENCE_FUSION_IDS,...FUSION_SPRITE_IDS,...FUSION_V8_SPRITE_IDS,...FUSION_V9_SPRITE_IDS,...FUSION_V10_SPRITE_IDS,...R110_ART_IDS]);
const base=new Set(PLANT_ATLAS_IDS);
export const ART_ROSTER=Object.freeze([...SEEDS,...ADVENTURE_SEEDS,...PVZ2_SEEDS,...RECIPES,...R82_PLANTS]);
export function artStatus(id){
 if(current.has(id))return 'redrawn';
 if(previous.has(id)||dedicated.has(id))return 'dedicated';
 if(base.has(id))return 'base';
 return 'fallback';
}
export function artCounts(){const counts={redrawn:0,dedicated:0,base:0,fallback:0};for(const p of ART_ROSTER)counts[artStatus(p.id)]++;return counts;}

const starterReference=Object.fromEntries(STARTER_ART_IDS.map((id,i)=>[id,{url:'https://wiki.biligame.com/pvzrh/'+['豌豆射手','向日葵','樱桃炸弹','坚果','土豆雷','大嘴花'][i],note:'现有原创高清图集器官分层；对照旧版实机比例，4.2动作时长与70%相似度未验收'}]));
const travelRefs={'travel-nuclear-cherry':'核爆樱桃','travel-butter-spike':'黄油地刺','travel-cornveyor':'窝油帝刺','travel-grim-chomper':'死神大嘴花','travel-bamboom':'烈焰爆竹','travel-dragon':'烈焰竹龙','travel-iron-puff':'铁豆小喷菇','travel-iron-team':'铁豆小队','travel-light-magnet':'流光磁力菇','travel-cherry-magnet':'樱桃磁力菇','travel-magnet-king':'磁力菇王','travel-money-torch':'摇钱三线树桩','travel-silver-pot':'银花盆','travel-gold-pot':'金花盆','travel-solar-pot':'太阳能花盆','travel-light-cactus':'流光仙人掌','travel-light-umbrella':'光叶保护伞','travel-pharos':'流光仙萤伞','travel-turret':'究极机枪炮台','travel-magnetic-pumpkin':'磁性南瓜','travel-omni-pumpkin':'多功能南瓜','travel-cabbage-umbrella':'卷心菜保护伞','travel-super-umbrella':'超级保护伞','travel-emerald-umbrella':'绿宝石伞','travel-oblivion':'究极忧郁菇','travel-solar-god':'究极太阳神卷心菜','travel-ice-rock':'寒冰地刺王','travel-fire-rock':'火焰地刺王','travel-steel-rock':'玄钢地刺王','travel-cat-squash':'猫瓜','travel-magic-cattail':'魔法猫尾草','travel-solar-emperor':'阳光帝果','travel-gatling-puff':'机枪小喷菇','travel-frost-gatling':'寒冰机枪小喷菇','hypno-emperor':'魅帝菇','travel-calamity':'幻灭菇','travel-ash-three':'灰烬三线射手','travel-phoenix':'浴火三线射手'};
const r42Refs={'solar-jalapeno':'阳光辣椒','blaze-torch':'火爆树桩','three-special':'特种三线射手','solar-squash':'阳光窝瓜','solar-spike':'阳光地刺','solar-pumpkin':'阳光南瓜'};
const r41Refs={'v10-ice-fume':'寒冰大喷菇','v10-super-fume':'超级大喷菇','ultimate-fume':'究极大喷菇','v10-fume-pea':'豌豆大喷菇','solar-fume':'阳光大蘑菇','v10-fume-jalapeno':'火焰大喷菇','melon-fume':'西瓜弹弹菇','v10-fume-cabbage':'卷心菜乒乓菇','v10-fume-kernel':'黄油黏黏菇','v10-fume-gatling':'超级机枪大喷菇','travel-turret':'究极机枪炮台'};
const r43Refs={'scaredy':'胆小菇','pea-scared':'豌豆胆小菇','solar-scared':'阳光胆小菇','hypno-scared':'魅惑胆小菇','doom-scared':'毁灭胆小菇','star-scared':'杨桃胆小菇','v6-wall-scaredy':'胆小坚果','v6-chomper-scaredy':'大嘴胆小菇','v6-cherry-scaredy':'樱桃胆小菇','v6-potato-scaredy':'土豆胆小菇','v10-ice-scaredy':'寒冰胆小菇','v10-three-scaredy':'三线胆小菇','garlic-nut':'大蒜坚果','garlic-squash':'大蒜窝瓜','garlic-pumpkin':'大蒜南瓜','frost-cattail':'寒冰猫尾草','flame-cattail':'火焰猫尾草','gloom-ice':'寒冰忧郁菇','gloom-fire':'火焰忧郁菇','snow-sun':'植物图鉴'};
const subtypeRefs=Object.fromEntries(R52_SUBTYPES.map(p=>[p.id,{url:'https://wiki.biligame.com/pvzrh/'+p.name,note:'R52 原版属性及配方文字已核对，立绘为原创近似，逐帧待验收'}]));
export const artReference=id=>subtypeRefs[id]|| (R51_REFERENCE[id]?{url:'https://wiki.biligame.com/pvzrh/'+R51_REFERENCE[id].name,note:'R51 核对作者演示说明与图鉴技能；卡面未取得，原创近似'}:R48_REFERENCE[id]&&!R48_REFERENCE[id].experimental?{url:'https://wiki.biligame.com/pvzrh/'+R48_REFERENCE[id].name,note:'R48 图鉴身份与技能文字核对，原版立绘未取得'}:R47_REFERENCE[id]?{url:'https://wiki.biligame.com/pvzrh/'+R47_REFERENCE[id].name,note:'R47 配方身份和部分技能核对，原版卡面未取得，原创近似'}:R46_REFERENCE[id]?{url:'https://wiki.biligame.com/pvzrh/'+(id==='melon-three'?'西瓜投手/融合配方':R46_REFERENCE[id].name),note:R46_REFERENCE[id].card?'R46 已查看50px旧卡面，动态未验收':'R46 已核对配方身份，卡面加载失败，原创近似'}:R45_REFERENCE[id]?{url:'https://wiki.biligame.com/pvzrh/'+R45_REFERENCE[id].name,note:R45_REFERENCE[id].card?'R45 已查看旧卡面，动态未验收':'R45 已核对图鉴身份，卡面未取得，原创近似'}:R44_REFERENCE[id]?{url:'https://wiki.biligame.com/pvzrh/'+R44_REFERENCE[id].name,note:'R44 已查看原版图鉴50px卡面，轮廓参考；高清立绘和动态逐帧未获得，原创近似'}:r43Refs[id]?{url:'https://wiki.biligame.com/pvzrh/'+r43Refs[id],note:id.endsWith('cattail')?'R43 参考作者旧版冰火香蒲演示，最新版立绘未验收':'R43 图鉴身份参考，造型原创近似'}:r42Refs[id]?{url:'https://wiki.biligame.com/pvzrh/'+r42Refs[id],note:'R42 原创近似，身份参考链接，未逐帧验收'}:r41Refs[id]?{url:'https://wiki.biligame.com/pvzrh/'+r41Refs[id],note:id==='travel-turret'?'R41 原版立绘对照，原创矢量；冷焰技能仍待完善':'R41 原版图鉴身份与技能对照；造型近似，未核验原版逐帧'}:id==='cherry-split'?{url:'https://wiki.biligame.com/pvzrh/樱桃裂荚射手',note:'R28 配方与双向发射已核对；造型近似'}:travelRefs[id]?{url:'https://wiki.biligame.com/pvzrh/'+travelRefs[id],note:'旅行专项，造型与4.2逐帧待验收'}:R20_REFERENCE[id]||R19_REFERENCE[id]||starterReference[id]||R15_REFERENCE[id]||R14_REFERENCE[id]||null);

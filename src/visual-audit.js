import {isR55Art} from './r55-subtypes.js';
import {isPvz2} from './r53-plants.js';
import {isR52Art} from './r52-art.js';
import {XC_NUT} from './r52-data.js';
import {isR51Art,R51_REFERENCE} from './r51-art.js';
import {R48_REFERENCE,isR48Art} from './r48-art.js';
import {R47_REFERENCE,isR47Art} from './r47-art.js';
import {R46_REFERENCE,isR46Art} from './r46-art.js';
import {R45_REFERENCE,isR45Art} from './r45-art.js';
// This inventory follows the registered local model, not the complete original
// game's roster. Rendering coverage and actual similarity are independent.
import {ART_ROSTER,artReference,artStatus} from './art-audit.js';
import {TRAVEL_VARIANTS} from './travel-r21.js';
import {ZOMBIE_TYPES} from './engine.js';
import {LEADER_CATALOG,LEADER_ZOMBIES} from './leader-r33.js';
import {R44_REFERENCE,isR44Art} from './r44-art.js';
import {isR43Art} from './r43-art.js';import {isR42Art} from './r42-art.js';import {isR41Art} from './r41-art.js';import {isR40Art} from './r40-art.js';import {isR39Art} from './r39-art.js';import {isR38Art,R38_ZOMBIE_HEIGHT} from './r38-art.js';
import {isR37Art} from './travel-r37-art.js';import {isR36Art} from './travel-r36-art.js';import {isR35Art} from './travel-r35-art.js';import {isR31Art} from './travel-r31.js';import {isR29Art} from './travel-r29-art.js';import {isR27Art} from './plant-art-r27.js';import {isR20Art,isR19Art} from './plant-art-r19.js';
import {R17_ZOMBIE_IDS} from './zombie-art-r17.js';import {R18_ZOMBIE_IDS} from './zombie-art-r18.js';import {ZOMBIE_ATLAS_IDS} from './sprite-atlas.js';
const routeChecks=[[55,isR55Art],[54,isPvz2],[52,isR52Art],[51,isR51Art],[48,isR48Art],[47,isR47Art],[46,isR46Art],[45,isR45Art],[44,isR44Art],[43,isR43Art],[42,isR42Art],[41,isR41Art],[40,isR40Art],[39,isR39Art],[38,isR38Art],[37,isR37Art],[36,isR36Art],[31,isR31Art],[35,isR35Art],[29,isR29Art],[27,isR27Art],[20,isR20Art],[19,isR19Art]];
export function plantRoute(id){const hit=routeChecks.find(([,fn])=>fn(id));if(hit)return `R${hit[0]}专项`;return {redrawn:'R15专项',dedicated:'早期专属',base:'基础图集',fallback:'旧通用/组合'}[artStatus(id)];}
const defaultGap='原版同尺度轮廓、五官、器官、配色及逐帧动作尚未逐项验收';
const defaultMotion='待机/攻击或技能/受击/死亡/融合：原版帧序列、时长与对齐待核';
const visual=(kind,id,name,route,ref=null,evidence='none',details=defaultGap,motion=defaultMotion)=>Object.freeze({kind,id,name,route,source:ref?.url||'',sourceNote:ref?.note||'',evidence,details,motion,originalVersion:'未核验对应素材版本',similarity:null,accepted:false});
const oldVideos={'frost-cattail':'https://www.bilibili.com/video/BV1Nf421B7yb/','flame-cattail':'https://www.bilibili.com/video/BV1Nf421B7yb/','v6-potato-scaredy':'https://www.bilibili.com/video/BV1SwC4YBEaa/'};
const plants=[...new Map([...ART_ROSTER,...TRAVEL_VARIANTS].map(p=>[p.id,p])).values()].map(p=>{const ref=artReference(p.id),newData=R45_REFERENCE[p.id],data=R44_REFERENCE[p.id];if(isR55Art(p.id))return visual('plant',p.id,p.name,plantRoute(p.id),{url:p.source,note:'BWIKI 属性与配方；动作尚未对照'},'link-only','R55 原创独立美术和核心技能近似',defaultMotion);if(isPvz2(p.id))return visual('plant',p.id,p.name,plantRoute(p.id),null,'none','R54 九种原创独立分层轮廓与战斗动画；未取得原版逐帧素材，不计相似度',defaultMotion);if(p.id===XC_NUT)return Object.freeze({...visual('plant',p.id,p.name,'R52 新刺原创',null,'none','用户已确认概念：光滑红色坚果，左偏三叶、无底叶；非原版复刻对象','真实攻击后坐与眨眼，独立弹丸三次命中；游戏内缩放待验收'),originalVersion:'新刺版原创（无需融合版对照）'});if(R51_REFERENCE[p.id])return visual('plant',p.id,p.name,plantRoute(p.id),ref,'link-only',R51_REFERENCE[p.id].feature,defaultMotion);if(R48_REFERENCE[p.id])return visual('plant',p.id,p.name,plantRoute(p.id),ref,R48_REFERENCE[p.id].experimental?'none':'link-only',R48_REFERENCE[p.id].feature,defaultMotion);if(R47_REFERENCE[p.id])return visual('plant',p.id,p.name,plantRoute(p.id),ref,'link-only',R47_REFERENCE[p.id].feature,defaultMotion);if(R46_REFERENCE[p.id])return visual('plant',p.id,p.name,plantRoute(p.id),ref,R46_REFERENCE[p.id].card?'card-reviewed':'link-only',R46_REFERENCE[p.id].feature,defaultMotion);if(newData)return visual('plant',p.id,p.name,plantRoute(p.id),ref,newData.card?'card-reviewed':'link-only',newData.feature,defaultMotion);return visual('plant',p.id,p.name,plantRoute(p.id),data?ref:oldVideos[p.id]?{url:oldVideos[p.id],note:'R43历史开发记录引用的旧版演示；本轮未重新核验'}:ref,data?'card-reviewed':oldVideos[p.id]?'historical-video':ref?'link-only':'none',data?data.feature+'；仅50px卡面可见，高清形状、颜色与器官待对照':defaultGap);});
const zombieRefs={garg:'巨人僵尸',zomboni:'雪橇车僵尸',catapult:'投篮车僵尸',zomboss:'BOSS僵王博士','pea-zombie':'豌豆射手僵尸','iron-pea-zombie':'铁豌豆射手僵尸','iron-nut-zombie':'铁坚果僵尸','cherry-nut-zombie':'樱桃坚果僵尸','cherry-newspaper':'樱桃读报僵尸','diamond-box':'钻石套娃僵尸','gold-box':'黄金套娃僵尸','silver-box':'白银套娃僵尸'};
const wiki=n=>({url:'https://wiki.biligame.com/pvzrh/'+n,note:'历史图鉴入口；对应版本、立绘与动态尚未本轮核对'});
const zombies=Object.entries(ZOMBIE_TYPES).map(([id,s])=>{const name=zombieRefs[id]||LEADER_ZOMBIES[id]?.name;return visual('zombie',id,s.name,R38_ZOMBIE_HEIGHT[id]?'R38专项':R18_ZOMBIE_IDS.includes(id)?'R18专项':R17_ZOMBIE_IDS.includes(id)?'R17专项':ZOMBIE_ATLAS_IDS.includes(id)?'基础图集':'旧通用身体',name?wiki(name):null,name?'link-only':'none',defaultGap+'；R49战场景深及显示范围调整为网页近似，首行比例和特殊运动仍待对照','待机/行走/啃咬/特殊技能/防具脱落/死亡：逐帧待验收');});
const missing=LEADER_CATALOG.filter(n=>!Object.values(LEADER_ZOMBIES).some(s=>s.name===n)).map(n=>visual('leader',n,n,'未实装',wiki(n),'link-only','无可运行角色，待核对实际技能和美术','全部动作待实装'));
// Enumerate currently implemented render families. Per-plant differences still
// live in the individual plant rows; a family entry is not original completeness.
const families={projectile:['pea','fire-pea','ice-pea','cherry-pea','super-cherry','star','spore','fume','doom-pea','doom-fume','doom','doom-large','rolling-nut','solar-emperor-roll','corn-kernel','butter','corn-cob','butter-cob','corn-roll','butter-roll','corpse-roll','lob-cabbage','lob-melon','lob-wintermelon','iron-round','light-cactus','cattail-homing','magic-drone','gold-coin','silver-coin','hostile-pea','hostile-cherry','reflected-pea'],armor:['pumpkin','garlic-pumpkin','travel-magnetic-pumpkin','travel-omni-pumpkin','cone','bucket','newspaper','screen-door','football-helmet','leader-armor','box-armor'],effect:['beam','spark','coin','shield','magnet','nuclear','radiation','bamboo','dragon-breath','row-fire','explosion','crater','ice-trail','freeze','butter-stun','charm','damage-particles','plant-shadow','death-animation','fog','sun']};
const extras=Object.entries(families).flatMap(([kind,entries])=>entries.map(id=>visual(kind,id,id,['lob-cabbage','corn-kernel','magnet'].includes(id)?'含R45专项近似':['doom-pea','doom-fume'].includes(id)?'R44专项':'现有绘制家族',null,'none',defaultGap,'运动轨迹/命中/消失或状态切换：原版帧与表现待核')));
export const VISUAL_AUDIT=Object.freeze([...plants,...zombies,...missing,...extras]);
export function auditSummary(rows=VISUAL_AUDIT){const byKind={},byEvidence={};for(const r of rows){byKind[r.kind]=(byKind[r.kind]||0)+1;byEvidence[r.evidence]=(byEvidence[r.evidence]||0)+1;}return {total:rows.length,byKind,byEvidence,accepted:rows.filter(r=>r.accepted).length,unverified:rows.filter(r=>!r.accepted).length};}

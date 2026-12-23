import {isShadowFamilyArt} from './r2-119-shadow-art.js';
import {NUCLEAR_MAGNET,MAGNETIC_MINE,ULTIMATE_MAGNETIC_MINE} from './r2-114-magnetic-series.js';
import {R59_CHERRY_IDS} from './r40-art.js';
import {isR55Art} from './r55-subtypes.js';
import {TRAVEL_SUBTYPE_IDS} from './r52-data.js';
import {isPvz2} from './r53-plants.js';
import {isR52Art} from './r52-art.js';
import {XC_NUT} from './r52-data.js';
import {isR51Art} from './r51-art.js';
import {isR48Art,R48_REFERENCE} from './r48-art.js';
import {isR47Art} from './r47-art.js';
import {isR46Art} from './r46-art.js';
import {isR45Art} from './r45-art.js';
import {isR44Art} from './r44-art.js';
import {isR43Art} from './r43-art.js';
import {isR42Art} from './r42-art.js';
import {isR41Art} from './r41-art.js';
import {isR40Art} from './r40-art.js';
import {isR39Art} from './r39-art.js';
import {isR38Art} from './r38-art.js';
import {ART_ROSTER,artStatus,artReference} from './art-audit.js';
import {isR2_5SquashArt} from './r2-5-squash-art.js';
import {isR2_3Art} from './r2-3-art.js';
import {createPlant} from './model.js';
import {TRAVEL_VARIANTS} from './travel-r21.js';
const travelIds=new Set(TRAVEL_VARIANTS.map(p=>p.id));
const roster=[...ART_ROSTER,...TRAVEL_VARIANTS],statusOf=id=>isR55Art(id)||isR52Art(id)||isR51Art(id)||isR48Art(id)||isR47Art(id)||isR46Art(id)||isR45Art(id)||isR44Art(id)||isR43Art(id)||isR42Art(id)||isR41Art(id)||isR40Art(id)||isR39Art(id)||isR38Art(id)||isR37Art(id)||isR36Art(id)||isR35Art(id)||isR31Art(id)||isR27Art(id)||isR20Art(id)||isR19Art(id)||isR2_5SquashArt(id)||travelIds.has(id)?'dedicated':artStatus(id);
import {isR37Art} from './travel-r37-art.js';
import {isR36Art} from './travel-r36-art.js';
import {isR35Art} from './travel-r35-art.js';
import {isR31Art} from './travel-r31.js';
import {isR27Art} from './plant-art-r27.js';
import {paintPlant} from './render.js?v=r2-5-squash-art';
import {isR19Art,isR20Art} from './plant-art-r19.js';
const $=id=>document.getElementById(id),labels={redrawn:'R18 对照重绘 · 待原版验收',dedicated:'既有专属图 · 待原版验收',base:'基础图集 · 待原版验收',fallback:'通用绘制 · 待独立重绘'};
const counts={redrawn:0,dedicated:0,base:0,fallback:0};for(const p of roster)counts[statusOf(p.id)]++;const visible=new Set();
$('summary').textContent='历史 '+ART_ROSTER.length+' 个条目 + '+TRAVEL_VARIANTS.length+' 个旅行专项｜历史专项重绘 '+counts.redrawn+'｜当前专属绘制 '+counts.dedicated+'｜基础图集 '+counts.base+'｜待独立重绘 '+counts.fallback+'。尚无统一98%实机相似度证明。';
function draw(canvas,clock=0){
 const p=createPlant(canvas.dataset.id),mode=$('pose').value;
 p.age=['travel-nuclear-cherry','travel-bamboom','travel-calamity'].includes(p.id)?(mode==='attack'?.8:.12):22;p.fireTimer=1;p.cannonTimer=.2;if(mode==='attack'){p.r35Shot=.12;p.r35Air=.24;p.r35Snipe=.24;p.ironBurst=2;if(p.id==='doom-cherry')p.instantTimer=.08;if(p.id==='doom-chomper')p.digestTimer=4;p.r45MagnetFx=.45;p.r48VacuumFx=.32;p.emperorCharge=2;p.shotsFired=3;p.squashWindup=.45;p.attackFx=p.id==='travel-grim-chomper'?.8:.22;if(p.id==='travel-dragon')p.r31Breath=30;}if(mode==='hurt'){p.r43Crouch=1;p.hurtFx=.2;p.hp=p.maxHp*.28;}if(mode==='dense')p.stacks=3;if(mode==='loop'){const phase=clock%3;p.r35Shot=phase<.36?.12-phase%.09:0;p.ironBurst=phase<.36?Math.max(0,3-Math.floor(phase/.09)):0;p.r35Air=phase>1&&phase<1.24?1.24-phase:0;p.r35Snipe=phase>2&&phase<2.24?2.24-phase:0;p.cannonTimer=phase<1?.2:3;if(p.id==='doom-cherry')p.instantTimer=Math.max(.04,.8-phase/3*.8);if(p.id==='doom-chomper')p.digestTimer=phase>1.3?3:0;p.r48VacuumFx=phase>1&&phase<1.32?1.32-phase:0;p.r45MagnetFx=phase>1&&phase<1.45?1.45-phase:0;p.r43Crouch=Math.max(0,Math.min(1,(phase-1.8)*5,(2.95-phase)*5));p.age=p.id==='travel-calamity'?Math.min(1,phase):p.id==='doom-potato'?(phase<1.5?0:p.armedAt):clock;p.emperorCharge=phase>.4&&phase<1.4?2:0;p.shotsFired=Math.min(4,Math.max(1,Math.floor((phase-1)/.09)+1));p.attackFx=phase>1&&phase<1.36?((p.id.includes('gatling')||p.id==='ultimate-cherry-shooter')?.09-(phase-1)%.09:Math.max(0,1.24-phase)):0;p.squashWindup=phase>.55&&phase<1.1?phase-.55:0;if(p.id==='travel-dragon')p.r31Breath=phase>1&&phase<1.86?Math.ceil((1.86-phase)/.02):0;}
 if(p.id===NUCLEAR_MAGNET||p.id===MAGNETIC_MINE||p.id===ULTIMATE_MAGNETIC_MINE){
  if(mode==='attack'){p.xcMagFx=.5;if(p.id===ULTIMATE_MAGNETIC_MINE)p.xcMagSurfaced=true;}
  if(mode==='loop'){const phase=clock%4;p.xcMagFx=phase>2&&phase<2.5?.5:0;if(p.id===ULTIMATE_MAGNETIC_MINE){p.xcMagSurfaced=phase>=2;p.xcMagAbsorbed=Math.min(10,Math.floor(phase*5));}}
 }
 if(p.id==='shadow-pea')p.r53Powered=mode==='powered'||mode==='loop'&&clock%6>=3;if(mode==='powered'&&p.id==='shadow-pea')p.attackFx=.32;
 const c=canvas.getContext('2d');c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,160,158);paintPlant(c,p,80,145,.94,mode==='loop'?clock:.75);
}
const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 for(const e of entries){if(e.isIntersecting){visible.add(e.target);draw(e.target);}else visible.delete(e.target);}
},{rootMargin:'160px'}):null;
function refresh(){observer?.disconnect();visible.clear();const q=$('q').value.trim().toLowerCase(),f=$('filter').value,items=roster.filter(p=>(f==='all'||(f==='r2-5'?isR2_5SquashArt(p.id):f==='r66'?['travel-ice-pharos','travel-magic-cattail'].includes(p.id):f==='r62'?['xc-end-cherry','xc-end-cherry-gatling'].includes(p.id):f==='r60'?(TRAVEL_SUBTYPE_IDS.includes(p.id)||isPvz2(p.id)):f==='r59'?R59_CHERRY_IDS.includes(p.id):f==='r57'?['super-cherry','ultimate-cherry-shooter','xc-ultimate-cherry','xc-ultimate-cherry-gatling','xc-final-cherry','xc-final-cherry-gatling'].includes(p.id):f==='r56'?['super-cherry','ultimate-cherry-shooter','xc-ultimate-cherry','xc-ultimate-cherry-gatling','xc-final-cherry'].includes(p.id):f==='r55'?TRAVEL_SUBTYPE_IDS.includes(p.id):f==='r54'?isPvz2(p.id):f==='r52'?isR52Art(p.id):f==='r51'?isR51Art(p.id):f==='r48'?isR48Art(p.id):f==='r47'?isR47Art(p.id):f==='r46'?isR46Art(p.id):f==='r45'?isR45Art(p.id):f==='r44'?isR44Art(p.id):f==='r43'?(isR43Art(p.id)||isR42Art(p.id)):f==='r42'?isR42Art(p.id):f==='r41'?isR41Art(p.id):f==='r40'?isR40Art(p.id):statusOf(p.id)===f))&&(!q||(p.name+' '+p.id).toLowerCase().includes(q)));
 const frag=document.createDocumentFragment();for(const p of items){
 const el=document.createElement('article'),canvas=document.createElement('canvas'),info=document.createElement('div'),name=document.createElement('strong'),status=document.createElement('small');
 el.dataset.status=statusOf(p.id);canvas.width=320;canvas.height=316;canvas.dataset.id=p.id;canvas.setAttribute('aria-label',p.name+'游戏立绘');name.textContent=p.name;status.textContent=isR2_5SquashArt(p.id)?'R2-5 窝瓜家族27种独立造型重绘 · 待原版验收':isR2_3Art(p.id)?'R2-3 冰电系列独立矢量重绘 · 待原版验收':p.id==='solar-pea-trio'?'R72 新刺原创 · 后方双子向日葵、前方阳光豌豆':p.id==='solar-cherry-nut'?'R71 新刺原创 · 红色坚果本体、黄色叶片':p.id==='blastlight-nut-shooter'?'R71 新刺原创究极 · 原樱桃坚果射手红色本体、向日葵花瓣':p.id==='travel-ice-pharos'?'R66 冰晶伞面、悬挂冰锥与聚焦灯芯':p.id==='travel-magic-cattail'?'R66 猫尾草植物形态、叶基与穗状发射尾':p.id==='xc-end-cherry'?'R62 新刺原创 · 满头红刺 · 2000炸弹':p.id==='xc-end-cherry-gatling'?'R62 新刺原创 · 红帽朝外红刺 · 四连发2000炸弹':p.id==='xc-final-cherry-gatling'?'R59 新刺原创 · 红色分片机枪帽 · 四发完整樱桃炸弹':p.id==='xc-final-cherry'?'R56 新刺原创 · 朝外红刺与樱桃炸弹':p.id==='xc-ultimate-cherry-gatling'?'R56 新刺原创 · 机枪帽顶红叶':p.id==='xc-ultimate-cherry'?'R56 新刺原创 · 红色后叶':p.id==='ultimate-cherry-shooter'?'超级樱桃机枪射手 · 原机枪形态':TRAVEL_SUBTYPE_IDS.includes(p.id)?'R60 旅行亚种分层返工 · 核心技能近似':isShadowFamilyArt(p.id)?'R2-119 暗影家族 · 新刺原创矢量':isPvz2(p.id)?'R60 二代独立器官与技能动画返工':isR52Art(p.id)?(p.id===XC_NUT?'R52 新刺原创 · 按用户确认造型':'R52 原版亚种 · 原创近似'):isR51Art(p.id)?'R51 魔法猫尾草与铁豆系列 · 原创近似':isR48Art(p.id)?(R48_REFERENCE[p.id].experimental?'R48 本地实验配方 · 原创':'R48 磁力专项 · 原创近似'):isR47Art(p.id)?'R47 玉米与加农炮专项 · 原创近似':isR46Art(p.id)?'R46 西瓜投手专项 · 原创近似':isR45Art(p.id)?'R45 磁力与投手专项 · 原创近似':isR44Art(p.id)?'R44 毁灭系列 · 已查看卡面，动态未验收':isR43Art(p.id)?'R43 胆小菇/防具/冰火专项 · 原创近似':isR42Art(p.id)?'R42 火爆/阳光/三线专项 · 原创近似':isR41Art(p.id)?(p.id==='travel-turret'?'R41 原版立绘轮廓对照 · 原创重绘':'R41 大喷菇专项 · 部分旧图/图鉴技能对照，近似'):isR40Art(p.id)?'R40 射手与保护伞专项 · 原创近似':isR39Art(p.id)?'R39 点名专项重绘 · 原创近似':isR38Art(p.id)?'R38 火辣系列重绘 · 原创近似':isR37Art(p.id)?'R37 独立器官与炮口弹道 · 原创近似':isR36Art(p.id)?'R36 旅行专项独立重绘 · 原创近似':isR35Art(p.id)?'R35 分层器官与动态效果 · 原创近似，待逐帧验收':isR31Art(p.id)?'R34 独立器官与攻击动作返工 · 近似，待原版逐帧验收':isR27Art(p.id)?'R28 樱桃/机枪/坚果返工 · 原版逐帧待验收':travelIds.has(p.id)?'旅行专项 · 造型及原版逐帧待验收':['gatling-pea','doom-gatling'].includes(p.id)?'R25 机枪四孔结构返工 · 逐帧待验收':isR20Art(p.id)?'R20 重点返工 · 原版逐帧待验收':isR19Art(p.id)?'R19 轮廓重绘 · 原版动作待验收':labels[el.dataset.status];info.append(name,status);const ref=artReference(p.id);if(ref){const link=document.createElement('a'),note=document.createElement('small');link.href=ref.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='原版参考';note.textContent=ref.note;info.append(note,link);}el.append(canvas,info);frag.append(el);
 if(observer)observer.observe(canvas);else{visible.add(canvas);draw(canvas);}
 }$('cards').replaceChildren(frag);$('result').textContent='当前显示 '+items.length+' 个植物。';
}
const requestedFilter=new URLSearchParams(location.search).get('filter');if(['r2-5','r40','r41','r42','r43','r44','r45','r46','r47','r48','r51','r52','r54','r55','r56','r57','r59','r60','r62','r66'].includes(requestedFilter))$('filter').value=requestedFilter;
$('q').addEventListener('input',refresh);$('filter').addEventListener('change',refresh);$('pose').addEventListener('change',()=>visible.forEach(c=>draw(c)));refresh();
let last=0;function animate(now){if($('pose')?.value==='loop'&&!document.hidden&&now-last>=50){last=now;for(const canvas of [...visible].slice(0,12))draw(canvas,now/1000);}requestAnimationFrame(animate);}requestAnimationFrame(animate);
// Local atlases decode asynchronously. Repaint only on-screen portraits.
window.addEventListener('load',()=>visible.forEach(c=>draw(c)),{once:true});setTimeout(()=>visible.forEach(c=>draw(c)),600);setTimeout(()=>visible.forEach(c=>draw(c)),1800);

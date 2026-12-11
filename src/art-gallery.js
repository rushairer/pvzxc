import {ART_ROSTER,artStatus,artCounts,artReference} from './art-audit.js';
import {createPlant} from './model.js';
import {TRAVEL_VARIANTS} from './travel-r21.js';
const travelIds=new Set(TRAVEL_VARIANTS.map(p=>p.id));
const roster=[...ART_ROSTER,...TRAVEL_VARIANTS],statusOf=id=>travelIds.has(id)?'dedicated':artStatus(id);
import {isR35Art} from './travel-r35-art.js';
import {isR31Art} from './travel-r31.js';
import {isR27Art} from './plant-art-r27.js';
import {paintPlant} from './render.js';
import {isR19Art,isR20Art} from './plant-art-r19.js';
const $=id=>document.getElementById(id),labels={redrawn:'R18 对照重绘 · 待原版验收',dedicated:'既有专属图 · 待原版验收',base:'基础图集 · 待原版验收',fallback:'通用绘制 · 待独立重绘'};
const counts=artCounts(),visible=new Set();
$('summary').textContent='历史 '+ART_ROSTER.length+' 个条目 + '+TRAVEL_VARIANTS.length+' 个旅行专项｜本轮重绘 '+counts.redrawn+'｜既有专属 '+counts.dedicated+'｜基础图集 '+counts.base+'｜待独立重绘 '+counts.fallback+'。尚无统一98%实机相似度证明。';
function draw(canvas){
 const p=createPlant(canvas.dataset.id),mode=$('pose').value;
 p.age=['travel-nuclear-cherry','travel-bamboom'].includes(p.id)?(mode==='attack'?.65:.12):22;p.fireTimer=1;if(mode==='attack'){p.attackFx=p.id==='travel-grim-chomper'?.8:.22;if(p.id==='travel-dragon')p.r31Breath=30;}if(mode==='hurt'){p.hurtFx=.2;p.hp=p.maxHp*.28;}if(mode==='dense')p.stacks=3;
 const c=canvas.getContext('2d');c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,160,158);paintPlant(c,p,80,145,.94,0.75);
}
const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 for(const e of entries){if(e.isIntersecting){visible.add(e.target);draw(e.target);}else visible.delete(e.target);}
},{rootMargin:'160px'}):null;
function refresh(){observer?.disconnect();visible.clear();const q=$('q').value.trim().toLowerCase(),f=$('filter').value,items=roster.filter(p=>(f==='all'||statusOf(p.id)===f)&&(!q||(p.name+' '+p.id).toLowerCase().includes(q)));
 const frag=document.createDocumentFragment();for(const p of items){
 const el=document.createElement('article'),canvas=document.createElement('canvas'),info=document.createElement('div'),name=document.createElement('strong'),status=document.createElement('small');
 el.dataset.status=statusOf(p.id);canvas.width=320;canvas.height=316;canvas.dataset.id=p.id;canvas.setAttribute('aria-label',p.name+'游戏立绘');name.textContent=p.name;status.textContent=isR35Art(p.id)?'R35 分层器官与动态效果 · 原创近似，待逐帧验收':isR31Art(p.id)?'R34 独立器官与攻击动作返工 · 近似，待原版逐帧验收':isR27Art(p.id)?'R28 樱桃/机枪/坚果返工 · 原版逐帧待验收':travelIds.has(p.id)?'旅行专项 · 造型及原版逐帧待验收':['gatling-pea','doom-gatling'].includes(p.id)?'R25 机枪四孔结构返工 · 逐帧待验收':isR20Art(p.id)?'R20 重点返工 · 原版逐帧待验收':isR19Art(p.id)?'R19 轮廓重绘 · 原版动作待验收':labels[el.dataset.status];info.append(name,status);const ref=artReference(p.id);if(ref){const link=document.createElement('a'),note=document.createElement('small');link.href=ref.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='原版参考';note.textContent=ref.note;info.append(note,link);}el.append(canvas,info);frag.append(el);
 if(observer)observer.observe(canvas);else{visible.add(canvas);draw(canvas);}
 }$('cards').replaceChildren(frag);$('result').textContent='当前显示 '+items.length+' 个植物。';
}
$('q').addEventListener('input',refresh);$('filter').addEventListener('change',refresh);$('pose').addEventListener('change',()=>visible.forEach(draw));refresh();
// Local atlases decode asynchronously. Repaint only on-screen portraits.
window.addEventListener('load',()=>visible.forEach(draw),{once:true});setTimeout(()=>visible.forEach(draw),600);setTimeout(()=>visible.forEach(draw),1800);

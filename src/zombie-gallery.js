import {LEADER_ZOMBIES,LEADER_CATALOG} from './leader-r33.js';
import {ZOMBIE_TYPES,newTravel,spawn} from './engine.js';
import {paintZombie} from './render.js';
import {ZOMBIE_ATLAS_IDS} from './sprite-atlas.js';
import {R17_ZOMBIE_IDS} from './zombie-art-r17.js';
import {R18_ZOMBIE_IDS} from './zombie-art-r18.js';
const $=id=>document.getElementById(id),cards=[];
const refs={garg:'巨人僵尸',zomboni:'雪橇车僵尸',catapult:'投篮车僵尸',zomboss:'BOSS僵王博士','pea-zombie':'豌豆射手僵尸','iron-pea-zombie':'铁桶豌豆僵尸','iron-nut-zombie':'铁桶坚果僵尸','cherry-nut-zombie':'樱桃坚果僵尸','cherry-newspaper':'樱桃读报僵尸','diamond-box':'钻石套娃僵尸','gold-box':'黄金套娃僵尸','silver-box':'白银套娃僵尸'};
const status=id=>LEADER_ZOMBIES[id]?'R33 独立造型及技能预览':id==='garg'?'R20 巨人专项返工 · 近似':R18_ZOMBIE_IDS.includes(id)?'R18 独立器官 · 近似':R17_ZOMBIE_IDS.includes(id)?'R17 独立器官 · 近似':ZOMBIE_ATLAS_IDS.includes(id)?'既有图集 · 动作待核对':'旧通用身体 · 待重绘';
for(const [id,spec] of Object.entries(ZOMBIE_TYPES)){
 const a=document.createElement('article'),c=document.createElement('canvas'),d=document.createElement('div'),name=document.createElement('strong'),s=document.createElement('small');c.width=480;c.height=600;c.setAttribute('aria-label',spec.name);name.textContent=spec.name;s.textContent=id+' ｜ '+status(id);d.append(name,s);if(refs[id]||LEADER_ZOMBIES[id]){const link=document.createElement('a');link.href='https://wiki.biligame.com/pvzrh/'+(refs[id]||spec.name);link.textContent='原版参考';link.target='_blank';link.rel='noopener noreferrer';d.append(link);}a.append(c,d);$('cards').append(a);cards.push({id,c});
}
function render(){for(const {id,c} of cards){const s=newTravel();spawn(s,0,id,500);const z=s.zombies[0],q=c.getContext('2d');z.x=120;z.y=260;z.anim=.55;const mode=$('pose').value;if(mode==='attack'){z.eating=true;z.biteFx=.28;z.specialTimer=4.5;z.catapultFx=.55;z.catapultStartX=z.x;z.catapultTargetX=35;}if(mode==='hurt'){z.hp=z.maxHp*.3;z.hitFx=.2;z.armor=0;}if(mode==='after'){z.thrown=true;z.jumped=true;z.returning=true;z.armor=0;}q.setTransform(2,0,0,2,0,0);q.clearRect(0,0,240,300);paintZombie(q,z,.55);}}
for(const name of LEADER_CATALOG.filter(n=>!Object.values(LEADER_ZOMBIES).some(s=>s.name===n))){const a=document.createElement('article'),title=document.createElement('strong'),link=document.createElement('a'),small=document.createElement('small');title.textContent=name;small.textContent='领袖 · 技能及造型待迁移（不可玩）';link.href='https://wiki.biligame.com/pvzrh/'+name;link.textContent='原版图鉴';link.target='_blank';link.rel='noopener noreferrer';a.append(title,small,link);$('cards').append(a);}
$('summary').textContent='已注册 '+cards.length+' 种；领袖分类21条，其中3种已注册可玩预览，其余待实装。'+' · 共 '+cards.length+' 种，R17/R18 独立绘制 '+(R17_ZOMBIE_IDS.length+R18_ZOMBIE_IDS.length)+' 种，既有图集 '+ZOMBIE_ATLAS_IDS.length+' 种；覆盖不代表80%验收。';$('pose').addEventListener('change',render);render();window.addEventListener('load',render,{once:true});setTimeout(render,800);

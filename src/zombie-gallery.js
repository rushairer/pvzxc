import {ZOMBIE_TYPES,newTravel,spawn} from './engine.js';
import {paintZombie} from './render.js';
import {ZOMBIE_ATLAS_IDS} from './sprite-atlas.js';
import {R17_ZOMBIE_IDS} from './zombie-art-r17.js';
const $=id=>document.getElementById(id),cards=[];
const refs={garg:'巨人僵尸',zomboni:'雪橇车僵尸',catapult:'投篮车僵尸'};
const status=id=>R17_ZOMBIE_IDS.includes(id)?'R17 独立器官 · 近似':ZOMBIE_ATLAS_IDS.includes(id)?'既有图集 · 动作待核对':'旧通用身体 · 待重绘';
for(const [id,spec] of Object.entries(ZOMBIE_TYPES)){
 const a=document.createElement('article'),c=document.createElement('canvas'),d=document.createElement('div'),name=document.createElement('strong'),s=document.createElement('small');c.width=480;c.height=600;c.setAttribute('aria-label',spec.name);name.textContent=spec.name;s.textContent=id+' ｜ '+status(id);d.append(name,s);if(refs[id]){const link=document.createElement('a');link.href='https://wiki.biligame.com/pvzrh/'+refs[id];link.textContent='原版参考';link.target='_blank';link.rel='noopener noreferrer';d.append(link);}a.append(c,d);$('cards').append(a);cards.push({id,c});
}
function render(){for(const {id,c} of cards){const s=newTravel();spawn(s,0,id,500);const z=s.zombies[0],q=c.getContext('2d');z.x=120;z.y=260;z.anim=.55;const mode=$('pose').value;if(mode==='attack'){z.eating=true;z.biteFx=.28;z.specialTimer=4.5;}if(mode==='hurt'){z.hp=z.maxHp*.3;z.hitFx=.2;z.armor=0;}if(mode==='after'){z.thrown=true;z.jumped=true;z.returning=true;}q.setTransform(2,0,0,2,0,0);q.clearRect(0,0,240,300);paintZombie(q,z,.55);}}
$('summary').textContent='共 '+cards.length+' 种，R17 独立绘制 '+R17_ZOMBIE_IDS.length+' 种，既有图集 '+ZOMBIE_ATLAS_IDS.length+' 种；其余待独立整改。';$('pose').addEventListener('change',render);render();window.addEventListener('load',render,{once:true});setTimeout(render,800);

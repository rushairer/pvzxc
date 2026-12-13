import {r52HasTrait} from './r52-data.js';
import {LEADER_ZOMBIES} from './leader-r33.js';
// The four missing named trials from the newer Travel Adventure roster.
// Their stage layouts/waves are migration previews, not extracted 4.2 tables.
export const R31_VARIANTS=Object.freeze([
 {id:'travel-nuclear-cherry',name:'核爆樱桃',icon:'super-cherry',inputs:['doom-cherry','cherry'],ordered:true,hp:300,cost:425,cooldown:90,travelOnly:true,desc:'3600核爆、36枚穿透核弹、7秒辐射；双旗强化辐射和链式反应。'},
 {id:'travel-butter-spike',name:'黄油地刺',icon:'spikeweed',inputs:['spikeweed','kernel'],hp:300,cost:200,cooldown:30,low:true,desc:'接触减速，每3秒黄油定身1秒。'},
 {id:'travel-cornveyor',name:'窝油帝刺',icon:'spikerock',inputs:['v10-squash-spike','travel-butter-spike'],hp:300,cost:350,cooldown:50,low:true,travelOnly:true,desc:'40伤害/1.5秒，击退，每3人次黄油定身；双旗控制时间3倍及持续右滑。'},
 {id:'travel-grim-chomper',name:'死神大嘴花',icon:'chomper',inputs:['doom-chomper','doom-jalapeno'],hp:300,cost:425,cooldown:90,travelOnly:true,desc:'初始蓄能15秒，点击前一格施放毁灭及辣椒伤害，30秒冷却；返还卡与虚影。'},
 {id:'travel-bamboom',name:'烈焰爆竹',icon:'jalapeno',hp:300,cost:275,cooldown:50,desc:'1秒后飞行，对接触敌人造成300伤害并击退。旅行试炼提供卡牌。'},
 {id:'travel-dragon',name:'烈焰竹龙',icon:'fire-pea',inputs:['travel-bamboom','flame-cherry'],hp:300,cost:550,cooldown:90,travelOnly:true,desc:'每4秒吐息，5格内每0.02秒伤害200，爆炸击退，召唤迷你飞竹；双旗爆炸频率及叠伤。'}
]);
export const R31_REWARDS=Object.freeze(['travel-nuclear-cherry','travel-cornveyor','travel-grim-chomper','travel-dragon']);
export const isR31Art=id=>R31_VARIANTS.some(p=>p.id===id);
export function r31Recipe(a,b){return R31_VARIANTS.find(p=>p.inputs&&(p.inputs[0]===a&&p.inputs[1]===b||!p.ordered&&p.inputs[1]===a&&p.inputs[0]===b))?.id||null;}
const active=z=>z.hp>0&&!z.dead&&!z.charmed&&!z.r31Soul;
const trait=(s,n,f)=>s.levelId==='travel-'+n&&s.flags>=f;
const center=(B,r,c)=>({x:B.x+(c+.5)*B.cw,y:B.y+(r+.55)*B.ch});
const area=(s,x,y,radius,damage,hit)=>{for(const z of s.zombies)if(active(z)&&Math.hypot(z.x-x,z.y-y)<radius)hit(z,damage);};
function effect(s,e){s.finalEffects??=[];if(s.finalEffects.length<240)s.finalEffects.push(e);}
export function emitNuclearRing(s,x,y){for(let i=0;i<36;i++){const a=i*Math.PI/18;effect(s,{kind:'nuclear',x,y:y-35,vx:325*Math.cos(a),vy:325*Math.sin(a),left:4,damage:3600,ids:[]});}}
export function nuclear(s,x,y,B,hit,duration=r52HasTrait(s,'核能射线')?10:7){area(s,x,y,2.96*B.cw,3600,hit);s.radiation=duration>0?{x,y,left:duration,clock:.5}:null;emitNuclearRing(s,x,y);s.screenFlash=.6;}
export function r31Chain(s,b,z,hit,B){if(!r52HasTrait(s,'链式反应')||b.r31Chain||b.hostile)return;const doom=['doom','doom-large'].includes(b.visualKind),cherry=['super-cherry','cherry-pea'].includes(b.icon);if(!(doom||cherry)||Math.random()>=(doom?.02:.01))return;b.r31Chain=true;area(s,z.x,z.y,2.96*B.cw,b.damage*12,hit);effect(s,{kind:'nuclear',x:z.x,y:z.y-35,vx:325,vy:0,left:3,damage:b.damage*12,ids:[z.id]});}
export function activateGrim(s,p,r,c,B,hit,remove){if(p.id!=='travel-grim-chomper'||p.age<15||(p.r31Rest||0)>0||c+1>=B.cols)return false;const x=center(B,r,c+1),victim=s.grid[r][c+1];const source=s.zombies.filter(z=>active(z)&&z.row===r&&z.x>=x.x-1.5*B.cw&&z.x<x.x+.5*B.cw).sort((a,b)=>b.hp-a.hp)[0];
 if(source){const ghost={...source,id:s.uid++,x:center(B,r,c).x,armor:0,hp:source.maxHp,maxHp:source.maxHp,r31Soul:true,r31SoulSource:source.id,r31SoulLeft:10,r31SoulHp:source.maxHp,r31SoulFactor:trait(s,18,2)?2:1,airborne:false,submerged:false};s.zombies.push(ghost);}
 area(s,x.x,x.y,2.96*B.cw,1800,hit);for(const z of s.zombies)if(active(z)&&z.row===r)hit(z,1800);
 if(victim&&victim.id!=='travel-grim-chomper'){const id=victim.id;remove(s,r,c+1,victim);if((trait(s,18,1)||Math.random()<.5)&&s.decks.some(q=>q.id===id)){s.finalDrops??=[];if(s.finalDrops.length<20)s.finalDrops.push({id,x:x.x,y:x.y-45,left:20});}}
 p.r31Rest=30;p.attackFx=.8;s.screenFlash=.5;return true;}
export function collectFinalCard(s,x,y){if(s.mode!=='travel')return false;const i=(s.finalDrops||[]).findIndex(d=>Math.hypot(d.x-x,d.y-y)<38);if(i<0)return false;const d=s.finalDrops.splice(i,1)[0];s.finalRefunds??={};s.finalRefunds[d.id]=Math.min(9,(s.finalRefunds[d.id]||0)+1);return true;}
export function updateR31Plant(s,p,r,c,dt,B,hit,remove,immune){if(!isR31Art(p.id))return false;const {x,y}=center(B,r,c),id=p.id;
 if(id==='travel-nuclear-cherry'){if(p.age>=.8){nuclear(s,x,y,B,hit);remove(s,r,c,p);}return true;}
 if(id==='travel-bamboom'){if(p.age>=1){effect(s,{kind:'bamboo',x,y:y-28,row:r,left:5,clock:0,step:.2,damage:300});remove(s,r,c,p);}return true;}
 if(id==='travel-grim-chomper'){p.r31Rest=Math.max(0,(p.r31Rest||0)-dt);return true;}
 if(id==='travel-butter-spike'||id==='travel-cornveyor'){const corn=id==='travel-cornveyor',near=s.zombies.filter(z=>active(z)&&!z.airborne&&z.row===r&&Math.abs(z.x-x)<B.cw*.5);for(const z of near){if(!corn&&!immune(z))z.slow=Math.max(z.slow||0,.15);if(corn&&trait(s,17,2))z.x+=B.cw*.22*dt;}p.r31Rest=Math.max(0,(p.r31Rest||0)-dt);if(!p.r31Rest&&near.length){for(const z of near){if(corn){hit(z,40);z.x+=B.cw*.074;p.r31Count=(p.r31Count||0)+1;if(p.r31Count>=3){p.r31Count=0;if(!immune(z))z.butter=Math.max(z.butter||0,trait(s,17,1)?3:1);}}else if(!immune(z))z.butter=Math.max(z.butter||0,1);}p.r31Rest=corn?1.5:3;p.attackFx=.24;}return true;}
 p.fireTimer=Math.max(0,p.fireTimer-dt);const targets=()=>s.zombies.filter(z=>active(z)&&z.row===r&&z.x>=x-10&&z.x<=x+5*B.cw);
 if(!(p.r31Breath>0)&&p.fireTimer<=1e-8&&targets().length){p.r31Breath=43;p.r31Clock=0;p.r31Pulse=0;p.r31Power=0;p.fireTimer=4;}
 if(p.r31Breath>0){p.r31Clock+=dt;p.attackFx=.24;while(p.r31Breath>0&&p.r31Clock>=.02-1e-8){p.r31Clock=Math.max(0,p.r31Clock-.02);p.r31Breath--;p.r31Pulse++;const victims=targets(),damage=200*(1+(p.r31Power||0)/100);for(const z of victims)hit(z,damage);if(trait(s,19,2))p.r31Power=Math.min(400,p.r31Power+victims.length);if(p.r31Pulse%(trait(s,19,1)?5:10)===0)for(const z of victims){z.x+=B.cw*.045;area(s,z.x,z.y,1.11*B.cw,damage,hit);}if(!p.r31Breath)effect(s,{kind:'bamboo',x:x+30,y:y-28,row:r,left:4,clock:0,step:.02,damage:200});}}
 return true;}
export function advanceR31(s,dt,B,hit){if(s.mode!=='travel')return;
 if(s.radiation){const q=s.radiation;q.left=Math.max(0,q.left-dt);q.clock-=dt;if(q.clock<=1e-8&&q.left>0){q.clock+=.5;for(const z of s.zombies)if(active(z)&&Math.hypot(z.x-q.x,z.y-q.y)<3.7*B.cw)hit(z,3600*q.left*(z.armor>0?1:3));}if(q.left<=0)s.radiation=null;}
 for(const e of s.finalEffects||[]){e.left-=dt;if(e.kind==='nuclear'){e.x+=e.vx*dt;e.y+=e.vy*dt;for(const z of s.zombies)if(active(z)&&!e.ids.includes(z.id)&&Math.hypot(z.x-e.x,z.y-35-e.y)<35){e.ids.push(z.id);area(s,z.x,z.y,2.96*B.cw,e.damage,hit);area(s,z.x,z.y,1.11*B.cw,e.damage,hit);if(e.ids.length>=3){e.left=0;break;}}}else if(e.kind==='bamboo'){e.x+=325*dt;e.clock+=dt;while(e.clock>=e.step-1e-8){e.clock=Math.max(0,e.clock-e.step);for(const z of s.zombies)if(active(z)&&z.row===e.row&&Math.abs(z.x-e.x)<40){z.x+=B.cw*.06;area(s,z.x,z.y,1.11*B.cw,e.damage,hit);}}}if(e.x>B.x+B.w+160||e.x<B.x-160||e.y<B.y-180||e.y>B.y+B.h+180)e.left=0;}
 s.finalEffects=(s.finalEffects||[]).filter(e=>e.left>0);for(const d of s.finalDrops||[])d.left-=dt;s.finalDrops=(s.finalDrops||[]).filter(d=>d.left>0);
 for(const z of s.zombies)if(z.r31Soul){const damage=Math.max(0,z.r31SoulHp-z.hp);if(!Number.isInteger(z.r31SoulSource))z.r31SoulSource=-1;const target=s.zombies.find(q=>active(q)&&q.id===z.r31SoulSource);if(damage&&target)hit(target,damage*z.r31SoulFactor*(LEADER_ZOMBIES[target.type]?.leader||target.type==='zomboss'?.5:1));z.r31SoulHp=z.hp;z.r31SoulLeft-=dt;}
 s.zombies=s.zombies.filter(z=>!z.r31Soul||z.hp>0&&z.r31SoulLeft>0);
}

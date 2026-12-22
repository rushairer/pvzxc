import {metalized,pullMetalized} from './r2-113-recent-plants.js';
import {r55DamageScale} from './r55-subtypes.js';
import {r35Anchor,r35Event} from './travel-r35-fx.js';
// Travel 14/15: documented base stats and trait effects, registered enemy subset.
// Iron equipment inventory and rare enemies still require the original engine.
export const R30_VARIANTS=Object.freeze([
 {id:'travel-iron-puff',name:'铁豆小喷菇',icon:'puff-pea',hp:1000,cost:125,cooldown:15,low:true,gloveClass:'dense',desc:'每株80伤害/2.25秒，击退；铁器材料获取待迁移，提供本关专卡。'},
 {id:'travel-iron-team',name:'铁豆小队',icon:'puff-pea',inputs:['travel-iron-puff','magnet'],ordered:true,hp:6000,cost:375,cooldown:50,travelOnly:true,desc:'三株铁豆小喷菇加磁力菇；四连发80/秒、防空240/2秒、狙击400/3秒。'},
 {id:'travel-light-magnet',name:'流光磁力菇',icon:'magnet',inputs:['plantern','magnet'],hp:300,cost:150,cooldown:15,desc:'照明等级提高吸引距离并缩短冷却。'},
 {id:'travel-cherry-magnet',name:'樱桃磁力菇',icon:'magnet',inputs:['magnet','cherry'],hp:300,cost:250,cooldown:50,desc:'吸收铁器后发射五次300伤害爆炸樱桃。'},
 {id:'travel-magnet-king',name:'磁力菇王',icon:'magnet',inputs:['travel-light-magnet','travel-cherry-magnet'],hp:300,cost:375,cooldown:50,travelOnly:true,desc:'每0.5秒吸取铁器，3秒后变为300伤害爆炸樱桃；双旗增强吸引范围和数量。'}
]);
export const R30_REWARDS=Object.freeze(['travel-iron-team','travel-magnet-king']);
export const isR30Art=id=>R30_VARIANTS.some(p=>p.id===id);
export function r30Recipe(a,b){return R30_VARIANTS.find(p=>p.inputs&&(p.inputs[0]===a&&p.inputs[1]===b||!p.ordered&&p.inputs[0]===b&&p.inputs[1]===a))?.id||null;}
export const ironFusionAllowed=(fusion,cur,item)=>fusion?.id!=='travel-iron-team'||(cur?.id==='travel-iron-puff'&&(cur.denseCount??cur.stacks)===3&&item?.id==='magnet');
const trait=(s,n,f)=>s.levelId==='travel-'+n&&s.flags>=f;
const delay=(p,k,dt)=>p[k]=Math.max(0,(p[k]||0)-dt);
function shot(s,p,r,c,B,x,y,damage,round='pea',barrel=0){if(s.bullets.length>=600)return;const at=r35Anchor(p,B,r,c,'shot',barrel);s.bullets.push({x:x+32,y:y-24,originX:x+32,r35X:at.x,r35Y:at.y,row:r,icon:round==='cherry'?'super-cherry':'pea',artPlantId:p.id,damage:damage*r55DamageScale(p),speed:325,life:4.6,ironRound:round==='pea',hit:new Set(),torchCells:new Set(),...(round==='cherry'?{splash:{damage,radius:1.11}}:{})});p.attackFx=.24;p.r35Shot=.12;}
export function ironImpact(s,b,z,B){r35Event(s,'spark',{x:z.x,y:z.y-30},undefined,.22);if(!z.airborne&&!z.dead&&z.hp>0)z.x+=B.cw*.074;}
function light(s,r,c,getPlant){let n=0;for(let rr=Math.max(0,r-1);rr<=Math.min(s.grid.length-1,r+1);rr++)for(let cc=Math.max(0,c-1);cc<=Math.min(s.grid[rr].length-1,c+1);cc++)if(getPlant(s.grid[rr][cc]?.id)?.lantern)n++;return Math.min(3,n);}
const metal=z=>z.hp>0&&!z.dead&&!z.charmed&&(metalized(z)||z.armor>0&&['bucket','duck-bucket','iron-nut-zombie','football','screen','iron-pea-zombie','ladder'].includes(z.type));
function strip(z,hit){if(pullMetalized(z))return;const damage=z.armor;hit(z,damage);z.armor=0;if(z.type==='bucket'||z.type==='duck-bucket'||z.type==='iron-nut-zombie'||z.type==='football'||z.type==='screen'||z.type==='ladder'){z.type=z.type==='duck-bucket'?'ducky':'normal';}}
export function updateR30Plant(s,p,r,c,dt,B,getPlant,hit){if(!isR30Art(p.id))return false;const x=B.x+(c+.5)*B.cw,y=B.y+(r+.55)*B.ch;
 for(const k of ['r35Shot','r35Air','r35Snipe'])delay(p,k,dt);
 const targets=s.zombies.filter(z=>z.hp>0&&!z.dead&&!z.charmed&&!z.submerged),lane=targets.filter(z=>z.row===r&&z.x>=x&&!z.airborne).sort((a,b)=>a.x-b.x);
 if(p.id==='travel-iron-puff'){delay(p,'fireTimer',dt);if(!p.fireTimer&&lane.length){shot(s,p,r,c,B,x,y,80,'pea');p.fireTimer=2.25;}return true;}
 if(p.id==='travel-iron-team'){delay(p,'fireTimer',dt);delay(p,'ironAir',dt);delay(p,'ironSnipe',dt);
  if(p.ironBurst>0){p.ironGap-=dt;while(p.ironBurst>0&&p.ironGap<=1e-8){shot(s,p,r,c,B,x,y,80,'pea',4-p.ironBurst);p.ironBurst--;p.ironGap+=.09;}}
  if(!p.fireTimer&&!p.ironBurst&&lane.length){shot(s,p,r,c,B,x,y,80);p.ironBurst=3;p.ironGap=.09;p.fireTimer=1;}
  const air=targets.find(z=>z.airborne&&z.x>=x);if(air&&!p.ironAir){const boost=trait(s,14,2)?3:1;for(const z of targets)if(Math.hypot(z.x-air.x,(z.row-air.row)*B.ch)<=B.cw){hit(z,240*boost);if(z.airborne)z.x+=B.cw*(boost===3?.148:.074);}r35Event(s,'air',r35Anchor(p,B,r,c,'air'),{x:air.x,y:air.y-45},.24);p.r35Air=.24;p.ironAir=2;p.attackFx=.24;}
  if(targets.length&&!p.ironSnipe){const boost=trait(s,14,1);let count=boost?1:1;while(boost&&count<8&&Math.random()<1/3)count++;const victims=targets.slice().sort((a,b)=>b.x-a.x).slice(0,count);for(const z of victims){hit(z,boost?1000000:400);r35Event(s,'snipe',r35Anchor(p,B,r,c,'sniper'),{x:z.x,y:z.y-38},.24);}p.r35Snipe=.24;p.r29Beams=victims.map(z=>z.id);p.ironSnipe=boost?7.5:3;p.attackFx=.24;}return true;}
 const king=p.id==='travel-magnet-king',cherry=p.id==='travel-cherry-magnet',n=light(s,r,c,getPlant),radius=(cherry?2.96:[1.48,3.70,4.44,5.18][n])*(king&&trait(s,15,1)?2:1);
 delay(p,'magnetWait',dt);delay(p,'magnetThrow',dt);p.magnetQueue??=[];
 if(!p.magnetWait&&(!cherry||!(p.magnetCount>0))){const close=targets.filter(z=>metal(z)&&Math.hypot(z.x-x,(z.row-r)*B.ch)<radius*B.cw).slice(0,king&&trait(s,15,2)?3:1);if(close.length){for(const z of close){r35Event(s,'metal',{x:z.x,y:z.y-56},r35Anchor(p,B,r,c),.45);strip(z,hit);if(king&&p.magnetQueue.length<24)p.magnetQueue.push({row:z.row,x:z.x,left:3});if(cherry)p.magnetCount=5;if(!king&&!cherry&&n>=2)for(const other of targets)if(Math.hypot(other.x-z.x,(other.row-z.row)*B.ch)<B.cw)hit(other,200);}p.magnetWait=king?.5:cherry?15:[15,11,7.5,5][n];p.attackFx=.24;}}
 if(cherry&&p.magnetCount>0&&!p.magnetThrow&&lane.length){shot(s,p,r,c,B,x,y,300,'cherry');p.magnetCount--;p.magnetThrow=3;}
 if(king){for(const q of p.magnetQueue){q.left-=dt;if(q.left<=1e-8){const target=targets.filter(z=>z.hp>0&&z.row===q.row).sort((a,b)=>Math.abs(a.x-q.x)-Math.abs(b.x-q.x))[0];if(target)r35Event(s,'cherry',r35Anchor(p,B,r,c),{x:target.x,y:target.y-35},.32);if(target)for(const z of targets)if(Math.hypot(z.x-target.x,(z.row-target.row)*B.ch)<=1.11*B.cw)hit(z,300);p.attackFx=.24;}}p.magnetQueue=p.magnetQueue.filter(q=>q.left>1e-8);}
 return true;
}


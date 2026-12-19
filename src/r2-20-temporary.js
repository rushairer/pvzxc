export const TEMP_CLIP='temp-clip', TEMP_CAT='temp-cattail', TEMP_GUN='temp-gatling', TEMP_MELON='temp-melon', TEMP_SUN='temp-sun', LOAN_DOOM='temp-loan-doom', TEMP_SHIELD='temp-shield', TEMP_CONTROL='temp-control', GOLD_SHIELD='gold-shield';
export const DOOM_LOAN=Object.freeze({seconds:10,normal:200,shortfall:300});
export const TEMP_PLANTS=[
 {id:TEMP_CLIP,name:'临时弹夹',cost:25,cooldown:5,desc:'从临时卡槽种下，点击启动。每 0.15 秒向四周每隔 18° 发射一颗豌豆，共 5 轮。'},
 {id:TEMP_CAT,name:'猫尾草临时弹夹',inputs:['cattail',TEMP_CLIP],desc:'升空后伸长尾穗，每 0.1 秒自动发射一颗追踪刺，共 100 颗。'},
 {id:TEMP_GUN,name:'临时机枪弹夹',inputs:['gatling-pea',TEMP_CLIP],desc:'每 0.1 秒发射一颗豌豆，连射 100 颗后自动追加 5 轮环射，每轮 20 颗，间隔 0.15 秒。'},
 {id:TEMP_MELON,name:'临时西瓜弹夹',inputs:['melon',TEMP_CLIP],desc:'初始 50 能量。每 0.2 秒消耗 1 点，在最靠近家门的敌人身上生成西瓜并溅射。无敌人时每 5 秒回 1 点，最多回到 10 点，正好 10 点改产 5 阳光。耗尽即消失。'},
 {id:TEMP_SUN,name:'临时阳光补给',inputs:['sun',TEMP_CLIP],desc:'初始 1000 韧性。每次点击消耗 250 韧性，产出 25 阳光。低于 250 时不能用，正好 250 时产出后消失。空闲不产阳光。'},
 {id:TEMP_SHIELD,name:'临时护盾',inputs:['wall',TEMP_CLIP],hp:6000,desc:'6000 韧性。以毁灭菇3.7格范围判定保护区域，替区域内所有植物承担爆炸伤害。'},
 {id:GOLD_SHIELD,name:'金盾',inputs:[TEMP_SHIELD,'marigold'],hp:10000,pureShield:true,desc:'10000 韧性，无其他效果，纯挡伤害。临时护盾＋金盏花合成。'},
 {id:TEMP_CONTROL,name:'临时控场工具',cost:50,desc:'消耗50阳光，无融合配方。放置后等待僵尸出现，将所有僵尸（包括泳池僵尸）传送到本体位置，然后自身消失。'},
 {id:LOAN_DOOM,name:'贷款毁灭菇',cost:0,cooldown:5,desc:'种下立刻爆炸，不留弹坑。10 秒后阳光至少 200 时扣 200，否则扣 300，可欠至负数。每次独立结算。'}
].map(p=>({...p,icon:p.id,hp:p.hp??(p.id===TEMP_SUN?1000:300),temporaryPlant:true,cooldown:5,ultimate:false,xcOriginal:true}));
// 金盾是「临时护盾＋金盏花」的纯护盾产物，不属于「基础卡＋临时弹夹」体系，
// 单独注册配方，避免破坏按 TEMP_CLIP 模式遍历的卡槽与计价逻辑。
export const TEMP_RECIPES=TEMP_PLANTS.filter(p=>p.inputs&&!p.pureShield);
// 金盾是融合产物，不进入可选临时弹夹卡槽（否则会被当作独立临时卡单独种植）。
export const TEMP_SLOT_IDS=[TEMP_CLIP,LOAN_DOOM,...TEMP_PLANTS.filter(p=>p.id!==TEMP_CLIP&&p.id!==LOAN_DOOM&&!p.pureShield).map(p=>p.id)];
export const tempSeedId=s=>TEMP_SLOT_IDS.includes(s?.tempSeed)?s.tempSeed:TEMP_CLIP;
export const nextTempSeed=s=>TEMP_SLOT_IDS[(TEMP_SLOT_IDS.indexOf(tempSeedId(s))+1)%TEMP_SLOT_IDS.length];
// Fusion products can be bought only through the selected temporary slot.
export const temporarySeed=(id,s)=>id===TEMP_CLIP||id===LOAN_DOOM||(id===s?.tempSeed&&TEMP_SLOT_IDS.includes(id));
export const tempAtPoint=(x,y,s)=>x>=1252&&x<=1409&&y>=56&&y<=146?tempSeedId(s):null;
export function settleLoans(s,dt,notify){
 if(!s.doomLoans?.length)return;
 for(let i=0;i<s.doomLoans.length;i++)s.doomLoans[i]-=dt;
 while(s.doomLoans[0]<=1e-8){
  s.doomLoans.shift();
  const amount=s.sun>=DOOM_LOAN.normal?DOOM_LOAN.normal:DOOM_LOAN.shortfall;
  s.sun-=amount;notify(s,'贷款毁灭菇到期 · 扣除 '+amount+' 阳光');
 }
}

export function tempState(id){
 if(id===TEMP_CONTROL)return {tempClock:0};
 if(id===TEMP_MELON)return {tempEnergy:50,tempIdle:0,tempClock:0};
 if(id===TEMP_CLIP)return {tempActive:false,tempRings:5,tempClock:0};
 if(id===TEMP_CAT||id===TEMP_GUN)return {tempLeft:100,tempRings:id===TEMP_GUN?5:0,tempClock:0};
 return {};
}
export function restoreTemp(p){
 const defaults=tempState(p.id);
 for(const key of ['tempEnergy','tempLeft','tempRings']){
  if(key in defaults)p[key]=Math.min(defaults[key],Math.floor(p[key]));
 }
 if(p.id===TEMP_SUN)return;
 p.tempClock=Math.min(p.tempClock,.2);
 if(p.id===TEMP_MELON)p.tempIdle=Math.min(5,p.tempIdle);
}
function emit(s,p,row,x,y,spec,ring){
 const count=ring?20:1,homing=p.id===TEMP_CAT;
 if(s.bullets.length+count>600)return false;
 const by=y-(homing?54:16);
 for(let i=0;i<count;i++){
  const angle=i*Math.PI/10,dx=Math.cos(angle),dy=Math.sin(angle);
  s.bullets.push({x:x+dx*22,y:by+dy*22,originX:x,originY:by,row,angle,
   speed:325*dx,vy:325*dy,radialPea:ring,tempThorn:homing,homing,antiAir:homing,damage:spec.damage,
   icon:spec.icon,artPlantId:spec.id,life:4.6,range:Infinity,through:false,hit:new Set(),torchCells:new Set()});
 }
 p.attackFx=.1;p.shotsFired+=count;
 return true;
}
function melon(s,p,dt,x,y,api){
 if(p.tempEnergy<=0)return true;
 let target=null;
 for(const z of s.zombies){
  if(z.dead||z.charmed||z.hp<=0)continue;
  if(!target||z.x<target.x)target=z;
 }
 if(!target){
  p.tempClock=0;p.tempIdle+=dt;
  if(p.tempIdle>=5-1e-8){
   p.tempIdle=Math.max(0,p.tempIdle-5);
   if(p.tempEnergy<10)p.tempEnergy++;
   else if(p.tempEnergy===10)api.addSun(s,x,y-30,5);
  }
  return false;
 }
 p.tempIdle=0;p.tempClock+=dt;
 if(p.tempClock<.2-1e-8)return false;
 p.tempClock=Math.max(0,p.tempClock-.2);p.tempEnergy--;p.attackFx=.15;p.shotsFired++;
 const spec=api.getPlant('melon'),cx=target.x,cy=target.y;
 api.hit(s,target,spec.damage);
 for(const z of s.zombies){
  if(Math.hypot(z.x-cx,(z.y-cy)*1.22)<spec.splash.radius*api.width)api.hit(s,z,spec.splash.damage);
 }
 (s.tempMelons??=[]).push({x:cx,y:cy-38,time:s.t});
 return p.tempEnergy<=0;
}
// tick caps dt at 50 ms. Carry fractional time across ticks and pause at the
// projectile limit so a ring can never be split or charged for missing peas.
export function updateTemporary(s,p,row,x,y,dt,api){
 if(p.id===TEMP_SUN||p.id===TEMP_SHIELD)return false;
 if(p.id===TEMP_CONTROL){const targets=s.zombies.filter(z=>!z.dead&&z.hp>0);if(!targets.length)return false;for(const z of targets){z.row=row;z.x=x;z.y=y;z.biting=0;z.eating=false;z.biteFx=0;z.hitFx=.22;}s.message='临时控场工具 · 已传送 '+targets.length+' 只僵尸';s.messageLeft=2.2;return true;}
 if(p.id===TEMP_MELON)return melon(s,p,dt,x,y,api);
 if(p.id===TEMP_CLIP&&!p.tempActive)return false;
 const ring=!p.tempLeft,delay=ring ? .15 : .1;
 if(ring&&!p.tempRings)return true;
 p.tempClock+=dt;
 if(p.tempClock<delay-1e-8)return false;
 if(!emit(s,p,row,x,y,api.getPlant(p.id===TEMP_CAT?'cattail':'pea'),ring)){
  p.tempClock=delay;return false;
 }
 p.tempClock=Math.max(0,p.tempClock-delay);
 if(ring)p.tempRings--;else p.tempLeft--;
 return !p.tempLeft&&!p.tempRings;
}

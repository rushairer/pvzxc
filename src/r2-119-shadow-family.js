// R2-119: 二代暗影家族。数据、配方与战斗规则集中在纯逻辑模块中，
// 由 engine / model / save / render 分别接入，避免循环依赖。
import {pvz2Fx} from './r53-plants.js';

export const BEAM_MOONFLOWER='beam-moonflower';
export const SUPER_MOONFLOWER='super-moonflower';
export const SUMMONER_MOONFLOWER='summoner-moonflower';
export const NIGHTCAP='nightcap';
export const SHADOW_SQUASH='shadow-squash';

export const R2_119_IDS=Object.freeze([BEAM_MOONFLOWER,SUPER_MOONFLOWER,SUMMONER_MOONFLOWER,NIGHTCAP,SHADOW_SQUASH]);
export const R2_119_RECIPE_IDS=Object.freeze([BEAM_MOONFLOWER,SUPER_MOONFLOWER,SUMMONER_MOONFLOWER,SHADOW_SQUASH]);
export const SHADOW_FAMILY_IDS=Object.freeze([
  'shadow-pea','moonflower',BEAM_MOONFLOWER,SUPER_MOONFLOWER,SUMMONER_MOONFLOWER,NIGHTCAP,SHADOW_SQUASH
]);

export const BEAM_SKILL_COOLDOWN=10;
export const SUPER_SKILL_COOLDOWN=10;
export const SUMMONER_SKILL_COOLDOWNS=Object.freeze([10,20,30]);
export const SHADOW_LASER_DAMAGE=40;
export const SHADOW_WAVE_DAMAGE=20;
export const SHADOW_WAVE_SPEED=162.5;
export const NIGHTCAP_DAMAGE=40;
export const NIGHTCAP_INTERVAL=1.5;
export const NIGHTCAP_FORM_TIME=5;
export const NIGHTCAP_FORM_COOLDOWN=30;
export const SHADOW_SQUASH_DAMAGE=1800;
export const SHADOW_SQUASH_RADIUS=.37;
export const SUMMON_SQUASH_DAMAGE=750;
export const SUMMON_SQUASH_TIME=.55;

const premium=(id,name,inputs,data,desc)=>Object.freeze({
  id,name,icon:id,inputs:Object.freeze(inputs.slice()),hp:300,cooldown:30,
  ultimate:true,xcOriginal:true,highCostFusion:true,fusionSunCost:300,...data,desc
});

export const R2_119_PREMIUM_RECIPES=Object.freeze([
  premium(BEAM_MOONFLOWER,'光束月光花',['shadow-pea','moonflower'],{
    hp:300,cooldown:30,beamMoonflower:true
  },'高价融合究极：暗影豌豆射手＋月光花，额外消耗300阳光。300韧性，不产光，也不会让其他暗影植物进入暗影状态。点击免费向自身右上方、右方、右下方各召唤一只临时暗影豌豆（越界跳过），同时发射第一束强化暗影激光，0.4秒后再发射第二束后消失；每束对整行敌人造成40伤害、减速5秒并附加暗影标记。技能冷却10秒，可空放。'),
  premium(SUPER_MOONFLOWER,'超级月光花',['moonflower','moonflower'],{
    hp:300,cooldown:30,superMoonflower:true
  },'高价融合究极：月光花＋月光花，额外消耗300阳光。300韧性，不产光，自身不进入暗影状态。以自身为中心5×5光环让范围内暗影系植物进入暗影状态。点击免费释放暗影光波（冷却10秒）：沿本行向右穿透整行，每只僵尸仅命中1次，造成20伤害并无视防具直扣本体、不剥除防具，附带暗影效果；速度162.5，只攻击地面敌人。'),
  premium(SUMMONER_MOONFLOWER,'召唤师月光花',['beam-moonflower','super-moonflower'],{
    hp:300,cooldown:75,summonerMoonflower:true
  },'高价融合究极：光束月光花＋超级月光花，额外消耗300阳光。300韧性，卡牌冷却75秒，不产光，不保留光环与光波。1秒内连点计数，等待1秒后按点击次数触发对应技能（1/2/3次），三个技能拥有独立冷却条：1次冷却10秒，召唤三只自动瞄准的临时暗影豌豆各发射两束激光；2次冷却20秒，发射特殊暗夜子弹，最多命中10次，每次10伤害、附加暗影效果并击退0.5格（对领袖与免疫控制僵尸也生效）；3次冷却30秒，在前方1格召唤临时暗影窝瓜，斜向追击并砸击750伤害，随后向8个方向各发射3束激光。')
]);

export const SHADOW_SQUASH_RECIPE=Object.freeze({
  id:SHADOW_SQUASH,name:'暗影窝瓜',icon:SHADOW_SQUASH,inputs:Object.freeze(['shadow-pea','squash']),
  hp:300,cooldown:20,ultimate:true,xcOriginal:true,
  squash:{damage:SHADOW_SQUASH_DAMAGE,range:1,radius:SHADOW_SQUASH_RADIUS},
  shadowSquash:true,
  desc:'普通融合究极：暗影豌豆射手＋窝瓜，无额外阳光。300韧性，卡牌冷却20秒；触发条件与普通窝瓜相同，砸击造成1800伤害、半径0.37格并附带暗影效果，随后消失；之后向上下左右与四个斜角共8个方向各连续发射5束强化暗影激光，每束命中造成40伤害、减速5秒并附加暗影标记。'
});

export const R2_119_RECIPES=Object.freeze([
  SHADOW_SQUASH_RECIPE,
  ...R2_119_PREMIUM_RECIPES
]);

export const isShadowFamily=id=>SHADOW_FAMILY_IDS.includes(id);
export const shadowStateExempt=id=>typeof id==='string'&&id.endsWith('moonflower');

const live=z=>!!z&&z.hp>0&&!z.dead&&!z.charmed&&!z.submerged&&!z.r31Soul;
const ground=z=>live(z)&&!z.airborne;

export function applyShadowEffect(z,immune){
  if(!z||z.hp<=0)return;
  if(typeof immune==='function'&&immune(z))return;
  z.slow=Math.max(z.slow||0,5);
  z.r54Shadow=5;
}

export function shadowSquashAreaShadow(s,x,y,B,immune){
  const reach=SHADOW_SQUASH_RADIUS*(B?.cw||BOARD_CW);
  for(const z of s.zombies){
    if(!live(z))continue;
    if(Math.hypot(z.x-x,(z.y-y)*1.22)<reach)applyShadowEffect(z,immune);
  }
}
const BOARD_CW=117;

export function spawnShadowSummons(s,r,c,B,kind,owner){
  const out=[];const col=c+1;
  if(!B||col<0||col>=B.cols)return out;
  s.shadowSummons??=[];
  for(const row of [r-1,r,r+1]){
    if(row<0||row>=B.rows)continue;
    const u={kind,row,col,x:B.x+(col+.5)*B.cw,y:B.y+(row+.55)*B.ch,stage:0,timer:0,shots:0,ownerRow:owner?.row??r,ownerCol:owner?.col??c};
    s.shadowSummons.push(u);out.push(u);
  }
  return out;
}

function boardRight(B){return B.x+B.w+25;}
function rayLength(B,ox,oy,ux,uy){
  const left=B.x-20,right=B.x+B.w+20,top=B.y-20,bottom=B.y+B.h+20;
  let t=Infinity;
  if(Math.abs(ux)>1e-8){const tx=(ux>0?right-left:left-right)/ux;t=Math.min(t,Math.abs((ux>0?right:left)-ox)/Math.abs(ux));}
  if(Math.abs(uy)>1e-8){const ty=(uy>0?bottom:top)/uy;t=Math.min(t,Math.abs((uy>0?bottom:top)-oy)/Math.abs(uy));}
  return Number.isFinite(t)&&t>0?Math.min(t,1500):1200;
}

export function fireShadowRay(s,ox,oy,ux,uy,B,api,minT=0,threshold=26){
  const len=rayLength(B,ox,oy,ux,uy);
  for(const z of s.zombies){
    if(!ground(z))continue;
    const zx=z.x,zy=z.y-35;
    const dx=zx-ox,dy=zy-oy;
    const t=dx*ux+dy*uy;
    if(t<minT||t>len)continue;
    const perp=Math.abs(dx*uy-dy*ux);
    if(perp>threshold)continue;
    api.hit(z,SHADOW_LASER_DAMAGE);
    applyShadowEffect(z,api.immune);
  }
  if(!s.r53Fx||s.r53Fx.length<92)pvz2Fx(s,'shadow-ray',ox,oy,ox+ux*len,oy+uy*len);
}

export function fireShadowLaneLaser(s,row,fromX,y,B,api){
  for(const z of s.zombies){
    if(!ground(z)||z.row!==row||z.x<fromX+8)continue;
    api.hit(z,SHADOW_LASER_DAMAGE);
    applyShadowEffect(z,api.immune);
  }
  if(!s.r53Fx||s.r53Fx.length<92)pvz2Fx(s,'shadow-laser',fromX,y,Math.max(fromX+1,boardRight(B)),y);
}

function nearestZombieTo(s,x,row,B,ignoreRow=false){
  let best=null,bestD=Infinity;
  for(const z of s.zombies){
    if(!ground(z))continue;
    if(ignoreRow&&z.row===row)continue;
    const d=Math.hypot((z.x-x)/B.cw,(z.row-row)*1.0);
    if(d<bestD){bestD=d;best=z;}
  }
  return best;
}

function pickSummonSquashTarget(s,x,row,B){
  let target=null,best=Infinity;
  for(const z of s.zombies){
    if(!ground(z)||z.row!==row)continue;
    const d=Math.abs(z.x-x);
    if(d<best){best=d;target=z;}
  }
  if(target)return target;
  for(const z of s.zombies){
    if(!ground(z)||z.row===row)continue;
    const d=Math.hypot((z.x-x)/B.cw,z.row-row);
    if(d<best){best=d;target=z;}
  }
  return target;
}

function summonerMiddle(B,u){
  const row=u.ownerRow??u.row,col=(u.ownerCol??u.col)+1;
  return {x:B.x+(col+.5)*B.cw,y:B.y+(row+.55)*B.ch};
}

function fireSummonerVolley(s,u,B,api){
  const ox=u.x,oy=u.y-35;
  const mid=summonerMiddle(B,u);
  const target=nearestZombieTo(s,mid.x,u.ownerRow??u.row,B);
  if(target){
    const tx=target.x,ty=target.y-35;
    const dx=tx-ox,dy=ty-oy,d=Math.hypot(dx,dy)||1;
    fireShadowRay(s,ox,oy,dx/d,dy/d,B,api,0,28);
  }else{
    fireShadowRay(s,ox,oy,1,0,B,api,0,30);
  }
}

function slamSummonedSquash(s,u,B,api){
  const damage=SUMMON_SQUASH_DAMAGE,radius=SHADOW_SQUASH_RADIUS;
  api.boom(u.x,u.y,damage,radius);
  shadowSquashAreaShadow(s,u.x,u.y,B,api.immune);
  for(let k=0;k<3;k++)for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    fireShadowRay(s,u.x,u.y-35,Math.cos(a),Math.sin(a),B,api,20,26);
  }
}

export function activateBeamMoonflower(s,p,r,c,B,api){
  if((p.beamCooldown||0)>1e-8){api.message?.('光束月光花技能冷却 '+Math.ceil(p.beamCooldown)+' 秒');return false;}
  p.beamCooldown=BEAM_SKILL_COOLDOWN;p.attackFx=Math.max(p.attackFx||0,.32);
  const spawned=spawnShadowSummons(s,r,c,B,'beam-pea',{row:r,col:c});
  api.message?.(spawned.length?'光束月光花 · 召唤 '+spawned.length+' 只暗影豌豆':'光束月光花 · 空放');
  return true;
}

export function activateSuperMoonflower(s,p,r,c,B,api){
  if((p.waveCooldown||0)>1e-8){api.message?.('超级月光花技能冷却 '+Math.ceil(p.waveCooldown)+' 秒');return false;}
  if(s.bullets.length>=600){api.message?.('弹幕已满，请稍后');return false;}
  p.waveCooldown=SUPER_SKILL_COOLDOWN;p.attackFx=Math.max(p.attackFx||0,.3);
  const bx=B.x+(c+.5)*B.cw+30,by=B.y+(r+.55)*B.ch-38;
  s.bullets.push({x:bx,y:by,originX:bx,originY:by,row:r,artPlantId:SUPER_MOONFLOWER,icon:'shadow-wave',visualKind:'shadow-wave',
    shadowWave:true,damage:SHADOW_WAVE_DAMAGE,life:12,speed:SHADOW_WAVE_SPEED,hit:new Set(),torchCells:new Set()});
  api.message?.('超级月光花 · 暗影光波');
  return true;
}

export function activateSummonerMoonflower(s,p,r,c,B,api){
  const clicks=Math.min(3,(p.summonerClicks||0)+1);
  p.summonerClicks=clicks;p.summonerWait=1;p.attackFx=Math.max(p.attackFx||0,.14);
  if(clicks===1)api.message?.('召唤师月光花 · 1秒内继续点击选择1/2/3技能');
  return true;
}

function castSummonerSkill(s,p,r,c,n,B,api){
  const idx=Math.max(0,Math.min(2,n-1)),field=['skill1Cd','skill2Cd','skill3Cd'][idx],cd=SUMMONER_SKILL_COOLDOWNS[idx];
  if((p[field]||0)>1e-8){api.message?.('召唤师月光花 · '+(idx+1)+'技能冷却 '+Math.ceil(p[field])+' 秒');return false;}
  p[field]=cd;p.attackFx=Math.max(p.attackFx||0,.32);
  if(idx===0){
    spawnShadowSummons(s,r,c,B,'summoner-pea',{row:r,col:c});
    api.message?.('召唤师月光花 · 暗影豌豆齐射');
    return true;
  }
  if(idx===1){
    if(s.bullets.length>=600){p[field]=0;return false;}
    const bx=B.x+(c+.5)*B.cw+32,by=B.y+(r+.55)*B.ch-34;
    s.bullets.push({x:bx,y:by,originX:bx,originY:by,row:r,artPlantId:SUMMONER_MOONFLOWER,icon:'night-bullet',visualKind:'night-bullet',
      nightBullet:true,damage:10,life:20,speed:SHADOW_WAVE_SPEED,hitsLeft:10,nightHitId:-1,nightHitLock:0,hit:new Set(),torchCells:new Set()});
    api.message?.('召唤师月光花 · 暗夜子弹');
    return true;
  }
  const col=c+1,spawnX=B.x+(col+.5)*B.cw,spawnY=B.y+(r+.55)*B.ch;
  const target=pickSummonSquashTarget(s,spawnX,r,B);
  const targetX=target?target.x:spawnX,targetY=target?target.y:spawnY;
  s.shadowSummons??=[];
  s.shadowSummons.push({kind:'shadow-squash-summon',row:r,col,ownerRow:r,ownerCol:c,
    x:spawnX,y:spawnY,targetX,targetY,targetId:target?.id??-1,timeLeft:SUMMON_SQUASH_TIME});
  api.message?.('召唤师月光花 · 暗影窝瓜');
  return true;
}

export function updateShadowFamilyPlant(s,p,spec,r,c,dt,B,api){
  if(!p)return false;
  const id=p.id;
  if(id===BEAM_MOONFLOWER){p.beamCooldown=Math.max(0,(p.beamCooldown||0)-dt);if(p.beamCooldown<1e-8)p.beamCooldown=0;return true;}
  if(id===SUPER_MOONFLOWER){p.waveCooldown=Math.max(0,(p.waveCooldown||0)-dt);if(p.waveCooldown<1e-8)p.waveCooldown=0;return true;}
  if(id===SUMMONER_MOONFLOWER){
    p.skill1Cd=Math.max(0,(p.skill1Cd||0)-dt);p.skill2Cd=Math.max(0,(p.skill2Cd||0)-dt);p.skill3Cd=Math.max(0,(p.skill3Cd||0)-dt);
    for(const k of ['skill1Cd','skill2Cd','skill3Cd'])if(p[k]<1e-8)p[k]=0;
    if((p.summonerClicks||0)>0){
      p.summonerWait=Math.max(0,(p.summonerWait??1)-dt);
      if(p.summonerWait<=1e-8){
        const n=Math.max(1,Math.min(3,p.summonerClicks));
        p.summonerClicks=0;p.summonerWait=0;
        castSummonerSkill(s,p,r,c,n,B,api);
      }
    }
    return true;
  }
  if(id===NIGHTCAP){
    if((p.nightForm||0)>1e-8){
      p.nightForm=Math.max(0,p.nightForm-dt);
      if(p.nightForm<=1e-8){p.nightForm=0;p.nightCooldown=NIGHTCAP_FORM_COOLDOWN;}
    }else if((p.nightCooldown||0)>0){
      p.nightCooldown=Math.max(0,p.nightCooldown-dt);
      if(p.nightCooldown<1e-8)p.nightCooldown=0;
    }
    return false;
  }
  return false;
}

export function activateShadowFamilyPlant(s,p,r,c,B,api){
  if(!p)return false;
  if(p.id===BEAM_MOONFLOWER)return activateBeamMoonflower(s,p,r,c,B,api);
  if(p.id===SUPER_MOONFLOWER)return activateSuperMoonflower(s,p,r,c,B,api);
  if(p.id===SUMMONER_MOONFLOWER)return activateSummonerMoonflower(s,p,r,c,B,api);
  return false;
}

export function advanceShadowSummons(s,dt,B,api){
  const list=s.shadowSummons;
  if(!Array.isArray(list)||!list.length)return;
  const keep=[];
  for(const u of list){
    if(!u||typeof u.kind!=='string')continue;
    if(u.kind==='beam-pea'||u.kind==='summoner-pea'){
      u.timer=(u.timer||0)-dt;
      if(u.timer<=1e-8){
        if(u.kind==='beam-pea')fireShadowLaneLaser(s,u.row,u.x,u.y-35,B,api);
        else fireSummonerVolley(s,u,B,api);
        u.shots=(u.shots||0)+1;
        if(u.shots>=2)continue;
        u.timer=.4;
      }
      keep.push(u);
    }else if(u.kind==='shadow-squash-summon'){
      // Track the chosen zombie's live position instead of its old coordinates.
      let target=u.targetId>=0?s.zombies.find(z=>z.id===u.targetId&&ground(z)):null;
      if(!target)target=pickSummonSquashTarget(s,u.x,u.row,B);
      if(target){u.targetId=target.id;u.targetX=target.x;u.targetY=target.y;}
      else{u.targetId=-1;u.targetX=u.x;u.targetY=u.y;}
      const dx=u.targetX-u.x,dy=u.targetY-u.y,d=Math.hypot(dx,dy);
      const remaining=Math.max(0,Number.isFinite(u.timeLeft)?u.timeLeft:SUMMON_SQUASH_TIME);
      const reach=SHADOW_SQUASH_RADIUS*B.cw*.8;
      if(!target||d<=reach+.001||remaining<=dt+1e-8){
        if(target){u.x=target.x;u.y=target.y;}
        slamSummonedSquash(s,u,B,api);
        continue;
      }
      const step=d*dt/remaining;
      u.timeLeft=remaining-dt;
      u.x+=dx/d*step;u.y+=dy/d*step;keep.push(u);
    }
  }
  s.shadowSummons=keep;
}

export function shadowSquashAfterSlam(s,x,y,B,api){
  shadowSquashAreaShadow(s,x,y,B,api.immune);
  for(let k=0;k<5;k++)for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    fireShadowRay(s,x,y-35,Math.cos(a),Math.sin(a),B,api,20,26);
  }
}

export function nightcapIntercept(p){
  if(!p||p.id!==NIGHTCAP)return false;
  if((p.nightForm||0)>1e-8)return true;
  if((p.nightCooldown||0)<=1e-8){
    p.nightForm=NIGHTCAP_FORM_TIME;p.nightCooldown=0;
    p.attackFx=Math.max(p.attackFx||0,.24);
    return true;
  }
  return false;
}

export function normalizeShadowSummons(list,B){
  if(!Array.isArray(list)||!B)return [];
  const out=[];
  for(const u of list){
    if(!u||typeof u.kind!=='string')continue;
    if(!['beam-pea','summoner-pea','shadow-squash-summon'].includes(u.kind))continue;
    const row=Math.trunc(Number(u.row)),col=Math.trunc(Number(u.col));
    const x=Number(u.x),y=Number(u.y);
    if(!Number.isFinite(x)||!Number.isFinite(y))continue;
    if(row<0||row>=B.rows)continue;
    if(u.kind==='shadow-squash-summon'){
      const targetX=Number(u.targetX),targetY=Number(u.targetY);
      out.push({kind:u.kind,row,col:Number.isFinite(col)?col:0,ownerRow:Number.isInteger(u.ownerRow)?u.ownerRow:row,ownerCol:Number.isInteger(u.ownerCol)?u.ownerCol:Math.max(0,col-1),
        x:Math.max(-200,Math.min(1800,x)),y:Math.max(-200,Math.min(1000,y)),
        targetX:Number.isFinite(targetX)?Math.max(-200,Math.min(1800,targetX)):x,
        targetY:Number.isFinite(targetY)?Math.max(-200,Math.min(1000,targetY)):y,
        targetId:Number.isInteger(u.targetId)?u.targetId:-1,
        timeLeft:Number.isFinite(u.timeLeft)&&u.timeLeft>0?Math.min(SUMMON_SQUASH_TIME,u.timeLeft):SUMMON_SQUASH_TIME});
    }else{
      if(col<0||col>=B.cols)continue;
      out.push({kind:u.kind,row,col,x:Math.max(0,Math.min(1600,x)),y:Math.max(0,Math.min(900,y)),
        stage:Math.max(0,Math.min(2,Math.trunc(Number(u.stage)||0))),
        timer:Math.max(0,Math.min(1,Number.isFinite(u.timer)?u.timer:0)),
        shots:Math.max(0,Math.min(2,Math.trunc(Number(u.shots)||0))),
        ownerRow:Number.isInteger(u.ownerRow)?u.ownerRow:row,
        ownerCol:Number.isInteger(u.ownerCol)?u.ownerCol:Math.max(0,col-1)});
    }
  }
  return out.slice(0,64);
}

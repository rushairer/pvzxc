// Per-instance combat attribution. No object reference is written into a save;
// projectile ownership survives movement and reloads via a numeric ID.
const active=new WeakMap();
export const R96_TRAITS=Object.freeze({'双重收获':'植物产生的阳光×2（天空阳光不变）','越战越勇':'单株每击杀10只敌人，伤害+5%，最多+100%','植物回收':'铲除返还本体正常价格的50%','融合治疗':'成功融合后本体恢复满韧性','冷却革命':'在原有规则上卡牌冷却再减半','极限挑战':'僵尸韧性和护甲×2，击杀积分奖励×2'});
export const hasR96Trait=(s,name)=>s?.mode==='travel'&&s.classic?.traits?.includes(name)===true;
export function statFor(s,p){
 if(!p||!s)return null;s.r96Stats??={};s.r96Seq??=0;
 if(!Number.isInteger(p.r96Id)||p.r96Id<=0||s.r96Stats[p.r96Id]?.plantId!==p.id){p.r96Id=++s.r96Seq;s.r96Stats[p.r96Id]={plantId:p.id,damage:0,kills:0,sun:0};}
 return s.r96Stats[p.r96Id];
}
const source=s=>active.get(s);
const row=s=>s.r96Stats?.[source(s)?.id];
export function damageScaleForStats(q,veteran){return veteran?1+Math.min(20,Math.floor((q?.kills||0)/10))*.05:1;}
export function sourceDamageScale(s){return hasR96Trait(s,'越战越勇')?damageScaleForStats(row(s),true):1;}
export const plantSunAmount=(s,a,sky=false)=>!sky&&hasR96Trait(s,'双重收获')?a*2:a;
export function creditPlantSun(s,a){const q=row(s);if(q&&a>0)q.sun+=a;}
function recordDamage(q,z,before,ctx){
 if(!q||z.charmed||z.dead||!(before>0))return 0;
 const n=Math.max(0,before-Math.max(0,z.hp));if(!n)return 0;q.damage+=n;
 if(ctx?.tracking){ctx.accounted??=new Map();ctx.accounted.set(z,(ctx.accounted.get(z)||0)+n);}
 if(z.hp<=0){q.kills++;if(ctx?.tracking){ctx.killed??=new Set();ctx.killed.add(z);}}
 return n;
}
export function recordPlantDamage(s,z,before){return recordDamage(row(s),z,before,source(s));}
// Ordinary colony spores never run other source-dependent effects. Credit
// their exact single-hit damage straight to the original owner without
// allocating a temporary WeakMap context for every collision.
export function recordDirectBulletDamage(q,z,before){return recordDamage(q,z,before,null);}
export function withPlantSource(s,p,fn,projectileOnly=false){
 if(!p)return fn();statFor(s,p);
 const prior=source(s),start=s.bullets.length,ctx={id:p.r96Id,tracking:true,accounted:null,killed:null};
 // Snapshot only living enemy HP. This also covers direct one-shot skills
 // and specialized plant routines that do not pass through the main damage API.
 const enemies=projectileOnly?null:[];if(enemies)for(const z of s.zombies)if(z.hp>0&&!z.charmed&&!z.dead)enemies.push(z,z.hp);
 active.set(s,ctx);
 try{return fn();}finally{
  const q=s.r96Stats[ctx.id];
  for(let i=0;enemies&&i<enemies.length;i+=2){const z=enemies[i],before=enemies[i+1];
   const remainder=Math.max(0,before-Math.max(0,z.hp)-(ctx.accounted?.get(z)||0));
   if(remainder>0&&!z.charmed){let extra=0;if(z.hp>0&&hasR96Trait(s,'越战越勇')){extra=Math.min(z.hp,remainder*(sourceDamageScale(s)-1));z.hp-=extra;z.armor=Math.max(0,(z.armor||0)-extra);}
    q.damage+=remainder+extra;if(z.hp<=0&&!ctx.killed?.has(z))q.kills++;}
  }
  for(let i=start;i<s.bullets.length;i++){const b=s.bullets[i];if(!b.hostile&&!b.r96Owner)b.r96Owner=ctx.id;}
  if(prior)active.set(s,prior);else active.delete(s);
 }
}
export function beginBulletSource(s,b){const prior=source(s);if(!b.hostile&&s.r96Stats?.[b.r96Owner])active.set(s,{id:b.r96Owner});else active.delete(s);return prior;}
export function endBulletSource(s,prior){if(prior)active.set(s,prior);else active.delete(s);}

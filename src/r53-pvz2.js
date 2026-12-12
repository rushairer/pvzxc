// R53: independent XC second-generation plants. Original procedural art.
const seed=(id,name,cost,icon,stats,desc)=>Object.freeze({id,name,cost,icon,hp:300,cooldown:7.5,xcOriginal:true,...stats,desc});
export const PVZ2_SEEDS=Object.freeze([
 seed('xc-snapdragon','火龙草',150,'fire-pea',{damage:30,interval:1.5,range:2.5},'喷火攻击前方三行两列，解除冰冻。'),
 seed('xc-electric-pea','电能豌豆射手',200,'pea',{damage:40,interval:1.5,pierce:true},'穿透电能豌豆，首次命中向附近两只僵尸连锁电击。'),
 seed('xc-moonflower','月光花',75,'sun',{sun:25,sunInterval:25},'产生25阳光，相邻月光花使产量增至50，强化周围八格暗影植物。'),
 seed('xc-shadow-pea','暗影豌豆射手',125,'pea',{damage:20,interval:1.5},'月光花强化后发射30伤害穿透弹并减速。'),
 seed('xc-lightning-reed','闪电芦苇',125,'pea',{damage:10,interval:1},'攻击本行及相邻行，闪电最多传导至另外两只僵尸。'),
 seed('xc-cold-dragon','冰龙草',175,'ice-pea',{damage:30,interval:1.5,range:2.5},'喷射寒气，覆盖前方三行两列并减速5秒。'),
 seed('xc-thunder-dragon','雷龙草',150,'pea',{damage:40,interval:1.5},'发射闪电球，对附近敌人造成25溅射伤害及短暂麻痹。'),
 seed('xc-primal-pea','原始豌豆射手',175,'pea',{damage:50,interval:2},'石质豌豆造成50伤害，50%概率击退一格。'),
 seed('xc-goo-pea','毒液豌豆射手',125,'pea',{damage:20,interval:1.5},'命中叠加持续5秒的毒液，每层每秒6伤害，最多5层。')
]);
export const PVZ2_IDS=Object.freeze(PVZ2_SEEDS.map(p=>p.id));
const live=z=>z.hp>0&&!z.dead&&!z.charmed&&!z.airborne&&!z.submerged;
const point=z=>({x:z.x,y:z.y-38});
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const moonNear=(s,r,c)=>s.grid.some((row,rr)=>Math.abs(rr-r)<=1&&row.some((p,cc)=>Math.abs(cc-c)<=1&&(rr!==r||cc!==c)&&p?.id==='xc-moonflower'&&p.hp>0));
function fx(s,kind,a,b){
 const list=s.r53Fx??=[];if(list.length>=96)list.shift();
 list.push({kind,a,b,end:s.t+.24});
}
export function prunePVZ2Fx(s){if(s.r53Fx?.length)s.r53Fx=s.r53Fx.filter(f=>f.end>s.t);}
function chain(s,first,damage,B,hit,excluded=new Set(),max=2,kind='electric'){
 let from=first;excluded.add(first.id);
 for(let i=0;i<max;i++){
  const target=s.zombies.filter(z=>live(z)&&!excluded.has(z.id)&&dist(z,from)<=1.65*B.cw).sort((a,b)=>dist(a,from)-dist(b,from)||a.id-b.id)[0];
  if(!target)break;
  hit(s,target,damage);fx(s,kind,point(from),point(target));excluded.add(target.id);from=target;
 }
}
export function updatePVZ2Plant(s,p,spec,r,c,dt,B,api){
 if(!PVZ2_IDS.includes(p.id))return false;
 const x=B.x+(c+.5)*B.cw,y=B.y+(r+.55)*B.ch,origin={x:x+32,y:y-24};
 p.boostLeft=Math.max(0,(p.boostLeft||0)-dt);
 const powered=moonNear(s,r,c);p.r53Powered=powered;
 if(p.id==='xc-moonflower'){
  p.sunTimer-=dt;if(p.sunTimer<=1e-8){api.sun(s,x-(powered?12:0),y-45,25);if(powered)api.sun(s,x+12,y-45,25);p.sunTimer=spec.sunInterval*(p.boostLeft>0?.7:1);p.attackFx=.24;}return true;
 }
 p.fireTimer=Math.max(0,p.fireTimer-dt);if(p.fireTimer>1e-8)return true;
 const dragon=p.id==='xc-snapdragon'||p.id==='xc-cold-dragon',reed=p.id==='xc-lightning-reed';
 const targets=s.zombies.filter(z=>live(z)&&(dragon||reed?Math.abs(z.row-r)<=1:z.row===r)&&z.x>=x-10&&(!dragon||z.x<=x+spec.range*B.cw)).sort((a,b)=>a.x-b.x||a.id-b.id);
 if(!targets.length)return true;
 if(dragon){
  const cold=p.id==='xc-cold-dragon';
  for(const z of targets){api.hit(s,z,spec.damage);if(!api.immune(z)){if(cold)z.slow=Math.max(z.slow||0,5);else{z.frozen=0;z.slow=0;z.frost=0;z.frostCycle=false;}}fx(s,cold?'ice':'fire',origin,point(z));}
 }else if(reed){
  const z=targets[0];api.hit(s,z,spec.damage);fx(s,'electric',origin,point(z));chain(s,z,spec.damage,B,api.hit);
 }else if(p.id==='xc-shadow-pea'&&powered)api.shoot(s,p,{...spec,damage:30,pierce:true},r,c);
 else api.shoot(s,p,spec,r,c);
 p.attackFx=.24;p.fireTimer=spec.interval*(p.boostLeft>0?.55:1);
 return true;
}
export function pvz2Impact(s,b,z,B,api,random=Math.random){
 if(!PVZ2_IDS.includes(b.artPlantId))return;
 switch(b.artPlantId){
  case 'xc-electric-pea':if(b.hit.size===1){fx(s,'electric',{x:b.x-30,y:b.y},point(z));chain(s,z,12,B,api.hit,b.hit);}break;
  case 'xc-shadow-pea':if(b.through&&!api.immune(z))z.slow=Math.max(z.slow||0,3);break;
  case 'xc-thunder-dragon':
   for(const other of s.zombies){if(other!==z&&live(other)&&dist(other,z)<=B.cw){api.hit(s,other,25);if(!api.immune(other))other.butter=Math.max(other.butter||0,.5);fx(s,'electric',point(z),point(other));}}
   if(!api.immune(z))z.butter=Math.max(z.butter||0,.5);
   fx(s,'electric',{x:b.x-25,y:b.y},point(z));break;
  case 'xc-primal-pea':if(live(z)&&!api.immune(z)&&!api.leader(z)&&random()<.5){z.x=Math.max(z.x,Math.min(z.x+B.cw,B.x+B.w+40));z.biting=0;}break;
  case 'xc-goo-pea':if(live(z)){const stacks=normalizePVZ2Poison(z.r53Poison);if(stacks.length===5)stacks.shift();stacks.push(5);z.r53Poison=stacks;}break;
 }
}
export function normalizePVZ2Poison(raw){return Array.isArray(raw)?raw.filter(v=>Number.isFinite(v)&&v>0).slice(-5).map(v=>Math.min(5,v)):[];}
export function tickPVZ2Poison(s,z,dt,hit){
 if(!z.r53Poison?.length)return;
 if(z.charmed||z.hp<=0){z.r53Poison=[];return;}
 const stacks=normalizePVZ2Poison(z.r53Poison);
 hit(s,z,stacks.reduce((sum,v)=>sum+6*Math.min(dt,v),0));
 z.r53Poison=stacks.map(v=>v-dt).filter(v=>v>1e-8);
}

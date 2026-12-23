// R86: ten freely selectable PvZ2 travel plants; true powered shadow beam.
// All tuning other than the agreed sun costs is project-specific, not a claim of PvZ2 parity.
const plant=(id,name,cost,data,desc)=>Object.freeze({id,name,icon:id,cost,cooldown:7.5,hp:300,...data,desc});
export const PVZ2_SEEDS=Object.freeze([
 plant('snapdragon','火龙草',150,{damage:30,interval:1.5,r53Mode:'fire'},'每1.5秒喷火，攻击前方三行两格，解冻并灼烧。'),
 plant('electric-pea','电能豌豆射手',200,{damage:20,interval:1.5,pierce:true,r53Mode:'electric'},'电能豌豆穿透整行，每颗最多额外电击3个附近目标。'),
 plant('moonflower','月光花',75,{sun:25,sunInterval:24,r53Mode:'moon'},'每24秒产25阳光；相邻暗影植物每株+25，最多100；强化周围八格暗影豌豆。'),
 plant('shadow-pea','暗影豌豆射手',125,{damage:30,interval:1.5,r53Mode:'shadow'},'普通豌豆30伤害；月光花强化后整行紫色激光40伤害，减速5秒。'),
 plant('lightning-reed','闪电芦苇',125,{damage:20,interval:1.4,r53Mode:'reed'},'攻击本行或相邻行前方僵尸，并连锁至最多2个其他目标。'),
 plant('cold-snapdragon','冰龙草',175,{damage:30,interval:1.5,r53Mode:'ice'},'前方三行两格范围30伤害，减速8秒。'),
 plant('thunder-snapdragon','雷龙草',150,{damage:40,interval:1.8,r53Mode:'thunder'},'发射雷球，命中后对附近僵尸溅射20伤害、短暂麻痹。'),
 plant('primal-pea','原始豌豆射手',175,{damage:50,interval:1.9,r53Mode:'primal'},'50伤害重型豌豆，30%概率击退普通地面僵尸。'),
 plant('goo-pea','毒液豌豆射手',125,{damage:20,interval:1.5,r53Mode:'goo'},'命中叠加5秒毒素，每层每秒6伤害，最多5层。'),
 plant('spore-shroom','孢子菇',75,{damage:50,interval:2.9,cooldown:5,lob:true,r53Mode:'spore'},'每2.9秒抛射50伤害孢子；孢子直接击杀僵尸时，在可种植的死亡格免费繁殖一株孢子菇。'),
 plant('coconut-cannon','椰子加农炮',400,{damage:900,interval:15,r53Mode:'coconut',manual:true,splash:{damage:300,radius:1.35}},'二代植物：点击炮身手动发射椰子炮弹，直线命中后爆炸并溅射；发射后装填15秒。'),
 plant('boomerang-shooter','回旋镖射手',175,{damage:20,interval:2.85,r53Mode:'boomerang',pierce:true},'二代植物：投出实体回旋镖，去程最多命中3只僵尸后折返；回程最多再命中3只，随后飞回植物。'),
 plant('bamboo-shoot','竹笋',175,{damage:30,interval:3,r53Mode:'bamboo'},'二代中国版植物：僵尸进入前方4格范围后潜入地下，从地底向前突刺，对一组僵尸造成伤害。'),
 plant('nightcap','暗夜菇',175,{damage:40,interval:1.5,cooldown:10,r53Mode:'nightcap'},'每1.5秒向本行发射40伤害暗夜子弹，命中附带暗影效果；受到攻击或控制时免疫该次效果并进入5秒暗夜形态，期间不受伤害且可正常攻击，形态结束后冷却30秒。')
]);
export const PVZ2_IDS=Object.freeze(PVZ2_SEEDS.map(p=>p.id));
export const isPvz2=id=>PVZ2_IDS.includes(id);
const live=z=>z.hp>0&&!z.dead&&!z.charmed&&!z.submerged&&!z.r31Soul;
const ground=z=>live(z)&&!z.airborne;
const near=(a,b,B)=>Math.hypot((a.x-b.x)/B.cw,a.row-b.row);
function around(s,r,c,id){let n=0;for(let rr=r-1;rr<=r+1;rr++)for(let cc=c-1;cc<=c+1;cc++)if((rr!==r||cc!==c)&&s.grid[rr]?.[cc]?.id===id&&s.grid[rr][cc].hp>0)n++;return n;}
function aroundShadow(s,r,c){let n=0;for(let rr=r-1;rr<=r+1;rr++)for(let cc=c-1;cc<=c+1;cc++){if(rr===r&&cc===c)continue;const q=s.grid[rr]?.[cc];if(q&&q.hp>0&&['shadow-pea','nightcap','shadow-squash'].includes(q.id))n++;}return n;}
function superMoonAround(s,r,c){for(let rr=Math.max(0,r-2);rr<=Math.min((s.grid.length||5)-1,r+2);rr++)for(let cc=Math.max(0,c-2);cc<=Math.min((s.grid[rr]?.length||9)-1,c+2);cc++){if(rr===r&&cc===c)continue;const p=s.grid[rr]?.[cc];if(p&&p.hp>0&&p.id==='super-moonflower')return true;}return false;}
export const shadowPowered=(s,r,c)=>around(s,r,c,'moonflower')>0||superMoonAround(s,r,c);
export const inShadowAura=(s,r,c)=>shadowPowered(s,r,c);
const MUZZLES={snapdragon:[43,-60],'cold-snapdragon':[43,-60],'thunder-snapdragon':[43,-60],'electric-pea':[44,-64],'shadow-pea':[44,-56],'primal-pea':[44,-62],'goo-pea':[44,-62],'lightning-reed':[-8,-101],'spore-shroom':[33,-91],'small-spore-shroom':[24,-62]};
export function pvz2Muzzle(p,B,r,c){const a=MUZZLES[p.id]||[0,-45],scale=B.rows===6?.8:.9;return {x:B.x+(c+.5)*B.cw+a[0]*scale,y:B.y+(r+.78)*B.ch+a[1]*scale-(p.platform?8:0)};}
export function pvz2Fx(s,kind,x,y,tx,ty){s.r53Fx??=[];if(s.r53Fx.length>=96)return;const duration=kind==='shadow-laser'?.42:kind==='fire'||kind==='ice'?.48:kind==='thunder'?.40:.32;s.r53Fx.push({kind,x,y,tx,ty,left:duration,duration});}
export function prunePvz2Fx(s,dt){if(s.r53Fx)s.r53Fx=s.r53Fx.filter(f=>(f.left-=dt)>0);}
function arc(s,from,to){pvz2Fx(s,'electric',from.x,from.y-35,to.x,to.y-35);}
function chain(s,first,B,damage,max,used,hit){let prev=first;used.add(first.id);for(let i=0;i<max;i++){const target=s.zombies.filter(z=>ground(z)&&!used.has(z.id)&&near(prev,z,B)<=1.65).sort((a,b)=>near(prev,a,B)-near(prev,b,B))[0];if(!target)break;used.add(target.id);hit(target,damage);arc(s,prev,target);prev=target;}}
export function updatePvz2Plant(s,p,spec,r,c,dt,B,api){
 if(!isPvz2(p.id)&&p.id!=='small-spore-shroom')return false;
 const x=B.x+(c+.5)*B.cw,y=B.y+(r+.55)*B.ch;
 p.boostLeft=Math.max(0,(p.boostLeft||0)-dt);
 if(spec.r53Mode==='moon'){
  const n=aroundShadow(s,r,c);p.sunTimer-=dt;
  if(p.sunTimer<=0){api.sun(x,y-45,25+25*Math.min(3,n));p.sunTimer=spec.sunInterval*(p.boostLeft>0?.7:1);p.attackFx=.3;}return true;
 }
 const powered=spec.r53Mode==='shadow'&&shadowPowered(s,r,c);
 if(spec.r53Mode==='shadow')p.r53Powered=powered;
 const muzzle=pvz2Muzzle(p,B,r,c);
 if(spec.r53Mode==='coconut'){p.coconutReload=Math.max(0,(p.coconutReload||0)-dt);return true;}
 p.fireTimer-=dt;if(p.fireTimer>1e-8)return true;
 const mode=spec.r53Mode,short=mode==='fire'||mode==='ice',reed=mode==='reed';
 const targets=s.zombies.filter(z=>ground(z)&&z.x>=x+(short?-10:(mode==='spore'||mode==='small-spore')?0:8)&&Math.abs(z.row-r)<=(short||reed?1:0)&&(!short||z.x<=x+2*B.cw)).sort((a,b)=>a.x-b.x);
 if(!targets.length){p.fireTimer=0;return true;}
 if(!short&&!reed&&!powered&&s.bullets.length>=600){p.fireTimer=.05;return true;}
 if(mode==='bamboo'){
  const group=targets.filter(z=>z.x<=x+4*B.cw).slice(0,4);
  if(group.length){for(const z of group){api.hit(z,spec.damage);pvz2Fx(s,'bamboo-burrow',x+18,y+13,z.x,y+13);}p.bambooBurrowFx=.72;p.attackFx=.32;}
 }else if(mode==='boomerang'){
  api.shoot({...spec,pierce:true});
  const b=s.bullets.at(-1);if(b?.artPlantId===p.id){b.boomerang=true;b.boomerangTurnX=b.x+4.5*B.cw;b.boomerangOriginX=b.x;b.boomerangReturn=false;b.boomerangHits=0;b.boomerangMaxHits=3;b.through=true;}
 }else if(short){
  for(const z of targets){api.hit(z,spec.damage);if(mode==='fire'){z.slow=0;z.frost=0;z.frostCycle=false;if(!(z.butter>0))z.frozen=0;z.r54Frost=0;z.burn=Math.max(z.burn||0,3);}else if(!api.immune(z)){z.slow=Math.max(z.slow||0,8);z.r54Frost=8;}}
  for(let rr=Math.max(0,r-1);rr<=Math.min(B.rows-1,r+1);rr++)pvz2Fx(s,mode,muzzle.x,muzzle.y,Math.min(B.x+B.w+30,x+2*B.cw),B.y+(rr+.55)*B.ch-35);
 }else if(reed){
  const first=targets[0];api.hit(first,spec.damage);pvz2Fx(s,'electric',muzzle.x,muzzle.y,first.x,first.y-35);chain(s,first,B,12,2,new Set(),api.hit);
 }else if(powered){
  // Real instantaneous lane beam, not a reskinned projectile.
  for(const z of targets){api.hit(z,40);if(!api.immune(z)){z.slow=Math.max(z.slow||0,5);z.r54Shadow=5;}}
  pvz2Fx(s,'shadow-laser',muzzle.x,muzzle.y,Math.max(muzzle.x,B.x+B.w+25),muzzle.y);
 }else{
  api.shoot(spec);
 }
 p.attackFx=.32;p.fireTimer=spec.interval*(p.boostLeft>0?.55:1);return true;
}
// Use the existing projectile direct-hit path; only additional effects live here.
export function pvz2Impact(s,b,z,B,api){
 if(!isPvz2(b.artPlantId))return;
 switch(b.artPlantId){
 case 'electric-pea':{
  const used=new Set([...(b.r53ArcIds||[]),...b.hit]);const original=new Set(used);
  const remaining=3-(b.r53ArcIds?.length||0);
  if(remaining>0)chain(s,z,B,12,remaining,used,api.hit);
  b.r53ArcIds=[...(b.r53ArcIds||[]),...[...used].filter(id=>!original.has(id))].slice(0,3);break;
 }
 case 'shadow-pea':if(b.r53Powered&&!api.immune(z)){z.slow=Math.max(z.slow||0,5);z.r54Shadow=5;}break;
 case 'nightcap':if(!api.immune(z)){z.slow=Math.max(z.slow||0,5);z.r54Shadow=5;}break;
 case 'thunder-snapdragon':
  pvz2Fx(s,'thunder',z.x,z.y-38,z.x,z.y-38);
  if(!api.immune(z))z.frozen=Math.max(z.frozen||0,.5);
  for(const other of s.zombies)if(other!==z&&ground(other)&&near(z,other,B)<=1.15){api.hit(other,20);if(!api.immune(other))other.frozen=Math.max(other.frozen||0,.5);arc(s,z,other);}pvz2Fx(s,'electric',z.x-20,z.y-55,z.x+30,z.y-25);break;
 case 'primal-pea':
  if(z.hp>0&&ground(z)&&!api.immune(z)&&!api.leader(z)&&(api.random||Math.random)()<.3){z.x=Math.min(B.x+B.w+100,z.x+.65*B.cw);z.biting=0;pvz2Fx(s,'stone',z.x-.65*B.cw,z.y-35,z.x,z.y-35);}break;
 case 'goo-pea':
  if(z.hp>0){z.r53Poison=[...(z.r53Poison||[]).filter(v=>v>0).slice(-4),5];pvz2Fx(s,'goo',z.x-10,z.y-45,z.x+18,z.y-50);}break;
 }
}
export function tickPvz2Poison(z,dt,hit){if(!z.r53Poison?.length||z.hp<=0||z.charmed)return;const old=z.r53Poison;const damage=old.reduce((sum,v)=>sum+6*Math.min(dt,v),0);z.r53Poison=old.map(v=>Math.max(0,v-dt)).filter(v=>v>1e-8);if(damage>0)hit(z,damage);}

export function tickPvz2VisualStatus(z,dt){if(z.r54Frost>0)z.r54Frost=Math.max(0,Math.min(z.slow||0,z.r54Frost-dt));if(z.r54Shadow>0)z.r54Shadow=Math.max(0,Math.min(z.slow||0,z.r54Shadow-dt));}

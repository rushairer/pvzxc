// XC originals: magnetic energy, underground/above-ground mine and timed
// full-board fields. Simulation frames use a fixed 60 Hz reference.
import {metalized,pullMetalized} from './r2-113-recent-plants.js';
export const NUCLEAR_MAGNET='nuclear-magnet-shroom',MAGNETIC_MINE='magnetic-field-mine',ULTIMATE_MAGNETIC_MINE='ultimate-nuclear-magnetic-mine';
export const MAGNETIC_IDS=Object.freeze([NUCLEAR_MAGNET,MAGNETIC_MINE,ULTIMATE_MAGNETIC_MINE]);
export const SUPERSEDED_MAGNET_RECIPES=new Set(['doom-magnet','v6-potato-magnet']);
const item=(id,name,inputs,ultimate,desc)=>Object.freeze({id,name,inputs:Object.freeze(inputs),icon:id,hp:300,cooldown:50,ultimate,xcOriginal:true,low:id!==NUCLEAR_MAGNET,...(id===MAGNETIC_MINE?{}:{magnet:Object.freeze({interval:15,range:3})}),desc});
export const MAGNETIC_RECIPES=Object.freeze([
 item(NUCLEAR_MAGNET,'核磁菇',['doom','magnet'],false,'初始及上限100能量，每秒恢复1；每次吸铁消耗25并触发毁灭菇范围爆炸（不留坑）。耗尽后再次无坑自爆并消失。'),
 item(MAGNETIC_MINE,'磁场地雷',['potato','magnet'],false,'像土豆雷一样武装并由接触触发；全场磁场5秒，每帧对金属僵尸造成1点无视防具伤害；结束剥离防具且造成最大韧性50%伤害（含领袖、控免和金属化僵尸）。'),
 item(ULTIMATE_MAGNETIC_MINE,'究极核磁地雷',[NUCLEAR_MAGNET,MAGNETIC_MINE],true,'地下每次吸铁触发无坑毁灭爆炸，最多10次；吸满或僵尸靠近出土，能量100，每次吸铁耗10并爆炸，不恢复。耗尽或触碰触发全场磁场10秒，每帧5点无视防具伤害，结束剥离防具并秒杀所有金属僵尸（含领袖）。')
]);
export function magneticPlantState(id){
 if(id===NUCLEAR_MAGNET)return {xcMagEnergy:100,xcMagRegen:0,xcMagFx:0};
 if(id===MAGNETIC_MINE)return {xcMagFx:0};
 if(id===ULTIMATE_MAGNETIC_MINE)return {xcMagEnergy:100,xcMagAbsorbed:0,xcMagSurfaced:false,xcMagFx:0};
 return {};
}
const live=z=>z.hp>0&&!z.dead&&!z.charmed&&!z.r31Soul;
const armoredMetal=new Set(['bucket','duck-bucket','screen','football','ladder','iron-nut-zombie','black-football-nut','football-general','obsidian-garg']);
const metalBody=new Set(['iron-pea-zombie','iron-nut-zombie','gold-box','silver-box','zomboni','catapult','bobsled','digger','pogo','jack','mecha-nut','ultimate-mecha-nut','black-football-nut','football-general','zomboss']);
export function magneticTarget(z,types){
 return live(z)&&(metalized(z)||metalBody.has(z.type)||(z.armor>0&&(types[z.type]?.metal===true||armoredMetal.has(z.type))));
}
function absorbable(z,types){return live(z)&&(metalized(z)||(z.armor>0&&(types[z.type]?.metal===true||armoredMetal.has(z.type))));}
function stripArmor(z){
 const n=Math.min(Math.max(0,z.armor||0),Math.max(0,z.hp));
 z.hp=Math.max(0,z.hp-n);z.armor=0;z.armorMax=0;z.shield=false;
 return n;
}
function absorb(z){if(!pullMetalized(z))stripArmor(z);z.hitFx=.26;}
function bypassArmor(z,amount){
 // Total HP includes armor in this engine. A direct body hit preserves the
 // armor until the unprotected body dies, even for control-immune leaders.
 const body=Math.max(0,z.hp-Math.max(0,z.armor||0));
 if(amount>=body-1e-8){z.hp=0;z.armor=0;z.armorMax=0;z.nestOpened=false;}
 else z.hp-=amount;
 z.hitFx=.1;
}
export function startMagneticField(s,p,ultimate){
 (s.xcMagneticFields??=[]).push({ultimate,left:ultimate?10:5,frame:0,owner:p.r96Id||0});
}
export function advanceMagneticFields(s,dt,types,record){
 const fields=s.xcMagneticFields;if(!fields?.length||dt<=0)return;
 // One roster scan per active field and step; batch subframes because the
 // fixed damage has no per-hit modifier, and never depend on display FPS.
 for(const f of fields){
  const elapsed=Math.min(f.left,dt);f.left=Math.max(0,f.left-elapsed);
  f.frame+=elapsed*60;const frames=Math.floor(f.frame+1e-8);f.frame=Math.max(0,f.frame-frames);
  const done=f.left<=1e-8;
  if(!frames&&!done)continue;
  const damage=frames*(f.ultimate?5:1);
  for(const z of s.zombies){
   if(!magneticTarget(z,types))continue;
   const before=z.hp;
   if(damage>0)bypassArmor(z,damage);
   if(done&&z.hp>0){
    stripArmor(z);
    if(f.ultimate){z.hp=0;z.nestOpened=false;}
    else if(z.hp>0)bypassArmor(z,z.maxHp*.5);
    z.hitFx=.26;
   }
   record?.(f.owner,z,before);
  }
 }
 s.xcMagneticFields=fields.filter(f=>f.left>1e-8);
}
export function updateMagneticPlant(s,p,r,c,dt,B,api){
 if(!MAGNETIC_IDS.includes(p.id))return false;
 p.xcMagFx=Math.max(0,(p.xcMagFx||0)-dt);
 const x=B.x+(c+.5)*B.cw,y=B.y+(r+.55)*B.ch;
 const ultimate=p.id===ULTIMATE_MAGNETIC_MINE;
 const contact=()=>s.zombies.some(z=>live(z)&&!z.airborne&&!z.submerged&&z.row===r&&Math.abs(z.x-x)<43);
 const near=()=>s.zombies.some(z=>live(z)&&!z.airborne&&!z.submerged&&z.row===r&&Math.abs(z.x-x)<B.cw);
 const field=()=>{startMagneticField(s,p,ultimate);api.effect(x,y,ultimate?'#f4c65b':'#83e6ff');api.remove();};
 if(p.id===MAGNETIC_MINE){if(p.age>=api.armTime&&contact())field();return true;}
 if(p.id===NUCLEAR_MAGNET){
  // Store the fractional second so energy and reload survive save/resume.
  p.xcMagRegen+=dt;
  while(p.xcMagRegen>=1-1e-8){p.xcMagRegen=Math.max(0,p.xcMagRegen-1);p.xcMagEnergy=Math.min(100,p.xcMagEnergy+1);}
 }
 if(ultimate&&!p.xcMagSurfaced&&(p.xcMagAbsorbed>=10||near())){
  p.xcMagSurfaced=true;p.xcMagEnergy=100;p.xcMagFx=.5;
 }
 if(ultimate&&p.xcMagSurfaced&&contact()){field();return true;}
 p.magnetTimer=Math.max(0,p.magnetTimer-dt);
 if(p.magnetTimer>1e-8)return true;
 const z=s.zombies.find(z=>absorbable(z,api.types)&&Math.hypot(z.x-x,(z.row-r)*B.ch)<api.range*B.cw);
 if(!z){p.magnetTimer=1;return true;}
 absorb(z);p.xcMagFx=.5;p.attackFx=.3;p.magnetTimer=api.interval;
 api.pull(z,x,y);
 api.blast(x,y); // same blast strength and radius as the base doom, no crater
 if(ultimate&&!p.xcMagSurfaced){
  p.xcMagAbsorbed++;
  if(p.xcMagAbsorbed>=10){p.xcMagSurfaced=true;p.xcMagEnergy=100;}
  return true;
 }
 p.xcMagEnergy=Math.max(0,p.xcMagEnergy-(ultimate?10:25));
 if(p.xcMagEnergy<=1e-8){
  if(ultimate)field();
  else{api.blast(x,y);api.remove();}
 }
 return true;
}

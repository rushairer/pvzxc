import {TEMP_CLIP,TEMP_CAT,TEMP_GUN,TEMP_MELON,TEMP_SUN,LOAN_DOOM,TEMP_SHIELD,TEMP_CONTROL,GOLD_SHIELD} from './r2-20-temporary.js';
import {drawGoldShieldBody} from './r2-67-premium-art.js';

const tau=Math.PI*2,ink='#193f35';
// Visual state only. The age/time and effect timers already belong to the
// simulation; no new timers, ammo, health, collision or gameplay state.
export function temporaryPose(p={},t=0){
 const time=Number.isFinite(t)?t:0,phase=time*2.8;
 const fx=Math.max(0,Math.min(1,(p.attackFx||0)*10));
 const hurt=Math.max(0,Math.min(1,(p.hurtFx||0)/.26));
 const idle=time===0?0:Math.sin(phase);
 return {time,fx,hurt,idle,leafL:time===0?0:Math.sin(phase-.75)*.10,
  leafR:time===0?0:Math.sin(phase+.85)*.10,tilt:idle*.035-fx*.045,
  kick:fx*5,spin:time*1.45,shield:fx*(.65+fx*.35)};
}
function oval(c,x,y,w,h,color,a=0,edge=null){
 c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fillStyle=color;c.fill();
 if(edge){c.lineWidth=2;c.strokeStyle=edge;c.stroke();}
}
function tint(c,y,h,light,mid,dark){
 const g=c.createLinearGradient(0,y-h,0,y+h);
 g.addColorStop(0,light);g.addColorStop(.58,mid);g.addColorStop(1,dark);return g;
}
function curve(c,color,width,x,y,...coords){
 c.beginPath();c.moveTo(x,y);c.bezierCurveTo(...coords);c.lineWidth=width;c.strokeStyle=color;c.stroke();
}
function leaf(c,x,y,a,n){
 c.save();c.translate(x,y);c.rotate(a);
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(n*.3,-19,n*.72,-10,n,0);
 c.bezierCurveTo(n*.75,4,n*.4,17,0,0);
 c.fillStyle=tint(c,0,11,'#e5ff82','#66ba56','#116451');c.fill();c.strokeStyle=ink;c.lineWidth=2;c.stroke();
 curve(c,'#d2f279',1.4,2,0,7,-2,n*.65,-1,n-5,0);
 for(const k of [.28,.48,.68]){const x=n*k;curve(c,'#b8e47b',.75,x,0,x+2,-3,x+3,-6,x+5,-7);}
 c.restore();
}
function bead(c,x,y,r){
 oval(c,x,y,r,r,tint(c,y,r,'#e7ff96','#93dc2c','#27854d'),0,ink);
 oval(c,x-r*.32,y-r*.35,r*.3,r*.19,'#fcffe4',-.55);
}
function fruit(c,x,y,k){
 c.save();c.translate(x,y);c.scale(k,k);
 oval(c,0,0,26,23,tint(c,0,24,'#c7ed76','#70bb57','#217550'),0,ink);
 for(const i of [-2,-1,0,1,2])curve(c,'#176748',3.7,i*4,-20,i*13,-11,i*13,11,i*4,20);
 oval(c,-10,-12,8,3,'#fbffcaab',-.52);
 curve(c,'#41763a',3,1,-22,0,-34,14,-25,10,-32);c.restore();
}
function clip(c,p,q){
 const gun=p.id===TEMP_GUN,fx=q.fx;
 if(gun){
  for(let i=0;i<3;i++){
   const y=-57+14*i,x=30-q.kick*(1-i*.12);
   curve(c,ink,17,-2,y,7,y,20,y,x,y);
   curve(c,'#66a990',12,-2,y,7,y,20,y,x,y);
   oval(c,x,y,7,8,tint(c,y,8,'#fff9c7','#c99b53','#6e5736'),0,ink);
   oval(c,x+1,y,3.5,5,fx>.6?'#eeff70':ink);
   curve(c,'#bce4b3',1.4,4,y-4,11,y-5,18,y-5,x-6,y-4);
   oval(c,x-9,y,2,3,'#c2e0bb');
  }
 }
 c.save();c.translate(gun?-11:0,-36-q.kick*.24);c.rotate((gun?-.18:.24)+q.tilt);
 oval(c,0,0,19,35,tint(c,0,34,'#ffe9a3','#f3a837','#b76329'),0,ink);
 oval(c,0,0,15,29,'#614320',0,'#fff29f');
 for(let i=-1;i<=1;i++){bead(c,0,i*17+q.kick*.25,8);oval(c,0,i*17+6,5.5,1.5,'#4b4c27');}
 // Reinforced brass spine and individual inset rivets.
 curve(c,'#fff0b2',2,-12,-24,-17,-10,-17,12,-11,25);
 curve(c,'#a05a25',2,12,-22,16,-10,16,10,11,25);
 for(const y of [-27,27]){oval(c,0,y,5,3,'#e9c16e',0,'#754d29');oval(c,-1,y-1,1.6,1,'#fff5be');}
 curve(c,'#196443',8,-13,27,-29,7,-27,-14,-15,-30);
 curve(c,'#a3ea64',4,-15,25,-29,5,-24,-12,-15,-30);
 c.restore();
 if(!gun){
  for(let i=0;i<5;i++){const a=i*tau/5+fx*.36+q.spin*.25;
   oval(c,Math.cos(a)*(32+fx*5),-38+Math.sin(a)*(34+fx*5),4,2,'#f5ffaf',a,'#476923');}
 }
}
function reed(c,p,q){
 const rise=Math.min(1,(p.age??1)*4),bend=q.idle*4-q.kick*.7,tipY=-72-rise*13;
 // Root stays fixed; the curved stem, leaf stalks and muzzle share a hinge.
 for(const [w,color] of [[9,ink],[5.5,'#71ae59'],[2,'#c6f29a']])
  curve(c,color,w,-7,-8,-39,-23,-49+bend,-59-rise*20,-7+bend,tipY);
 c.save();c.translate(-7+bend,tipY);c.rotate(-.07+q.tilt);
 const n=14+rise*10;
 oval(c,12,-2,n+3,10,tint(c,-2,10,'#ffefb7','#d38248','#883e37'),0,'#553624');
 oval(c,12+n,-2,6,10,tint(c,-2,10,'#ffdb8f','#9f623f','#5b3c2a'),0,'#553624');
 oval(c,13+n,-2,3,6,'#533326');
 for(let i=-2;i<=2;i++)oval(c,10+6*i,-4,2,3,'#ffe1a3',.6);
 if(q.fx>.1)oval(c,14+n,-2,4+q.fx*5,2.5,'#fff3c6');
 c.restore();
 for(const i of [-1,1]){
  const f=i===1?q.leafR:q.leafL;
  leaf(c,i*7,-17,(i===1?-.42:Math.PI+.42)+f,36);
  leaf(c,i*6,-21,(i===1?-1:Math.PI+1)-f*.6,34);
 }
 oval(c,0,-39,21,19,tint(c,-39,19,'#ffffcf','#cddd77','#70aa5b'),0,ink);
 oval(c,-7,-47,8,3,'#f8ffd680',-.55);
 for(const i of [-1,1]){oval(c,i*8,-41,3.5,5,ink);oval(c,i*8+1,-43,1.4,1.5,'white');}
 curve(c,ink,2,-4,-34,-2,-30,2,-30,4,-34);
 for(let i=0;i<3;i++)oval(c,0,-6+i*5,14-i*3,1,'#d7fff6b0');
}
function loanCap(c,q){
 oval(c,0,-18,16,20,tint(c,-18,20,'#fff9ce','#d3b4d7','#8566ad'),0,'#3d294d');
 oval(c,0,-38,36,13,tint(c,-38,13,'#c298dc','#744b94','#3a2550'),0,'#3d294d');
 for(const x of [-25,-15,-5,5,15,25])curve(c,'#9b75b4',1,x,-42,x-2,-39,x-2,-35,x,-31);
 c.save();c.translate(0,-38);c.rotate(q.tilt);c.translate(0,38);
 c.beginPath();c.moveTo(-35,-39);c.bezierCurveTo(-26,-90,23,-86,35,-39);
 c.bezierCurveTo(19,-30,-20,-30,-35,-39);c.fillStyle=tint(c,-55,23,'#dfafff','#8842bc','#442066');
 c.fill();c.lineWidth=3;c.strokeStyle='#392151';c.stroke();
 for(const i of [-1,1])oval(c,i*21,-50,4,7,'#e9b7ff',i*.45);
 oval(c,0,-49,15,15,'#ffc34c',0,'#743955');
 oval(c,0,-49,11,11,'#904e52',0,'#ffef95');
 curve(c,'#fff2a5',3,0,-56,0,-52,0,-51,0,-49);curve(c,'#fff2a5',3,0,-49,2,-47,3,-46,6,-45);
 oval(c,-12,-68,12,4,'#f2d7ff8c',-.38);
 for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5])oval(c,Math.sin(a)*8,-49+Math.cos(a)*8,1.2,1.2,'#ffe2a6');
 c.restore();
 for(const i of [-1,1]){oval(c,i*6,-18,3,5,'#43284e',i*.34);oval(c,i*6-.8,-20,1,1.4,'#fff6d9');}
}
function shieldNut(c,p,q){
 const fx=q.shield;
 oval(c,0,-35,28,31,tint(c,-35,31,'#b8e58a','#719b48','#315b39'),0,ink);
 oval(c,0,-34,21,24,tint(c,-34,24,'#e6c98b','#bd8952','#765032'),0,'#563a29');
 for(let i=-1;i<=1;i++)curve(c,'#f2d9a0',3,i*9,-52,i*12,-38,i*12,-28,i*7,-17);
 oval(c,0,-36,13,11,tint(c,-36,11,'#eefbd3','#b3dc80','#517a49'),0,'#315b39');
 // Small metal clasps are part of the armor; damage cracks follow actual HP.
 for(const side of [-1,1])for(const y of [-52,-20]){oval(c,side*18,y,3.8,3.8,'#c9d9ac',0,'#46674b');oval(c,side*18-1,y-1,1.3,1.3,'#fff5d8');}
 const ratio=p.maxHp>0?p.hp/p.maxHp:1;
 if(ratio<.66)curve(c,'#624834',1.6,-9,-51,-5,-44,-12,-40,-7,-33);
 if(ratio<.33)curve(c,'#624834',1.6,12,-19,5,-25,9,-31,3,-38);
 curve(c,'#f5ffe0',4,-30,-50,-40,-39,-40,-20,-30,-12);
 for(const side of [-1,1])oval(c,side*21,-36,6,14,'#c9ed8b',side*.5,'#315b39');
 if(fx>.05){
  const radius=33+fx*4;
  oval(c,0,-35,radius,radius+2,'#d8f4ff35',0,'#c9f5ff');
  c.save();c.translate(0,-35);c.rotate(q.spin*.3);
  for(let i=0;i<6;i++){c.rotate(tau/6);oval(c,0,-radius+1,3,2,'#e5ffff');}c.restore();
 }
}
// 金盾：复用高价融合专属立绘的金属盾牌，不套用植物叶片骨架。
function goldShield(c,p,q){
 drawGoldShieldBody(c,p,{idle:q.idle,tilt:q.tilt,attack:q.fx,hurt:q.hurt,spin:q.spin,
  shieldFx:q.shield,ratio:p.maxHp>0?Math.max(0,Math.min(1,p.hp/p.maxHp)):1});
}
function controlDevice(c,q){
 const fx=q.fx;
 c.save();c.translate(0,-36);c.rotate(q.tilt+Math.sin(fx*Math.PI)*.06);
 oval(c,0,0,25,30,tint(c,0,30,'#c9f5ff','#5a9eb5','#244c69'),0,'#183c55');
 oval(c,0,-2,17,20,'#183c55',0,'#b8e7ee');oval(c,0,-2,10,12,'#9df4ff',0,'#d9ffff');
 c.save();c.rotate(q.spin*.4);
 for(let i=0;i<8;i++){const a=i*tau/8;curve(c,'#b9f8ff',2,Math.cos(a)*20,Math.sin(a)*20,Math.cos(a)*27,Math.sin(a)*27,Math.cos(a)*31,Math.sin(a)*31,Math.cos(a)*37,Math.sin(a)*37);oval(c,Math.cos(a)*32,Math.sin(a)*32,2.4,2.4,'#e9fdff',0,'#416b86');}
 c.restore();
 oval(c,0,-2,6+q.fx*2,7+q.fx*2,tint(c,-2,7,'#ffffd3','#b3f3ff','#4aa1b5'));
 oval(c,-2,-5,2.4,1.9,'#ffffff');c.restore();
}
function solar(c,p,q){
 const fx=q.fx;
 c.save();c.translate(0,-42);c.rotate(q.tilt+fx*.2);
 const gold=tint(c,-23,13,'#fffeb3','#ffca30','#e4841d');
 for(let i=0;i<12;i++){c.rotate(tau/12);const flex=Math.sin(q.time*3+i*.55)*1.4;oval(c,0,-24,7,13+fx*4+flex,gold,.1,'#a4551c');curve(c,'#fff3a1',1.1,0,-22,-1,-26,-1,-30,0,-32);}
 
 oval(c,0,0,21,21,tint(c,0,22,'#ffe298','#dc812c','#964b30'),0,'#7d4823');
 for(let i=0;i<4;i++){
  c.rotate(tau/4);oval(c,0,-12,5,6,p.hp>=(i+1)*250?'#ffffa3':'#935226',0,'#9f5a21');
 }
 oval(c,0,0,7,7,tint(c,0,7,'#fffedd','#ffda61','#bc762b'),0,'#b26925');oval(c,-2,-2,2.6,1.4,'#fff9bd');c.restore();
}
export function drawTemporary(c,p,x,y,scale,t){
 c.save();c.translate(x,y);c.scale(scale,scale);c.lineCap='round';
 const q=temporaryPose(p,t);
 if(p.id===GOLD_SHIELD)goldShield(c,p,q);
 else if(p.id===TEMP_CAT)reed(c,p,q);
 else{
  // Rear leaves stay tied to the ground; the upper organ is a separate rig.
  leaf(c,0,-4,3.65+q.leafL,40);leaf(c,0,-4,-.5+q.leafR,40);
  c.save();c.translate(0,-3);c.rotate(q.tilt*.65);c.translate(0,3+q.idle*.65);
  if(p.id===LOAN_DOOM)loanCap(c,q);
  else if(p.id===TEMP_SUN)solar(c,p,q);
  else if(p.id===TEMP_SHIELD)shieldNut(c,p,q);
  else if(p.id===TEMP_CONTROL)controlDevice(c,q);
  else if(p.id===TEMP_MELON){
   c.save();c.translate(0,-40-q.kick);c.rotate(q.tilt);fruit(c,0,0,1.08);
   // Surface highlights and curved seed-latch housing; projectile art unchanged.
   oval(c,-12,-10,8,2.5,'#e9ffc06e',-.45);
   for(let i=-1;i<=1;i++){oval(c,i*11,16,6,6,tint(c,16,6,'#ffc0a0','#ff665c','#ad4837'),0,'#f9ffbf');oval(c,i*11-1,14,1.6,1.5,'#fff3d0');}
   c.restore();
  }else clip(c,p,q);
  c.restore();
  leaf(c,0,-3,3.2-q.leafL*.8,30);leaf(c,0,-3,-.04-q.leafR*.8,30);
 }
 if(q.hurt>0)oval(c,0,-39,24,24,'#ff715758');
 c.restore();
}
export function temporaryLabel(p){
 // 金盾、临时护盾、临时控场工具不显示战场标注；名字与功能保持不变。
 if(p.id===GOLD_SHIELD||p.id===TEMP_SHIELD||p.id===TEMP_CONTROL)return '';
 if(p.id===TEMP_SUN)return p.hp<250?'不足':'+25 ×'+Math.floor(p.hp/250);
 if(p.id===TEMP_MELON)return '能量 '+p.tempEnergy;
 if(p.id===TEMP_CLIP&&!p.tempActive)return '点击启动';
 return p.tempLeft?p.tempLeft+' 发':p.tempRings+' 轮';
}
export function drawTempMelons(c,s){
 for(const m of s.tempMelons||[]){
  const f=Math.min(1,(s.t-m.time)/.24);
  c.save();c.translate(m.x,m.y);c.globalAlpha*=1-f*f;
  if(f<.42)fruit(c,0,0,.73+f);
  for(let i=0;i<8;i++){
   c.rotate(tau/8);oval(c,0,11+f*47,4,8,'#ff5560',0,'#fff3a5');
   oval(c,0,10+f*47,1,2,'#412529');
  }
  c.restore();
 }
}

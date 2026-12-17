import {TEMP_CLIP,TEMP_CAT,TEMP_GUN,TEMP_MELON,TEMP_SUN,LOAN_DOOM,TEMP_SHIELD,TEMP_CONTROL} from './r2-20-temporary.js';

const tau=Math.PI*2,ink='#193f35';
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
 curve(c,'#d2f279',1.4,2,0,7,-2,n*.65,-1,n-5,0);c.restore();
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
function clip(c,p,fx){
 const gun=p.id===TEMP_GUN;
 if(gun){
  for(let i=0;i<3;i++){
   const y=-57+14*i,x=30-5*fx;
   curve(c,ink,17,-2,y,7,y,20,y,x,y);
   curve(c,'#66a990',12,-2,y,7,y,20,y,x,y);
   oval(c,x,y,6,8,'#dfcb76',0,ink);oval(c,x+1,y,3.3,5,fx>.6?'#eeff70':ink);
  }
 }
 c.save();c.translate(gun?-11:0,-36);c.rotate(gun?-.18:.24);
 oval(c,0,0,19,35,tint(c,0,34,'#ffe9a3','#f3a837','#b76329'),0,ink);
 oval(c,0,0,15,29,'#614320',0,'#fff29f');
 for(let i=-1;i<=1;i++)bead(c,0,i*17,8);
 curve(c,'#196443',8,-13,27,-29,7,-27,-14,-15,-30);
 curve(c,'#a3ea64',4,-15,25,-29,5,-24,-12,-15,-30);
 c.restore();
 if(!gun){
  for(let i=0;i<5;i++){const a=i*tau/5+fx*.36;
   oval(c,Math.cos(a)*(32+fx*5),-38+Math.sin(a)*(34+fx*5),4,2,'#f5ffaf',a,'#476923');}
 }
}
function reed(c,p,t,fx){
 const rise=Math.min(1,(p.age??1)*4),sway=Math.sin(t*4)*3;
 c.translate(0,sway-rise*14);
 for(const [w,color] of [[7,ink],[3.5,'#aee376']])
  curve(c,color,w,-7,-21,-50,-15,-48,-60-rise*25,-8,-59-rise*13);
 c.save();c.translate(-7,-59-rise*13);c.rotate(-.07+sway*.018);
 const n=14+rise*10;
 oval(c,12,-2,n+3,9,tint(c,-2,10,'#ffefb7','#d38248','#883e37'),0,'#553624');
 for(let i=-2;i<=3;i++)oval(c,10+6*i,-4,2,3,'#ffe1a3',.6);
 oval(c,12+n,-2,7+fx*5,2,'#fff3c6');c.restore();
 for(const i of [-1,1]){
  leaf(c,i*7,-19,i===1?-.42:Math.PI+.42,36);
  leaf(c,i*6,-23,i===1?-1:Math.PI+1,34);
 }
 oval(c,0,-39,21,19,tint(c,-39,19,'#ffffcf','#cddd77','#70aa5b'),0,ink);
 for(const i of [-1,1]){oval(c,i*8,-41,3.5,5,ink);oval(c,i*8+1,-43,1.4,1.5,'white');}
 curve(c,ink,2,-4,-34,-2,-30,2,-30,4,-34);
 for(let i=0;i<3;i++)oval(c,0,-6+i*5,14-i*3,1,'#d7fff6b0');
}
function loanCap(c){
 oval(c,0,-18,16,20,tint(c,-18,20,'#fff9ce','#d3b4d7','#8566ad'),0,'#3d294d');
 oval(c,0,-38,36,13,'#744b94',0,'#3d294d');
 c.beginPath();c.moveTo(-35,-39);c.bezierCurveTo(-26,-90,23,-86,35,-39);
 c.bezierCurveTo(19,-30,-20,-30,-35,-39);c.fillStyle=tint(c,-55,23,'#dfafff','#8842bc','#442066');
 c.fill();c.lineWidth=3;c.strokeStyle='#392151';c.stroke();
 for(const i of [-1,1])oval(c,i*21,-50,4,7,'#e9b7ff',i*.45);
 oval(c,0,-49,15,15,'#ffc34c',0,'#743955');
 oval(c,0,-49,11,11,'#904e52',0,'#ffef95');
 curve(c,'#fff2a5',3,0,-56,0,-52,0,-51,0,-49);curve(c,'#fff2a5',3,0,-49,2,-47,3,-46,6,-45);
 for(const i of [-1,1])oval(c,i*6,-18,3,5,'#43284e',i*.34);
}
function shieldNut(c,fx){
 oval(c,0,-35,28,31,tint(c,-35,31,'#b8e58a','#719b48','#315b39'),0,ink);
 oval(c,0,-34,21,24,tint(c,-34,24,'#e6c98b','#bd8952','#765032'),0,'#563a29');
 for(let i=-1;i<=1;i++)curve(c,'#f2d9a0',3,i*9,-52,i*12,-38,i*12,-28,i*7,-17);
 oval(c,0,-36,13,11,'#d9f3a0',0,'#315b39');
 curve(c,'#f5ffe0',4,-30,-50,-40,-39,-40,-20,-30,-12);
 for(const side of [-1,1])oval(c,side*21,-36,6,14,'#c9ed8b',side*.5,'#315b39');
 if(fx>.05)oval(c,0,-35,37,39,'#d8f4ff35',0,'#c9f5ff');
}
function controlDevice(c,fx){
 c.save();c.translate(0,-36);c.rotate(Math.sin(fx*Math.PI)*.06);
 oval(c,0,0,25,30,tint(c,0,30,'#c9f5ff','#5a9eb5','#244c69'),0,'#183c55');
 oval(c,0,-2,17,20,'#183c55',0,'#b8e7ee');oval(c,0,-2,10,12,'#9df4ff',0,'#d9ffff');
 for(let i=0;i<8;i++){const a=i*tau/8;curve(c,'#b9f8ff',2,Math.cos(a)*20,Math.sin(a)*20,Math.cos(a)*29,Math.sin(a)*29,Math.cos(a)*35,Math.sin(a)*35,Math.cos(a)*39,Math.sin(a)*39);}
 oval(c,0,0,4,5,'#fff5a8');c.restore();
}
function solar(c,p,fx){
 c.save();c.translate(0,-42);c.rotate(fx*.2);
 const gold=tint(c,-23,13,'#fffeb3','#ffca30','#e4841d');
 for(let i=0;i<12;i++){c.rotate(tau/12);oval(c,0,-24,7,13+fx*4,gold,.1,'#a4551c');}
 oval(c,0,0,21,21,tint(c,0,22,'#ffe298','#dc812c','#964b30'),0,'#7d4823');
 for(let i=0;i<4;i++){
  c.rotate(tau/4);oval(c,0,-12,5,6,p.hp>=(i+1)*250?'#ffffa3':'#935226',0,'#9f5a21');
 }
 oval(c,0,0,6,6,'#fffedd');c.restore();
}
export function drawTemporary(c,p,x,y,scale,t){
 c.save();c.translate(x,y);c.scale(scale,scale);c.lineCap='round';
 const fx=Math.min(1,(p.attackFx||0)*10);
 if(p.id===TEMP_CAT)reed(c,p,t,fx);
 else{
  c.translate(0,Math.sin(t*3)*1.5);
  leaf(c,0,-4,3.65,40);leaf(c,0,-4,-.5,40);
  if(p.id===LOAN_DOOM)loanCap(c);
  else if(p.id===TEMP_SUN)solar(c,p,fx);
  else if(p.id===TEMP_SHIELD)shieldNut(c,fx);
  else if(p.id===TEMP_CONTROL)controlDevice(c,fx);
  else if(p.id===TEMP_MELON){
   fruit(c,0,-40-fx*5,1.08);
   for(let i=-1;i<=1;i++)oval(c,i*11,-24,6,6,'#ff665c',0,'#f9ffbf');
  }else clip(c,p,fx);
  leaf(c,0,-3,3.2,30);leaf(c,0,-3,-.04,30);
 }
 if(p.hurtFx>0)oval(c,0,-39,24,24,'#ff715758');
 c.restore();
}
export function temporaryLabel(p){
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

// R2-110 original vector art. Each plant and projectile has its own silhouette,
// layered organs, highlight passes and light animation; no raster fallback is used.
const TAU=Math.PI*2;
const ART_IDS=new Set([
 'newyan-shroom','ice-sniper','cherry-sniper','hypno-sniper',
 'double-super-gatling','machine-super-gatling','five-super-gatling',
 'sniper-super-gatling','southwest-shooter','southwest-super-gatling',
 'newyan-super-gatling','newyan-sniper','foldback-super-gatling','primal-super-gatling','solar-super-gatling','goo-super-gatling','shadow-super-gatling','super-cherry-super-gatling','mower-super-gatling'
]);
export const R110_ART_IDS=Object.freeze([...ART_IDS]);
export const isR110Art=id=>ART_IDS.has(id);
function oval(c,x,y,rx,ry,fill,stroke='#263a28',lw=1.5){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=fill;c.fill();
 if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke();}
}
function path(c,pts,fill,stroke='#263a28',lw=1.5){
 c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();
 c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}
}
function leaf(c,x,y,angle,fill){
 c.save();c.translate(x,y);c.rotate(angle);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-18,-20,-30,-5);c.quadraticCurveTo(-22,12,0,0);c.fillStyle=fill;c.fill();c.strokeStyle='#315b31';c.lineWidth=1.5;c.stroke();c.beginPath();c.moveTo(0,0);c.lineTo(-25,-5);c.strokeStyle='#c6e889';c.lineWidth=1;c.stroke();c.restore();
}
function flame(c,x,y,s=1,colors=['#fff5a1','#ff9a35','#c93624']){
 c.save();c.translate(x,y);c.scale(s,s);
 c.beginPath();c.moveTo(0,20);c.bezierCurveTo(-19,5,-13,-12,-4,-25);c.bezierCurveTo(-3,-10,8,-13,7,-34);c.bezierCurveTo(26,-8,22,10,0,20);c.closePath();
 const g=c.createLinearGradient(0,-34,0,20);g.addColorStop(0,colors[0]);g.addColorStop(.55,colors[1]);g.addColorStop(1,colors[2]);c.fillStyle=g;c.fill();c.strokeStyle='#733522';c.lineWidth=1.6;c.stroke();
 c.beginPath();c.moveTo(0,12);c.bezierCurveTo(-7,2,-1,-5,3,-14);c.bezierCurveTo(13,-2,10,8,0,12);c.fillStyle='#fff2bb';c.fill();c.restore();
}
function barrel(c,x,y,length=48,metal='#5b6870',glow='#f2a45b'){
 c.save();c.translate(x,y);
 c.fillStyle='#28343b';c.strokeStyle='#19252b';c.lineWidth=2;
 c.beginPath();c.roundRect(0,-8,length,16,5);c.fill();c.stroke();
 const g=c.createLinearGradient(0,-8,0,8);g.addColorStop(0,'#e5edf0');g.addColorStop(.35,metal);g.addColorStop(1,'#26343d');
 c.fillStyle=g;c.fillRect(5,-6,length-12,12);
 c.beginPath();c.ellipse(length-2,0,5,9,0,0,TAU);c.fillStyle='#18242a';c.fill();c.stroke();
 c.beginPath();c.ellipse(length-3,0,2.3,5.4,0,0,TAU);c.fillStyle=glow;c.fill();
 c.restore();
}
function mowerRig(c,q){
 c.save();
 path(c,[[-48,-8],[-66,-18],[-70,12],[-49,22],[-32,15]],'#b92832','#571b26',2.5);
 path(c,[[-61,-13],[-45,-20],[-30,-12],[-42,1],[-62,1]],'#5c9b3c','#284b2b',1.4);
 path(c,[[-46,8],[-27,-7],[29,-8],[51,8],[46,29],[-40,29]],'#a82131','#4d2028',2.8);
 path(c,[[-34,5],[27,3],[42,17],[35,25],[-35,25]],'#d93a3c','#61202a',2);
 path(c,[[-31,18],[31,18],[42,31],[27,37],[-35,35],[-44,27]],'#9ba7a8','#34434a',2);
 path(c,[[18,20],[55,19],[65,28],[58,37],[23,37],[12,29]],'#dce5e4','#42525a',2);
 for(let i=0;i<5;i++)path(c,[[24+i*7,28],[28+i*7,24],[31+i*7,30]],'#fff4cb','#59666a',.9);
 for(const [x,y,r] of [[-37,28,13],[-16,34,11],[31,31,13],[48,25,9]]){
  oval(c,x,y,r+2,r+2,'#1b262b','#10181d',2);oval(c,x,y,r-2,r-2,'#aeb8b7','#3c494d',1.5);
  oval(c,x,y,4,4,'#7bc24b','#315a2d',1);
  for(let k=0;k<8;k++){const a=k*Math.PI/4;c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#d5dfdc';c.fillRect(r-1,-1,3,2);c.restore();}
 }
 path(c,[[-23,-7],[-17,-27],[9,-31],[29,-15],[24,8],[-16,12]],'#4d963f','#234a2d',2);
 oval(c,0,-31,29,27,'#79bd3c','#315a30',2.2);
 oval(c,-10,-36,8,10,'#fffbe4','#304432',1.3);oval(c,-8,-35,3.5,6,'#182b25',null);
 oval(c,8,-36,8,10,'#fffbe4','#304432',1.3);oval(c,10,-35,3.5,6,'#182b25',null);
 path(c,[[-20,-50],[-10,-68],[0,-53],[12,-69],[23,-47]],'#e6f0bc','#3c6636',1.8);
 path(c,[[-28,-44],[-20,-62],[13,-65],[29,-48],[21,-41],[-24,-39]],'#a91f2d','#531923',2.4);
 for(const x of [-13,14]){oval(c,x,-59,6,6,'#e7b64a','#49332a',1.4);oval(c,x,-59,2.8,2.8,'#fff4a8',null);}
 c.save();c.translate(20,-23-q.attack*2);
 for(const [x,y] of [[0,-12],[11,-7],[11,5],[0,11],[-11,5],[-11,-7]]){
  c.fillStyle='#27343a';c.strokeStyle='#101a20';c.lineWidth=1.8;c.beginPath();c.roundRect(x,y,30,7,3);c.fill();c.stroke();
  c.fillStyle='#87999c';c.fillRect(x+4,y+1,22,4);oval(c,x+30,y+3.5,3.5,4,'#172229','#0e161a',.8);oval(c,x+31,y+3.5,1.7,2,'#a8f26a',null);
 }
 c.restore();leaf(c,-25,-8,2.7,'#66b943');leaf(c,18,6,.2,'#8bd35a');
 if(q.attack>.15)flame(c,-45,-7,.45,['#fff5b5','#ff9a35','#bd2b24']);
 c.restore();
}
function body(c,id,q){
 if(id==='mower-super-gatling'){mowerRig(c,q);return;}
 const palette=id==='ice-sniper'?['#dff8ff','#69c5df','#286b91']:
  id==='cherry-sniper'?['#ffedcf','#e94e42','#8b2633']:
  id==='hypno-sniper'?['#f5e7ff','#b77bd7','#58347d']:
  id==='newyan-shroom'||id==='newyan-sniper'||id==='newyan-super-gatling'?['#fff1dc','#ef7040','#8d2634']:
  id==='foldback-super-gatling'?['#e8f6bd','#7eae4a','#345a35']:
  id==='primal-super-gatling'?['#f2e1b5','#b38b4e','#60452d']:
  id==='solar-super-gatling'?['#fff4a9','#f0b82f','#9b5c1d']:
  id==='goo-super-gatling'?['#f4d7ff','#a45ac8','#4a236e']:
  id==='shadow-super-gatling'?['#d9c8ff','#7543bd','#25164e']:
  id==='super-cherry-super-gatling'?['#ffe1dc','#e83d48','#741c35']:
  id.includes('southwest')?['#fff1bd','#df7b2e','#743d27']:
  ['#e8f3b4','#83b849','#315e34'];
 const [light,mid,dark]=palette,attack=q.attack,flameMode=id.includes('newyan')||id.includes('southwest');
 leaf(c,-20,-5,-.35,'#4f963f');leaf(c,22,-4,.3,'#76ae45');
 // stalk and foot
 c.beginPath();c.moveTo(-13,-3);c.quadraticCurveTo(-18,24,-5,37);c.quadraticCurveTo(9,44,17,28);c.lineTo(12,-6);c.closePath();
 const stalk=c.createLinearGradient(-10,0,12,28);stalk.addColorStop(0,'#d4ee8d');stalk.addColorStop(.5,'#72a94a');stalk.addColorStop(1,'#386c3b');c.fillStyle=stalk;c.fill();c.strokeStyle='#315431';c.lineWidth=2;c.stroke();
 oval(c,0,31,24,9,'#4e8739','#27492c',2);
 // cap/head silhouette
 const head=c.createRadialGradient(-12,-34,2,0,-19,37);head.addColorStop(0,light);head.addColorStop(.58,mid);head.addColorStop(1,dark);
 c.beginPath();c.moveTo(-32,-13);c.quadraticCurveTo(-39,-47,-9,-58);c.quadraticCurveTo(22,-69,35,-38);c.quadraticCurveTo(40,-9,15,-3);c.quadraticCurveTo(-15,7,-32,-13);c.closePath();c.fillStyle=head;c.fill();c.strokeStyle='#26392b';c.lineWidth=2;c.stroke();
 // eye and cheek
 oval(c,-7,-28,9,12,'#fffdf1','#354536',1.4);oval(c,-4,-27,4,6,'#273b30',null);oval(c,-2,-30,1.8,2.3,'#fff',null);
 oval(c,-22,-13,5,3,'#f5a28c',null);
 // crest
 if(flameMode){flame(c,-3,-63,id==='newyan-shroom'?.72:1.08);}
 else if(id==='ice-sniper'){path(c,[[-27,-43],[-39,-62],[-18,-55],[-8,-75],[2,-54],[20,-64],[13,-39]],'#baf2ff','#367a9d',1.6);}
 else if(id==='cherry-sniper'){oval(c,-8,-57,12,10,'#c52e36','#6e242a');oval(c,10,-52,10,9,'#e14c42','#6e242a');leaf(c,1,-67,-.6,'#4f923b');}
 else if(id==='hypno-sniper'){c.beginPath();c.arc(0,-53,15,.2,Math.PI*1.9);c.strokeStyle='#f3d9ff';c.lineWidth=5;c.stroke();c.beginPath();c.arc(0,-53,8,0,TAU);c.strokeStyle='#70409a';c.lineWidth=3;c.stroke();}
 else {path(c,[[-25,-40],[-18,-62],[-4,-50],[8,-68],[18,-46],[29,-51],[23,-25]],'#a7d36d','#345b31',1.5);}
 // shoulder and rifle rig
 if(id!=='newyan-shroom'){
  const isBig=id.includes('super-gatling'),isMachine=id.includes('machine-super'),isFive=id.includes('five-super'),isDouble=id.includes('double-super'),isSniperBig=id==='sniper-super-gatling';
  const count=isMachine?4:isFive?5:isDouble?2:isSniperBig?1:isBig?3:1;
  c.save();c.translate(8,-22);c.rotate(-.04-attack*.05);
  oval(c,0,1,19,13,'#6b8c48','#304d31',2);
  for(let i=0;i<count;i++){
   const yy=(i-(count-1)/2)*9;
   if(isBig)barrel(c,8,yy,47,'#687a80',flameMode?'#ff9a42':'#d5f2ff');
   else barrel(c,7,yy,48,id==='ice-sniper'?'#70b7d6':id==='hypno-sniper'?'#9b72c1':'#65767d',id==='ice-sniper'?'#c9f5ff':id==='cherry-sniper'?'#ff7960':'#f4a04b');
  }
  // scope, only for sniper silhouettes
  if(!isBig){
   c.fillStyle='#39454b';c.fillRect(19,-17,24,5);oval(c,39,-14,8,7,'#26343c','#151e24',1.4);oval(c,39,-14,4.5,4,'#f4a35c','#fff0b9',1);oval(c,37,-16,1.5,1.5,'#fff',null);
  }else{
   c.fillStyle='#303e43';c.fillRect(18,-19,22,7);oval(c,40,-15,7,7,'#29343a','#111b20',1.2);
  }
  c.restore();
 }
 if(id==='foldback-super-gatling'){
  for(let i=0;i<3;i++){c.save();c.translate(-23,-18+i*12);c.rotate(Math.PI+.22*(i-1));c.strokeStyle='#c5d9a0';c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-18,-5,-28,7);c.stroke();c.restore();}
 }else if(id==='primal-super-gatling'){
  path(c,[[-10,-35],[0,-52],[14,-38],[28,-42],[20,-20],[2,-15]],'#9b7952','#4d3929',2);
  for(let i=0;i<4;i++)oval(c,-20+i*12,-10+(i%2)*7,3,2,'#e6c58e','#71543b',.7);
 }else if(id==='solar-super-gatling'){
  for(let i=0;i<12;i++){const a=i*TAU/12;c.save();c.translate(-5,-35);c.rotate(a);path(c,[[0,-5],[-5,-18],[0,-28],[5,-18]],'#ffd84f','#a66a1f',1);c.restore();}
  oval(c,-5,-35,13,13,'#ffe97b','#a66a1f',1.4);
 }else if(id==='goo-super-gatling'){
  for(let i=0;i<5;i++)oval(c,-22+i*9,-47+(i%2)*7,4,6,'#c77be5','#59287b',1);
 }else if(id==='super-cherry-super-gatling'){
  oval(c,-6,-52,13,12,'#d52c3d','#70202d',1.5);oval(c,12,-47,11,10,'#f24b53','#70202d',1.5);leaf(c,2,-65,-.7,'#4f963f');
  path(c,[[-24,-8],[-8,-20],[8,-15],[26,-25],[30,-4],[8,7]],'#b72c3d','#641f2a',1.6);
 }else if(id==='shadow-super-gatling'){
  for(let i=0;i<8;i++){const a=i*TAU/8;c.save();c.translate(-5,-30);c.rotate(a);path(c,[[0,-4],[-5,-17],[0,-30],[5,-17]],'#7d50c9','#29164d',1);c.restore();}
 }else if(flameMode&&id!=='newyan-shroom'){
  // layered red scarf and bright shoulder plates
  path(c,[[-13,0],[5,3],[21,15],[5,13],[-8,9]],'#b92f32','#61252b',1.4);
  oval(c,14,-2,5,4,'#ffc16b','#7a3a29',1);
 }
 // idle breathing and damage tint are visual-only
 if(q.hurt>0)oval(c,0,-27,37,42,'#ff766044',null);
}
export function drawR110Plant(c,p,time=0,reduced=false){
 if(!isR110Art(p?.id))return false;
 const id=p.id,t=reduced?0:(Number.isFinite(time)?time:0);
 const q={attack:Math.max(0,Math.min(1,(p.attackFx||0)/.24)),hurt:Math.max(0,Math.min(1,(p.hurtFx||0)/.26))};
 c.save();c.translate(0,reduced?0:Math.sin(t*2.4)*1.3);c.rotate(reduced?0:Math.sin(t*1.8)*.012);
 if(q.attack)c.translate(-q.attack*2,0);
 body(c,id,q);c.restore();return true;
}
export function drawR110Round(c,b,time=0){
 const kind=b?.r110Kind;if(!kind)return false;
 const palette={
  ice:['#e7fcff','#74d5f0','#276d9d'],
  cherry:['#fff0d2','#ed4a3d','#872332'],
  hypno:['#fff0ff','#bb7cdb','#5c3689'],
  newyan:['#fff3a8','#ff8b31','#b92e1e'],
  southwest:['#fff0ad','#ed8a32','#9b4026'],
  sniper:['#f1f6f7','#9baeb7','#384952'],mower:['#fff0d2','#d93a3c','#7b1d2b'],foldback:['#f4ffd8','#a4c96a','#4c7138'],primal:['#f5e3bc','#b18a50','#60452d'],solar:['#fff8b3','#f5c23c','#a96820'],goo:['#f6ddff','#b56bd8','#54217a'],shadow:['#e8d5ff','#985be4','#31145f'], 'super-cherry':['#fff0d2','#ed4a3d','#872332']
 }[kind];if(!palette)return false;
 const [hi,mid,lo]=palette,r=kind==='mower'?18:kind==='newyan'?14:kind==='southwest'?12:kind==='primal'?13:kind==='shadow'?11:10;
 c.save();c.translate(b.x,b.y);
 const g=c.createRadialGradient(-4,-5,1,0,0,r+3);g.addColorStop(0,hi);g.addColorStop(.48,mid);g.addColorStop(1,lo);
 c.shadowColor=mid;c.shadowBlur=kind==='newyan'?13:7;
 oval(c,0,0,r,r*.78,g,lo,1.5);
 c.shadowBlur=0;
 if(kind==='mower'){
   path(c,[[-r,-5],[-r+5,-r*.7],[r*.65,-r*.7],[r+5,0],[r,7],[-r+2,7]],'#b52634','#521b25',1.6);
   oval(c,-r*.45,8,4,4,'#20292e','#d4dddb',1);oval(c,r*.45,8,4,4,'#20292e','#d4dddb',1);
   path(c,[[r*.25,-4],[r+7,-9],[r+10,-3],[r*.3,1]],'#c8d4d3','#46555b',1);
   leaf(c,-r*.15,-r*.55,-.6,'#9de45e');
   c.save();c.rotate(time*15);for(let i=0;i<4;i++){const a=i*Math.PI/2;c.save();c.rotate(a);c.fillStyle='#f0f4e9';c.fillRect(r+4,-1,7,2);c.restore();}c.restore();
   c.strokeStyle='#c9f88d';c.lineWidth=2;c.beginPath();c.moveTo(-r-8,-5);c.lineTo(-r-15,-9);c.moveTo(-r-8,2);c.lineTo(-r-18,5);c.stroke();
  }else if(kind==='newyan'||kind==='southwest'){
  flame(c,-1,-4,.34,kind==='newyan'?['#fff9ba','#ff9c36','#d33b22']:['#fff4bb','#f09a39','#98402b']);
 }else if(kind==='goo'){
  for(let i=0;i<3;i++)oval(c,-r*.55+i*r*.5,Math.sin(time*9+i)*3,3,4,'#e8b8ff','#54217a',.8);
 }else if(kind==='solar'){
  for(let i=0;i<8;i++){const a=i*TAU/8;c.save();c.rotate(a);path(c,[[0,-r],[-2,-r-6],[0,-r-10],[2,-r-6]],'#ffe98b','#a86a1e',.8);c.restore();}
  oval(c,0,0,5,5,'#fff3b2','#a86a1e',.8);
 }else if(kind==='primal'){
  path(c,[[-r,1],[-5,-r],[r-1,-3],[r,4],[0,r],[-r+2,5]],'#b48b58','#4e3929',1.4);
  for(let i=0;i<4;i++)oval(c,-6+i*4,2,1.4,1.4,'#f0d4a2',null);
 }else if(kind==='foldback'){
  c.strokeStyle='#d6efaa';c.lineWidth=2;c.beginPath();c.moveTo(-r,0);c.quadraticCurveTo(0,-r*1.5,r,0);c.stroke();
 }else if(kind==='shadow'){
  c.beginPath();c.arc(0,0,r*.7,time*5,time*5+Math.PI*1.5);c.strokeStyle='#e8d5ff';c.lineWidth=2.5;c.stroke();
 }else if(kind==='ice'){
  // Long faceted icicle slug with six asymmetric frost blades and a cold wake.
  c.save();c.rotate(-.12);
  path(c,[[-r-8,0],[-r+1,-5],[r+5,-3],[r+10,0],[r+5,3],[-r+1,5]],'#baf4ff','#2e7d9e',1.4);
  path(c,[[-r+2,-3],[0,-r*.72],[r+3,-2]],'#f4ffff','#67c5e4',1);
  path(c,[[-r+1,3],[0,r*.65],[r+3,2]],'#65cbe9','#2e7d9e',1);
  for(let i=0;i<3;i++){const x=-r+4+i*8;path(c,[[x,-5],[x-4,-10],[x+1,-7]],'#e8ffff','#75cde8',.8);path(c,[[x,5],[x-3,10],[x+2,7]],'#8be4f5','#3e99bf',.8);}
  c.restore();
 }else if(kind==='cherry'){
  // Two joined cherry lobes, a leaf crown and a tiny explosive fuse spark.
  oval(c,-5,-1,r*.63,r*.68,'#bd2636','#68202a',1.3);oval(c,5,-1,r*.63,r*.68,'#f04b4c','#74232b',1.3);
  leaf(c,0,-r*.72,-.55,'#55a33e');c.strokeStyle='#fff1b0';c.lineWidth=1.5;c.beginPath();c.moveTo(r*.7,-r*.55);c.lineTo(r+5,-r-4);c.stroke();
  oval(c,r+5,-r-4,2,2,'#fff2a3',null);
 }else if(kind==='hypno'){
  // A narrow purple dart wrapped in a rotating hypnotic spiral.
  path(c,[[-r-6,0],[-r+1,-4],[r+5,0],[-r+1,4]],'#6e42a3','#2d174e',1.4);
  c.save();c.rotate(time*7);c.beginPath();c.arc(0,0,r*.8,.2,Math.PI*1.85);c.strokeStyle='#fff0ff';c.lineWidth=2.5;c.stroke();c.beginPath();c.arc(0,0,r*.42,Math.PI,Math.PI*2.7);c.strokeStyle='#d99cff';c.lineWidth=1.8;c.stroke();c.restore();
  oval(c,0,0,2.2,2.2,'#fff4ff',null);
 }else if(kind==='sniper'){
  // Polished elongated rifle slug with a pointed nose, casing groove and glint.
  c.save();c.rotate(0);
  path(c,[[-r-7,-3],[-r+2,-5],[r+4,-2],[r+8,0],[r+4,2],[-r+2,5],[-r-7,3]],'#899da8','#283c48',1.4);
  c.fillStyle='#e9f4f7';c.fillRect(-r+1,-2,r*1.45,1.4);
  c.strokeStyle='#f7ffff';c.lineWidth=1.2;c.beginPath();c.moveTo(-r+4,-3);c.lineTo(r+2,-1);c.stroke();
  c.strokeStyle='#344d5b';c.lineWidth=1;c.beginPath();c.moveTo(-r+1,3);c.lineTo(-r+1,-3);c.stroke();
  c.restore();
 }else if(kind==='super-cherry'){
  oval(c,-3,-1,r*.72,r*.7,'#d92f42','#742033',1.2);oval(c,4,-4,3,3,'#fff0c8',null);leaf(c,2,-r,-.7,'#4b8c3c');
  c.shadowColor='#ff6572';c.shadowBlur=8;c.beginPath();c.arc(0,0,r+5,time*.5,time*.5+Math.PI*1.6);c.strokeStyle='#ff8c93';c.lineWidth=2;c.stroke();c.shadowBlur=0;
 }else if(kind==='cherry'){
  leaf(c,3,-8,-.7,'#4b8c3c');
 }else if(kind==='sniper'){
  c.beginPath();c.moveTo(-7,0);c.lineTo(7,0);c.strokeStyle='#eef7fa';c.lineWidth=2;c.stroke();
 }
 c.restore();return true;
}

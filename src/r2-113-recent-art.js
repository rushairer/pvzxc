// Original XC character artwork: distinct hand-built shapes; existing HD art is untouched.
import {HIGH_NUT_SHROOM,POT_EMPEROR,DIAMOND_SHIELD,METAL_SHROOM} from './r2-113-recent-plants.js';
const ids=new Set([HIGH_NUT_SHROOM,POT_EMPEROR,DIAMOND_SHIELD,METAL_SHROOM]);
export const isRecentArt=id=>ids.has(id);
const tau=Math.PI*2;
function oval(c,x,y,rx,ry,fill,stroke='#283640',width=2.2){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fillStyle=fill;c.fill();
 if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
}
function poly(c,pts,fill,stroke='#283640',width=2.5){
 c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();
 if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
}
function gradient(c,y1,y2,...colors){const g=c.createLinearGradient(-25,y1,28,y2);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function face(c,y,t,hurt){
 const blink=Math.cos(t*1.5)>.993;for(const x of [-11,11]){
  oval(c,x,y,8,blink?1.3:10,'#f8f8e8','#4a3820',1.5);
  if(!blink)oval(c,x+2,y+1,3,4,'#26372c',null);
 }
 c.beginPath();c.moveTo(-8,y+15);c.quadraticCurveTo(0,y+(hurt?10:20),8,y+15);c.strokeStyle='#4a3820';c.lineWidth=2.8;c.stroke();
}
export function drawRecentPlant(c,p,t=0,reduced=false){
 if(!isRecentArt(p?.id))return false;
 const time=reduced?0:t, bob=reduced?0:Math.sin(time*2.5)*1.2,hurt=Math.min(1,(p.hurtFx||0)/.26);
 c.save();c.translate(0,bob);oval(c,0,4,31,7,'#263d3650',null);
 if(p.id===HIGH_NUT_SHROOM){
  oval(c,0,-38,25,47,gradient(c,-86,1,'#f4ce80','#b77b38','#70451e'),'#543b23',3);
  for(let i=0;i<5;i++)oval(c,-16+i*8,-48-i%2*15,1.8,8,'#70471c66',null);
  oval(c,0,-79,35,10,'#65472c','#4a3820');
  oval(c,0,-89,37,20,gradient(c,-112,-72,'#ffe0a5','#ad7741','#67482a'),'#483522',3);
  for(let i=0;i<5;i++)oval(c,-24+i*12,-91+i%2*8,3,2,'#f3d195a0',null);
  face(c,-44,time,hurt);
  if(p.hp<p.maxHp*.55)poly(c,[[-21,-56],[-10,-51],[-18,-39],[-9,-28],[-14,-39],[-25,-48]],'#65441e',null);
 }else if(p.id===DIAMOND_SHIELD){
  const outline=[[0,-106],[37,-89],[31,-27],[16,-3],[0,8],[-16,-3],[-31,-27],[-37,-89]];
  poly(c,outline,gradient(c,-104,4,'#b7fbff','#509fc8','#21507d'),'#213b57',4);
  poly(c,[[0,-95],[28,-82],[22,-32],[0,-9],[-22,-32],[-28,-82]],gradient(c,-92,-12,'#d8ffff','#76cde8','#245d95'),'#d1f5ff',2.2);
  poly(c,[[0,-91],[17,-59],[0,-29],[-17,-59]],'#bffbff','#2c719b',2);
  poly(c,[[0,-91],[0,-59],[-17,-59]],'#ffffff',null);
  poly(c,[[0,-59],[17,-59],[0,-29]],'#3d97cb',null);
  if(hurt)oval(c,0,-51,45+hurt*9,57+hurt*9,'#9fe9ff22','#befaff',2);
 }else if(p.id===POT_EMPEROR){
  const y=-59;
  poly(c,[[-39,-40],[39,-40],[26,-4],[-26,-4]],gradient(c,-40,0,'#ffe6a3','#e2a32b','#8c551d'),'#71461d',3);
  oval(c,0,-40,39,9,'#ffe07d','#92601f',3);
  oval(c,0,y,22,22,gradient(c,y-22,y+22,'#fff5b0','#f5b533','#bc7021'),'#8c5b1c',2.5);
  for(let i=0;i<10;i++){const a=i*tau/10+time*.2;oval(c,Math.cos(a)*27,y+Math.sin(a)*25,7,10,'#fbd86c','#a77024',1);}
  face(c,y-5,time,hurt);
  poly(c,[[-25,-20],[-13,-25],[-4,-13],[9,-25],[25,-20],[0,-4]],'#fff0ae','#976421',1.4);
  if(p.attackFx>0)oval(c,0,-65,44,39,'#ffe77922','#ffeaa1',2);
 }else{
  oval(c,0,-19,14,22,gradient(c,-35,3,'#d5e4ea','#879aa8','#435d70'),'#32495c',2.5);
  oval(c,0,-47,35,20,gradient(c,-79,-28,'#f8fbff','#9fb7c8','#3b5870'),'#30495d',3);
  oval(c,0,-54,34,25,gradient(c,-82,-31,'#eefbff','#94aebd','#4f6d80'),'#30495d',3);
  for(let i=0;i<6;i++){const a=i*tau/6;oval(c,Math.cos(a)*23,-54+Math.sin(a)*15,3,3,'#e8fbff','#526a80',1.1);}
  face(c,-21,time,hurt);
 }
 if(hurt>0)oval(c,0,-44,32,45,'#ff9b7129',null);
 c.restore();return true;
}

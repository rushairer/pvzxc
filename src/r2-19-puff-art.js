// Extend the project's layered portraits. Keep the dedicated R106, R19,
// R2-5 and travel renderers in control of their original subjects.
import {drawR13Plant,r13Pose} from './plant-art-r13.js';
import {drawR37Plant} from './travel-r37-art.js';

export const R2_19_PUFF_IDS=Object.freeze([
 'puff-nut','puff-ice','doom-puff','puff-fume','v6-chomper-puff',
 'v6-cherry-puff','v6-potato-puff','frost-gatling-puff'
]);
const ids=new Set(R2_19_PUFF_IDS);
export const isR2_19PuffArt=id=>ids.has(id);
const clamp=n=>Math.max(0,Math.min(1,n||0));

function dot(c,x,y,rx,ry,fill,angle=0,edge){
 c.beginPath();c.ellipse(x,y,rx,ry,angle,0,2*Math.PI);c.fillStyle=fill;c.fill();
 if(edge){c.lineWidth=1.3;c.strokeStyle=edge;c.stroke();}
}
function rim(c,x,y,cx,cy,tx,ty,colour,width=1.4){
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(cx,cy,tx,ty);
 c.lineWidth=width;c.strokeStyle=colour;c.stroke();
}
function shard(c,x,y,len,tilt){
 c.save();c.translate(x,y);c.rotate(tilt);
 c.beginPath();c.moveTo(-4,0);c.lineTo(-3,-len*.65);c.lineTo(0,-len);
 c.lineTo(4,-len*.45);c.lineTo(3,0);c.closePath();
 c.fillStyle='#7de4ff';c.fill();c.lineWidth=1.4;c.strokeStyle='#2e7898';c.stroke();
 rim(c,-2,-1,0,-4,0,-len+2,'#f2ffff',1.6);
 c.restore();
}
function pearl(c,x,y,r,fill,edge){
 dot(c,x,y,r,r*.91,fill,-.25,edge);
 dot(c,x-r*.3,y-r*.39,r*.41,r*.2,'#fff9ecda',-.48);
}

function detail(c,id,p,fire,t){
 switch(id){
 case 'puff-nut':{
  // Shell ridges reveal deeper fissures as this particular member is hit.
  for(const side of [-1,1]){
   rim(c,side*12,-63,side*29,-50,side*18,-28,'#905732',2.2);
   rim(c,side*11,-61,side*25,-50,side*17,-31,'#ffe5a7',1.2);
  }
  for(const [x,y] of [[-15,-51],[-10,-57],[12,-55]])dot(c,x,y,2.2,1.3,'#925831',-.52);
  if(p.hp<p.maxHp*.66)rim(c,3,-68,-3,-62,4,-59,'#633d2a',2.4);
  if(p.hp<p.maxHp*.33)rim(c,4,-59,10,-58,6,-52,'#633d2a',2.1);
  break;
 }
 case 'puff-ice':
  for(const [x,y,h,a] of [[-26,-36,13,-.84],[-18,-44,11,-.52],[0,-48,16,.06],[22,-41,12,.64]])shard(c,x,y,h+fire*3,a);
  rim(c,-23,-30,-9,-22,20,-27,'#f1ffff',2.2);
  for(const x of [-17,-5,14])dot(c,x,-29,2,1.6,'#65a8cf');
  break;
 case 'puff-fume':
  for(let i=0;i<4;i++){
   const phase=(t*.56+i*.25)%1;
   dot(c,-24+8*i+Math.sin(phase*6+i)*3,-47-phase*18,3.2-phase,3.2-phase,'#a076cb99');
  }
  for(const [x,y,r] of [[-18,-39,4.5],[-5,-46,5],[8,-38,3.6]])pearl(c,x,y,r,'#9850ab','#68377f');
  rim(c,26,-50,37,-49,37,-40,'#f6ddff',1.8);
  break;
 case 'doom-puff':{
  const heat=clamp(1-(p.instantTimer??.8)/.8);
  for(const side of [-1,1]){
   rim(c,side*4,-34,side*12,-33,side*25,-39,'#ef7451',1.8+heat*1.4);
   rim(c,side*12,-34,side*15,-29,side*21,-30,'#ffc264',1.5);
  }
  dot(c,0,-46,5+heat*3,7+heat*2,'#ff864571');
  dot(c,0,-46,1.6+heat,3.6,'#fff6ab');
  break;
 }
 case 'v6-chomper-puff':
  rim(c,-19,-49,-10,-59,8,-56,'#f3d8ff',2);
  for(const [x,y,r] of [[-20,-41,3.2],[-11,-47,4],[0,-51,2.6]])dot(c,x,y,r,r*.72,'#f8dbfe',-.26);
  if(p.digestTimer>0)dot(c,-5,-35,8,4,'#ed94b099');
  break;
 case 'v6-cherry-puff':
  rim(c,-14,-51,-12,-65,3,-67,'#446336',2.7);
  pearl(c,-15,-52,8,'#de3243','#712332');
  pearl(c,-3,-55,7,'#fc5b42','#8f252f');
  rim(c,8,-35,17,-32,24,-40,'#ffaf89',1.8);
  break;
 case 'v6-potato-puff':{
  const ready=(p.age||0)>=(p.armedAt||9.5);
  for(const [x,y] of [[-24,-26],[-13,-35],[14,-32],[23,-24]])dot(c,x,y,3.1,1.8,'#986345',-.4);
  if(ready)dot(c,0,-54,13+Math.sin(t*6)*1.2,13,'#ff974945');
  pearl(c,0,-54,6,ready?'#ff4030':'#eaa447','#703b30');
  break;
 }
 }
}
export function drawR2_19Puff(c,p,time=0,reduced=false){
 if(!isR2_19PuffArt(p?.id))return false;
 const id=p.id,pose=r13Pose(p,time,reduced),hurt=clamp(p.hurtFx/.26);
 const fire=clamp(p.attackFx/.24),t=reduced?0:pose.t;
 c.save();c.lineCap='round';c.lineJoin='round';
 dot(c,0,5,30,6,'#243c3660');
 if(hurt&&!reduced)c.translate(-1.7*hurt,1.5*hurt);
 if(id==='frost-gatling-puff'){
  drawR37Plant(c,{...p,id:'travel-frost-gatling',stacks:1},time,reduced);
  for(const [x,y,h,a] of [[-28,-40,18,-.8],[-21,-50,15,-.48],[-10,-54,20,-.26]])shard(c,x,y,h+fire*2,a);
  for(const [x,y] of [[35,-40],[43,-31],[35,-22],[27,-31]])dot(c,x,y,2.5,3.4,fire>.1?'#faffff':'#175278');
 }else{
  drawR13Plant(c,p,time,reduced);
  c.save();c.translate(-pose.kick,pose.bob);c.rotate(pose.tilt);
  c.scale(1+pose.kick*.018,pose.squash);detail(c,id,p,fire,t);c.restore();
 }
 if(hurt){c.save();c.globalAlpha*=hurt*.32;dot(c,-6,-39,23,12,'#fff9dd',-.23);c.restore();}
 c.restore();
 return true;
}

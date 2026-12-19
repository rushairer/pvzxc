// R2-67 高价融合植物专属立绘：五株植物各有独立轮廓、材质与姿态。
// 只读取 p 的视觉状态（hp/maxHp/attackFx/hurtFx），不写入任何游戏状态。
import {SOUTHWEST_SHROOM,SOUTHWEST_HOLY_SHROOM,HONGBO_SHROOM,DAZZLE_SHROOM,GOLD_SHIELD} from './r2-67-premium-fusion.js';

const tau=Math.PI*2,ink='#1d3329';
export const R2_67_ART_IDS=Object.freeze([SOUTHWEST_SHROOM,SOUTHWEST_HOLY_SHROOM,HONGBO_SHROOM,DAZZLE_SHROOM,GOLD_SHIELD]);
export const isR2_67Art=id=>R2_67_ART_IDS.includes(id);
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v||0));
function grad(c,y,h,light,mid,dark){
 const g=c.createLinearGradient(0,y-h,0,y+h);
 g.addColorStop(0,light);g.addColorStop(.56,mid);g.addColorStop(1,dark);return g;
}
function oval(c,x,y,rx,ry,fill,rot=0,stroke=null,lw=2){
 c.beginPath();c.ellipse(x,y,rx,ry,rot,0,tau);c.fillStyle=fill;c.fill();
 if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke();}
}
function poly(c,pts,fill,stroke=ink,lw=2){
 c.beginPath();c.moveTo(pts[0][0],pts[0][1]);
 for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);
 c.closePath();c.fillStyle=fill;c.fill();
 if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke();}
}
function curve(c,color,lw,x,y,...coords){
 c.beginPath();c.moveTo(x,y);c.bezierCurveTo(...coords);c.lineWidth=lw;c.strokeStyle=color;c.stroke();
}
function dome(c,top,width,bottom,fill,stroke=ink,lw=3){
 // 半椭圆帽盖：两侧鼓起后在顶端平滑收拢，避免方形「卡片」轮廓。
 const h=bottom-top,shoulder=top+h*.45,apex=top-4;
 c.beginPath();c.moveTo(-width,bottom);
 c.bezierCurveTo(-width*1.02,shoulder,-width*.42,apex,0,apex);
 c.bezierCurveTo(width*.42,apex,width*1.02,shoulder,width,bottom);
 c.quadraticCurveTo(0,bottom+7,-width,bottom);c.closePath();
 c.fillStyle=fill;c.fill();if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke();}
}
export function premiumPose(p={},time=0,reduced=false){
 const t=reduced?0:(Number.isFinite(time)?time:0);
 const attack=clamp((p.attackFx||0)/.24),hurt=clamp((p.hurtFx||0)/.26),idle=reduced?0:Math.sin(t*2.6);
 return {t,idle,spin:t*1.35,attack,hurt,tilt:idle*.038-attack*.055,
  shieldFx:attack*(.65+attack*.35),ratio:p.maxHp>0?clamp(p.hp/p.maxHp):1};
}
// 菌柄、菌褶与根部草丛；五种造型共用骨架，帽盖与纹饰各自独立。
function stalk(c,q,pal){
 poly(c,[[-13,0],[-10,-26],[-8,-45],[8,-45],[10,-26],[13,0]],grad(c,-22,24,pal.light,pal.mid,pal.dark),ink,2.5);
 curve(c,pal.glow,2.4,-5,-8,-4,-24,-4,-34,-2,-42);
 oval(c,0,-45,23,7,pal.gill,0,pal.gillEdge,1.6);
 for(let i=-2;i<=2;i++)curve(c,pal.glow,1,i*4,-44,i*5,-38,i*6,-34,i*6,-32);
 for(const side of [-1,1])curve(c,ink,2,side*7,-2,side*13,0,side*18,-1,side*22,-3);
}
function rig(c,q,draw){
 c.save();c.translate(0,-3);c.rotate(q.tilt*.65);c.translate(0,q.idle*.7);draw();c.restore();
}
function sparks(c,q,count,radius,color,size=2.2){
 c.save();c.translate(0,-58);c.rotate(q.spin*.22);
 for(let i=0;i<count;i++){
  const a=i*tau/count,r=radius+Math.sin(q.t*2+i)*2;
  oval(c,Math.cos(a)*r,Math.sin(a)*r*.62,size,size,color);
 }
 c.restore();
}
function star(c,x,y,r,fill,stroke,lw=1.6){
 poly(c,[[x,y-r],[x+r*.26,y-r*.26],[x+r,y],[x+r*.26,y+r*.26],[x,y+r],[x-r*.26,y+r*.26],[x-r,y],[x-r*.26,y-r*.26]],fill,stroke,lw);
}
// 西南菇：毁灭菇的暗紫帽 + 火爆辣椒的火焰纹与引信。
function southwest(c,p,q){
 rig(c,q,()=>{
  stalk(c,q,{light:'#f5c58a',mid:'#bd7548',dark:'#5c3429',glow:'#ffe4ae',gill:'#3a1c2f',gillEdge:'#8d4b4b'});
  dome(c,-88,31,-47,grad(c,-66,25,'#7b436e','#3a2247','#170d22'),'#12091b',3.2);
  oval(c,0,-48,30,8,'#6b3450',0,'#d6754c',2);
  for(const [x,y,r] of [[-18,-68,6],[8,-76,5.5],[19,-62,4.5],[-3,-60,3.5],[-23,-56,3]])
   oval(c,x,y,r,r*.78,'#e2a86e',-.2,'#783d3d',1.2);
  for(let i=-2;i<=2;i++){
   const x=i*11,w=2.4+q.attack*1.4;
   curve(c,i%2?'#ff8544':'#ffc25a',w,x,-50,x+3,-62,x-3,-72,x+Math.sin(q.t*3+i)*3,-82);
  }
  // 顶端辣椒引信
  oval(c,0,-92,7,11,grad(c,-92,11,'#ff9b52','#df3f32','#8c1d24'),0,'#6b231f',1.8);
  poly(c,[[-3,-102],[0,-112],[3,-102]],'#4d9a4c','#245c2a',1.4);
  oval(c,-2,-96,1.8,4,'#ffd59a');
  if(q.attack>.05)sparks(c,q,7,38,'#ffb45c88',2+q.attack*2);
  if(q.ratio<.6)curve(c,'#2a1526',1.6,-12,-84,-7,-73,-11,-66,-6,-58);
 });
}
// 西南神圣菇：白金双层帽、背后光轮与环绕符文。
function southwestHoly(c,p,q){
 c.save();c.translate(0,-62);c.rotate(q.spin*.16);
 for(let i=0;i<12;i++){c.rotate(tau/12);poly(c,[[-4,-34],[0,-47],[4,-34]],'#ffe9a455',null,0);}
 c.restore();
 oval(c,0,-62,39,39,'#ffeeb522',0,'#fff3c0',2.2);
 rig(c,q,()=>{
  stalk(c,q,{light:'#fffdf0',mid:'#e8d8a8',dark:'#a98a4c',glow:'#ffffff',gill:'#d8bd78',gillEdge:'#8c6b25'});
  dome(c,-90,32,-47,grad(c,-68,26,'#fffdf3','#f2e2b2','#c9a75e'),'#9a7528',3.2);
  oval(c,0,-48,31,8,'#e4cf95',0,'#a97b28',2.2);
  c.save();c.translate(0,6);c.scale(.68,.72);
  dome(c,-90,32,-47,grad(c,-68,26,'#fffef8','#ffe9b0','#dcb95a'),null,0);
  c.restore();
  star(c,0,-69,12,'#fff9dc','#b8892c',2);
  oval(c,0,-69,3.4,3.4,'#e8b83c');
  for(const side of [-1,1])oval(c,side*22,-55,3,3,'#fff6cf',0,'#a97b28',1.2);
  curve(c,'#a97b28',2,-18,-24,0,-18,18,-24,0,-12);
  for(let i=0;i<3;i++)oval(c,(i-1)*10,-18+i%2*3,2.4,2.4,'#ffe9a5');
  sparks(c,q,8,44,'#fff3b8',2);
  if(q.ratio<.6)curve(c,'#9a7528',1.6,9,-86,5,-76,10,-68,15,-61);
 });
}
// 宏波菇：双樱桃红帽、金色连枝与向外扩散的波纹。
function hongbo(c,p,q){
 for(let i=0;i<3;i++){
  const r=26+i*11+Math.sin(q.t*2.4-i)*1.5;
  oval(c,0,-38,r,r*.28,'#ffe7a022',0,'#ffd77a88',1.8-i*.3);
 }
 oval(c,0,-62,38,38,'#ffd77a22',0,'#ffeab0',1.8);
 rig(c,q,()=>{
  stalk(c,q,{light:'#fff3cb',mid:'#dcae58',dark:'#8c6022',glow:'#fff8dc',gill:'#c0182e',gillEdge:'#7d1522'});
  dome(c,-86,30,-47,grad(c,-66,24,'#fff4d0','#e8c675','#a97b28'),'#8c6022',3);
  // 樱桃连枝
  curve(c,'#3d8a3c',4,0,-78,-10,-96,-18,-92,-18,-86);
  curve(c,'#3d8a3c',4,0,-78,10,-96,18,-92,18,-86);
  for(const [x,y] of [[-18,-86],[18,-86]]){
   oval(c,x,y,16,15,grad(c,y,16,'#ff9b8a','#e1373e','#8a1424'),0,'#6e1420',2.4);
   oval(c,x-5,y-6,5,3.2,'#ffd9c0',-.5);
   poly(c,[[x-2,y-16],[x+1,y-23],[x+5,y-15]],'#5ba64c','#27612b',1.3);
  }
  star(c,0,-62,8,'#ffe9a5','#a97b28',1.6);
  for(const side of [-1,1])oval(c,side*25,-52,3,3,'#fff2c4',0,'#a97b28',1.2);
  sparks(c,q,6,42,'#ffd6d0',2);
  if(q.attack>.05)for(let i=0;i<3;i++)oval(c,0,-38,30+i*12+18*q.attack,(30+i*12+18*q.attack)*.28,'#ff8a6a22',0,'#ffb08a',1.4);
  if(q.ratio<.6)curve(c,'#6e1420',1.6,-22,-92,-16,-84,-20,-78,-14,-72);
 });
}
// 炫炫菇：星辉紫蓝帽、中央金盾徽记与旋转星芒。
function dazzle(c,p,q){
 c.save();c.translate(0,-62);c.rotate(q.spin*.3);
 for(let i=0;i<8;i++){const a=i*tau/8;star(c,Math.cos(a)*40,Math.sin(a)*26,4+q.attack*2,'#fff6cf88',null,0);}
 c.restore();
 rig(c,q,()=>{
  stalk(c,q,{light:'#e8dcff',mid:'#9c84d8',dark:'#4a317d',glow:'#f4ecff',gill:'#f0c95c',gillEdge:'#a97b28'});
  dome(c,-90,32,-47,grad(c,-68,26,'#d7d0ff','#8169d2','#33236e'),'#2b1b5c',3.2);
  oval(c,0,-48,31,8,'#b9a4ef',0,'#f0d583',2.2);
  c.save();c.translate(0,-68);c.rotate(q.spin*.12);
  for(let i=0;i<9;i++){const a=i*tau/9,r=12+(i%3)*7;star(c,Math.cos(a)*r,Math.sin(a)*r*.72,2.4,'#fff3c0',null,0);}
  c.restore();
  // 徽记沿用金盾的盾形轮廓，但尺寸独立
  poly(c,[[0,-82],[11,-78],[10,-62],[0,-54],[-10,-62],[-11,-78]],grad(c,-68,14,'#fff4b8','#f2bf36','#a9701a'),'#7b501a',2.2);
  star(c,0,-68,6,'#fff9dc','#8a5c1c',1.2);
  for(let i=-1;i<=1;i++)curve(c,'#f6e3ff',1.5,i*12,-56,i*12+2,-64,i*12-1,-72,i*12+1,-80);
  sparks(c,q,10,45,'#d8c8ff',2.2);
  if(q.shieldFx>.05){
   poly(c,[[0,-104],[38,-92],[34,-30],[0,2],[-34,-30],[-38,-92]],'#ffe89a22',0,0);
   oval(c,0,-52,42,54,'#ffe89a22',0,'#fff0b0',2);
  }
  if(q.ratio<.6)curve(c,'#2b1b5c',1.6,14,-84,8,-76,13,-68,18,-62);
 });
}
// 金盾：独立的金属盾牌，没有茎、叶、枪口或射手轮廓。
// drawTemporary 与正式渲染分发共用这一份造型。
export function drawGoldShieldBody(c,p,q){
 c.save();c.rotate(q.tilt*.4);c.translate(0,q.idle*1.1);
 const outline=()=>{
  c.beginPath();c.moveTo(0,-88);c.lineTo(30,-78);c.lineTo(28,-28);
  c.quadraticCurveTo(26,-8,0,4);c.quadraticCurveTo(-26,-8,-28,-28);
  c.lineTo(-30,-78);c.closePath();
 };
 if(q.shieldFx>.05){
  oval(c,0,-42,48+12*q.shieldFx,56+12*q.shieldFx,'#ffe89a30',0,'#fff0b0',2.4);
  oval(c,0,-42,38,46,'#fff6cf33',0,'#fff8dc',1.4);
 }
 // 底座让盾牌像立在地面的实体，而不是植物器官
 oval(c,0,2,22,5,'#8a6a3055',0,'#6b4d1e',1.6);
 outline();c.fillStyle=grad(c,-42,48,'#fff6c9','#e8b43d','#93611a');c.fill();
 c.lineWidth=4;c.strokeStyle='#6b4515';c.stroke();
 c.save();c.translate(0,-42);c.scale(.86,.87);c.translate(0,42);
 outline();c.lineWidth=2.6;c.strokeStyle='#fff3bc';c.stroke();c.restore();
 for(let i=-2;i<=2;i++)curve(c,i%2?'#b7842655':'#fff9d955',1.6,i*10,-76,i*10+2,-58,i*10-2,-34,i*10,-8);
 for(const [x,y] of [[-24,-74],[24,-74],[-23,-32],[23,-32],[0,-84],[0,-6]])
  oval(c,x,y,2.7,2.7,'#fff2c2',0,'#7b501a',1.2);
 // 沿盾面缓慢巡游的金属高光，使立绘有独立的时间姿态而非静止贴图。
 c.save();c.translate(0,-42);
 for(let i=0;i<4;i++){
  const a=(q.spin||0)*.5+i*tau/4;
  oval(c,Math.cos(a)*23,Math.sin(a)*30,2.5,2.5,'#fff9dc',0,'#c58c22',.9);
 }
 c.restore();
 // 中央纹章：六边形金座 + 四角星
 poly(c,[[0,-64],[13,-56],[13,-36],[0,-28],[-13,-36],[-13,-56]],grad(c,-46,18,'#fffbe0','#ffd75c','#c58c22'),'#8a5c1c',2.4);
 curve(c,'#fff9d8',3,-9,-52,0,-47,9,-52,0,-44);
 star(c,0,-46,8,'#fffbe8','#a9701a',1.6);
 oval(c,0,-46,2.4,2.4,'#c58c22');
 poly(c,[[-6,0],[0,10],[6,0]],'#c58c22','#6b4515',1.4);
 if(q.ratio<.66)curve(c,'#6b4515',1.8,-18,-70,-11,-58,-16,-48,-8,-40);
 if(q.ratio<.33){
  curve(c,'#6b4515',1.8,20,-72,13,-60,20,-50,12,-42);
  curve(c,'#6b4515',1.4,-22,-24,-13,-20,-8,-12,-2,-6);
 }
 if(q.hurt>0)oval(c,0,-42,34,48,'#ff715540');
 c.restore();
}
export function drawR2_67Plant(c,p,time=0,reduced=false){
 if(!isR2_67Art(p?.id))return false;
 const q=premiumPose(p,time,reduced);
 if(p.id===SOUTHWEST_SHROOM)southwest(c,p,q);
 else if(p.id===SOUTHWEST_HOLY_SHROOM)southwestHoly(c,p,q);
 else if(p.id===HONGBO_SHROOM)hongbo(c,p,q);
 else if(p.id===DAZZLE_SHROOM)dazzle(c,p,q);
 else drawGoldShieldBody(c,p,q);
 return true;
}

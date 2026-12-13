import {BLAST_EMPEROR,NUCLEAR_NUT,R84_IDS} from './r84-originals.js';
import {drawR27Plant,drawR79Round} from './plant-art-r27.js';
export const isR84Art=id=>R84_IDS.includes(id);
const T=Math.PI*2;
function oval(c,x,y,rx,ry,fill,edge=null,w=1.5){c.beginPath();c.ellipse(x,y,rx,ry,0,0,T);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function line(c,fn,color,w){c.beginPath();fn(c);c.strokeStyle=color;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke();}
function leaf(c,x,y,a,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const g=c.createRadialGradient(18-35*.29,-11-35*.42,1,18,-11,35);['#f1ff9e','#9ee735','#49ab1d','#1d6016'].forEach((v,i)=>g.addColorStop(i/3,v));c.beginPath();c.moveTo(0,0);c.bezierCurveTo(2,-21,28,-29,40,-13);c.quadraticCurveTo(49,3,36,7);c.quadraticCurveTo(36,-7,26,-1);c.quadraticCurveTo(12,10,0,0);c.closePath();c.fillStyle=g;c.fill();c.strokeStyle='#24551f';c.lineWidth=2.5;c.stroke();line(c,q=>{q.moveTo(1,0);q.quadraticCurveTo(16,-13,31,-14);},'#386e25',1.7);c.restore();}
export function drawR84Plant(c,p,time=0,reduced=false){
 if(!isR84Art(p?.id))return false;
 c.save();
 const idle=reduced?0:Math.sin((p.age??time)*2.45),attack=reduced?0:Math.min(1,(p.attackFx||0)/.24);
 if(p.id===BLAST_EMPEROR){
  c.save();c.scale(.86,.86);drawR27Plant(c,{...p,id:'solar-cherry-nut',emperorCharge:0},time,reduced);c.restore();
  c.save();c.translate(7,-90+idle*.6-attack*2);c.scale(.54,.54);drawR27Plant(c,{id:'solar-cherry-nut',hp:4000,maxHp:4000,age:p.age||0},time,reduced);c.restore();
  leaf(c,3,-90,-2.86,.8);leaf(c,4,-88,-.24,.72);
  if(Number.isFinite(p.blastEnergy)){
   const cd=Math.max(0,Math.min(5,p.blastCooldown||0)),n=p.blastClicks||0;
   c.fillStyle='#263321';c.fillRect(-39,-162,78,11);c.fillStyle='#6a7d4a';c.fillRect(-37,-160,74,7);
   if(cd>0){c.fillStyle='#efb147';c.fillRect(-37,-160,74*cd/5,7);}
   c.strokeStyle='#fff2b4';c.lineWidth=1.5;c.strokeRect(-39,-162,78,11);
   c.font='bold 12px sans-serif';c.textAlign='center';c.fillStyle='#253321';c.strokeStyle='#f9e9b5';c.lineWidth=2.5;
   const label='充能 '+p.blastEnergy+(n?' · '+n+'级':'');c.strokeText?.(label,0,-167);c.fillText(label,0,-167);
  }
 }else{
  drawR27Plant(c,{...p,id:'cherry-nut'},time,reduced);
  for(const side of [-1,1]){
   c.save();c.translate(side*30,-30);c.rotate(side*.24);
   oval(c,0,0,9,17,'#51435d','#2f2835',2);oval(c,-side*2,-3,3.4,8,'#c0e77a');c.restore();
  }
  oval(c,0,-23,13,12,'#382f3f','#261e29',1.9);
  for(let i=0;i<3;i++){const a=i*T/3-Math.PI/2;c.save();c.translate(0,-23);c.rotate(a);c.beginPath();c.moveTo(0,0);c.arc(0,0,10,-.44,.44);c.closePath();c.fillStyle='#daee80';c.fill();c.restore();}
  oval(c,0,-23,2.7,2.7,'#e9f6b8');
  if(attack>0){c.beginPath();c.ellipse(0,-37,48+8*attack,50+7*attack,0,0,T);c.strokeStyle='rgba(216,246,130,'+(attack*.8)+')';c.lineWidth=3;c.stroke();}
 }
 c.restore();return true;
}
export function drawR84Round(c,b){
 if(b.artPlantId!==BLAST_EMPEROR)return false;
 if(b.visualKind==='sun-blast')return drawR79Round(c,{...b,artPlantId:'imitation-solar-emperor'});
 if(b.visualKind!=='blastlight-emperor-roll')return false;
 c.save();c.translate(b.x,b.y);c.rotate(b.x*.04);c.scale(.69,.69);c.translate(0,48);drawR27Plant(c,{id:'solar-cherry-nut',hp:4000,maxHp:4000,age:0},0,true);c.restore();return true;
}
export function drawR84Aura(c,s,B,reduced=false){
 for(let r=0;r<B.rows;r++)for(let col=0;col<B.cols;col++){
  const p=s.grid[r][col];if(p?.id!==NUCLEAR_NUT||p.sleeping||p.hp<=0)continue;
  const r0=Math.max(0,r-1),r1=Math.min(B.rows-1,r+1),c0=Math.max(0,col-1),c1=Math.min(B.cols-1,col+1),x=B.x+c0*B.cw,y=B.y+r0*B.ch,w=(c1-c0+1)*B.cw,h=(r1-r0+1)*B.ch;
  c.save();c.fillStyle='rgba(159,221,72,'+(reduced?.085:.075+.035*Math.sin(s.t*3))+')';c.fillRect(x,y,w,h);c.strokeStyle='#c9ee7355';c.lineWidth=2;c.strokeRect(x+2,y+2,w-4,h-4);c.restore();
 }
}

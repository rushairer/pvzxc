import {PVZ2_IDS} from './r53-pvz2.js';
const styles={
 'xc-snapdragon':['#e95b36','#9e2926','#ffca52'],'xc-cold-dragon':['#87e3f5','#337aab','#e9ffff'],'xc-thunder-dragon':['#e8c956','#8a6621','#fff4a5'],
 'xc-electric-pea':['#7de4ee','#1676a0','#e3ffff'],'xc-shadow-pea':['#a28ae8','#473577','#e8bdff'],'xc-primal-pea':['#a3a55b','#555a31','#e3d595'],'xc-goo-pea':['#92bc48','#3b722d','#e3f77b'],
 'xc-lightning-reed':['#9bd659','#477d29','#ffffa0'],'xc-moonflower':['#9d8cdf','#493478','#c9f4ff']
};
function ellipse(c,x,y,rx,ry,a,b=a,stroke='#263b30',width=1.5){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);
 const g=c.createLinearGradient(x-rx,y-ry,x+rx,y+ry);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
}
function path(c,pts,fill,stroke='#263b30',w=2){c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}
function leaf(c,x,y,dir){c.save();c.translate(x,y);c.scale(dir,1);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(11,-30,38,-17);c.quadraticCurveTo(32,4,0,0);c.fillStyle='#71b647';c.fill();c.strokeStyle='#325e30';c.lineWidth=2;c.stroke();c.beginPath();c.moveTo(0,0);c.lineTo(27,-12);c.stroke();c.restore();}
function eye(c,x,y){ellipse(c,x,y,8,11,'#fff','#dce8e1','#203839',1.5);ellipse(c,x+2,y+1,3.5,6,'#15292c','#15292c',null);ellipse(c,x+3,y-2,1.5,2,'#fff','#fff',null);}
function bolt(c,x,y,k,color){c.save();c.translate(x,y);c.scale(k,k);path(c,[[2,-13],[-7,1],[0,1],[-4,13],[10,-3],[3,-3]],color,'#80652c',1);c.restore();}
export const isPVZ2Art=id=>PVZ2_IDS.includes(id);
export function drawPVZ2Plant(c,p,t,reduced=false){
 if(!isPVZ2Art(p.id))return false;
 const [a,b,hi]=styles[p.id],bob=reduced?0:Math.sin(t*3+(p.age||0)) *2,attack=Math.max(0,p.attackFx||0)/.24,hurt=Math.max(0,p.hurtFx||0);
 c.save();c.translate(0,bob);if(hurt>0)c.globalAlpha*=.8;
 leaf(c,-4,2,-1);leaf(c,4,2,1);ellipse(c,0,-19,7,26,'#9bc85d','#316636','#294d2c',2);
 if(p.id==='xc-moonflower'){
  if(p.r53Powered){c.save();c.shadowColor='#b5a6ff';c.shadowBlur=16;ellipse(c,0,-49,30,30,'#9a7fdb55','#c5c6fc44',null);c.restore();}
  for(let i=0;i<8;i++){c.save();c.translate(0,-52);c.rotate(i*Math.PI/4);ellipse(c,0,-25,10,18,hi,b,'#47326c');c.restore();}
  ellipse(c,0,-52,23,24,a,b,'#3b2f68',2);ellipse(c,-7,-57,8,11,hi,'#7b70b5',null);eye(c,-8,-50);eye(c,9,-50);
  c.beginPath();c.arc(0,-43,7,0,Math.PI);c.strokeStyle='#352650';c.lineWidth=2;c.stroke();
 }else if(p.id==='xc-lightning-reed'){
  for(let i=0;i<3;i++){c.save();c.translate((i-1)*15,0);c.rotate((i-1)*.14);ellipse(c,0,-37,4,36,'#b8e072','#377e32','#315d35');ellipse(c,0,-68,8,16,hi,a,'#36663a');bolt(c,0,-76,.8,'#fff0a0');c.restore();}
  eye(c,-7,-53);eye(c,7,-53);
 }else if(p.id.endsWith('dragon')){
  c.save();c.translate(attack*7,0);
  for(let i=0;i<3;i++)path(c,[[-29+i*12,-59],[-34+i*12,-85],[-13+i*12,-70]],hi,b,1.5);
  ellipse(c,-5,-50,29,26,a,b,b,2.2);ellipse(c,17,-41,27,17,a,b,b,2.2);
  path(c,[[-18,-66],[-23,-92],[-5,-74]],hi,b);
  eye(c,0,-58);eye(c,14,-56);ellipse(c,34,-45,3,4,b,b,null);
  c.beginPath();c.moveTo(7,-36);c.quadraticCurveTo(26,-29+attack*10,40,-35);c.strokeStyle=b;c.lineWidth=2.5;c.stroke();
  path(c,[[18,-35],[23,-27],[27,-35]],'#fff7d7',b,1);
  if(p.id==='xc-thunder-dragon')bolt(c,-15,-38,.9,hi);
  if(attack>0){c.globalAlpha*=attack;ellipse(c,44,-38,9,7,hi,a,null);}
  c.restore();
 }else{
  const primal=p.id==='xc-primal-pea',goo=p.id==='xc-goo-pea',electric=p.id==='xc-electric-pea';
  c.save();c.translate(attack*5,0);
  ellipse(c,-8,-51,29,26,a,b,b,2);ellipse(c,23,-49,22,17,a,b,b,2);ellipse(c,37,-49,12,17,hi,b,b,2);ellipse(c,39,-49,7,10,'#182a35',b,b,1);
  if(primal){path(c,[[-32,-69],[-19,-85],[-8,-72],[4,-86],[17,-70]],hi,b);ellipse(c,-19,-28,10,5,'#7c784d',b,null);}
  if(electric){bolt(c,-27,-63,.8,hi);bolt(c,14,-75,.7,hi);}
  if(goo){for(let i=0;i<3;i++)ellipse(c,25+i*5,-33+i*5,5,8,hi,a,b,1);}
  if(p.id==='xc-shadow-pea'){path(c,[[-30,-63],[-35,-87],[-16,-75],[-4,-84],[10,-70]],a,b);if(p.r53Powered){c.shadowColor=hi;c.shadowBlur=12;ellipse(c,39,-49,6,9,hi,a,null);c.shadowBlur=0;}}
  eye(c,-12,-56);eye(c,2,-54);c.restore();
 }
 c.restore();return true;
}
export function drawPVZ2Round(c,p){
 if(!isPVZ2Art(p.artPlantId))return false;
 const [a,b,hi]=styles[p.artPlantId];c.save();c.translate(p.x,p.y);
 if(p.artPlantId==='xc-primal-pea')path(c,[[-12,-4],[-6,-11],[7,-9],[13,0],[5,10],[-8,8]],a,b,2);
 else{ellipse(c,0,0,12,10,a,b,b,1.5);ellipse(c,-3,-4,5,3,hi,a,null);if(p.artPlantId==='xc-electric-pea'||p.artPlantId==='xc-thunder-dragon')bolt(c,0,0,.65,hi);}
 c.restore();return true;
}
export function drawPVZ2Effects(c,s,reduced=false){
 for(const f of s.r53Fx||[]){
  const alpha=Math.max(0,Math.min(1,(f.end-s.t)/.24));if(!alpha)continue;
  c.save();c.globalAlpha=alpha*.8;c.lineCap='round';
  const color=f.kind==='fire'?'#ff9a42':f.kind==='ice'?'#a2efff':'#c7f9ff';
  c.beginPath();c.moveTo(f.a.x,f.a.y);
  if(f.kind==='electric'&&!reduced){for(let i=1;i<6;i++){const q=i/6;c.lineTo(f.a.x+(f.b.x-f.a.x)*q,f.a.y+(f.b.y-f.a.y)*q+(i%2?7:-7));}}
  c.lineTo(f.b.x,f.b.y);c.strokeStyle=color;c.lineWidth=f.kind==='electric'?5:18;c.stroke();c.strokeStyle='#fff9dc';c.lineWidth=f.kind==='electric'?1.5:5;c.stroke();c.restore();
 }
}

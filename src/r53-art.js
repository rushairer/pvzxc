import {isPvz2} from './r53-plants.js';
// Original vector artwork; no imported official sprite assets.
const colors={
 'snapdragon':['#e4a642','#f9db63','#9d4926'],
 'cold-snapdragon':['#57a9d8','#d4f6ff','#275d9e'],
 'thunder-snapdragon':['#9d72de','#fdf082','#4c3787'],
 'electric-pea':['#60cce8','#c7ffff','#277aaa'],
 'shadow-pea':['#7860b7','#d4a8f8','#382568'],
 'primal-pea':['#8eae51','#d2d892','#596b38'],
 'goo-pea':['#69c84d','#c5f36b','#356d37'],
 'moonflower':['#53549f','#c3b4ff','#24295a'],
 'lightning-reed':['#d8c95c','#ffffae','#777c36']
};
const oval=(c,x,y,rx,ry,fill,stroke='#223b28',w=2)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}};
const path=(c,pts,fill,stroke='#223b28',w=2)=>{c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);if(fill){c.closePath();c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke();}};
const grad=(c,x,y,hi,lo,r=48)=>{const g=c.createRadialGradient(x-12,y-13,2,x,y,r);g.addColorStop(0,hi);g.addColorStop(1,lo);return g;};
function leaf(c,x,y,angle){c.save();c.translate(x,y);c.rotate(angle);oval(c,0,0,21,8,grad(c,0,0,'#a7da5d','#397b35',24));path(c,[[-18,0],[17,0]],null,'#c1e88d',1.5);c.restore();}
function eye(c,x,y,ang=0){c.save();c.translate(x,y);c.rotate(ang);oval(c,0,0,8,12,'#fff8da','#263736',1.8);oval(c,3,1,3.2,6,'#192a35',null);oval(c,4,-2,1.4,2,'#fff',null);c.restore();}
function bolt(c,x,y,scale=1){c.save();c.translate(x,y);c.scale(scale,scale);path(c,[[0,-14],[-9,2],[-1,2],[-5,15],[12,-4],[3,-4],[8,-14]],'#f9f18a','#5a6a8c',1);c.restore();}
export function drawPvz2Plant(c,p,time=0,reduced=false){
 if(!isPvz2(p.id))return false;
 const [base,hi,lo]=colors[p.id],dragon=p.id.includes('snapdragon'),atk=Math.min(1,(p.attackFx||0)/.32),bob=reduced?0:Math.sin(time*2.5)*1.8;
 c.save();c.translate(0,bob);c.rotate(reduced?0:Math.sin(time*1.7)*.022);
 leaf(c,-16,0,-.35);leaf(c,16,0,.35);
 path(c,[[0,0],[-6,-21],[1,-44]],null,dragon?'#658a34':'#36794a',9);
 if(p.id==='moonflower'){
  if(p.attackFx>0){oval(c,0,-49,43,43,'#c3b4ff35',null);}
  for(let i=0;i<9;i++){const a=i*Math.PI*2/9;c.save();c.translate(Math.cos(a)*23,-48+Math.sin(a)*23);c.rotate(a);oval(c,0,0,18,10,grad(c,0,0,hi,base,20),lo);c.restore();}
  oval(c,0,-48,21,22,grad(c,0,-48,'#babfff',lo,28),lo);eye(c,-7,-51);eye(c,8,-51);path(c,[[-5,-38],[0,-35],[5,-38]],null,'#dcd9ff',2);
 }else if(p.id==='lightning-reed'){
  for(let i=0;i<3;i++){const x=(i-1)*14;path(c,[[x*.5,-3],[x-3,-27],[x,-67-i%2*8]],null,'#697e32',5);oval(c,x,-72-i%2*8,8,16,grad(c,x,-72,hi,base,18),lo);bolt(c,x,-84-i%2*8,.65);}
  eye(c,-7,-58);eye(c,7,-58);if(atk)bolt(c,24,-73,1+atk*.6);
 }else if(dragon){
  for(let i=0;i<4;i++)path(c,[[-27+i*10,-55],[-29+i*10,-82-i%2*8],[-12+i*10,-60]],hi,lo);
  oval(c,-11,-45,27,30,grad(c,-11,-45,hi,base,39),lo,2.5);
  oval(c,14,-38-atk*2,27,19,grad(c,14,-40,hi,base,35),lo,2.5);
  eye(c,0,-53,-.12);eye(c,15,-53,-.18);
  oval(c,33,-40,4,3,lo,null);path(c,[[4,-28],[17,-25+atk*5],[38,-32]],null,lo,3);
  for(let i=0;i<2;i++)path(c,[[13+i*12,-27],[17+i*12,-20],[21+i*12,-29]],'#fffae5',lo,1);
  if(p.id==='thunder-snapdragon')bolt(c,-24,-49,.8);
  if(p.id==='cold-snapdragon'){for(const k of [-1,1])path(c,[[-16,-40],[-16+8*k,-48]],null,'#e0ffff',2);}
 }else{
  if(p.r53Powered)oval(c,-5,-49,43,35,'#ae7dff44',null);
  if(p.id==='primal-pea')for(let i=0;i<4;i++)path(c,[[-28+i*9,-58],[-31+i*9,-79+i%2*5],[-11+i*9,-57]],'#bdc78b',lo);
  oval(c,-9,-47,27,30,grad(c,-9,-47,hi,base,39),lo,2.5);
  oval(c,22+atk*6,-43,24,16,grad(c,22,-43,hi,base,34),lo,2.5);
  oval(c,40+atk*6,-43,8,13,lo,'#25343b',2.5);
  oval(c,40+atk*6,-43,4,8,'#26323a',null);
  eye(c,-14,-53,p.id==='primal-pea'?-.24:0);eye(c,1,-53,p.id==='primal-pea'?-.24:0);
  if(p.id==='electric-pea'){bolt(c,-25,-72,.82);bolt(c,13,-71,.65);}
  if(p.id==='shadow-pea')path(c,[[-26,-54],[-31,-81],[-8,-68]],hi,lo);
  if(p.id==='goo-pea'){oval(c,28,-25,5,8,hi,lo,1);oval(c,-19,-29,4,5,hi,lo,1);}
  if(p.id==='primal-pea')path(c,[[-23,-59],[-6,-62],[3,-57]],null,lo,4);
 }
 if(p.hurtFx>0){c.globalAlpha=Math.min(.35,p.hurtFx);oval(c,-5,-44,33,30,'#fff2c5',null);}
 c.restore();return true;
}
export function drawPvz2Round(c,b,t=0){
 if(!isPvz2(b.artPlantId))return false;
 const [base,hi,lo]=colors[b.artPlantId],stone=b.artPlantId==='primal-pea',electric=['electric-pea','thunder-snapdragon'].includes(b.artPlantId);
 c.save();c.translate(b.x,b.y);if(stone)c.rotate(t*8);
 if(electric||b.r53Powered)oval(c,0,0,18,15,hi+'55',null);
 oval(c,0,0,stone?13:10,stone?12:9,grad(c,0,0,hi,base,17),lo,2);oval(c,-3,-3,3,2,'#ffffffb0',null);
 if(electric)bolt(c,0,0,.65);
 if(stone)path(c,[[-6,-7],[1,-2],[-2,6],[7,9]],null,lo,2);
 c.restore();return true;
}
export function drawPvz2Effects(c,s){
 for(const f of s.r53Fx||[]){c.save();c.globalAlpha=Math.min(1,f.left/.2);
 if(f.kind==='electric'){
  const dx=f.tx-f.x,dy=f.ty-f.y,pts=[[f.x,f.y]];for(let i=1;i<7;i++){const u=i/7,offset=Math.sin(i*7+f.x)*9;pts.push([f.x+dx*u+offset,f.y+dy*u-offset]);}pts.push([f.tx,f.ty]);path(c,pts,null,'#54cbff',7);path(c,pts,null,'#ffffd4',2.5);
 }else if(f.kind==='fire'||f.kind==='ice'){
  const fire=f.kind==='fire';for(let i=1;i<=7;i++){const u=i/7,x=f.x+(f.tx-f.x)*u,y=f.y+(f.ty-f.y)*u+Math.sin(i*5)*11;oval(c,x,y,13+u*17,8+u*10,fire?(i%2?'#ff9a35aa':'#ffdf69cc'):(i%2?'#86dffff0':'#dcffffbb'),null);}
 }else{for(let i=0;i<4;i++)oval(c,f.x+(f.tx-f.x)*i/3,f.y+(f.ty-f.y)*i/3,5,4,f.kind==='goo'?'#96e95a':'#c3b999',null);}
 c.restore();}
}

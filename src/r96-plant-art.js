// R96 new plants only: existing fivepeater and every approved sprite unchanged.
const IDS=['ice-fivepeater','cherry-fivepeater','fivepeater-gatling','cherry-emperor-spike'];
export const isR96Art=id=>IDS.includes(id);
const TAU=Math.PI*2;
function oval(c,x,y,rx,ry,fill,edge=null,w=1.7){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function path(c,fn,fill,edge,w=2){c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function grad(c,x,y,r,colors){const g=c.createRadialGradient(x-r*.25,y-r*.3,1,x,y,r);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function line(c,pts,color,w){c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.stroke();}
function leaf(c,d){c.save();c.scale(d,1);path(c,q=>{q.moveTo(0,-2);q.bezierCurveTo(15,-29,41,-21,44,-9);q.bezierCurveTo(30,10,10,8,0,-2);},'#75b149','#355c2b');line(c,[[2,-2],[22,-8],[37,-9]],'#b8da79',1.5);c.restore();}
function head(c,x,y,size,kind,a){const ice=kind==='ice-fivepeater',cherry=kind==='cherry-fivepeater',gun=kind==='fivepeater-gatling',edge=ice?'#336d83':cherry?'#82313b':'#38572b',palette=ice?['#e7fbff','#91d8ed','#4a92af']:cherry?['#ffc2a4','#e56658','#a43543']:['#d7efa4','#8fbd55','#507e38'];
 c.save();c.translate(x-a*2,y);c.scale(size,size);oval(c,-5,0,23,23,grad(c,-8,-5,31,palette),edge,2.5);oval(c,13,2,17,15,grad(c,10,-2,23,palette),edge,2);oval(c,27,2,7.6,13,palette[1],edge,2);oval(c,27,2,4.5,9,ice?'#204d68':cherry?'#64212d':'#293d25');oval(c,-10,-7,3.7,6,'#253238');oval(c,-11,-9,1.4,1.9,'#fff8dd');
 if(ice){path(c,q=>{q.moveTo(-23,-14);q.lineTo(-24,-31);q.lineTo(-10,-20);q.lineTo(-3,-33);q.lineTo(2,-18);},'#d7faff','#6fb8d1',1.3);}
 if(cherry){line(c,[[0,-20],[6,-29],[14,-24]],'#3c702e',3);oval(c,13,-19,8,8,grad(c,13,-20,11,['#ffc3ae','#ef514a','#992936']),'#7a2834');}
 if(gun){path(c,q=>{q.moveTo(-30,-13);q.lineTo(-28,-27);q.lineTo(2,-30);q.lineTo(16,-14);},'#405b35','#283d27');oval(c,24,-2,10,15,'#637d48','#314530');for(const yy of [-9,-2,5,12])oval(c,30,yy,3.2,3.5,'#202c25');}
 c.restore();
}
export function drawR96Plant(c,p,t=0,reduced=false){
 if(!isR96Art(p?.id))return false;c.save();
 const a=reduced?0:Math.min(1,(p.attackFx||0)/.24),bob=reduced?0:Math.sin((p.age??t)*2.4)*1.6;
 if(p.id==='cherry-emperor-spike'){
  oval(c,0,4,46,9,'#385c2977');path(c,q=>{q.moveTo(-47,0);q.quadraticCurveTo(-55,-30,-29,-35);q.quadraticCurveTo(0,-55,29,-35);q.quadraticCurveTo(55,-30,47,0);},grad(c,-9,-24,56,['#ffb5a1','#da424a','#862537']),'#742b36',2.6);
  for(let i=0;i<7;i++){const x=-42+i*14;path(c,q=>{q.moveTo(x-7,-15);q.lineTo(x,-40-(i%2)*7-a*4);q.lineTo(x+8,-15);},'#ec6b58','#862d3d',1.8);}
  for(const x of [-16,16]){oval(c,x,-12,6,8,'#fff3d3','#662634');oval(c,x+1,-11,2.8,4.5,'#342329');}
  path(c,q=>{q.moveTo(-19,-38);q.lineTo(-24,-59);q.lineTo(-8,-50);q.lineTo(0,-67);q.lineTo(8,-50);q.lineTo(24,-59);q.lineTo(19,-38);},'#eac14b','#936127');oval(c,0,-49,4.8,6,'#ed8994');leaf(c,-1);leaf(c,1);
 }else{
  const heads=[[-34,-43+bob,.59],[-23,-70+bob,.67],[0,-99+bob,.78],[19,-70+bob,.67],[32,-43+bob,.59]],ice=p.id==='ice-fivepeater';
  oval(c,0,4,39,9,'#385c2977');c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-2,-32,0,-99+bob);c.lineCap='round';c.strokeStyle=ice?'#40798a':'#345d2b';c.lineWidth=10;c.stroke();c.strokeStyle=ice?'#91cbd6':'#7fb648';c.lineWidth=4.5;c.stroke();
  for(const [i,[x,y]] of heads.entries()){if(i===2)continue;c.beginPath();c.moveTo(0,i===0||i===4?-21:-38);c.quadraticCurveTo(x*.65,-33+bob,x,y);c.strokeStyle=ice?'#40798a':'#345d2b';c.lineWidth=7;c.stroke();c.strokeStyle=ice?'#91cbd6':'#86bd52';c.lineWidth=3;c.stroke();}
  leaf(c,-1);leaf(c,1);for(const i of [0,4,1,3,2])head(c,...heads[i],p.id,a);
 }
 if(p.sleeping){c.fillStyle='#d9f8ff';c.font='bold 19px system-ui';c.fillText('Z',35,-95);}
 c.restore();return true;
}
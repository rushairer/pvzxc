import {zombieLimbPose} from './animation.js';
// Stage 2 revision 1. Expanded vector art based on the original R18 character identities.
// Only visual state is read; no changes to game balance or stored entities.
export const R2_1_IDS=Object.freeze(['pea-zombie','iron-pea-zombie','iron-nut-zombie','cherry-nut-zombie','cherry-newspaper','silver-box','gold-box','diamond-box']);
const ids=new Set(R2_1_IDS),T=Math.PI*2,skin=['#d7dca6','#8f9d72','#48583e'],steel=['#f1efe0','#9ca5a8','#424d57'],red=['#ffab80','#c34b39','#702a2d'],nut=['#efc282','#b78349','#67472e'];

const cache=new Map(),LIMIT=40,W=184,H=222,X=92,Y=203;
const fits={'pea-zombie':.94,'iron-pea-zombie':.98,'iron-nut-zombie':.98,'cherry-nut-zombie':.88,'cherry-newspaper':1,'silver-box':.95,'gold-box':.94,'diamond-box':.94};
const clamp=v=>Math.min(1,Math.max(0,Number(v)||0)),quant=(v,n)=>Math.round(clamp(v)*n)/n;
export const isR2_1Zombie=id=>ids.has(id);
function grad(c,x,y,r,p){const g=c.createRadialGradient(x-r*.28,y-r*.4,1,x,y,r);if(!g||typeof g.addColorStop!=='function')return p[1];g.addColorStop(0,p[0]);g.addColorStop(.61,p[1]);g.addColorStop(1,p[2]);return g;}
function shape(c,f,fill,edge='#3e4132',w=2.2){c.beginPath();f(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function poly(c,pts,fill,edge,w){shape(c,q=>pts.forEach((p,i)=>i?q.lineTo(...p):q.moveTo(...p)),fill,edge,w);}
function oval(c,x,y,rx,ry,fill,edge='#3c4235',w=1.9){c.beginPath();c.ellipse(x,y,rx,ry,0,0,T);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function line(c,pts,fill,w=2){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=fill;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function eye(c,x,y,rx,ry){oval(c,x,y,rx,ry,'#f9efbf','#51533c',1.5);oval(c,x-rx*.23,y,rx*.25,ry*.23,'#232820',null);}

function linear(c,x,y,X,Y,p){const g=typeof c.createLinearGradient==='function'?c.createLinearGradient(x,y,X,Y):null;if(!g||typeof g.addColorStop!=='function')return p[1];p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g;}
function curve(c,fn,color,w=1.5){c.beginPath();fn(c);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.stroke();}
function bolt(c,x,y,r=2.4){oval(c,x,y,r,r,grad(c,x,y,r+2,steel),'#4b5960',.8);line(c,[[x-r*.5,y+.4],[x+r*.5,y-.4]],'#4d5c66',.75);}
function crack(c,x,y,color='#6b554c',s=1){line(c,[[x-7*s,y-8*s],[x,y],[x-3*s,y+6*s],[x+6*s,y+12*s]],color,1.8*s);}
export function r2_1Pose(z={},reduced=false){
 const still=reduced||z.frozen>0||z.butter>0||Number.isFinite(z.deathElapsed);
 const rage=z.type==='cherry-newspaper'&&!(z.armor>0);
 const shell=!!(z.armor>0||z.bodyShellArt>0&&z.hp>0);
 const gait=zombieLimbPose(z,reduced,12,rage?8:5.2);
 return {step:gait.step,head:gait.head,liftLeft:gait.liftLeft,liftRight:gait.liftRight,arm:gait.arm,bite:still?0:quant(gait.bite,4),hit:quant((z.hitFx||0)/.26,3),wear:Math.min(3,Math.floor(clamp(1-(Number(z.hp)||0)/Math.max(1,Number(z.maxHp)||1))*4)),shell,armor:shell?1:0,rage,paper:!rage&&z.type==='cherry-newspaper',paperWear:z.type==='cherry-newspaper'?Math.min(3,Math.floor(clamp(1-(z.armor||0)/Math.max(1,z.armorMax||400))*4)):0};
}
function body(c,q){
 oval(c,0,4,34,8,'#283e3255',null);
 for(const [x,d] of [[-13,1],[17,-1]]){
  const lift=(d===1?q.liftLeft:q.liftRight)*7,knee=x-q.step*d*7,foot=x+q.step*d*10;
  line(c,[[x,-55],[knee,-29-lift*.45],[foot,-8-lift]],'#353c4c',16);
  line(c,[[x-3,-52],[knee-3,-29-lift*.45],[foot-3,-9-lift]],'#68758a',2.2);
  c.save();c.translate(0,-lift);
  shape(c,k=>{k.moveTo(foot-18,-8);k.quadraticCurveTo(foot-17,-16,foot-6,-14);k.lineTo(foot+9,-12);k.quadraticCurveTo(foot+16,-4,foot+12,2);k.lineTo(foot-21,2);k.quadraticCurveTo(foot-26,-4,foot-18,-8);},linear(c,foot,-14,foot,3,['#b3916c','#7b6047','#46382e']),'#41372e',1.9);
  line(c,[[foot-20,1],[foot+10,1]],'#c2ac95',1.25);c.restore();
 }
 // Rear shoulder, elbow and hand track the opposite stride. The original
 // foreground arm and torso cover their shared joint; no extra live layers.
 const backElbow=28+q.arm*7,backHand=-10+q.arm*8-q.bite*13,backY=-66-q.bite*9-q.arm*4;
 c.save();c.translate(-q.hit*2,q.step*.7);
 line(c,[[20,-101],[backElbow,-79],[backHand,backY]],'#4d493e',12);
 line(c,[[22,-100],[backElbow+1,-80],[backHand,backY-1]],'#887b60',1.8);
 oval(c,backHand-4,backY,8,6,grad(c,backHand-4,backY,11,skin),'#465942',1.4);
 for(let i=0;i<2;i++)line(c,[[backHand-8,backY-2+i*3],[backHand-3,backY-2+i*3]],'#758a61',1);
 shape(c,k=>{k.moveTo(-24,-106);k.quadraticCurveTo(-4,-117,19,-110);k.bezierCurveTo(36,-100,39,-69,24,-48);k.quadraticCurveTo(2,-41,-20,-52);k.quadraticCurveTo(-30,-82,-24,-106);},grad(c,3,-84,53,['#c4a588','#916e53','#493c36']),'#493c33',2.5);
 poly(c,[[-15,-107],[10,-108],[12,-65],[-9,-62]],linear(c,-10,-105,9,-62,['#f6eaca','#dbcfad','#aa9f84']),'#6c6555',1.1);
 poly(c,[[-7,-104],[0,-99],[8,-70],[0,-62],[-6,-69]],linear(c,-5,-104,8,-66,['#e68d6b','#b94b44','#703739']),'#754338',1);
 poly(c,[[-23,-105],[-8,-108],[-15,-94],[-6,-85],[-16,-68]],'#7e5e49','#514236',1.15);
 poly(c,[[18,-106],[7,-108],[17,-96],[8,-84],[22,-64]],'#b08e6b','#514236',1.15);
 for(const y of [-77,-61])bolt(c,19,y,1.7);
 const ax=-27-q.bite*10-q.arm*8,ay=-67-q.bite*6+q.arm*3;
 line(c,[[21,-96],[-3-q.arm*5,-77-q.bite*3],[ax,ay]],'#5e4939',13);line(c,[[18,-98],[-3-q.arm*5,-79-q.bite*3],[ax,ay-2]],'#a18566',2.1);
 oval(c,ax-5,ay,9,7,grad(c,ax-5,ay,12,skin),'#465942',1.6);
 for(let i=0;i<3;i++)line(c,[[ax-10,ay-4+i*3],[ax-4,ay-4+i*3]],'#758a61',1);
 c.restore();
}
function zombieHead(c,q){shape(c,k=>{k.moveTo(-32,2);k.bezierCurveTo(-40,-28,-20,-48,9,-47);k.bezierCurveTo(37,-44,39,-10,24,6);k.lineTo(15,25+q.bite*6);k.quadraticCurveTo(-7,28,-25,12);},grad(c,-6,-13,43,skin),'#42513a',2.8);eye(c,-21,-13,10,13);eye(c,5,-16,14,16);line(c,[[-25,-33],[-15,-35],[-5,-31]],'#677451',2);line(c,[[2,-47],[8,-55],[8,-47]],'#34382b',2);oval(c,-26,1,3,4,'#344432',null);oval(c,-17,2,2.2,3.4,'#344432',null);oval(c,-10,12+q.bite*3,18,9+q.bite*5,'#54362d','#433c2d');for(let i=0;i<4;i++)poly(c,[[-24+i*9,7],[-17+i*9,7],[-18+i*9,13],[-24+i*9,13]],'#eee5bc','#8c805b',.7);}

function peaHead(c,iron,q){const p=iron?steel:['#d9f692','#86ba47','#386e2d'];shape(c,k=>{k.moveTo(-28,-19);k.bezierCurveTo(-18,-43,23,-45,34,-16);k.bezierCurveTo(46,16,22,34,-4,27);k.quadraticCurveTo(-20,26,-30,13);k.lineTo(-44,18);k.lineTo(-44,-21);},grad(c,2,-10,48,p),'#425b35',2.8);oval(c,-44,0,13,22,grad(c,-44,0,22,p),'#45543a',2.5);oval(c,-46,0,7,15,'#243a28','#4b6240');oval(c,5,-18,5,8,'#293c24',null);oval(c,3,-21,1.6,2.2,'#f3f6d2',null);shape(c,k=>{k.moveTo(15,-35);k.quadraticCurveTo(20,-54,38,-47);k.quadraticCurveTo(42,-35,22,-32);},grad(c,24,-42,20,['#b0d260','#619338','#315b29']));if(iron){poly(c,[[0,-35],[27,-30],[35,-8],[24,14],[16,23],[18,-8]],grad(c,22,-15,36,steel),'#61696d',1.8);for(const y of [-20,9])oval(c,26,y,3,3,'#d8dadd','#62696b',1);}}

function nutHead(c,cherry,q){const p=cherry?red:nut;shape(c,k=>{k.moveTo(-36,15);k.bezierCurveTo(-41,-11,-26,-43,-7,-49);k.bezierCurveTo(15,-59,39,-35,41,-5);k.bezierCurveTo(45,25,22,34,-9,31);k.quadraticCurveTo(-29,32,-36,15);},grad(c,-8,-13,53,p),'#68452d',2.8);for(let i=0;i<13;i++){const x=Math.sin(i*2.4)*30,y=Math.cos(i*2.4)*29-7;line(c,[[x-2,y],[x+3,y-2]],p[2],1.3);}eye(c,-13,-11,10,12);eye(c,10,-13,9,11);oval(c,-9,13,13,5+q.bite*4,'#68412f');if(cherry){line(c,[[4,-47],[8,-65],[23,-66]],'#53743b',4);shape(c,k=>{k.moveTo(9,-61);k.quadraticCurveTo(-7,-74,-17,-63);k.quadraticCurveTo(-8,-51,9,-61);},'#629346','#426633',1.7);}if(q.armor>0&&!cherry){poly(c,[[-42,-35],[35,-41],[42,-11],[-40,-5]],grad(c,0,-25,45,steel),'#56616a',2.3);line(c,[[-40,-34],[33,-39]],'#e7e9df',3);for(let x=-31;x<40;x+=15)oval(c,x,-23,2.5,2.5,'#646e73',null);}}

function enhancedHead(c,id,q){
 if(id==='pea-zombie'||id==='iron-pea-zombie'){
  const iron=id==='iron-pea-zombie';peaHead(c,iron,q);
  curve(c,k=>{k.moveTo(-51,-13);k.quadraticCurveTo(-44,-21,-37,-13);},iron?'#faf6df':'#dff3a5',2);
  oval(c,13,-28,8,3,iron?'#f0f3df':'#d8ee96',null);
  if(iron){for(const y of [-20,9])bolt(c,26,y,2.8);line(c,[[3,-31],[24,-27],[31,-9]],'#eef0df',1.45);}
  if(q.wear>0)crack(c,18,12,iron?'#535f67':'#54823d',.65);
 }else if(id==='iron-nut-zombie'||id==='cherry-nut-zombie'){
  const red=id==='cherry-nut-zombie';
  // The plant-shaped head is part of the body, not a removable HP shield.
  nutHead(c,red,{...q,armor:q.shell?1:0});
  for(const d of [-1,1])curve(c,k=>{k.moveTo(d*10,-42);k.bezierCurveTo(d*26,-26,d*28,8,d*18,26);},red?'#983848':'#96673f',1.8);
  if(red)oval(c,-21,-27,7,3,'#ffc1a4',null);
  else if(q.shell){for(let x=-30;x<=30;x+=15)bolt(c,x,-23,2.4);line(c,[[-35,-32],[29,-38]],'#eef2e3',1.8);}
  if(q.wear>0)crack(c,24,16,red?'#812d3e':'#724b32',.7);
  if(q.wear>2)crack(c,-24,-4,red?'#812d3e':'#724b32',.55);
 }else{
  zombieHead(c,q);
  if(q.rage){line(c,[[-28,-27],[-10,-19]],'#8b4337',3.6);line(c,[[0,-20],[19,-30]],'#8b4337',3.6);oval(c,-22,0,7,4,'#c77750aa',null);oval(c,23,-1,7,5,'#bd624caa',null);}
 }
}
function helmet(c,id,q){
 if(!q.shell)return;
 const d=id==='diamond-box',g=id==='gold-box',p=d?['#e5ffff','#86d2e7','#366b91']:g?['#fff5b2','#dfad4a','#8f5a26']:['#edf2ec','#a1b3bc','#566773'];
 const pts=d?[[-43,1],[-46,-29],[-25,-50],[23,-50],[46,-28],[41,1]]:g?[[-40,1],[-44,-30],[-24,-46],[26,-46],[43,-29],[39,1]]:[[-37,1],[-39,-40],[37,-40],[39,1]];
 poly(c,pts,linear(c,-43,-44,42,2,p),p[2],2.7);
 if(d){
  poly(c,[[-46,-29],[-25,-50],[-9,-36],[0,-9]],'#c8f8fa', '#75bfd6',1.0);
  poly(c,[[-25,-50],[23,-50],[13,-36],[-9,-36]],'#f0ffff','#9cd8df',1.0);
  poly(c,[[23,-50],[46,-28],[0,-9],[13,-36]],'#6daacb','#4b88aa',1.1);
  line(c,[[-46,-29],[0,-9],[46,-28]],'#e9ffff',2.1);
  line(c,[[-9,-36],[0,-9],[13,-36]],'#d5fbff',1.5);
 }else{
  poly(c,[[-34,-35],[30,-36],[35,-19],[-31,-18]],linear(c,-34,-36,30,-18,p),p[2],1.3);
  line(c,[[-32,-33],[28,-34]],p[0],2);
  if(g){poly(c,[[-12,-25],[0,-37],[12,-25],[0,-12]],linear(c,-10,-36,11,-14,['#fff8c1','#d3a342','#99682d']),p[2],1.4);}
  else for(const x of [-23,0,23])bolt(c,x,-26,2.5);
 }
 poly(c,[[-42,-6],[42,-6],[39,5],[-40,5]],linear(c,-40,-6,40,5,p),p[2],1.8);
 line(c,[[-37,-4],[37,-4]],p[0],1.4);
 if(q.wear>0)crack(c,-22,-25,p[2],.9);
 if(q.wear>1)crack(c,21,-17,p[2],.66);
}
function paper(c,q){
 c.save();c.translate(-26,-79);c.rotate(q.head*.035-q.bite*.08);
 const tear=q.paperWear>=2;
 poly(c,[[-31,-32],[-2,-24],[28,-33],[29,tear?8:28],[tear?19:0,tear?15:36],[0,36],[-31,27]],linear(c,-31,-32,29,32,['#fff6d9','#e2d1b1','#9f8f72']),'#77664f',2);
 line(c,[[-2,-23],[0,34]],'#a79a81',1.8);
 for(const x of [-24,5])for(let y=-7;y<22;y+=7){if(tear&&x>0&&y>8)continue;line(c,[[x,y],[x+16,y-1]],'#94836b',1.1);}
 oval(c,-13,-16,8,5,'#d97052','#9b4b35',1.2);
 line(c,[[-24,-20],[-19,-21],[-3,-18]],'#b36a4b',1.2);
 if(q.paperWear>0)crack(c,-23,12,'#ad9978',.85);
 oval(c,-23,12,6,10,grad(c,-23,12,13,skin));oval(c,29,11,6,10,grad(c,29,11,13,skin));c.restore();
}
function direct(c,id,q){c.save();c.scale(fits[id],fits[id]);body(c,q);c.save();c.translate(-7+q.bite*4-q.hit*2,-116+q.head*1.5);c.rotate(q.head*.025-q.step*.016-q.bite*.025);enhancedHead(c,id,q);if(id.endsWith('-box')){c.translate(0,-23);helmet(c,id,q);}c.restore();if(q.paper)paper(c,q);c.restore();}
function sprite(id,q){
 if(typeof document==='undefined'||typeof document.createElement!=='function')return null;
 const key=id+':'+Object.values(q).join(':');
 if(cache.has(key)){const v=cache.get(key);cache.delete(key);cache.set(key,v);return v;}
 const cv=document.createElement('canvas');cv.width=W*2;cv.height=H*2;const c=cv.getContext('2d');if(!c)return null;c.scale(2,2);c.translate(X,Y);direct(c,id,q);
 if(cache.size>=LIMIT)cache.delete(cache.keys().next().value);cache.set(key,cv);return cv;
}
export const r2_1CacheSize=()=>cache.size;
export function drawR2_1Zombie(c,z,reduced=false){
 if(!isR2_1Zombie(z?.type))return false;const q=r2_1Pose(z,reduced),cv=sprite(z.type,q);c.save();
 if(cv){c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(cv,-X,-Y,W,H);}else direct(c,z.type,q);
 c.restore();return true;
}

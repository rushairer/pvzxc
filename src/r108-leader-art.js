import {zombieLimbPose} from './animation.js';
// R108 original leader-family illustrations. Only rendering changes.
// Previous art, combat definitions, hitboxes, HP and save schema are retained.
export const R108_IDS=Object.freeze(['obsidian-garg','obsidian-imp','football-general','black-football-nut']);
const ids=new Set(R108_IDS),TAU=Math.PI*2,INK='#292936';
const obs=['#d4c0e5','#9275b6','#62527e','#342c4a','#211d31'];
const metal=['#e3e1d7','#a3adb8','#626c80','#3a4256','#252b38'];
const gold=['#fff0b1','#e6bf6b','#ae7940','#644831'];
const skin=['#dce3b0','#b0bf86','#758e65','#475b46'];
const wood=['#edc78c','#c89961','#89603f','#543b31'];
const cache=new Map(),LIMIT=32;
const dims={'obsidian-garg':[234,224,117,197],'obsidian-imp':[128,137,64,112],'football-general':[198,193,99,174],'black-football-nut':[160,182,80,166]};
const clamp=v=>Math.max(0,Math.min(1,Number(v)||0));
const quant=(v,n)=>Math.round(clamp(v)*n)/n;
export const isR108Leader=id=>ids.has(id);
function radial(c,x,y,r,p){const g=c.createRadialGradient(x-r*.28,y-r*.3,0,x,y,r);if(!g||typeof g.addColorStop!=='function')return p[1];p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g;}
function linear(c,x,y,X,Y,p){const g=typeof c.createLinearGradient==='function'?c.createLinearGradient(x,y,X,Y):null;if(!g||typeof g.addColorStop!=='function')return p[1];p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g;}
function shape(c,fn,f,e=INK,w=1.9){c.beginPath();fn(c);c.closePath();c.fillStyle=f;c.fill();if(e){c.strokeStyle=e;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function poly(c,pts,f,e=INK,w=1.9){shape(c,k=>{k.moveTo(...pts[0]);for(const pt of pts.slice(1))k.lineTo(...pt);},f,e,w);}
function oval(c,x,y,rx,ry,f,e=null,w=1.4,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);c.fillStyle=f;c.fill();if(e){c.strokeStyle=e;c.lineWidth=w;c.stroke();}}
function stroke(c,fn,f,w=1.5){c.beginPath();fn(c);c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function line(c,pts,f,w=1.5){stroke(c,k=>{k.moveTo(...pts[0]);for(const pt of pts.slice(1))k.lineTo(...pt);},f,w);}
function facet(c,x,y,w,h,p=obs){
 const l=x-w*.5,r=x+w*.5,t=y-h*.5,b=y+h*.5,d=Math.min(w,h)*.19;
 poly(c,[[l,t+d],[l+d,t],[r-d,t],[r,t+d],[r-d*.5,b-d],[r-d,b],[l+d,b],[l+d*.5,b-d]],linear(c,l,t,r,b,p),p.at(-1),2.15);
 poly(c,[[l,t+d],[l+d,t],[r-d,t],[x,y-h*.13],[l+d*.5,b-d]],p[1],null);
 poly(c,[[r-d,t],[r,t+d],[r-d*.5,b-d],[r-d,b],[x,y-h*.13]],p[3],null);
 line(c,[[l+d+1,t+2],[r-d-1,t+2],[r-3,t+d+1]],p[0],1.3);
 line(c,[[l+d,b-3],[r-d,b-3]],p.at(-1),1.25);
}
function gem(c,x,y,w,h,p=obs){
 poly(c,[[x,y-h],[x+w,y],[x,y+h],[x-w,y]],linear(c,x-w,y-h,x+w,y+h,p),p.at(-1),1.8);
 poly(c,[[x,y-h+2],[x,y],[x-w+2,y]],p[0],null);
 poly(c,[[x,y],[x+w-2,y],[x,y+h-2]],p[2],null);
 line(c,[[x,y-h+2],[x+w-2,y]],p[1],1.2);
}
function stud(c,x,y,r=2){oval(c,x,y,r,r,radial(c,x,y,r+1,metal),'#414858',.8);}
function crack(c,x,y,s=1){line(c,[[x-8*s,y-6*s],[x,y],[x-3*s,y+6*s],[x+6*s,y+12*s]],'#272436',1.8*s);line(c,[[x-6*s,y-7*s],[x+1*s,y-1*s]],'#b3a0cc',.85*s);}
function eyes(c,x,y,s=1){
 for(const d of [-1,1]){const xx=x+d*9*s;oval(c,xx,y,7*s,9*s,'#fff2cb','#495343',1.2);oval(c,xx-1.7*s,y+1,3.2*s,5.3*s,'#334236');oval(c,xx-2.6*s,y-2*s,1.2*s,1.5*s,'#fff');}
}
function face(c,x,y,s,bite=0){
 c.save();c.translate(x,y);c.scale(s,s);
 shape(c,k=>{k.moveTo(-25,-4);k.bezierCurveTo(-31,-24,-18,-37,2,-36);k.bezierCurveTo(22,-37,32,-19,28,-1);k.quadraticCurveTo(24,15,11,18+bite*4);k.quadraticCurveTo(-12,24,-25,-4);},radial(c,-5,-12,39,skin),'#445840',2.2);
 eyes(c,-2,-8,1);line(c,[[-23,-19],[-12,-21],[-5,-17]],'#586e51',2.1);line(c,[[3,-18],[12,-24],[22,-21]],'#586e51',2.1);
 oval(c,-7,3,3.4,2.7,'#455e43');oval(c,1,4,2.3,2.2,'#455e43');
 shape(c,k=>{k.moveTo(-17,10);k.quadraticCurveTo(-1,6,17,10);k.quadraticCurveTo(8,21+bite*4,-7,19+bite*4);k.quadraticCurveTo(-16,17,-17,10);},'#493b35','#435244',1);
 for(let i=0;i<3;i++)poly(c,[[-12+i*8,10],[-6+i*8,10],[-7+i*8,16],[-12+i*8,15]],'#eee1b8','#8a8167',.7);
 oval(c,14,-29,4,2,'#dce9bc',null,0,-.3);c.restore();
}
function limbs(c,q,w=1,p=obs){
 for(const d of [1,-1]){const x=d*17*w,a=-q.step*d,lift=(d===1?q.liftLeft:q.liftRight)*7*w;
 line(c,[[x,-51],[x+a*9,-25-lift*.5]],'#343648',16*w);
 line(c,[[x+a*9,-25-lift*.5],[x-a*7,-6-lift]],'#49485c',14*w);
 facet(c,x+a*9,-26-lift*.5,20*w,17*w,p);c.save();c.translate(0,-lift);
 shape(c,k=>{k.moveTo(x-a*7-16*w,-9);k.lineTo(x-a*7+9*w,-12);k.quadraticCurveTo(x-a*7+18*w,-4,x-a*7+13*w,3);k.lineTo(x-a*7-18*w,3);k.quadraticCurveTo(x-a*7-23*w,-3,x-a*7-16*w,-9);},linear(c,x,-10,x,4,metal),INK,2);
 line(c,[[x-a*7-14*w,1],[x-a*7+10*w,1]],'#a4a4af',1.2);c.restore();}
}
export function r108Pose(z={},reduced=false){
 const stopped=reduced||z.frozen>0||z.butter>0||Number.isFinite(z.deathElapsed),t=Number(z.anim)||0;
 const gait=zombieLimbPose(z,reduced,12,5.8),step=gait.step;
 const armor=!!(z.armor>0),shell=armor||z.bodyShellArt>0&&z.hp>0;
 const wear=Math.min(3,Math.floor(clamp(1-(Number(z.hp)||0)/Math.max(1,Number(z.maxHp)||1))*4));
 return {step,liftLeft:gait.liftLeft,liftRight:gait.liftRight,arm:gait.arm,bite:stopped?0:quant(gait.bite,4),hit:quant((z.hitFx||0)/.26,3),wind:stopped||!z.eating?0:quant(1-(z.biting||0)/(z.period||1.6),3),thrown:stopped?0:quant((z.leaderThrowFx||0)/.55,3),grow:stopped?0:quant((z.leaderGrowthFx||0)/.45,3),charge:!stopped&&z.type==='obsidian-imp'&&z.chargeLeft>0,armor,shell,wear};
}
function obsidianHelm(c,x,y,s=1){
 c.save();c.translate(x,y);c.scale(s,s);
 poly(c,[[-29,-8],[-23,-29],[-9,-35],[11,-35],[29,-20],[32,-6],[21,0],[16,-15],[-16,-15],[-23,1]],linear(c,-27,-34,30,1,obs),INK,2.3);
 poly(c,[[-23,-29],[-9,-35],[11,-35],[1,-24],[-16,-15]],obs[1],null);
 gem(c,0,-24,8,10);line(c,[[-26,-12],[-17,-18]],obs[0],1.4);line(c,[[18,-15],[27,-8]],obs[0],1.4);
 c.restore();
}
function hammer(c,q){
 // Articulated hammer: the arm moves with the real windup, strike and throw flags.
 const angle=-.56-q.wind*.42+q.bite*1.04-q.thrown*.48+q.arm*.11;
 c.save();c.translate(-34,-102);c.rotate(angle);
 line(c,[[0,0],[-11,35]],'#615970',17);facet(c,-10,32,24,25);
 line(c,[[-10,40],[-10,-26]],'#443747',10);line(c,[[-12,38],[-12,-26]],'#b0a0a7',2.1);
 facet(c,-10,-33,63,32,obs);gem(c,-10,-33,13,10);
 facet(c,-37,-33,10,24,metal);facet(c,17,-33,10,24,metal);
 if(q.wear>1)crack(c,-29,-34,.66);c.restore();
}
function giant(c,q){
 oval(c,0,5,48,8,'#283c3255');limbs(c,q,1.23);
 c.save();c.translate(-q.hit*2,-1);
 // Wide, angular torso and faceted shoulder guards.
 facet(c,0,-86,78,79,obs);
 for(const d of [-1,1]){facet(c,d*30,-112,36,32,obs);poly(c,[[d*20,-124],[d*30,-140],[d*41,-123]],linear(c,d*20,-140,d*42,-119,obs),INK,1.7);stud(c,d*29,-115);}
 gem(c,0,-87,14,18);line(c,[[-25,-63],[0,-57],[25,-63]],'#a794c1',2.2);
 line(c,[[31,-98],[39-q.arm*4,-82-q.thrown*5],[45+q.thrown*9,-67-q.thrown*15]],'#625774',19);facet(c,45+q.thrown*9,-62-q.thrown*15,24,29);
 face(c,-3,-139,.92,q.bite);
 if(q.armor)obsidianHelm(c,-3,-145,.99);
 if(q.wear)crack(c,-23,-80);if(q.wear>1)crack(c,21,-103,.8);
 hammer(c,q);c.restore();
}
function imp(c,q){
 oval(c,0,4,27,6,'#293d3250');
 c.save();c.scale(.62,.62);c.translate(-q.hit*2,0);if(q.charge)c.rotate(-.12);
 limbs(c,q,.76);facet(c,0,-74,49,51,obs);gem(c,0,-72,9,11);
 for(const d of [-1,1]){line(c,[[d*20,-88],[d*26-d*q.arm*3,-77-q.bite*3],[d*30-q.bite*9+d*q.arm*5,-64]],'#6d617d',12);facet(c,d*30-q.bite*9+d*q.arm*5,-61,17,17,obs);}
 face(c,-4,-113,.85,q.bite);obsidianHelm(c,-4,-123,.82);
 if(q.wear>1)crack(c,14,-78,.64);c.restore();
 // A compact trail marks the existing charge state without implying a new attack.
 if(q.charge){line(c,[[30,-17],[43,-14]],'#aa91cf90',2.2);line(c,[[29,-29],[40,-27]],'#cdb5f290',1.6);}
}
function footballHelm(c,x,y,s=1){
 c.save();c.translate(x,y);c.scale(s,s);
 shape(c,k=>{k.moveTo(-31,2);k.bezierCurveTo(-38,-17,-22,-35,0,-36);k.bezierCurveTo(25,-35,37,-19,32,2);k.lineTo(18,9);k.lineTo(-23,9);},radial(c,-7,-17,40,metal),INK,2.5);
 poly(c,[[-8,-34],[6,-34],[10,-6],[-10,-6]],linear(c,-9,-34,8,-5,gold),'#674c30',1.1);
 poly(c,[[-30,-4],[25,-4],[24,12],[-30,12]],'#242b36',INK,1.7);
 for(let i=0;i<3;i++)line(c,[[-28,1+i*5],[23,1+i*5]],'#a1acb9',1.8);
 for(const x0 of [-22,22])stud(c,x0,-13,2.6);c.restore();
}
function nutFace(c,x,y,bite){
 c.save();c.translate(x,y);
 shape(c,k=>{k.moveTo(-30,15);k.bezierCurveTo(-36,-7,-24,-31,-4,-36);k.bezierCurveTo(19,-41,36,-21,34,5);k.quadraticCurveTo(31,22,11,23);k.quadraticCurveTo(-17,26,-30,15);},radial(c,-9,-14,43,wood),'#594333',2.3);
 for(const d of [-1,1])stroke(c,k=>{k.moveTo(d*9,-31);k.bezierCurveTo(d*23,-17,d*25,0,d*17,19);},'#936b45',1.8);
 for(let i=0;i<9;i++){const xx=Math.sin(i*2.3)*25,yy=Math.cos(i*2.3)*21-4;line(c,[[xx-1.5,yy],[xx+2.2,yy-2]],'#a27a51',1);}
 eyes(c,-2,-4,1);line(c,[[-17,-17],[-6,-13]],'#6a4936',2.5);line(c,[[5,-13],[18,-18]],'#6a4936',2.5);
 stroke(c,k=>{k.moveTo(-12,11);k.quadraticCurveTo(0,8+bite*3,12,11);},'#694b39',2.2);
 c.restore();
}
function football(c,q,nut){
 oval(c,0,4,nut?32:37,7,'#293d3255');limbs(c,q,1,metal);c.save();c.translate(-q.bite*4,-1);
 facet(c,0,-79,nut?53:70,62,nut?wood:metal);
 for(const d of [-1,1]){facet(c,d*30,-105,29,25,metal);line(c,[[d*29,-92],[d*36-d*q.arm*4,-77-q.bite*4],[d*42-q.bite*8+d*q.arm*6,-62]],'#596555',15);facet(c,d*42-q.bite*8+d*q.arm*6,-61,18,24,metal);}
 if(nut){
  if(q.shell){nutFace(c,-2,-120,q.bite);facet(c,-2,-148,59,14,metal);}
  else face(c,-2,-120,.9,q.bite);
 }else{
  face(c,-3,-121,.92,q.bite);
  if(q.shell)footballHelm(c,-3,-127,.93);
  gem(c,0,-79,11,14,gold);
  // Distinct commander pennant and visual growth flare.
  line(c,[[35,-84],[39,-154]],'#8e7650',5);line(c,[[37,-88],[41,-152]],'#e7c37d',1.4);
  shape(c,k=>{k.moveTo(40,-152);k.quadraticCurveTo(53,-159,68,-147);k.lineTo(65,-125);k.quadraticCurveTo(52,-137,40,-131);},linear(c,41,-151,67,-126,['#d2b2d8','#85688e','#4c385b']),INK,1.8);
  gem(c,53,-141,5,7,gold);
  if(q.grow>0){oval(c,0,-81,31+7*q.grow,27+7*q.grow,'#00000000','#e9c67b',1.5+q.grow*1.5);}
 }
 if(q.wear>0)crack(c,-18,-78,.7);if(q.wear>1)crack(c,29,-102,.55);c.restore();
}
function draw(c,id,q){if(id==='obsidian-garg')giant(c,q);else if(id==='obsidian-imp')imp(c,q);else football(c,q,id==='black-football-nut');}
function cached(id,q){
 if(typeof document==='undefined'||typeof document.createElement!=='function')return null;
 const key=id+':'+Object.values(q).join(':');
 if(cache.has(key)){const v=cache.get(key);cache.delete(key);cache.set(key,v);return v;}
 const [w,h,x,y]=dims[id],cv=document.createElement('canvas');cv.width=w*2;cv.height=h*2;const c=cv.getContext('2d');if(!c)return null;
 c.scale(2,2);c.translate(x,y);draw(c,id,q);
 if(cache.size>=LIMIT)cache.delete(cache.keys().next().value);cache.set(key,cv);return cv;
}
export const r108CacheSize=()=>cache.size;
export function drawR108Leader(c,z,reduced=false){
 if(!isR108Leader(z?.type))return false;
 const q=r108Pose(z,reduced),cv=cached(z.type,q);c.save();
 if(cv){const [w,h,x,y]=dims[z.type];c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(cv,-x,-y,w,h);}else draw(c,z.type,q);
 c.restore();return true;
}

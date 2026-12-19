import {zombieLimbPose} from './animation.js';
// R107 independent mechanical zombie artwork. No change to collision, combat,
// animation timing, body/armor HP, or previously shipped raster/vector assets.
export const R107_IDS=Object.freeze(['zomboss','mecha-nut','ultimate-mecha-nut']);
const IDS=new Set(R107_IDS),T=Math.PI*2,ink='#293743';
const steel=['#f3f1dc','#bfc9ce','#788a9a','#455464','#293645'];
const dark=['#c3c8d3','#7b879c','#454e63','#252c3b'];
const brass=['#fff2b3','#ddb66b','#997341','#5b4732'];
const skin=['#e0e6b6','#b3c18a','#7d9366','#445d47'];
const purple=['#d9c5ee','#9c86c1','#5d4f83','#342c52'];
const clamp=x=>Math.min(1,Math.max(0,Number(x)||0));
const caches=new Map(),MAX=18,RES=2;
const shapes={zomboss:{w:228,h:286,x:114,y:268},'mecha-nut':{w:84,h:92,x:42,y:78},'ultimate-mecha-nut':{w:118,h:128,x:59,y:114}};
export const isR107Machine=id=>IDS.has(id);
function grad(c,x,y,r,p){const g=c.createRadialGradient(x-r*.26,y-r*.31,0,x,y,r);if(!g||typeof g.addColorStop!=='function')return p[1];p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g;}
function lin(c,x,y,X,Y,p){const g=typeof c.createLinearGradient==='function'?c.createLinearGradient(x,y,X,Y):null;if(!g||typeof g.addColorStop!=='function')return p[1];p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g;}
function shape(c,fn,fill,edge=ink,w=2){c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function poly(c,pts,fill,edge=ink,w=2){shape(c,k=>{k.moveTo(...pts[0]);for(const p of pts.slice(1))k.lineTo(...p);},fill,edge,w);}
function oval(c,x,y,rx,ry,fill,edge=null,w=1.5,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,T);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function stroke(c,fn,col,w=1.5){c.beginPath();fn(c);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function line(c,pts,col,w=1.5){stroke(c,k=>{k.moveTo(...pts[0]);for(const p of pts.slice(1))k.lineTo(...p);},col,w);}
function plate(c,x,y,w,h,p=steel){
 const l=x-w/2,r=x+w/2,t=y-h/2,b=y+h/2,k=Math.min(w,h)*.16;
 poly(c,[[l,t+k],[l+k,t],[r-k,t],[r,t+k],[r-k*.4,b-k],[r-k,b],[l+k,b],[l+k*.4,b-k]],lin(c,l,t,r,b,[p[0],p[1],p[2],p.at(-1)]),ink,2.2);
 line(c,[[l+k+2,t+3],[r-k-2,t+3],[r-3,t+k+1]],p[0],1.6);
 line(c,[[l+k,b-3],[r-k,b-3]],p.at(-1),1.4);
}
function rivet(c,x,y,r=2.8){oval(c,x,y,r,r,grad(c,x,y,r+2,['#eef0d9','#a4b0b6','#596674']),ink,.85);line(c,[[x-r*.5,y+r*.25],[x+r*.5,y-r*.25]],'#485764',.7);}
function vent(c,x,y,w,h,n=4){plate(c,x,y,w,h,dark);for(let i=0;i<n;i++){const xx=x-w*.31+(n===1?0:i*w*.62/(n-1));line(c,[[xx,y-h*.25],[xx-1,y+h*.23]],'#1c2937',2.6);line(c,[[xx+1,y-h*.24],[xx,y+h*.24]],'#a4b1bc',.8);}}
function ring(c,x,y,r,p=steel){oval(c,x,y,r,r,lin(c,x-r,y-r,x+r,y+r,p),ink,1.9);oval(c,x,y,r*.66,r*.66,'#354454','#202b39',1.4);oval(c,x,y,r*.4,r*.4,grad(c,x,y,r*.45,p),ink,1.2);for(let i=0;i<4;i++){const a=i*T/4; rivet(c,x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82,1.5);}}
function piston(c,x,y,X,Y,w=10){line(c,[[x,y],[X,Y]],'#23303e',w+4);line(c,[[x,y],[X,Y]],'#9eabb4',w);line(c,[[x-1,y],[X-1,Y]],'#e9ebda',2.1);}
function eye(c,x,y,rx,ry){oval(c,x,y,rx,ry,'#f8edbe','#49513a',1.5);oval(c,x-rx*.24,y+1,rx*.35,ry*.51,'#384435');oval(c,x-rx*.33,y-ry*.25,rx*.13,ry*.16,'#fff8df');}
export function r107Pose(z={},reduced=false){
 const still=reduced||z.frozen>0||z.butter>0||Number.isFinite(z.deathElapsed);
 const gait=zombieLimbPose(z,reduced,12),step=gait.step;
 const hit=still?0:Math.round(clamp((z.hitFx||0)/.26)*3)/3;
 const bite=still?0:Math.round(gait.bite*4)/4;
 const wear=clamp(1-(Number(z.hp)||0)/Math.max(1,Number(z.maxHp)||1));
 return {step,liftLeft:gait.liftLeft,liftRight:gait.liftRight,arm:gait.arm,hit,bite,wear:Math.min(3,Math.floor(wear*4)),wheel:reduced?0:(Number(z.x)||0)/(z.type==='ultimate-mecha-nut'?49:32),still:!!still};
}
function face(c,q){
 // Zomboss's oversized organic head remains visibly separate from his machinery.
 shape(c,k=>{k.moveTo(-30,-4);k.bezierCurveTo(-40,-27,-18,-43,9,-42);k.bezierCurveTo(34,-39,40,-15,28,5);k.lineTo(20,15);k.quadraticCurveTo(20,27,-3,25);k.quadraticCurveTo(-26,20,-30,-4);},grad(c,-4,-13,45,skin),'#465c46',2.4);
 for(const [x,y] of [[-19,-31],[-1,-36],[14,-29]])stroke(c,k=>{k.moveTo(x-6,y);k.quadraticCurveTo(x,y-5,x+6,y);},'#718763',1.4);
 stroke(c,k=>{k.moveTo(-21,-21);k.quadraticCurveTo(-15,-26,-7,-20);},'#536e4e',2.8);
 stroke(c,k=>{k.moveTo(1,-21);k.quadraticCurveTo(9,-29,17,-21);},'#536e4e',2.8);
 eye(c,-17,-10,10,13);eye(c,8,-11,13,15);
 oval(c,-8,4,4.6,3,'#3e5843');oval(c,0,5,2.8,2.8,'#465b45');
 shape(c,k=>{k.moveTo(-20,10);k.quadraticCurveTo(-4,5,17,10);k.quadraticCurveTo(10,23+q.bite*2,-7,23);k.quadraticCurveTo(-19,21,-20,10);},'#493a36','#40503c',1.2);
 for(let i=0;i<4;i++){const x=-15+i*7;poly(c,[[x,10],[x+5,10],[x+4,16],[x,15]],'#f0e1b8','#8e886e',.6);}
 oval(c,20,-30,5,2.3,'#e1e8bd',null,0,-.4);
}
function leg(c,x,q,d){
 const step=q.step*d,foot=x+step*12,knee=x-step*8,lift=(d===1?q.liftLeft:q.liftRight)*9;
 piston(c,x,-119,knee,-63-lift*.5,18);piston(c,knee,-63-lift*.5,foot,-19-lift,15);
 plate(c,x,-93,36,44);ring(c,knee,-62-lift*.5,17);
 c.save();c.translate(0,-lift);plate(c,foot,-37,31,35,dark);
 poly(c,[[foot-22,-18],[foot+22,-18],[foot+31,-4],[foot+29,4],[foot-37,4],[foot-43,-3]],lin(c,foot,-20,foot,5,steel),ink,2.5);
 for(let i=0;i<3;i++)line(c,[[foot-27+i*18,-5],[foot-27+i*18,2]],'#566775',2.2);
 rivet(c,foot+21,-11,3);c.restore();
}
function arm(c,x,d,q){
 c.save();c.translate(x,-155);c.rotate(d*(.12+q.bite*.38+q.arm*.16));
 ring(c,0,0,18);plate(c,d*2,25,29,35,dark);
 piston(c,d*2,30,d*7,63,15);ring(c,d*7,56,11);
 plate(c,d*7,70,32,30);vent(c,d*7,70,18,16,3);
 for(let i=-1;i<=1;i++){const xx=d*7+i*10;poly(c,[[xx-4,82],[xx+4,82],[xx+6,95-q.bite*4],[xx-1,99-q.bite*4],[xx-5,91]],lin(c,xx,81,xx,99,steel),ink,1.3);}
 c.restore();
}
function boss(c,q){
 oval(c,0,5,80,10,'#243d3355');oval(c,0,4,58,5,'#23352c38');
 leg(c,-43,q,1);leg(c,42,q,-1);
 // Two external pistons, layered cockpit and front grille.
 arm(c,-77,-1,q);arm(c,77,1,q);
 c.save();c.translate(-q.hit*2,q.step*.9);
 plate(c,0,-111,106,28,dark);
 shape(c,k=>{k.moveTo(-69,-185);k.quadraticCurveTo(0,-204,69,-185);k.lineTo(76,-151);k.lineTo(62,-111);k.quadraticCurveTo(0,-94,-62,-111);k.lineTo(-76,-151);},lin(c,-70,-193,67,-110,steel),ink,3);
 poly(c,[[-61,-177],[-43,-190],[43,-190],[61,-177],[49,-139],[-49,-139]],grad(c,-12,-170,75,dark),ink,2.2);
 for(const x of [-59,59]){plate(c,x,-153,23,37,dark);ring(c,x,-153,9,brass);oval(c,x,-153,4,4,q.bite>.6?'#fff0b0':'#dc7a51','#854e38',1);}
 vent(c,0,-128,72,24,6);
 plate(c,0,-160,31,34,steel);oval(c,0,-160,11,11,grad(c,0,-160,13,['#fff3bc','#f2bc68','#a4593c','#563633']),ink,1.8);
 for(const x of [-44,44]){rivet(c,x,-139);rivet(c,x,-116);}
 for(let i=0;i<q.wear;i++){const x=-43+i*41,y=-180+i*15;line(c,[[x-7,y-2],[x,y+4],[x-3,y+12],[x+8,y+16]],'#414e59',2);line(c,[[x-6,y-3],[x+1,y+3]],'#d7ded5',1);}
 // Open cockpit retains the expressive exposed brain and a thick curved collar.
 shape(c,k=>{k.moveTo(-42,-196);k.bezierCurveTo(-48,-227,-31,-252,0,-254);k.bezierCurveTo(33,-254,49,-227,42,-196);k.quadraticCurveTo(0,-185,-42,-196);},grad(c,-14,-224,56,['#e6f2e6','#b8cfd0','#708e98','#405666']),'#455b69',2.5);
 c.save();c.translate(0,-217+q.step*.7);c.scale(.91,.91);face(c,q);c.restore();
 shape(c,k=>{k.moveTo(-46,-199);k.quadraticCurveTo(0,-190,46,-199);k.lineTo(39,-184);k.quadraticCurveTo(0,-172,-39,-184);},lin(c,-43,-201,44,-178,steel),ink,2.2);
 line(c,[[-35,-193],[-16,-189],[17,-189],[35,-193]],'#edf0de',1.8);
 for(const x of [-33,33])rivet(c,x,-188,2.5);
 c.restore();
}
// Static tread and face layers retain the original paths and gradients. The
// tread rotates at the exact original angle; no quantization or skipped frames.
const wheelArt=new Map();
export const r265WheelCacheSize=()=>wheelArt.size;
function shellArt(c,big,wear){const r=big?48:32,metal=big?dark:steel,accent=big?purple:brass;
 oval(c,0,0,r,r,grad(c,-r*.12,-r*.15,r+4,metal),ink,2.5);
 for(let i=0;i<(big?12:10);i++){
  const a=i*T/(big?12:10);c.save();c.rotate(a);
  poly(c,[[-r*.18,-r+2],[r*.18,-r+2],[r*.25,-r*.75],[r*.16,-r*.64],[-r*.16,-r*.64],[-r*.25,-r*.75]],lin(c,-r*.2,-r,r*.2,-r*.62,accent),ink,1.3);
  line(c,[[-r*.12,-r+4],[r*.12,-r+4]],accent[0],1.2);
  rivet(c,0,-r*.74,big?2.2:1.5);c.restore();
 }
 oval(c,0,0,r*.69,r*.69,lin(c,-r,-r,r,r,metal),ink,2.1);
 oval(c,0,0,r*.54,r*.54,'#334151','#202c38',1.5);
 for(let i=0;i<6;i++){const a=i*T/6; rivet(c,Math.cos(a)*r*.61,Math.sin(a)*r*.61,big?2.8:2);}
 for(let i=0;i<wear;i++){const a=i*T/3;c.save();c.rotate(a);line(c,[[-4,-r*.94],[0,-r*.87],[-2,-r*.78]],'#353d4a',1.5);c.restore();}

}
function wheelFace(c,big){const r=big?48:32;
 oval(c,0,0,r*.42,r*.42,grad(c,-r*.05,-r*.08,r*.58,big?['#fff1bb','#e3a367','#a55448','#60343e']:['#f5d59c','#c69b60','#957044','#594838']),ink,1.8);
 const eyeS=big?1:.72;
 eye(c,-6*eyeS,-4*eyeS,4.2*eyeS,5.3*eyeS);eye(c,6*eyeS,-4*eyeS,4.2*eyeS,5.3*eyeS);
 line(c,[[-7*eyeS,6*eyeS],[0,4*eyeS],[7*eyeS,6*eyeS]],'#694738',1.7);
 if(big){for(const x of [-1,1])poly(c,[[x*r*.53,-4],[x*r*.43,0],[x*r*.53,4]],'#e1c3fa','#473b66',1);}

}
function drawWheelLayer(c,key,r,paint){
 if(typeof document==='undefined'||typeof document.createElement!=='function'||typeof c.drawImage!=='function'||(typeof c.globalAlpha==='number'&&c.globalAlpha!==1)||(typeof c.globalCompositeOperation==='string'&&c.globalCompositeOperation!=='source-over')){paint(c);return;}
 let cv=wheelArt.get(key);const span=2*(r+4);
 if(!cv){cv=document.createElement('canvas');cv.width=cv.height=span*3;const g=cv.getContext('2d');if(!g){paint(c);return;}g.scale(3,3);g.translate(span/2,span/2);paint(g);if(wheelArt.size>=10)wheelArt.delete(wheelArt.keys().next().value);wheelArt.set(key,cv);}
 c.drawImage(cv,-span/2,-span/2,span,span);
}
function bowling(c,z,q){
 const big=z.type==='ultimate-mecha-nut',r=big?48:32;
 oval(c,0,4,r*.88,6,'#263c3260');c.save();c.translate(0,-r);
 c.save();c.rotate(q.wheel);drawWheelLayer(c,'shell:'+big+':'+q.wear,r,g=>shellArt(g,big,q.wear));c.restore();
 drawWheelLayer(c,'face:'+big,r,g=>wheelFace(g,big));
 if(q.hit||q.bite){oval(c,0,0,r*.76,r*.76,'#00000000',big?'#f7cb8f':'#e2e0b4',1.5+q.hit*1.8);}
 c.restore();
}
function drawDirect(c,z,q){if(z.type==='zomboss')boss(c,q);else bowling(c,z,q);}
function cachedBoss(z,q){
 // Only boss frames need expensive gradients; rolling shells are drawn live
 // to retain their smooth angular motion. Cache stays strictly bounded.
 if(typeof document==='undefined'||typeof document.createElement!=='function')return null;
 const key=[q.step,q.liftLeft,q.liftRight,q.arm,q.bite,q.hit,q.wear].join(':');
 if(caches.has(key)){const v=caches.get(key);caches.delete(key);caches.set(key,v);return v;}
 const b=shapes.zomboss,cv=document.createElement('canvas');cv.width=b.w*RES;cv.height=b.h*RES;
 const c=cv.getContext('2d');if(!c)return null;c.scale(RES,RES);c.translate(b.x,b.y);boss(c,q);
 if(caches.size>=MAX)caches.delete(caches.keys().next().value);caches.set(key,cv);return cv;
}
export const r107CacheSize=()=>caches.size;
export function drawR107Machine(c,z,reduced=false){
 if(!isR107Machine(z?.type))return false;
 const q=r107Pose(z,reduced);c.save();
 const cv=z.type==='zomboss'?cachedBoss(z,q):null;
 if(cv){const b=shapes.zomboss;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(cv,-b.x,-b.y,b.w,b.h);}else drawDirect(c,z,q);
 c.restore();return true;
}

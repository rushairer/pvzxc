// Original layered re-draws. Reference pages verify identity, weapon roles and
// launch behavior; exact 4.2 portrait pixels/animation frames were unavailable.
export const R51_REFERENCE=Object.freeze({
 'travel-magic-cattail':{name:'魔法猫尾草',feature:'陆生粉绒猫体、暗色尾刺、浮游炮；原版立绘未取得'},
 'travel-iron-puff':{name:'铁豆小喷菇',feature:'单株铁桶菇与一至三株密植；原版立绘未取得'},
 'travel-iron-team':{name:'铁豆小队',feature:'磁力底座、前部机枪、中部狙击、后部防空，各自独立动作；原版立绘未取得'}
});
export const R51_IDS=Object.freeze(Object.keys(R51_REFERENCE));
export const isR51Art=id=>Object.hasOwn(R51_REFERENCE,id);
const T=Math.PI*2,I='#38303b',P={pink:['#fff3ef','#f3bfd2','#c47f9f','#8a4f73'],cream:['#fffef5','#ffe7e4','#d7a3bf','#916d8b'],plum:['#e0bfdc','#99769f','#654568','#413145'],thorn:['#cbb6d4','#80628f','#483655','#2e263d'],steel:['#f4fbfc','#bac5d0','#7b8797','#414957'],dark:['#cbd2d9','#929aa9','#575d6b','#323644'],purple:['#e6c9ee','#b78fc4','#82578f','#51385f'],green:['#ecf4b4','#9dc17a','#54774b','#354f36'],amber:['#fff1a6','#ffcb55','#c68936','#865328']};
const clamp=n=>Math.max(0,Math.min(1,Number.isFinite(n)?n:0));
const hpDamage=p=>clamp(1-(p.hp??p.maxHp??1)/(p.maxHp||1));
export function r51Pose(p,t=0,reduced=false){const a=p.age??t;return {sway:reduced?0:Math.sin(a*3),blink:!reduced&&a%5.2>5.04,attack:clamp(p.attackFx/.24),hurt:clamp(p.hurtFx/.26),damage:hpDamage(p),shot:clamp(p.r35Shot/.12),air:clamp(p.r35Air/.24),sniper:clamp(p.r35Snipe/.24),barrel:p.ironBurst>0?Math.min(3,Math.max(0,3-p.ironBurst)):3};}
function grad(c,x,y,r,p){const g=c.createRadialGradient(x-r*.22,y-r*.26,1,x,y,Math.max(2,r));p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g;}
function path(c,f,fill,edge=I,w=2.2){c.beginPath();f(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,fill,edge=null,w=1.5){c.beginPath();c.ellipse(x,y,rx,ry,0,0,T);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function line(c,pts,col,w=2){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function poly(c,pts,p,e=I,w=2){path(c,q=>pts.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y)),p,e,w);}
function faceEye(c,x,y,rx,ry,z){oval(c,x,y,rx,z.blink?1.4:ry,'#fff8eb',I,1.6);if(!z.blink){oval(c,x+rx*.25,y+1,rx*.47,ry*.56,'#46364a');oval(c,x+rx*.1,y-ry*.2,rx*.18,ry*.17,'#fffdf6');}}
function spike(c,x,y,angle,k=1){c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k);path(c,q=>{q.moveTo(-12,-3);q.quadraticCurveTo(-6,-8,2,-5);q.lineTo(16,0);q.lineTo(2,5);q.quadraticCurveTo(-8,7,-12,3);},grad(c,-2,-3,17,P.thorn),'#413249',1.4);line(c,[[-8,-2],[1,-3],[11,-.7]],'#dac8e8',1.3);c.restore();}
// Tail tip position is also the visual launch position; only rendering offsets
// move, not the collision geometry or attack rate.
function catTip(p){const a=.21*(-1)+Math.sin((p.age||0)*3)*.055,b=.26;const x=2+16*.68*Math.cos(-1.38),y=-31+16*.68*Math.sin(-1.38);const u=-8+x*Math.cos(b)-y*Math.sin(b),v=-56+x*Math.sin(b)+y*Math.cos(b);return [-34+u*Math.cos(a)-v*Math.sin(a),-19+u*Math.sin(a)+v*Math.cos(a)];}
function magicCat(c,p,z){
 const tailTilt=z.sway*.055-z.attack*.21;
 c.save();c.translate(-34,-19);c.rotate(tailTilt);
 c.beginPath();c.moveTo(8,12);c.bezierCurveTo(-29,4,-43,-35,-14,-56);c.strokeStyle='#9e6586';c.lineWidth=13;c.lineCap='round';c.stroke();c.strokeStyle='#f1c2d5';c.lineWidth=8;c.stroke();c.strokeStyle='#ffefed';c.lineWidth=2.5;c.stroke();
 c.save();c.translate(-8,-56);c.rotate(.13+z.attack*.13);
 path(c,q=>{q.moveTo(-10,4);q.bezierCurveTo(-20,-7,-13,-24,-8,-31);q.quadraticCurveTo(3,-37,11,-24);q.bezierCurveTo(17,-10,12,2,5,6);q.lineTo(-1,2);q.lineTo(-5,7);},grad(c,-5,-17,27,P.plum),'#51394f',2.6);
 for(const [x,y] of [[-9,-21],[-4,-27],[5,-19],[-6,-10],[7,-6]])line(c,[[x,y],[x+3,y-4]],'#d6b6d3',1.4);
 spike(c,2,-31,-1.38,.68);if(z.attack>.05){c.save();c.globalAlpha=z.attack;oval(c,4,-41,7*z.attack,8*z.attack,'#f0d2fc');c.restore();}c.restore();c.restore();
 // Broad, low plush body with fur tufts. No generic cat collar or leaf platform.
 path(c,q=>{q.moveTo(-49,-10);q.quadraticCurveTo(-54,-28,-43,-42);q.lineTo(-46,-48);q.lineTo(-32,-47);q.quadraticCurveTo(-17,-66,12,-58);q.quadraticCurveTo(44,-60,50,-31);q.lineTo(54,-25);q.lineTo(49,-21);q.quadraticCurveTo(54,-6,37,1);q.quadraticCurveTo(15,10,-25,6);q.lineTo(-39,9);q.lineTo(-38,4);q.lineTo(-50,1);},grad(c,-15,-35,65,P.pink),'#865473',2.9);
 for(const [x,y,w] of [[-29,-1,16],[24,-1,16]]){oval(c,x,y,w,8,grad(c,x-4,y-5,20,P.pink),'#96617d',2);line(c,[[x-4,y+2],[x-3,y+5]],'#ac7692',1.5);}
 c.save();c.translate(11+z.attack*1.7,-39);c.rotate(z.sway*.025+z.hurt*.05);
 // Profile: ears behind overlapping pink bangs and a soft cream muzzle.
 path(c,q=>{q.moveTo(-34,-9);q.lineTo(-43,-43);q.quadraticCurveTo(-41,-49,-36,-47);q.lineTo(-10,-31);q.quadraticCurveTo(1,-36,13,-30);q.lineTo(27,-45);q.quadraticCurveTo(35,-51,36,-41);q.lineTo(38,-14);q.quadraticCurveTo(46,0,40,16);q.lineTo(43,19);q.lineTo(31,20);q.quadraticCurveTo(12,37,-20,27);q.lineTo(-31,28);q.lineTo(-29,23);q.quadraticCurveTo(-44,11,-34,-9);},grad(c,-11,-8,56,P.pink),'#81516f',3);
 poly(c,[[-36,-40],[-30,-20],[-15,-27]],grad(c,-31,-32,22,P.cream),'#b87d9d',1.4);poly(c,[[30,-40],[32,-21],[18,-28]],grad(c,27,-32,20,P.cream),'#b87d9d',1.4);
 path(c,q=>{q.moveTo(-26,-3);q.quadraticCurveTo(-20,-17,-5,-14);q.quadraticCurveTo(9,-22,27,-10);q.quadraticCurveTo(39,-3,38,13);q.quadraticCurveTo(32,31,1,28);q.quadraticCurveTo(-26,28,-30,13);q.quadraticCurveTo(-32,3,-26,-3);},grad(c,2,3,46,P.cream),null);
 // Tufted fringe instead of a separate invented hat/bow.
 path(c,q=>{q.moveTo(-32,-13);q.quadraticCurveTo(-23,-31,-7,-32);q.quadraticCurveTo(9,-35,24,-23);q.lineTo(30,-10);q.quadraticCurveTo(14,-14,5,-23);q.lineTo(4,-12);q.quadraticCurveTo(-8,-15,-12,-22);q.quadraticCurveTo(-18,-13,-32,-13);},grad(c,-8,-27,36,P.pink),'#a36689',1.7);
 faceEye(c,-13,0,7.5,9.3,z);faceEye(c,19,-1,6.4,8.6,z);
 if(!z.blink){line(c,[[-20,-5],[-13,-2],[-6,-5]],'#744b72',2.3);line(c,[[13,-5],[19,-2],[25,-6]],'#744b72',2.1);}
 oval(c,-21,13,7,3,'#e8a3bda0');oval(c,29,10,5,2.8,'#e8a3bda0');
 path(c,q=>{q.moveTo(3,8);q.quadraticCurveTo(9,4,15,8);q.lineTo(10,13);},'#c281a2','#96617f',1.4);
 c.beginPath();c.moveTo(-2,15);c.quadraticCurveTo(4,22,10,13);c.quadraticCurveTo(15,21,21,14);c.strokeStyle='#835779';c.lineWidth=1.8;c.stroke();
 for(const d of [-1,1]){const x=d<0?-24:30;line(c,[[x,14],[x+d*9,12]],'#ad7b96',1.3);line(c,[[x,18],[x+d*10,19]],'#ad7b96',1.3);}c.restore();
}
// The three weapon modules are arranged rear/center/front on one visibly
// magnetic carrier, rather than three nearly identical overlapping helmets.
const TEAM={air:[-31,-68,.68],sniper:[-8,-42,.72],gun:[24,-13,.72]};
const PORTS=[[-5,-7],[4,-4],[-5,3],[4,6]];
function metalBody(c,z,kind){const pal=kind==='air'?P.dark:P.steel;oval(c,-8,2,23,16,grad(c,-14,-4,29,P.green),'#405d41',2.2);
 path(c,q=>{q.moveTo(-32,-9);q.lineTo(-28,-35);q.quadraticCurveTo(-25,-42,-5,-42);q.quadraticCurveTo(18,-43,24,-34);q.lineTo(30,-11);q.quadraticCurveTo(1,0,-32,-9);},grad(c,-10,-28,43,pal),'#414752',2.7);
 oval(c,-3,-35,27,7,grad(c,-8,-38,31,pal),'#414752',1.8);line(c,[[-27,-15],[-7,-9],[22,-14]],'#d9e2e9',2.3);
 for(const x of [-20,16]){oval(c,x,-25,3.3,3.3,'#697683','#46515d',1);oval(c,x-1,-26,1.2,1.2,'#f4fbfc');}
 faceEye(c,-11,0,5.8,7.7,z);faceEye(c,5,-1,5.2,7.3,z);line(c,[[-15,10],[-3,12],[4,9]],'#455647',1.7);
 if(z.damage>.4)line(c,[[-24,-34],[-15,-23],[-23,-16]],'#565967',2.1);if(z.damage>.7)line(c,[[17,-35],[8,-28],[18,-20]],'#505660',2.3);
}
function barrel(c,fromX,y,end,r,p=P.steel){path(c,q=>{q.moveTo(fromX,y-r*.85);q.lineTo(end,y-r);q.lineTo(end,y+r);q.lineTo(fromX,y+r*.85);},grad(c,fromX+8,y-r,Math.max(25,end-fromX+5),p),'#404650',2);line(c,[[fromX+3,y-r*.65],[end-3,y-r*.8]],'#e6eef3',1.7);oval(c,end,y,r*.45,r,grad(c,end-2,y-3,r+5,P.dark),'#343943',1.8);oval(c,end+1,y,r*.25,r*.56,'#272c34');}
function module(c,x,y,k,z,kind){c.save();c.translate(x,y);c.scale(k,k);metalBody(c,z,kind);
 if(kind==='air'){c.save();c.translate(18,-21);c.rotate(-.67);c.translate(-z.air*6,0);barrel(c,-4,0,35,12,P.dark);oval(c,16,0,8,13,grad(c,12,-6,16,P.steel),'#414752',2);barrel(c,23,0,37,10,P.steel);if(z.air>.15)oval(c,45,0,8*z.air,9*z.air,'#fceab2');c.restore();}
 else if(kind==='sniper'){c.save();c.translate(-z.sniper*6,0);barrel(c,15,-8,57,6);barrel(c,36,-8,58,7,P.dark);oval(c,20,-21,13,6,grad(c,18,-23,14,P.dark),'#414752',1.8);oval(c,32,-21,4,5,'#b1dce0','#40595b',1.4);if(z.sniper>.2)oval(c,64,-8,8*z.sniper,5*z.sniper,'#ffebac');c.restore();}
 else if(kind==='gun'){c.save();c.translate(-z.shot*5,0);barrel(c,13,-6,34,14,P.dark);oval(c,35,-6,13,16,grad(c,29,-13,23,P.steel),'#353943',2.8);for(let i=0;i<4;i++){const [u,v]=PORTS[i];oval(c,35+u,-6+v,3.8,4.8,'#333a44','#c8d2da',1);if(z.shot>0&&z.barrel===i)oval(c,35+u,-6+v,3.8,4.2,'#ffdb7a');}c.restore();}
 else{c.save();c.translate(-z.shot*4,0);barrel(c,15,-4,34,10);c.restore();}c.restore();}
function positions(p){const n=Math.max(1,Math.min(3,p.stacks||1));return n===1?[[0,-13,1]]:n===2?[[-22,-21,.73],[19,-5,.73]]:[[-27,-29,.65],[17,-23,.65],[-1,1,.67]];}
function iron(c,p,z){if(p.id==='travel-iron-puff'){for(const [x,y,k] of positions(p))module(c,x,y,k,z,'single');return;}
 // Purple magnet shroom cap and sturdy pedestal, with steel connectors to
 // each floating station. The stalk and poles remain visible behind the crew.
 path(c,q=>{q.moveTo(-22,1);q.quadraticCurveTo(-30,-13,-17,-32);q.lineTo(-11,-57);q.lineTo(9,-57);q.lineTo(13,-31);q.quadraticCurveTo(25,-14,22,1);q.quadraticCurveTo(0,11,-22,1);},grad(c,-7,-24,48,P.cream),'#896a8c',2.7);
 path(c,q=>{q.moveTo(-43,-33);q.bezierCurveTo(-49,-62,-32,-85,-6,-83);q.bezierCurveTo(20,-87,45,-66,42,-43);q.quadraticCurveTo(12,-22,-43,-33);},grad(c,-18,-62,53,P.purple),'#5e426e',3);
 for(const d of [-1,1]){path(c,q=>{q.moveTo(d*8,-38);q.lineTo(d*12,-68);q.quadraticCurveTo(d*30,-80,d*41,-64);q.lineTo(d*45,-38);q.lineTo(d*29,-37);q.lineTo(d*26,-58);q.lineTo(d*23,-39);},grad(c,d*20,-53,34,P.dark),'#424551',2.3);poly(c,[[d*41,-64],[d*45,-52],[d*28,-51],[d*26,-59]],grad(c,d*33,-59,20,P.steel),'#505561',1.5);}
 for(const [x,y] of [[-31,-68],[-8,-42],[24,-13]]){line(c,[[0,-48],[x-7,y+8],[x,y+5]],'#626e80',6);line(c,[[0,-48],[x-7,y+8],[x,y+5]],'#c4d1e0',1.5);}
 module(c,...TEAM.air,z,'air');module(c,...TEAM.sniper,z,'sniper');module(c,...TEAM.gun,z,'gun');
}
export function drawR51Plant(c,p,t=0,reduced=false){if(!isR51Art(p?.id))return false;const z=r51Pose(p,t,reduced);c.save();if(p.id==='travel-magic-cattail')magicCat(c,p,z);else iron(c,p,z);c.restore();return true;}
export function r51IronPort(p,kind='shot',barrelIndex=0){if(p.id==='travel-iron-team'){const [x,y,k]=kind==='air'?TEAM.air:kind==='sniper'?TEAM.sniper:TEAM.gun;if(kind==='air')return [x+(18+31*Math.cos(-.67))*k,y+(-21+31*Math.sin(-.67))*k];if(kind==='sniper')return [x+52*k,y-8*k];const [u,v]=PORTS[((barrelIndex%4)+4)%4];return [x+(35+u-5)*k,y+(-6+v)*k];}const pos=positions(p),[x,y,k]=pos[((barrelIndex%pos.length)+pos.length)%pos.length];return [x+30*k,y-4*k];}
export function r51CatLaunch(p,B,row,origin,launchY,x,y){if(p.id!=='travel-magic-cattail')return {};const s=B.rows===6?.8:.9,tip=catTip(p);return {visualLaunchX:x+tip[0]*s-origin,visualLaunchY:y+.23*B.ch-(p.platform?8:0)+tip[1]*s-launchY};}
export const R51_DRONE_OFFSET=Object.freeze([-23,-19]);
export function drawR51Drone(c,x,y,t,remaining,reduced=false){c.save();c.translate(x+R51_DRONE_OFFSET[0],y+R51_DRONE_OFFSET[1]);const bob=reduced?0:Math.sin(t*8+x*.03)*1.5;oval(c,0,5,21,5,'#54304b24');c.translate(0,bob);oval(c,0,-2,24,10,grad(c,-5,-6,27,P.plum),'#493448',2);path(c,q=>{q.moveTo(-18,-4);q.bezierCurveTo(-15,-18,8,-20,17,-5);q.quadraticCurveTo(0,2,-18,-4);},grad(c,-7,-11,23,P.pink),'#67445f',2);oval(c,0,-1,17,5,'#75516c','#ad86a5',1.2);for(const x of [-14,0,14])oval(c,x,4,3,2,remaining>0?'#fce4b4':'#9c769b');barrel(c,12,-2,25,5,P.plum);if(remaining>0)oval(c,28,-2,3.5,3.5,'#e8c5f8');c.restore();}
export function drawR51Round(c,b){if(!['travel-magic-cattail','travel-magic-drone'].includes(b.artPlantId)||b.hostile||b.moneyCoin||b.reflectedPea||b.icon==='fire-pea')return false;const f=clamp(1-Math.hypot(b.x-(b.originX??b.x),b.y-(b.originY??b.y))/90);c.save();c.translate(b.x+(b.visualLaunchX||0)*f,b.y+(b.visualLaunchY||0)*f);const angle=b.homing?Math.atan2(b.visualVY||0,b.visualVX??b.speed??325):0;spike(c,0,0,angle,b.artPlantId==='travel-magic-drone'?.68:.95);c.restore();return true;}

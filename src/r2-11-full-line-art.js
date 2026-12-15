// R2-11: one pea head, one multi-port cannon, one continuous vertical volley.
import {FULL_LINE_SHOOTER} from './r88-mystery.js';
export const R2_11_IDS=Object.freeze([FULL_LINE_SHOOTER]);
const IDS=new Set(R2_11_IDS),TAU=Math.PI*2;
export const isFullLineArt=id=>IDS.has(id);
export const FULL_LINE_BARREL_PORTS=Object.freeze(Array.from({length:15},(_,i)=>Object.freeze({x:41,y:-83+i*3.4})));
const clamp=v=>Math.max(0,Math.min(1,Number(v)||0));
function linear(c,x1,y1,x2,y2,colors){const g=c.createLinearGradient(x1,y1,x2,y2);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function radial(c,x,y,r,colors){const g=c.createRadialGradient(x-r*.25,y-r*.32,0,x,y,r);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function oval(c,x,y,rx,ry,fill,stroke=null,width=1.5,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}}
function line(c,pts,color,width=2){c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();}
function shape(c,fn,fill,stroke='#2d5830',width=2){c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.stroke();}}
function leaf(c,x,y,angle,scale){c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);shape(c,q=>{q.moveTo(0,0);q.bezierCurveTo(7,-18,25,-27,44,-15);q.bezierCurveTo(40,1,20,13,0,0);},linear(c,0,-20,42,2,['#d5ed91','#83bd4d','#477d37']),'#315d32',1.8);line(c,[[2,-1],[39,-14]],'#d7f0a1',1.3);line(c,[[16,-6],[19,-15]],'#629c40',1);line(c,[[27,-10],[30,-19]],'#629c40',1);c.restore();}
export function fullLinePose(p={},time=0,reduced=false){const asleep=!!p.sleeping,attack=reduced||asleep?0:clamp((p.attackFx||0)/.24),age=Number.isFinite(p.age)?p.age:Number(time)||0;return {attack,bob:reduced||asleep?0:Math.sin(age*2.35)*1.8,asleep};}
export function drawFullLinePlant(c,p,time=0,reduced=false){
 if(!isFullLineArt(p?.id))return false;
 const pose=fullLinePose(p,time,reduced),a=pose.attack;
 c.save();c.translate(-a*2,pose.bob);
 oval(c,0,5,40,9,'rgba(37,76,35,.34)');
 // One rooted stalk and two basal leaves: there is only one pea-shooter head.
 line(c,[[0,4],[-2,-29],[1,-62]],'#315f32',11);
 line(c,[[0,1],[-2,-29],[1,-62]],'#83b94d',5);
 leaf(c,-5,-3,2.95,.92);leaf(c,4,-3,-.12,.88);
 // The single pea head keeps its face visible behind the cannon housing.
 shape(c,q=>{q.moveTo(-34,-39);q.bezierCurveTo(-41,-66,-21,-94,4,-91);q.bezierCurveTo(20,-90,28,-78,30,-64);q.bezierCurveTo(30,-43,12,-27,-13,-29);q.bezierCurveTo(-26,-29,-33,-32,-34,-39);},radial(c,-11,-67,54,['#e1f4a0','#9bce59','#5e9c3f','#346b34']),'#2b5a30',2.8);
 oval(c,-22,-75,10,3,'rgba(244,255,194,.8)',null,0,-.28);
 oval(c,-17,-61,5.5,8,'#f7ffdf','#315a32',1.2);oval(c,-15,-61,2.5,4.4,'#1f3926');
 oval(c,-3,-61,3.4,5.3,'#27442b');oval(c,-4,-63,1.2,1.8,'#f5ffd9');
 line(c,[[-20,-48],[-12,-45],[-4,-48]],'#355c30',2);
 // One long cannon body ends in a tall muzzle plate. Its 15 ports share one vertical axis.
 shape(c,q=>{q.moveTo(1,-86);q.bezierCurveTo(11,-93,29,-92,38,-85);q.lineTo(46,-78);q.lineTo(46,-40);q.bezierCurveTo(32,-31,13,-35,1,-43);},linear(c,1,-91,46,-32,['#e0e9c1','#a4b989','#627e5a','#344f3c']),'#2b4934',2.5);
 for(const xx of [10,18,26,34])line(c,[[xx,-83],[xx+1,-40]],'rgba(35,66,43,.32)',1.35);
 oval(c,41,-59.2,11.5,29,linear(c,29,-89,53,-30,['#e5efcb','#a4bf8c','#526f50']),'#294a34',2.3);
 oval(c,41,-59.2,8.8,26.2,radial(c,40,-60,28,['#294633','#172f25','#0f211e']),'#b2ca8d',1.5);
 // Fifteen separate barrel mouths: one column, not a 3 x 5 matrix.
 for(const {x,y} of FULL_LINE_BARREL_PORTS){
  oval(c,x,y,1.65,1.25,'#91ad79','#d0e1b1',.45);
  oval(c,x,y,1.05,.78,a>.55?'#f5f5b1':'#172d22');
  if(a>.75)oval(c,x-.28,y-.3,.42,.32,'#fff5b4');
 }
 // One synchronized muzzle flash makes the whole multi-port barrel fire together.
 if(a>.08){
  c.save();c.globalAlpha=.35+.55*a;
  for(let i=0;i<9;i++){const y=-81+i*5.5;line(c,[[51,y],[59+a*5,y+(i-4)*.35]],'#dfff9a',1.8);}
  oval(c,55,-59.2,5+5*a,22+4*a,'rgba(194,255,128,.26)','#dfff9a',1);
  c.restore();
 }
 if(pose.asleep){c.fillStyle='#e5f8ff';c.font='bold 18px system-ui';c.fillText('Z',34,-99);c.fillText('z',48,-113);}
 c.restore();return true;
}

export function drawFullLineRound(c,b){
 if(b?.fullLineVolleyId===undefined)return false;
 const spacing=Number.isFinite(b.fullLineSpacing)?Math.max(1,b.fullLineSpacing):16;
 c.save();c.translate(b.x,b.y);if((b.speed||0)<0)c.scale(-1,1);
 oval(c,0,0,8.5,spacing/2,radial(c,-2.5,-3,10,['#e4ffae','#8fc64f','#3b7028']));
 oval(c,-2.7,-spacing*.22,2.6,Math.max(.8,spacing*.16),'#eaffb0');
 c.restore();return true;
}

// R94: original vector portraits for three level-45 rewards previously using generic art.
// Not a claim of matching the original game; only these explicit IDs are handled.
export const R94_IDS=Object.freeze(['lightning-onion','clear-spring-chrysanthemum','ice-blade-snow-lotus']);
export const isR94Art=id=>R94_IDS.includes(id);
const TAU=Math.PI*2;
function path(c,fn,fill,edge='#344940',width=1.8){c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=width;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,fill,edge=null,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1.5;c.stroke();}}
function line(c,pts,color,w=2){c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function shade(c,x,y,r,colors){const g=c.createRadialGradient(x,y,1,x,y,r);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function leaf(c,x,y,angle,scale=1){c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);path(c,q=>{q.moveTo(0,0);q.bezierCurveTo(5,-18,30,-23,42,-9);q.bezierCurveTo(26,8,9,9,0,0);},'#659b48','#365b39');line(c,[[2,0],[20,-5],[35,-9]],'#a8c96e',1.5);c.restore();}
function eye(c,x,y){oval(c,x,y,6.7,9.4,'#fff8dc','#554c41');oval(c,x+2,y+1,3.1,5,'#253c3b');oval(c,x+1,y-2,1.2,1.7,'#fff');}
function base(c){leaf(c,-3,-4,-2.75,.85);leaf(c,0,-4,-.28,.85);}
function onion(c,a){
 base(c);
 // Three rooted, tapered onion shoots, not the reused cattail head.
 for(const [x,h,bend] of [[-12,99,-17],[0,112,2],[13,96,21]]){
  path(c,q=>{q.moveTo(x-7,-44);q.quadraticCurveTo(x-12,-78,x+bend,-h);q.quadraticCurveTo(x+7,-89,x+7,-44);},'#739d50','#3a6246');
  line(c,[[x,-47],[x-1,-76],[x+bend,-h+4]],'#b5ce74',1.4);
 }
 path(c,q=>{q.moveTo(0,-73);q.bezierCurveTo(-10,-61,-39,-58,-39,-31);q.bezierCurveTo(-39,-7,-19,0,0,0);q.bezierCurveTo(27,0,40,-14,39,-32);q.bezierCurveTo(37,-56,10,-60,0,-73);},shade(c,-15,-44,63,['#f5e1c5','#bc92bc','#725e8d']),'#5c4b70',2.2);
 for(const x of [-24,-11,13,27]){c.beginPath();c.moveTo(x*.28,-61);c.quadraticCurveTo(x*1.4,-30,x*.65,-5);c.strokeStyle='#826690';c.lineWidth=1.3;c.stroke();}
 eye(c,-13,-37);eye(c,9,-37);line(c,[[-6,-20],[0,-17],[8,-21]],'#654e64',2);
 for(const x of [-16,17]){c.save();c.translate(x,-74);c.rotate(x<0?-.18:.18);path(c,q=>{q.moveTo(4,-22);q.lineTo(-8,-5);q.lineTo(0,-5);q.lineTo(-5,14);q.lineTo(11,-7);q.lineTo(3,-7);},a>0?'#fef8a8':'#efcf67','#87632e',1.3);c.restore();}
 if(a>0){line(c,[[-30,-77],[-23,-84],[-14,-79],[-5,-88],[7,-80],[17,-87],[29,-77]],'#fff5a4',2+2*a);}
}
function chrysanthemum(c,a,t){
 base(c);line(c,[[0,-3],[-3,-29],[0,-65]],'#3f704a',9);line(c,[[-3,-5],[-5,-30],[-2,-63]],'#93b96b',2);leaf(c,-3,-29,-2.9,.63);leaf(c,2,-40,-.1,.56);
 c.save();c.translate(0,-69);c.rotate(Math.sin(t*1.6)*.025);
 // Narrow curled chrysanthemum petals, two offset whorls and a separate center.
 for(const [n,r,len,col] of [[13,15,30,'#f4e8ad'],[10,12,23,'#fff8d6']])for(let i=0;i<n;i++){
  c.save();c.rotate(i*TAU/n+(n===10?.17:0));path(c,q=>{q.moveTo(-4,-r);q.quadraticCurveTo(-12,-r-len*.72,-2,-r-len);q.quadraticCurveTo(10,-r-len*.85,5,-r);},col,'#b5a66a',1.05);line(c,[[1,-r-5],[0,-r-len*.75]],'#fffdf0',1.2);c.restore();
 }
 oval(c,0,0,21,19,shade(c,-8,-9,31,['#ffeeb0','#e8b951','#b17e38']),'#ac8545');
 for(let i=0;i<8;i++){const k=i*TAU/8;oval(c,15*Math.cos(k),13*Math.sin(k),2.1,2.1,'#c78f38');}
 eye(c,-8,-2);eye(c,8,-2);line(c,[[-4,9],[0,11],[5,8]],'#85643b',1.5);
 c.restore();
}
function lotus(c,a){
 // Aquatic leaf rosette on the ground; upward icy petals meet at a single flower.
 leaf(c,-2,-1,-2.8,.94);leaf(c,2,-2,-.25,.94);oval(c,0,-10,34,12,'#4b8c83','#32665e');
 line(c,[[0,-10],[0,-32],[0,-60]],'#4c9c91',10);
 c.save();c.translate(0,-58);
 for(const [rot,len,w,col] of [[-.95,42,13,'#78b6c9'],[.95,42,13,'#78b6c9'],[-.48,53,14,'#b4e7ed'],[.48,53,14,'#b4e7ed'],[0,59,15,'#defaff']]){
  c.save();c.rotate(rot);path(c,q=>{q.moveTo(0,16);q.quadraticCurveTo(-w,-7,-w*.65,-len*.56);q.lineTo(0,-len);q.lineTo(w*.7,-len*.53);q.quadraticCurveTo(w,-5,0,16);},col,'#4f8da6',1.7);line(c,[[0,9],[0,-len+8]],'#f0feff',1.4);c.restore();
 }
 oval(c,0,8,23,19,shade(c,-7,1,34,['#ebfff5','#a7d7de','#679aa9']),'#427e94');eye(c,-8,4);eye(c,8,4);line(c,[[-5,16],[0,14],[5,16]],'#477688',1.7);
 // Two forward-facing ice blade petals are attached to the flower, not a pea nozzle.
 for(const y of [5,20]){c.save();c.translate(13,y);c.rotate(-a*.12);path(c,q=>{q.moveTo(0,0);q.lineTo(13,-10);q.lineTo(35+a*7,-3);q.lineTo(13,8);},'#b9effa','#407d9e',1.5);line(c,[[1,0],[13,-2],[31+a*7,-3]],'#f7ffff',1.2);c.restore();}
 c.restore();
}
export function drawR94Plant(c,p,time=0,reduced=false){
 if(!isR94Art(p?.id))return false;
 const a=Math.max(0,Math.min(1,(p.attackFx||0)/.24));
 c.save();
 if(p.id==='lightning-onion')onion(c,a);
 else if(p.id==='clear-spring-chrysanthemum')chrysanthemum(c,a,reduced?0:time);
 else lotus(c,a);
 c.restore();return true;
}

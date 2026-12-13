import {drawR43Plant} from './r43-art.js';
import {isMysteryScaredy,MYSTERY_KING,CHERRY_EMPEROR} from './r88-mystery.js';
export function drawMysteryPlant(c,p,t=0,reduced=false){
 if(p.id===CHERRY_EMPEROR)return drawCherryEmperor(c,p,t,reduced);
 if(!isMysteryScaredy(p.id))return false;
 const king=p.id===MYSTERY_KING,drop=Math.max(0,Math.min(1,p.r43Crouch||0)),color=king?'#edbd4c':'#d99afb',rim=king?'#855b21':'#75448c';
 drawR43Plant(c,{...p,id:'v10-ice-scaredy'},t,reduced);
 c.save();c.translate(reduced?0:Math.sin((p.age??t)*2.8)*1.5,-98+37*drop);c.beginPath();
 for(const [i,[x,y]] of [[0,[-25,0]],[1,[-29,-24]],[2,[-10,-12]],[3,[0,-32]],[4,[11,-12]],[5,[29,-24]],[6,[24,0]]])i?c.lineTo(x,y):c.moveTo(x,y);
 c.closePath();c.fillStyle=color;c.fill();c.strokeStyle=rim;c.lineWidth=2.4;c.stroke();
 c.fillStyle=king?'#fff1a1':'#c3faff';c.beginPath();c.ellipse(0,-12,6,8,0,0,Math.PI*2);c.fill();c.stroke();
 if(!king){for(const dx of [-19,19]){c.fillStyle='#f1bcff';c.beginPath();c.ellipse(dx,5,5,9,0,0,Math.PI*2);c.fill();}}
 c.restore();return true;
}
export function drawMysteryRound(c,b,t=0){
 if(!isMysteryScaredy(b.artPlantId)||b.hostile)return false;
 const king=b.artPlantId===MYSTERY_KING;c.save();c.translate(b.x,b.y);
 c.fillStyle=king?'#fff49b':'#e8b8ff';c.strokeStyle='#508cb5';c.lineWidth=2;
 c.beginPath();c.ellipse(0,0,13,8,0,0,Math.PI*2);c.fill();c.stroke();
 c.fillStyle='#bcefff';for(let i=0;i<4;i++){const a=i*Math.PI/2+t*2;c.beginPath();c.ellipse(Math.cos(a)*9,Math.sin(a)*5,3,2,a,0,Math.PI*2);c.fill();}
 c.restore();return true;
}

// R91: one rooted main stalk with two visible upper branches attached to the stalk.
// Every flower has a physical connection; no independent root/leaf sets.
function tripleOval(c,x,y,rx,ry,fill,stroke=null,width=2,angle=0){
 c.beginPath();c.ellipse(x,y,rx,ry,angle,0,Math.PI*2);c.fillStyle=fill;c.fill();
 if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
}
function tripleGradient(c,x,y,r,colors){
 const g=c.createRadialGradient(x-r*.3,y-r*.35,1,x,y,r);
 g.addColorStop(0,colors[0]);g.addColorStop(.68,colors[1]);g.addColorStop(1,colors[2]);return g;
}
function tripleLeaf(c,side){
 c.save();c.translate(0,-3);c.scale(side,1);
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(10,-23,36,-27,43,-8);
 c.bezierCurveTo(40,7,17,12,0,0);c.closePath();
 c.fillStyle=tripleGradient(c,19,-8,32,['#b4e86a','#62b838','#32832c']);c.fill();
 c.strokeStyle='#285629';c.lineWidth=2.4;c.stroke();
 c.beginPath();c.moveTo(3,0);c.lineTo(20,-6);c.lineTo(34,-10);c.strokeStyle='#387b2f';c.lineWidth=1.8;c.stroke();c.restore();
}
function tripleFlower(c,x,y,size,tilt){
 c.save();c.translate(x,y);c.rotate(tilt);c.scale(size,size);
 for(let i=0;i<12;i++){const a=i*Math.PI/6;tripleOval(c,Math.cos(a)*24,Math.sin(a)*24,7,12,'#f9cb3f','#835326',1.8,a-Math.PI/2);}
 tripleOval(c,0,0,22,21,tripleGradient(c,0,0,25,['#e4ad60','#b87832','#8c5427']),'#734525',2);
 for(const ex of [-8,8]){tripleOval(c,ex,-3,2.6,5,'#332a20');tripleOval(c,ex-1,-5,1,1.6,'#fff2ca');}
 c.beginPath();c.moveTo(-10,7);c.quadraticCurveTo(0,16,11,6);c.strokeStyle='#6d4328';c.lineWidth=2.2;c.stroke();c.restore();
}
export function drawTripleSun(c,p,time=0,reduced=false){
 if(p?.id!=='triple-sun')return false;
 const phase=(p.age??time)*2.1,sway=reduced?0:Math.sin(phase)*2.5,bob=reduced?0:Math.sin(phase+.4)*1.8;
 c.save();
 tripleOval(c,0,5,36,10,'#385c29bb');
 // A single quadratic main stalk reaches the center flower itself.
 const topY=-107+bob,sideY=-84+bob,sideXs=[sway-34,sway+34];
 const t=.55,u=1-t;
 // The junction is an exact point on the main stalk, even while swaying.
 const jointX=2*u*t*(-2)+t*t*sway,jointY=u*u*2+2*u*t*(-43)+t*t*topY;
 c.beginPath();c.moveTo(0,2);c.quadraticCurveTo(-2,-43,sway,topY);
 c.lineCap='round';c.strokeStyle='#2c602a';c.lineWidth=11;c.stroke();
 c.strokeStyle='#76ad3d';c.lineWidth=5;c.stroke();
 // Both upper branches start at the same junction, bend out underneath
 // the side blossoms and end at their centers. Draw behind the petals.
 for(const [i,headX] of sideXs.entries()){
  const direction=i===0?-1:1;
  c.beginPath();c.moveTo(jointX,jointY);c.quadraticCurveTo(sway+direction*28,-45+bob*.5,headX,sideY);
  c.strokeStyle='#356c2e';c.lineWidth=9;c.stroke();
  c.strokeStyle='#86ba49';c.lineWidth=4;c.stroke();
 }
 // A single basal leaf pair, shared by all three heads.
 tripleLeaf(c,-1);tripleLeaf(c,1);
 tripleFlower(c,sideXs[0],sideY,.74,-.13);
 tripleFlower(c,sideXs[1],sideY,.74,.13);
 tripleFlower(c,sway,topY,.88,reduced?0:Math.sin(phase+.7)*.045);
 c.restore();return true;
}

 // R92 original emperor squash: a red squash body with angry eyes,
 // gold crown, cherry pair and a real crouch/jump preparation pose.
function drawCherryEmperor(c,p,t=0,reduced=false){
 const wind=Math.max(0,Math.min(1,(p.squashWindup||0)/.55)),sway=reduced?0:Math.sin((p.age??t)*2.5)*1.6;
 c.save();
 tripleOval(c,0,4,38,9,'#35552b88');
 c.translate(sway,-wind*10);c.scale(1+wind*.06,1-wind*.13);
 for(const d of [-1,1]){
  c.save();c.scale(d,1);c.beginPath();c.moveTo(0,-4);c.quadraticCurveTo(26,-30,43,-9);c.quadraticCurveTo(26,13,0,-4);
  c.fillStyle='#73a847';c.fill();c.strokeStyle='#3b662d';c.lineWidth=2.5;c.stroke();c.restore();
 }
 c.beginPath();c.moveTo(-36,-6);c.bezierCurveTo(-47,-27,-32,-79,-10,-96);c.quadraticCurveTo(4,-109,18,-92);
 c.bezierCurveTo(40,-71,45,-22,36,-6);c.quadraticCurveTo(0,8,-36,-6);c.closePath();
 c.fillStyle=tripleGradient(c,-8,-54,65,['#ffb38d','#e74646','#8e2736']);c.fill();c.strokeStyle='#742938';c.lineWidth=3;c.stroke();
 for(const d of [-1,1]){
  c.beginPath();c.moveTo(d*12,-90);c.quadraticCurveTo(d*33,-53,d*21,-10);c.strokeStyle='#a63c42';c.lineWidth=2;c.stroke();
  tripleOval(c,d*13,-49,8,11,'#fff4d8','#723239',1.8);tripleOval(c,d*12,-48,3.8,6,'#36252a');
  c.beginPath();c.moveTo(d*22,-62);c.lineTo(d*5,-53);c.strokeStyle='#70252d';c.lineWidth=4;c.stroke();
 }
 c.beginPath();c.moveTo(-12,-29);c.quadraticCurveTo(0,-37,12,-29);c.strokeStyle='#76252e';c.lineWidth=3;c.stroke();
 c.beginPath();c.moveTo(-22,-94);c.lineTo(-27,-119);c.lineTo(-9,-108);c.lineTo(0,-130);c.lineTo(9,-108);c.lineTo(27,-119);c.lineTo(22,-94);c.closePath();
 c.fillStyle=tripleGradient(c,0,-113,31,['#fff4a6','#eec443','#b27b24']);c.fill();c.strokeStyle='#905523';c.lineWidth=2.2;c.stroke();
 tripleOval(c,0,-107,5,7,'#f9a0ac','#8e3c48',1.5);
 c.beginPath();c.moveTo(0,-97);c.quadraticCurveTo(29,-96,34,-85);c.moveTo(0,-97);c.quadraticCurveTo(15,-88,13,-79);c.strokeStyle='#457233';c.lineWidth=4;c.stroke();
 for(const [x,y] of [[13,-79],[34,-85]])tripleOval(c,x,y,9,10,tripleGradient(c,x-2,y-3,12,['#ffc4ba','#ea4547','#9c2636']),'#782936',1.7);
 c.restore();return true;
}

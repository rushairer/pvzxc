import {drawR43Plant} from './r43-art.js';
import {isMysteryPlant,MYSTERY_KING} from './r88-mystery.js';
export function drawMysteryPlant(c,p,t=0,reduced=false){
 if(!isMysteryPlant(p.id))return false;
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
 if(!isMysteryPlant(b.artPlantId)||b.hostile)return false;
 const king=b.artPlantId===MYSTERY_KING;c.save();c.translate(b.x,b.y);
 c.fillStyle=king?'#fff49b':'#e8b8ff';c.strokeStyle='#508cb5';c.lineWidth=2;
 c.beginPath();c.ellipse(0,0,13,8,0,0,Math.PI*2);c.fill();c.stroke();
 c.fillStyle='#bcefff';for(let i=0;i<4;i++){const a=i*Math.PI/2+t*2;c.beginPath();c.ellipse(Math.cos(a)*9,Math.sin(a)*5,3,2,a,0,Math.PI*2);c.fill();}
 c.restore();return true;
}

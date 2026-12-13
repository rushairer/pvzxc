// R93: only the three legacy hostile rounds, after all dedicated round painters.
// Bounded flat-color vector paths avoid per-shot gradient allocation; no simulation state changes.
const TAU=Math.PI*2;
function ellipse(c,x,y,rx,ry,color,edge=null,w=1){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=color;c.fill();
 if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}
}
function line(c,points,color,width){
 c.beginPath();c.moveTo(...points[0]);for(const point of points.slice(1))c.lineTo(...point);
 c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();
}
export function hostileRoundKind(b){
 if(!b?.hostile||b.artPlantId||b.projectileKind)return null;
 if(b.cherry&&b.visualKind==='cherry'&&b.icon==='cherry-pea')return 'cherry';
 if(!b.cherry&&b.visualKind==='iron-pea'&&b.icon==='pea')return 'iron';
 if(!b.cherry&&!b.visualKind&&b.icon==='pea'&&!b.artPlantId&&!b.projectileKind)return 'pea';
 return null;
}
export function drawR93HostileRound(c,b){
 const kind=hostileRoundKind(b);if(!kind)return false;
 c.save();c.translate(b.x,b.y);
 if(kind==='cherry'){
  // The original hostile cherry retains its red fruit and attached stem.
  ellipse(c,0,0,13,12,'#9d343e','#572b36',1.3);
  ellipse(c,-1,-2,10,9,'#d74b4e');ellipse(c,-3,-4,7,5,'#ee7966');
  ellipse(c,-5,-5,3.6,2.3,'#ffccad');ellipse(c,3,5,6,3,'#ac303c');
  line(c,[[0,-10],[3,-15],[9,-18]],'#456537',3.2);
  line(c,[[1,-11],[4,-15],[8,-17]],'#97bd64',1);
  c.beginPath();c.moveTo(5,-15);c.quadraticCurveTo(10,-22,15,-17);c.quadraticCurveTo(11,-13,5,-15);c.fillStyle='#70a348';c.fill();
 }else if(kind==='iron'){
  // Faceted metal shell and inset steel rivet, unlike the organic green pea.
  ellipse(c,0,0,11,10,'#677e87','#344954',1.2);
  c.beginPath();c.moveTo(-9,-4);c.lineTo(-4,-8);c.lineTo(5,-8);c.lineTo(9,-3);c.lineTo(6,1);c.lineTo(-5,2);c.closePath();c.fillStyle='#b4c9ce';c.fill();
  ellipse(c,-4,-4,3.5,2,'#e8f1ed');line(c,[[-8,4],[-2,7],[6,5]],'#405661',1.3);
  ellipse(c,4,1,2.5,2.5,'#839da5','#405762',.8);ellipse(c,3.4,.3,.9,.8,'#e5f1f0');
 }else{
  ellipse(c,0,0,10,9,'#548d37','#294e29',1.2);
  ellipse(c,-1,-2,8,6.5,'#83bc4e');ellipse(c,-3,-4,5,3.5,'#b3da72');
  ellipse(c,-4,-4,2.7,1.8,'#e3f6b3');ellipse(c,3,4,4,2.2,'#3f7634');
  line(c,[[6,-3],[7,0],[5,3]],'#6aa447',1);
 }
 c.restore();return true;
}

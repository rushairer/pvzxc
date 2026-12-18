// R2-31 original Fusion-style Foldback Shooter portrait.
const TAU=Math.PI*2;\nlet foldbackBitmap=null,foldbackBitmapReady=false;
if(typeof Image!=='undefined'){
 foldbackBitmap=new Image();
 foldbackBitmap.onload=()=>{foldbackBitmapReady=true;};
 foldbackBitmap.src='./assets/foldback-shooter.webp';
}

export function drawFoldbackShooter(c,p,time=0,reduced=false){
 if(p?.id!=='foldback-shooter')return false;
 const t=Number.isFinite(p.age)?p.age:time,phase=reduced?0:Math.sin(t*2.25),attack=Math.max(0,Math.min(1,(p.attackFx||0)/.24)),hurt=Math.max(0,Math.min(1,(p.hurtFx||0)/.26));
 const oval=(x,y,rx,ry,fill,edge='#365c32',w=2,a=0)=>{c.beginPath();c.ellipse(x,y,rx,ry,a,0,TAU);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}};
 const leaf=(x,y,a,s=1)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-9,-23,-34,-26,-43,-8);c.bezierCurveTo(-30,13,-9,15,0,0);const g=c.createLinearGradient(-30,-15,0,8);g.addColorStop(0,'#d2f48a');g.addColorStop(.6,'#7dc34a');g.addColorStop(1,'#36773a');c.fillStyle=g;c.fill();c.strokeStyle='#315d30';c.lineWidth=2.2;c.stroke();c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-18,-11,-35,-10);c.strokeStyle='#e0f5a0';c.lineWidth=1.5;c.stroke();c.restore();};
 c.save();c.lineCap='round';c.lineJoin='round';oval(0,5,36,7,'#263f3155',null,0);
 // Use the approved single-head, many-leaf reference artwork as the production sprite.
 if(foldbackBitmapReady&&foldbackBitmap){
  c.save();c.translate(0,phase*1.1-attack*2.2);c.rotate((reduced?0:phase*.012)-attack*.025);
  c.drawImage(foldbackBitmap,-78,-132,156,132);c.restore();
  if(hurt&&!reduced){c.save();c.globalAlpha=.22*hurt;oval(0,-58,76,65,'#fff9df',null,0);c.restore();}
  c.restore();return true;
 }
 // Fallback: single stout stem, visibly branching into a dense crown of leaves.
 c.beginPath();c.moveTo(0,3);c.quadraticCurveTo(-3,-25,2,-52);c.strokeStyle='#397a39';c.lineWidth=15;c.stroke();
 c.beginPath();c.moveTo(-2,-8);c.quadraticCurveTo(0,-32,3,-49);c.strokeStyle='#8cc957';c.lineWidth=6;c.stroke();
 const leaves=[[-27,-27,-2.8,.85],[26,-29,-.3,.9],[-34,-48,-2.35,.75],[33,-49,-.65,.8],[-20,-68,-2.1,.75],[20,-72,-.95,.8],[-2,-83,-1.55,.62],[-42,-19,-3.1,.58],[42,-20,-.1,.58]];
 leaves.forEach(([x,y,a,s],i)=>leaf(x+(reduced?0:phase*Math.sin(i)*1.3),y+(reduced?0:phase*1.2),a+(reduced?0:phase*.018),s));
 // Single forward-facing pea head; the crown remains clearly leaf-heavy.
 c.save();c.translate(0,-68+phase*1.4-attack*3);c.rotate((reduced?0:phase*.035)-attack*.055);
 const g=c.createLinearGradient(-23,-19,25,16);g.addColorStop(0,'#d1f28a');g.addColorStop(.52,'#83c653');g.addColorStop(1,'#3d8740');
 oval(0,0,24,20,g,'#365b34',2.4);
 c.beginPath();c.moveTo(10,-12);c.quadraticCurveTo(32,-18,39,-5);c.quadraticCurveTo(43,7,28,13);c.quadraticCurveTo(15,16,9,8);c.closePath();c.fillStyle='#9bd86a';c.fill();c.strokeStyle='#365b34';c.lineWidth=2.2;c.stroke();
 oval(35,-1,5,7,'#275e36','#27472d',1.3);
 oval(-5,-8,5,6,'#fff5dc','#51452f',1.1);oval(-4,-7,2,3,'#242923',null,0);
 c.beginPath();c.moveTo(-14,5);c.quadraticCurveTo(-5,11,4,6);c.strokeStyle='#35502d';c.lineWidth=1.5;c.stroke();c.restore();
 if(hurt&&!reduced){c.globalAlpha=.25*hurt;oval(0,-43,38,38,'#fff9df',null,0);}
 c.restore();return true;
}

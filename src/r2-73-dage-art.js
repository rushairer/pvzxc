// R2-73: richer cached projectiles for the seven Super Gatling family plants.
// Each round is baked once at 3x in local coordinates, then blitted per frame.
const TAU=Math.PI*2,DENSITY=3,SIZE=48,MAX=14;
const P={
 three:['#f2ffd0','#8ed05a','#2f7047'],
 potato:['#ffe6b6','#c68b52','#6f4a2c'],
 nut:['#ffe7c0','#bc8b5a','#6e4a33'],
 ice:['#f4ffff','#9de1f0','#337797'],
 cherry:['#ffd8c8','#e0554d','#7b2630'],
 hypno:['#f7dcff','#b47bd0','#52346d'],
 fume:['#eaffd2','#88c56c','#3e6d3e']
};
const roundIcons={three:'pea',potato:'potato-pea',nut:'rolling-nut',ice:'ice-pea',cherry:'cherry-pea',hypno:'hypno-pea',fume:'pea'};
const cache=new Map();
const grad=(g,x,y,r,p)=>{const q=g.createRadialGradient(x-r*.35,y-r*.4,1,x,y,r);q.addColorStop(0,p[0]);q.addColorStop(.55,p[1]);q.addColorStop(1,p[2]);return q;};
const oval=(g,x,y,rx,ry,fill,edge,w=1.2)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fillStyle=fill;g.fill();if(edge){g.strokeStyle=edge;g.lineWidth=w;g.stroke();}};
const line=(g,pts,color,w=1.2)=>{g.beginPath();pts.forEach((v,i)=>i?g.lineTo(...v):g.moveTo(...v));g.strokeStyle=color;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke();};
function paint(g,kind){
 const p=P[kind];
 const halo=g.createRadialGradient(0,0,2,0,0,22);halo.addColorStop(0,'#fffbe0aa');halo.addColorStop(.6,'#fffbe033');halo.addColorStop(1,'#fffbe000');oval(g,0,0,22,22,halo,null);
 const tail=g.createLinearGradient(-22,0,2,0);tail.addColorStop(0,'#ffffff00');tail.addColorStop(1,p[1]+'aa');line(g,[[-22,0],[-4,0]],tail,4.5);
 oval(g,0,0,14,13,grad(g,0,0,17,p),p[2],1.8);
 oval(g,-4.5,-5,5,3.5,'#ffffffcc',null);
 oval(g,6,6,2.6,1.8,p[0]+'aa',null);
 if(kind==='three'){
  oval(g,-7,3,3.4,2,p[1],null);
 }else if(kind==='potato'){
  oval(g,-3,-2,2.4,2.6,'#3b2b20');oval(g,4,-2,2.4,2.6,'#3b2b20');
  line(g,[[0,-12],[-1,-17],[4,-20]],'#6faa4a',2.3);
 }else if(kind==='nut'){
  line(g,[[-11,-2],[-4,-8],[3,-8],[11,-2]],p[2],1.5);
  line(g,[[-10,5],[-3,2],[4,3],[10,6]],p[2],1.3);
 }else if(kind==='ice'){
  line(g,[[-9,-7],[0,-13],[9,-6],[4,8],[-7,6],[-9,-7]],'#eaffffcc',1.5);
  line(g,[[0,-13],[0,8]],'#eaffff99',1.1);
 }else if(kind==='cherry'){
  line(g,[[2,-12],[7,-19],[13,-20]],'#5c913d',2.4);
  oval(g,-5,-5,3.2,2.2,'#fff4e0',null);
 }else if(kind==='hypno'){
  for(let i=0;i<2;i++){g.beginPath();g.arc(0,0,5+i*4,-.5,TAU-.7);g.strokeStyle='#f4d6ffcc';g.lineWidth=1.7;g.stroke();}
  oval(g,0,0,2.6,2.6,'#f7e6ff',null);
 }else if(kind==='fume'){
  oval(g,-6,4,3,2.3,p[1],null);
  line(g,[[3,-9],[8,-7],[10,-3]],p[0]+'aa',1.2);
 }
}
function sprite(kind){
 let s=cache.get(kind);
 if(s)return s;
 if(typeof document==='undefined')return null;
 const cv=document.createElement('canvas');cv.width=cv.height=SIZE*DENSITY;
 const g=cv.getContext?.('2d');if(!g)return null;
 g.setTransform(DENSITY,0,0,DENSITY,SIZE/2*DENSITY,SIZE/2*DENSITY);
 paint(g,kind);
 s=cv;
 if(cache.size>=MAX)cache.delete(cache.keys().next().value);
 cache.set(kind,s);return s;
}
export function drawDageRound(c,b,time=0){
 const kind=b?.dageGatling;if(!kind||!P[kind]||typeof c.drawImage!=='function')return false;
 // Once transformed by a torch, defer to the normal elemental projectile renderer.
 if(b.torchLevel||b.firePeaShot||b.polarPea||b.garlicTorchShot||b.icon&&b.icon!==roundIcons[kind])return false;
 const s=sprite(kind);if(!s)return false;
 c.save();c.translate(b.x,b.y-(kind==='nut'?52*Math.max(0,1-Math.abs(b.x-(b.originX??b.x))/85):0));
 if(kind==='nut')c.rotate(b.x*.075);else if(b.vy)c.rotate(Math.atan2(b.vy,b.speed));
 c.drawImage(s,-SIZE/2,-SIZE/2,SIZE,SIZE);c.restore();return true;
}

// R2-75: ordinary peas, ice peas, cherries and walnuts use the existing
// shared renderers, not the old oversized seven-colour custom sprites.
// Only potato and hypno peas have their own small, shared projectile body.
const TAU=Math.PI*2,SIZE=28,DENSITY=3;
const palette={
 potato:['#fae4b8','#c38b51','#704b2e'],
 hypno:['#fff0ee','#d08fe5','#663982'],
 garlic:['#eff8b8','#abc86b','#526f36']
};
const cache=new Map();
function oval(g,x,y,rx,ry,fill,edge){
 g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fillStyle=fill;g.fill();
 if(edge){g.strokeStyle=edge;g.lineWidth=1.1;g.stroke();}
}
function paint(g,kind){
 const p=palette[kind],q=g.createRadialGradient(-3,-4,1,0,0,10);
 q.addColorStop(0,p[0]);q.addColorStop(.5,p[1]);q.addColorStop(1,p[2]);
 oval(g,0,0,kind==='potato'?10:8.5,8,q,p[2]);
 if(kind==='potato'){
  for(const [x,y,r] of [[-3,-2,1.5],[4,3,1.3],[5,-4,1]])oval(g,x,y,r,r*.7,p[2]);
 }else if(kind==='hypno'){
  const swirl=g.createLinearGradient(-7,-6,7,6);
  swirl.addColorStop(0,'#f9bda4');swirl.addColorStop(.5,'#fff0bf');swirl.addColorStop(1,'#a4c9e7');
  g.beginPath();g.moveTo(-6,2);g.bezierCurveTo(-7,-6,7,-8,7,-1);g.bezierCurveTo(7,5,-1,5,-1,0);g.strokeStyle=swirl;g.lineWidth=1.7;g.lineCap='round';g.stroke();
 }else{oval(g,-2,-3,2.2,1.4,p[0]);}
}
export function dageSpecialRoundKind(b){
 if(!b||b.hostile||b.torchLevel||b.firePeaShot||b.polarPea||b.garlicTorchShot||b.moneyCoin)return null;
 if(b.icon==='hypno-pea')return 'hypno';
 if(b.icon==='potato-pea'&&b.dageGatling==='potato')return 'potato';
 if(b.icon==='pea'&&b.artPlantId==='garlic-pea'&&b.poison&&!b.freezeHit)return 'garlic';
 return null;
}
export function drawDageRound(c,b,time=0){
 const kind=dageSpecialRoundKind(b);if(!kind)return false;
 let s=cache.get(kind);
 if(!s&&typeof document!=='undefined'&&typeof c.drawImage==='function'){
  const cv=document.createElement('canvas');cv.width=cv.height=SIZE*DENSITY;
  const g=cv.getContext?.('2d');if(g){g.setTransform(DENSITY,0,0,DENSITY,SIZE/2*DENSITY,SIZE/2*DENSITY);paint(g,kind);cache.set(kind,cv);s=cv;}
 }
 if(s)c.drawImage(s,b.x-SIZE/2,b.y-SIZE/2,SIZE,SIZE);
 else{c.save();c.translate(b.x,b.y);paint(c,kind);c.restore();}
 return true;
}

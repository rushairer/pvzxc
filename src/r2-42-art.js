// Original XC fusion designs, shared by battle and card portraits.
const TAU=Math.PI*2;
function oval(c,x,y,rx,ry,fill,edge='#273f34',w=2,angle=0){
 c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}
}
function gradient(c,x,y,r,light,dark){const g=c.createRadialGradient(x-r*.32,y-r*.38,1,x,y,r);g.addColorStop(0,light);g.addColorStop(1,dark);return g;}
function leaf(c,x,y,rotation,size=1){
 c.save();c.translate(x,y);c.rotate(rotation);c.scale(size,size);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-28,-26,-45,-7);c.quadraticCurveTo(-31,13,0,0);c.fillStyle='#79b950';c.fill();c.strokeStyle='#355f35';c.lineWidth=2;c.stroke();c.beginPath();c.moveTo(-3,-1);c.lineTo(-35,-7);c.strokeStyle='#b9df81';c.stroke();c.restore();
}
function melon(c,x,y,size=1){
 c.save();c.translate(x,y);c.scale(size,size);
 oval(c,0,0,26,23,gradient(c,0,0,27,'#b8dd66','#3c8b45'),'#2c633c',2.5);
 for(const xx of [-15,0,15]){c.beginPath();c.moveTo(xx*.5,-21);c.bezierCurveTo(xx-8,-6,xx+9,8,xx*.5,21);c.strokeStyle='#22644a';c.lineWidth=4;c.stroke();}
 oval(c,-10,-12,5,3,'#edf4a2',null);c.restore();
}
function dart(c,scale=1){c.save();c.scale(scale,scale);c.beginPath();c.moveTo(-25,-15);c.quadraticCurveTo(-10,-20,4,-6);c.quadraticCurveTo(19,-24,31,-16);c.quadraticCurveTo(22,0,7,8);c.quadraticCurveTo(-5,19,-25,-15);c.fillStyle='#edaa60';c.fill();c.strokeStyle='#583e31';c.lineWidth=2;c.stroke();c.beginPath();c.moveTo(-19,-12);c.quadraticCurveTo(-3,2,5,3);c.quadraticCurveTo(19,-6,26,-14);c.strokeStyle='#ffe3a1';c.stroke();c.restore();}
export const R2_42_IDS=Object.freeze(['melon-dart','long-fume']);
export function drawR2_42Plant(c,p,time=0,reduced=false){
 if(!R2_42_IDS.includes(p?.id))return false;
 const bob=reduced?0:Math.sin((p.age||time)*2.5)*1.8,attack=Math.max(0,Math.min(1,(p.attackFx||0)/.24));
 c.save();c.lineJoin='round';c.lineCap='round';oval(c,0,5,38,9,'#304b3344',null);c.translate(0,bob);
 if(p.id==='melon-dart'){
  leaf(c,-5,-1,-.12);leaf(c,10,-1,Math.PI+.2,.9);
  oval(c,-3,-26,12,30,gradient(c,-5,-30,31,'#a6d672','#386b3f'));
  melon(c,-3,-62,1.36);
  c.save();c.translate(19,-61);c.rotate(-.22-attack*.65);dart(c,1.2);c.restore();
  oval(c,-4,-65,8,11,'#f8f3c9');oval(c,0,-64,3,6,'#222c23',null);
  oval(c,15,-71,7,10,'#f8f3c9');oval(c,18,-70,3,5,'#222c23',null);
  c.beginPath();c.moveTo(6,-48);c.quadraticCurveTo(19,-43,27,-52);c.strokeStyle='#234c34';c.lineWidth=2.8;c.stroke();
 }else{
  oval(c,-9,-10,28,17,gradient(c,-8,-11,30,'#e5c8ff','#8274a9'),'#5c477b');
  oval(c,-8,-32,23,36,gradient(c,-8,-36,40,'#f0d9ff','#a27bc1'),'#624b83');
  oval(c,-14,-79,37,31,gradient(c,-15,-81,40,'#dfb2ff','#704d9e'),'#4b3b70');
  for(const [xx,yy] of [[-37,-86],[-12,-99],[7,-83]])oval(c,xx,yy,7,5,'#f2d9ff',null);
  c.save();c.translate(5+attack*4,-58);
  oval(c,16,0,30,16,gradient(c,15,0,31,'#d4b9f3','#8060a9'),'#594475');
  oval(c,40,0,13,17,gradient(c,39,0,17,'#c4a1e9','#65478f'),'#41315e');
  oval(c,43,0,7,10,'#322247',null);oval(c,43,-3,4,3,'#e9cbff88',null);c.restore();
  oval(c,-21,-57,8,10,'#fff6de');oval(c,-18,-57,3,5,'#352643',null);
 }
 if(p.sleeping&&p.id==='long-fume'){c.fillStyle='#e8e6ff';c.font='bold 19px sans-serif';c.fillText('Z',30,-105);}
 c.restore();return true;
}
export function drawR2_42Round(c,b,time=0){
 if(b.artPlantId!=='melon-dart')return false;
 c.save();c.translate(b.x,b.y);
 if(b.boomerang){c.rotate(time*17*(b.boomerangReturn?-1:1));dart(c,.59);}
 else if(b.melonDartRound){c.rotate(time*7);melon(c,0,0,.42);}
 else{c.restore();return false;}
 c.restore();return true;
}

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
export const R2_42_IDS=Object.freeze(['melon-dart','long-fume','ultimate-dart-emperor','long-boomerang-shooter','ultimate-melon-dart']);
export function drawR2_42Plant(c,p,time=0,reduced=false){
 if(!R2_42_IDS.includes(p?.id))return false;
 const bob=reduced?0:Math.sin((p.age||time)*2.5)*1.8,attack=Math.max(0,Math.min(1,(p.attackFx||0)/.24));
 c.save();c.lineJoin='round';c.lineCap='round';oval(c,0,5,38,9,'#304b3344',null);c.translate(0,bob);
 if(p.id==='long-boomerang-shooter'||p.id==='ultimate-melon-dart'){
  const supreme=p.id==='ultimate-melon-dart';
  leaf(c,-7,-1,-.15,1.04);leaf(c,8,-1,Math.PI+.16,1);
  oval(c,-3,-27,13,29,gradient(c,-5,-30,32,'#c9d5a5','#42765a'),'#305f47',2.5);
  if(supreme){
   melon(c,-7,-63,1.43);
   oval(c,-7,-69,11,14,'#d8f3a9',null);oval(c,-5,-68,4,7,'#263b2b',null);
   oval(c,14,-73,8,11,'#e8f9c6');oval(c,17,-72,3,5,'#23332a',null);
   oval(c,24,-48,14,13,gradient(c,23,-48,16,'#d2ed88','#49855c'),'#326343');
   c.save();c.translate(-13,-94);c.rotate(.32);dart(c,.7);c.restore();
  }else{
   oval(c,-10,-69,33,36,gradient(c,-12,-72,38,'#c9b6ed','#735698'),'#523c73',2.5);
   oval(c,-29,-83,7,5,'#f2dbff',null);oval(c,-6,-95,8,5,'#e9d6ff',null);
   oval(c,-16,-64,9,12,'#fff2de');oval(c,-12,-63,3.6,7,'#3c2d46',null);
   oval(c,5,-68,8,11,'#fff2de');oval(c,8,-67,3,6,'#3c2d46',null);
   oval(c,20,-48,21,14,gradient(c,20,-48,23,'#e6cefa','#8d6bb0'),'#604a7f');
  }
  c.save();c.translate(17+attack*5,-53);c.rotate(-.25-attack*.8);c.scale(1.38,1.13);dart(c,1.05);c.restore();
 }else if(p.id==='ultimate-dart-emperor'){
  // Single root, five curved wind vanes, and one charged central emitter.
  leaf(c,-6,-2,-.22,1.02);leaf(c,7,-2,Math.PI+.12,1.02);
  oval(c,-3,-29,12,29,gradient(c,-4,-30,31,'#bfdc87','#367b5c'),'#325549',2.5);
  c.save();c.translate(-4,-64);c.rotate(-.14-attack*.08);
  for(let i=0;i<5;i++){
   c.save();c.rotate(i*TAU/5-.3);c.beginPath();c.moveTo(5,-9);c.bezierCurveTo(20,-13,28,-40,7,-53);c.bezierCurveTo(9,-32,-16,-25,-13,-4);c.closePath();c.fillStyle=gradient(c,4,-29,35,'#f8e9a4','#6dba67');c.fill();c.strokeStyle='#426e4d';c.lineWidth=2.3;c.stroke();c.beginPath();c.moveTo(-5,-6);c.quadraticCurveTo(14,-21,7,-44);c.strokeStyle='#eef7b5';c.lineWidth=2;c.stroke();c.restore();
  }
  c.restore();
  oval(c,7,-64,25,27,gradient(c,6,-65,29,'#dcefa5','#458d65'),'#244e40',2.5);
  oval(c,-1,-71,6,9,'#fff5d4');oval(c,1,-71,2.5,5,'#1e322e',null);
  oval(c,15,-74,5.5,8,'#fff5d4');oval(c,17,-74,2.4,4.8,'#1e322e',null);
  c.save();c.translate(16+attack*3,-55);oval(c,12,0,20,12,gradient(c,10,0,24,'#f6e9a4','#a99151'),'#476047',2.4);
  oval(c,29,0,8.5,13,gradient(c,28,0,14,'#dff6b5','#6cab65'),'#365846',2.2);
  oval(c,31,0,4.4,8,'#245443',null);if(attack>0)oval(c,33,0,5*attack,8*attack,'#f3ffc2',null);c.restore();
 }else if(p.id==='melon-dart'){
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
 if(!['melon-dart','long-boomerang-shooter','ultimate-melon-dart'].includes(b.artPlantId))return false;
 c.save();c.translate(b.x,b.y);
 if(b.boomerang){c.rotate(time*17*(b.boomerangReturn?-1:1));if(b.longBoomerang)c.scale(1.5,1.05);dart(c,.59);if(b.ultimateMelonDart)melon(c,0,0,.22);}
 else if(b.melonDartRound){c.rotate(time*7);melon(c,0,0,.42);}
 else{c.restore();return false;}
 c.restore();return true;
}

export function drawUltimateDartWave(c,b,B,time=0,reduced=false){
 if(!b.ultimateDartWave)return false;
 const top=B.y+b.waveFirstRow*B.ch+5,bottom=B.y+(b.waveLastRow+1)*B.ch-5,height=bottom-top,mid=(top+bottom)/2;
 c.save();c.translate(b.x,mid);c.lineCap='round';c.lineJoin='round';
 c.globalAlpha=.22;c.fillStyle='#a6e79a';c.fillRect(-26,-height/2,52,height);
 c.globalAlpha=.8;
 for(const [dx,w,color] of [[-15,3,'#6bbf76'],[0,6,'#e0ffad'],[15,3,'#b4ef82']]){
  c.beginPath();c.moveTo(dx,-height/2);for(let k=1;k<=12;k++){const y=-height/2+k*height/12,swirl=reduced?0:Math.sin(time*3.4+k*.8)*5;c.lineTo(dx+swirl,y);}c.strokeStyle=color;c.lineWidth=w;c.stroke();
 }
 for(let r=b.waveFirstRow;r<=b.waveLastRow;r++){const dy=B.y+(r+.5)*B.ch-mid;oval(c,0,dy,15,5,'#f6ffd0',null);c.beginPath();c.moveTo(-22,dy+14);c.quadraticCurveTo(9,dy-16,20,dy+3);c.strokeStyle='#b9f2ae';c.lineWidth=2;c.stroke();}
 c.restore();return true;
}

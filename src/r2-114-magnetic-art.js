// Original character art and real timed field rendering, not a pre-rendered effect.
import {MAGNETIC_IDS,NUCLEAR_MAGNET,MAGNETIC_MINE,ULTIMATE_MAGNETIC_MINE} from './r2-114-magnetic-series.js';
export const isMagneticSeriesArt=id=>MAGNETIC_IDS.includes(id);
const tau=Math.PI*2;
function oval(c,x,y,rx,ry,fill,stroke=null,w=2){c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}}
function poly(c,p,fill,stroke='#263744',w=2){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}}
function grad(c,x,y,X,Y,colors){const g=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function magnet(c,x,y,size,angle=0,gold=false){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size);
 c.beginPath();c.moveTo(-22,-18);c.lineTo(-22,0);c.quadraticCurveTo(-22,24,0,24);c.quadraticCurveTo(22,24,22,0);c.lineTo(22,-18);
 c.strokeStyle='#253343';c.lineWidth=20;c.lineCap='butt';c.stroke();
 c.strokeStyle=grad(c,-27,-10,25,12,gold?['#e8ae3a','#fff0a0','#ba752d']:['#326596','#72ccf5','#214c77']);c.lineWidth=15;c.stroke();
 for(const xx of [-22,22])poly(c,[[xx-8,-23],[xx+8,-23],[xx+8,-10],[xx-8,-10]],xx<0?'#e7656a':'#e3f4fe','#253343',2);
 c.restore();
}
function face(c,y,t){const closed=Math.cos(t*2)>.994;for(const x of [-11,11]){oval(c,x,y,7,closed?1:9,'#f3f8e6','#202a30',1.6);if(!closed)oval(c,x+1.7,y+1,3.2,4.7,'#172b37');}c.beginPath();c.moveTo(-6,y+13);c.quadraticCurveTo(0,y+18,7,y+13);c.strokeStyle='#253442';c.lineWidth=2.6;c.stroke();}
function energy(c,value,color,y=-112){c.fillStyle='#193041';c.fillRect(-29,y,58,7);c.fillStyle=color;c.fillRect(-27,y+1,54*Math.max(0,Math.min(100,value))/100,5);c.font='bold 10px sans-serif';c.textAlign='center';c.fillStyle='#f7ffff';c.fillText(String(Math.floor(value)),0,y-3);}
export function drawMagneticSeriesPlant(c,p,t=0,reduced=false){
 if(!isMagneticSeriesArt(p?.id))return false;
 const time=reduced?0:t,bob=Math.sin(time*3)*1.8,ult=p.id===ULTIMATE_MAGNETIC_MINE,shroom=p.id===NUCLEAR_MAGNET;
 const surfaced=shroom||(ult&&p.xcMagSurfaced),card=p.age===undefined;
 const active=(p.xcMagFx||0)>0,au=ult?'#ffd87b':'#83dcff';
 c.save();c.translate(0,surfaced?bob:0);
 oval(c,0,3,36,8,'#1d30294b');
 if(surfaced||card&&ult){
  oval(c,0,-26,20,29,grad(c,-18,-50,19,3,['#d4e6da','#8aa6a8','#374a59']),'#2c3a48',2.8);
  face(c,-25,time);
  oval(c,0,-61,39,17,'#293645','#222936',3);
  oval(c,0,-68,39,24,grad(c,-30,-89,30,-48,ult?['#d2b676','#805a4d','#493f58']:['#8297a5','#596378','#2e314a']),'#253044',3);
  for(let i=0;i<6;i++){const a=i*tau/6;oval(c,Math.cos(a)*30,-68+Math.sin(a)*12,3.5,2.8,'#d2d4b2','#526173',1);}
  magnet(c,0,-84,.72,-.02,ult);
  if(active){oval(c,0,-65,45,36,'#8dddf51a',au,2);oval(c,0,-78,53,44,'#6fdcf409',au,1);}
  energy(c,p.xcMagEnergy??100,au,-121);
 }else{
  // The underground dome remains distinguishable from the fully raised cap.
  oval(c,0,2,36,9,'#56402d','#3e392c');
  for(let i=0;i<8;i++)oval(c,-30+i*8,-1+(i%2)*3,5.5,3.4,i%2?'#8f6c43':'#a98153');
  oval(c,0,-14,30,18,grad(c,-25,-31,26,5,ult?['#c3b170','#725747','#493746']:['#b4d8da','#6d8e9c','#3b5265']),'#233948',3);
  magnet(c,0,-24,.47,0,ult);
  if(ult){energy(c,(p.xcMagAbsorbed||0)*10,au,-49);}
  else{const armed=(p.age??16)>=16;oval(c,0,-10,4.8,4.8,armed?'#ffbf4c':'#8ca6ac','#314852',1.3);if(armed)oval(c,0,-10,8+Math.sin(time*6)*2,8+Math.sin(time*6)*2,'#ffcf4d25');}
  if(active)oval(c,0,-13,44,27,'#8dddff1a',au,2);
 }
 c.restore();return true;
}
export function drawMagneticFields(c,s,B,reduced=false){
 if(!s.xcMagneticFields?.length)return;
 const ultimate=s.xcMagneticFields.some(f=>f.ultimate),left=Math.max(...s.xcMagneticFields.map(f=>f.left)),time=reduced?0:s.t;
 const color=ultimate?'#f8d674':'#9deaff';
 c.save();c.beginPath();c.rect(B.x,B.y,B.w,B.rows*B.ch);c.clip();
 c.fillStyle=ultimate?'#e3b03822':'#58d8ff22';c.fillRect(B.x,B.y,B.w,B.rows*B.ch);
 c.strokeStyle=color;c.lineWidth=1.8;c.globalAlpha=.45;
 for(let i=0;i<5;i++){const yy=B.y+(B.rows*B.ch)*((i/5+time*.12)%1);c.beginPath();c.moveTo(B.x,yy);for(let x=B.x;x<=B.x+B.w;x+=24)c.lineTo(x,yy+Math.sin(x*.018+time*3+i)*12);c.stroke();}
 c.globalAlpha=1;c.fillStyle='#173140db';c.fillRect(B.x+B.w/2-93,B.y+9,186,26);c.font='bold 15px sans-serif';c.textAlign='center';c.fillStyle=color;c.fillText((ultimate?'究极核磁场':'磁场')+'  '+left.toFixed(1)+'s',B.x+B.w/2,B.y+27);
 c.restore();
}

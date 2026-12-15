import {WIND_EMPEROR,WIND_PETALS,isWindSun,windActive} from './r2-6-wind-sun.js';
const T=Math.PI*2;
function oval(c,x,y,rx,ry,fill,stroke,w=2){c.beginPath();c.ellipse(x,y,rx,ry,0,0,T);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}}
function path(c,f,fill,stroke,w=2){c.beginPath();f(c);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function grad(c,x,y,r,colors){const g=c.createRadialGradient?.(x-r*.3,y-r*.35,0,x,y,r);if(!g?.addColorStop)return colors[1];colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function leaf(c,x,y,a,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);path(c,k=>{k.moveTo(0,0);k.bezierCurveTo(6,-20,28,-28,45,-12);k.bezierCurveTo(36,9,14,12,0,0);},grad(c,22,-5,32,['#d9f28a','#70bd48','#2f7536']),'#285b32');c.beginPath();c.moveTo(3,-1);c.quadraticCurveTo(20,-8,39,-12);c.strokeStyle='#b8df78';c.lineWidth=1.6;c.stroke();c.restore();}
function petal(c,x,y,a,scale=1){c.save();c.translate(x,y);c.rotate(a);c.scale(scale,scale);path(c,k=>{k.moveTo(-3,2);k.bezierCurveTo(-9,-8,-8,-22,0,-25);k.bezierCurveTo(9,-21,10,-8,3,2);},grad(c,-1,-12,19,['#fff5b4','#ffd34d','#e8a12d']),'#98601e',1.45);c.beginPath();c.moveTo(0,-2);c.quadraticCurveTo(-2,-10,0,-19);c.strokeStyle='#fff19b';c.lineWidth=1;c.stroke();c.restore();}
export function drawWindSun(c,p,t=0,reduced=false){
 if(!isWindSun(p.id))return false;const emperor=p.id===WIND_EMPEROR,blow=p.windBlowing||windActive(p)||(p.attackFx||0)>.12,count=emperor?WIND_PETALS:Math.max(0,Math.min(WIND_PETALS,Math.trunc(p.windPetals??WIND_PETALS))),age=p.age??t,wiggle=reduced?0:Math.sin(age*(blow?16:2.3))*(blow?.075:.025);
 c.save();oval(c,0,5,37,8,'#31583144');path(c,k=>{k.moveTo(-6,1);k.quadraticCurveTo(-13,-27,-2,-65);k.lineTo(7,-65);k.quadraticCurveTo(-2,-30,7,1);},grad(c,0,-28,38,['#a5d75a','#508c38','#2a642c']),'#2a6031',2.3);for(const a of [2.9,-.12,-1.2])leaf(c,0,-9,a,.73);
 c.translate(blow?4:0,-64);c.rotate(wiggle);
 if(emperor)for(let i=0;i<3;i++)leaf(c,0,0,i*T/3+(reduced?0:age*(blow?12:1)),1.18);
 for(let i=0;i<count;i++){const a=(i+.5)*T/WIND_PETALS;petal(c,Math.cos(a)*28,Math.sin(a)*25,a+Math.PI/2,emperor?1.04:.88);}
 oval(c,0,0,31,29,grad(c,-3,-4,38,['#ffd981','#d7953d','#a65b27']),'#704421',2.5);
 if(emperor){path(c,k=>{k.moveTo(-24,-19);k.lineTo(-25,-35);k.lineTo(-12,-29);k.lineTo(0,-43);k.lineTo(12,-29);k.lineTo(25,-35);k.lineTo(24,-19);},grad(c,0,-29,28,['#fff6bd','#f4c448','#b97825']),'#86571d',2);oval(c,0,-29,4,5,'#78d8cc','#337c77');}
 for(const x of [-11,11]){oval(c,x,-5,4.6,8,'#412d26');oval(c,x-1,-8,1.5,2,'#fff6d9');}
 if(blow){oval(c,9,11,7,5,'#6e3927','#9a5629',1);oval(c,9,11,3.5,2.5,'#30241d');}else{c.beginPath();c.moveTo(-13,9);c.quadraticCurveTo(0,21,14,9);c.strokeStyle='#713b25';c.lineWidth=2.8;c.lineCap='round';c.stroke();}
 if(!emperor&&count===0){for(let i=0;i<6;i++){const a=i*T/6;oval(c,Math.cos(a)*29,Math.sin(a)*27,2,2,'#b3a153');}if(p.windRegrow>0)oval(c,0,-33,3,3,'#bde46c');}
 if(blow&&count>0)for(let i=0;i<3;i++){const y=-12+i*12,x=31+((age*95+i*17)%16);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+13,y-5,x+26,y);c.strokeStyle='#f0fff3bb';c.lineWidth=2;c.stroke();}
 c.restore();return true;
}
export function drawWindPetal(c,b,t=0){if(!b.windPetal)return false;c.save();c.translate(b.x,b.y);c.rotate(Math.sin((b.x+b.y)*.035)*.65+Math.PI/2);petal(c,0,4,0,.66);c.restore();return true;}

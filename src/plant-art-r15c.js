// Original anatomy studies. Community cards establish identities, not measured 4.2 frames.
const defs={
 starfruit:['star','gold','杨桃'], 'star-pea':['star','pea','杨桃豌豆射手'],
 'solar-star':['star','solar','阳光杨桃'], 'ice-star':['star','ice','寒冰杨桃'],
 'star-nut':['star','nut','杨桃坚果'], 'doom-star':['star','doom','毁灭杨桃'],
 torch:['torch','wood','火炬树桩'], 'torch-nut':['torch','nut','坚果火炬树桩'],
 'solar-torch':['torch','solar','火炬向日葵'], 'cherry-torch':['torch','cherry','樱桃火炬树桩'],
 'star-torch':['torch','star','杨桃树桩']
};
export const R15C_IDS=Object.freeze(Object.keys(defs));
export const R15C_REFERENCE=Object.freeze(Object.fromEntries(R15C_IDS.map(id=>[id,{url:'https://wiki.biligame.com/pvzrh/'+defs[id][2],note:'社区图鉴确认身份；独立原创器官与动画近似，未核实4.2逐帧轮廓'}])));
const colors={gold:['#fff0a1','#e6bd32','#aa771e'],pea:['#e7fa96','#8fbe3c','#41752d'],solar:['#fff6a7','#f2bf39','#ae721d'],ice:['#f0ffff','#8ed8ed','#3a7eaa'],nut:['#f3d08d','#c08d4c','#80502d'],doom:['#b5a0b5','#63576b','#302638'],wood:['#ecbd83','#9f6338','#593a2a'],cherry:['#ffac8c','#c64139','#78252b'],star:['#ffe999','#dbac39','#916025']};
const T=Math.PI*2;
function g(c,x,y,r,p){const a=c.createRadialGradient(x-r*.3,y-r*.4,1,x,y,r);a.addColorStop(0,p[0]);a.addColorStop(.65,p[1]);a.addColorStop(1,p[2]);return a;}
function shape(c,f,fill,edge='#55402b',w=2.4){c.beginPath();f(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,fill,edge=null,w=1.5){c.beginPath();c.ellipse(x,y,rx,ry,0,0,T);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function curve(c,f,color,w=2){c.beginPath();f(c);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.stroke();}
function starPath(c,r,inner=.57){for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,s=i%2?r*inner:r;const x=Math.cos(a)*s,y=Math.sin(a)*s;i?c.lineTo(x,y):c.moveTo(x,y);}}
function starShape(c,r,p,inner=.57){shape(c,q=>starPath(q,r,inner),g(c,-7,-9,r*1.2,p),'#69542a',2.7);}
function leaf(c,x,y,side){c.save();c.translate(x,y);c.scale(side,1);shape(c,q=>{q.moveTo(0,0);q.bezierCurveTo(9,-24,30,-30,43,-12);q.bezierCurveTo(37,4,12,9,0,0);},g(c,13,-8,32,colors.pea),'#36572a',2.3);curve(c,q=>{q.moveTo(3,0);q.quadraticCurveTo(18,-10,34,-14);},'#477b2f');c.restore();}
function face(c,x,y,blink=false,stern=false){for(const dx of [-9,9]){oval(c,x+dx,y,6,blink?1.3:8,'#fff8d6','#73572e',1.2);if(!blink){oval(c,x+dx+2,y,2.8,4.1,'#292823');oval(c,x+dx+1,y-1.8,1,1.5,'#fff');}}curve(c,q=>{q.moveTo(x-8,y+13);q.quadraticCurveTo(x,y+(stern?8:19),x+8,y+12);},'#69472c',2.5);}
function starBody(c,k){const p=colors[k];starShape(c,k==='nut'?49:46,p,k==='nut'?.77:.58);
 for(let i=0;i<5;i++){const a=i*T/5-Math.PI/2;curve(c,q=>{q.moveTo(Math.cos(a)*13,Math.sin(a)*13);q.quadraticCurveTo(Math.cos(a+.10)*29,Math.sin(a+.10)*29,Math.cos(a)*40,Math.sin(a)*40);},p[0]+'a0',2.5);}
 if(k==='solar'){for(let i=0;i<12;i++){const a=i*T/12;oval(c,Math.cos(a)*23,Math.sin(a)*23,5,8,'#ffdb63','#a77622',1);}oval(c,0,0,18,18,g(c,-4,-5,23,p),'#936024',1.6);}
 if(k==='pea'){shape(c,q=>{q.moveTo(14,-13);q.quadraticCurveTo(33,-18,46,-11);q.lineTo(46,15);q.quadraticCurveTo(32,20,14,12);},g(c,28,0,31,p),'#3e622e',2.1);oval(c,45,2,9,14,'#79a73d','#365d29',2);oval(c,47,2,4.5,9.5,'#2c4a24');}
 if(k==='ice'){for(let i=0;i<5;i++){c.save();c.rotate(i*T/5);shape(c,q=>{q.moveTo(-8,-26);q.lineTo(-8,-42);q.lineTo(0,-52);q.lineTo(9,-40);q.lineTo(6,-27);},g(c,-2,-38,23,p),'#437f9e',1.8);curve(c,q=>{q.moveTo(0,-51);q.lineTo(1,-32);},'#e4fcff');c.restore();}}
 if(k==='nut'){for(let i=0;i<9;i++)oval(c,Math.sin(i*2.4)*29,Math.cos(i*2.4)*30,3.5,2.1,'#92623680');}
 if(k==='doom'){curve(c,q=>{q.moveTo(-34,-19);q.lineTo(-18,-13);q.lineTo(-22,1);q.lineTo(-8,7);q.moveTo(25,-21);q.lineTo(15,-9);q.lineTo(25,2);},'#302435',3);oval(c,0,24,7,4,'#b94a3f');}
}
function trunk(c,k){const p=colors[k];const w=k==='nut'?45:k==='cherry'?38:34;shape(c,q=>{q.moveTo(-w,-3);q.bezierCurveTo(-w-5,-26,-w+3,-54,-w+5,-76);q.quadraticCurveTo(0,-91,w-4,-76);q.bezierCurveTo(w-8,-47,w+6,-16,w,0);q.quadraticCurveTo(0,9,-w,-3);},g(c,-9,-38,62,p),'#67412c',2.8);
 oval(c,0,-74,w-2,13,g(c,-5,-77,w,p),'#64432b',2.2);oval(c,0,-74,w*.62,8,'#4c3325','#987047',1.5);oval(c,0,-74,w*.34,4,'#d8a15a');
 for(const x of [-w*.7,-w*.37,w*.48,w*.76])curve(c,q=>{q.moveTo(x,-63);q.quadraticCurveTo(x-5,-37,x+2,-18);},p[2],2.6);
 if(k==='solar')for(let i=0;i<11;i++){const a=i*T/11;oval(c,Math.cos(a)*30,-40+Math.sin(a)*27,7,8,'#f7c747','#9c6a25',1.4);}
 if(k==='star'){c.save();c.translate(0,-39);starShape(c,30,colors.gold,.65);c.restore();}
 if(k==='cherry'){oval(c,-24,-48,12,20,'#ffb29970');curve(c,q=>{q.moveTo(-11,-64);q.lineTo(-17,-82);q.quadraticCurveTo(0,-94,12,-86);},'#54722e',4);}
}
const cache=new Map(),MAX=20;
function cached(c,id,fn){if(typeof document==='undefined'||typeof c.drawImage!=='function'){fn(c);return;}let img=cache.get(id);if(img)cache.delete(id);else{img=document.createElement('canvas');img.width=240;img.height=300;const d=img.getContext('2d');if(!d){fn(c);return;}d.scale(2,2);d.translate(60,125);fn(d);if(cache.size>=MAX)cache.delete(cache.keys().next().value);}cache.set(id,img);c.drawImage(img,-60,-125,120,150);}
export function r15cPose(p={},time=0,reduced=false){const t=Number.isFinite(p.age)?p.age:time,a=Math.max(0,Math.min(1,(p.attackFx||0)/.24));return {blink:!reduced&&t%5.1>4.94,arm:reduced?0:Math.sin(t*2.5)*.045,charge:reduced?0:a,flame:reduced?0:Math.sin(t*9)*.12};}
function flame(c,k,t){const hot=k==='cherry',pal=hot?['#fff0a4','#ff863e','#b63030']:['#fff7b3','#f9a33a','#bd5425'];shape(c,q=>{q.moveTo(-21,0);q.bezierCurveTo(-33,-19,-17,-27,-18,-39);q.quadraticCurveTo(-5,-34,-7,-54);q.quadraticCurveTo(12,-44,10,-27);q.quadraticCurveTo(26,-43,25,-18);q.quadraticCurveTo(32,1,0,4);},g(c,-3,-17,40,pal),'#b7592d',1.7);shape(c,q=>{q.moveTo(-9,0);q.quadraticCurveTo(-17,-15,2,-29);q.quadraticCurveTo(1,-10,12,-15);q.quadraticCurveTo(22,3,-9,0);},'#fff1a1',null);}
export function drawR15CPlant(c,p,time=0,reduced=false){const d=defs[p?.id];if(!d)return false;const [type,k]=d,q=r15cPose(p,time,reduced);c.save();
 if(type==='star'){cached(c,'roots',a=>{leaf(a,0,-1,-1);leaf(a,0,-1,1);});c.save();c.translate(0,-49);c.rotate(q.arm);c.scale(1+q.charge*.06,1-q.charge*.045);cached(c,'star:'+k,a=>starBody(a,k));face(c,k==='pea'?-7:0,-2,q.blink,k==='doom');c.restore();}
 else{cached(c,'trunk:'+k,a=>trunk(a,k));face(c,0,-37,q.blink,k==='cherry');c.save();c.translate(0,-77);c.rotate(q.flame);c.scale(1+q.flame*.25,1-q.flame*.4);flame(c,k,time);c.restore();}
 if(k==='nut'&&p.maxHp&&p.hp/p.maxHp<.66){curve(c,a=>{a.moveTo(-26,-62);a.lineTo(-17,-53);a.lineTo(-24,-44);a.lineTo(-12,-32);},'#79502e',2.8);if(p.hp/p.maxHp<.33)curve(c,a=>{a.moveTo(29,-29);a.lineTo(18,-19);a.lineTo(25,-9);},'#69422d',3);}
 c.restore();return true;
}
export function drawR15CStar(c,b){if(!b?.star)return false;const d=defs[b.artPlantId||b.icon];if(!d)return false;const k=d[1],p=colors[k];c.save();c.translate(b.x,b.y);c.rotate(Math.atan2(b.vy||0,b.speed||0)+Math.PI/2);shape(c,q=>starPath(q,12,.55),g(c,-3,-3,15,p),p[2],1.6);oval(c,-2,-3,2.7,1.6,p[0]);c.restore();return true;}

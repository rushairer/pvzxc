// Original contour studies of the visible BWIKI pea-family cards (not embedded art).
// The observed silhouettes are separated into local organs; timings are approximate.
export const R19_IDS=Object.freeze(['solar-pea','cherry-shooter','pea-nut','pea-chomper','puff-pea','ice-pea','snowpea']);
export const isR19Art=id=>R19_IDS.includes(id);
const T=Math.PI*2,green=['#e4f68b','#96cf3c','#4c8d24','#275324'],gold=['#fff697','#e6ce37','#bba020','#71601b'],ice=['#e0ffff','#80d9ed','#329bc4','#1e607d'],leafPal=['#b0e44a','#65ac27','#367522','#21491d'],red=['#edaa74','#bf4430','#872b25','#4f2a24'],nutPal=['#f4da92','#d0a349','#9d742c','#624821'],purple=['#f3bee9','#b75ab2','#7c308b','#462250'];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,Number.isFinite(v)?v:0));
function grad(c,x,y,r,p){const a=c.createRadialGradient(x-r*.33,y-r*.4,1,x,y,r);a.addColorStop(0,p[0]);a.addColorStop(.42,p[1]);a.addColorStop(.83,p[2]);a.addColorStop(1,p[3]||p[2]);return a;}
function shape(c,fn,fill,edge='#34421e',w=2.3){c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineJoin='round';c.lineWidth=w;c.stroke();}}
function oval(c,x,y,rx,ry,fill,edge=null,w=1.6,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,T);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function line(c,fn,fill,w=2){c.beginPath();fn(c);c.strokeStyle=fill;c.lineCap='round';c.lineJoin='round';c.lineWidth=w;c.stroke();}
function dotEye(c,x,y,rx=3.6,ry=5.3){oval(c,x,y,rx,ry,'#172b13');oval(c,x-.9,y-1.8,rx*.29,ry*.24,'#fffce0');}
function nutEye(c,x,y,rx,ry){oval(c,x,y,rx,ry,'#fff9d2','#705027',1.3,-.12);oval(c,x+rx*.27,y,rx*.22,ry*.22,'#43311d');}
function leaf(c,x,y,angle,s=1){c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);shape(c,q=>{q.moveTo(0,0);q.bezierCurveTo(2,-15,15,-28,30,-24);q.quadraticCurveTo(45,-20,44,-11);q.quadraticCurveTo(41,-8,38,-10);q.quadraticCurveTo(37,-4,29,-9);q.quadraticCurveTo(17,3,0,0);},grad(c,18,-13,34,leafPal),'#24441d',2.2);line(c,q=>{q.moveTo(3,-1);q.quadraticCurveTo(21,-15,34,-18);},'#32661f',1.6);line(c,q=>{q.moveTo(7,-4);q.quadraticCurveTo(19,-15,27,-16);},'#b1e85d99',1.2);c.restore();}
function roots(c){c.save();c.scale(-1,1);leaf(c,1,-4,-.14,.92);c.restore();leaf(c,2,-4,-.14,.92);leaf(c,0,-5,-1.62,.60);}
function stem(c,x,y){line(c,q=>{q.moveTo(0,-6);q.bezierCurveTo(x*.2,-25,x*.86,y*.78,x,y);},'#254e23',8.2);line(c,q=>{q.moveTo(-1,-6);q.bezierCurveTo(x*.2-2,-25,x*.86-2,y*.78,x-1,y);},'#7db83a',3.2);}
function crystal(c,x,y,a,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);shape(c,q=>{q.moveTo(-8,9);q.lineTo(-11,-11);q.lineTo(-3,-29);q.lineTo(9,-16);q.lineTo(11,1);q.lineTo(3,10);},grad(c,-2,-13,26,ice),'#244e66',1.8);line(c,q=>{q.moveTo(-3,-29);q.lineTo(0,-9);q.lineTo(-8,8);},'#efffff',1.4);c.restore();}
function pea(c,k){const p=k==='gold'?gold:k==='ice'?ice:green;
 if(k==='ice')for(const [x,y,a,s] of [[-26,-20,-.82,1.02],[-33,-7,-1.25,.95],[-31,9,-1.65,.91],[-20,21,-2.1,.84]])crystal(c,x,y,a,s);
 const fill=k==='cherry'?c.createLinearGradient(-37,2,36,-7):grad(c,-7,-6,43,p);
 if(k==='cherry'){fill.addColorStop(0,'#85332a');fill.addColorStop(.22,'#bd502e');fill.addColorStop(.42,'#d5a44b');fill.addColorStop(.62,'#b9e45b');fill.addColorStop(1,'#70ad2f');}
 shape(c,q=>{q.moveTo(-34,4);q.bezierCurveTo(-42,-16,-23,-33,-5,-32);q.bezierCurveTo(15,-35,24,-21,31,-13);q.quadraticCurveTo(35,-10,40,-15);q.lineTo(41,17);q.quadraticCurveTo(34,11,29,17);q.bezierCurveTo(12,32,-26,32,-34,4);},fill,k==='ice'?'#24546a':'#344421',2.6);
 line(c,q=>{q.moveTo(-29,10);q.quadraticCurveTo(-12,30,10,24);},p[3]+'86',1.8);
 oval(c,-14,-21,9,4,p[0]+'ad',null,0,-.27);dotEye(c,4,-12,3.8,5.5);dotEye(c,17,-16,2.6,4);
 oval(c,40,1,9,17,grad(c,40,0,22,p),k==='ice'?'#24546a':'#344421',2.4);oval(c,41,1,5,12,k==='ice'?'#235573':k==='gold'?'#6e5a16':'#34591b','#566035',1);line(c,q=>{q.moveTo(37,-12);q.quadraticCurveTo(32,-4,36,5);},p[0],1.7);
 if(k==='cherry'){leaf(c,-28,-19,-2.72,.49);leaf(c,-24,-22,-1.78,.53);leaf(c,-30,-13,2.38,.46);}else if(k==='gold'){leaf(c,-18,-27,-1.05,.32);leaf(c,-23,-25,-2.8,.25);}
}
function bloom(c){for(let i=0;i<16;i++){const a=i*T/16;c.save();c.rotate(a);shape(c,q=>{q.moveTo(-4,-19);q.bezierCurveTo(-10,-32,-4,-39,2,-36);q.quadraticCurveTo(11,-32,5,-20);},grad(c,0,-28,17,gold),'#76541f',1.5);c.restore();}oval(c,0,0,24,21,grad(c,-3,-6,29,['#e9be72','#c58a41','#a4662f','#73431e']),'#67421f',2.3);for(let i=0;i<31;i++){const a=i*2.399,r=Math.sqrt(i/31)*19;oval(c,Math.cos(a)*r,Math.sin(a)*r*.81,.95,.68,i%3?'#a8703390':'#f4d08a90');}dotEye(c,-7,-4,2.7,4.2);dotEye(c,8,-4,2.7,4.2);line(c,q=>{q.moveTo(-11,8);q.quadraticCurveTo(0,17,11,8);},'#744123',2.3);}
function nutShell(c){shape(c,q=>{q.moveTo(-35,-9);q.quadraticCurveTo(-47,-22,-42,-39);q.bezierCurveTo(-46,-66,-33,-92,-18,-103);q.quadraticCurveTo(-8,-115,4,-106);q.bezierCurveTo(17,-113,26,-100,35,-91);q.quadraticCurveTo(48,-83,38,-66);q.bezierCurveTo(41,-52,43,-31,33,-15);q.quadraticCurveTo(26,3,8,4);q.quadraticCurveTo(-7,10,-18,2);q.quadraticCurveTo(-30,2,-35,-9);},grad(c,-10,-57,75,nutPal),'#59421e',2.8);
 shape(c,q=>{q.moveTo(-19,-104);q.bezierCurveTo(-35,-85,-37,-57,-31,-38);q.quadraticCurveTo(-39,-12,-22,-1);q.quadraticCurveTo(-27,-34,-23,-57);q.quadraticCurveTo(-29,-85,-19,-104);},'#84622798','#725423',1.1);
 for(let i=0;i<54;i++){const a=i*2.399,r=Math.sqrt((i+.5)/54);const x=Math.cos(a)*32*r,y=-53+Math.sin(a)*45*r;const k=1.3+(i%5)*.5;line(c,q=>{q.moveTo(x-k,y);q.quadraticCurveTo(x,y+k*.7,x+k*1.2,y-.5);},'#8a622c94',1.25);line(c,q=>{q.moveTo(x-k*.8,y-1.5);q.lineTo(x+k*.8,y-2);},'#f3d8958c',.9);}
 leaf(c,-34,-73,-2.25,.39);nutEye(c,2,-80,6.5,8.6);nutEye(c,17,-84,5.6,7.5);
 line(c,q=>{q.moveTo(-18,-97);q.quadraticCurveTo(-27,-83,-26,-71);},'#f5e0a5bb',2);}
function nutMuzzle(c){shape(c,q=>{q.moveTo(22,-91);q.quadraticCurveTo(33,-90,43,-98);q.lineTo(46,-62);q.quadraticCurveTo(33,-71,23,-69);},grad(c,29,-79,28,nutPal),'#62461f',2.3);oval(c,45,-80,9,18,grad(c,45,-80,21,nutPal),'#61481f',2.4);oval(c,46,-80,5,13,'#65501f','#8b682b',1.1);line(c,q=>{q.moveTo(42,-94);q.quadraticCurveTo(36,-83,41,-75);},'#f6dfa5',1.4);}
function splitShell(c,n){if(n<1)return;line(c,q=>{q.moveTo(-13,-102);q.lineTo(-4,-90);q.lineTo(-10,-79);q.lineTo(-3,-64);},'#684820',2.9);if(n>1)line(c,q=>{q.moveTo(32,-42);q.lineTo(17,-31);q.lineTo(23,-16);q.lineTo(10,0);},'#684820',3);}
function tooth(c,x,y,up,k=1){shape(c,q=>{q.moveTo(x-2.8*k,y);q.quadraticCurveTo(x,y+up*7*k,x+3*k,y+.2);},'#fff2ca','#6b5b38',.9);}
function chompUpper(c){for(const [x,y,a,s] of [[-32,-19,-.7,.8],[-23,-30,-.5,.9],[-10,-37,-.2,1],[5,-36,.25,.92],[18,-30,.65,.82]]){c.save();c.translate(x,y);c.rotate(a);shape(c,q=>{q.moveTo(-5,6);q.lineTo(-2,-10*s);q.lineTo(6,6);},grad(c,0,-3,15,['#e6f5b5','#a4bf70','#688d45','#426231']),'#35552b',1.4);c.restore();}
 shape(c,q=>{q.moveTo(-39,1);q.bezierCurveTo(-49,-18,-28,-40,-7,-36);q.bezierCurveTo(14,-38,28,-20,36,-10);q.quadraticCurveTo(45,-14,49,-20);q.quadraticCurveTo(56,-12,49,-3);q.bezierCurveTo(31,1,14,10,-8,8);q.quadraticCurveTo(-27,8,-39,1);},grad(c,-15,-16,55,purple),'#46234f',2.5);line(c,q=>{q.moveTo(-36,-5);q.bezierCurveTo(-11,15,23,4,48,-5);},'#367831',8);line(c,q=>{q.moveTo(-35,-7);q.bezierCurveTo(-9,11,25,0,47,-7);},'#98c95a',3);oval(c,-15,-22,9,4,'#f1c5f08e',null,0,-.25);for(let i=0;i<11;i++){const x=-26+i*6.5,y=4-((i-3)/8)**2*8;tooth(c,x,y,1,.85);}dotEye(c,-18,-15,3,4.8);}
function chompLower(c){shape(c,q=>{q.moveTo(-31,3);q.bezierCurveTo(-10,15,12,17,29,7);q.quadraticCurveTo(44,-1,49,0);q.bezierCurveTo(42,25,19,30,-8,25);q.quadraticCurveTo(-30,20,-31,3);},grad(c,-11,11,42,purple),'#47234c',2.5);line(c,q=>{q.moveTo(-28,5);q.bezierCurveTo(-3,19,24,14,48,0);},'#33732e',7);line(c,q=>{q.moveTo(-27,5);q.bezierCurveTo(-3,15,24,10,46,0);},'#8ec44c',2.6);for(let i=0;i<11;i++){const x=-24+i*6.4,y=8+Math.sin(i/10*Math.PI)*6-i*.75;tooth(c,x,y,-1,.81);}}
function puffBody(c){shape(c,q=>{q.moveTo(-20,-24);q.quadraticCurveTo(-23,-2,-7,2);q.quadraticCurveTo(13,5,21,-8);q.lineTo(26,-9);q.lineTo(26,-22);q.lineTo(12,-24);},grad(c,1,-13,29,green),'#315322',2);oval(c,26,-15,5,8,grad(c,26,-15,10,green),'#315322',1.5);oval(c,27,-15,2.7,5,'#2b531b');dotEye(c,9,-14,2.2,3.4);}
function puffCap(c){shape(c,q=>{q.moveTo(-34,-1);q.bezierCurveTo(-35,-25,-7,-40,19,-22);q.bezierCurveTo(42,-9,37,5,11,9);q.bezierCurveTo(-12,13,-35,6,-34,-1);},grad(c,-9,-15,44,green),'#315322',2.6);oval(c,-9,-16,9,4,'#e6fca286',null,0,-.24);leaf(c,-10,-28,-2.72,.27);}
const cache=new Map(),MAX=32,OX=88,OY=124,W=176,H=156,DPR=3;
function layer(c,k,fn){if(typeof document==='undefined'||typeof c.drawImage!=='function'){fn(c);return;}let im=cache.get(k);if(im)cache.delete(k);else{im=document.createElement('canvas');im.width=W*DPR;im.height=H*DPR;const d=im.getContext('2d');if(!d){fn(c);return;}d.scale(DPR,DPR);d.translate(OX,OY);fn(d);if(cache.size>=MAX)cache.delete(cache.keys().next().value);}cache.set(k,im);c.drawImage(im,-OX,-OY,W,H);}
export function r19Pose(p={},time=0,reduced=false,offset=0){const t=(Number.isFinite(p.age)?p.age:time)+offset,attack=clamp((p.attackFx||0)/.24);return {idle:reduced?0:Math.sin(t*2.45),recoil:reduced?0:attack*6,attack:reduced?0:attack,gape:reduced?.12:p.digestTimer>0?.10+.055*Math.sin(t*9):.12+attack*.43,damage:p.maxHp>0?(p.hp/p.maxHp<1/3?2:p.hp/p.maxHp<2/3?1:0):0};}
export function drawR19Plant(c,p,time=0,reduced=false){if(!isR19Art(p?.id))return false;const id=p.id,q=r19Pose(p,time,reduced);c.save();
 if(id==='pea-nut'){layer(c,'nut:'+q.damage,d=>{nutShell(d);splitShell(d,q.damage);});c.save();c.translate(-q.recoil*.65,0);layer(c,'nut-muzzle',nutMuzzle);c.restore();}
 else if(id==='pea-chomper'){layer(c,'chomp-root',d=>{roots(d);stem(d,-4,-55);leaf(d,-6,-33,-2.7,.55);});c.save();c.translate(-5,-58+q.idle*1.4);c.rotate(q.idle*.035);oval(c,5,5,36,15+q.gape*14,'#3b2239','#43263f',2.1);c.save();c.translate(-26,1);c.rotate(-q.gape);c.translate(26,-1);layer(c,'chomp-upper',chompUpper);c.restore();c.save();c.translate(-25,5);c.rotate(q.gape*.67);c.translate(25,-5);layer(c,'chomp-lower',chompLower);c.restore();c.restore();}
 else if(id==='puff-pea'){const n=clamp(Math.trunc(p.stacks)||1,1,3),pos=n===1?[[0,0]]:n===2?[[-23,-10],[23,3]]:[[-23,-16],[23,-15],[0,7]];for(let i=0;i<pos.length;i++){const a=r19Pose(p,time,reduced,i*.38);c.save();c.translate(...pos[i]);if(n>1)c.scale(.71,.71);layer(c,'puff-body',puffBody);c.save();c.translate(-a.recoil*.22,-27+a.idle*.9);c.rotate(a.idle*.022);layer(c,'puff-cap',puffCap);c.restore();c.restore();}}
 else if(id==='solar-pea'){layer(c,'solar-foot',d=>{roots(d);stem(d,-24,-49);stem(d,13,-82);leaf(d,7,-35,-.55,.40);});c.save();c.translate(-24,-49+q.idle*.8);c.rotate(-q.idle*.035);c.scale(.78,.78);layer(c,'bloom',bloom);c.restore();c.save();c.translate(13-q.recoil,-82+q.idle*1.25);c.rotate(q.idle*.035);c.scale(.86*(1+q.attack*.045),.86*(1-q.attack*.04));layer(c,'gold-pea',d=>pea(d,'gold'));c.restore();}
 else{const k=id==='cherry-shooter'?'cherry':'ice';layer(c,'pea-foot',d=>{roots(d);stem(d,-1,-56);});c.save();c.translate(-3-q.recoil,-60+q.idle*1.25);c.rotate(q.idle*.035);c.scale(1+q.attack*.045,1-q.attack*.04);layer(c,k+'-pea',d=>pea(d,k));c.restore();}
 c.restore();return true;}

const WIKI='https://wiki.biligame.com/pvzrh/融合图鉴/主线/豌豆射手';
const notes={'solar-pea':'双枝金炮头与低花盘，缩短连茎','cherry-shooter':'前绿后红、后叶与单炮口','pea-nut':'一体粗糙坚果壳、白眼和金色圆炮口','pea-chomper':'紫绿长颚、背刺及连体牙床','puff-pea':'矮圆绿色菌帽与小炮口、真实密植','ice-pea':'冰蓝炮头及背部冰晶扇','snowpea':'寒冰射手兼容ID'};
export const R19_REFERENCE=Object.freeze(Object.fromEntries(R19_IDS.map(id=>[id,{url:WIKI,note:notes[id]+'；依据社区卡面原创重绘，未完成4.2逐帧及90%相似度验收'}])));
// The actual collision path remains exactly the existing engine path.
// Offset only the visible launch for the first 85px, then converge to it.
export function r19ShotPosition(b){
 const offsets={'solar-pea':[8,-24],'cherry-shooter':[-1,-4],'ice-pea':[-1,-4],snowpea:[-1,-4],'puff-pea':[-11,35]};
 const d=offsets[b.artPlantId];if(!d||b.hostile||b.lob||b.reflectedPea||b.speed<=0||!Number.isFinite(b.originX))return {x:b.x,y:b.y};
 const f=clamp(1-Math.abs(b.x-b.originX)/85);return {x:b.x+d[0]*f,y:b.y+d[1]*f};
}

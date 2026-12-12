import {GUN_PORTS} from './r25-gun.js';
// Original contour studies of the visible BWIKI pea-family cards (not embedded art).
// The observed silhouettes are separated into local organs; timings are approximate.
export const R19_IDS=Object.freeze(['solar-pea','cherry-shooter','pea-nut','pea-chomper','puff-pea','ice-pea','snowpea']);
export const isR19Art=id=>R19_IDS.includes(id)||id==='solar-pea-trio';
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
 else if(id==='solar-pea-trio'){
  // Two independently swaying twin-sun blossoms behind one golden pea head.
  // Reuse the actual twin sunflower organ and the solar-pea muzzle.
  layer(c,'r72-trio-root',d=>{roots(d);stem(d,-29,-67);stem(d,21,-91);stem(d,13,-42);leaf(d,-15,-29,-2.84,.54);leaf(d,18,-24,-.35,.51);});
  for(const [x,y,phase,k] of [[-29,-67,0,.70],[21,-91,.63,.75]]){
   const bob=reduced?0:Math.sin((p.age??time)*2.3+phase);c.save();c.translate(x,y+bob*1.6);c.rotate(bob*.044);c.scale(k,k);layer(c,'r20-twin-bloom',twinBloom);c.restore();
  }
  c.save();c.translate(13-q.recoil,-42+q.idle*1.1);c.rotate(q.idle*.035);c.scale(.86*(1+q.attack*.045),.86*(1-q.attack*.04));layer(c,'gold-pea',d=>pea(d,'gold'));c.restore();
 }
 else if(id==='solar-pea'){layer(c,'solar-foot',d=>{roots(d);stem(d,-24,-49);stem(d,13,-82);leaf(d,7,-35,-.55,.40);});c.save();c.translate(-24,-49+q.idle*.8);c.rotate(-q.idle*.035);c.scale(.78,.78);layer(c,'bloom',bloom);c.restore();c.save();c.translate(13-q.recoil,-82+q.idle*1.25);c.rotate(q.idle*.035);c.scale(.86*(1+q.attack*.045),.86*(1-q.attack*.04));layer(c,'gold-pea',d=>pea(d,'gold'));c.restore();}
 else{const k=id==='cherry-shooter'?'cherry':'ice';layer(c,'pea-foot',d=>{roots(d);stem(d,-1,-56);});c.save();c.translate(-3-q.recoil,-60+q.idle*1.25);c.rotate(q.idle*.035);c.scale(1+q.attack*.045,1-q.attack*.04);layer(c,k+'-pea',d=>pea(d,k));c.restore();}
 c.restore();return true;}

const WIKI='https://wiki.biligame.com/pvzrh/融合图鉴/主线/豌豆射手';
const notes={'solar-pea':'双枝金炮头与低花盘，缩短连茎','cherry-shooter':'前绿后红、后叶与单炮口','pea-nut':'一体粗糙坚果壳、白眼和金色圆炮口','pea-chomper':'紫绿长颚、背刺及连体牙床','puff-pea':'矮圆绿色菌帽与小炮口、真实密植','ice-pea':'冰蓝炮头及背部冰晶扇','snowpea':'寒冰射手兼容ID'};
export const R19_REFERENCE=Object.freeze(Object.fromEntries(R19_IDS.map(id=>[id,{url:WIKI,note:notes[id]+'；依据社区卡面原创重绘，未完成4.2逐帧及90%相似度验收'}])));
// The actual collision path remains exactly the existing engine path.
// Offset only the visible launch for the first 85px, then converge to it.
export function r19ShotPosition(b){
 const offsets={'solar-pea-trio':[8,12],'solar-pea':[8,-24],'cherry-shooter':[-1,-4],'ice-pea':[-1,-4],snowpea:[-1,-4],'puff-pea':[-11,35]};
 const d=Number.isFinite(b.visualLaunchX)&&Number.isFinite(b.visualLaunchY)?[b.visualLaunchX,b.visualLaunchY]:offsets[b.artPlantId];if(!d||b.hostile||b.lob||b.reflectedPea||b.speed<=0||!Number.isFinite(b.originX))return {x:b.x,y:b.y};
 const f=clamp(1-Math.abs(b.x-b.originX)/85);return {x:b.x+d[0]*f,y:b.y+d[1]*f};
}

// R20: original organ layers, guided by visible older gameplay/card silhouettes.
// The two gun plants deliberately share firing cadence, not identical colouring.
export const R20_IDS=Object.freeze(['twin-sun','gatling-pea','doom-gatling','pea-nut','solar-nut']);
export const isR20Art=id=>R20_IDS.includes(id)||['travel-solar-emperor','travel-gatling-puff','travel-frost-gatling','twin-base','hypno-emperor','travel-calamity','travel-ash-three','travel-phoenix','travel-ice-rock','travel-fire-rock','travel-steel-rock','travel-magic-cattail','travel-cat-squash'].includes(id);
const gunMetal=['#f5e9c7','#a1a9a0','#687775','#354345'];
const darkMetal=['#b4a1a4','#74646b','#443b43','#29262c'];
const gunDark=['#a8b0aa','#6f756e','#474e45','#30372d'];
const solarShell=['#fff59b','#f2cf24','#bb8e0f','#8d6313'];
export function r20BurstPose(p={},reduced=false){const kick=reduced?0:clamp((p.attackFx||0)/.09);return {kick,barrel:((Math.max(1,p.shotsFired||1)-1)%4)};}
function twinBloom(c){for(let i=0;i<14;i++){c.save();c.rotate(i*T/14);shape(c,q=>{q.moveTo(-7,-19);q.bezierCurveTo(-15,-31,-7,-42,0,-41);q.bezierCurveTo(11,-39,13,-30,7,-19);},grad(c,-2,-31,17,gold),'#68491c',2);line(c,q=>{q.moveTo(-4,-34);q.quadraticCurveTo(1,-39,5,-33);},'#fff0a4',1.5);c.restore();}
 oval(c,0,0,28,24,grad(c,-6,-8,34,['#ffc96b','#d58d37','#ad6525','#78451c']),'#67411d',2.5);
 for(let i=0;i<45;i++){const a=i*2.399,r=Math.sqrt((i+.5)/45);oval(c,Math.cos(a)*23*r,Math.sin(a)*19*r,1.15,.7,i%3?'#9e5b2675':'#ffdc987f',null,0,-.35);}
 for(const x of [-10,10]){oval(c,x,-4,3.8,6.5,'#452618');oval(c,x-1.1,-6.4,1.35,1.8,'#fff8cf');}line(c,q=>{q.moveTo(-14,8);q.quadraticCurveTo(0,19,15,7);},'#62351c',2.6);line(c,q=>{q.moveTo(-14,6);q.lineTo(-15,10);q.moveTo(15,5);q.lineTo(16,9);},'#62351c',1.4);}
function revisedNut(c,solar){const pal=solar?solarShell:nutPal;
 if(solar){for(let i=0;i<15;i++){const a=i*T/15;c.save();c.translate(-5,-54);c.scale(1,.99);c.rotate(a);shape(c,q=>{q.moveTo(-7,-28);q.bezierCurveTo(-16,-46,-9,-64,-2,-65);q.bezierCurveTo(11,-67,16,-48,9,-29);},grad(c,-3,-47,27,solarShell),'#745119',2.5);line(c,q=>{q.moveTo(-3,-34);q.quadraticCurveTo(-7,-47,-3,-57);},'#a97619',1.8);c.restore();}}
 shape(c,q=>{q.moveTo(-38,-8);q.bezierCurveTo(-51,-26,-49,-60,-32,-88);q.quadraticCurveTo(-22,-109,-7,-108);q.quadraticCurveTo(1,-112,9,-106);q.bezierCurveTo(28,-104,43,-79,44,-55);q.quadraticCurveTo(49,-37,38,-20);q.bezierCurveTo(32,-1,11,7,-7,5);q.quadraticCurveTo(-27,6,-38,-8);},grad(c,-13,-65,75,pal),'#62451e',3);
 shape(c,q=>{q.moveTo(-27,-94);q.bezierCurveTo(-49,-65,-47,-27,-34,-11);q.quadraticCurveTo(-23,3,-13,2);q.bezierCurveTo(-30,-16,-28,-39,-26,-52);q.quadraticCurveTo(-35,-72,-27,-94);},pal[2]+'ab','#795421',1.3);
 for(let i=0;i<60;i++){const a=i*2.399,r=Math.sqrt((i+.5)/60),x=Math.cos(a)*33*r,y=-51+Math.sin(a)*43*r,k=1.6+(i%5)*.5;line(c,q=>{q.moveTo(x-k,y);q.quadraticCurveTo(x,y+k*.8,x+k*1.3,y-.7);},pal[3]+'73',1.6);line(c,q=>{q.moveTo(x-k*.7,y-1.5);q.lineTo(x+k*.8,y-2);},pal[0]+'92',1.2);}
 if(!solar){leaf(c,-34,-75,-2.44,.38);nutEye(c,-1,-81,8.2,10);nutEye(c,16,-85,6.5,8.1);}else{nutEye(c,-13,-68,12.5,15);nutEye(c,15,-70,12,14);line(c,q=>{q.moveTo(-6,-48);q.quadraticCurveTo(0,-44,7,-48);},'#75501f',2.1);line(c,q=>{q.moveTo(-25,-89);q.quadraticCurveTo(-21,-96,-16,-96);},'#9b711d',2);}
}
function gunRoot(c,doom){
 const p=doom?['#c5b9b9','#969093','#625b63','#3b333d']:['#c5f27d','#67c34a','#318638','#20572b'];
 const stemPal=doom?['#b9a4ad','#8b747d','#574452','#362b38']:['#a8d966','#70b943','#3c8431','#245b24'];
 shape(c,q=>{q.moveTo(-9,-5);q.bezierCurveTo(-8,-19,-12,-37,-14,-60);q.lineTo(0,-64);q.bezierCurveTo(3,-41,6,-18,9,-5);},grad(c,-8,-33,35,stemPal),p[3],2.7);
 line(c,q=>{q.moveTo(-6,-9);q.quadraticCurveTo(-10,-29,-10,-53);},stemPal[0],2);
 for(const side of [-1,1]){c.save();c.scale(side,1);shape(c,q=>{q.moveTo(0,-6);q.bezierCurveTo(8,-26,36,-32,43,-13);q.bezierCurveTo(50,0,36,12,29,10);q.quadraticCurveTo(31,-3,20,2);q.bezierCurveTo(7,17,2,6,0,-6);},grad(c,17,-13,40,p),p[3],2.9);line(c,q=>{q.moveTo(3,-5);q.quadraticCurveTo(19,-19,33,-16);},p[2],1.8);line(c,q=>{q.moveTo(14,-15);q.quadraticCurveTo(21,-23,31,-19);},p[0]+'96',1.6);c.restore();}
}
function gunFace(c,doom){
 const p=doom?['#aa9ea4','#71676d','#51454e','#322b33']:['#e0fa88','#a7d94c','#71aa2e','#3e7627'];
 const h=doom?['#aaa1a5','#71666c','#4c434b','#302b32']:['#8c9385','#666d60','#4f554b','#343b35'];
 const edge=doom?'#29232c':'#273426';
 // A continuous broad cheek and elongated organic collar, rather than a small head carrying a detached gun.
 shape(c,q=>{q.moveTo(-43,-6);q.bezierCurveTo(-43,-27,-20,-39,2,-29);q.bezierCurveTo(18,-23,18,-12,35,-18);q.lineTo(37,20);q.bezierCurveTo(20,14,11,34,-10,32);q.bezierCurveTo(-29,31,-44,12,-43,-6);},grad(c,-7,-13,57,p),edge,3);
 shape(c,q=>{q.moveTo(-41,11);q.bezierCurveTo(-31,27,-14,33,1,27);q.lineTo(-10,17);q.quadraticCurveTo(-32,23,-41,11);},p[2]+'b0',null);
 
 for(const [x,y] of [[-12,8],[8,-2]]){shape(c,q=>{q.moveTo(x-5,y-3);q.lineTo(x+2,y-9);q.lineTo(x+8,y-3);q.lineTo(x+1,y+4);},doom?'#30262e':'#395629',null);}
 // Broad rounded helmet descends behind the cheek; bill is an asymmetric thin lip.
 shape(c,q=>{q.moveTo(-48,5);q.bezierCurveTo(-57,-11,-59,-39,-40,-53);q.bezierCurveTo(-18,-73,17,-66,33,-42);q.quadraticCurveTo(43,-45,47,-35);q.quadraticCurveTo(50,-29,37,-27);q.bezierCurveTo(15,-23,1,-13,-10,-2);q.quadraticCurveTo(-24,18,-48,5);},grad(c,-27,-40,66,h),edge,3.4);
 shape(c,q=>{q.moveTo(-49,-12);q.bezierCurveTo(-47,-25,-34,-37,-22,-31);q.bezierCurveTo(-12,-25,-23,-7,-35,0);q.quadraticCurveTo(-47,7,-49,-12);},grad(c,-34,-20,27,[h[0],h[1],h[2],h[2]]),h[2],1.4);
 line(c,q=>{q.moveTo(-47,2);q.bezierCurveTo(-23,13,-17,-9,0,-17);q.quadraticCurveTo(25,-31,42,-31);},h[3],3.6);
 line(c,q=>{q.moveTo(-42,-48);q.quadraticCurveTo(-17,-68,8,-54);},h[0]+'bb',2.4);
 oval(c,-37,-34,6.8,3.2,'#ffffff36',null,0,-.7);
 if(doom){line(c,q=>{q.moveTo(-37,-55);q.lineTo(-26,-42);q.lineTo(-32,-28);q.lineTo(-17,-22);q.moveTo(-26,-42);q.lineTo(-8,-44);q.lineTo(1,-61);q.moveTo(-8,-44);q.lineTo(4,-34);q.lineTo(19,-36);q.lineTo(27,-43);},'#302630',2.6);line(c,q=>{q.moveTo(-25,-40);q.lineTo(-29,-29);q.lineTo(-16,-24);q.moveTo(5,-33);q.lineTo(18,-35);},'#c88c906b',1.2);}
 // Eyes must remain visible below the helmet lip.
 oval(c,-8,2,6.2,8.7,doom?'#201c23':'#23371d',null,0,-.24);oval(c,8,-8,5,7,doom?'#201c23':'#23371d',null,0,-.19);
 if(doom){for(const [x,y] of [[-8,2],[8,-8]]){oval(c,x+1,y+.8,3.8,5.2,'#cf4042');oval(c,x,y-1.4,1.6,2,'#ffb6a6');}}else{oval(c,-10,-1,2.3,2.7,'#faffd4');oval(c,7,-10,1.7,2,'#faffd4');}
 // Strap wraps under the cheek and ends in a highlighted square buckle.
 line(c,q=>{q.moveTo(-31,5);q.lineTo(-19,22);q.lineTo(-13,34);q.lineTo(3,29);},edge,10);
 line(c,q=>{q.moveTo(-31,5);q.lineTo(-19,22);q.lineTo(-13,34);},h[1],5);
 c.save();c.translate(-23,17);c.rotate(-.65);c.fillStyle='#d9dcd1';c.fillRect(-6,-5,12,10);c.fillStyle=edge;c.fillRect(-3.6,-2.6,7.2,5.2);c.restore();
}
function gunMuzzle(c,doom){
 const p=doom?['#beaba9','#8b6a6b','#5a464d','#302731']:['#f7f5e4','#bec8be','#89958b','#3f5047'];
 const rim=doom?['#b3a1a0','#8e7475','#59464b','#392e39']:['#e5fa9a','#acd95a','#7baa39','#3b6d2b'];
 const edge=doom?'#30242d':'#2d3d29';
 // One flared, oval organic muzzle with a recessed four-port receiver.
 shape(c,q=>{q.moveTo(15,-17);q.quadraticCurveTo(29,-21,35,-32);q.bezierCurveTo(47,-33,52,-21,51,0);q.bezierCurveTo(53,23,46,34,34,30);q.quadraticCurveTo(26,21,15,20);},grad(c,33,-9,35,rim),edge,3);
 oval(c,38,0,13,27,grad(c,33,-8,33,rim),edge,2.5);
 oval(c,42,0,9,21,doom?'#35272f':'#355027',edge,1.6);
 // Back-to-front depth order: four closely packed cylinders, not four scattered rods.
 for(const i of [0,3,2,1]){const [x,y]=GUN_PORTS[i],back=38+(i===2?1:-4),rad=7.2;shape(c,q=>{q.moveTo(back,y-rad);q.lineTo(x,y-rad);q.quadraticCurveTo(x+5,y,x,y+rad);q.lineTo(back,y+rad);q.quadraticCurveTo(back-3,y,back,y-rad);},grad(c,back+4,y-8,25,p),edge,2);line(c,q=>{q.moveTo(back+2,y-rad+2);q.lineTo(x-1,y-rad+2);},p[0],1.4);oval(c,x,y,6.4,rad,grad(c,x-1,y-2,10,p),edge,2);oval(c,x+.6,y,4.25,5.05,doom?'#21161e':'#172922',doom?'#a45351':'#77887a',.8);}
 line(c,q=>{q.moveTo(32,-26);q.quadraticCurveTo(25,-9,29,9);},rim[0],2.3);
}
// Original cached local organs, provisional silhouettes pending actual 4.2 frame comparison.
function travelMushroomBody(c,doom){const pal=doom?darkMetal:['#f9d6e7','#d49dbf','#8b568e','#5a386e'];
 shape(c,q=>{q.moveTo(-30,-5);q.bezierCurveTo(-33,-20,-19,-25,-20,-50);q.lineTo(24,-50);q.bezierCurveTo(23,-22,37,-16,31,-5);q.quadraticCurveTo(2,10,-30,-5);},grad(c,-5,-27,39,pal),'#442a4b',2.6);
 oval(c,-17,-4,12,5,pal[1],'#52334c');oval(c,18,-4,12,5,pal[1],'#52334c');
 for(const x of [-10,10]){oval(c,x,-30,6,9,'#fff0dd','#613451');oval(c,x,-30,3,5,doom?'#dc4948':'#6937a4');oval(c,x-1,-33,1,1.5,'#fff');}
 line(c,q=>{q.moveTo(-5,-17);q.quadraticCurveTo(0,-12,6,-18);},'#59324d',1.8);
}
function travelMushroomCap(c,doom){const pal=doom?['#d3b7cd','#90617e','#50364e','#2c2231']:['#eec1fc','#bd71df','#8654bd','#513374'];
 shape(c,q=>{q.moveTo(-44,11);q.bezierCurveTo(-50,-8,-33,-34,-20,-32);q.lineTo(-26,-54);q.quadraticCurveTo(-8,-53,-4,-34);q.quadraticCurveTo(7,-36,12,-33);q.lineTo(30,-51);q.lineTo(34,-26);q.bezierCurveTo(49,-17,53,2,43,13);q.quadraticCurveTo(0,27,-44,11);},grad(c,-11,-22,60,pal),'#3f2847',3);
 oval(c,0,10,42,10,grad(c,0,7,43,doom?darkMetal:purple),'#4c2f61',2);
 for(const [x,y,rx,ry] of [[-23,-11,9,6],[-4,-24,12,7],[22,-9,8,5]]){oval(c,x,y,rx,ry,doom?'#ba7e958f':'#f9d7eea0','#713c86',1);}
 for(const x of [-20,0,20])line(c,q=>{q.moveTo(x,9);q.lineTo(x*.8,16);},'#6b3d78',1.4);
}
function phoenixHead(c,ash){const pal=ash?darkMetal:['#fff4a3','#f5b23d','#c64b2d','#7e2b27'];
 shape(c,q=>{q.moveTo(-27,17);q.bezierCurveTo(-43,0,-39,-17,-26,-28);q.quadraticCurveTo(-30,-12,-12,-18);q.lineTo(-5,-41);q.quadraticCurveTo(2,-26,15,-25);q.lineTo(31,-34);q.quadraticCurveTo(27,-19,31,-12);q.quadraticCurveTo(46,-2,35,18);q.quadraticCurveTo(8,30,-27,17);},grad(c,-9,-9,43,pal),'#65392f',2.6);
 dotEye(c,5,-7,4,6);oval(c,32,4,11,15,grad(c,29,0,18,pal),'#65392f',2.2);oval(c,35,4,5,9,'#43262b');
 line(c,q=>{q.moveTo(-15,-12);q.quadraticCurveTo(-24,0,-15,14);},pal[0]+'a0',2);
}
export function drawR20Plant(c,p,time=0,reduced=false){if(!isR20Art(p?.id))return false;const q=r19Pose(p,time,reduced);c.save();
 if(['travel-ice-rock','travel-fire-rock','travel-steel-rock'].includes(p.id)){
  const k=p.id,iceRock=k==='travel-ice-rock',steel=k==='travel-steel-rock',pal=steel?['#ddd2ff','#886eae','#514371','#2e2540']:iceRock?ice:['#ffe7a7','#e78b42','#9c3d32','#4c2b2b'];
  layer(c,'r25-rock:'+k,d=>{shape(d,a=>{a.moveTo(-54,-5);a.quadraticCurveTo(-60,-21,-34,-24);a.lineTo(36,-25);a.quadraticCurveTo(56,-19,54,-5);a.quadraticCurveTo(3,8,-54,-5);},grad(d,-8,-13,58,pal),pal[3],2.8);for(const [x,y,h] of [[-42,-13,29],[-23,-23,37],[1,-15,39],[23,-23,36],[44,-12,27]]){shape(d,a=>{a.moveTo(x-12,y+3);a.lineTo(x-5,y-h);a.lineTo(x+5,y-h+4);a.lineTo(x+13,y+3);},grad(d,x-4,y-h*.5,h,pal),pal[3],2.3);line(d,a=>{a.moveTo(x-5,y-h+2);a.lineTo(x+1,y-3);},pal[0],1.4);}if(steel){oval(d,-10,-8,7,4,'#1d172c');oval(d,11,-8,7,4,'#1d172c');}});
 }else if(p.id==='travel-magic-cattail'||p.id==='travel-cat-squash'){
  const squash=p.id==='travel-cat-squash',pal=squash?green:['#ffdfed','#d993c5','#a75b9c','#603b67'];
  layer(c,'r25-cat-root:'+squash,d=>{if(!squash){roots(d);stem(d,-3,-38);}shape(d,a=>{a.moveTo(-37,-2);a.bezierCurveTo(-46,-21,-36,-51,-17,-60);a.lineTo(16,-60);a.bezierCurveTo(43,-44,43,-12,31,-2);a.quadraticCurveTo(0,10,-37,-2);},grad(d,-10,-36,52,pal),pal[3],2.6);});
  c.save();c.translate(q.idle*1.3,-49);layer(c,'r25-cat-head:'+squash,d=>{shape(d,a=>{a.moveTo(-34,-8);a.lineTo(-31,-43);a.lineTo(-10,-25);a.quadraticCurveTo(1,-30,13,-25);a.lineTo(32,-43);a.lineTo(34,-9);a.bezierCurveTo(47,17,17,30,-11,24);a.quadraticCurveTo(-39,20,-34,-8);},grad(d,-8,-10,47,pal),pal[3],2.6);for(const x of [-12,12])dotEye(d,x,0,4,5.4);oval(d,0,10,4,2.8,'#633b58');line(d,a=>{a.moveTo(-10,14);a.quadraticCurveTo(-4,21,0,14);a.quadraticCurveTo(6,20,10,13);},pal[3],1.8);if(!squash){shape(d,a=>{a.moveTo(-38,-26);a.lineTo(-12,-33);a.lineTo(-3,-60);a.lineTo(14,-32);a.lineTo(39,-26);a.quadraticCurveTo(0,-15,-38,-26);},grad(d,-9,-39,47,purple),'#523560',2.5);oval(d,0,-30,6,6,'#f4cb5c');}});c.restore();
 }else if(p.id==='hypno-emperor'||p.id==='travel-calamity'){const doom=p.id==='travel-calamity';layer(c,'r22-mush-body:'+doom,d=>travelMushroomBody(d,doom));c.save();c.translate(q.idle*1.5,-58+q.idle);c.rotate(q.idle*.035);layer(c,'r22-mush-cap:'+doom,d=>travelMushroomCap(d,doom));c.restore();}
 else if(p.id==='travel-phoenix'||p.id==='travel-ash-three'){const ash=p.id==='travel-ash-three';layer(c,'r22-phoenix-roots',d=>{roots(d);stem(d,-22,-47);stem(d,5,-79);stem(d,21,-41);});for(const [x,y,k] of [[-25,-49,.66],[5,-81,.86],[22,-40,.68]]){c.save();c.translate(x-q.recoil*.65,y+q.idle*1.2);c.scale(k,k);layer(c,'r22-phoenix-head:'+ash,d=>phoenixHead(d,ash));c.restore();}}
 else if(p.id==='travel-solar-emperor'){layer(c,'r21-emperor:'+q.damage,d=>{revisedNut(d,true);splitShell(d,q.damage);});c.save();c.translate(-27,-91+q.idle*1.3);c.scale(.48,.48);layer(c,'r20-twin-bloom',twinBloom);c.restore();c.save();c.translate(24,-101-q.idle*1.3);c.scale(.42,.42);layer(c,'r20-twin-bloom',twinBloom);c.restore();if(p.emperorCharge>0){oval(c,0,-20,22,11,'#fff7b98e');} }
 else if(p.id==='travel-gatling-puff'||p.id==='travel-frost-gatling'){const icy=p.id==='travel-frost-gatling',n=Math.min(3,p.stacks||1),pos=n===1?[[0,0]]:n===2?[[-23,-7],[23,3]]:[[-22,-15],[22,-15],[0,6]],b=r20BurstPose(p,reduced);for(const [x,y] of pos){c.save();c.translate(x,y);if(n>1)c.scale(.68,.68);layer(c,'r21-puff-base',puffBody);c.translate(-b.kick*2,-28);layer(c,'r21-puff-head:'+icy,d=>{puffCap(d);if(icy)for(let i=0;i<5;i++)crystal(d,-22+i*10,-16,-.5+i*.24,.53);for(const [xx,yy] of [[12,-6],[18,4],[12,14],[23,4]]){oval(d,xx+11,yy,9,5,grad(d,xx+9,yy-2,13,icy?ice:green),'#344f36',1.5);oval(d,xx+18,yy,3,4,icy?'#235573':'#34591b','#344f36',1);}});c.restore();}}
 else if(p.id==='twin-sun'||p.id==='twin-base'){layer(c,'r20-twin-root',d=>{roots(d);stem(d,-25,-62);stem(d,25,-78);leaf(d,-16,-33,-2.84,.54);leaf(d,18,-39,-.35,.51);});for(const [x,y,a,s] of [[-25,-62,0,.79],[25,-78,.63,.87]]){const bob=reduced?0:Math.sin((p.age??time)*2.3+a);c.save();c.translate(x,y+bob*1.7);c.rotate(bob*.044);c.scale(s,s);layer(c,'r20-twin-bloom',twinBloom);c.restore();}}
 else if(p.id==='pea-nut'||p.id==='solar-nut'){const solar=p.id==='solar-nut';layer(c,'r20-nut:'+solar+':'+q.damage,d=>{revisedNut(d,solar);splitShell(d,q.damage);});if(!solar){c.save();c.translate(-q.recoil*.6,0);layer(c,'r20-nut-gun',nutMuzzle);c.restore();}}
 else{const doom=p.id==='doom-gatling',b=r20BurstPose(p,reduced);layer(c,'r25-gun-root:'+doom,d=>gunRoot(d,doom));c.save();c.translate(-7,-58+q.idle*1.2);c.rotate(q.idle*.025);layer(c,'r25-gun-head:'+doom,d=>gunFace(d,doom));c.translate(-b.kick*3,0);layer(c,'r25-gun-muzzle:'+doom,d=>gunMuzzle(d,doom));if(b.kick>.65){const [x,y]=GUN_PORTS[b.barrel];oval(c,x,y,3,3,doom?'#e87864aa':'#e1f69baa');}c.restore();}
 c.restore();return true;}
export const R20_REFERENCE=Object.freeze(Object.fromEntries(R20_IDS.map((id,i)=>[id,{url:'https://wiki.biligame.com/pvzrh/'+['双子向日葵','机枪射手','毁灭菇机枪射手','坚果射手','阳光坚果'][i],note:'R20 原创器官细化；依据公开参考图与角色图鉴，4.2逐帧与90%相似度未验收'}])));

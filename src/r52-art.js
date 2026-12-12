import {r74ArtKit as R76Kit} from './r74-base-art.js';
// The XC original follows the user's accepted concept: smooth red upright
// walnut, three leaves slightly left of the crown, no shell cracks/base leaves.
// The three official subtypes use original vector approximations pending 4.2
// high-resolution reference verification.
import {XC_NUT,R52_SUBTYPES} from './r52-data.js';
import {r19ShotPosition} from './plant-art-r19.js';
export const R52_IDS=Object.freeze([XC_NUT,'blastlight-nut-shooter',...R52_SUBTYPES.map(p=>p.id)]);
export const isR52Art=id=>R52_IDS.includes(id);
const T=Math.PI*2,red=['#ff7272','#ee1019','#c50610','#850008'],green=['#d7f968','#96c533','#4f7a13','#254506'],ice=['#e4ffff','#90dbff','#528fc6','#294b91'],black=['#b7a8c6','#655873','#372d43','#211b2b'],fire=['#fff1ac','#ffac3b','#e44819','#9d2517'];
const limit=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v||0));
function grad(c,x,y,r,p){const g=c.createRadialGradient(x-r*.27,y-r*.36,1,x,y,Math.max(2,r));p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g;}
function shape(c,fn,f,e='#44251c',w=2.2){c.beginPath();fn(c);c.closePath();c.fillStyle=f;c.fill();if(e){c.strokeStyle=e;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,f,e=null,w=1.6){c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,T);c.fillStyle=f;c.fill();if(e){c.strokeStyle=e;c.lineWidth=w;c.stroke();}}
function line(c,pts,color,w=2){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.stroke();}
function leaf(c,x,y,a,l,w,p=green){c.save();c.translate(x,y);c.rotate(a);shape(c,q=>{q.moveTo(0,0);q.bezierCurveTo(l*.18,-w,l*.58,-w*1.1,l,-w*.08);q.bezierCurveTo(l*.72,w*.72,l*.18,w*.45,0,0);},grad(c,l*.35,-w*.2,l,p),p[3]);line(c,[[1,0],[l*.48,-w*.05],[l*.87,-w*.06]],p[2],1.3);c.restore();}
function eye(c,x,y,rx,ry,blink=false){oval(c,x,y,rx,blink?1.5:ry,'#fff7df','#590b09',1.9);if(!blink){oval(c,x+rx*.36,y-ry*.1,rx*.36,ry*.49,'#411714');oval(c,x+rx*.25,y-ry*.33,rx*.15,ry*.15,'#fff');}}
function crown(c,x,y,s=1,wave=0){c.save();c.translate(x,y);c.scale(s,s);leaf(c,0,0,-2.88+wave,32,12);leaf(c,0,-2,-1.91+wave*.7,28,11);leaf(c,1,0,-.5+wave,26,11);c.restore();}
function sunflowerCrown(c,x,y,wave){c.save();c.translate(x,y);const pal=['#fff9a0','#ffdb3c','#edaa19','#9e6416'];for(const a of [-2.88,-1.91,-.5]){c.save();c.rotate(a+wave);shape(c,q=>{q.moveTo(-3,-5);q.bezierCurveTo(7,-17,26,-15,34,-4);q.quadraticCurveTo(39,1,33,6);q.bezierCurveTo(21,15,5,13,-3,5);},grad(c,19,-4,23,pal),'#a86b17',2.3);line(c,[[3,0],[17,-3],[28,-3]],'#fff3a3',1.5);c.restore();}c.restore();}
function shooter(c,p,t,reduced){const a=limit(p.attackFx/.24),wave=reduced?0:Math.sin((p.age??t)*2.4)*.035;const blink=!reduced&&(p.age??t)%5.8>5.65;
 // Body remains a smooth, medium-height rounded nut; no extra leaves below.
 shape(c,q=>{q.moveTo(-32,-4);q.bezierCurveTo(-41,-20,-36,-66,-23,-86);q.bezierCurveTo(-10,-104,12,-104,26,-86);q.bezierCurveTo(40,-67,40,-21,30,-7);q.bezierCurveTo(17,10,-18,10,-32,-4);},grad(c,-12,-58,82,red),'#620607',3);
 c.save();c.translate(-20,-74);c.rotate(.5);oval(c,0,0,5,12,'#ffb3aeaa');c.restore();oval(c,-25,-59,2.7,4,'#ffb3ae88');
 if(p.id==='blastlight-nut-shooter')sunflowerCrown(c,-7,-95,wave);else crown(c,-7,-95,.97,wave);
 eye(c,4,-70,10,14,blink);eye(c,23,-76,7.8,11.5,blink);
 c.save();c.translate(23-3*a,-62);c.scale(1+.06*a,1+.12*a);shape(c,q=>{q.moveTo(-9,-9);q.bezierCurveTo(-1,-14,10,-13,19,-16);q.lineTo(19,17);q.bezierCurveTo(4,16,-7,12,-9,7);},grad(c,4,-5,29,red),'#760b0a',2.5);oval(c,18,0,10,18,grad(c,15,-6,24,red),'#650607',2.7);oval(c,20,0,6.3,12.4,'#580605');oval(c,14,-10,2,4,'#ff9a9a');c.restore();
}
function squash(c,p,t){const a=limit(p.squashWindup/.55),dy=-9*a;c.translate(5*a,dy);shape(c,q=>{q.moveTo(-44,-5);q.bezierCurveTo(-48,-28,-32,-47,-18,-48);q.bezierCurveTo(-15,-79,18,-83,34,-57);q.bezierCurveTo(48,-41,49,-13,34,-3);q.quadraticCurveTo(0,15,-44,-5);},grad(c,-9,-35,68,black),'#2a2135',3);for(const [x,y,angle] of [[-14,-60,-.5],[0,-72,0],[15,-64,.55]]){c.save();c.translate(x,y);c.rotate(angle);shape(c,q=>{q.moveTo(-7,6);q.lineTo(-8,-7);q.lineTo(0,-19);q.lineTo(9,-8);q.lineTo(7,7);},grad(c,0,-8,23,black),'#332640',1.7);line(c,[[0,-17],[-3,0],[0,5]],'#ba9bd6',1.3);c.restore();}leaf(c,-4,-70,-1.4,16,7,black);for(const [x,y,d] of [[-30,-26,-1],[28,-29,1],[-16,-58,-1]]){shape(c,q=>{q.moveTo(x-7,y+8);q.lineTo(x+d*7,y-12);q.lineTo(x+9,y+3);q.lineTo(x+3,y+10);},grad(c,x,y,20,black),'#322840',1.5);line(c,[[x-3,y+4],[x+d*4,y-6]],'#d4b6ed',1.4);}eye(c,-2,-39,9,12);eye(c,20,-39,8,11);line(c,[[-12,-52],[7,-42]],'#302337',4);line(c,[[14,-43],[28,-53]],'#302337',4);line(c,[[-5,-18],[11,-23],[25,-19]],'#221d28',3);const e=limit((7-(p.age||0)*.25)/7);if(a>.05){c.save();c.globalAlpha*=a;oval(c,0,5,47+12*a,8+3*a,'#9e69d140','#d7b3fa',1.8);c.restore();}for(const [x,y] of [[-27,-28],[-18,-8],[26,-9]])oval(c,x,y,3+e*2,3+e*2,'#c396f1'+(e>.5?'ff':'88'));}
function emperor(c,p,t){const a=limit(p.attackFx/.24),heat=(p.emperorCharge||0);for(const [x,y,rx,ry] of [[-15,-23,31,29],[14,-57,33,36]]){oval(c,x,y,rx,ry,grad(c,x-9,y-12,ry+9,red),'#742018',2.8);eye(c,x-7,y-3,8,11);eye(c,x+12,y-7,7,10);line(c,[[x-3,y+14],[x+8,y+10]],'#7e140d',2.4);}crown(c,7,-91,.84,Math.sin(t*2)*.04);for(const [x,y] of [[-31,-47],[27,-75],[-3,-11]]){c.save();c.translate(x,y);c.rotate((x<0?-1:1)*(.14+Math.min(heat,5)*.035));shape(c,q=>{q.moveTo(-8,5);q.quadraticCurveTo(-12,-7,0,-18);q.quadraticCurveTo(12,-7,8,5);q.quadraticCurveTo(0,12,-8,5);},grad(c,0,-4,22,fire),'#91351c',1.7);line(c,[[0,-15],[0,5]],'#ffdb8a',1.5);c.restore();}for(const [x,y] of [[-33,-28],[29,-39],[-4,-74]]){shape(c,q=>{q.moveTo(x-5,y+7);q.quadraticCurveTo(x-10,y-6,x+1,y-15);q.quadraticCurveTo(x+11,y-3,x+5,y+7);},grad(c,x,y,21,fire),'#a83720',1.6);line(c,[[x,y+3],[x+1,y-8]],'#fff1ac',1.5);}for(let i=0;i<5;i++){const x=-34+i*16,h=20+5*Math.sin(t*6+i)+3*a+Math.min(heat,5)*2;shape(c,q=>{q.moveTo(x-7,-1);q.quadraticCurveTo(x-13,-h*.5,x-3,-h);q.quadraticCurveTo(x+1,-h*.3,x+8,-h*.65);q.quadraticCurveTo(x+12,0,x+5,4);},grad(c,x,-h*.45,h,fire),'#b73513',1.3);}}
// R66: faceted ice parasol, hanging crystals, sheltered luminous lantern.
function pharos(c,p,t,reduced){
 const a=limit(p.attackFx/.24),focus=!!p.r52Focus,wave=reduced?0:Math.sin((p.age??t)*2.5)*.035,blink=!reduced&&(p.age??t)%5.4>5.25;
 const frost=['#efffff','#a4e9ff','#5faedb','#315580'],stem=['#c0ffdd','#73c9b3','#357e82','#28505f'];
 leaf(c,-5,-5,-2.85,43,13,stem);leaf(c,4,-4,-.18,43,13,stem);leaf(c,2,-4,-1.08,24,10,ice);
 c.beginPath();c.moveTo(0,1);c.bezierCurveTo(-8,-13,-6,-34,-1,-52);c.strokeStyle='#294f62';c.lineWidth=13;c.lineCap='round';c.stroke();c.strokeStyle='#75c7cf';c.lineWidth=8;c.stroke();c.strokeStyle='#cefff1';c.lineWidth=2;c.stroke();
 c.save();c.translate(0,-61);c.rotate(wave);c.scale(1+a*.06,1-a*.04);
 R76Kit.layer(c,'r76:ice-canopy',c=>{
 shape(c,q=>{q.moveTo(-56,-1);q.quadraticCurveTo(0,-16,56,-1);q.quadraticCurveTo(44,19,0,18);q.quadraticCurveTo(-44,19,-56,-1);},grad(c,-8,0,61,ice),'#274e73',2.7);
 shape(c,q=>{q.moveTo(-56,-1);q.bezierCurveTo(-47,-21,-24,-43,0,-46);q.bezierCurveTo(24,-43,47,-21,56,-1);q.quadraticCurveTo(45,4,38,9);q.quadraticCurveTo(28,0,19,13);q.quadraticCurveTo(9,5,0,14);q.quadraticCurveTo(-10,6,-19,13);q.quadraticCurveTo(-28,1,-38,9);q.quadraticCurveTo(-47,3,-56,-1);},grad(c,-11,-32,69,frost),'#2b527e',2.7);
 for(const [x,y,k] of [[-56,-1,-1],[-38,9,-.65],[-19,13,-.32],[0,14,0],[19,13,.32],[38,9,.65],[56,-1,1]]){
  line(c,[[0,-46],[x*.48,-29+Math.abs(k)*6],[x,y]],'#4a90ba',1.65);
  if(k!==0)shape(c,q=>{q.moveTo(0,-46);q.lineTo(x*.48,-28+Math.abs(k)*6);q.lineTo(x,y);q.lineTo(x*.68+Math.sign(k)*6,-15);},k<0?'#e3ffff66':'#5f9fc44b',null);
 }
 // Separately faceted overlapping ice panels form a pointed roof, not a flat disc.
 for(const [x,y] of [[-42,-11],[-21,-26],[0,-36],[21,-26],[42,-11]]){
  shape(c,q=>{q.moveTo(x-10,y+9);q.lineTo(x,y-9);q.lineTo(x+11,y+9);q.lineTo(x,y+16);},grad(c,x,y,21,frost),'#477da8',1.2);
  shape(c,q=>{q.moveTo(x,y-9);q.lineTo(x+11,y+9);q.lineTo(x,y+16);},'#75a9de80',null);
  line(c,[[x,y-7],[x-7,y+8]],'#f4ffff',1.2);
 }
 });
 for(const [x,y,len] of [[-49,2,13],[-30,9,21],[-10,13,17],[11,13,23],[31,9,18],[49,2,13]]){
  c.save();c.translate(x,y);c.rotate(wave*2+Math.sign(x)*a*.08);
  R76Kit.layer(c,'r76:icicle:'+len,g=>{
   shape(g,q=>{q.moveTo(-5,0);q.lineTo(0,-3);q.lineTo(6,1);q.lineTo(1,len);},grad(g,0,4,len+5,frost),'#426e99',1.3);
   shape(g,q=>{q.moveTo(0,-3);q.lineTo(6,1);q.lineTo(1,len);},'#669ace',null);line(g,[[-2,2],[1,len-3]],'#f5ffff',1);
  });c.restore();
 }
 shape(c,q=>{q.moveTo(-9,-45);q.lineTo(0,-58);q.lineTo(11,-45);q.lineTo(0,-40);},grad(c,-3,-51,21,frost),'#365f86',1.8);
 oval(c,0,8,17,21,grad(c,-4,1,26,focus?['#fff','#c1faff','#739cef','#5354af']:['#f6fff3','#b9f4ed','#6cc6cd','#39849e']),'#345c7c',2.2);
 eye(c,-6,5,4.8,7.2,blink);eye(c,7,5,4.8,7.2,blink);line(c,[[-5,16],[0,18],[5,16]],'#326176',1.5);
 shape(c,q=>{q.moveTo(-9,28);q.lineTo(0,34+a*2);q.lineTo(9,28);q.lineTo(0,24);},grad(c,0,27,12,focus?['#fff','#cbffff','#6abfff','#5164b8']:ice),'#406a99',1.4);
 if(focus){shape(c,q=>{q.moveTo(-13,22);q.lineTo(0,37);q.lineTo(13,22);q.lineTo(0,27);},'#c5ecff88','#6389c9',1.3);line(c,[[-5,29],[0,35],[5,29]],'#fff',1.5);}
 const energy=limit((p.r52Energy||0)/40);for(let i=0;i<5;i++){const x=-12+i*6;oval(c,x,22,1.8,1.8,i/5<energy||focus?'#fffce2':'#528fae');}
 c.restore();
}
export function drawR52Plant(c,p,t=0,reduced=false){if(!isR52Art(p?.id))return false;c.save();if(p.id===XC_NUT||p.id==='blastlight-nut-shooter')shooter(c,p,t,reduced);else if(p.id==='travel-nuclear-squash')squash(c,p,t);else if(p.id==='travel-fire-emperor')emperor(c,p,t);else pharos(c,p,t,reduced);c.restore();return true;}
export function r52Launch(p,B,origin,launchY,x,y){if(p.id!==XC_NUT&&p.id!=='blastlight-nut-shooter')return {};const scale=B.rows===6?.8:.9;return {visualLaunchX:x+41*scale-origin,visualLaunchY:y+.23*B.ch-(p.platform?8:0)-62*scale-launchY};}
export function drawR52Round(c,b,t=0){if(b.artPlantId!==XC_NUT&&b.artPlantId!=='blastlight-nut-shooter'&&b.artPlantId!=='travel-ice-pharos'&&b.visualKind!=='fire-emperor-roll')return false;c.save();const pos=r19ShotPosition(b);c.translate(pos.x,pos.y);if(b.artPlantId==='blastlight-nut-shooter'){oval(c,-6,0,22,10,'#ffc64c70');oval(c,0,0,13,12,grad(c,-3,-4,15,red),'#740708',1.6);oval(c,0,0,6,6,'#ffe35a');oval(c,-4,-5,3,2,'#fff7ac');}else if(b.artPlantId===XC_NUT){const r=10.5;c.rotate(b.x*.055);oval(c,0,0,r,r,grad(c,-2,-4,14,red),'#740708',1.6);oval(c,-3,-4,2.9,1.9,'#ffbdb8');}else if(b.visualKind==='fire-emperor-roll'){const r=25+Math.min(8,b.charge||1)*2.2;c.rotate(b.x*.05);oval(c,0,0,r,r,grad(c,-8,-10,r+6,fire),'#982d12',2.1);for(let i=0;i<6;i++){const a=i*T/6;line(c,[[Math.cos(a)*r*.48,Math.sin(a)*r*.48],[Math.cos(a)*r*.85,Math.sin(a)*r*.85]],'#ffe581',2.5);}}else{c.rotate(Math.atan2(b.visualVY||0,b.visualVX||1));shape(c,q=>{q.moveTo(-14,-3);q.lineTo(-4,-8);q.lineTo(17,0);q.lineTo(-4,7);},grad(c,-3,-4,20,ice),'#396b9b',1.3);line(c,[[-5,-7],[0,0],[16,0]],'#e2ffff',1.5);}c.restore();return true;}

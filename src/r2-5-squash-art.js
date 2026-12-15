// R2-5: 27 real squash-family plants receive distinct original vector silhouettes.
// Visual-only rendering: model IDs, combat values, recipes and save state are untouched.
import {R2_3_SQUASH_IDS} from './r2-3-art.js';
export const R2_5_SQUASH_IDS=Object.freeze([...R2_3_SQUASH_IDS]);
const IDS=new Set(R2_5_SQUASH_IDS),TAU=Math.PI*2;
export const isR2_5SquashArt=id=>IDS.has(id);
const C={
 green:['#e8f6a6','#a8d65f','#5b9b38','#2d5c2d'],
 gold:['#fff4a5','#f6c94d','#d99727','#79501d'],
 puff:['#fff0e1','#e3c4a9','#a88bb2','#5c4968'],
 garlic:['#fff7dc','#e6d9b8','#b6a17d','#665844'],
 pumpkin:['#ffe3a0','#f49a3c','#bf5629','#71321f'],
 steel:['#eff5e9','#9eafb0','#566c78','#263c4b'],
 melon:['#dff49c','#78bb53','#397f42','#174b37'],
 torch:['#ffdc78','#b8793d','#75452c','#3d3027'],
 doom:['#e2c5f1','#9d79bd','#634879','#322642'],
 cherry:['#ffc2ad','#ed655d','#ae303c','#632535'],
 fire:['#fff09a','#ff9a35','#e34b27','#762821'],
 ice:['#efffff','#aee7f7','#65b3d5','#315f8a'],
 pea:['#e2f5a0','#91c64b','#4c8836','#294d2b'],
 wall:['#f7d8aa','#c18a53','#80552e','#493326'],
 hypno:['#ffe0f5','#d3a4e8','#9664c4','#4e3567'],
 spike:['#d9ed9d','#9dba5a','#5d7839','#314d2c'],
 cactus:['#d9f0a1','#77ad4e','#3d7942','#1f4d35'],
 star:['#fff2a0','#f5c64a','#d08a2d','#744a1f'],
 cabbage:['#d8f1a7','#82bd5d','#4d8d43','#2c5934'],
 kernel:['#fff1a1','#eec64c','#c58b2b','#725021'],
 umbrella:['#e5f5bf','#a5d27b','#638e4b','#385b39'],
 flower:['#fff0a3','#f3c64f','#d98c35','#77451f'],
 cat:['#f6e4c2','#d9aa78','#946b4d','#49392f']
};
const clamp=v=>Math.max(0,Math.min(1,Number(v)||0)),quant=(v,n)=>Math.round(clamp(v)*n)/n;
function grad(c,x,y,r,p){const g=c.createRadialGradient?.(x-r*.28,y-r*.34,0,x,y,r);if(!g||typeof g.addColorStop!=='function')return p[1];p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g;}
function linear(c,x,y,X,Y,p){const g=c.createLinearGradient?.(x,y,X,Y);if(!g||typeof g.addColorStop!=='function')return p[1];p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g;}
function shape(c,fn,fill,edge='#3b3426',w=2){c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,fill,edge=null,w=1.6,a=0){c.beginPath();c.ellipse(x,y,rx,ry,a,0,TAU);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function stroke(c,fn,color,w=2){c.beginPath();fn(c);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function line(c,pts,color,w=2){stroke(c,k=>{k.moveTo(...pts[0]);for(const p of pts.slice(1))k.lineTo(...p);},color,w);}
function leaf(c,x,y,a,s=1,p=C.green){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);shape(c,k=>{k.moveTo(0,0);k.bezierCurveTo(9,-25,34,-31,51,-13);k.bezierCurveTo(45,6,20,15,0,0);},grad(c,24,-8,38,p),p[3],1.8);stroke(c,k=>{k.moveTo(2,0);k.quadraticCurveTo(23,-9,46,-12);},p[0],1.6);for(const n of [15,27,37])line(c,[[n,-n*.22],[n+3,-n*.22-6]],p[1],1);c.restore();}
function eye(c,x,y,s=1,dir=1){c.save();c.translate(x,y);c.scale(s,s);oval(c,0,0,7.1,9.1,'#fff8df','#493c2e',1.3);oval(c,dir*1.7,.8,3.6,5.4,'#28342b');oval(c,dir*.8,-2,1.5,1.9,'#fff');c.restore();}
function face(c,y=-48,s=1,angry=false){eye(c,-13,y,s);eye(c,13,y-2,s*.96);stroke(c,k=>{k.moveTo(-22,y-12);k.lineTo(-8,y-15);k.moveTo(6,y-15);k.lineTo(21,y-12);},angry?'#573326':'#46532c',3*s);shape(c,k=>{k.moveTo(-9,y+18);k.quadraticCurveTo(0,y+11,10,y+18);k.quadraticCurveTo(1,y+25,-9,y+18);},'#482d29',null);}
function ground(c,w=42){oval(c,0,5,w,8,'#25462b36');}
function stem(c,x=0,y=-88,p=C.green){stroke(c,k=>{k.moveTo(x,y+7);k.quadraticCurveTo(x-5,y-7,x+3,y-18);},p[3],5);stroke(c,k=>{k.moveTo(x-1,y+3);k.quadraticCurveTo(x-2,y-8,x+4,y-16);},p[0],1.7);}
function petal(c,x,y,a,p=C.gold,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);shape(c,k=>{k.moveTo(0,0);k.bezierCurveTo(-8,-9,-7,-25,0,-30);k.bezierCurveTo(9,-23,10,-9,0,0);},grad(c,0,-16,22,p),p[3],1.2);c.restore();}
function crystal(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);shape(c,k=>{k.moveTo(0,-27);k.lineTo(13,-8);k.lineTo(7,17);k.lineTo(-8,13);k.lineTo(-13,-8);},grad(c,0,-4,30,C.ice),'#4b88ae',1.8);line(c,[[0,-27],[2,-4],[-8,13]],'#f5ffff',1.8);line(c,[[2,-4],[13,-8]],'#dffaff',1.3);c.restore();}
function flame(c,x,y,s=1,col='#ff9c35'){c.save();c.translate(x,y);c.scale(s,s);shape(c,k=>{k.moveTo(-10,12);k.bezierCurveTo(-22,-5,-2,-14,-2,-31);k.bezierCurveTo(15,-16,21,-2,10,13);k.quadraticCurveTo(0,20,-10,12);},grad(c,0,-5,29,['#fff5a5',col,'#d94323','#782a22']),'#8a3b25',1.4);shape(c,k=>{k.moveTo(-4,10);k.quadraticCurveTo(-9,-1,2,-14);k.quadraticCurveTo(12,-1,5,10);},'#fff2a0',null);c.restore();}
function peaMuzzle(c,x=27,y=-49,s=1,p=C.pea){c.save();c.translate(x,y);c.scale(s,s);shape(c,k=>{k.moveTo(-18,13);k.bezierCurveTo(-29,-3,-20,-28,-4,-32);k.bezierCurveTo(9,-37,21,-25,23,-11);k.bezierCurveTo(39,-19,47,-7,43,8);k.bezierCurveTo(35,23,12,25,-18,13);},grad(c,0,-7,43,p),p[3],2.2);oval(c,39,0,9,13,p[1],p[3],1.6);oval(c,40,0,5,8,p[3]);eye(c,-5,-16,.72);c.restore();}
function body(c,id,p,q){
 const lift=-q.wind*5,attack=q.attack;c.save();c.translate(0,lift);c.scale(1+attack*.045+q.wind*.08,1-attack*.06-q.wind*.08);
 if(id==='puff-squash'||id==='doom-squash'||id==='v10-fume-squash'){
  shape(c,k=>{k.moveTo(-17,1);k.quadraticCurveTo(-25,-21,-16,-51);k.lineTo(15,-51);k.quadraticCurveTo(25,-19,17,1);},grad(c,0,-25,34,p),p[3],2.2);
  shape(c,k=>{k.moveTo(-48,-45);k.bezierCurveTo(-51,-78,-23,-105,0,-106);k.bezierCurveTo(30,-105,52,-77,47,-45);k.quadraticCurveTo(0,-26,-48,-45);},grad(c,-4,-77,58,p),p[3],2.5);oval(c,0,-45,43,9,p[1],p[3],1.4);
 }else if(id==='v10-squash-cactus'){
  shape(c,k=>{k.moveTo(-25,2);k.bezierCurveTo(-35,-20,-24,-75,-13,-93);k.quadraticCurveTo(0,-107,14,-93);k.bezierCurveTo(28,-72,34,-20,24,2);},grad(c,-6,-46,65,p),p[3],2.8);
  for(const y of [-76,-53,-30])stroke(c,k=>{k.moveTo(-19,y);k.quadraticCurveTo(0,y+8,19,y);},p[1],2);
 }else if(id==='travel-cat-squash'){
  shape(c,k=>{k.moveTo(-39,-7);k.lineTo(-35,-53);k.lineTo(-19,-87);k.lineTo(-5,-61);k.quadraticCurveTo(0,-68,7,-61);k.lineTo(23,-91);k.lineTo(38,-53);k.lineTo(40,-8);k.quadraticCurveTo(0,12,-39,-7);},grad(c,-4,-44,61,p),p[3],2.8);
 }else if(id==='squash-torch'){
  shape(c,k=>{k.moveTo(-36,0);k.lineTo(-32,-67);k.quadraticCurveTo(-18,-83,0,-77);k.quadraticCurveTo(20,-84,34,-66);k.lineTo(37,0);k.quadraticCurveTo(0,10,-36,0);},grad(c,-5,-35,58,p),p[3],3);
  for(const x of [-20,0,20])stroke(c,k=>{k.moveTo(x,-62);k.quadraticCurveTo(x-7,-32,x+4,-5);},p[2],3);
 }else if(id==='fire-squash'){
  shape(c,k=>{k.moveTo(-32,5);k.bezierCurveTo(-53,-17,-40,-58,-17,-74);k.bezierCurveTo(-6,-87,-13,-101,2,-108);k.bezierCurveTo(8,-84,31,-73,37,-49);k.bezierCurveTo(47,-19,22,8,-2,8);},grad(c,-7,-44,65,p),p[3],2.7);
 }else if(id==='v10-three-squash'){
  for(const [x,y,s] of [[-29,-6,.68],[0,-20,.78],[29,-6,.68]]){c.save();c.translate(x,y);c.scale(s,s);shape(c,k=>{k.moveTo(-31,0);k.bezierCurveTo(-43,-20,-33,-66,-14,-83);k.bezierCurveTo(4,-99,29,-78,32,-48);k.bezierCurveTo(40,-17,19,4,-4,5);},grad(c,-3,-42,58,p),p[3],2.2);c.restore();}
 }else if(id==='v10-squash-spike'){
  shape(c,k=>{k.moveTo(-46,1);k.bezierCurveTo(-55,-20,-36,-59,-13,-64);k.bezierCurveTo(9,-73,42,-48,45,-17);k.quadraticCurveTo(44,5,15,7);},grad(c,-3,-32,58,p),p[3],2.6);
 }else if(id==='v10-squash-wall'||id==='magnet-squash'){
  shape(c,k=>{k.moveTo(-41,-2);k.bezierCurveTo(-51,-25,-43,-65,-23,-81);k.bezierCurveTo(-3,-97,29,-83,41,-55);k.bezierCurveTo(52,-27,40,1,20,7);k.quadraticCurveTo(-16,12,-41,-2);},grad(c,-8,-41,67,p),p[3],3);
 }else if(id==='squash-pumpkin'){
  oval(c,0,-45,40,49,grad(c,-6,-49,63,p),p[3],2.8);for(const x of [-27,-13,0,13,27]){c.save();c.translate(x,0);c.scale(.34,1);oval(c,0,-45,30,48,grad(c,0,-48,60,p),p[2],1.2);c.restore();}
 }else if(id==='melon-squash'){
  shape(c,k=>{k.moveTo(-42,-8);k.bezierCurveTo(-51,-39,-27,-86,0,-91);k.bezierCurveTo(34,-91,50,-48,40,-13);k.quadraticCurveTo(0,9,-42,-8);},grad(c,-9,-45,65,p),p[3],2.8);
 }else if(id==='v10-squash-cabbage'){
  for(const [x,y,a] of [[-25,-35,-.4],[23,-34,.4],[-18,-67,-.6],[19,-70,.6],[0,-91,0]]){c.save();c.translate(x,y);c.rotate(a);shape(c,k=>{k.moveTo(0,30);k.bezierCurveTo(-26,8,-24,-20,0,-34);k.bezierCurveTo(26,-17,24,12,0,30);},grad(c,0,-3,39,p),p[3],1.8);c.restore();}
  oval(c,0,-42,25,31,grad(c,0,-43,40,p),p[3],1.7);
 }else{
  const wide=id==='v10-squash-blover'||id==='v10-squash-umbrella'||id==='v10-squash-marigold';
  shape(c,k=>{k.moveTo(wide?-42:-32,wide?0:-5);k.bezierCurveTo(wide?-54:-48,-29,wide?-35:-39,-66,-15,-89);k.bezierCurveTo(-4,-111,27,-90,34,-62);k.bezierCurveTo(wide?55:46,-31,wide?42:35,-4,32,-2);k.quadraticCurveTo(0,12,wide?-42:-32,wide?0:-5);},grad(c,-7,-46,69,p),p[3],2.8);
 }
 c.restore();
}
function commonFace(c,id,p,q){
 const y=id==='v10-squash-spike'?-35:id==='v10-squash-cactus'?-47:id==='travel-cat-squash'?-42:-49;
 if(id==='v10-squash-hypno'){for(const x of [-13,13]){oval(c,x,y,9,9,'#fff0ff',p[3],1.5);stroke(c,k=>{k.moveTo(x+4,y);k.bezierCurveTo(x+9,y-7,x-8,y-9,x-6,y+2);k.bezierCurveTo(x-2,y+8,x+5,y+5,x+2,y);},'#6f4295',2);}return;}
 if(id==='v6-chomper-squash'){
  oval(c,2,y+11,32,23,'#4c1e27','#3a2022',2.2);
  shape(c,k=>{k.moveTo(-26,y+1);k.quadraticCurveTo(-9,y-20,16,y-8);k.lineTo(30,y+2);k.quadraticCurveTo(2,y+10,-26,y+1);},p[1],p[3],2);
  for(let i=0;i<6;i++){const x=-19+i*7;shape(c,k=>{k.moveTo(x,y+1);k.lineTo(x+3,y+13);k.lineTo(x+6,y+2);},'#fff4d8','#72513d',.8);}return;
 }
 if(id==='travel-cat-squash'){
  eye(c,-13,y,.86);eye(c,13,y,.86);oval(c,0,y+12,4,3,'#d9797d','#643f37',1);
  line(c,[[-2,y+14],[-8,y+18],[-15,y+17]],p[3],1.3);line(c,[[2,y+14],[8,y+18],[15,y+17]],p[3],1.3);
  for(const side of [-1,1])for(let n=0;n<2;n++)line(c,[[side*19,y+8+n*5],[side*34,y+4+n*5]],'#51453a',1.1);return;
 }
 face(c,y,1,id==='fire-squash'||id==='doom-squash');
}
function accents(c,id,p,q){
 if(['squash','squash-torch','squash-pumpkin','v10-squash-wall'].includes(id))stem(c,0,-91,p);
 if(id==='solar-squash'||id==='v10-squash-marigold'){
  for(let i=0;i<12;i++)petal(c,0,-87,i*TAU/12,id==='solar-squash'?C.gold:C.flower,id==='solar-squash'?.68:.52);
  oval(c,0,-87,13,13,grad(c,0,-87,18,C.gold),'#7b5320',1.5);
 }
 if(id==='garlic-squash'){
  for(let i=0;i<7;i++){const a=i*TAU/7;oval(c,Math.cos(a)*30,-7+Math.sin(a)*13,11,19,grad(c,Math.cos(a)*30,-7,23,C.garlic),'#8a795f',1.3,a);}
  stem(c,0,-88,C.garlic);
 }
 if(id==='squash-pumpkin'){stem(c,0,-91,C.green);for(let i=-2;i<=2;i++)stroke(c,k=>{k.moveTo(i*11,-82);k.quadraticCurveTo(i*16,-45,i*10,-10);},'#ffbd65',1.5);}
 if(id==='magnet-squash'){
  stroke(c,k=>{k.moveTo(-22,-78);k.lineTo(-22,-103);k.quadraticCurveTo(-22,-114,0,-114);k.quadraticCurveTo(22,-114,22,-103);k.lineTo(22,-78);},'#526879',12);
  line(c,[[-22,-81],[-22,-92]],'#e9f3ee',8);line(c,[[22,-81],[22,-92]],'#df7b7b',8);
 }
 if(id==='melon-squash'){
  for(const x of [-27,-14,0,14,27])stroke(c,k=>{k.moveTo(x,-84);k.quadraticCurveTo(x-9,-45,x,-7);},'#d4f19b',2.8);
  for(const [x,y] of [[-20,-54],[17,-67],[-3,-27],[25,-36]])oval(c,x,y,2.2,3.3,'#263d29');
 }
 if(id==='squash-torch'){for(const [x,y,s] of [[-20,-92,.8],[0,-105,1.1],[21,-91,.8]])flame(c,x,y,s);stem(c,-4,-80,C.torch);}
 if(id==='doom-squash'){
  shape(c,k=>{k.moveTo(-39,-57);k.bezierCurveTo(-44,-91,-19,-116,2,-116);k.bezierCurveTo(31,-115,49,-89,42,-58);k.quadraticCurveTo(0,-42,-39,-57);},grad(c,0,-89,53,C.doom),'#3a2a4c',2.5);
  for(const [x,y] of [[-23,-88],[-5,-101],[19,-84],[27,-66]])oval(c,x,y,4,3,'#e9d9f4','#6d4d82',.8);
 }
 if(id==='v6-cherry-squash'){
  for(const [x,y] of [[-17,-91],[15,-95]]){oval(c,x,y,15,16,grad(c,x,y,22,C.cherry),'#7a2834',1.8);oval(c,x-5,y-6,5,3,'#ffd4bb88');stroke(c,k=>{k.moveTo(x,y-14);k.quadraticCurveTo(x+2,y-24,x+9,y-28);},'#4c7b36',2.6);}leaf(c,-2,-115,-.3,.45,C.green);
 }
 if(id==='fire-squash'){for(const [x,y,s] of [[-31,-43,.8],[28,-38,.75],[-18,-74,.68],[14,-83,.8]])flame(c,x,y,s);leaf(c,0,-104,-.5,.5,C.green);}
 if(id==='v10-ice-squash'){crystal(c,-24,-76,.72);crystal(c,22,-79,.62);crystal(c,0,-105,.52);for(const x of [-31,30])oval(c,x,-25,3,5,'#eaffff');}
 if(id==='v10-three-squash'){for(const x of [-29,0,29]){oval(c,x+9,-48,9,13,grad(c,x+7,-50,17,C.pea),'#33582b',1.2);oval(c,x+11,-48,5,8,'#263b2c');}}
 if(id==='v10-fume-squash'){
  for(const x of [-25,0,25]){oval(c,x,-99,9,10,grad(c,x,-99,14,C.puff),'#5d4a69',1.2);oval(c,x,-101,4,5,'#51425b');}
  for(const [x,y] of [[-32,-116],[5,-128],[34,-113]]){oval(c,x,y,9,7,'#d8cbe1aa');oval(c,x+6,y-5,6,5,'#f6eef7aa');}
 }
 if(id==='v10-squash-pea')peaMuzzle(c,30,-51,.83,C.pea);
 if(id==='v10-squash-wall'){
  shape(c,k=>{k.moveTo(-32,-76);k.lineTo(0,-91);k.lineTo(32,-76);k.lineTo(28,-34);k.lineTo(0,-17);k.lineTo(-28,-34);},linear(c,-25,-80,26,-20,C.wall),'#493526',2.4);
  for(const x of [-17,17])oval(c,x,-65,3,3,'#e6d1ae','#705238',1);
 }
 if(id==='v10-squash-hypno'){oval(c,0,-100,25,7,'#b27dd0','#58396e',1.5);for(const x of [-22,22])oval(c,x,-92,5,5,'#f5dafa','#6c4b8d',1);}
 if(id==='v10-squash-spike'){
  for(let i=-4;i<=4;i++){const x=i*10;shape(c,k=>{k.moveTo(x-4,-8);k.lineTo(x,-29-Math.abs(i%2)*6);k.lineTo(x+5,-8);},linear(c,x-3,-20,x+3,-8,C.spike),'#3d5a31',1.1);}
 }
 if(id==='v10-squash-cactus'){for(let i=-3;i<=3;i++){const y=-78+i*15;for(const side of [-1,1])line(c,[[side*(17+Math.abs(i)*1.2),y],[side*(29+Math.abs(i)*1.4),y-6]],'#f3f5be',1.8);}}
 if(id==='v10-squash-blover'){
  for(let i=0;i<3;i++)leaf(c,0,-93,-Math.PI/2+i*TAU/3,.68,C.green);
  for(let i=0;i<3;i++)stroke(c,k=>{k.moveTo(-46,-30+i*13);k.quadraticCurveTo(-62,-39+i*13,-70,-31+i*13);},'#b9e2a0',1.6);
 }
 if(id==='v10-squash-star'){
  shape(c,k=>{for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?13:30,x=Math.cos(a)*r,y=-88+Math.sin(a)*r;i?k.lineTo(x,y):k.moveTo(x,y);}},grad(c,0,-88,34,C.star),'#7c5524',1.8);
 }
 if(id==='v10-squash-cabbage'){for(let i=0;i<6;i++){const a=i*TAU/6;leaf(c,Math.cos(a)*16,-42+Math.sin(a)*15,a,.52,C.cabbage);}}
 if(id==='v10-squash-kernel'){
  oval(c,28,-50,11,28,grad(c,26,-52,32,C.kernel),'#755123',1.8);
  for(let y=-70;y<=-31;y+=9)for(const x of [24,31])oval(c,x,y,2.8,3.3,'#fff0a4','#b98531',.7);
  leaf(c,18,-20,-1.9,.43,C.green);
 }
 if(id==='v10-squash-umbrella'){
  stroke(c,k=>{k.moveTo(0,-82);k.lineTo(0,-124);},'#536b42',4);
  shape(c,k=>{k.moveTo(-47,-119);k.quadraticCurveTo(-30,-143,0,-141);k.quadraticCurveTo(31,-144,47,-119);k.quadraticCurveTo(22,-126,0,-116);k.quadraticCurveTo(-24,-127,-47,-119);},grad(c,0,-130,52,C.umbrella),'#4e713f',2);
  for(const x of [-24,0,24])line(c,[[0,-140],[x,-120]],'#e6f5c5',1.4);
 }
 if(id==='v10-squash-marigold'){for(let i=0;i<10;i++)petal(c,0,-91,i*TAU/10,C.flower,.55);oval(c,0,-91,10,10,'#a86a32','#674622',1.4);}
 if(id==='travel-cat-squash'){
  shape(c,k=>{k.moveTo(-21,-74);k.lineTo(-14,-98);k.lineTo(-3,-78);k.moveTo(9,-78);k.lineTo(21,-99);k.lineTo(24,-72);},'#d6a778','#4b392c',2);
  stroke(c,k=>{k.moveTo(35,-6);k.quadraticCurveTo(58,-26,48,-43);},'#a06f48',5);
 }
 if(q.wear>0){for(let i=0;i<q.wear;i++)stroke(c,k=>{k.moveTo(23+i*3,-78+i*12);k.lineTo(14+i*4,-66+i*12);k.lineTo(20+i*4,-54+i*12);},p[3],2);}
}
function direct(c,p,q){
 const id=p.id,pal=C[id==='solar-squash'?'gold':id==='puff-squash'?'puff':id==='garlic-squash'?'garlic':id==='squash-pumpkin'?'pumpkin':id==='magnet-squash'?'steel':id==='melon-squash'?'melon':id==='squash-torch'?'torch':id==='doom-squash'?'doom':id==='v6-cherry-squash'?'cherry':id==='fire-squash'?'fire':id==='v10-ice-squash'?'ice':id==='v10-squash-pea'?'pea':id==='v10-squash-wall'?'wall':id==='v10-squash-hypno'?'hypno':id==='v10-squash-spike'?'spike':id==='v10-squash-cactus'?'cactus':id==='v10-squash-star'?'star':id==='v10-squash-cabbage'?'cabbage':id==='v10-squash-kernel'?'kernel':id==='v10-squash-umbrella'?'umbrella':id==='v10-squash-marigold'?'flower':id==='travel-cat-squash'?'cat':'green'];
 c.save();c.translate(q.sway,-q.wind*5);c.scale(1+q.wind*.08+q.attack*.035,1-q.wind*.08-q.attack*.045);ground(c,id==='v10-squash-spike'?48:42);
 if(id==='v10-three-squash'){body(c,id,pal,q);for(const x of [-29,0,29]){c.save();c.translate(x,0);face(c,-54,.62);c.restore();}for(const x of [-29,0,29])peaMuzzle(c,x+16,-51,.38,C.pea);}
 else{body(c,id,pal,q);commonFace(c,id,pal,q);}
 accents(c,id,pal,q);
 if(!['v10-squash-cactus','travel-cat-squash','v10-three-squash','v10-squash-umbrella','squash-torch','fire-squash','doom-squash'].includes(id))leaf(c,-25,-8,2.9,.66,C.green);
 if(!['travel-cat-squash','v10-three-squash'].includes(id))leaf(c,22,-7,-.1,.61,C.green);
 if(q.hurt>0){c.globalAlpha=.22*q.hurt;oval(c,0,-43,45,52,'#ffb3a5');}c.restore();
}
const CACHE=new Map(),LIMIT=40,W=168,H=164,X=84,Y=146,S=2;
function makeCanvas(){if(typeof OffscreenCanvas==='function')return new OffscreenCanvas(W*S,H*S);if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=W*S;cv.height=H*S;return cv;}return null;}
export function r2_5SquashCacheSize(){return CACHE.size;}
export function drawR2_5SquashPlant(c,p,t=0,reduced=false){
 if(!isR2_5SquashArt(p.id))return false;
 const pose={sway:reduced||p.sleeping?0:Math.round(Math.sin((p.age??t)*2.3)*2)/2,attack:reduced||p.sleeping?0:quant((p.attackFx||0)/.24,3),wind:reduced?0:quant((p.squashWindup||0)/.55,4),hurt:quant((p.hurtFx||0)/.26,2),wear:Math.min(2,Math.floor(clamp(1-(p.hp??1)/(p.maxHp||1))*3))};
 const key=p.id+JSON.stringify(pose);let cv=CACHE.get(key);if(cv)CACHE.delete(key);else{cv=makeCanvas();const ctx=cv?.getContext?.('2d');if(ctx){ctx.scale(S,S);ctx.translate(X,Y);direct(ctx,p,pose);}else cv=null;}
 if(cv){if(CACHE.size>=LIMIT)CACHE.delete(CACHE.keys().next().value);CACHE.set(key,cv);c.drawImage(cv,-X,-Y,W,H);}else{c.save();c.translate(X,Y);direct(c,p,pose);c.restore();}
 return true;
}

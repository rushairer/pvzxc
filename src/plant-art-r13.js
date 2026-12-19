// Original vector characters, not extracted game art. Each supported ID has an
// explicit silhouette, material and organ assignment. Shared anatomical
// primitives are not rendered ingredient portraits. Timings are provisional.
const TAU=Math.PI*2;
const clamp=(n)=>Math.max(0,Math.min(1,n));
const palettes={
 cream:['#fff9d9','#e6dfae','#9b956c'],purple:['#d9a2e8','#9660b0','#50305f'],
 green:['#e1f397','#9bc84b','#4d7928'],gold:['#ffef88','#e2ad36','#9b661d'],
 brown:['#f2cf92','#be9353','#795329'],red:['#ffac8a','#d84b3c','#84252d'],
 ice:['#ebfcff','#8cd8f0','#468cb3'],black:['#969196','#504d56','#28262e'],
 pink:['#ffd1ed','#da87ce','#9f4e94'],leaf:['#c9ed7d','#74b13b','#376a28']
};
function g(c,x,y,r,p){const z=c.createRadialGradient(x-r*.38,y-r*.42,1,x,y,r);z.addColorStop(0,p[0]);z.addColorStop(.64,p[1]);z.addColorStop(1,p[2]);return z;}
function shape(c,fn,fill,edge='#40352b',w=2.6){c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,f,edge=null,w=2,a=0){c.beginPath();c.ellipse(x,y,rx,ry,a,0,TAU);c.fillStyle=f;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function line(c,points,color,w=2){c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function curve(c,fn,color,w=2){c.beginPath();fn(c);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.stroke();}
function leaf(c,x,y,a,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
 shape(c,q=>{q.moveTo(0,0);q.bezierCurveTo(6,-21,29,-24,43,-6);q.bezierCurveTo(36,10,11,13,0,0);},g(c,20,-7,28,palettes.leaf),'#28512b',2.3);
 curve(c,q=>{q.moveTo(2,0);q.quadraticCurveTo(19,-9,35,-8);},'#437b30',1.8);c.restore();}
function stalk(c,x,y,thick=8){curve(c,q=>{q.moveTo(0,-2);q.quadraticCurveTo(-10,y*.45,x,y);},'#28542a',thick+3);curve(c,q=>{q.moveTo(-2,-2);q.quadraticCurveTo(-12,y*.45,x-2,y);},'#77b146',thick*.42);}
function eyes(c,x,y,s=1,angry=false,white=true){for(const [dx,a] of [[-7,-.16],[8,.12]]){oval(c,x+dx*s,y,4.8*s,7*s,white?'#fff7d9':'#e4ad64','#493a2c',1.15,a);oval(c,x+(dx+1.5)*s,y+.7*s,2.1*s,3.7*s,'#25231f');oval(c,x+dx*s,y-1.7*s,.8*s,1.25*s,'#fffdf2');}
 if(angry){line(c,[[x-13*s,y-9*s],[x-3*s,y-5*s]],'#473225',2*s);line(c,[[x+4*s,y-5*s],[x+14*s,y-10*s]],'#473225',2*s);}}
function smile(c,x,y,s=1,angry=false){curve(c,q=>{q.moveTo(x-7*s,y);q.quadraticCurveTo(x,y+(angry?-5:6)*s,x+7*s,y);},'#4c3028',2*s);}
function nozzle(c,x,y,rx,ry,p,edge='#3d4730'){oval(c,x-7,y,rx+10,ry,g(c,x-8,y,ry*1.6,p),edge,2);oval(c,x+3,y,rx,ry,g(c,x+3,y,ry*1.4,p),edge,2.2);oval(c,x+4,y,rx*.62,ry*.74,p[2],'#35402d',1.2);oval(c,x+1,y-ry*.62,rx*.35,1.8,p[0]);}
function crystal(c,x,y,h,w,a=0){c.save();c.translate(x,y);c.rotate(a);shape(c,q=>{q.moveTo(-w,0);q.lineTo(-w*.8,-h*.56);q.lineTo(1,-h);q.lineTo(w,-h*.4);q.lineTo(w*.7,0);},g(c,0,-h/2,h,palettes.ice),'#377b9b',1.6);line(c,[[1,-h],[1,-h*.3],[-w,0]],'#e2faff',1.4);c.restore();}
function stemBody(c,x,h,w,p=palettes.cream,angry=false){shape(c,q=>{q.moveTo(-w,0);q.quadraticCurveTo(-w-5,-h*.58,-w*.7,-h);q.quadraticCurveTo(0,-h-6,w*.7,-h);q.quadraticCurveTo(w+3,-h*.4,w,0);q.quadraticCurveTo(0,8,-w,0);},g(c,0,-h*.6,h*.85,p),'#494036',2.4);
 eyes(c,x,-h*.43,.78,angry);smile(c,x,-h*.18,.65,angry);}
function mushroomCap(c,w,h,p,spots,flat=false){
 shape(c,q=>{q.moveTo(-w,0);q.bezierCurveTo(-w-6,-h*.56,-w*.65,-h,w*.02,-h);q.bezierCurveTo(w*.7,-h,w*1.07,-h*.4,w,0);q.bezierCurveTo(w*.54,h*.22,-w*.6,h*.28,-w,0);},g(c,-w*.24,-h*.44,w*1.2,p),'#493449',2.5);
 oval(c,-w*.42,-h*.54,w*.28,h*.19,'#ffffff45',null,0,-.25);
 if(spots)for(const [x,y,rx,ry] of [[-.52,-.38,.16,.17],[.32,-.66,.13,.14],[.51,-.22,.19,.16]])oval(c,x*w,y*h,rx*w,ry*h,p[2],null,0,-.18);
 if(flat)curve(c,q=>{q.moveTo(-w+2,0);q.quadraticCurveTo(0,h*.3,w-2,0);},p[0],2.5);
}
const smallIds=new Set(['puff','puff-pea','sun-shroom','sunshroom-base','puff-nut','puff-ice','puff-squash','doom-puff','v6-chomper-puff','v6-cherry-puff','v6-potato-puff','puff-fume']);
const ids=[...smallIds,'fume','hypno','scaredy','doom','ice-shroom','gravebuster','gift-box','endoflame','wall','tallnut','giant-nut','solar-mine','cherry-mine','nut-chomper','solar-chomper','cherry-chomper','potato-chomper','solar-bomb','ice-doom'];
export const R13_ART_IDS=Object.freeze(ids);
const idSet=new Set(ids);
export const isR13Art=id=>idSet.has(id);
export const isR13DensePlant=id=>smallIds.has(id)&&id!=='sunshroom-base';
export function visibleMushroomCount(p){return isR13DensePlant(p?.id)?Math.max(1,Math.min(3,Math.trunc(p.stacks)||1)):1;}
function mushroomSettings(id){
 if(id==='puff-pea')return {p:palettes.green,w:31,h:27,neck:30,sp:false,kind:'pea'};
 if(id==='sun-shroom'||id==='sunshroom-base')return {p:palettes.gold,w:27,h:33,neck:26,sp:true,kind:'sun'};
 if(id==='puff-nut')return {p:palettes.brown,w:29,h:42,neck:22,sp:false,kind:'nut'};
 if(id==='puff-ice')return {p:palettes.ice,w:32,h:31,neck:24,sp:false,kind:'ice'};
 if(id==='doom-puff')return {p:palettes.black,w:34,h:35,neck:24,sp:false,kind:'doom'};
 if(id==='puff-squash')return {p:palettes.green,w:30,h:36,neck:18,sp:false,kind:'squash'};
 if(id==='v6-chomper-puff')return {p:palettes.purple,w:33,h:34,neck:26,sp:false,kind:'chomp'};
 if(id==='v6-cherry-puff')return {p:palettes.red,w:29,h:29,neck:26,sp:false,kind:'cherry'};
 if(id==='v6-potato-puff')return {p:palettes.brown,w:35,h:24,neck:18,sp:false,kind:'mine'};
 if(id==='puff-fume')return {p:palettes.purple,w:34,h:25,neck:31,sp:false,kind:'fume'};
 return {p:palettes.purple,w:32,h:27,neck:26,sp:true,kind:'puff'};
}
function smallBody(c,id){const a=mushroomSettings(id);stemBody(c,2,a.neck,12,a.kind==='ice'?palettes.ice:palettes.cream,a.kind==='squash');}
function smallCap(c,id){const a=mushroomSettings(id),k=a.kind;c.save();c.translate(0,-a.neck+3);
 if(k==='chomp'){shape(c,q=>{q.moveTo(-26,0);q.bezierCurveTo(-39,-44,14,-46,31,-28);q.lineTo(10,-13);q.lineTo(35,0);q.quadraticCurveTo(-7,17,-26,0);},g(c,-7,-18,42,a.p),'#4a2a59',2.8);shape(c,q=>{q.moveTo(9,-15);q.lineTo(34,-29);q.lineTo(41,-6);q.lineTo(30,4);},'#46252c','#4a2a59',1.5);for(let i=0;i<4;i++)shape(c,q=>{q.moveTo(13+i*6,-15-i*3);q.lineTo(18+i*6,-8-i*3);q.lineTo(22+i*6,-19-i*3);},'#fff4c8','#71584b',.65);oval(c,-7,-24,4,5,'#fff2d2');}
 else if(k==='squash'){shape(c,q=>{q.moveTo(-a.w,0);q.bezierCurveTo(-37,-24,-13,-38,1,-34);q.bezierCurveTo(17,-40,39,-20,29,0);q.quadraticCurveTo(0,9,-30,0);},g(c,-8,-20,42,a.p),'#405a27');eyes(c,4,-17,1,true);smile(c,4,-4,1,true);}
 else if(k==='nut'){shape(c,q=>{q.moveTo(-24,3);q.bezierCurveTo(-35,-15,-27,-43,-7,-49);q.bezierCurveTo(13,-54,32,-32,27,-7);q.quadraticCurveTo(20,9,-24,3);},g(c,-8,-27,46,a.p),'#64452c');eyes(c,2,-22,.9);smile(c,2,-9,.8);line(c,[[-15,-41],[-20,-20],[-13,0]],'#986536',2);}
 else {mushroomCap(c,a.w,a.h,a.p,a.sp,true);
  if(k==='pea'||k==='fume')nozzle(c,a.w-2,-a.h*.38,6,k==='fume'?12:9,a.p);
  if(k==='ice'){crystal(c,-12,-a.h+5,14,6,-.35);crystal(c,11,-a.h+3,19,7,.32);crystal(c,27,-12,13,5,.85);}
  if(k==='doom'){line(c,[[-23,-21],[-8,-14],[3,-27],[13,-11],[26,-18]],'#352a36',2.5);oval(c,0,-14,4,6,'#f76b59');}
  if(k==='mine'){line(c,[[0,-a.h],[0,-a.h-12]],'#79654d',3.2);oval(c,0,-a.h-15,8,7,g(c,0,-a.h-15,11,palettes.red),'#86412f',1.8);}
  if(k==='cherry'){curve(c,q=>{q.moveTo(-6,-a.h);q.quadraticCurveTo(-4,-a.h-16,12,-a.h-20);},'#53702f',4);leaf(c,6,-a.h-12,-.6,.44);}}
 c.restore();}
function tallMushroomBody(c,id){
 const h=id==='scaredy'?65:id==='fume'?45:id==='gravebuster'?49:43;
 stemBody(c,3,h,id==='fume'?23:17,id==='doom'||id==='ice-doom'?palettes.black:id==='ice-shroom'?palettes.ice:palettes.cream,id!=='hypno'&&id!=='scaredy');
 if(id==='gravebuster'){for(const side of [-1,1])shape(c,q=>{q.moveTo(side*6,-4);q.quadraticCurveTo(side*28,-4,side*34,-27);q.lineTo(side*22,-34);q.quadraticCurveTo(side*13,-12,side*6,-4);},g(c,side*23,-17,32,palettes.purple),'#51344a',2);}
}
function tallMushroomCap(c,id){
 const h=id==='scaredy'?65:id==='fume'?45:id==='gravebuster'?49:43;
 c.save();c.translate(0,-h+4);
 if(id==='fume'){mushroomCap(c,42,36,palettes.purple,false,true);nozzle(c,38,-16,10,21,palettes.purple,'#553360');eyes(c,2,-12,.85,true);}
 else if(id==='scaredy'){mushroomCap(c,31,36,palettes.purple,true,true);oval(c,-14,-21,8,6,'#d4a6e1');}
 else if(id==='hypno'){
  mushroomCap(c,42,42,palettes.pink,false,true);
  curve(c,q=>{q.moveTo(-30,-7);q.bezierCurveTo(-41,-31,14,-53,30,-27);q.bezierCurveTo(42,-7,-11,10,-17,-16);q.bezierCurveTo(-21,-32,18,-36,18,-21);q.quadraticCurveTo(18,-7,-2,-15);},'#8dceaf',6);
  curve(c,q=>{q.moveTo(-30,-7);q.bezierCurveTo(-41,-31,14,-53,30,-27);q.bezierCurveTo(42,-7,-11,10,-17,-16);q.bezierCurveTo(-21,-32,18,-36,18,-21);q.quadraticCurveTo(18,-7,-2,-15);},'#f4d875',2.4);
 }else if(id==='gravebuster'){
  shape(c,q=>{q.moveTo(-38,2);q.bezierCurveTo(-46,-44,-15,-39,-4,-34);q.quadraticCurveTo(22,-53,38,-20);q.lineTo(35,6);q.lineTo(20,-4);q.lineTo(9,8);q.lineTo(-6,-3);q.lineTo(-21,9);q.closePath();},g(c,-9,-21,49,palettes.purple),'#48313b',2.8);
  for(let i=0;i<5;i++)shape(c,q=>{let x=-27+i*13;q.moveTo(x,-1);q.lineTo(x+5,10);q.lineTo(x+10,-1);},'#fff1cd','#664e45',1);
 }else if(id==='ice-shroom'){
  mushroomCap(c,39,38,palettes.ice,false,true);for(const [x,y,h,w,a] of [[-33,-9,23,8,-.7],[-20,-30,25,8,-.24],[2,-35,36,9,.03],[23,-26,25,8,.45],[35,-9,24,7,.83]])crystal(c,x,y,h,w,a);
 }else{
  mushroomCap(c,45,45,id==='ice-doom'?palettes.ice:palettes.black,false,true);
  line(c,[[-36,-21],[-20,-32],[-6,-18],[9,-31],[18,-13],[39,-21]],'#29232e',3);
  line(c,[[-6,-18],[-8,-4],[5,2]],'#9b4655',2);
  if(id==='ice-doom'){crystal(c,-16,-40,25,8,-.3);crystal(c,24,-24,28,8,.4);}
  else{for(const x of [-13,11]){oval(c,x,-11,7,7,'#2a242d');oval(c,x+1,-11,4,4,'#e65b45');}}
 }
 c.restore();
}
function nutBody(c,id,damage){
 const h=id==='tallnut'?137:id==='giant-nut'?126:100,w=id==='giant-nut'?48:37, angry=id==='tallnut'||id==='nut-chomper';
 shape(c,q=>{q.moveTo(-w*.92,-8);q.bezierCurveTo(-w*1.19,-h*.43,-w*.81,-h*.97,-8,-h);q.bezierCurveTo(w*.62,-h*1.05,w*1.12,-h*.72,w,-h*.30);q.bezierCurveTo(w*.97,-7,w*.5,7,-5,5);q.quadraticCurveTo(-w*.7,6,-w*.92,-8);},g(c,-w*.25,-h*.56,h*.8,palettes.brown),'#64462e',3);
 curve(c,q=>{q.moveTo(-16,-h+9);q.bezierCurveTo(-w*.75,-h*.76,-w*.61,-h*.26,-12,-5);},'#986634',2.8);
 for(let i=0;i<7;i++){let x=-w*.48+(i%3)*w*.4,y=-h*.16-i*h*.105;curve(c,q=>{q.moveTo(x-4,y);q.quadraticCurveTo(x,y+5,x+5,y-1);},'#a6743c',1.8);}
 if(id!=='nut-chomper'){eyes(c,7,-h*.61,1.25,angry);smile(c,8,-h*.42,1.05,angry);}
 if(damage>=1)line(c,[[-w*.6,-h*.86],[-w*.37,-h*.71],[-w*.53,-h*.55],[-w*.18,-h*.43]],'#664128',2.8);
 if(damage>=2)line(c,[[w*.65,-h*.15],[w*.42,-h*.29],[w*.77,-h*.43],[w*.49,-h*.57]],'#553c28',3.1);
}
function mineBody(c,id,armed){
 const solar=id==='solar-mine',red=id==='cherry-mine',p=red?palettes.red:solar?palettes.gold:palettes.brown;
 if(!armed){oval(c,0,-2,39,11,'#654930','#533b29',2);oval(c,-12,-5,15,5,'#95704a');return;}
 if(solar)for(let k=0;k<11;k++){const a=k*TAU/11;oval(c,Math.cos(a)*29,-15+Math.sin(a)*13,10,6,'#f1c23e','#94611d',1.4,a);}
 shape(c,q=>{q.moveTo(-39,-3);q.bezierCurveTo(-44,-25,-18,-35,1,-33);q.bezierCurveTo(26,-36,42,-17,39,-3);q.quadraticCurveTo(0,7,-39,-3);},g(c,-8,-19,47,p),'#65432a',2.8);
 eyes(c,7,-17,.85);for(const [x,y] of [[-28,-11],[-17,-4],[21,-8]])oval(c,x,y,3,2,p[2]);smile(c,8,-6,.75);
}
function mineFuse(c,id,armed){if(!armed)return;curve(c,q=>{q.moveTo(0,-29);q.quadraticCurveTo(-3,-46,0,-52);},'#756449',4);oval(c,0,-55,10,9,g(c,0,-55,14,id==='solar-mine'?palettes.gold:palettes.red),'#884b2e',2);if(id==='cherry-mine')leaf(c,0,-52,-.5,.53);}
function mouth(c,id){
 const solar=id==='solar-chomper',red=id==='cherry-chomper',nut=id==='nut-chomper',p=solar?palettes.gold:red?palettes.red:nut?palettes.brown:palettes.purple;
 c.save();c.translate(nut?10:3,nut?-64:-68);c.rotate(-.17);
 if(solar){for(let i=0;i<11;i++){const a=(.4+i*.42);oval(c,-6+Math.cos(a)*34,-4+Math.sin(a)*33,8,13,'#f5c43a','#80551f',1.7,a-Math.PI/2);}}
 shape(c,q=>{q.moveTo(-35,12);q.bezierCurveTo(-47,-26,-7,-42,24,-29);q.lineTo(46,-18);q.quadraticCurveTo(22,-7,6,-2);q.quadraticCurveTo(25,13,44,23);q.quadraticCurveTo(2,43,-35,12);},g(c,-13,-14,50,p),'#4a3440',3);
 shape(c,q=>{q.moveTo(7,-3);q.lineTo(45,-20);q.quadraticCurveTo(32,5,43,24);q.quadraticCurveTo(22,20,7,-3);},'#43252f','#4f2835',2);
 for(let k=0;k<5;k++){let x=13+k*7,y=-6-k*3;shape(c,q=>{q.moveTo(x,y);q.lineTo(x+3,y+9);q.lineTo(x+7,y-2);},'#fff7d8','#9c8a68',.85);shape(c,q=>{q.moveTo(x,5+k*4);q.lineTo(x+3,-3+k*4);q.lineTo(x+7,7+k*4);},'#fff7d8','#9c8a68',.85);}
 oval(c,-17,-16,6,8,'#f7efce','#5a3840',1.2);oval(c,-14,-15,2.8,4,'#33252c');curve(c,q=>{q.moveTo(-24,-27);q.quadraticCurveTo(-17,-27,-9,-23);},p[2],3);
 c.restore();
}
function flowerFlameBody(c){stalk(c,0,-60,14);curve(c,q=>{q.moveTo(-7,-5);q.bezierCurveTo(16,-22,-11,-36,9,-53);},'#abc34a',3.6);leaf(c,-3,-13,-2.8,.48);}
function flowerFlameHead(c){
 c.save();c.translate(0,-62);
 for(let i=0;i<8;i++){c.save();c.rotate(i*TAU/8+.12);shape(c,q=>{q.moveTo(-5,1);q.bezierCurveTo(-27,-18,-17,-48,0,-49);q.bezierCurveTo(16,-31,16,-9,5,1);},g(c,0,-22,44,palettes.gold),'#69451c',2.4);c.restore();}
 oval(c,0,0,16,19,g(c,0,0,23,palettes.gold),'#63451c',2.2);eyes(c,1,1,1.05,true,false);
 c.restore();
}
function flame(c,t){c.save();c.translate(0,-76);c.rotate(Math.sin(t*9)*.04);
 shape(c,q=>{q.moveTo(-13,5);q.bezierCurveTo(-36,-22,-13,-37,-15,-55);q.quadraticCurveTo(7,-31,6,-65);q.bezierCurveTo(30,-36,35,-15,14,5);q.quadraticCurveTo(0,16,-13,5);},g(c,-3,-20,49,['#fffbc1','#ffc52d','#e1761a']),'#81451c',2.4);
 shape(c,q=>{q.moveTo(-4,5);q.quadraticCurveTo(-18,-11,0,-27);q.quadraticCurveTo(2,-8,13,-16);q.quadraticCurveTo(22,1,6,8);},'#fff18b',null);c.restore();}
function gift(c){
 // The actual reference shape is a wrapped present; the ribbon is part of
 // the box, not a separate ingredient or a peashooter placeholder.
 shape(c,q=>{q.moveTo(-38,-65);q.lineTo(5,-76);q.lineTo(40,-59);q.lineTo(34,-7);q.lineTo(-5,7);q.lineTo(-34,-8);},g(c,-12,-38,63,palettes.red),'#722c31',3);
 shape(c,q=>{q.moveTo(-38,-65);q.lineTo(5,-76);q.lineTo(40,-59);q.lineTo(-3,-46);},'#f7d07a','#925b32',2);
 shape(c,q=>{q.moveTo(-14,-70);q.lineTo(0,-73);q.lineTo(25,-54);q.lineTo(20,-2);q.lineTo(7,3);q.lineTo(10,-50);},'#e5bc43','#956524',1.7);
 shape(c,q=>{q.moveTo(-35,-40);q.lineTo(-4,-24);q.lineTo(37,-39);q.lineTo(35,-29);q.lineTo(-5,-14);q.lineTo(-35,-30);},'#f5d36a','#9b662a',1.5);
}
function bow(c){for(const side of [-1,1]){c.save();c.scale(side,1);shape(c,q=>{q.moveTo(0,-70);q.bezierCurveTo(1,-102,42,-105,35,-85);q.quadraticCurveTo(30,-65,0,-70);},g(c,20,-86,30,palettes.gold),'#936421',2.6);curve(c,q=>{q.moveTo(4,-72);q.quadraticCurveTo(17,-88,29,-88);},'#af7b24',2);c.restore();}oval(c,0,-75,10,8,g(c,0,-75,13,palettes.gold),'#956421',2);}
function bomb(c){for(const [x,y] of [[-20,-40],[19,-39]]){for(let i=0;i<10;i++){const a=i*TAU/10;oval(c,x+Math.cos(a)*22,y+Math.sin(a)*23,7,10,'#f5c642','#966526',1.3,a-Math.PI/2);}oval(c,x,y,23,24,g(c,x,y,33,palettes.red),'#7b2828',2.5);eyes(c,x+2,y-2,.85,true);}curve(c,q=>{q.moveTo(-20,-65);q.quadraticCurveTo(-12,-89,0,-80);q.quadraticCurveTo(14,-86,19,-64);},'#507337',5);leaf(c,0,-82,-.25,.55);}
function rootForMouth(c,id,damage,armed){
 if(id==='nut-chomper'){nutBody(c,id,damage);return;}
 if(id==='potato-chomper'){mineBody(c,id,true);stalk(c,0,-57,9);return;}
 stalk(c,0,-57,12);leaf(c,0,-3,-2.9,.9);leaf(c,0,-2,-.2,.9);
}
// Static layer cache: ~3.3 MiB per 10 layers at 2x, bounded LRU. Dynamic motion
// moves organs instead of repainting gradients every frame.
const cache=new Map(),LIMIT=80;
function layer(c,key,draw){
 if(typeof document==='undefined'||typeof c.drawImage!=='function'){draw(c);return;}
 let image=cache.get(key);
 if(!image){image=document.createElement('canvas');image.width=256;image.height=336;const g2=image.getContext('2d');if(!g2){draw(c);return;}g2.scale(2,2);g2.translate(64,153);draw(g2);
  if(cache.size>=LIMIT)cache.delete(cache.keys().next().value);
 }else cache.delete(key);
 cache.set(key,image);c.drawImage(image,-64,-153,128,168);
}
export function r13Pose(p={},time=0,reduced=false,phase=0){
 const t=(Number.isFinite(p.age)?p.age:time)+phase,attack=clamp((p.attackFx||0)/.24);
 return {bob:reduced?0:Math.sin(t*2.7)*1.8,tilt:reduced?0:Math.sin(t*2.7+.4)*.052-attack*.025,kick:attack*4.2,squash:1-attack*.10,t};
}
function individual(c,p,time,reduced,phase=0){
 const id=p.id,pose=r13Pose(p,time,reduced,phase),damage=(Number.isFinite(p.hp)&&p.maxHp>0?p.hp/p.maxHp:1)<1/3?2:(p.hp/p.maxHp<2/3?1:0);
 if(smallIds.has(id)){
  layer(c,id+':stem',q=>smallBody(q,id));
  c.save();c.translate(-pose.kick,pose.bob);c.rotate(pose.tilt);c.scale(1+pose.kick*.018,pose.squash);
  layer(c,id+':cap',q=>smallCap(q,id));c.restore();return;
 }
 if(['fume','hypno','scaredy','doom','ice-shroom','gravebuster','ice-doom'].includes(id)){
  layer(c,id+':stem',q=>tallMushroomBody(q,id));c.save();c.translate(-pose.kick,pose.bob);c.rotate(pose.tilt);layer(c,id+':cap',q=>tallMushroomCap(q,id));c.restore();return;
 }
 if(['wall','tallnut','giant-nut'].includes(id)){layer(c,id+':'+damage,q=>nutBody(q,id,damage));return;}
 if(id==='gift-box'){layer(c,id+':body',gift);c.save();c.rotate(pose.tilt);layer(c,id+':bow',bow);c.restore();return;}
 if(id==='endoflame'){layer(c,id+':stem',flowerFlameBody);c.save();c.translate(0,pose.bob);layer(c,id+':head',flowerFlameHead);c.restore();flame(c,reduced?0:pose.t);return;}
 if(id==='solar-mine'||id==='cherry-mine'){const armed=(p.age??time)>=(p.armedAt||16);layer(c,id+':body:'+armed,q=>mineBody(q,id,armed));if(armed){c.save();c.translate(0,pose.bob);layer(c,id+':fuse',q=>mineFuse(q,id,true));c.restore();}return;}
 if(id==='solar-bomb'){layer(c,id+':body',bomb);return;}
 layer(c,id+':base:'+damage,q=>rootForMouth(q,id,damage,true));c.save();c.translate(-pose.kick,pose.bob);c.rotate(pose.tilt);layer(c,id+':jaw',q=>mouth(q,id));c.restore();
}
export function drawR13Plant(c,p,time=0,reduced=false){
 if(!isR13Art(p?.id))return false;
 const n=visibleMushroomCount(p);
 if(n===1){individual(c,p,time,reduced);return true;}
 // Draw rear first, then the front individuals. No fake ×3 text on a
 // single plant. The grid and damage accounting stay in the engine.
 const pos=n===2?[[-22,-13],[22,2]]:[[-22,-19],[23,-18],[0,9]];
 for(let i=0;i<n;i++){c.save();c.translate(...pos[i]);c.scale(.76,.76);individual(c,p,time,reduced,i*.47);c.restore();}
 return true;
}

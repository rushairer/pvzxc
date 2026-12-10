// Original drawing: pult anatomy, separate moving spoon, true payload and
// anchored foliage. No original sprites, ingredient miniatures or tracing.
// Shape reference: BWIKI Melon-pult image; older rooftop gameplay screenshots;
// individual fusion names/identities from BWIKI and fusiondb. Unseen fusion
// silhouettes and all timings are explicitly provisional.
import {getPlant} from './model.js';
import {R15C_IDS,R15C_REFERENCE,drawR15CPlant,drawR15CStar} from './plant-art-r15c.js';
const W='https://wiki.biligame.com/pvzrh/';
const P={
 green:['#e0ee92','#8bc544','#36772d'],leaf:['#c1e878','#59ac2f','#236326'],
 melon:['#bde65b','#70b62b','#225a2b'],corn:['#fff3ad','#eabd38','#976222'],
 garlic:['#fff6e0','#ded0b0','#98836e'],ice:['#e7fdff','#81cce8','#2e709f'],
 shell:['#f2c97d','#c18d40','#785128'],red:['#ffb18b','#cf4134','#7b2928'],
 metal:['#d6e2dd','#8c9f9f','#40595f'],black:['#979398','#55505b','#242933']
};
const defs={
 cabbage:['pult','cabbage','卷心菜投手','低位包菜叶面、叶片包裹、抛射勺'],
 kernel:['pult','corn','玉米投手','直立玉米穗、逐粒纹理与苞叶'],
 melon:['pult','melon','西瓜投手','横长条纹瓜体、卷曲抛射茎、金褐托篮'],
 wintermelon:['pult','winter','冰瓜','蓝色瓜体和冰棱下缘；旧版实机参考'],
 'melon-ice':['pult','winter','冰瓜','兼容融合ID，与冰瓜共用形象'],
 'corn-taco':['pult','taco','玉米卷投手','卷心菜围绕玉米芯形成一体卷状主体'],
 'melon-kernel':['pult','cornmelon','玉米瓜投手','宽瓜体上的玉米粒纹与绿色苞叶'],
 'melon-cabbage':['pult','cabmelon','卷心瓜投手','瓜体由宽阔重叠菜叶包裹'],
 'garlic-kernel':['pult','garliccorn','蒜玉米投手','蒜瓣形成玉米穗外侧包衣'],
 'garlic-cabbage':['pult','garliccab','蒜卷心菜投手','蒜瓣芯和螺旋包菜叶'],
 'melon-garlic':['pult','garlicmelon','蒜西瓜投手','扁圆瓜体、蒜瓣分瓣、蒂部结构'],
 'v10-ice-cabbage':['pult','icecab','寒冰卷心菜投手','分层冰叶包菜'],
 'v10-ice-kernel':['pult','icecorn','寒冰玉米投手','冰壳包裹玉米穗与粒状晶面'],
 'solar-cabbage':['pult','solar','阳光卷心菜投手','菜叶包裹的金色花心及花瓣'],
 'magnet-cabbage':['pult','magnet','磁性卷心菜投手','内嵌磁极的菜叶主体'],
 umbrella:['umbrella','leaf','叶子保护伞','放射垂落大叶伞面，短浅绿茎'],
 'garlic-umbrella':['umbrella','garlic','大蒜保护伞','参考旧版实机白色分瓣蒜伞、倒置蒜身'],
 'melon-umbrella':['umbrella','melon','西瓜保护伞','瓜皮伞缘与粗壮伞柄，造型待核'],
 flowerpot:['pot','clay','花盆','厚圆盆沿、泥土深度、陶土圈纹'],
 'v6-wall-flowerpot':['pot','nut','坚果花盆','粗糙坚果壳盆壁、敞口'],
 'cherry-repeater':['gun','cherry2','樱桃双发射手','樱桃射手同族头部和后叶，双发特征'],
 'ice-repeater':['gun','ice2','寒冰双发射手','冰蓝射头、冰棱与后叶'],
 'frost-repeater':['gun','ice2','寒冰双发射手','兼容经典配方ID'],
 'v10-ice-repeater':['gun','ice2','寒冰双发射手','兼容经典配方ID'],
 'ice-split':['gun','icesplit','寒冰裂荚射手','前后分枝的冰系射头'],
 'v10-ice-split':['gun','icesplit','寒冰裂荚射手','兼容经典配方ID'],
 'ice-gatling':['gun','icegatling','寒冰机枪射手','四管机枪器官与冰棱头盔'],
 'v10-ice-gatling':['gun','icegatling','寒冰机枪射手','兼容经典配方ID'],
 'threepeater':['gun','three','三线射手','三支高度不同的射击茎和三颗独立头'],
 'ice-three':['gun','icethree','寒冰三线射手','三个冰棱射头，独立茎和炮口'],
 'ice-shroom':['shroom','ice','寒冰菇','旧版实机见密集横向冰晶帽与青色短柄']
};
export const R15_IDS=Object.freeze([...Object.keys(defs),...R15C_IDS]);
export const isR15Art=id=>Object.hasOwn(defs,id)||R15C_IDS.includes(id);
export const R15_REFERENCE=Object.freeze({...Object.fromEntries(Object.keys(defs).map(id=>[id,{url:W+defs[id][2],note:defs[id][3]+'；原创近似，未完成4.2逐帧核验'}])),...R15C_REFERENCE});
const T=Math.PI*2;
function grad(c,x,y,r,p){const g=c.createRadialGradient(x-r*.31,y-r*.36,1,x,y,r);g.addColorStop(0,p[0]);g.addColorStop(.64,p[1]);g.addColorStop(1,p[2]);return g;}
function shape(c,f,fill,edge='#3d472a',w=2.4){c.beginPath();f(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,fill,edge=null,w=1.6,a=0){c.beginPath();c.ellipse(x,y,rx,ry,a,0,T);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function curve(c,f,edge,w=2){c.beginPath();f(c);c.strokeStyle=edge;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function line(c,points,edge,w=2){curve(c,q=>{q.moveTo(...points[0]);for(const p of points.slice(1))q.lineTo(...p);},edge,w);}
function leaf(c,x,y,a,s=1,p=P.leaf){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
 shape(c,q=>{q.moveTo(0,0);q.bezierCurveTo(12,-29,36,-27,48,-13);q.quadraticCurveTo(49,2,31,-4);q.quadraticCurveTo(22,10,0,0);},grad(c,21,-10,32,p),'#34572a',2.5);
 curve(c,q=>{q.moveTo(2,-2);q.quadraticCurveTo(19,-13,40,-16);},p[2],1.6);c.restore();}
function roots(c){leaf(c,0,0,-.14,.95);c.save();c.scale(-1,1);leaf(c,0,0,-.12,1);c.restore();}
function eyes(c,x,y,s=1,stern=false){for(const [dx,dy] of [[-9,1],[9,-2]]){oval(c,x+dx*s,y+dy*s,4.4*s,6.7*s,'#252a1c','#47502c',.75,-.12);oval(c,x+(dx-1.4)*s,y+(dy-2.4)*s,1.35*s,1.8*s,'#fffce4');}
 if(stern){line(c,[[x-15*s,y-12*s],[x-4*s,y-9*s]],'#434a29',2.5*s);line(c,[[x+3*s,y-8*s],[x+15*s,y-14*s]],'#434a29',2.5*s);}
 curve(c,q=>{q.moveTo(x-5*s,y+10*s);q.quadraticCurveTo(x,y+(stern?7:14)*s,x+5*s,y+9*s);},'#414129',1.8*s);}
function crystal(c,x,y,a,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
 shape(c,q=>{q.moveTo(-7,4);q.lineTo(-10,-12);q.lineTo(-4,-30);q.lineTo(9,-18);q.lineTo(11,-5);q.lineTo(6,7);},grad(c,-3,-11,27,P.ice),'#2c688e',1.8);
 line(c,[[-4,-30],[-2,-9],[-7,4]],'#d8fbff',1.7);c.restore();}
function garlic(c,w=35,h=53,p=P.garlic){shape(c,q=>{q.moveTo(-w,-4);q.bezierCurveTo(-w-7,-h*.43,-w*.58,-h*.56,-w*.28,-h*.85);q.quadraticCurveTo(-4,-h,1,-h-8);q.quadraticCurveTo(9,-h,16,-h*.76);q.bezierCurveTo(w*.6,-h*.46,w+7,-h*.38,w,0);q.quadraticCurveTo(0,10,-w,-4);},grad(c,-7,-h*.4,w*1.3,p),'#786a55',2.5);
 for(const v of [-.56,-.18,.25,.65])curve(c,q=>{q.moveTo(v*w*.35,-h*.87);q.bezierCurveTo(v*w*1.15,-h*.54,v*w*1.32,-h*.18,v*w,0);},'#b2a187',2);}
function corn(c,w=25,h=76,p=P.corn,ice=false){
 shape(c,q=>{q.moveTo(-w,0);q.bezierCurveTo(-w-5,-h*.43,-w*.73,-h*.95,0,-h);q.bezierCurveTo(w*.8,-h*.95,w+3,-h*.42,w,0);q.quadraticCurveTo(0,8,-w,0);},grad(c,-6,-h*.55,h*.8,p),'#756028',2.5);
 for(let j=0;j<8;j++)for(let i=-2;i<=2;i++){let width=w*(.8-.22*((j-3.5)/4)**2),x=i*width/2.7,y=-h+10+j*(h-13)/8;oval(c,x,y,Math.max(2,width/6),h/16,(i+j)%3?p[1]:p[0],p[2],.65);}
 if(ice){crystal(c,-w+6,-h*.55,-.65,.68);crystal(c,w-4,-h*.77,.45,.7);}
}
function melon(c,p=P.melon,w=42,h=28,facial=false){oval(c,0,0,w,h,grad(c,-11,-8,w*1.2,p),'#35572b',2.7,-.12);
 // The stripes follow the curvature of a single ellipsoid.
 c.save();c.beginPath();c.ellipse(0,0,w-1,h-1,-.12,0,T);c.clip();
 for(let k=-2;k<=2;k++){const yy=k*h*.48;curve(c,q=>{q.moveTo(-w-3,yy+8);q.bezierCurveTo(-18,yy-8,17,yy+7,w+5,yy-10);},p[0]+'9c',4.3);curve(c,q=>{q.moveTo(-w,yy+13);q.bezierCurveTo(-18,yy-2,15,yy+12,w+5,yy-4);},p[2]+'82',2.1);}
 c.restore();oval(c,-17,-13,13,4,'#ffffdb65',null,0,-.21);if(facial)eyes(c,11,-1,1.1,true);}
function cabbage(c,p=P.green,w=38,h=34,facial=true){oval(c,0,-2,w,h,grad(c,-8,-9,w*1.2,p),'#3b652d',2.7);
 for(const a of [-.82,.64,2.5]){c.save();c.rotate(a);shape(c,q=>{q.moveTo(-w*.75,-h*.55);q.bezierCurveTo(-w*1.1,-h*.2,-w*.97,h*.55,-w*.22,h*.9);q.quadraticCurveTo(w*.6,h*.4,w*.69,-h*.42);q.bezierCurveTo(w*.26,-h*.17,-w*.17,h*.19,-w*.75,-h*.55);},grad(c,-8,9,w,p),'#4b7d32',2);curve(c,q=>{q.moveTo(-w*.65,-h*.35);q.quadraticCurveTo(-w*.32,h*.7,w*.35,h*.3);},p[0],1.7);c.restore();}
 if(facial)eyes(c,12,-5,.96,true);}
function pultBody(c,k){roots(c);
 if(['corn','garliccorn','icecorn'].includes(k)){
  c.save();c.translate(12,-2);c.rotate(.09);
  if(k==='garliccorn'){garlic(c,33,51);c.translate(1,-9);}
  corn(c,25,77,k==='icecorn'?P.ice:P.corn,k==='icecorn');
  eyes(c,9,-36,1.05,true);
  leaf(c,-11,-2,2.8,.69,k==='icecorn'?P.ice:P.leaf);leaf(c,6,-2,-.95,.57,k==='icecorn'?P.ice:P.leaf);c.restore();
 }else if(['melon','winter','cabmelon','cornmelon','garlicmelon'].includes(k)){
  c.save();c.translate(11,-31);
  if(k==='winter')for(let j=0;j<7;j++)crystal(c,-28+j*9,17,Math.PI+(j-3)*.10,.75);
  if(k==='garlicmelon'){garlic(c,42,56);c.translate(0,-20);melon(c,P.garlic,37,24,false);for(let x=-24;x<=24;x+=12)curve(c,q=>{q.moveTo(x*.4,-20);q.quadraticCurveTo(x*1.25,1,x,20);},'#aa987a',1.8);eyes(c,12,0,1.05,true);}
  else if(k==='cornmelon'){melon(c,P.corn,41,29);for(let j=-2;j<=2;j++)for(let i=-3;i<=3;i++){if(i*i/12+j*j/5>1)continue;oval(c,i*10,j*10,5.2,5.1,(i+j)%3?'#f4c643':'#ffe99a','#ac7d26',.8);}eyes(c,13,0,1.07,true);}
  else if(k==='cabmelon'){melon(c,P.melon,37,29);for(const [x,y,a] of [[-24,8,2.55],[-8,19,-.35],[23,11,-.6]])leaf(c,x,y,a,.78);eyes(c,13,-4,1.02,true);}
  else melon(c,k==='winter'?P.ice:P.melon,42,28,true);
  c.restore();
 }else{
  c.save();c.translate(12,-30);
  if(k==='solar'){for(let i=0;i<13;i++){const a=i*T/13;oval(c,Math.cos(a)*29,Math.sin(a)*28,8,13,grad(c,Math.cos(a)*29,Math.sin(a)*28,15,P.corn),'#966426',1.6,a-Math.PI/2);}cabbage(c,P.green,31,29,false);oval(c,11,-3,21,23,grad(c,10,-3,27,P.corn),'#8c6726',2);eyes(c,13,-2,.96,true);}
  else if(k==='taco'){cabbage(c,P.green,38,31,false);c.save();c.translate(7,16);c.rotate(.21);corn(c,24,49);c.restore();leaf(c,-22,10,-1.2,.7);leaf(c,27,13,2.9,.73);eyes(c,15,-8,.92,true);}
  else if(k==='garliccab'){cabbage(c,P.green,38,31,false);c.save();c.translate(8,22);garlic(c,27,45);eyes(c,7,-26,1,true);c.restore();}
  else if(k==='magnet'){cabbage(c,P.green,37,31,false);c.save();c.translate(8,-11);c.rotate(.14);curve(c,q=>{q.moveTo(-22,-17);q.lineTo(-22,1);q.bezierCurveTo(-22,29,22,29,22,1);q.lineTo(22,-17);},'#3e4950',16);curve(c,q=>{q.moveTo(-22,-17);q.lineTo(-22,1);q.bezierCurveTo(-22,29,22,29,22,1);q.lineTo(22,-17);},'#cf5144',11);for(const x of [-22,22])oval(c,x,-17,8,9,'#c5d5d2','#526369',1.4);c.restore();eyes(c,6,10,.86,true);}
  else if(k==='icecab'){cabbage(c,P.ice,38,31,false);for(const [x,y,a] of [[-23,-11,-.8],[-9,-24,-.35],[9,-30,.13],[25,-14,.6]])crystal(c,x,y,a,.8);eyes(c,13,-1,1,true);}
  else cabbage(c,P.green,38,31);
  c.restore();
 }
}
function pultArm(c,k){const ice=['winter','icecorn','icecab'].includes(k),pal=ice?P.ice:P.leaf;
 // Thick curled spring grows from the back, keeping a distinct basket.
 for(const [color,w] of [[pal[2],11],[pal[1],7],[pal[0],2.3]])curve(c,q=>{q.moveTo(0,0);q.bezierCurveTo(-17,-4,14,-23,-8,-29);q.bezierCurveTo(-33,-37,-23,-53,-11,-45);q.bezierCurveTo(3,-31,-13,-31,-22,-41);q.bezierCurveTo(-38,-62,-34,-67,-43,-69);},color,w);
 c.save();c.translate(-43,-69);c.rotate(-.29);
 shape(c,q=>{q.moveTo(-29,-3);q.quadraticCurveTo(-22,18,0,19);q.quadraticCurveTo(23,16,29,-3);q.quadraticCurveTo(0,-15,-29,-3);},grad(c,-3,4,31,ice?P.ice:P.shell),'#64512b',2.4);
 oval(c,0,-4,28,9,'#776034','#604527',1.7);
 for(let i=-3;i<=3;i++)curve(c,q=>{q.moveTo(i*7,-1);q.quadraticCurveTo(i*6,10,i*5,15);},ice?'#4d8aa8':'#a67d3b',2.4);
 c.restore();
}
function payload(c,k){c.save();c.scale(.62,.62);
 if(k==='melon'||k==='winter'||k==='cabmelon'||k==='cornmelon'||k==='garlicmelon'){
  melon(c,k==='winter'?P.ice:k==='cornmelon'?P.corn:k==='garlicmelon'?P.garlic:P.melon,32,22);
  if(k==='cabmelon'){leaf(c,-25,4,-.8,.58);leaf(c,18,8,2.8,.52);}
  if(k==='garlicmelon')for(let x=-18;x<=18;x+=12)curve(c,q=>{q.moveTo(x*.4,-16);q.quadraticCurveTo(x*1.2,0,x,17);},'#b2a086',2);
  if(k==='cornmelon')for(let j=-1;j<=1;j++)for(let i=-2;i<=2;i++)oval(c,i*10,j*11,4.5,5,'#f3c247','#b48b29',.9);
 }else if(k==='corn'||k==='garliccorn'||k==='icecorn'){
  shape(c,q=>{q.moveTo(-12,-12);q.quadraticCurveTo(0,-20,14,-12);q.lineTo(7,13);q.quadraticCurveTo(0,19,-6,13);},grad(c,0,-4,22,k==='icecorn'?P.ice:k==='garliccorn'?P.garlic:P.corn),'#9a7232',2.2);
 }else if(k==='taco'){
  shape(c,q=>{q.moveTo(-26,6);q.bezierCurveTo(-20,-19,20,-21,26,6);q.quadraticCurveTo(0,22,-26,6);},grad(c,0,0,30,P.corn),'#a26d29',2.4);
  for(let i=-2;i<=2;i++)oval(c,i*9,-7,5,5,'#93b842','#527a2e',1);
 }else{
  cabbage(c,k==='icecab'?P.ice:k==='garliccab'?P.garlic:k==='solar'?P.corn:P.green,24,22,false);
  if(k==='magnet'){curve(c,q=>{q.moveTo(-10,-12);q.lineTo(-10,1);q.quadraticCurveTo(0,17,10,1);q.lineTo(10,-12);},'#c24739',5);}
 }
 c.restore();}
function stem(c,x,y,w=8){curve(c,q=>{q.moveTo(0,-1);q.quadraticCurveTo(x*.2,y*.53,x,y);},'#2f5c2b',w+3);curve(c,q=>{q.moveTo(-2,-1);q.quadraticCurveTo(x*.2-2,y*.53,x-2,y);},'#8ec44c',w*.38);}
function umbrellaBase(c,k){
 if(k==='garlic'){
  // Keep the inverted clove attached to its canopy. The old pivot at
  // -12 put the clove below the planting foot, leaving a visible gap.
  curve(c,q=>{q.moveTo(0,-4);q.quadraticCurveTo(-3,-34,0,-68);},'#827760',12);
  curve(c,q=>{q.moveTo(-2,-4);q.quadraticCurveTo(-5,-34,-2,-68);},'#f2e7cb',5);
  c.save();c.translate(0,-49);c.scale(1,-1);garlic(c,17,38);c.restore();
  eyes(c,1,-25,.68);
 }else if(k==='melon'){
  stem(c,0,-65,15);
  oval(c,0,-17,20,22,grad(c,-5,-18,31,P.melon),'#36592c',2.4);
  curve(c,q=>{q.moveTo(-11,-34);q.quadraticCurveTo(-17,-17,-10,1);},'#b7dd65',3.8);
  curve(c,q=>{q.moveTo(10,-34);q.quadraticCurveTo(15,-17,11,0);},'#b7dd65',3.5);
  eyes(c,3,-18,.84);
 }else {stem(c,0,-68,12);oval(c,0,-16,13,18,grad(c,0,-16,24,P.green),'#43632b',2);eyes(c,1,-18,.72);}
}
function umbrellaCanopy(c,k){
 if(k==='melon'){
  // A single curved rind canopy rather than tinted leaf-umbrella pieces.
  shape(c,q=>{q.moveTo(-57,11);q.bezierCurveTo(-61,-24,-33,-43,-2,-44);q.bezierCurveTo(28,-47,58,-28,58,11);q.quadraticCurveTo(36,22,18,15);q.quadraticCurveTo(0,28,-20,16);q.quadraticCurveTo(-40,23,-57,11);},grad(c,-16,-15,66,P.melon),'#35572b',3);
  c.save();c.beginPath();c.moveTo(-56,10);c.bezierCurveTo(-59,-22,-32,-42,-2,-43);c.bezierCurveTo(27,-45,57,-27,57,10);c.quadraticCurveTo(0,36,-56,10);c.clip();
  for(let x=-36;x<=36;x+=18)curve(c,q=>{q.moveTo(x*.25,-43);q.bezierCurveTo(x*.78,-26,x*1.25,-2,x*1.28,20);},'#b7de669e',6);
  c.restore();
  curve(c,q=>{q.moveTo(-55,10);q.quadraticCurveTo(0,36,55,10);},'#d7e789',4);
  leaf(c,0,-42,-2.6,.46);return;
 }
 for(let i=0;i<7;i++){const a=(i/6)*Math.PI-Math.PI;const x=Math.cos(a)*34,y=Math.sin(a)*14;
  c.save();c.translate(x,y);c.rotate((i-3)*.20);
  shape(c,q=>{q.moveTo(-5,-13);q.bezierCurveTo(-31,-9,-40,10,-29,27);q.quadraticCurveTo(-10,22,-3,37);q.bezierCurveTo(12,24,24,6,-5,-13);},grad(c,-8,3,40,k==='garlic'?P.garlic:k==='melon'?P.melon:P.leaf),k==='garlic'?'#897c60':'#396329',2.2);
  curve(c,q=>{q.moveTo(-5,-11);q.quadraticCurveTo(-11,8,-5,29);},k==='garlic'?'#ad9b7f':'#386c2d',1.7);c.restore();
 }
 oval(c,0,-12,13,7,k==='garlic'?'#f4e9d0':'#84b449','#4a6a32',1.6);
}
function pot(c,k){const p=k==='nut'?P.shell:['#f4af6c','#bd6436','#743d28'];
 shape(c,q=>{q.moveTo(-39,-38);q.lineTo(-29,-7);q.bezierCurveTo(-13,8,17,8,29,-7);q.lineTo(39,-38);q.closePath();},grad(c,-11,-21,48,p),'#6e4629',2.8);
 oval(c,0,-39,43,16,grad(c,0,-39,48,p),'#704326',2.6);oval(c,0,-39,34,11,'#4e3928','#92572f',2.2);
 for(let i=0;i<9;i++)oval(c,-25+i*6,-39+Math.sin(i*2)*4,1.9,1.2,'#a58051');
 curve(c,q=>{q.moveTo(-29,-17);q.quadraticCurveTo(0,-2,29,-17);},p[2],2.6);
 if(k==='nut')for(let i=0;i<8;i++)curve(c,q=>{const x=-24+i*6,y=-28+(i%3)*7;q.moveTo(x,y);q.quadraticCurveTo(x+2,y+4,x+5,y);},'#986535',1.6);
}
function gunHead(c,k){
 const ice=k!=='cherry2'&&k!=='three',p=ice?P.ice:P.green;
 if(ice)for(const [x,y,a,s] of [[-26,-12,-.8,.8],[-31,2,-1.4,1],[-24,16,-1.9,.83],[-7,-25,-.14,.65]])crystal(c,x,y,a,s);
 if(k==='cherry2'){oval(c,-22,-2,23,25,grad(c,-23,-4,30,P.red),'#662b29',2.4);leaf(c,-25,-18,-2.3,.6);leaf(c,-11,-26,-1.5,.5);}
 if(k==='icegatling'){
  oval(c,-12,0,32,27,grad(c,-13,-4,42,P.ice),'#365b76',2.6);
  shape(c,q=>{q.moveTo(-43,-4);q.bezierCurveTo(-49,-43,-9,-48,17,-25);q.quadraticCurveTo(30,-12,24,-7);q.lineTo(-43,-4);},grad(c,-14,-24,48,P.metal),'#34494f',2.8);
  for(const [x,y,a] of [[-30,-29,-.46],[-15,-36,.03],[1,-31,.45]])crystal(c,x,y,a,.67);
  eyes(c,-1,-2,.82,true);
  oval(c,24,1,23,23,grad(c,21,1,29,P.ice),'#365b76',2.6);
  for(const [x,y] of [[19,-11],[29,-4],[19,8],[29,15]]){
   shape(c,q=>{q.moveTo(x-3,y-6);q.lineTo(x+19,y-6);q.lineTo(x+20,y+5);q.lineTo(x-3,y+6);},grad(c,x+7,y,21,P.metal),'#36515f',1.5);
   oval(c,x+20,y,5.8,6.5,'#98c9dc','#36515f',1.4);oval(c,x+21,y,3,4,'#253f51');
  }
  return;
 }
 let fill=grad(c,-8,-8,39,p);
 if(k==='cherry2'){fill=c.createLinearGradient(-37,0,38,0);fill.addColorStop(0,'#ce5440');fill.addColorStop(.55,'#c5de5c');fill.addColorStop(1,'#76a835');}
 shape(c,q=>{q.moveTo(-34,3);q.bezierCurveTo(-41,-31,7,-39,27,-15);q.quadraticCurveTo(34,-12,40,-18);q.lineTo(42,18);q.quadraticCurveTo(34,12,26,15);q.bezierCurveTo(5,35,-26,31,-34,3);},fill,ice?'#355c7b':'#386028',2.5);
 oval(c,-14,-16,11,5,'#ffffff6f',null,0,-.4);eyes(c,8,-8,.79,true);
 oval(c,42,0,10,19,grad(c,42,0,24,p),'#3d5c39',2.6);oval(c,44,0,5.5,13,ice?'#275873':'#304a20','#547643',1.1);
}
function gunBase(c,k){roots(c);
 if(k==='three'||k==='icethree'){stem(c,-20,-53);stem(c,13,-85);stem(c,-14,-116);}
 else if(k==='icesplit'){stem(c,-24,-67);stem(c,13,-83);}
 else {stem(c,0,-69,10);leaf(c,-7,-31,-2.7,.5);}
}
function iceBody(c){shape(c,q=>{q.moveTo(-29,-3);q.quadraticCurveTo(-35,-30,-24,-48);q.quadraticCurveTo(0,-59,24,-48);q.quadraticCurveTo(34,-28,29,-3);q.quadraticCurveTo(0,8,-29,-3);},grad(c,-9,-29,45,P.ice),'#286780',2.8);oval(c,-12,-19,7,11,'#b5f6fc66',null,0,-.25);}
function iceHat(c){for(const [x,y,a,s] of [[-32,-7,-1.2,1.17],[-24,-15,-.95,1.27],[-14,-24,-.69,1.36],[0,-30,-.34,1.30],[13,-27,.18,1.13],[27,-13,.65,.98],[35,-5,1,.77]])crystal(c,x,y,a,s);
 for(const [x,y,a,s] of [[-24,5,-1.18,.87],[-9,-4,-.68,1.05],[7,-9,-.22,1],[22,2,.55,.86]])crystal(c,x,y,a,s);
}
const cache=new Map(),LIMIT=52;
function layer(c,id,draw){if(typeof document==='undefined'||typeof c.drawImage!=='function'){draw(c);return;}
 let img=cache.get(id);if(img)cache.delete(id);else{img=document.createElement('canvas');img.width=360;img.height=360;const d=img.getContext('2d');if(!d){draw(c);return;}d.scale(2,2);d.translate(90,150);draw(d);if(cache.size>=LIMIT)cache.delete(cache.keys().next().value);}
 cache.set(id,img);c.drawImage(img,-90,-150,180,180);
}
export function r15Pose(p={},time=0,reduced=false){
 const t=Number.isFinite(p.age)?p.age:time,attack=Math.max(0,Math.min(1,(p.attackFx||0)/.24));
 // Attack cycle: wind-up during the last 200 ms, launch at engine shot,
 // damped return and reload. This is an original, unmeasured timing curve.
 const ready=Number.isFinite(p.fireTimer)?p.fireTimer:1;
 const wind=attack===0?Math.max(0,Math.min(1,(.20-ready)/.20)):0;
 return {bob:reduced?0:Math.sin(t*2.4)*1.4,recoil:reduced?0:attack*5,arm:reduced?0:-.45*wind+1.06*attack,loaded:attack<.15,attack};
}
export function drawR15Plant(c,p,time=0,reduced=false){
 if(drawR15CPlant(c,p,time,reduced))return true;
 const def=defs[p?.id];if(!def)return false;const [type,k]=def,q=r15Pose(p,time,reduced);
 if(type==='pult'){
  // The arm pivot is fixed in the soil. The spoon and its payload share
  // one local transform, while the character body never rotates.
  c.save();c.translate(-11,-11);c.rotate(q.arm);
  layer(c,'arm:'+k,d=>pultArm(d,k));
  if(q.loaded){c.save();c.translate(-43,-81);c.rotate(-.29);layer(c,'payload:'+k,d=>payload(d,k));c.restore();}
  c.restore();layer(c,'pult:'+k,d=>pultBody(d,k));
 }else if(type==='umbrella'){
  layer(c,'umbbase:'+k,d=>umbrellaBase(d,k));
  c.save();c.translate(0,-68+q.bob);c.scale(1+q.attack*.13,1-q.attack*.09);layer(c,'umbtop:'+k,d=>umbrellaCanopy(d,k));c.restore();
 }else if(type==='pot')layer(c,'pot:'+k,d=>pot(d,k));
 else if(type==='shroom'){
  layer(c,'icebody',iceBody);c.save();c.translate(0,-46+q.bob*.5);c.scale(1+q.attack*.07,1-q.attack*.05);layer(c,'icehat',iceHat);c.restore();
 }else{
  layer(c,'gunbase:'+k,d=>gunBase(d,k));
  const positions=k==='three'||k==='icethree'?[[-20,-54,1,.72],[13,-87,1,.77],[-14,-119,1,.72]]:k==='icesplit'?[[-24,-67,-1,.74],[13,-83,1,.84]]:[[0,-70,1,1]];
  for(let i=0;i<positions.length;i++){const [x,y,side,scale]=positions[i];c.save();c.translate(x-side*q.recoil,y+q.bob*Math.cos(i*.9));c.scale(side*scale,scale);layer(c,'gunhead:'+k,d=>gunHead(d,k));c.restore();}
 }
 return true;
}
// The pult spoon releases near y-80; historical collision coordinates start
// at y-24. Blend the visual offset only during the first .18s of a fresh
// flight. A bouncing taco retains its actual collision position.
export function r15PayloadPosition(b){
 const d=defs[b?.artPlantId||b?.icon],elapsed=Math.max(0,b?.lobElapsed||0);
 if(!b?.lob||!d||d[0]!=='pult'||(b.artPlantId==='corn-taco'&&b.bouncesLeft<2))return {x:b.x,y:b.y};
 const t=Math.min(1,elapsed/.18),ease=(1-t)*(1-t);
 return {x:b.x,y:b.y-54*ease};
}
// Exposed only for visual dispatch; no damage or other physics are changed.
export function drawR15Payload(c,b){
 if(drawR15CStar(c,b))return true;
 if(!b?.lob||b.projectileKind)return false;
 const id=b.artPlantId||b.icon,d=defs[id];if(!d||d[0]!=='pult')return false;
 const k=d[1];
 const pos=r15PayloadPosition(b);c.save();c.translate(pos.x,pos.y);c.rotate((b.lobElapsed||0)*4.8);layer(c,'payload:'+k,q=>payload(q,k));c.restore();return true;
}

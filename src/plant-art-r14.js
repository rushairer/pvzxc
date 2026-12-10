// Original redraws based on the visible community BWIKI cards and older
// gameplay images. No card art is embedded. References record observation,
// not a claim of 4.2 frame identity or measured similarity.
const WIKI='https://wiki.biligame.com/pvzrh/';
const peaChart=WIKI+'融合图鉴/主线/豌豆射手';
const nutChart=WIKI+'融合图鉴/主线/向日葵';
export const R14_REFERENCE=Object.freeze({
 'solar-pea':{url:peaChart,note:'双枝：左低向日葵，右高金色豌豆头（所见卡面；旧版有单头）'},
 'cherry-shooter':{url:peaChart,note:'前绿后红头部、后部叶片，单个炮口'},
 'pea-nut':{url:peaChart,note:'宽厚不规则果壳、左后小芽、右上短圆炮口、白色圆眼'},
 'pea-chomper':{url:peaChart,note:'长形紫绿颚、背部尖刺、下方绿叶'},
 'puff-pea':{url:peaChart,note:'圆弧绿色菌帽、低矮绿色菌柄、小型右侧喷口'},
 'ice-pea':{url:peaChart,note:'冰蓝豌豆头，后部呈冰晶扇形，绿色茎叶'},
 'snowpea':{url:peaChart,note:'同寒冰射手的兼容身份，使用相同造型'},
 'solar-nut':{url:nutChart,note:'根据旧版实机图：金黄色坚果壳、宽眼与花瓣，非光滑椭圆'},
 'wall':{url:'https://www.bilibili.tv/video/4793735171543057',note:'旧版实机：粗糙金褐外壳、向右白圆眼、细小嘴巴'},
 'cherry-nut':{url:WIKI+'废稿与卫星',note:'参考旧版红色坚果轮廓；新版细节待核实'},
 'v6-wall-ice-shroom':{url:'https://pvz-fusion.com/plants/',note:'旧版图鉴浅蓝坚果和冰晶，当前版本待核实'},
 'potato-nut':{url:'https://pvz-fusion.com/plants/',note:'旧版图鉴：金褐粗糙坚果、顶部引信与土块底座'},
 'giant-nut':{url:WIKI+'巨型坚果',note:'独立厚重外壳与裂纹；旧版参考，4.2待验收'},
 'pea-mine':{url:peaChart,note:'独立矮身土豆炮口和埋地底座；旧版参考'},
 'solar-mine':{url:nutChart,note:'金黄扁身、花瓣边缘、地雷引信；旧版参考'},
 'cherry-mine':{url:WIKI+'樱桃土豆雷',note:'樱桃质地、埋地引信；旧版参考'},
 'solar-chomper':{url:nutChart,note:'花瓣围绕大嘴花头，独立上下颚；旧版参考'},
 'cherry-chomper':{url:WIKI+'樱桃大嘴花',note:'红色巨颚与叶脉，独立上下颚；旧版参考'},
 'nut-chomper':{url:WIKI+'大嘴坚果',note:'一体坚果厚壳与吞噬口；旧版参考'},
 'potato-chomper':{url:WIKI+'土豆大嘴花',note:'低位一体土豆头与巨颚，轮廓原创近似'}
});
export const R14_ART_IDS=Object.freeze(Object.keys(R14_REFERENCE));
export const isR14Art=id=>Object.hasOwn(R14_REFERENCE,id);
const TAU=Math.PI*2,C='#302923';
const colors={
 pea:['#ecff96','#98d83e','#498e24'],
 gold:['#fff6a0','#e9bf20','#ae8016'],
 ice:['#efffff','#82d8f4','#328cb2'],
 leaf:['#b6ed54','#52aa28','#176329'],
 cherry:['#ffc397','#cf5332','#8b2026'],
 nut:['#f5dc86','#b88c3a','#80612d'],
 rednut:['#fbb17b','#c64b30','#82322b'],
 icenut:['#d4fcff','#71cbe5','#3488ae'],
 purple:['#e1b2ef','#a055ba','#552c77']
};
const limit=(x,a,b)=>Math.max(a,Math.min(b,x));
function grad(c,x,y,r,p){const g=c.createRadialGradient(x-r*.34,y-r*.4,1,x,y,r);g.addColorStop(0,p[0]);g.addColorStop(.65,p[1]);g.addColorStop(1,p[2]);return g;}
function shape(c,fn,fill,stroke=C,width=2.3){c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,fill,stroke=null,width=1.7,a=0){c.beginPath();c.ellipse(x,y,rx,ry,a,0,TAU);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}}
function curve(c,fn,col,w=2){c.beginPath();fn(c);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function line(c,pts,col,w=2){curve(c,q=>{q.moveTo(...pts[0]);for(const p of pts.slice(1))q.lineTo(...p);},col,w);}
function leaf(c,x,y,angle,scale=1){c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);
 shape(c,q=>{q.moveTo(0,0);q.bezierCurveTo(1,-17,21,-29,40,-24);q.bezierCurveTo(47,-19,43,-7,37,-6);q.quadraticCurveTo(32,-13,27,-4);q.quadraticCurveTo(16,7,0,0);},grad(c,16,-15,32,colors.leaf),'#234726',2.4);
 curve(c,q=>{q.moveTo(2,-1);q.quadraticCurveTo(17,-16,33,-19);},'#397a2b',1.8);c.restore();}
function roots(c){leaf(c,0,0,-.16,1);c.save();c.scale(-1,1);leaf(c,0,0,-.12,1);c.restore();leaf(c,0,-5,-1.5,.64);}
function stem(c,x,h,thick=7){curve(c,q=>{q.moveTo(0,-4);q.quadraticCurveTo(x*.28,-h*.52,x,-h);},'#29522a',thick+3);curve(c,q=>{q.moveTo(-2,-4);q.quadraticCurveTo(x*.28-2,-h*.52,x-2,-h);},'#82bc45',Math.max(2,thick*.45));}
function blackEye(c,x,y,rx=4.1,ry=6){oval(c,x,y,rx,ry,'#20271b','#3f4425',.6,-.15);oval(c,x-1,y-ry*.36,rx*.29,ry*.28,'#f8ffe3');}
function whiteEye(c,x,y,rx,ry){oval(c,x,y,rx,ry,'#fffde3','#60492a',1.4,-.06);oval(c,x+rx*.24,y-.3,Math.max(1,rx*.19),Math.max(1.4,ry*.19),'#4a3425');}
function iceCrystal(c,x,y,s,angle){c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);shape(c,q=>{q.moveTo(-8,6);q.lineTo(-12,-10);q.lineTo(-5,-30);q.lineTo(8,-18);q.lineTo(11,-4);q.lineTo(6,8);},grad(c,-3,-11,25,colors.ice),'#356782',1.8);line(c,[[-5,-30],[-2,-8],[-8,6]],'#e2fcff',1.5);c.restore();}
function head(c,kind){
 const p=kind==='gold'?colors.gold:kind==='ice'?colors.ice:colors.pea;
 if(kind==='ice')for(const [x,y,a,s] of [[-24,-18,-.6,.83],[-31,-5,-1.1,1],[-28,11,-1.9,.93],[-15,21,-2.1,.73]])iceCrystal(c,x,y,s,a);
 if(kind==='cherry')oval(c,-21,1,22,25,grad(c,-26,-5,30,colors.cherry),'#633626',2.5);
 let fill=grad(c,-10,-8,44,p);
 if(kind==='cherry'){
  fill=c.createLinearGradient(-39,0,33,-8);fill.addColorStop(0,'#b2372d');fill.addColorStop(.25,'#e49b4b');fill.addColorStop(.51,'#cce94f');fill.addColorStop(1,'#85be35');
 }
 shape(c,q=>{q.moveTo(-33,3);q.bezierCurveTo(-41,-24,-17,-38,7,-30);q.bezierCurveTo(24,-28,31,-14,34,-14);q.quadraticCurveTo(42,-14,46,-20);q.lineTo(47,19);q.quadraticCurveTo(41,11,33,15);q.bezierCurveTo(15,40,-25,34,-33,3);},fill,kind==='ice'?'#315776':'#344624',2.6);
 oval(c,-15,-18,10,5,'#ffffff78',null,0,-.43);
 blackEye(c,7,-11,4.2,5.9);blackEye(c,19,-16,2.9,4.6);
 oval(c,47,0,10,20,grad(c,47,0,24,p),kind==='ice'?'#315776':'#344624',2.6);
 oval(c,48,0,6,14,kind==='gold'?'#544012':kind==='ice'?'#1e506c':'#274718','#4b5529',1.4);
 oval(c,44,-12,3.4,3.5,p[0]);
 if(kind==='cherry'){
  leaf(c,-25,-20,-2.62,.56);leaf(c,-19,-23,-1.55,.52);leaf(c,-28,-13,2.8,.48);
 }else if(kind==='gold'){leaf(c,-25,-19,-2.5,.37);leaf(c,-5,-31,-1.5,.4);}
}
function sunflower(c){
 for(let i=0;i<15;i++){const a=i*TAU/15;c.save();c.rotate(a);
  shape(c,q=>{q.moveTo(-5,-23);q.bezierCurveTo(-11,-42,-3,-46,3,-43);q.quadraticCurveTo(13,-39,6,-23);},grad(c,0,-34,17,colors.gold),'#754a1c',1.7);c.restore();}
 oval(c,0,0,28,25,grad(c,-3,-5,35,['#ebbd68','#bd782b','#7a4623']),'#684220',2.7,-.09);
 blackEye(c,-8,-4,2.7,5.2);blackEye(c,9,-4,2.7,5.2);
 curve(c,q=>{q.moveTo(-14,9);q.bezierCurveTo(-8,19,8,17,15,7);},'#6b3d22',2.7);
 oval(c,-13,-16,7,3,'#ffdc8966',null,0,-.28);
}
function nutShape(c,palette){
 shape(c,q=>{q.moveTo(-38,-7);q.quadraticCurveTo(-49,-21,-44,-42);q.bezierCurveTo(-44,-72,-32,-96,-13,-102);q.bezierCurveTo(1,-114,20,-101,27,-89);q.quadraticCurveTo(42,-78,39,-61);q.quadraticCurveTo(48,-46,43,-30);q.quadraticCurveTo(41,-9,27,-2);q.quadraticCurveTo(16,8,2,3);q.quadraticCurveTo(-14,9,-24,1);q.quadraticCurveTo(-34,4,-38,-7);},grad(c,-14,-57,78,palette),'#594328',3);
 // Irregular shell edges and shallow embossed seams, not a symmetrical oval.
 shape(c,q=>{q.moveTo(-15,-99);q.bezierCurveTo(-36,-92,-43,-62,-38,-30);q.quadraticCurveTo(-39,-11,-20,1);q.bezierCurveTo(-29,-25,-21,-39,-28,-57);q.quadraticCurveTo(-27,-86,-15,-99);},palette[2]+'66','#796033',1.7);
 for(const [x,y,z] of [[-26,-79,1],[-19,-61,1],[-28,-42,1],[-16,-24,1.3],[1,-16,1],[21,-23,1],[12,-38,.8],[28,-48,1],[-4,-89,.8],[13,-94,.6],[-12,-8,.7],[28,-12,.7],[-32,-15,.65],[3,-45,.6]]){
  curve(c,q=>{q.moveTo(x-4*z,y-2*z);q.quadraticCurveTo(x-1*z,y+4*z,x+5*z,y);},palette[2],1.7*z);
  curve(c,q=>{q.moveTo(x-2*z,y-3*z);q.lineTo(x+3*z,y-3*z);},palette[0]+'95',1.2*z);
 }
 oval(c,-19,-87,7,11,palette[0]+'5c',null,0,.56);
}
function damageLevel(p){const hp=p.maxHp>0?p.hp/p.maxHp:1;return hp<1/3?2:hp<2/3?1:0;}
function nut(c,id,damage){
 const p=id==='cherry-nut'?colors.rednut:id==='v6-wall-ice-shroom'?colors.icenut:id==='solar-nut'?colors.gold:colors.nut;
 if(id==='solar-nut')for(let k=0;k<14;k++){const a=k*TAU/14;c.save();c.translate(-1,-52);c.rotate(a);oval(c,0,-46,9,15,grad(c,0,-46,18,colors.gold),'#8c591c',1.9);c.restore();}
 if(id==='v6-wall-ice-shroom')for(const [x,y,s,a] of [[-25,-84,1,-.45],[-9,-99,1.05,-.1],[15,-93,1.1,.4],[35,-70,.8,1],[-37,-60,.7,-1],[-35,-24,.65,-1.3],[32,-18,.8,1.1]])iceCrystal(c,x,y,s,a);
 if(id==='potato-nut'){for(const [x,y] of [[-41,-4],[-28,-2],[-15,3],[0,4],[18,4],[34,0],[42,-6]])oval(c,x,y,10,7,'#98623e','#65432a',1.8);}
 if(id==='pea-nut'){c.save();leaf(c,-35,-76,-2.0,.38);c.restore();}
 nutShape(c,p);
 if(id==='cherry-nut'){whiteEye(c,-4,-67,9,10);whiteEye(c,20,-70,8,10);curve(c,q=>{q.moveTo(-14,-83);q.lineTo(5,-78);},'#632b2c',3);}
 else if(id==='pea-nut'){
  whiteEye(c,-6,-75,8.7,10.2);whiteEye(c,11,-82,6.9,8.5);
 }else if(id==='giant-nut'){whiteEye(c,-8,-73,11,13);whiteEye(c,18,-73,11,13);line(c,[[-21,-89],[-7,-84]],'#66512f',3);line(c,[[12,-84],[30,-90]],'#66512f',3);}
 else{whiteEye(c,-2,-68,11,12);whiteEye(c,22,-67,11,11.5);}
 curve(c,q=>{q.moveTo(0,-49);q.quadraticCurveTo(7,-46,12,-51);},'#5e4128',2.0);
 if(id==='potato-nut'){line(c,[[1,-99],[1,-112]],'#8c8975',5);oval(c,1,-118,9,8,grad(c,1,-118,11,colors.cherry),'#8a4329',1.8);}
 if(damage>0)line(c,[[-21,-101],[-12,-87],[-23,-69],[-15,-54]],'#5c4127',3.0);
 if(damage>1)line(c,[[40,-45],[28,-39],[33,-22],[17,-14],[11,1]],'#553b25',3.3);
}
function nutCannon(c){
 shape(c,q=>{q.moveTo(19,-87);q.quadraticCurveTo(34,-88,42,-96);q.lineTo(45,-61);q.quadraticCurveTo(32,-69,17,-67);},grad(c,24,-80,29,colors.nut),'#60462a',2.5);
 oval(c,45,-79,10,19,grad(c,45,-79,23,colors.nut),'#60462a',2.7);
 oval(c,46,-79,6,13,'#4c3a1e','#866027',1.2);
 oval(c,43,-91,3,3,'#fff0aa');
}
function chompHead(c,upper){
 if(upper){
  for(const [x,y,a] of [[-33,-22,-.82],[-22,-36,-.35],[-7,-39,0],[8,-34,.4],[23,-26,.65]]){
   c.save();c.translate(x,y);c.rotate(a);shape(c,q=>{q.moveTo(-6,5);q.quadraticCurveTo(-6,-3,0,-15);q.quadraticCurveTo(7,-4,7,6);},'#c0d8a1','#46623b',1.5);c.restore();
  }
  shape(c,q=>{q.moveTo(-42,-2);q.bezierCurveTo(-49,-29,-14,-47,15,-32);q.bezierCurveTo(30,-23,36,-7,53,-15);q.quadraticCurveTo(55,-5,45,3);q.quadraticCurveTo(13,-3,-3,10);q.quadraticCurveTo(-28,14,-42,-2);},grad(c,-10,-15,53,colors.purple),'#36452a',2.7);
  // Green continuous lip, with separate ivory teeth. Purple dorsal skin stays
  // attached to the same jaw; no extra pea/sunflower heads.
  shape(c,q=>{q.moveTo(-34,-6);q.quadraticCurveTo(-20,5,-7,1);q.quadraticCurveTo(20,-9,49,-10);q.lineTo(50,0);q.quadraticCurveTo(18,2,-2,11);q.quadraticCurveTo(-27,18,-34,-6);},'#72ac49','#2e5031',2.1);
  for(let k=0;k<9;k++){const x=-21+k*8,y=7-Math.min(k,5)*1.7;shape(c,q=>{q.moveTo(x,y-3);q.lineTo(x+3,y+6);q.lineTo(x+7,y-4);},'#f4f3c9','#756d4c',.8);}
  oval(c,43,-12,3,2,'#32432e');
 }else{
  shape(c,q=>{q.moveTo(-31,0);q.bezierCurveTo(-16,10,6,13,28,2);q.quadraticCurveTo(43,-8,53,-2);q.quadraticCurveTo(49,21,23,27);q.bezierCurveTo(-5,32,-29,21,-31,0);},grad(c,3,15,45,colors.leaf),'#33452b',2.7);
  for(let k=0;k<8;k++){let x=-11+k*8,y=19-Math.max(0,k-1)*1.8;shape(c,q=>{q.moveTo(x,y);q.lineTo(x+4,y-8);q.lineTo(x+7,y);},'#fff2cf','#6d6950',.75);}
 }
}
function puffStem(c){shape(c,q=>{q.moveTo(-14,1);q.quadraticCurveTo(-24,-10,-16,-25);q.quadraticCurveTo(0,-35,19,-25);q.quadraticCurveTo(26,-17,17,-2);q.quadraticCurveTo(2,10,-14,1);},grad(c,-3,-12,26,colors.pea),'#354d25',2.2);}
function puffCap(c){shape(c,q=>{q.moveTo(-32,0);q.bezierCurveTo(-32,-20,-14,-39,2,-36);q.bezierCurveTo(19,-36,35,-20,36,-4);q.quadraticCurveTo(16,10,-23,5);q.quadraticCurveTo(-29,3,-32,0);},grad(c,-6,-17,40,colors.pea),'#3b4c24',2.3);
 oval(c,-13,-20,8,4,'#ffffd18c',null,0,-.4);curve(c,q=>{q.moveTo(-30,-2);q.quadraticCurveTo(-7,9,32,-4);},'#739b25',1.7);
 leaf(c,-6,-33,-2.5,.26);}
function puffMuzzle(c){oval(c,23,-12,10,9,grad(c,23,-12,13,colors.pea),'#3b4c24',1.7);oval(c,31,-12,4.5,8,'#9acb3d','#3b4c24',1.5);oval(c,32,-12,2.1,5.3,'#304524');blackEye(c,8,-15,2.8,3.5);}
const cache=new Map(),MAX=40;
function layer(c,k,draw){
 if(typeof document==='undefined'||typeof c.drawImage!=='function'){draw(c);return;}
 let im=cache.get(k);if(im)cache.delete(k);else{
  im=document.createElement('canvas');im.width=320;im.height=416;const g=im.getContext('2d');if(!g){draw(c);return;}
  g.scale(2,2);g.translate(80,144);draw(g);
  if(cache.size>=MAX)cache.delete(cache.keys().next().value);
 }cache.set(k,im);c.drawImage(im,-80,-144,160,208);
}
export function r14Pose(p={},time=0,reduced=false,phase=0){const t=(Number.isFinite(p.age)?p.age:time)+phase;const attack=limit((p.attackFx||0)/.24,0,1);return {bob:reduced?0:Math.sin(t*2.6)*1.8,angle:reduced?0:Math.sin(t*2.4+.4)*.04,recoil:reduced?0:attack*5,attack,t};}
export function drawR14Plant(c,p,time=0,reduced=false){
 const id=p?.id;if(!isR14Art(id))return false;
 const pose=r14Pose(p,time,reduced);
 if(id==='solar-pea'){
  // Observed current card is a branched plant, not the old petal-ring head.
  layer(c,'solar:root',q=>{stem(q,-25,53);stem(q,19,82);roots(q);leaf(q,12,-37,-.45,.42);});
  c.save();c.translate(-25,-55+pose.bob*.5);c.rotate(-pose.angle);c.scale(.76,.76);layer(c,'flower',sunflower);c.restore();
  c.save();c.translate(16-pose.recoil,-83+pose.bob);c.rotate(pose.angle);c.scale(.82,.82);layer(c,'goldhead',q=>head(q,'gold'));c.restore();
 }else if(['cherry-shooter','ice-pea','snowpea'].includes(id)){
  const kind=id==='cherry-shooter'?'cherry':'ice';
  layer(c,'pea:stem',q=>{stem(q,0,61);roots(q);});c.save();c.translate(-7-pose.recoil,-65+pose.bob);c.rotate(pose.angle);layer(c,kind+'head',q=>head(q,kind));c.restore();
 }else if(['pea-mine','solar-mine','cherry-mine'].includes(id)){
  layer(c,id+':soil',q=>mineFusion(q,id,0));
  c.save();c.translate(-pose.recoil*.5,0);layer(c,id+':head',q=>mineFusion(q,id,1));c.restore();
  if(id!=='pea-mine'&&(p.age??time)>=(p.armedAt||16)){c.save();c.translate(0,pose.bob*.4);layer(c,id+':fuse',q=>mineFusion(q,id,2));c.restore();}
 }else if(['solar-chomper','cherry-chomper','nut-chomper','potato-chomper'].includes(id)){
  layer(c,id+':root:'+damageLevel(p),q=>fusionMouthRoot(q,id,damageLevel(p)));
  const gape=p.digestTimer>0?.06+.11*Math.sin(pose.t*9):.12+pose.attack*.48;
  c.save();c.translate(id==='nut-chomper'?4:0,id==='nut-chomper'?-62:id==='potato-chomper'?-34:-60+pose.bob);
  oval(c,8,3,34,16+gape*18,'#482a29','#432f27',2.4);
  for(const upper of [true,false]){c.save();c.translate(-22,upper?-2:7);c.rotate(upper?-gape:gape*.62);c.translate(22,upper?2:-7);layer(c,id+':'+upper,q=>fusionJaw(q,id,upper));c.restore();}c.restore();
 }else if(id==='giant-nut'){
  c.save();c.scale(1.08,1.23);layer(c,id+':'+damageLevel(p),q=>nut(q,'giant-nut',damageLevel(p)));c.restore();
 }else if(id==='pea-chomper'){
  layer(c,'chomp:root',q=>{stem(q,-13,58,10);roots(q);leaf(q,-10,-33,-2.4,.54);});
  c.save();c.translate(-5,-62+pose.bob);c.rotate(pose.angle);
  const chew=p.digestTimer>0?.09+.07*Math.sin(pose.t*14):.07;
  const gape=chew+pose.attack*.29;
  oval(c,5,4,36,13+gape*14,'#43263a','#3c4729',2.4);
  c.save();c.translate(-16,-2);c.rotate(-gape);c.translate(16,2);layer(c,'chomp:upper',q=>chompHead(q,true));c.restore();
  c.save();c.translate(-15,8);c.rotate(gape*.65);c.translate(15,-8);layer(c,'chomp:lower',q=>chompHead(q,false));c.restore();c.restore();
 }else if(id==='puff-pea'){
  const n=limit(Math.trunc(p.stacks)||1,1,3),pos=n===1?[[0,0]]:n===2?[[-22,-11],[22,4]]:[[-23,-18],[23,-16],[0,7]];
  for(let i=0;i<pos.length;i++){const q=r14Pose(p,time,reduced,i*.43);c.save();c.translate(...pos[i]);if(n>1)c.scale(.76,.76);
   layer(c,'puffpea:stem',puffStem);c.save();c.translate(-q.recoil*.42,0);layer(c,'puffpea:muzzle',puffMuzzle);c.restore();
   c.save();c.translate(0,-23+q.bob*.55);c.rotate(q.angle);layer(c,'puffpea:cap',puffCap);c.restore();c.restore();}
 }else{
  layer(c,id+':'+damageLevel(p),q=>nut(q,id,damageLevel(p)));
  if(id==='pea-nut'){c.save();c.translate(-pose.recoil*.75,0);layer(c,'nut:cannon',nutCannon);c.restore();}
 }
 return true;
}

function mineFusion(c,id,part){
 const solar=id==='solar-mine',pea=id==='pea-mine',p=solar?colors.gold:pea?colors.nut:colors.rednut;
 if(part===0){for(const [x,y,r] of [[-40,0,11],[-30,-4,13],[-13,2,9],[8,2,11],[26,1,13],[40,-3,10]])oval(c,x,y,r,7,grad(c,x,y,15,['#c69b65','#9a6c42','#63482e']),'#6c4b2e',1.8);return;}
 if(part===2){line(c,[[1,-46],[1,-63]],'#8f7f57',4);oval(c,1,-67,10,10,grad(c,1,-67,15,solar?colors.gold:colors.cherry),'#754629',2);if(!solar)leaf(c,7,-64,-.9,.27);return;}
 if(solar)for(let i=0;i<11;i++){const a=Math.PI+i*Math.PI/10;c.save();c.translate(Math.cos(a)*36,-10+Math.sin(a)*30);c.rotate(a+Math.PI/2);oval(c,0,-5,7,12,grad(c,0,-5,16,colors.gold),'#875b24',1.6);c.restore();}
 shape(c,q=>{q.moveTo(-43,-4);q.bezierCurveTo(-47,-30,-28,-48,-8,-48);q.bezierCurveTo(13,-53,38,-40,43,-23);q.quadraticCurveTo(50,-3,34,0);q.quadraticCurveTo(-4,7,-43,-4);},grad(c,-13,-27,52,p),'#5b4827',2.8);
 for(const [x,y] of [[-24,-31],[-33,-16],[-14,-12],[23,-13],[27,-30],[-7,-39]])oval(c,x,y,2.4,1.7,p[2]);
 if(pea){shape(c,q=>{q.moveTo(8,-43);q.quadraticCurveTo(30,-49,42,-53);q.lineTo(43,-24);q.quadraticCurveTo(31,-30,11,-26);},grad(c,23,-38,30,colors.gold),'#65512a',2.2);oval(c,43,-38,9,16,grad(c,43,-38,17,colors.gold),'#65512a',2.5);oval(c,44,-38,5,11,'#503919');blackEye(c,-6,-30,4,6);blackEye(c,9,-33,3,4);}
 else{blackEye(c,-10,-24,5,7);blackEye(c,11,-24,5,7);curve(c,q=>{q.moveTo(-4,-10);q.quadraticCurveTo(2,-6,8,-11);},'#6a4028',2);}
}
function fusionMouthRoot(c,id,damage){if(id==='potato-chomper'){mineFusion(c,'pea-mine',0);return;}if(id==='nut-chomper'){nutShape(c,colors.nut);if(damage)line(c,[[-25,-94],[-16,-79],[-24,-60]],'#6a4928',3);if(damage>1)line(c,[[35,-32],[18,-19],[20,0]],'#6a4928',3);return;}stem(c,-6,61,11);roots(c);leaf(c,-12,-32,-2.5,.56);}
function fusionJaw(c,id,upper){
 const solar=id==='solar-chomper',nutty=id==='nut-chomper'||id==='potato-chomper',p=solar?colors.gold:nutty?colors.nut:colors.cherry;
 if(solar&&upper)for(let i=0;i<10;i++){const a=1.8+i*.37;c.save();c.translate(-13+Math.cos(a)*31,Math.sin(a)*28);c.rotate(a-Math.PI/2);oval(c,0,0,7,12,grad(c,0,-4,14,colors.gold),'#805623',1.6);c.restore();}
 if(upper){shape(c,q=>{q.moveTo(-36,2);q.bezierCurveTo(-45,-20,-25,-43,4,-36);q.bezierCurveTo(30,-32,35,-14,53,-19);q.quadraticCurveTo(54,-7,44,-3);q.quadraticCurveTo(12,1,-2,10);q.quadraticCurveTo(-26,14,-36,2);},grad(c,-8,-18,55,p),'#563a2d',2.9);oval(c,-13,-23,10,5,p[0]+'99',null,0,-.4);if(id==='potato-chomper'){for(let i=0;i<9;i++){const x=-25+(i*17)%44,y=-29+(i*11)%20;oval(c,x,y,2.7,1.9,p[2]);}line(c,[[2,-34],[2,-48]],'#8c8772',4);oval(c,2,-54,8,8,grad(c,2,-54,12,colors.cherry),'#8a4329',1.8);}whiteEye(c,-13,-13,8,10);line(c,[[-24,-26],[-6,-22]],p[2],2.4);}
 else{shape(c,q=>{q.moveTo(-27,2);q.quadraticCurveTo(3,15,27,2);q.quadraticCurveTo(45,-7,52,-3);q.bezierCurveTo(42,25,20,29,-7,27);q.quadraticCurveTo(-28,22,-27,2);},grad(c,0,14,46,p),'#563a2d',2.8);}
 for(let i=0;i<8;i++){const x=-19+i*9,y=upper?6-Math.min(i,6)*1.6:15-Math.min(i,6)*1.9;shape(c,q=>{q.moveTo(x,y);q.lineTo(x+3.6,y+(upper?10:-10));q.lineTo(x+7,y);},'#f6e8bd','#746044',1);}
}

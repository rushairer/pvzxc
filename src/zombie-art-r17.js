import {zombieLimbPose} from './animation.js';
// Original articulated studies, based on community almanac and older gameplay.
// No game sprites are embedded. Timing and proportions remain provisional.
export const R17_ZOMBIE_IDS=Object.freeze(['garg','zomboni','catapult','imp','bobsled','pogo','yeti','ducky','duck-cone','duck-bucket','bungee']);
const ids=new Set(R17_ZOMBIE_IDS),T=Math.PI*2;
const skin=['#d1d9a6','#829774','#4b6152'],cloth=['#76818a','#424c5b','#26303d'],leather=['#9b765b','#604437','#342b29'],metal=['#f3f0dc','#a9b1b4','#64727c'];
export const isR17Zombie=id=>ids.has(id);
export function r17ZombiePose(z={},reduced=false){const g=zombieLimbPose(z,reduced),t=z.anim||0;const amplitude=g.stopped?0:z.slow>0?.58:1;
 return {...g,wheel:reduced?0:(z.x||0)/18,throw:g.stopped?0:Math.max(0,Math.min(1,(z.catapultFx||0)/.55)),bounce:Math.sin(t*9)*2*amplitude,
  float:Math.sin(t*3.2)*2.2*amplitude,suspension:Math.sin(t*2.5)*.032*amplitude,driver:Math.sin(t*4.1)*amplitude};}
function g(c,x,y,r,p){const a=c.createRadialGradient(x-r*.3,y-r*.45,1,x,y,r);a.addColorStop(0,p[0]);a.addColorStop(.63,p[1]);a.addColorStop(1,p[2]);return a;}
function shape(c,f,fill,edge='#30382e',w=2.5){c.beginPath();f(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function poly(c,a,f,e,w){shape(c,q=>a.forEach((v,i)=>i?q.lineTo(...v):q.moveTo(...v)),f,e,w);}
function ell(c,x,y,rx,ry,f,e='#30382e',w=2,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,T);c.fillStyle=f;c.fill();if(e){c.strokeStyle=e;c.lineWidth=w;c.stroke();}}
function line(c,a,f,w=3){c.beginPath();a.forEach((v,i)=>i?c.lineTo(...v):c.moveTo(...v));c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function bar(c,a,b,r,p){line(c,[a,b],'#323a32',r+4);line(c,[a,b],g(c,(a[0]+b[0])/2,(a[1]+b[1])/2,r*2,p),r);}
function face(c,bite=0,cap=false){
 shape(c,q=>{q.moveTo(-23,0);q.bezierCurveTo(-35,-14,-27,-38,-11,-43);q.bezierCurveTo(12,-55,35,-33,31,-10);q.lineTo(22,10);q.quadraticCurveTo(16,29,-8,23);q.lineTo(-25,13);q.quadraticCurveTo(-31,8,-23,0);},g(c,0,-13,43,skin));
 line(c,[[-19,-31],[-12,-35],[1,-32]],'#536a54',2);line(c,[[0,-45],[3,-50],[4,-45]],'#39463a',1.5);line(c,[[15,-43],[21,-49]],'#39463a',1.5);
 ell(c,-19,-14,10,12,'#f6f0bd');ell(c,4,-12,15,17,'#fff6c7');ell(c,-21,-14,2.4,3.2,'#262925',null);ell(c,0,-13,3,3.8,'#262925',null);
 ell(c,-27,0,2.3,3.8,'#36483b',null);ell(c,-19,1,2.3,3.6,'#36483b',null);
 shape(c,q=>{q.moveTo(-23,7);q.quadraticCurveTo(-5,4,13,10);q.lineTo(18,17+bite*9);q.quadraticCurveTo(-2,22+bite*10,-23,15);},'#493b32','#354236',2);
 for(let i=0;i<4;i++)poly(c,[[-20+i*7,8],[-15+i*7,8],[-16+i*7,13],[-20+i*7,13]],'#f1e6b8','#68634d',.7);
 for(let i=0;i<3;i++)ell(c,1+i*7,17+bite*5,2.5,2.5,'#dcd5ae',null);
 line(c,[[13,22],[3,24],[-10,22]],'#bac59a',2);
 if(cap){shape(c,q=>{q.moveTo(-30,-28);q.bezierCurveTo(-38,-54,14,-62,29,-38);q.lineTo(31,-27);q.quadraticCurveTo(0,-34,-30,-28);},g(c,0,-42,36,['#eb7760','#ad3431','#66272a']),'#512925');for(let x=-23;x<26;x+=7)line(c,[[x,-34],[x+2,-27]],'#782a28',2);ell(c,20,-53,8,8,'#b93f37','#64292a');}
}
function head(c,x,y,s,bite=0,cap=false){c.save();c.translate(x,y);c.scale(s,s);face(c,bite,cap);c.restore();}
function wheel(c,x,y,r,a,spoke=false){ell(c,x,y,r,r,g(c,x,y,r,['#66676c','#38343e','#191c22']),'#1f2225',2.5);ell(c,x,y,r*.72,r*.72,g(c,x,y,r,metal),'#444951',2);c.save();c.translate(x,y);c.rotate(a);for(let i=0;i<(spoke?12:5);i++){c.rotate(T/(spoke?12:5));line(c,[[r*.24,0],[r*.62,0]],'#535d63',spoke?2:3);}ell(c,0,0,r*.23,r*.23,'#89959b','#4f565b');c.restore();}
function ball(c,x,y,r){ell(c,x,y,r,r,g(c,x,y,r,['#ffc070','#c56c30','#8c4227']),'#60351f',1.6);c.beginPath();c.ellipse(x,y,r*.45,r,0,0,T);c.strokeStyle='#754222';c.lineWidth=1.5;c.stroke();line(c,[[x-r,y],[x+r,y]],'#754222',1.5);}
function driver(c,x,y,cap,q){c.save();c.translate(x,y);shape(c,a=>{a.moveTo(-22,-68);a.quadraticCurveTo(11,-91,33,-66);a.lineTo(41,-15);a.lineTo(-7,-6);a.lineTo(-29,-35);},g(c,3,-44,62,cloth),'#303643',3);poly(c,[[-8,-69],[-17,-45],[1,-49],[6,-65]],'#9dada3','#354347',1.7);const elbow=[-17+q.driver*3,-35-q.driver*2-q.bite*3],hand=[-42-q.bite*2,-35+q.driver*.8];bar(c,[19,-57],elbow,17,cloth);bar(c,elbow,hand,10,skin);ell(c,hand[0]-3,hand[1],9,7,g(c,hand[0]-3,hand[1],12,skin));c.save();c.translate(-8+q.driver*1.4,-92+q.driver*.9);c.rotate(q.driver*.035-q.bite*.035);c.scale(1.05,1.05);face(c,q.bite,cap);c.restore();line(c,[[26,-21],[5,-15],[0,-38]],'#242e39',3);c.restore();}
function garg(c,z,q){
 // Reference: the Fusion almanac's hunched Gargantuar, low asymmetric head,
 // torn sleeveless vest, rope harness and bolted horizontal utility pole.
 const olive=['#b1bb8d','#788866','#50634d'],shade=['#a1ae80','#657858','#3b4e3c'],vest=['#a5816c','#715047','#463936'],denim=['#8191a7','#4b566e','#30384f'];
 ell(c,-1,7,61,12,'#263d275e',null);const a=q.step*9;
 for(const [x,dx,l] of [[-30,a,q.liftLeft],[35,-a,q.liftRight]]){const lift=l*8;shape(c,k=>{k.moveTo(x-23,-82);k.quadraticCurveTo(x+4,-85,x+23,-71);k.lineTo(x+dx+17,-15-lift);k.lineTo(x+dx-17,-12-lift);k.lineTo(x+dx-25,-37);},g(c,x,-51,49,denim),'#343d45',3);line(c,[[x-18,-53],[x+5,-43],[x+dx-5,-20]],'#8994a0',2);c.save();c.translate(0,-lift);poly(c,[[x+dx-19,-16],[x+dx+17,-19],[x+dx+20,-7],[x+dx+9,3],[x+dx-37,3],[x+dx-40,-6],[x+dx-28,-16]],g(c,x+dx-10,-7,34,leather),'#372f29',3);line(c,[[x+dx-36,-5],[x+dx+14,-4]],'#a07e61',2);c.restore();}
 // Bucket and harness on the rear shoulder; imp stays in the bucket.
 shape(c,k=>{k.moveTo(42,-185);k.quadraticCurveTo(72,-191,87,-174);k.lineTo(79,-127);k.quadraticCurveTo(52,-115,42,-133);},g(c,64,-156,37,metal),'#414b46',3);ell(c,64,-178,24,10,'#38413c','#899186',2.8);line(c,[[45,-148],[79,-139]],'#6c5b34',5);
 if(!z.thrown){c.save();c.translate(60,-165);c.scale(.64,.64);imp(c,{...q,step:0,liftLeft:0,liftRight:0,arm:0});c.restore();}else ell(c,64,-178,19,6,'#2d3530');
 // The shoulders rise ABOVE the head, giving a genuinely hunched outline.
 shape(c,k=>{k.moveTo(-61,-129);k.bezierCurveTo(-42,-174,-11,-187,30,-185);k.bezierCurveTo(63,-192,78,-163,70,-121);k.quadraticCurveTo(64,-89,53,-68);k.quadraticCurveTo(12,-47,-27,-67);k.quadraticCurveTo(-55,-75,-61,-129);},g(c,0,-118,90,olive),'#35463a',3.5);
 shape(c,k=>{k.moveTo(-43,-163);k.lineTo(-18,-181);k.lineTo(-10,-173);k.lineTo(9,-184);k.lineTo(17,-174);k.lineTo(38,-176);k.lineTo(24,-150);k.lineTo(32,-140);k.lineTo(15,-130);k.lineTo(9,-105);k.lineTo(32,-89);k.lineTo(25,-76);k.quadraticCurveTo(-12,-65,-42,-84);k.lineTo(-48,-109);k.lineTo(-59,-121);},g(c,-18,-120,72,vest),'#4d3933',3);
 line(c,[[-41,-105],[-13,-91],[17,-93],[56,-108],[80,-140]],'#79582d',7);line(c,[[-41,-106],[-13,-92],[17,-94],[56,-109],[80,-141]],'#cb9c4f',2.5);line(c,[[-44,-126],[-15,-115],[16,-118],[63,-133],[82,-158]],'#9c7237',5);for(let i=0;i<7;i++)line(c,[[-37+i*11,-103+Math.sin(i)*5],[-35+i*11,-98+Math.sin(i)*5]],'#5d4729',1.3);
 for(const [x,y] of [[-16,-167],[4,-153],[-29,-99]])poly(c,[[x,y],[x+9,y+3],[x+5,y+12],[x-3,y+7]],'#68775a','#4c4037',1.5);
 // Far arm is visible beneath the cheek, with actual sleeve/hand contact.
 bar(c,[-43,-120],[-61,-61],20,shade);ell(c,-62,-55,14,19,g(c,-62,-55,20,olive),'#3c4d3b',2.4);
 c.save();c.translate(-45,-153+q.step*1.8);c.rotate(-.16+q.step*.025);
 shape(c,k=>{k.moveTo(-35,4);k.quadraticCurveTo(-42,-13,-33,-24);k.bezierCurveTo(-29,-49,-10,-58,12,-48);k.bezierCurveTo(31,-43,38,-23,26,2);k.lineTo(22,21);k.quadraticCurveTo(6,35,-16,25);k.lineTo(-32,17);},g(c,-8,-13,53,olive),'#344337',3.3);
 shape(c,k=>{k.moveTo(-34,-24);k.quadraticCurveTo(-18,-47,3,-48);k.quadraticCurveTo(19,-48,24,-37);k.quadraticCurveTo(4,-36,-4,-25);k.quadraticCurveTo(-22,-17,-34,-24);},'#62755b','#3e5040',2);for(const [x,y] of [[-25,-39],[-15,-49],[-2,-52],[12,-48]])line(c,[[x,y],[x-3,y-8],[x+2,y-9]],'#344337',2);
 ell(c,-26,-10,9.4,11.5,'#f0eac2','#51604a',2);ell(c,4,-9,17,19,'#fff4ce','#53624a',2.4);ell(c,-28,-9,2,2.5,'#34392d',null);ell(c,0,-8,2.6,3.2,'#34392d',null);ell(c,-19,5,2.8,4.5,'#455840',null);ell(c,-10,5,2.3,3.7,'#455840',null);
 shape(c,k=>{k.moveTo(-26,16);k.quadraticCurveTo(-4,10,17,17);k.lineTo(18,21+q.bite*7);k.quadraticCurveTo(2,25+q.bite*7,-24,22);},'#3d362d','#364538',2.4);for(let i=0;i<5;i++)poly(c,[[-23+i*7.7,15],[-17+i*7.7,15],[-18+i*7.7,20],[-23+i*7.7,20]],'#eee6c4','#6e7056',.9);line(c,[[-22,27],[-6,30],[9,28]],'#a6b48b',2);c.restore();
 // The near shoulder/arm and pole rotate about the shoulder on actual smash.
 c.save();c.translate(33,-145);c.rotate(-q.bite*1.10+q.arm*.11);
 shape(c,k=>{k.moveTo(-8,-27);k.bezierCurveTo(21,-38,40,-16,39,14);k.quadraticCurveTo(45,44,29,59);k.quadraticCurveTo(34,77,17,97);k.quadraticCurveTo(-6,104,-19,87);k.quadraticCurveTo(-25,70,-17,51);k.bezierCurveTo(-30,25,-33,-12,-8,-27);},g(c,-5,22,78,shade),'#394d3b',3.8);line(c,[[11,-16],[19,-1],[10,21],[13,36]],'#a1af80',3.2);line(c,[[24,29],[16,45],[22,59]],'#657e57',3);line(c,[[-19,19],[-12,34],[-15,46]],'#52674c',2.2);
 c.save();c.translate(0,88);c.rotate(.06);shape(c,k=>{k.moveTo(-117,-12);k.lineTo(101,-11);k.lineTo(114,-3);k.lineTo(108,3);k.lineTo(115,8);k.lineTo(97,13);k.lineTo(-113,13);k.quadraticCurveTo(-121,4,-117,-12);},g(c,-4,0,110,['#b58a56','#8e5b36','#573623']),'#493124',3);for(let i=0;i<5;i++)line(c,[[-108,-7+i*3],[-48,-8+i*3],[26,-6+i*3],[91,-8+i*3]],i%2?'#674126':'#bd8c57',1.6);for(const x of [-103,-72]){poly(c,[[x-8,-32],[x+7,-34],[x+9,32],[x-8,32]],g(c,x,-10,36,['#c79762','#825434','#573b29']),'#4d3427',3);for(const y of [-23,22]){ell(c,x,y,6,5,gradBolt(c,x,y),'#474d48',1.4);line(c,[[x-2,y-2],[x+2,y+2]],'#555f5a',1);}}
 ell(c,-88,-8,15,18,g(c,-88,-8,23,olive),'#41563e',2.5);c.restore();
 shape(c,k=>{k.moveTo(-13,75);k.quadraticCurveTo(5,66,20,79);k.lineTo(22,100);k.quadraticCurveTo(13,112,6,104);k.quadraticCurveTo(-2,116,-10,107);k.quadraticCurveTo(-20,106,-21,96);},g(c,0,92,25,olive),'#40553e',2.8);for(const x of [-10,0,10])line(c,[[x,86],[x+1,100]],'#617751',2.4);c.restore();
}
function gradBolt(c,x,y){return g(c,x,y,8,['#e9e7d0','#a1aaa0','#656f69']);}
function imp(c,q){const a=q.step*6;for(const x of [-10,10]){const dx=x<0?a:-a,lift=(x<0?q.liftLeft:q.liftRight)*5;bar(c,[x,-26],[x-dx*.35,-14-lift*.4],10,cloth);bar(c,[x-dx*.35,-14-lift*.4],[x+dx,-4-lift],9,cloth);ell(c,x+dx-5,-1-lift,10,5,'#57443b');}shape(c,k=>{k.moveTo(-21,-58);k.quadraticCurveTo(0,-68,22,-54);k.lineTo(21,-26);k.lineTo(-20,-24);},g(c,0,-43,35,['#e58b73','#a23e37','#68312b']),'#5e2e2b');bar(c,[17,-49],[-4-q.arm*4,-38],9,skin);bar(c,[-4-q.arm*4,-38],[-22-q.arm*7-q.bite*5,-33-q.bite*4],8,skin);head(c,-6,-72,.73,q.bite);}
function vehicle(c,z,q,ice){
 ell(c,0,8,94,12,'#243b2860',null);
 if(ice){
  driver(c,47,-45,true,q);poly(c,[[15,-49],[81,-52],[87,-17],[54,-4],[13,-4]],g(c,48,-27,62,['#88b8e5','#396da6','#294668']),'#35475e',3);
  shape(c,k=>{k.moveTo(-96,-29);k.lineTo(-94,-88);k.quadraticCurveTo(-85,-105,-63,-110);k.lineTo(19,-123);k.lineTo(28,-40);k.lineTo(18,-16);k.lineTo(-79,-16);},g(c,-37,-70,95,metal),'#505c68',3);
  poly(c,[[-94,-53],[24,-56],[24,-19],[12,-6],[-86,-6],[-100,-18]],g(c,-40,-27,86,['#7eadd7','#376baf','#2e436d']),'#364b6a',3);poly(c,[[-94,-88],[-68,-107],[20,-121],[20,-106],[-63,-92]],'#fcf8e7','#657181',1.6);
  poly(c,[[-72,-83],[-10,-94],[-10,-85],[-52,-66],[-6,-72],[-5,-64],[-76,-52],[-76,-61],[-35,-80],[-72,-74]],'#b74538','#78392e',1.2);line(c,[[-92,-43],[14,-43]],'#e1e9eb',3);poly(c,[[28,-17],[89,-17],[97,-1],[46,1]],'#477cb7','#344e72',2);
  wheel(c,-66,-8,21,q.wheel);wheel(c,17,-8,21,q.wheel);line(c,[[-96,-17],[-87,-13]],'#d4d8cd',5);line(c,[[47,-8],[73,-8]],'#8db6d3',4);
 }else{
  driver(c,-20,-35,false,q);poly(c,[[-91,-40],[81,-43],[97,-7],[-84,-4]],g(c,-12,-23,105,leather),'#473c36',3);line(c,[[-86,-24],[79,-23]],'#bd966e',3);poly(c,[[-100,-47],[-87,-36],[-77,-4],[-94,3],[-107,-15]],'#558f45','#2b5d31',3);for(let i=0;i<3;i++)line(c,[[-102,-37+i*11],[-83,-25+i*11]],'#87bd57',3);
  for(let i=0;i<3;i++)ball(c,36+i*18,-58-(i===1?10:0),17);poly(c,[[25,-55],[89,-55],[84,-25],[30,-27]],g(c,53,-39,42,metal),'#5d6266',2.8);for(let i=0;i<6;i++)line(c,[[32+i*9,-50],[34+i*8,-30]],'#687075',3);line(c,[[27,-44],[85,-44]],'#f5f1df',3);
  wheel(c,-59,-8,21,q.wheel);wheel(c,70,-14,32,q.wheel,true);
  c.save();c.translate(-63,-51);c.rotate(-q.throw*.95);line(c,[[0,0],[105,-99],[126,-91]],'#31363c',10);line(c,[[0,-2],[104,-101]],'#8e9392',3);ell(c,128,-85,16,22,g(c,128,-85,25,metal),'#4b5356',2.5,-.65);if(!(z.catapultFx>0))ball(c,128,-102,12);c.restore();ell(c,-63,-51,12,12,'#909c9d','#343d3d');for(let i=0;i<4;i++)ell(c,-49,-35-i*6,11,4,'#b34a3e','#683b35');
 }
 if(z.hp<z.maxHp*.66){line(c,[[-80,-40],[-64,-29],[-73,-20]],'#41474c',2);ell(c,-67,-42,7,4,'#514a44',null);}
}
const SMALL_WALKER_TYPES=new Set(['pogo','yeti','ducky','duck-cone','duck-bucket','bungee']);
const walkerCache=new Map(),WALKER_CACHE_LIMIT=64,WW=132,WH=196,WX=66,WY=184;
export const r17WalkerCacheSize=()=>walkerCache.size;
const walkerPalette={
 pogo:['#a1aab0','#515f6e','#293741'],
 yeti:['#f6f5e8','#c7d6d6','#839ca4'],
 ducky:['#a5aab4','#596573','#303d47'],
 bungee:['#a7947c','#74624f','#463e36']
};
function boot(c,x,y,heading=0,k=1){
 c.save();c.translate(x,y);c.rotate(heading);c.scale(k,k);
 shape(c,z=>{z.moveTo(-14,-4);z.quadraticCurveTo(-17,-9,-8,-10);z.lineTo(5,-13);z.quadraticCurveTo(13,-12,14,-5);z.lineTo(17,1);z.quadraticCurveTo(10,6,-17,5);z.quadraticCurveTo(-20,2,-14,-4);},g(c,-4,-4,18,leather),'#302a28',2.2);
 line(c,[[-15,3],[13,3]],'#967a61',1.5);
 for(let j=0;j<2;j++)line(c,[[-4+j*5,-7],[1+j*5,-6]],'#bdab94',1);
 c.restore();
}
function walkerHand(c,x,y,k=1){
 c.save();c.translate(x,y);c.scale(k,k);
 ell(c,0,0,8,6,g(c,-1,-2,10,skin),'#40513d',1.3);
 for(let i=0;i<3;i++)line(c,[[-7,-3+i*3],[-3,-3+i*3]],'#657b57',1);
 c.restore();
}
function smallWalkerDirect(c,q,kind){
 const p=walkerPalette[kind]||cloth,fur=kind==='yeti',a=q.step*8;
 ell(c,0,4,31,6,'#263e2b40',null);
 // Back leg and front leg use independent knee and ankle articulation.
 for(const x of [15,-15]){
  const dx=x<0?a:-a,lift=(x<0?q.liftLeft:q.liftRight)*7,kx=x-dx*.55,ky=-26-lift*.4;
  bar(c,[x,-47],[kx,ky],14,p);bar(c,[kx,ky],[x+dx,-7-lift],12,p);
  line(c,[[x-3,-44],[kx-3,ky],[x+dx-3,-8-lift]],p[0],1.5);
  if(fur){for(let i=0;i<2;i++)poly(c,[[kx+5,ky-7+i*6],[kx+11,ky-3+i*6],[kx+5,ky+2+i*6]],p[0],p[2],.75);}
  boot(c,x+dx-4,-2-lift,(x<0?q.liftLeft:q.liftRight)*-.10,.86);
 }
 c.save();c.translate(q.step*.9,0);
 // Far arm swings before the coat, near arm swings after it.
 const farHand=[-33+q.arm*10-q.bite*7,-75-q.bite*3];
 bar(c,[-21,-99],[-28+q.arm*5,-86],12,p);
 bar(c,[-28+q.arm*5,-86],farHand,9,skin);walkerHand(c,...farHand,.8);
 shape(c,k=>{k.moveTo(-28,-111);k.quadraticCurveTo(4,-128,33,-106);k.quadraticCurveTo(35,-77,27,-43);k.quadraticCurveTo(0,-35,-23,-43);k.quadraticCurveTo(-29,-72,-28,-111);},g(c,0,-75,47,p),'#35434a',2.8);
 if(fur){
  for(let i=0;i<5;i++){const x=-20+i*10,y=-110+(i%2)*4;poly(c,[[x,y],[x+4,y+10],[x+10,y+2]],p[0],p[2],.8);}
  for(let i=0;i<4;i++)line(c,[[-15,-86+i*9],[-9,-80+i*9],[-5,-85+i*9]],'#a9bbc0',1.2);
 }else{
  poly(c,[[-12,-112],[8,-114],[11,-80],[-9,-75]],g(c,0,-93,29,['#eee5cb','#c5b998','#827d70']),'#52616c',1.3);
  poly(c,[[-22,-112],[-11,-114],[-15,-102],[-4,-90],[-18,-68]],p[1],p[2],1.2);
  poly(c,[[19,-112],[8,-114],[15,-101],[7,-90],[21,-67]],p[0],p[2],1.1);
  line(c,[[-5,-77],[-2,-63],[-1,-45]],p[2],1.6);
  for(const y of [-74,-60,-48]){ell(c,9,y,2.5,2.5,'#d9c6a0',p[2],1);ell(c,8,y-1,.8,.8,'#fff5d9',null);}
  line(c,[[-19,-48],[-10,-52]],p[0],1.3);
 }
 const elbow=[8-q.arm*6,-78-q.bite*3],hand=[-11-q.arm*10-q.bite*8,-68-q.bite*4];
 bar(c,[23,-96],elbow,15,p);bar(c,elbow,hand,11,fur?metal:skin);walkerHand(c,...hand);
 c.save();c.translate(-6,-132+q.bite*1.3);c.rotate(q.head*.045-q.bite*.055);face(c,q.bite);c.restore();
 c.restore();
}
// 3× static rasterization of each quantized body pose reuses the detailed
// gradient and path work. Accessories, bounce, vehicle and attack overlays
// remain live, and the bounded cache is shared by the three duck identities.
function smallWalker(c,q,kind){
 if(typeof document==='undefined'||typeof document.createElement!=='function'||typeof c.drawImage!=='function'){smallWalkerDirect(c,q,kind);return;}
 const key=[kind,q.step,q.liftLeft,q.liftRight,q.arm,q.head,q.bite].join(':');
 let cv=walkerCache.get(key);
 if(cv){walkerCache.delete(key);walkerCache.set(key,cv);}
 else{
  cv=document.createElement('canvas');cv.width=WW*3;cv.height=WH*3;
  const g=cv.getContext('2d');if(!g){smallWalkerDirect(c,q,kind);return;}
  g.scale(3,3);g.translate(WX,WY);smallWalkerDirect(g,q,kind);
  if(walkerCache.size>=WALKER_CACHE_LIMIT)walkerCache.delete(walkerCache.keys().next().value);
  walkerCache.set(key,cv);
 }
 c.drawImage(cv,-WX,-WY,WW,WH);
}
export function drawR17Zombie(c,z,reduced=false){if(!isR17Zombie(z?.type))return false;const q=r17ZombiePose(z,reduced);if(SMALL_WALKER_TYPES.has(z.type)){const gait=zombieLimbPose(z,reduced,12);Object.assign(q,gait,{bite:Math.round(gait.bite*4)/4});}c.save();switch(z.type){case 'garg':garg(c,z,q);break;case 'zomboni':vehicle(c,z,q,true);break;case 'catapult':vehicle(c,z,q,false);{const b=catapultBallPose(z,reduced);if(b){c.save();c.translate(b.x-z.x,b.y-z.y);c.rotate(b.angle);ball(c,0,0,12);c.restore();}}break;case 'imp':imp(c,q);break;case 'bobsled':for(let i=2;i>=0;i--){c.save();c.translate((i-1)*36,-22);c.scale(.72,.72);driver(c,0,0,true,q);c.restore();}shape(c,k=>{k.moveTo(-88,-35);k.quadraticCurveTo(-102,-13,-75,2);k.lineTo(82,0);k.lineTo(92,-33);k.lineTo(-55,-31);},g(c,0,-17,92,['#f28e79','#b63e39','#762b30']),'#622f31',3);line(c,[[-80,3],[77,3]],'#aab7c0',6);break;case 'pogo':c.save();const compression=q.stopped?0:(1-Math.abs(q.bounce)/2)*6;c.translate(0,-17-Math.abs(q.bounce)*3);smallWalker(c,q,'pogo');line(c,[[0,-65],[0,9+compression]],'#596860',11);line(c,[[-2,-62],[-2,9+compression]],'#dbe3da',3);line(c,[[-25,-57],[24,-57]],'#726047',8);line(c,[[-24,-59],[23,-59]],'#d9cb9c',2);for(let i=0;i<4;i++)ell(c,0,-6+i*(5+compression/4),9,3,g(c,-3,-6+i*5,12,metal),'#626761',1.4);ell(c,0,12+compression,14,5,'#544b3c');c.restore();break;case 'yeti':c.save();c.scale(1.15,1.15);smallWalker(c,q,'yeti');for(let i=0;i<10;i++){const y=-110+i*7;poly(c,[[28,y],[39,y+8],[27,y+13]],'#cedbdc','#90a7ac',1.3);poly(c,[[-26,y],[-37,y+7],[-25,y+14]],'#e5e9df','#a0b2b2',1.3);}c.restore();break;case 'duck-cone':case 'duck-bucket':case 'ducky':c.translate(0,q.float);smallWalker(c,q,'ducky');ell(c,0,-25,54,26,g(c,0,-25,54,['#ffe990','#ecb745','#c58235']),'#92622b',3);ell(c,-7,-34,32,7,'#fff5aa78',null,0,-.08);line(c,[[27,-12],[37,-19],[45,-28]],'#c78b3b',1.6);ell(c,-42,-43,21,19,'#f5ce5b','#8b632b',2.4);ell(c,-47,-47,3,4,'#36302a',null);poly(c,[[-62,-42],[-79,-36],[-61,-31]],'#e68d36','#9c5d2c',2);if(z.armor>0&&z.type==='duck-cone'){poly(c,[[-34,-146],[-12,-197],[12,-146]],'#e99a36','#945829',3);line(c,[[-41,-146],[19,-146]],'#aa612a',7);}else if(z.armor>0&&z.type==='duck-bucket'){shape(c,k=>{k.moveTo(-36,-177);k.lineTo(19,-177);k.lineTo(12,-143);k.lineTo(-28,-143);},g(c,-12,-163,35,metal),'#515c5b',3);ell(c,-8,-177,28,7,'#b7c2bd','#515c5b',2);}break;case 'bungee':{const sway=q.suspension*90;line(c,[[sway,-175],[0,-365]],'#685443',5);c.save();c.translate(sway,-37);c.rotate(q.suspension+.06*q.step);smallWalker(c,q,'bungee');line(c,[[-22,-85],[23,-47]],'#af8054',7);line(c,[[23,-85],[-22,-47]],'#af8054',7);c.restore();break;}}c.restore();return true;}
export const R17_ZOMBIE_HEIGHT=Object.freeze({garg:239,zomboni:179,catapult:180,imp:107,bobsled:146,pogo:198,yeti:200,ducky:174,'duck-cone':198,'duck-bucket':180,bungee:226});

// A visual-only ball travels from the released spoon to the target chosen by
// the engine. Existing damage timing and collision are deliberately unchanged.
export function catapultBallPose(z={},reduced=false){
 if(z.type!=='catapult'||reduced||Number.isFinite(z.deathElapsed)||!(z.catapultFx>0)||![z.catapultStartX,z.catapultTargetX,z.y].every(Number.isFinite))return null;
 const t=1-Math.max(0,Math.min(1,z.catapultFx/.55)),a=-.95;
 const fromX=z.catapultStartX-63+128*Math.cos(a)+102*Math.sin(a),fromY=z.y-51+128*Math.sin(a)-102*Math.cos(a);
 return {x:fromX+(z.catapultTargetX-fromX)*t,y:fromY+(z.y-35-fromY)*t-55*Math.sin(t*Math.PI),angle:t*Math.PI*3};
}

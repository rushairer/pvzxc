// Original articulated studies, based on community almanac and older gameplay.
// No game sprites are embedded. Timing and proportions remain provisional.
export const R17_ZOMBIE_IDS=Object.freeze(['garg','zomboni','catapult','imp','bobsled','pogo','yeti','ducky','bungee']);
const ids=new Set(R17_ZOMBIE_IDS),T=Math.PI*2;
const skin=['#d1d9a6','#829774','#4b6152'],cloth=['#76818a','#424c5b','#26303d'],leather=['#9b765b','#604437','#342b29'],metal=['#f3f0dc','#a9b1b4','#64727c'];
export const isR17Zombie=id=>ids.has(id);
export function r17ZombiePose(z={},reduced=false){const stop=reduced||z.frozen>0||z.butter>0||z.rageLeft>0,t=z.anim||0;return {step:stop||z.eating?0:Math.sin(t*5.2),bite:reduced?0:Math.max(0,Math.min(1,(z.biteFx||0)/.3)),wheel:(z.x||0)/18,throw:stop?0:Math.max(0,Math.min(1,(z.catapultFx||0)/.55)),bounce:stop?0:Math.sin(t*9)*2};}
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
function driver(c,x,y,cap,q){c.save();c.translate(x,y);shape(c,a=>{a.moveTo(-22,-68);a.quadraticCurveTo(11,-91,33,-66);a.lineTo(41,-15);a.lineTo(-7,-6);a.lineTo(-29,-35);},g(c,3,-44,62,cloth),'#303643',3);poly(c,[[-8,-69],[-17,-45],[1,-49],[6,-65]],'#9dada3','#354347',1.7);bar(c,[19,-57],[-17,-35],17,cloth);bar(c,[-17,-35],[-42,-35],10,skin);ell(c,-45,-35,9,7,g(c,-45,-35,12,skin));head(c,-8,-92,1.05,q.bite,cap);line(c,[[26,-21],[5,-15],[0,-38]],'#242e39',3);c.restore();}
function garg(c,z,q){
 ell(c,0,7,56,12,'#263d275e',null);const a=q.step*10;
 for(const [x,dx] of [[-30,a],[32,-a]]){bar(c,[x,-70],[x+dx,-10],27,cloth);shape(c,k=>{k.moveTo(x+dx-21,-17);k.lineTo(x+dx+11,-16);k.lineTo(x+dx+19,-2);k.quadraticCurveTo(x+dx-5,9,x+dx-31,1);},g(c,x+dx,-4,30,leather),'#312d2b',3);}
 // A huge hunched torso, not a scaled normal suit. The carrier stays behind.
 if(!z.thrown){ell(c,56,-160,28,31,g(c,56,-160,35,metal),'#4d4a43',3);line(c,[[34,-153],[77,-144]],'#9b7c42',5);c.save();c.translate(53,-177);c.scale(.63,.63);imp(c,{...q,step:0});c.restore();}
 shape(c,k=>{k.moveTo(-57,-100);k.bezierCurveTo(-68,-149,-40,-182,9,-179);k.bezierCurveTo(53,-183,76,-151,71,-111);k.lineTo(55,-65);k.lineTo(19,-52);k.lineTo(-27,-61);k.lineTo(-52,-82);},g(c,8,-116,85,leather),'#302e2b',3.5);
 poly(c,[[-44,-155],[-20,-145],[-26,-131],[-4,-138],[4,-116],[-19,-101],[-48,-103]],g(c,-24,-126,42,skin),'#414c39',2);
 line(c,[[-46,-93],[-14,-80],[33,-77],[62,-90]],'#9a7c4c',7);line(c,[[-43,-93],[-11,-82],[33,-79],[58,-90]],'#d1b37b',2);
 for(const [x,y] of [[15,-149],[37,-117],[9,-63]])poly(c,[[x,y],[x+12,y+5],[x+3,y+15]],'#879379','#494638',1.5);
 c.save();c.translate(-36,-166+q.step*1.8);c.rotate(-.12+q.step*.035);c.scale(1.45,1.45);face(c,q.bite);c.restore();
 // The far hand and the thick near arm drive the telegraph pole together.
 c.save();c.translate(29,-135);c.rotate(-q.bite*1.22+q.step*.055);
 shape(c,k=>{k.moveTo(-2,-20);k.bezierCurveTo(25,-27,37,-5,30,26);k.bezierCurveTo(33,52,18,77,-1,84);k.quadraticCurveTo(-25,78,-17,51);k.lineTo(-19,15);k.quadraticCurveTo(-22,-10,-2,-20);},g(c,3,22,66,skin),'#3f5143',3.5);
 line(c,[[10,-5],[15,15],[6,37]],'#b5c096',4);line(c,[[19,39],[12,56]],'#62765e',2);line(c,[[-9,48],[-15,59]],'#455744',2);
 c.save();c.translate(-9,76);c.rotate(.12);poly(c,[[-100,-12],[70,-12],[81,8],[-105,12]],g(c,-25,0,100,['#af8756','#805534','#513926']),'#423023',3);line(c,[[-90,-4],[36,0],[66,-4]],'#c29967',2);poly(c,[[-96,-29],[-76,-30],[-76,29],[-96,30]],'#89633d','#4b3728',3);for(const y of [-22,20])ell(c,-86,y,4,4,'#aeb2a5','#484b45');c.restore();ell(c,0,74,16,17,g(c,0,74,22,skin));for(let i=0;i<3;i++)line(c,[[-11+i*8,68],[-9+i*8,81]],'#50684e',2);c.restore();
}
function imp(c,q){const a=q.step*6;for(const x of [-10,10]){bar(c,[x,-26],[x+(x<0?a:-a),-4],10,cloth);ell(c,x+(x<0?a:-a)-5,-1,10,5,'#57443b');}shape(c,k=>{k.moveTo(-21,-58);k.quadraticCurveTo(0,-68,22,-54);k.lineTo(21,-26);k.lineTo(-20,-24);},g(c,0,-43,35,['#e58b73','#a23e37','#68312b']),'#5e2e2b');bar(c,[17,-49],[-22,-33],9,skin);head(c,-6,-72,.73,q.bite);}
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
function smallWalker(c,q,kind){const a=q.step*8;for(const x of [-15,15]){bar(c,[x,-47],[x+(x<0?a:-a),-7],14,cloth);ell(c,x+(x<0?a:-a)-6,-2,13,7,'#3d3331');}shape(c,k=>{k.moveTo(-28,-111);k.quadraticCurveTo(4,-128,33,-106);k.lineTo(27,-43);k.lineTo(-23,-43);},g(c,0,-75,47,kind==='yeti'?['#f6f5e8','#c7d6d6','#839ca4']:cloth));bar(c,[23,-96],[-8,-68],15,kind==='yeti'?metal:skin);head(c,-6,-132,1,q.bite);}
export function drawR17Zombie(c,z,reduced=false){if(!isR17Zombie(z?.type))return false;const q=r17ZombiePose(z,reduced);c.save();switch(z.type){case 'garg':garg(c,z,q);break;case 'zomboni':vehicle(c,z,q,true);break;case 'catapult':vehicle(c,z,q,false);{const b=catapultBallPose(z,reduced);if(b){c.save();c.translate(b.x-z.x,b.y-z.y);c.rotate(b.angle);ball(c,0,0,12);c.restore();}}break;case 'imp':imp(c,q);break;case 'bobsled':for(let i=2;i>=0;i--){c.save();c.translate((i-1)*36,-22);c.scale(.72,.72);driver(c,0,0,true,q);c.restore();}shape(c,k=>{k.moveTo(-88,-35);k.quadraticCurveTo(-102,-13,-75,2);k.lineTo(82,0);k.lineTo(92,-33);k.lineTo(-55,-31);},g(c,0,-17,92,['#f28e79','#b63e39','#762b30']),'#622f31',3);line(c,[[-80,3],[77,3]],'#aab7c0',6);break;case 'pogo':c.save();c.translate(0,-17-Math.abs(q.bounce)*3);smallWalker(c,q,'pogo');line(c,[[0,-65],[0,9]],'#a1a7a1',9);line(c,[[-25,-57],[24,-57]],'#b9a66e',6);for(let i=0;i<4;i++)ell(c,0,-6+i*5,9,3,'#bcbcb1','#626761',1.4);ell(c,0,12,14,5,'#544b3c');c.restore();break;case 'yeti':c.save();c.scale(1.15,1.15);smallWalker(c,q,'yeti');for(let i=0;i<10;i++){const y=-110+i*7;poly(c,[[28,y],[39,y+8],[27,y+13]],'#cedbdc','#90a7ac',1.3);poly(c,[[-26,y],[-37,y+7],[-25,y+14]],'#e5e9df','#a0b2b2',1.3);}c.restore();break;case 'ducky':smallWalker(c,q,'ducky');ell(c,0,-25,54,26,g(c,0,-25,54,['#ffe990','#ecb745','#c58235']),'#92622b',3);ell(c,-42,-43,21,19,'#f5ce5b','#8b632b',2.4);ell(c,-47,-47,3,4,'#36302a',null);poly(c,[[-62,-42],[-79,-36],[-61,-31]],'#e68d36','#9c5d2c',2);break;case 'bungee':line(c,[[0,-175],[0,-365]],'#685443',5);c.save();c.translate(0,-37);c.rotate(.06*q.step);smallWalker(c,q,'bungee');line(c,[[-22,-85],[23,-47]],'#af8054',7);line(c,[[23,-85],[-22,-47]],'#af8054',7);c.restore();break;}c.restore();return true;}
export const R17_ZOMBIE_HEIGHT=Object.freeze({garg:239,zomboni:179,catapult:180,imp:107,bobsled:146,pogo:198,yeti:200,ducky:174,bungee:226});

// A visual-only ball travels from the released spoon to the target chosen by
// the engine. Existing damage timing and collision are deliberately unchanged.
export function catapultBallPose(z={},reduced=false){
 if(z.type!=='catapult'||reduced||Number.isFinite(z.deathElapsed)||!(z.catapultFx>0)||![z.catapultStartX,z.catapultTargetX,z.y].every(Number.isFinite))return null;
 const t=1-Math.max(0,Math.min(1,z.catapultFx/.55)),a=-.95;
 const fromX=z.catapultStartX-63+128*Math.cos(a)+102*Math.sin(a),fromY=z.y-51+128*Math.sin(a)-102*Math.cos(a);
 return {x:fromX+(z.catapultTargetX-fromX)*t,y:fromY+(z.y-35-fromY)*t-55*Math.sin(t*Math.PI),angle:t*Math.PI*3};
}

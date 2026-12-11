// Original vector recreation. The turret's silhouette follows the published
// portrait; mushroom variants use the old crystal chart and verified roles.
// Render-only launch offsets converge to existing physical trajectories.
const TAU=Math.PI*2,INK='#26323b';
const P={leaf:['#e6f6aa','#75b33e','#31592e'],purple:['#e4c5f3','#a16cb5','#53336b'],ice:['#e6ffff','#71cbea','#285c9e'],obsidian:['#bcb9de','#605a91','#282743'],blue:['#b9faff','#34b9e9','#216287'],fire:['#ffe9a3','#ec813c','#9e392e'],gold:['#fff6a3','#e7b845','#8e6226'],tan:['#e8d5ad','#ad946f','#5c4b3f'],metal:['#eef8fa','#91acbf','#405264']};
export const R41_IDS=Object.freeze(['travel-turret','v10-ice-fume','v10-super-fume','ultimate-fume','v10-fume-pea','solar-fume','v10-fume-jalapeno','melon-fume','v10-fume-cabbage','v10-fume-kernel','v10-fume-gatling']);
const ids=new Set(R41_IDS);export const isR41Art=id=>ids.has(id);
const clamp=x=>Math.max(0,Math.min(1,x||0));
export function r41Pose(p,t=0,reduced=false){return {breath:reduced?0:Math.sin((p.age??t)*3),attack:clamp(p.attackFx/.24),hurt:clamp(p.hurtFx/.26),barrel:(Math.max(1,p.shotsFired||1)-1)%4,damage:clamp(1-p.hp/(p.maxHp||1)),rest:reduced?0:Math.sin((p.age??t)*2)};}
function grad(c,x,y,r,p){const g=c.createRadialGradient(x-r*.25,y-r*.38,1,x,y,Math.max(2,r));p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g;}
function path(c,f,fill,e=INK,w=2){c.beginPath();f(c);c.closePath();c.fillStyle=fill;c.fill();if(e){c.strokeStyle=e;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function poly(c,pts,fill,e=INK,w=2){path(c,q=>pts.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y)),fill,e,w);}
function oval(c,x,y,rx,ry,f,e=null,w=1.5){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=f;c.fill();if(e){c.strokeStyle=e;c.lineWidth=w;c.stroke();}}
function line(c,pts,f,w=2){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function shard(c,x,y,h,w,a,p=P.ice){c.save();c.translate(x,y);c.rotate(a);poly(c,[[-w*.75,0],[-w,-h*.38],[0,-h],[w*.76,-h*.34],[w*.5,0],[0,4]],grad(c,-w*.2,-h*.53,h+8,p),p[2],2);poly(c,[[0,-h],[w*.76,-h*.34],[w*.5,0],[0,4]],p[2]+'90',null);line(c,[[0,-h+3],[-w*.28,-h*.37],[-w*.18,-2]],p[0],1.5);c.restore();}
function leaf(c,x,y,a,l=34){c.save();c.translate(x,y);c.rotate(a);path(c,q=>{q.moveTo(0,0);q.bezierCurveTo(l*.3,-20,l*.85,-17,l,-5);q.quadraticCurveTo(l*.65,10,0,0);},grad(c,12,-8,l,P.leaf),'#31592e');line(c,[[4,-2],[l*.8,-6]],'#bcdd8b',1.3);c.restore();}
function eye(c,x,y,angry=false){oval(c,x,y,7,10,'#fff7dc',INK,1.7);oval(c,x+2,y+1,3.1,5,'#202733');oval(c,x+1,y-2,1.4,1.7,'#fff');if(angry)line(c,[[x-8,y-12],[x+7,y-6]],INK,2.4);}
function stem(c,x,y,p=P.tan,w=27,h=43,z={hurt:0}){path(c,q=>{q.moveTo(x-w,y);q.bezierCurveTo(x-w*1.15,y-13,x-w*.72,y-h*.9,x-w*.55,y-h);q.quadraticCurveTo(x,y-h-8,x+w*.65,y-h);q.bezierCurveTo(x+w*.8,y-h*.65,x+w*1.25,y-10,x+w,y);q.quadraticCurveTo(x,y+12,x-w,y);},grad(c,x-7,y-h*.55,Math.max(w,h)+6,p),p[2]);eye(c,x+2,y-h*.46,z.hurt>.1);eye(c,x+17,y-h*.48,z.hurt>.1);line(c,[[x+4,y-8],[x+13,y-6],[x+19,y-9]],p[2],1.8);}
function cap(c,x,y,w,h,p){path(c,q=>{q.moveTo(x-w,y+5);q.bezierCurveTo(x-w*1.12,y-h*.38,x-w*.6,y-h,x,y-h);q.bezierCurveTo(x+w*.62,y-h*1.07,x+w*1.15,y-h*.36,x+w,y+5);q.quadraticCurveTo(x,y+24,x-w,y+5);},grad(c,x-w*.3,y-h*.58,w+h*.15,p),p[2],2.8);}
function nozzle(c,x,y,p,z,w=13,h=19){c.save();c.translate(x-z.attack*4,y);c.scale(1-z.attack*.07,1+z.attack*.16);path(c,q=>{q.moveTo(-w*1.5,-h*.62);q.lineTo(1,-h);q.quadraticCurveTo(w*.9,0,1,h);q.lineTo(-w*1.5,h*.6);},grad(c,-w*.55,-h*.3,h*1.4,p),p[2]);oval(c,0,0,w,h,grad(c,-4,-7,h+7,p),p[2],2.5);oval(c,2,0,w*.63,h*.7,p[2]);oval(c,1,0,w*.33,h*.49,'#202632');if(z.attack>.05){oval(c,6,0,w*.4*z.attack,h*.48*z.attack,p[0]);}c.restore();}
function flame(c,x,y,h,w,a,p=P.fire){c.save();c.translate(x,y);c.rotate(a);path(c,q=>{q.moveTo(-w,0);q.bezierCurveTo(-w*1.5,-h*.25,-w*.6,-h*.6,-w*.65,-h);q.quadraticCurveTo(w*.55,-h*.75,w*.38,-h*.44);q.quadraticCurveTo(w*1.45,-h*.2,w,0);q.quadraticCurveTo(0,h*.23,-w,0);},grad(c,-w*.2,-h*.38,h,p),p[2],1.7);path(c,q=>{q.moveTo(-w*.45,0);q.quadraticCurveTo(-w*.5,-h*.35,0,-h*.61);q.quadraticCurveTo(w*.7,-h*.15,w*.45,0);},p[0],null);c.restore();}
function turret(c,p,z){
 // Low, faceted chassis with an articulated cold-flame dragon in front of
 // the helmet and a six-port rotating muzzle. No extra attacks are invented.
 for(const [x,h,w,a] of [[-46,47,15,-.48],[-29,39,15,-.25],[10,44,19,.1],[39,40,13,.25]])shard(c,x,-4,h,w,a,P.obsidian);
 poly(c,[[-48,-4],[-55,-28],[-35,-44],[33,-43],[54,-18],[49,-4],[17,4],[-22,3]],grad(c,-12,-24,64,P.obsidian),'#27263b',3);
 for(const x of [-33,-9,15,39]){poly(c,[[x-9,-4],[x-13,-23],[x+5,-36],[x+16,-15],[x+9,1]],grad(c,x,-16,27,P.obsidian),'#44466b',1.5);line(c,[[x-10,-24],[x+5,-36],[x+8,-17]],'#a29bd2',1.5);}
 for(const y of [-39,-30]){path(c,q=>{q.moveTo(-30,y-9);q.lineTo(40,y-10);q.lineTo(45,y+9);q.lineTo(-30,y+8);q.quadraticCurveTo(-40,y,-30,y-9);},grad(c,-8,y-5,55,P.obsidian),'#30304a');oval(c,40,y,9,10,grad(c,38,y-4,12,P.obsidian),'#323149');}
 for(let i=0;i<5;i++){const x=-27+i*15;oval(c,x,-48,9,8,grad(c,x,-51,12,P.metal),'#3b5273',1.4);line(c,[[x-5,-45],[x+1,-54]],'#62cfe9',2);}
 c.save();c.translate(-z.attack*4,0);
 path(c,q=>{q.moveTo(-35,-58);q.bezierCurveTo(-48,-92,-13,-111,12,-103);q.bezierCurveTo(33,-101,42,-80,44,-67);q.lineTo(30,-52);q.quadraticCurveTo(-1,-42,-35,-58);},grad(c,-12,-88,54,P.obsidian),'#29283d',3);
 poly(c,[[-30,-79],[-8,-86],[18,-77],[34,-70],[9,-65],[-23,-70]],grad(c,-9,-77,32,P.obsidian),'#29283d',2);line(c,[[-9,-103],[-4,-93],[-8,-86]],'#3c78ab',2);eye(c,14,-68,true);
 // Ghostly dragon mane: tapering cyan blades wrap the helmet instead of
 // reusing the ordinary pea-shooter body.
 for(let i=0;i<4;i++)shard(c,-21+i*11,-72,38-i*4,9,-.94+i*.2,P.obsidian);
 for(let i=0;i<3;i++)flame(c,-39+i*8,-70+i*3,38+z.attack*9+i*2,11,-1.0-i*.13,P.blue);
 path(c,q=>{q.moveTo(-48,-65);q.bezierCurveTo(-37,-90,-24,-80,-10,-68);q.lineTo(10,-57);q.lineTo(-3,-48);q.bezierCurveTo(-20,-42,-32,-59,-48,-65);},grad(c,-27,-65,34,P.blue),'#24638b',2.5);poly(c,[[-31,-67],[-18,-61],[-28,-56]],'#e4f8ff','#2b5883',1.1);
 // The side-on barrel cluster is six actual visible holes. The nine existing
 // projectiles cycle through these six visual anchors, preserving the model.
 path(c,q=>{q.moveTo(28,-83);q.lineTo(48,-87);q.lineTo(53,-51);q.lineTo(29,-54);},grad(c,35,-76,38,P.obsidian),'#28283e',2.5);
 oval(c,49,-69,15,22,grad(c,44,-78,27,P.obsidian),'#24263c',3);
 for(const [x,y] of R41_TURRET_PORTS){oval(c,x-2,y,5.8,7.2,grad(c,x-4,y-3,9,P.blue),'#282a44',1.6);oval(c,x,y,3.2,4.5,'#182036');}
 if(z.attack>.1)flame(c,63,-69,20*z.attack+5,8,Math.PI/2,P.blue);
 c.restore();if(z.damage>.5)line(c,[[-30,-19],[-20,-13],[-25,-3]],'#242637',2.8);
}
export const R41_TURRET_PORTS=Object.freeze([[49,-82],[58,-76],[58,-63],[49,-56],[40,-63],[40,-76]]);
function crystalFume(c,p,z){const ice=p.id==='v10-ice-fume',ultimate=p.id==='ultimate-fume',pal=ice?P.ice:P.obsidian,body=ice?P.blue:P.tan;
 stem(c,-3,-2,body,28,37,z);c.save();c.translate(-z.attack*4,0);
 // Swept crystal plates form the whole cap rather than a flat purple dome.
 cap(c,-5,-41,38,38,pal);
 const blades=[[-35,-48,42,12,-.9],[-24,-56,55,13,-.75],[-10,-63,53,14,-.45],[7,-64,42,12,-.18],[23,-55,36,10,.28]];
 for(const [x,y,h,w,a] of blades)shard(c,x,y,h+(ultimate?3:0)+z.attack*6,w,a+z.breath*.012,pal);
 if(ultimate){for(const [x,y] of [[-29,-45],[-11,-38],[11,-43]]){oval(c,x,y,8,9,grad(c,x-3,y-3,12,P.blue),'#313959',2);oval(c,x,y,4,5,'#233a57');}shard(c,-10,-56,31,10,-.6,P.blue);}
 nozzle(c,37,-50,ultimate?P.blue:pal,z,10,15);c.restore();
}
function melon(c,x,y,r,p=P.leaf){oval(c,x,y,r,r*.85,grad(c,x-r*.2,y-r*.2,r+6,p),p[2],2);for(const d of [-.52,.05,.58]){c.beginPath();c.moveTo(x+d*r,y-r*.76);c.quadraticCurveTo(x+(d+.22)*r,y,x+d*r,y+r*.77);c.strokeStyle=p[2];c.lineWidth=2.6;c.stroke();}oval(c,x-r*.29,y-r*.29,r*.22,r*.12,p[0]);}
function cabbage(c,x,y,r){oval(c,x,y,r,r*.88,grad(c,x-3,y-3,r+8,P.leaf),'#39582e',2);for(let i=0;i<6;i++){c.save();c.translate(x,y);c.rotate(i*TAU/6);path(c,q=>{q.moveTo(-4,3);q.quadraticCurveTo(-r*.8,-r*.32,-r*.3,-r*.87);q.quadraticCurveTo(r*.45,-r*.65,r*.48,-r*.21);q.quadraticCurveTo(r*.22,0,-4,3);},grad(c,-3,-8,r,P.leaf),'#517b38',1);c.restore();}}
function kernel(c,x,y,r){path(c,q=>{q.moveTo(x-r*.65,y+r*.6);q.lineTo(x-r*.7,y-r*.18);q.quadraticCurveTo(x-r*.45,y-r,x+r*.22,y-r);q.quadraticCurveTo(x+r,y-r*.6,x+r*.6,y+r*.6);q.quadraticCurveTo(x,y+r,x-r*.65,y+r*.6);},grad(c,x-3,y-3,r+5,P.gold),P.gold[2],1.6);}
function tossFume(c,p,z){const water=p.id==='melon-fume',corn=p.id==='v10-fume-kernel';stem(c,-5,-1,P.tan,29,44,z);cap(c,-8,-47,37,31,water?P.leaf:corn?P.gold:P.purple);for(const x of [-25,0,22])leaf(c,x,-67,x<0?-2.4:-.6,24);
 // A hinged spring or flexible launch pad physically raises the fruit.
 const a=z.attack;line(c,[[-15,-42],[3,-61],[22,-56-a*15],[37,-65-a*19]],'#4e6539',8);line(c,[[-15,-44],[3,-64],[22,-59-a*15],[37,-68-a*19]],'#c5d47a',2.5);oval(c,29,-60-a*17,19,6,grad(c,22,-63,23,water?P.leaf:P.purple),INK);if(a<.84){const y=-78-a*18;if(water)melon(c,29,y,19);else if(corn)kernel(c,29,y,18);else cabbage(c,29,y,17);}if(water)nozzle(c,37,-48,P.leaf,z,10,13);}
function ordinaryFume(c,p,z){const id=p.id,solar=id==='solar-fume',hot=id==='v10-fume-jalapeno',gun=id==='v10-fume-gatling',pal=hot?P.fire:solar?P.gold:gun?P.metal:P.leaf;
 stem(c,-3,-1,solar?P.gold:hot?P.fire:P.tan,27,43,z);c.save();c.translate(-z.attack*3,0);
 if(solar){for(let i=0;i<12;i++){c.save();c.translate(-6,-59);c.rotate(i*TAU/12);oval(c,0,-29,8,17,grad(c,-2,-34,19,P.gold),P.gold[2],1.4);c.restore();}cap(c,-6,-43,33,36,P.gold);for(const x of [-20,4,21])oval(c,x,-61,6,5,'#fff1a4','#b68c35');}
 else if(hot){cap(c,-8,-42,36,39,P.fire);for(let i=0;i<4;i++)flame(c,-31+i*15,-60,28+(i%2)*9+z.attack*9,11,-.3+i*.18);line(c,[[-24,-45],[-6,-52],[10,-46]],'#ffda84',2.5);}
 else if(gun){cap(c,-7,-43,40,43,P.metal);poly(c,[[-42,-53],[-40,-73],[-23,-88],[4,-91],[30,-77],[34,-54]],grad(c,-15,-73,47,P.obsidian),'#303545',2.8);line(c,[[-29,-78],[-7,-87],[13,-83]],'#afbec9',2.4);for(let i=0;i<4;i++){const y=-70+i*13,k=i===z.barrel?z.attack*5:0;poly(c,[[20,y-5],[45-k,y-5],[45-k,y+5],[20,y+5]],grad(c,27,y-3,20,P.metal),'#3f5060',1.5);oval(c,45-k,y,6,7,grad(c,43-k,y-3,9,P.metal),'#45596b');oval(c,46-k,y,3.3,4.2,'#26333f');} }
 else{cap(c,-9,-43,36,39,P.leaf);for(const x of [-26,-9,10])oval(c,x,-66,7,5,'#a5d463','#52783a');leaf(c,-20,-81,-2.3,27);}
 if(!gun)nozzle(c,37,-49,pal,z,12,17);else if(z.attack>.25)flame(c,53,-70+z.barrel*13,12,6,Math.PI/2,P.gold);
 c.restore();}
export function drawR41Plant(c,p,t=0,reduced=false){if(!isR41Art(p?.id))return false;const z=r41Pose(p,t,reduced);c.save();if(p.id==='travel-turret')turret(c,p,z);else if(['v10-ice-fume','v10-super-fume','ultimate-fume'].includes(p.id))crystalFume(c,p,z);else if(['melon-fume','v10-fume-cabbage','v10-fume-kernel'].includes(p.id))tossFume(c,p,z);else ordinaryFume(c,p,z);c.restore();return true;}
export function r41Launch(p,B,row,targetRow,index,stack,origin,y,cx,cy){if(!isR41Art(p.id)||p.id==='travel-turret')return {};const scale=B.rows===6?.8:.9;const port=p.id==='v10-fume-gatling'?[37,-70+((index??stack)%4)*13]:['v10-fume-cabbage','v10-fume-kernel'].includes(p.id)?[29,-78]:p.id==='melon-fume'?[33,-48]:['v10-ice-fume','v10-super-fume','ultimate-fume'].includes(p.id)?[29,-50]:[30,-49];return {visualLaunchX:cx+port[0]*scale-origin,visualLaunchY:cy+.23*B.ch-(p.platform?8:0)+port[1]*scale-y};}
export function drawR41Round(c,b,t=0){if(!isR41Art(b.artPlantId)||b.hostile||b.moneyCoin||b.reflectedPea||b.projectileKind||b.icon==='fire-pea')return false;const f=clamp(1-Math.abs(b.x-(b.originX??b.x))/85);let x=b.x+(b.visualLaunchX||0)*f,y=b.y+(b.visualLaunchY||0)*f;if(b.artPlantId==='travel-turret'){x=b.x+((b.r35X??b.originX??b.x)-(b.originX??b.x))*f;y=b.y+((b.r35Y??b.y)-b.y)*f;}c.save();c.translate(x,y);
 if(b.artPlantId==='travel-turret'){c.rotate(Math.atan2(b.vy||0,b.speed||1));poly(c,[[-12,-5],[3,-7],[14,0],[3,7],[-12,5]],grad(c,-2,-3,17,P.obsidian),'#303149',1.6);line(c,[[-8,-3],[4,-3],[11,0]],'#87efff',2);line(c,[[-14,0],[-25,0]],'#65d8ea90',2);}
 else if(b.artPlantId==='v10-fume-cabbage'){c.rotate((b.lobElapsed||0)*5);cabbage(c,0,0,11);}
 else if(b.artPlantId==='v10-fume-kernel'){c.rotate((b.lobElapsed||0)*5);kernel(c,0,0,9);}
 else if(b.artPlantId==='melon-fume'){c.rotate(t*5);melon(c,0,0,13);}
 else if(b.artPlantId==='v10-fume-gatling'){oval(c,0,0,8,7,grad(c,-2,-3,12,P.leaf),'#3d6031');oval(c,-3,-3,2.5,1.8,'#edffb4');}
 else{const pal=b.artPlantId==='v10-fume-jalapeno'?P.fire:b.artPlantId==='solar-fume'?P.gold:b.artPlantId==='v10-fume-pea'?P.leaf:P.blue;for(let i=3;i>=0;i--){c.globalAlpha=(.23+.15*(3-i));const qx=-i*10,qy=Math.sin(t*11+i)*4;oval(c,qx,qy,11+i*1.5,8+i,grad(c,qx-3,qy-4,15+i,pal));}c.globalAlpha=1;}
 c.restore();return true;}

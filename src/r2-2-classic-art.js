// Stage 2, revision 2: exactly six legacy base-atlas identities, no new
// renderer for any existing dedicated/HD plant. Original atlas preserved.
// All animation is visual only, following existing entity state.
export const R2_2_IDS=Object.freeze(['lilypad','seashroom','plantern','coffeebean','imitater','cobcannon']);
const ids=new Set(R2_2_IDS),TAU=Math.PI*2,CACHE=new Map(),LIMIT=36;
const W=168,H=160,X=84,Y=142,S=2;
const leafPal=['#d9ed91','#9ac35a','#548d43','#285e36'];
const jade=['#d5f5bc','#8ac99a','#458e6f','#285e53'];
const sea=['#f1f6f4','#cce5ed','#a0bfd7','#677fa7'];
const purple=['#eee1fd','#c7b4e5','#9582cb','#65548f'];
const corn=['#fff7bb','#f4d570','#d3a83f','#996928'];
const clamp=v=>Math.max(0,Math.min(1,Number(v)||0)),quant=(v,n)=>Math.round(clamp(v)*n)/n;
export const isR2_2Art=id=>ids.has(id);
function radial(c,x,y,r,p){const g=c.createRadialGradient(x-r*.28,y-r*.29,0,x,y,r);if(!g||typeof g.addColorStop!=='function')return p[1];p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g;}
function linear(c,x,y,X,Y,p){const g=typeof c.createLinearGradient==='function'?c.createLinearGradient(x,y,X,Y):null;if(!g||typeof g.addColorStop!=='function')return p[1];p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g;}
function shape(c,fn,f,e=null,w=1.8){c.beginPath();fn(c);c.closePath();c.fillStyle=f;c.fill();if(e){c.strokeStyle=e;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,f,e=null,w=1.4,a=0){c.beginPath();c.ellipse(x,y,rx,ry,a,0,TAU);c.fillStyle=f;c.fill();if(e){c.strokeStyle=e;c.lineWidth=w;c.stroke();}}
function stroke(c,fn,f,w=1.5){c.beginPath();fn(c);c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function line(c,pts,f,w=1.5){stroke(c,k=>{k.moveTo(...pts[0]);for(const pt of pts.slice(1))k.lineTo(...pt);},f,w);}
function leaf(c,x,y,a,s=1,p=leafPal){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);shape(c,k=>{k.moveTo(0,0);k.bezierCurveTo(9,-22,33,-28,50,-13);k.bezierCurveTo(43,5,19,14,0,0);},radial(c,24,-7,38,p),p.at(-1),2);stroke(c,k=>{k.moveTo(2,0);k.quadraticCurveTo(25,-9,45,-12);},p[0],1.6);for(const u of [15,27,36])line(c,[[u,-u*.26],[u+3,-u*.26-7]],p[2],.9);c.restore();}
function eye(c,x,y,s=1,dir=1){c.save();c.translate(x,y);c.scale(s,s);oval(c,0,0,6.5,8.7,'#fff8dc','#475146',1.15);oval(c,dir*1.5,.5,3.3,5,'#2c3935');oval(c,dir*.8,-2,1.15,1.65,'#fff');c.restore();}
function ground(c,w=35){oval(c,0,5,w,7,'#27433347');}
function bruise(c,x,y,s=1){line(c,[[x-5*s,y-4*s],[x,y],[x-2*s,y+5*s]],'#57634c',1.2*s);}
export function r2_2Pose(p={},t=0,reduced=false){
 const sleeping=!!p.sleeping;
 return {sway:reduced||sleeping?0:Math.round(Math.sin((p.age??t)*2.4)*2)/2,attack:reduced||sleeping?0:quant((p.attackFx||0)/.3,3),hurt:quant((p.hurtFx||0)/.26,3),wear:Math.min(2,Math.floor(clamp(1-(p.hp??1)/(p.maxHp||1))*3)),ready:Number.isFinite(p.cannonTimer)?p.cannonTimer<=.4:false,sleeping};
}
function lily(c,q){
 // Flat circular floating leaf with a real wedge notch; upper plant feet stay visible.
 oval(c,0,6,56,10,'#386e6955');
 oval(c,0,4,61+q.sway*2,15,'#76c7bf25','#97dacf65',1.1);
 c.save();c.translate(0,q.sway*1.2);
 const silhouette=k=>{k.moveTo(11,-9);k.lineTo(48,-25);k.bezierCurveTo(29,-40,-17,-40,-43,-24);k.bezierCurveTo(-68,-8,-55,13,-23,15);k.bezierCurveTo(7,20,42,15,53,-1);k.quadraticCurveTo(57,-10,48,-17);k.lineTo(11,-9);};
 shape(c,silhouette,radial(c,-7,-14,62,jade),'#2c6f53',2.1);
 stroke(c,k=>{k.moveTo(-42,-21);k.bezierCurveTo(-61,-7,-47,9,-20,11);k.quadraticCurveTo(17,16,43,3);},'#bceca4',1.8);
 for(const [x,y] of [[-39,-21],[-48,-5],[-34,7],[-6,12],[23,8],[44,-3],[19,-31],[-13,-32]]){
  stroke(c,k=>{k.moveTo(7,-9);k.quadraticCurveTo(x*.5-3,y*.5-8,x,y);},'#b6df91',1.3);
 }
 oval(c,-25,-17,6,3,'#d7f5b5',null,0,-.4);
 oval(c,-17,-14,3,2,'#e9fadb');
 // Tiny face is on the front edge, not on the planting surface.
 eye(c,-9,3,.58);eye(c,8,4,.58);
 stroke(c,k=>{k.moveTo(-4,9);k.quadraticCurveTo(0,11,5,9);},'#336647',1.5);
 if(q.wear)bruise(c,-38,-5,.9);c.restore();
}
function seaMushroom(c,q){
 oval(c,0,6,39,8,'#386e6944');oval(c,0,4,43+q.sway,12,'#8ddbd94a');
 c.save();c.translate(q.sway*1.3,0);
 for(const [x,a,s] of [[-20,2.9,.43],[17,-.1,.4]])leaf(c,x,1,a,s,jade);
 shape(c,k=>{k.moveTo(-16,0);k.bezierCurveTo(-20,-13,-13,-22,-12,-34);k.quadraticCurveTo(0,-40,12,-34);k.bezierCurveTo(15,-20,22,-8,17,0);k.quadraticCurveTo(0,5,-16,0);},radial(c,-5,-19,28,sea),'#6a8a9c',1.9);
 c.save();c.translate(-q.attack*2,-34+q.sway);c.scale(1+q.attack*.05,1-q.attack*.04);
 oval(c,0,4,29,10,radial(c,-4,3,35,['#f4ecff','#cfc3e8','#9483b6','#776a9c']),'#786aa1',1.6);
 shape(c,k=>{k.moveTo(-32,1);k.bezierCurveTo(-37,-12,-17,-28,0,-28);k.bezierCurveTo(19,-28,34,-15,34,1);k.quadraticCurveTo(0,16,-32,1);},radial(c,-7,-13,37,purple),'#6c6099',2.1);
 for(const [x,y,r] of [[-18,-13,4],[-4,-20,5],[13,-14,4],[24,-5,3]]){oval(c,x,y,r,r*.63,'#e5dbf7');oval(c,x-1,y-1,r*.36,r*.25,'#fff5ff');}
 stroke(c,k=>{k.moveTo(-26,0);k.quadraticCurveTo(0,11,27,0);},'#e8dbfb',1.5);
 shape(c,k=>{k.moveTo(9,-1);k.quadraticCurveTo(23,-8,35,-5);k.quadraticCurveTo(44,5,35,13);k.quadraticCurveTo(21,16,9,8);},linear(c,11,-8,39,14,sea),'#7587a5',1.7);
 oval(c,36,4,6.5,9.5,linear(c,30,-4,43,12,purple),'#72619e',1.6);
 oval(c,37,4,3.8,6.1,'#4a456e');eye(c,-8,0,.75);eye(c,3,-1,.56);
 if(q.wear)bruise(c,-21,-10,.8);c.restore();
 for(const [x,y,r] of [[-31,-22,2.2],[28,-45,2.6]]){oval(c,x,y+q.sway,r,r,'#a7e4ea88','#d8fbfa',.75);}
 c.restore();
}
function lantern(c,q){
 ground(c,37);leaf(c,-4,-3,2.88,.92);leaf(c,4,-3,-.1,.91);
 stroke(c,k=>{k.moveTo(0,0);k.quadraticCurveTo(-5,-28,2,-61);},'#3c703a',11);
 stroke(c,k=>{k.moveTo(-2,-3);k.quadraticCurveTo(-6,-28,0,-61);},'#a9d46e',3);
 c.save();c.translate(q.sway*1.7,-64+q.sway);
 const edge='#54753d';
 // Hanging seed-pod lantern: visible thick edges, luminous translucent core.
 shape(c,k=>{k.moveTo(-23,-31);k.bezierCurveTo(-42,-14,-39,18,-24,31);k.quadraticCurveTo(0,39,24,31);k.bezierCurveTo(39,18,40,-14,23,-31);k.quadraticCurveTo(0,-39,-23,-31);},radial(c,-7,-4,46,['#fffbd1','#f3e992','#b8d564','#7eaa43']),edge,2.5);
 for(const x of [-19,19])stroke(c,k=>{k.moveTo(x*.55,-29);k.bezierCurveTo(x*1.7,-8,x*1.7,17,x*.65,30);},'#7d9f49',2.4);
 for(const x of [-13,13])stroke(c,k=>{k.moveTo(x*.65,-27);k.bezierCurveTo(x*1.3,-7,x*1.3,18,x*.7,28);},'#ffefac',1.5);
 shape(c,k=>{k.moveTo(-29,-27);k.quadraticCurveTo(-24,-38,0,-40);k.quadraticCurveTo(24,-38,29,-27);k.quadraticCurveTo(0,-19,-29,-27);},linear(c,-20,-41,24,-24,leafPal),edge,2);
 leaf(c,0,-35,-.75,.42);leaf(c,0,-35,3.6,.33);
 oval(c,-12,-12,7,12,'#fff4bb99',null,0,.2);eye(c,-10,9,.78);eye(c,8,9,.78);
 stroke(c,k=>{k.moveTo(-6,19);k.quadraticCurveTo(0,23,7,19);},'#57783c',1.9);
 if(q.wear)bruise(c,24,5,.8);c.restore();
}
function coffee(c,q){
 ground(c,39);c.save();c.translate(q.sway*1.6,0);c.rotate(q.sway*.035);
 const p=['#f1c291','#d4a16d','#a36b48','#634332'];
 // One curled bean, not a generic plant wearing a brown disc.
 shape(c,k=>{k.moveTo(-35,-7);k.bezierCurveTo(-50,-30,-33,-59,-8,-63);k.bezierCurveTo(18,-70,43,-53,43,-30);k.bezierCurveTo(43,-6,17,5,-3,5);k.quadraticCurveTo(-24,5,-35,-7);},radial(c,-11,-34,51,p),'#694633',2.4);
 stroke(c,k=>{k.moveTo(4,-59);k.bezierCurveTo(-21,-43,20,-37,-5,-21);k.quadraticCurveTo(-16,-8,-9,1);},'#6c4936',4.3);
 stroke(c,k=>{k.moveTo(7,-57);k.bezierCurveTo(-15,-42,23,-36,-2,-19);k.quadraticCurveTo(-13,-7,-6,0);},'#f1c28d',1.7);
 oval(c,-23,-42,9,5,'#f4c9a0',null,0,-.65);
 eye(c,-23,-21,.77);eye(c,17,-29,.83);stroke(c,k=>{k.moveTo(12,-13);k.quadraticCurveTo(22,-7,28,-16);},'#664b38',2);
 for(const [x,y] of [[-33,-26],[27,-44],[32,-18],[-21,-9]])oval(c,x,y,2,1.4,'#9d694b66');
 if(q.wear)bruise(c,28,-11,.75);c.restore();
}
function imitation(c,q){
 ground(c,36);c.save();c.translate(q.sway*1.4,0);
 const p=['#f5f3e9','#d9d8cf','#abaeaa','#747d77'];
 // The original identity is a pale, potato-shaped mime with a dark beret.
 shape(c,k=>{k.moveTo(-31,-4);k.bezierCurveTo(-43,-18,-37,-53,-23,-73);k.bezierCurveTo(-8,-92,19,-89,31,-68);k.bezierCurveTo(42,-48,44,-16,31,-5);k.quadraticCurveTo(0,10,-31,-4);},radial(c,-9,-44,58,p),'#666f68',2.5);
 for(const [x,y] of [[-26,-25],[-21,-62],[20,-58],[28,-22],[-7,-9]]){oval(c,x,y,3.1,2.5,'#9da59a');oval(c,x-1,y-1,1.4,.8,'#e3e6db');}
 eye(c,-12,-43,.98);eye(c,10,-44,.94);stroke(c,k=>{k.moveTo(-13,-22);k.quadraticCurveTo(0,-17,11,-23);},'#636d66',2.1);
 c.save();c.translate(-1,-77);c.rotate(-.16);
 shape(c,k=>{k.moveTo(-33,4);k.bezierCurveTo(-43,-10,-18,-24,5,-24);k.bezierCurveTo(32,-25,43,-12,34,3);k.quadraticCurveTo(0,12,-33,4);},radial(c,-8,-10,39,['#7b8585','#4b5558','#2f393e','#232d32']),'#303a3d',2.3);
 oval(c,0,4,34,6,linear(c,-27,0,30,8,['#7f8987','#3e484a','#242e30']),'#293337',1.6);
 stroke(c,k=>{k.moveTo(-2,-22);k.quadraticCurveTo(-7,-29,-1,-30);},'#303c3e',3);
 c.restore();if(q.wear)bruise(c,-26,-19,1);c.restore();
}
function cob(c,q){
 ground(c,57);
 // Ground-mounted, wide leaf carriage; kernels remain on a single cob.
 leaf(c,-13,-4,2.95,1.03);leaf(c,14,-4,-.12,1.05);
 shape(c,k=>{k.moveTo(-49,-4);k.quadraticCurveTo(-46,-23,-25,-27);k.lineTo(24,-27);k.quadraticCurveTo(48,-22,49,-4);k.quadraticCurveTo(0,12,-49,-4);},linear(c,-43,-27,44,8,leafPal),'#34653a',2.4);
 for(const x of [-32,32]){oval(c,x,-8,15,12,radial(c,x,-10,18,leafPal),'#365e35',2);oval(c,x,-8,7,7,'#bad579','#527947',1.3);}
 stroke(c,k=>{k.moveTo(-17,-19);k.quadraticCurveTo(-26,-38,-14,-59);},'#487e3b',15);
 stroke(c,k=>{k.moveTo(17,-18);k.quadraticCurveTo(28,-36,18,-55);},'#487e3b',15);
 c.save();c.translate(-q.attack*5,-58+q.sway);c.rotate(-.21-q.attack*.24);
 shape(c,k=>{k.moveTo(-52,-18);k.bezierCurveTo(-49,-32,-21,-33,19,-31);k.bezierCurveTo(39,-31,53,-19,55,0);k.bezierCurveTo(53,19,39,29,19,30);k.lineTo(-37,27);k.quadraticCurveTo(-55,17,-52,-18);},radial(c,-16,-11,67,corn),'#96703b',2.6);
 for(let row=0;row<5;row++)for(let col=0;col<8;col++){
  const x=-40+col*10.5+(row%2)*2,y=-19+row*10;
  if(Math.abs(y)>19&&col>6)continue;
  oval(c,x,y,5.6,5.1,radial(c,x-1,y-1,7,corn),'#b98a36',.75);
 }
 // Curved husk blades wrap around the rear and lower half, connecting it to the chassis.
 leaf(c,-43,14,-.28,1.13);leaf(c,-44,-11,.13,.83);
 shape(c,k=>{k.moveTo(-50,17);k.quadraticCurveTo(-19,18,38,23);k.quadraticCurveTo(17,35,-23,30);k.quadraticCurveTo(-44,25,-50,17);},linear(c,-40,15,35,32,leafPal),'#386c38',2);
 oval(c,48,-1,10,23,linear(c,40,-22,56,22,['#fff4b1','#e4bd59','#98743a']),'#8e6b39',2);
 oval(c,50,-1,6.5,17,radial(c,48,-5,17,['#806742','#685035','#3f382d']),'#775e35',1.3);
 if(q.ready)oval(c,49,-1,4,12,'#ffec9b','#b88a3e',1);
 if(q.attack>.6){line(c,[[57,-7],[68,-12]],'#fff2b0',2.1);line(c,[[58,3],[67,7]],'#ffe5a0',2);}
 eye(c,-26,-2,.76);eye(c,-12,-3,.68);
 if(q.wear)bruise(c,20,19,1);c.restore();
}
const DRAW={lilypad:lily,seashroom:seaMushroom,plantern:lantern,coffeebean:coffee,imitater:imitation,cobcannon:cob};
function direct(c,id,q){DRAW[id](c,q);}
function sprite(id,q){
 if(typeof document==='undefined'||typeof document.createElement!=='function')return null;
 const key=id+':'+Object.values(q).join(':');if(CACHE.has(key)){const v=CACHE.get(key);CACHE.delete(key);CACHE.set(key,v);return v;}
 const cv=document.createElement('canvas');cv.width=W*S;cv.height=H*S;const c=cv.getContext('2d');if(!c)return null;
 c.scale(S,S);c.translate(X,Y);direct(c,id,q);
 if(CACHE.size>=LIMIT)CACHE.delete(CACHE.keys().next().value);CACHE.set(key,cv);return cv;
}
export const r2_2CacheSize=()=>CACHE.size;
export function drawR2_2Plant(c,p,t=0,reduced=false){
 if(!isR2_2Art(p?.id))return false;const q=r2_2Pose(p,t,reduced);c.save();const cv=sprite(p.id,q);
 if(cv){c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(cv,-X,-Y,W,H);}else direct(c,p.id,q);
 if(q.sleeping){c.fillStyle='#e6f5ff';c.font='bold 16px system-ui';c.fillText('Z',32,p.id==='seashroom'?-66:-104);}
 c.restore();return true;
}

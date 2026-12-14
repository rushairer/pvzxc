// R105: original royal mushroom and emperor squash renderers.
// Scope is visual only. Keep all existing modules, gameplay and save formats intact.
export const R105_IDS=Object.freeze(['scaredy-king','scaredy-queen','cherry-emperor-squash']);
const IDS=new Set(R105_IDS),TAU=Math.PI*2,cache=new Map(),MAX_CACHE=48,W=142,H=168,X=71,Y=154,S=2;
export const isR105Art=id=>IDS.has(id);
const clamp=v=>Math.min(1,Math.max(0,Number(v)||0));
const quant=(v,n)=>Math.round(clamp(v)*n)/n;
const P={
 king:{edge:'#315c77',cap:['#effcff','#b9e9ed','#5cabc6','#367493'],body:['#f4fff3','#b5e0df','#6aa4b5'],stem:['#b8dbad','#679e91','#38696e'],metal:['#fff5bd','#eac050','#a7782d'],metalEdge:'#95602c',jewel:['#fffdeb','#fff09d','#da9e36'],spot:'#e4faff',iris:'#2d5669'},
 queen:{edge:'#56417b',cap:['#f2f5ff','#c8c7f2','#8b82d2','#515b9f'],body:['#f9edff','#c9bfe9','#8c85c0'],stem:['#e0cff2','#ad8cc8','#69568d'],metal:['#ffecff','#d7a2ef','#9361b9'],metalEdge:'#764e96',jewel:['#f5ffff','#9be7f4','#5c99cf'],spot:'#efe1ff',iris:'#504073'}
};
function gradient(c,x,y,r,colors){const g=c.createRadialGradient(x-r*.27,y-r*.29,1,x,y,r);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function linear(c,x,y,x2,y2,colors){const g=c.createLinearGradient(x,y,x2,y2);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function path(c,fn,fill,edge=null,w=1.8){c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,fill,edge=null,w=1.5,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function stroke(c,fn,color,w=1.5){c.beginPath();fn(c);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function line(c,pts,col,w=1.5){stroke(c,q=>{q.moveTo(...pts[0]);pts.slice(1).forEach(pt=>q.lineTo(...pt));},col,w);}
function gem(c,x,y,s,colors,edge){c.save();c.translate(x,y);c.scale(s,s);path(c,q=>{q.moveTo(0,-10);q.lineTo(8,-3);q.lineTo(6,7);q.lineTo(0,11);q.lineTo(-6,7);q.lineTo(-8,-3);},linear(c,-7,-7,7,8,colors),edge,1.3);line(c,[[-8,-3],[0,0],[8,-3]],colors[0],1);line(c,[[0,-10],[0,0],[0,10]],colors[1],.9);c.restore();}
function leaf(c,x,y,angle,scale=1){c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);path(c,q=>{q.moveTo(0,0);q.bezierCurveTo(11,-22,32,-23,45,-10);q.bezierCurveTo(39,7,15,10,0,0);},gradient(c,22,-8,33,['#d7e8a0','#78ae4e','#356d37']),'#365d31',2);stroke(c,q=>{q.moveTo(3,0);q.quadraticCurveTo(26,-9,40,-10);},'#c1d983',1.5);for(const d of [14,25,34])line(c,[[d,-d*.24],[d+3,-d*.24-6]],'#9fca6a',1);c.restore();}
function crystal(c,x,y,s,angle,edge){c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);path(c,q=>{q.moveTo(-7,4);q.lineTo(-8,-10);q.lineTo(0,-25);q.lineTo(9,-10);q.lineTo(8,4);},linear(c,-7,-17,8,3,['#ebfbff','#a5dcec','#598cb7']),edge,1.1);line(c,[[0,-23],[0,-3],[7,4]],'#edfcff',1.15);c.restore();}
function eye(c,x,y,p,drop){const ry=7.8-2.2*drop;oval(c,x,y,6.2,ry,'#fff9e9',p.edge,1.25);oval(c,x+1.4,y+.4,3.4,ry*.7,p.iris);oval(c,x+.2,y-2.4,1.25,1.7,'#fff');}
function crown(c,p,queen,attack){
 if(queen){
  // A slender ice-purple tiara, three faceted peaks and pearl-like drops.
  path(c,q=>{q.moveTo(-24,0);q.quadraticCurveTo(-30,-18,-23,-22);q.lineTo(-11,-13);q.lineTo(0,-34);q.lineTo(11,-13);q.lineTo(23,-22);q.quadraticCurveTo(30,-18,24,0);q.quadraticCurveTo(0,7,-24,0);},linear(c,-18,-27,17,1,p.metal),p.metalEdge,2);
  for(const x of [-19,19]){gem(c,x,-11,.55,p.jewel,p.metalEdge);oval(c,x,4,3.5,5.2,'#e8d3fa',p.metalEdge,1);}
  gem(c,0,-17,.92,p.jewel,p.metalEdge);
 }else{
  path(c,q=>{q.moveTo(-27,0);q.lineTo(-31,-23);q.lineTo(-15,-14);q.lineTo(-9,-26);q.lineTo(0,-34);q.lineTo(9,-26);q.lineTo(15,-14);q.lineTo(31,-23);q.lineTo(27,0);q.quadraticCurveTo(0,8,-27,0);},linear(c,-20,-29,22,5,p.metal),p.metalEdge,2.2);
  for(const x of [-27,0,27])oval(c,x,x===0?-34:-23,3.8,3.8,p.metal[0],p.metalEdge,1);
  gem(c,0,-13,1,attack>.6?['#ffffef','#fff3b2','#e8b049']:p.jewel,p.metalEdge);
  for(const x of [-16,16])oval(c,x,-3,3.4,2.9,'#fff0a6',p.metalEdge,1);
 }
 stroke(c,q=>{q.moveTo(-23,0);q.quadraticCurveTo(0,5,23,0);},p.metal[0],1.8);
}
function mushroom(c,pose,queen){
 const p=queen?P.queen:P.king,drop=pose.drop,attack=pose.attack,sway=pose.sway*(1-drop)*1.6;
 const h=62-37*drop;
 oval(c,0,5,37,8,'#304d3c50');
 c.save();c.translate(sway,0);
 // One rooted, tapered mushroom stalk, with a continuous compressed posture.
 path(c,q=>{q.moveTo(-21,-1);q.quadraticCurveTo(-24,-15,-14,-26);q.quadraticCurveTo(-10,-39,-16,-h);q.quadraticCurveTo(0,-h-8,16,-h);q.quadraticCurveTo(10,-38,15,-24);q.quadraticCurveTo(26,-12,23,-1);q.quadraticCurveTo(0,7,-21,-1);},gradient(c,-7,-h*.55,44,p.body),p.edge,2.15);
 stroke(c,q=>{q.moveTo(-10,-h+6);q.quadraticCurveTo(-15,-24,-9,-8);},p.body[0],2.5);
 oval(c,0,-5,15,4,p.body[1],null);
 c.save();c.translate(-attack*2,-h);c.scale(1+drop*.11+attack*.035,1-drop*.1-attack*.025);
 // Broad translucent cap, underside gills and continuous rim.
 oval(c,0,5,37,14,gradient(c,0,4,39,[p.body[0],p.body[1],p.edge]),p.edge,2.1);
 for(const x of [-25,-15,0,15,25])stroke(c,q=>{q.moveTo(x*.32,1);q.quadraticCurveTo(x*.75,8,x,11);},p.body[2],1.25);
 path(c,q=>{q.moveTo(-39,5);q.bezierCurveTo(-41,-13,-27,-38,-6,-42);q.bezierCurveTo(13,-44,33,-31,39,-13);q.quadraticCurveTo(48,1,37,8);q.bezierCurveTo(13,15,-16,14,-39,5);},gradient(c,-7,-18,50,p.cap),p.edge,2.4);
 shapeSpots(c,p,queen);
 stroke(c,q=>{q.moveTo(-32,-1);q.quadraticCurveTo(0,9,36,2);},p.spot,2);
 for(const [x,y,s,a] of [[-31,-13,.48,-.67],[-24,-25,.61,-.35],[28,-20,.54,.46]])crystal(c,x,y,s,a,p.edge);
 // The muzzle is rooted in the face, rather than attached as a detached circle.
 path(c,q=>{q.moveTo(7,-1);q.quadraticCurveTo(17,-11,31,-8);q.quadraticCurveTo(44,-7,43,4);q.quadraticCurveTo(39,15,24,13);q.quadraticCurveTo(11,11,7,-1);},gradient(c,25,2,24,p.body),p.edge,1.8);
 oval(c,40,3,7.8,10.5,linear(c,35,-6,45,12,[p.body[0],p.body[1],p.body[2]]),p.edge,1.6);
 oval(c,41,3,4.8,6.9,p.iris,p.edge,.9);
 if(attack>.6){oval(c,45,3,3,4.5,queen?'#e7d7ff':'#fff4b0');line(c,[[47,3],[51,3]],p.spot,1.5);}
 eye(c,-12,2,p,drop);eye(c,1,0,p,drop);
 stroke(c,q=>{q.moveTo(-19,-8);q.quadraticCurveTo(-12,-13+drop*5,-6,-8);},p.edge,1.8);
 c.save();c.translate(0,-40);crown(c,p,queen,attack);c.restore();
 c.restore();c.restore();
}
function shapeSpots(c,p,queen){
 for(const [x,y,rx,ry,a] of [[-16,-25,8,4,-.5],[10,-28,9,4,.45],[-27,-10,5,2.6,-.3],[25,-9,5,3,.5]]){
  oval(c,x,y,rx,ry,p.spot,null,0,a);
  if(queen)oval(c,x,y,rx*.44,ry*.44,'#c6b4f3',null,0,a);
 }
}
function cherries(c,x,y){
 c.save();c.translate(x,y);
 stroke(c,q=>{q.moveTo(-10,3);q.quadraticCurveTo(-8,-17,0,-24);q.quadraticCurveTo(12,-19,14,3);},'#3b6b34',3.1);leaf(c,0,-22,-.65,.4);
 for(const [xx,yy,rx] of [[-10,2,10],[14,4,11]]){oval(c,xx,yy,rx,rx*.96,gradient(c,xx-2,yy-2,rx+5,['#ffd0ae','#f76358','#ad283f']),'#7b2836',1.8);oval(c,xx-3,yy-4,3.4,2.2,'#ffe2c1',null,0,-.5);}
 c.restore();
}
function emperor(c,pose){
 const w=pose.wind,a=pose.attack,edge='#772b3d';
 oval(c,0,6,43,9,'#284a2d50');oval(c,0,6,30,5,'#24432b24');
 leaf(c,-4,-3,3.02,.91);leaf(c,5,-2,-.19,.91);
 c.save();c.translate(pose.sway*(1-w)*1.3,-w*9);c.scale(1+w*.07,1-w*.13);
 // A single ribbed, pear-shaped cherry squash; grooves follow its silhouette.
 path(c,q=>{q.moveTo(-39,-5);q.bezierCurveTo(-51,-22,-37,-56,-26,-75);q.bezierCurveTo(-15,-95,-5,-105,5,-103);q.bezierCurveTo(20,-101,33,-75,38,-54);q.bezierCurveTo(48,-27,47,-13,36,-5);q.bezierCurveTo(15,7,-15,7,-39,-5);},gradient(c,-9,-53,71,['#ffc7a5','#ef765e','#d84949','#8c2a41']),edge,2.8);
 for(const [x,dx] of [[-18,-12],[17,12]]){stroke(c,q=>{q.moveTo(x*.44,-96);q.bezierCurveTo(x+dx,-73,x+dx,-35,x,-7);},'#a43846',2.3);stroke(c,q=>{q.moveTo(x*.44+3,-91);q.bezierCurveTo(x+dx+4,-72,x+dx+4,-37,x+4,-10);},'#f48b74',1.35);}
 oval(c,-22,-66,8,15,'#fca18b',null,0,.37);oval(c,-25,-70,3,7,'#ffcab0',null,0,.35);
 for(const [x,y] of [[-14,-47],[13,-48]]){oval(c,x,y,9,11,'#fff3d4',edge,1.6);oval(c,x+1.5,y+1,4.2,6.1,'#402731');oval(c,x+.2,y-2,1.4,1.8,'#fff');}
 line(c,[[-26,-62],[-6,-53]],'#662337',4.4);line(c,[[6,-53],[25,-63]],'#662337',4.4);
 stroke(c,q=>{q.moveTo(-13,-26);q.quadraticCurveTo(0,-37-w*4,14,-26);},'#71283b',3);
 oval(c,-28,-36,5.2,3,'#d84a53',null,0,-.3);oval(c,27,-36,5.2,3,'#c8464d',null,0,.3);
 c.save();c.translate(0,-96);crown(c,{metal:['#fff4ac','#e8b547','#9f6a2f'],metalEdge:'#96602e',jewel:['#ffe9ba','#f47470','#9b3448']},false,a);c.restore();
 cherries(c,21,-79);
 if(w>.65){for(const x of [-34,35])line(c,[[x,-42],[x+(x<0?-7:7),-49]],'#ffd099',2.1);}
 c.restore();
}
export function r105Pose(p={},t=0,reduced=false){return {attack:reduced||p.sleeping?0:quant((p.attackFx||0)/.24,3),drop:quant(p.r43Crouch,4),wind:quant((p.squashWindup||0)/.55,4),sway:reduced||p.sleeping?0:Math.round(Math.sin((p.age??t)*2.5)*2)/2,sleeping:!!p.sleeping};}
function drawDirect(c,id,pose){if(id==='cherry-emperor-squash')emperor(c,pose);else mushroom(c,pose,id==='scaredy-queen');}
function cached(id,p){
 if(typeof document==='undefined'||typeof document.createElement!=='function')return null;
 const key=id+':'+p.attack+':'+p.drop+':'+p.wind+':'+p.sway;
 if(cache.has(key)){const old=cache.get(key);cache.delete(key);cache.set(key,old);return old;}
 const cv=document.createElement('canvas');cv.width=W*S;cv.height=H*S;const c=cv.getContext('2d');if(!c)return null;
 c.scale(S,S);c.translate(X,Y);drawDirect(c,id,p);
 if(cache.size>=MAX_CACHE)cache.delete(cache.keys().next().value);cache.set(key,cv);return cv;
}
export const r105CacheSize=()=>cache.size;
export function drawR105Plant(c,p,t=0,reduced=false){
 if(!isR105Art(p?.id))return false;
 const pose=r105Pose(p,t,reduced);c.save();const cv=cached(p.id,pose);
 if(cv){c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(cv,-X,-Y,W,H);}else drawDirect(c,p.id,pose);
 if(pose.sleeping){c.font='bold 19px system-ui';c.fillStyle='#e8f7ff';c.fillText('Z',35,p.id==='cherry-emperor-squash'?-110:-93);}
 c.restore();return true;
}
export function drawR105Spore(c,b,t=0,reduced=false){
 if(b?.hostile||!['scaredy-king','scaredy-queen'].includes(b?.artPlantId))return false;
 const queen=b.artPlantId==='scaredy-queen',p=queen?P.queen:P.king,angle=reduced?0:t*3;
 c.save();c.translate(b.x,b.y);
 // Reuse simple flat strokes for moving shots; no per-projectile canvas allocation.
 oval(c,-8,0,16,7,queen?'#c3abf44d':'#e0f0a94d');
 oval(c,0,0,13,8,queen?'#c7a6ed':'#f7dc80',p.edge,1.8);
 oval(c,3,-1,8.7,5.4,queen?'#e6dbff':'#fff2b4');
 oval(c,5,-3,3.5,1.8,'#faffed');
 for(let i=0;i<3;i++){const a=angle+i*TAU/3,x=Math.cos(a)*10,y=Math.sin(a)*5;path(c,q=>{q.moveTo(x,y-3);q.lineTo(x+2.5,y);q.lineTo(x,y+3);q.lineTo(x-2.5,y);},queen?'#b9f1ff':'#eaffdf',p.edge,.6);}
 if(queen){stroke(c,q=>{q.moveTo(-15,-4);q.quadraticCurveTo(-7,-12,6,-8);},'#b69ae1',1.25);}else{line(c,[[-15,-5],[-10,-6]],'#fff1a0',1.4);line(c,[[-15,5],[-10,6]],'#fff1a0',1.4);}
 c.restore();return true;
}

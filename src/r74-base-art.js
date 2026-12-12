// R74 original vector artwork: foot origin (0,0), head and root independently posed.
// Static organ textures are lazily rasterized at 2x in Chromium; no per-frame
// gradient construction on the cached path, and no asset network dependency.
export const R74_IDS=Object.freeze(['pea','snowpea','sun','wall','tallnut','cherry','potato','chomper','puff','fume','sunshroom-base','sun-shroom','hypno','scaredy','ice-shroom','doom','seashroom','gloom']);
const ids=new Set(R74_IDS),T=Math.PI*2;
export const isR74Art=id=>ids.has(id);
const P={
 green:['#e1f88a','#8acb47','#3c8b35','#24532b'],leaf:['#d0f185','#72b53c','#32763b','#204a2b'],
 ice:['#f1ffff','#a4e4f4','#4b94c9','#2b557b'],gold:['#fff7ae','#ffce49','#d98623','#8f5423'],
 sun:['#fff0a6','#ffce65','#d78c38','#885223'],nut:['#ffe2a7','#d6a05c','#aa6637','#724323'],
 red:['#ffe2ba','#ff635a','#bf253a','#701f30'],plum:['#f2cef5','#bb84cf','#78489a','#4b2d67'],
 cream:['#fff9df','#ebd6ae','#b79783','#776071'],dark:['#a0a2c5','#54546e','#333249','#232237'],
 aqua:['#dcfff0','#83d5c8','#388d99','#285863'],pink:['#ffe0ed','#ed97c4','#ad5189','#66365b']
};
const clamp=v=>Math.max(0,Math.min(1,Number.isFinite(v)?v:0));
function shade(c,x,y,r,p){const g=c.createRadialGradient(x-r*.27,y-r*.29,0,x,y,r);p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g;}
function shape(c,fn,fill,edge,w=2){c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,fill,edge,w=1.7,rot=0){shape(c,q=>q.ellipse(x,y,rx,ry,rot,0,T),fill,edge,w);}
function stroke(c,pts,col,w=1.5){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke();}
function leaf(c,x,y,a,len,w,p=P.leaf){c.save();c.translate(x,y);c.rotate(a);shape(c,q=>{q.moveTo(0,0);q.bezierCurveTo(len*.25,-w,len*.74,-w*1.15,len,0);q.bezierCurveTo(len*.65,w*.9,len*.2,w*.65,0,0);},shade(c,len*.45,0,len*.77,p),p[3]);stroke(c,[[3,0],[len*.52,-1],[len*.87,0]],p[1],1.5);stroke(c,[[len*.3,0],[len*.48,-w*.48]],p[1],1);c.restore();}
function root(c,stem=true){leaf(c,-3,-3,3.12,43,14);leaf(c,2,-5,-.25,43,13);leaf(c,0,-9,-2.37,30,11);if(stem){shape(c,q=>{q.moveTo(-9,-1);q.bezierCurveTo(-12,-20,-4,-43,-5,-53);q.lineTo(7,-53);q.bezierCurveTo(14,-28,1,-20,8,-1);},shade(c,0,-21,32,P.green),P.green[3],2.3);}}
function eye(c,x,y,rx=7,ry=10,ang=0){oval(c,x,y,rx,ry,'#fffbe7','#392f33',1.6,ang);oval(c,x+rx*.22,y+1,rx*.48,ry*.58,'#292b31',null,0,ang);oval(c,x+rx*.03,y-ry*.25,rx*.17,ry*.17,'#fffdf4');}
function smile(c,x,y,w,col='#63442e'){c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x,y+8,x+w,y-1);c.strokeStyle=col;c.lineWidth=2.1;c.lineCap='round';c.stroke();}
function nozzle(c,x,y,rx,ry,p){shape(c,q=>{q.moveTo(x-25,y-ry*.72);q.bezierCurveTo(x-13,y-ry*.65,x-7,y-ry*.9,x,y-ry);q.lineTo(x,y+ry);q.bezierCurveTo(x-10,y+ry*.8,x-18,y+ry*.7,x-25,y+ry*.65);},shade(c,x-14,y,30,p),p[3]);oval(c,x,y,rx,ry,shade(c,x,y,ry*1.15,p),p[3],2.2);oval(c,x+1,y,rx*.57,ry*.66,'#29373a',p[2],1.5);oval(c,x+1,y+ry*.23,rx*.3,ry*.13,p[2]);}
const layers=new Map(),LIMIT=48;
export const r74CacheInfo=()=>({size:layers.size,limit:LIMIT,bytes:layers.size*256*336*4});
function layer(c,key,draw){
 if(typeof OffscreenCanvas==='undefined'||typeof c.drawImage!=='function'){draw(c);return;}
 let image=layers.get(key);
 if(!image){image=new OffscreenCanvas(256,336);const g=image.getContext('2d');if(!g){draw(c);return;}g.scale(2,2);g.translate(64,124);draw(g);if(layers.size>=LIMIT)layers.delete(layers.keys().next().value);}
 else layers.delete(key);
 layers.set(key,image);c.drawImage(image,-64,-124,128,168);
}
export function r74Pose(p,t=0,reduced=false){const clock=Number.isFinite(p.age)?p.age:t,awake=!p.sleeping&&!reduced,attack=awake?clamp((p.attackFx||0)/.24):0;return {clock,bob:awake?Math.sin(clock*2.7)*1.7:0,tilt:awake?Math.sin(clock*2.7+.5)*.035:0,attack,fuse:awake&&Number.isFinite(p.fuseTimer)?clamp(1-p.fuseTimer/.7):0,digest:p.digestTimer>0,chew:awake&&p.digestTimer>0?Math.sin(clock*8)*.04:0,damage:p.maxHp>0?clamp(1-p.hp/p.maxHp):0,armed:clock>=(p.armedAt||16),grown:!!p.grown||clock>=45,crouch:clamp(p.r43Crouch||0)};}
function peaHead(c,ice){const p=ice?P.ice:P.green;leaf(c,-15,-80,-2.35,27,9,p);leaf(c,-15,-74,3.05,26,10,p);oval(c,-5,-65,30,29,shade(c,-5,-65,36,p),p[3],2.5);nozzle(c,36,-61,12,18,p);eye(c,-12,-74,7,11);eye(c,5,-76,7,10);oval(c,-20,-57,7,3,p[1],null,0,-.2);if(ice)for(let k=0;k<3;k++){const a=-2.6+k*.53;leaf(c,-15,-85,a,20,5,P.ice);}}
function sunHead(c){for(let i=0;i<13;i++){c.save();c.translate(0,-68);c.rotate(i*T/13);shape(c,q=>{q.moveTo(-7,-20);q.bezierCurveTo(-16,-35,-10,-49,0,-50);q.bezierCurveTo(13,-49,15,-33,7,-20);},shade(c,0,-33,20,P.gold),P.gold[3],1.5);c.restore();}oval(c,0,-68,30,30,shade(c,0,-68,36,P.sun),P.sun[3],2.2);for(let i=0;i<9;i++){const a=2.9+i*.42;oval(c,Math.cos(a)*24,-68+Math.sin(a)*24,1.2,1.5,'#ac6e35');}eye(c,-10,-73,6,9);eye(c,10,-73,6,9);smile(c,0,-58,8);oval(c,-19,-59,4,2,'#eea063');oval(c,19,-59,4,2,'#eea063');}
function nut(c,tall,damage){const top=tall?-116:-94,wide=tall?32:39;shape(c,q=>{q.moveTo(-wide+6,-4);q.bezierCurveTo(-wide-6,-28,-wide-3,top+9,-14,top);q.bezierCurveTo(15,top-8,wide+2,top+13,wide,-37);q.quadraticCurveTo(wide+4,0,12,2);q.quadraticCurveTo(-15,7,-wide+6,-4);},shade(c,-7,-51,70,P.nut),P.nut[3],2.8);
 for(let i=0;i<10;i++){const x=-26+(i%4)*14,y=top+15+Math.floor(i/4)*24+(i%2)*8;stroke(c,[[x,y],[x-2,y+6],[x+1,y+10]],'#a96b4266',1.3);}const y=tall?-68:-56;eye(c,-12,y,9,14);eye(c,12,y,9,14);smile(c,0,y+22,7);if(tall){stroke(c,[[-22,y-16],[-6,y-13]],P.nut[3],2.5);stroke(c,[[6,y-13],[22,y-16]],P.nut[3],2.5);}
 if(damage>0){stroke(c,[[-17,top+5],[-13,top+21],[-20,top+33],[-13,top+46],[-21,top+57]],'#754629',3);stroke(c,[[-15,top+6],[-11,top+21],[-18,top+33]],'#f4cd91',1.1);}if(damage>1){stroke(c,[[30,-31],[21,-25],[27,-15],[13,-3]],'#754629',3);stroke(c,[[-13,top+46],[-2,top+57],[-7,top+67]],'#754629',2.5);}}
function fruit(c,right){oval(c,0,0,24,25,shade(c,0,0,29,P.red),P.red[3],2.4);oval(c,-10,-11,7,4,'#ffb3a0',null,0,-.65);eye(c,-8,-3,5,8);eye(c,7,-3,5,8);stroke(c,[[-14,-13],[-2,-9]],P.red[3],2.7);stroke(c,[[3,-10],[14,-15]],P.red[3],2.7);stroke(c,[[-6,11],[1,7],[7,10]],'#6b2533',2);if(right)oval(c,13,13,4,2,'#97273a');}
function stalk(c){c.beginPath();c.moveTo(-19,-42);c.quadraticCurveTo(-20,-75,0,-80);c.quadraticCurveTo(21,-70,19,-42);c.strokeStyle=P.green[3];c.lineWidth=6;c.lineCap='round';c.stroke();c.strokeStyle=P.green[1];c.lineWidth=2.1;c.stroke();leaf(c,0,-79,-.3,33,11);}
function mine(c,armed){const y=armed?-25:-8,rx=armed?34:31,ry=armed?23:11;oval(c,0,y,rx,ry,shade(c,0,y,37,P.nut),P.nut[3],2);for(let i=0;i<7;i++){const x=-24+i*8;oval(c,x,y+Math.sin(i*2)*6,2,1.4,'#946039');}if(armed){eye(c,-11,-28,6,9);eye(c,9,-28,6,9);smile(c,0,-16,6);}stroke(c,[[0,y-ry],[0,y-ry-13]],'#64696b',5);oval(c,0,y-ry-13,9,7,shade(c,0,y-ry-13,13,armed?P.red:P.cream),'#514947',1.8);}
function mouthRoot(c){root(c);leaf(c,-7,-25,-2.85,28,10);}
function jaw(c,upper){const p=P.plum;if(upper){shape(c,q=>{q.moveTo(-34,-5);q.bezierCurveTo(-48,-37,-23,-55,3,-51);q.bezierCurveTo(28,-49,44,-31,45,-12);q.quadraticCurveTo(12,-4,-34,-5);},shade(c,-3,-29,53,p),p[3],2.7);oval(c,0,-12,40,8,'#813c73',p[3]);eye(c,-14,-30,7,10);stroke(c,[[-23,-40],[-8,-37]],p[3],2.4);for(let i=0;i<5;i++)oval(c,-22+i*11,-13,4,7,'#fff3cf',p[3],1);}
 else{shape(c,q=>{q.moveTo(-35,-1);q.quadraticCurveTo(3,-7,43,-1);q.bezierCurveTo(35,28,-22,35,-35,-1);},shade(c,0,9,48,p),p[3],2.5);oval(c,5,0,34,7,'#a54a80',p[3]);for(let i=0;i<5;i++)oval(c,-19+i*12,1,4,6,'#fff3cf',p[3],1);}
}
function mushroomConfig(id,grown){switch(id){case 'puff':return [25,20,22,P.plum];case 'fume':return [39,29,45,P.plum];case 'sunshroom-base':case 'sun-shroom':return grown?[34,25,42,P.gold]:[22,16,21,P.gold];case 'hypno':return [37,30,43,P.pink];case 'scaredy':return [26,27,62,P.plum];case 'ice-shroom':return [37,27,40,P.ice];case 'doom':return [40,35,44,P.dark];case 'seashroom':return [25,19,24,P.aqua];default:return [36,33,34,P.plum];}}
function stem(c,id,w,h){const p=id==='doom'?P.dark:id==='ice-shroom'?P.ice:id==='seashroom'?P.aqua:P.cream;shape(c,q=>{q.moveTo(-w*.38,0);q.bezierCurveTo(-w*.6,-h*.4,-w*.3,-h,-w*.26,-h-8);q.lineTo(w*.28,-h-8);q.bezierCurveTo(w*.39,-h*.6,w*.65,-4,w*.34,0);q.quadraticCurveTo(0,5,-w*.38,0);},shade(c,0,-h*.45,h+10,p),p[3],2);if(id==='seashroom'){oval(c,0,3,w+3,6,'#51a9a9',p[3]);}}
function cap(c,id,w,h,capH,p){const y=-h;shape(c,q=>{q.moveTo(-w,y+3);q.bezierCurveTo(-w*1.08,y-capH*.7,-w*.49,y-capH-3,0,y-capH);q.bezierCurveTo(w*.62,y-capH-5,w*1.08,y-capH*.61,w,y+3);q.quadraticCurveTo(0,y+17,-w,y+3);},shade(c,0,y-capH*.38,w*1.25,p),p[3],2.4);oval(c,0,y+3,w*.94,9,shade(c,0,y+3,w*1.15,p),p[3],1.7);
 if(id==='hypno'){c.beginPath();for(let i=0;i<=70;i++){const a=i/70*T*2.15,r=i/70*w*.69,x=Math.cos(a)*r,y2=y-capH*.43+Math.sin(a)*r*.65;i?c.lineTo(x,y2):c.moveTo(x,y2);}c.strokeStyle='#f6e77a';c.lineWidth=4;c.lineCap='round';c.stroke();}
 else if(id==='ice-shroom'){for(let i=-2;i<=2;i++){const x=i*w*.29,v=y-capH+Math.abs(i)*5;shape(c,q=>{q.moveTo(x-6,v+12);q.lineTo(x+2,v-9+(i%2)*3);q.lineTo(x+8,v+10);},shade(c,x,v,18,P.ice),P.ice[3],1.1);}}
 else if(id==='doom'){for(let i=-2;i<=2;i++){const x=i*13;stroke(c,[[x,y-capH+8],[x+4,y-capH+16],[x+1,y-capH+23]],'#9996bd',1.6);}}
 else if(id==='gloom'){for(let i=0;i<5;i++){const x=(i-2)*w*.36,yy=y-capH*.42+Math.abs(i-2)*3;oval(c,x,yy,6,8,shade(c,x,yy,13,P.plum),p[3]);oval(c,x,yy,3,4,'#36243f');}}
 else {for(let i=0;i<5;i++){const x=(i-2)*w*.32,yy=y-capH*.43+Math.abs(i-2)*3;oval(c,x,yy,4+(i%2)*2,3+(i%2),p[0],null,0,(i-2)*.2);}}
 if(id==='puff'||id==='fume'||id==='seashroom')nozzle(c,w-1,y-6,8,id==='fume'?16:10,p);
 eye(c,-8,y+1,5,7);eye(c,6,y+1,5,7);if(id==='doom')stroke(c,[[-16,y-7],[-3,y-3],[2,y-7],[14,y-11]],'#352a40',2.5);else smile(c,-1,y+11,5,p[3]);}
function mush(c,p,z,phase=0){const id=p.id,[w,capH,h,pal]=mushroomConfig(id,z.grown),key=id+':'+(z.grown&&['sunshroom-base','sun-shroom'].includes(id)?'large':'base');c.save();if(id==='scaredy'){c.scale(1+.08*z.crouch,1-.38*z.crouch);}layer(c,key+':stem',g=>stem(g,id,w,h));c.translate(-z.attack*3,z.bob+Math.sin(phase)*z.bob*.3);c.rotate(z.tilt);layer(c,key+':cap',g=>cap(g,id,w,h,capH,pal));c.restore();}
export function drawR74Plant(c,p,time=0,reduced=false){if(!isR74Art(p?.id))return false;const id=p.id,z=r74Pose(p,time,reduced);c.save();
 if(id==='pea'||id==='snowpea'||id==='sun'){layer(c,'leaf-root',g=>root(g));c.translate(id==='sun'?0:-8*z.attack,z.bob);c.rotate(z.tilt);c.scale(1+.06*z.attack,1-.04*z.attack);layer(c,id+':head',g=>id==='sun'?sunHead(g):peaHead(g,id==='snowpea'));}
 else if(id==='wall'||id==='tallnut'){const d=z.damage>2/3?2:z.damage>1/3?1:0;layer(c,id+':'+d,g=>nut(g,id==='tallnut',d));}
 else if(id==='cherry'){for(const side of [-1,1]){c.save();c.translate(side*21,-24);c.rotate(side*z.tilt);c.scale(1+z.fuse*.09,1+z.fuse*.09);layer(c,'fruit:'+side,g=>fruit(g,side===1));c.restore();}layer(c,'cherry:stalk',stalk);}
 else if(id==='potato'){layer(c,'mine:'+z.armed,g=>mine(g,z.armed));}
 else if(id==='chomper'){layer(c,'chomper:root',mouthRoot);c.translate(0,-46+z.bob);const open=z.digest?.035+z.chew:.14+z.attack*.12;c.save();c.translate(-33,0);c.rotate(-open);c.translate(33,0);layer(c,'jaw:upper',g=>jaw(g,true));c.restore();c.save();c.translate(-33,0);c.rotate(open*.7);c.translate(33,0);layer(c,'jaw:lower',g=>jaw(g,false));c.restore();}
 else{const n=id==='puff'||id==='sun-shroom'?Math.max(1,Math.min(3,Math.trunc(p.stacks)||1)):1;const pos=n===1?[[0,0]]:n===2?[[-22,-13],[22,2]]:[[-22,-19],[23,-18],[0,9]];pos.forEach(([x,y],i)=>{c.save();c.translate(x,y);if(n>1)c.scale(.76,.76);mush(c,p,z,i*.7);c.restore();});}
 c.restore();return true;}

// Reuse the same bounded 2x organ cache and drawing primitives for R75.
export const r74ArtKit=Object.freeze({P,shade,shape,oval,stroke,leaf,root,eye,smile,nozzle,layer,clamp,sunHead});

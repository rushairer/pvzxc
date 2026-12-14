// R106: seven new vector portraits. Old art modules and raster assets remain intact.
export const R106_IDS=Object.freeze(['fire-squash','v10-three-spike','v10-three-squash','tangle','puff','scaredy','fume']);
const ids=new Set(R106_IDS),TAU=Math.PI*2,cache=new Map(),LIMIT=48,W=152,H=155,X=76,Y=137,S=2;
const G=['#e4ef9c','#9bc75b','#4e873d','#305a31'],P=['#f2defd','#c7a1e6','#9167c5','#62438b'],F=['#d9c2fa','#ad81d6','#7957af','#513c83'],T=['#d5f3a0','#8fca69','#438e62','#245a52'];
const clamp=v=>Math.max(0,Math.min(1,Number(v)||0)),q=(v,n)=>Math.round(clamp(v)*n)/n;
export const isR106Art=id=>ids.has(id);
function rad(c,x,y,r,colors){const g=c.createRadialGradient(x-r*.25,y-r*.31,0,x,y,r);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function lin(c,x,y,x2,y2,colors){const g=c.createLinearGradient(x,y,x2,y2);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function shape(c,fn,fill,edge=null,w=1.8){c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,fill,edge=null,w=1.5,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function stroke(c,fn,col,w=1.5){c.beginPath();fn(c);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function line(c,pts,col,w=1.5){stroke(c,k=>{k.moveTo(...pts[0]);for(const pt of pts.slice(1))k.lineTo(...pt);},col,w);}
function leaf(c,x,y,rot,sz=1,p=G){c.save();c.translate(x,y);c.rotate(rot);c.scale(sz,sz);shape(c,k=>{k.moveTo(0,0);k.bezierCurveTo(8,-21,31,-26,46,-12);k.bezierCurveTo(40,6,17,13,0,0);},rad(c,24,-7,35,p),p[3],1.9);stroke(c,k=>{k.moveTo(3,0);k.quadraticCurveTo(25,-8,42,-12);},p[0],1.6);for(const u of [15,26,34])line(c,[[u,-u*.26],[u+2,-u*.26-7]],p[1],.9);c.restore();}
function eye(c,x,y,sz=1,worried=false){c.save();c.translate(x,y);c.scale(sz,sz);oval(c,0,0,6.8,worried?10:8,'#fff7d9','#423a47',1.15);oval(c,1.7,.5,3.5,worried?6.2:5.3,'#302c39');oval(c,.5,-2.6,1.4,2,'#fff');c.restore();}
function base(c,w=38){oval(c,0,5,w,8,'#274b3155');oval(c,0,5,w*.7,4.5,'#25412c25');}
function flame(c,x,y,s,flip=1){c.save();c.translate(x,y);c.scale(s*flip,s);shape(c,k=>{k.moveTo(-13,7);k.bezierCurveTo(-29,-6,-9,-25,-4,-39);k.quadraticCurveTo(-3,-17,5,-18);k.quadraticCurveTo(16,-35,13,-47);k.bezierCurveTo(36,-20,26,0,13,9);k.quadraticCurveTo(0,14,-13,7);},lin(c,0,-43,0,10,['#fff2ab','#ffbe55','#f27335','#aa302a']),'#9e442b',1.6);shape(c,k=>{k.moveTo(-5,5);k.quadraticCurveTo(-11,-5,3,-21);k.quadraticCurveTo(1,-8,12,-3);k.quadraticCurveTo(16,7,-5,5);},'#ffe29b');c.restore();}
function nozzle(c,x,y,p=P,sz=1,a=0){c.save();c.translate(x-a*1.5,y);c.scale(sz,sz);shape(c,k=>{k.moveTo(-17,-10);k.quadraticCurveTo(-6,-15,13,-12);k.quadraticCurveTo(24,0,13,12);k.quadraticCurveTo(-4,15,-17,9);},lin(c,0,-14,0,14,p),p[3],1.7);oval(c,15,0,8.6,12.6,lin(c,8,-12,21,10,[p[0],p[1],p[3]]),p[3],1.8);oval(c,16,0,5.2,8.3,'#392d48',p[3],1);stroke(c,k=>{k.moveTo(11,-8);k.quadraticCurveTo(15,-12,19,-8);},p[0],1.4);c.restore();}
function mushroom(c,id,z){
 const puff=id==='puff',fume=id==='fume',scared=id==='scaredy',p=fume?F:P;
 const drop=scared?z.drop:0,h=puff?27:fume?43:61-34*drop,w=puff?27:fume?44:32,capH=puff?23:fume?36:32;
 base(c,puff?28:fume?42:34);c.save();c.translate(z.sway*(1-drop)*1.4,0);
 shape(c,k=>{k.moveTo(-w*.4,0);k.bezierCurveTo(-w*.58,-h*.34,-w*.31,-h*.75,-w*.29,-h);k.quadraticCurveTo(0,-h-7,w*.34,-h);k.bezierCurveTo(w*.32,-h*.64,w*.57,-h*.25,w*.47,0);k.quadraticCurveTo(0,7,-w*.4,0);},rad(c,-6,-h*.48,h+12,['#fff2dd','#e4caed','#b18bbd','#8a659d']),'#695181',2);
 stroke(c,k=>{k.moveTo(-w*.26,-h*.73);k.quadraticCurveTo(-w*.35,-h*.2,-w*.22,-5);},'#f6e0ef',1.8);
 c.save();c.translate(-z.attack*2,-h);c.scale(1+drop*.14+z.attack*.04,1-drop*.13-z.attack*.03);
 oval(c,0,3,w,capH*.34,rad(c,0,4,w+4,['#f4e1ff','#bfa2de','#7d589b']),'#65498a',1.8);
 for(let i=-2;i<=2;i++)stroke(c,k=>{k.moveTo(i*w*.12,1);k.quadraticCurveTo(i*w*.29,6,i*w*.39,9);},'#9a78b9',1);
 shape(c,k=>{k.moveTo(-w,1);k.bezierCurveTo(-w*1.05,-capH*.37,-w*.65,-capH,-w*.12,-capH);k.bezierCurveTo(w*.47,-capH*1.09,w*.95,-capH*.47,w,0);k.quadraticCurveTo(0,capH*.44,-w,1);},rad(c,-w*.2,-capH*.45,w+9,p),p[3],2.3);
 for(const [x,y,rx,ry,a] of [[-.55,-.43,.17,.12,-.35],[-.13,-.7,.19,.13,.2],[.35,-.47,.14,.11,.4]]){
  oval(c,x*w,y*capH,rx*w,ry*capH,puff?'#f6e1ff':'#e9d1ff',null,0,a);
  if(fume)oval(c,x*w,y*capH,rx*w*.55,ry*capH*.6,'#c2a1e8',null,0,a);
 }
 stroke(c,k=>{k.moveTo(-w*.89,0);k.quadraticCurveTo(0,capH*.31,w*.9,0);},p[0],1.7);
 // A fume-shroom has a broad trumpet. Puff retains its tiny narrow mouth.
 const nx=puff?17:fume?24:22,ny=puff?0:fume?5:14+drop*2;
 nozzle(c,nx,ny,p,fume?1.22:puff?.66:.76,z.attack);
 if(drop<.8){eye(c,-w*.34,scared?10:0,puff?.7:1,scared);eye(c,-w*.03,scared?9:-1,puff?.56:.8,scared);}
 if(scared){line(c,[[-w*.56,1],[-w*.35,-4],[-w*.18,0]],'#67477e',2);if(drop>.15){c.globalAlpha=.82;shape(c,k=>{k.moveTo(-w*.8,1);k.quadraticCurveTo(0,15,w*.82,1);k.quadraticCurveTo(0,20,-w*.8,1);},rad(c,0,4,w,p),p[3],1.5);c.globalAlpha=1;}}
 c.restore();c.restore();
}
function squashHead(c,x,y,s,z,shooter=false,hot=false){
 c.save();c.translate(x-z.attack*1.6,y);c.scale(s,s);
 const p=hot?['#ffe5a0','#ffbb50','#e66a35','#a33331']:G,edge=hot?'#8f3929':'#365c32';
 shape(c,k=>{k.moveTo(-30,1);k.bezierCurveTo(-43,-12,-29,-40,-18,-54);k.bezierCurveTo(-8,-71,3,-74,13,-62);k.bezierCurveTo(30,-48,44,-12,31,0);k.quadraticCurveTo(1,12,-30,1);},rad(c,-10,-34,54,p),edge,2.6);
 for(const side of [-1,1])stroke(c,k=>{k.moveTo(side*7,-61);k.bezierCurveTo(side*25,-43,side*27,-17,side*19,-2);},hot?'#b94a31':'#6a9445',1.6);
 oval(c,-20,-41,5,12,p[0],null,0,.35);
 eye(c,-12,-27,.98);eye(c,11,-27,.92);
 line(c,[[-24,-40],[-5,-33]],edge,3.5);line(c,[[5,-33],[22,-40]],edge,3.5);
 if(shooter)nozzle(c,24,-11,p,.77,z.attack);else stroke(c,k=>{k.moveTo(-12,-12);k.quadraticCurveTo(0,-20,13,-12);},edge,2.8);
 if(hot){flame(c,0,-64,.88,1);flame(c,-22,-43,.52,-1);flame(c,23,-44,.53,1);}else leaf(c,2,-59,-.72,.45);
 c.restore();
}
function fireSquash(c,z){base(c,43);leaf(c,-4,-2,2.9,.88);leaf(c,5,-2,-.12,.86);c.save();c.translate(z.sway*1.5,-z.wind*8);c.scale(1+z.wind*.1,1-z.wind*.12);squashHead(c,0,-3,1.17,z,false,true);c.restore();}
function spike(c,x,y,h){shape(c,k=>{k.moveTo(x-8,y);k.quadraticCurveTo(x-6,y-h*.65,x+2,y-h);k.quadraticCurveTo(x+5,y-h*.55,x+9,y);},lin(c,x-7,y-h,x+7,y,['#e0ed96','#8dbc57','#3f773e']),'#3d6534',1.55);line(c,[[x+2,y-h+4],[x-2,y-3]],'#d3e994',1.1);}
function stalk(c,pts,w=7){const fn=k=>{k.moveTo(...pts[0]);k.bezierCurveTo(...pts[1],...pts[2],...pts[3]);};stroke(c,fn,'#355e32',w+2);stroke(c,fn,lin(c,-25,-35,25,-30,['#467c3a','#91c257','#c7e482','#588f40']),w);stroke(c,fn,'#b4d779',1.25);}
function pea(c,x,y,s,z){c.save();c.translate(x-z.attack*2,y);c.scale(s,s);shape(c,k=>{k.moveTo(-28,-1);k.bezierCurveTo(-32,-24,-8,-30,6,-22);k.bezierCurveTo(16,-13,17,-12,24,-12);k.quadraticCurveTo(37,-12,37,2);k.quadraticCurveTo(36,15,22,15);k.quadraticCurveTo(-3,35,-24,13);k.quadraticCurveTo(-29,6,-28,-1);},rad(c,-7,-5,39,G),'#355b30',2.1);eye(c,-11,-8,.7);eye(c,1,-10,.52);oval(c,-13,-18,7,2.8,G[0],null,0,-.3);nozzle(c,19,2,G,.83,z.attack);c.restore();}
function three(c,z,squash){base(c,47);const bob=z.sway*1.8;
 leaf(c,-3,-2,3,.93);leaf(c,3,-2,-.21,.93);
 if(!squash){for(let i=0;i<7;i++)spike(c,-39+i*13,-1,15+(i%2)*9);}
 const heads=[[-30,-54+bob,.65],[1,-89+bob,.86],[31,-48+bob,.65]];
 stalk(c,[[0,0],[-3,-29],[0,-57],[heads[1][0],heads[1][1]+7]],9);
 for(const i of [0,2]){const [x,y]=heads[i];stalk(c,[[0,-20],[x*.45,-22],[x*.78,y+15],[x,y+7]],7);}
 leaf(c,0,-14,2.5,.54);leaf(c,0,-14,-.65,.52);
 if(squash){for(const i of [0,2,1]){const [x,y,s]=heads[i];squashHead(c,x,y+20,s*.91,z,true,false);}}
 else{for(const i of [0,2,1])pea(c,...heads[i],z);for(const x of [-44,-31,31,44])spike(c,x,1,13);}
}
function seaweed(c,z){base(c,43);oval(c,0,5,43,7,'#8cdbd74a');const sway=z.sway*5;
 for(let i=0;i<5;i++){const x=-32+i*16,h=[34,58,68,53,32][i],bend=(i-2)*6+sway;
 shape(c,k=>{k.moveTo(x-8,2);k.bezierCurveTo(x-18,-h*.38,x+bend-9,-h*.77,x+bend,-h);k.bezierCurveTo(x+bend+13,-h*.66,x+7,-h*.28,x+9,2);k.quadraticCurveTo(x,8,x-8,2);},rad(c,x,-h*.55,h,T),'#326c55',1.9);
 stroke(c,k=>{k.moveTo(x,-1);k.quadraticCurveTo(x+bend-2,-h*.5,x+bend,-h+6);},'#d2eb9a',1.55);}
 shape(c,k=>{k.moveTo(-30,0);k.bezierCurveTo(-31,-12,-14,-23,0,-20);k.bezierCurveTo(16,-24,32,-14,30,0);k.quadraticCurveTo(0,9,-30,0);},rad(c,-5,-11,31,T),'#285b50',2);
 eye(c,-10,-10,.64);eye(c,7,-10,.64);stroke(c,k=>{k.moveTo(-8,-3);k.quadraticCurveTo(0,3,9,-3);},'#285c50',1.8);
 for(const [x,y,rx] of [[-37,-17,3],[31,-28,3.5],[17,-49,2.7]])oval(c,x,y,rx,rx,'#c1f7ee88','#b3efe4',.7);
}
export function r106Pose(p={},time=0,reduced=false){return {attack:reduced||p.sleeping?0:q((p.attackFx||0)/.24,3),wind:q((p.squashWindup||0)/.55,4),drop:q(p.r43Crouch,4),sway:reduced||p.sleeping?0:Math.round(Math.sin((p.age??time)*2.5)*2)/2,sleeping:!!p.sleeping};}
function direct(c,id,z){if(id==='fire-squash')fireSquash(c,z);else if(id==='v10-three-spike'||id==='v10-three-squash')three(c,z,id==='v10-three-squash');else if(id==='tangle')seaweed(c,z);else mushroom(c,id,z);}
function cached(id,z){
 if(typeof document==='undefined'||typeof document.createElement!=='function')return null;
 const key=id+':'+z.attack+':'+z.wind+':'+z.drop+':'+z.sway;
 if(cache.has(key)){const v=cache.get(key);cache.delete(key);cache.set(key,v);return v;}
 const cv=document.createElement('canvas');cv.width=W*S;cv.height=H*S;const c=cv.getContext('2d');if(!c)return null;
 c.scale(S,S);c.translate(X,Y);direct(c,id,z);if(cache.size>=LIMIT)cache.delete(cache.keys().next().value);cache.set(key,cv);return cv;
}
export const r106CacheSize=()=>cache.size;
export function drawR106Plant(c,p,time=0,reduced=false){
 if(!isR106Art(p?.id))return false;
 const z=r106Pose(p,time,reduced);c.save();const cv=cached(p.id,z);
 if(cv){c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(cv,-X,-Y,W,H);}else direct(c,p.id,z);
 if(z.sleeping){c.font='bold 17px system-ui';c.fillStyle='#e4f5ff';c.fillText('Z',32,-80);}
 c.restore();return true;
}
// Spores occupy their entire attack segment at creation. Fixed positions, no motion
// or collision, with a short opacity fade. A bounded 80 clouds share cheap dots.
export function r106FumeDots(f){
 const n=Math.max(8,Math.min(25,Math.ceil((f.x2-f.x)/20)));
 return Array.from({length:n},(_,i)=>{const t=(i+.5)/n,k=(f.seed+i*37)%97;return {x:f.x+(f.x2-f.x)*t,y:f.y+((k%17)-8)*(1+t*.8),r:4+(k%5)+t*3};});
}
export function drawR106Fumes(c,clouds){
 for(const f of clouds||[]){if(!(f.life>0)||f.x2<=f.x)continue;c.save();c.globalAlpha=Math.min(1,f.life/.22);
 const dots=r106FumeDots(f);
 // Distinct puffs span the whole fixed area, not a traveling particle or beam.
 for(const d of dots){oval(c,d.x,d.y,d.r*1.65,d.r*1.18,'#caa4ee58');oval(c,d.x,d.y,d.r,d.r*.8,'#a77ad99a');oval(c,d.x-1,d.y-2,d.r*.38,d.r*.33,'#f3dcffbb');}
 c.restore();}
}

// R2-68 豌豆家族专属矢量美术：四株植物与狙击弹独立绘制，不复用普通豌豆贴图。
const TAU=2*Math.PI,clamp=v=>Math.max(0,Math.min(1,v));
const GREEN=['#f2ffbd','#b7df56','#6ea32b','#285a1d'];
const FIRE=['#fff0a8','#ffab3d','#d84421','#7a1f18'];
const STEEL=['#f2fbff','#a9c9d8','#547a92','#253b50'];
const GOLD=['#fff3b0','#f4cc55','#b8862a','#66410f'];
function shade(c,x,y,r,hi,mid,lo){const g=c.createRadialGradient(x-r*.3,y-r*.4,1,x,y,r);g.addColorStop(0,hi);g.addColorStop(.58,mid);g.addColorStop(1,lo);return g;}
function face(c,cmd,fill,edge,w=2.2){c.beginPath();for(const [op,...a] of cmd){if(op==='M')c.moveTo(...a);else if(op==='L')c.lineTo(...a);else if(op==='C')c.bezierCurveTo(...a);else if(op==='Q')c.quadraticCurveTo(...a);else if(op==='Z')c.closePath();}if(fill){c.fillStyle=fill;c.fill();}if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke();}}
function ell(c,x,y,rx,ry,fill,edge,w=2.2,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);if(fill){c.fillStyle=fill;c.fill();}if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function line(c,pts,color,w=2){face(c,pts.map((p,i)=>[i?'L':'M',...p]),null,color,w);}
function glow(c,x,y,r,inner,outer){const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,inner);g.addColorStop(1,outer);ell(c,x,y,r,r,g);}
function leaf(c,x,y,a,len,w,p=GREEN){c.save();c.translate(x,y);c.rotate(a);face(c,[['M',-4,1],['C',len*.2,-w,len*.66,-w*1.1,len,0],['C',len*.64,w,len*.18,w*.7,-4,1],['Z']],shade(c,len*.45,-1,len*.9,...p),p[3],1.7);line(c,[[-1,1],[len*.5,-1]],p[0]+'99',1.2);c.restore();}
function roots(c,p=GREEN){leaf(c,-5,-1,Math.PI+.25,35,11,p);leaf(c,5,0,-.25,37,12,p);leaf(c,-4,-4,Math.PI-.5,25,9,p);leaf(c,4,-4,-.7,26,9,p);}
function stem(c,x=-4,y=-48,p=GREEN){face(c,[['M',-8,0],['C',-13,-21,x-10,y+13,x-9,y],['L',x+9,y],['C',x+6,y+17,9,-17,10,0],['Z']],shade(c,x,-22,46,...p),p[3],2);}
function eye(c,x,y,rx,ry,t,tilt=0,pupil='#17242a'){c.save();c.translate(x,y);c.rotate(tilt);if(t.blink>.85){line(c,[[-rx,0],[rx,0]],'#2c3a30',2.4);}else{ell(c,0,0,rx,ry*(1-t.blink*.7),'#fbfff4','#2f4630',1.8);ell(c,rx*.22,0,rx*.44,ry*.55,pupil);ell(c,rx*.38,-ry*.3,rx*.16,ry*.2,'#fff');}c.restore();}
function head(c,pal,t,recoil){face(c,[['M',-40,-52],['C',-48,-78,-26,-96,-3,-96],['C',19,-98,39,-81,40,-59],['C',41,-36,24,-27,-2,-31],['C',-26,-29,-37,-39,-40,-52],['Z']],shade(c,-5,-65,56,...pal),pal[3],2.5);
 eye(c,-10-recoil,-68,9,12,t,-.14);eye(c,12-recoil,-74,6,9,t,-.16);
 face(c,[['M',-29,-58],['Q',-31,-82,-11,-88]],null,pal[0],3.4);}
function muzzle(c,x,y,rx,ry,pal,inner){c.save();c.translate(x,y);ell(c,-2,0,rx+3,ry+3,shade(c,0,0,rx+ry,...pal),pal[3],2);ell(c,2,0,rx*.74,ry*.74,pal[2],pal[3],1.4);ell(c,3,0,rx*.5,ry*.56,inner);c.restore();}
function fireShooter(c,p,t,a,b){
 roots(c,FIRE);stem(c,-5,-50,FIRE);leaf(c,-8,-15,Math.PI+.4,26,12,FIRE);
 glow(c,-6,-62,56,'#ffb34788','#ff6a1a00');
 c.save();c.translate(-a*5,b);
 head(c,FIRE,t,a*2);
 for(let i=0;i<5;i++){const q=i*TAU/5+t.time*1.1;face(c,[['M',-14+Math.cos(q)*30,-83+Math.sin(q)*28],['Q',-4+Math.cos(q+.4)*38,-100+Math.sin(q+.4)*36,2+Math.cos(q)*30,-82+Math.sin(q)*28]],shade(c,0,-90,30,'#fff3a4','#ff9a2c','#c1351a'),'#8c2a17',1.2);}
 eye(c,-10-a*2,-68,8.5,11,t,-.14,'#7a240f');eye(c,12-a*2,-74,5.8,8,t,-.16,'#7a240f');
 muzzle(c,43-a*5,-61,15,21,FIRE,'#5c1b11');
 if(a>0)glow(c,54-a*5,-61,28*a,'#fff2b0','#ff6d1a00');
 c.restore();
}
function slingPea(c,p,t,a,b){
 roots(c);stem(c,-4,-47);leaf(c,-8,-18,Math.PI+.55,27,11);
 c.save();c.translate(0,b-a*3);
 head(c,GREEN,t,a*3);
 c.save();c.translate(16,-50);c.rotate(-.62+a*.12);
 face(c,[['M',-14,-12],['L',-15,12],['L',24,17],['L',26,-17],['Z']],shade(c,4,0,36,'#efffe0','#b7cd62','#52743c'),'#33502c',2.2);
 ell(c,25,0,7,18,shade(c,25,0,20,'#eaffd0','#7fa64a','#36532b'),'#33502c',1.8);
 ell(c,27,0,4,13,'#233a27');c.restore();
 for(let i=0;i<5;i++){const q=-.9+i*.31+t.time*.2;ell(c,18+Math.cos(q)*26,-68+Math.sin(q)*18,5.5,5.5,shade(c,0,0,8,'#f6ffca','#9ed23f','#3d7a24'),'#315c22',1.2);}
 eye(c,-11-a*2,-68,8.5,11,t,-.14);eye(c,10-a*2,-75,5.5,8,t,-.16);
 c.restore();
}
function sniperPea(c,p,t,a,b){
 roots(c,STEEL);stem(c,-4,-48,STEEL);leaf(c,-8,-16,Math.PI+.45,26,10,STEEL);
 c.save();c.translate(-a*6,b);
 head(c,GREEN,t,a*2);
 face(c,[['M',-29,-84],['Q',-8,-101,20,-86],['L',13,-72],['Q',-8,-82,-24,-70],['Z']],shade(c,-4,-84,34,'#f4ffff','#aac6d2','#46647a'),'#2b4559',2);
 ell(c,-11,-79,10,7,STEEL[2],'#22384a',1.6);ell(c,-14,-79,4.5,4.5,'#b9f5ff');ell(c,-15,-79,2,2,'#eaffff');
 c.save();c.translate(12,-55);c.rotate(-.12);
 face(c,[['M',-16,-6],['L',-16,7],['L',44,5],['L',58,1],['L',44,-9],['Z']],shade(c,10,-2,58,'#f5ffff','#8fb3c5','#3e6076'),'#223c50',2.1);
 line(c,[[-12,-3],[46,-3]],'#dff6ff',2);face(c,[['M',16,-15],['L',27,-15],['L',27,-6],['L',16,-6],['Z']],STEEL[1],'#2b4559',1.5);
 ell(c,11,-10,5,5,'#d9f6ff','#34536b',1.2);c.restore();
 eye(c,-10-a*2,-68,8,10,t,-.16);eye(c,12-a*2,-74,5.5,8,t,-.16);
 if(a>0){glow(c,70-a*6,-56,26*a,'#fff7c0','#ffd36a00');line(c,[[62,-56],[88,-57]],'#fff3c0',2.4*a);}
 c.restore();
}
function superGatling(c,p,t,a,b){
 roots(c,GOLD);stem(c,-4,-47,GOLD);leaf(c,-9,-18,Math.PI+.6,28,12,GOLD);
 c.save();c.translate(-a*4,b);
 head(c,GREEN,t,a*2);
 face(c,[['M',-37,-88],['L',-44,-101],['L',-30,-96],['L',-23,-110],['L',-11,-99],['L',2,-112],['L',11,-98],['L',26,-107],['L',28,-92],['Q',-2,-82,-37,-88],['Z']],shade(c,-5,-98,58,'#fff5b8','#e3b640','#8a5d17'),'#6d4712',2.2);
 c.save();c.translate(35,-62);c.rotate((t.time*.5+a*.4)%TAU);
 for(let i=0;i<6;i++){const q=i*TAU/6;ell(c,Math.cos(q)*12,Math.sin(q)*12,5,9,shade(c,0,0,15,'#f6ffff','#9fc6d8','#3d5d75'),'#253e53',1.3,Math.atan2(Math.sin(q),Math.cos(q)));}
 ell(c,0,0,12,12,shade(c,0,0,16,'#f4ffff','#8fb4c8','#314e66'),'#223c50',1.8);ell(c,0,0,5,5,'#1c303f');c.restore();
 eye(c,-11-a*2,-68,9,11,t,-.14);eye(c,12-a*2,-74,6,9,t,-.16);
 if(a>0)glow(c,54-a*4,-62,30*a,'#fff3b0','#ffd36a00');
 c.restore();
}
const DRAW={fire:fireShooter,sling:slingPea,sniper:sniperPea,super:superGatling};
export const R2_68_ART_IDS=Object.freeze(['fire-peashooter','sling-pea','sniper-pea','super-gatling']);
export const isR2_68Art=id=>R2_68_ART_IDS.includes(id);
export function drawR2_68Plant(c,p,time=0,reduced=false){
 const key=p?.id==='fire-peashooter'?'fire':p?.id==='sling-pea'?'sling':p?.id==='sniper-pea'?'sniper':p?.id==='super-gatling'?'super':null;
 if(!key)return false;
 const a=clamp((p.attackFx||0)/.32),phase=((time+(p.age||0)*.07)%4.8+4.8)%4.8;
 const t={time:reduced?0:time,motion:reduced?0:1,blink:reduced?0:clamp(1-Math.abs(phase-4.55)/.115)};
 c.save();DRAW[key](c,p,t,a,reduced?0:Math.sin(time*2.2)*1.3);c.restore();return true;
}
export function drawR2_68Round(c,b,time=0){
 if(b.artPlantId!=='sniper-pea')return false;
 c.save();c.translate(b.x,b.y);glow(c,0,0,20,'#fff2b0','#ffd36a00');
 face(c,[['M',-15,-4],['L',3,-3],['L',13,0],['L',3,3],['L',-15,4],['Z']],shade(c,0,0,18,'#ffffff','#b6e8ff','#4d8fae'),'#2b546d',1.4);
 ell(c,-9,0,3,3,'#fff');ell(c,3,0,2.5,2.5,'#eaffff');
 line(c,[[-20,0],[-30,0]],'#fff6ca',2.4);c.restore();return true;
}

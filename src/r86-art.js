// R86 independent original vector interpretation of observed PvZ2 portraits.
// Keep the R54 source intact as a reference/fallback, never replace unrelated artwork.
import {isPvz2} from './r53-plants.js';
const T=Math.PI*2,clamp=n=>Math.max(0,Math.min(1,n));
const leafPal=['#dfff8c','#9ed534','#378820','#1d551d'];
const purple=['#e6a1fc','#9855c9','#592a88','#351448'];
const red=['#ffb89a','#eb5a4a','#ac292c','#641b24'];
const nuke=['#dca0a7','#934d68','#562c48','#291a32'];
const doom=['#bd9ba8','#805263','#432c40','#231823'];
function grad(c,x,y,r,p){const g=c.createRadialGradient(x-r*.26,y-r*.32,1,x,y,r);p.slice(0,3).forEach((a,i)=>g.addColorStop(i/2,a));return g;}
function shape(c,cmd,f,edge='#3e3829',w=2.2){c.beginPath();for(const [op,...a] of cmd){if(op==='M')c.moveTo(...a);else if(op==='L')c.lineTo(...a);else if(op==='C')c.bezierCurveTo(...a);else if(op==='Q')c.quadraticCurveTo(...a);else if(op==='Z')c.closePath();}if(f){c.fillStyle=f;c.fill();}if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke();}}
function body(c,cmd,x,y,r,p,w=2.5){shape(c,cmd,grad(c,x,y,r,p),p[3],w);}
function poly(c,pts,f,edge=null,w=2){shape(c,[...pts.map((p,i)=>[i?'L':'M',...p]),['Z']],f,edge,w);}
function line(c,pts,color,w=2){shape(c,pts.map((p,i)=>[i?'L':'M',...p]),null,color,w);}
function ell(c,x,y,rx,ry,f,edge=null,w=2,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,T);if(f){c.fillStyle=f;c.fill();}if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function orb(c,x,y,rx,ry,p){ell(c,x,y,rx,ry,grad(c,x,y,Math.max(rx,ry)*1.35,p),p[3],2.4);}
function leaf(c,x,y,a,len=34,w=13,p=leafPal){c.save();c.translate(x,y);c.rotate(a);body(c,[['M',-3,1],['C',len*.16,-w*.8,len*.44,-w*1.36,len,-1],['Q',len*.68,w*.9,len*.46,w*.62],['L',len*.39,w*.9],['Q',len*.12,w*.54,-3,1],['Z']],len*.43,0,len*.7,p);shape(c,[['M',0,1],['Q',len*.42,-1,len-4,-1]],null,p[2],1.5);c.restore();}
function roots(c,p=leafPal){leaf(c,-3,-2,Math.PI+.2,32,12,p);leaf(c,3,-2,-.2,33,12,p);leaf(c,-3,-4,Math.PI+.62,25,10,p);leaf(c,2,-4,-.7,26,9,p);}
function stem(c,p=leafPal,x=-4,y=-48){body(c,[['M',-7,0],['C',-12,-20,x-10,y+12,x-9,y],['L',x+9,y],['C',x+6,y+18,8,-16,10,0],['Z']],x,-20,44,p);shape(c,[['M',-3,-2],['Q',x-5,-23,x-5,y+5]],null,p[0],2.5);}
function blackEye(c,x,y,rx,ry,t,rot=0){c.save();c.translate(x,y);c.rotate(rot);if(t.blink>.85){shape(c,[['M',-rx,0],['Q',0,4,rx,0]],null,'#253229',2.5);}else{ell(c,0,0,rx,ry*(1-t.blink*.65),'#151419','#23261c',1.1);ell(c,-rx*.3,-ry*.34,rx*.35,ry*.31,'#fff');}c.restore();}
function whiteEye(c,x,y,rx,ry,t,edge='#126448'){if(t.blink>.85){line(c,[[x-rx,y],[x+rx,y]],edge,2);return;}ell(c,x,y,rx,ry*(1-t.blink*.65),'#fbffff',edge,2);}
function muzzle(c,x,y,rx,ry,p,inner='#162416',rot=-.06){c.save();c.translate(x,y);c.rotate(rot);orb(c,-3,0,rx+2,ry,p);ell(c,1,0,rx*.71,ry*.75,p[2],p[3],1);ell(c,2,0,rx*.51,ry*.62,inner);shape(c,[['M',-rx*.6,-ry*.6],['Q',0,-ry-1,rx*.53,-ry*.62]],null,p[0],2.8);c.restore();}
function highlight(c,cmd,color='#ffffff70',w=2.2){shape(c,cmd,null,color,w);}
function glow(c,x,y,r,p){const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,p+'90');g.addColorStop(1,p+'00');ell(c,x,y,r,r,g);}
function spark(c,x,y,a,k,color='#b3fff3'){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);line(c,[[-7,-11],[2,-5],[-4,0],[8,10]],color,2.2);c.restore();}
function peaBody(c,p,t,a,b,mode){
 const electricity=mode==='electric-pea',shadow=mode==='shadow-pea',goo=mode==='goo-pea',primal=mode==='primal-pea',powered=shadow&&p.r53Powered;
 const pal=powered?['#d4ffff','#87d9ff','#437fdf','#2d4796']:electricity?['#f5ffff','#b5ffe2','#50e5ac','#079467']:shadow?['#b8e649','#65ae30','#37674c','#173b38']:primal?['#f2ffb7','#b8e250','#71aa23','#326615']:['#f2ffb7','#b4df4c','#7cb729','#245f1b'];
 if(shadow){ell(c,0,1,34,8,'#171452','#6b3c9e',2);body(c,[['M',-4,0],['C',-1,-19,-33,-21,-23,-42],['Q',-20,-53,-9,-52],['L',3,-47],['C',-19,-33,-12,-22,1,-15],['Q',11,-6,4,1],['Z']],-8,-21,33,['#93ca54','#38685e','#44225f','#2b174c']);}
 else if(goo){body(c,[['M',-9,-42],['C',-16,-32,-8,-19,-21,-14],['C',-35,-13,-42,-2,-32,4],['Q',-18,11,-6,3],['Q',0,-4,9,5],['C',25,12,43,4,32,-7],['Q',27,-18,12,-19],['Q',5,-21,8,-41],['Z']],-8,-16,45,['#dc8aff','#9333b5','#481477','#2a0c4e']);ell(c,-19,-2,10,4,'#d391ee90');ell(c,13,0,9,3,'#d391ee88');ell(c,4,12,9,4,'#68229c','#2a104e',1.5);}
 else {roots(c,primal?['#c2e657','#75b233','#407a1d','#285717']:leafPal);stem(c,leafPal,-5,-51);if(primal){leaf(c,-7,-14,Math.PI+.38,26,13);leaf(c,6,-11,-.35,23,11);}}
 c.save();c.translate(-a*5,b);
 if(electricity)glow(c,-5,-61,50,'#20e9a1');
 if(shadow){
  body(c,[['M',-37,-51],['C',-47,-70,-26,-87,-14,-93],['C',-2,-109,-18,-113,-20,-122],['C',-10,-113,17,-113,11,-88],['C',37,-81,40,-57,28,-43],['C',12,-27,-27,-28,-37,-51],['Z']],-3,-68,59,pal);
  shape(c,[['M',-33,-46],['Q',-7,-22,26,-42],['Q',15,-33,-12,-34]],'#8874a980',null);
 }else if(primal){
  body(c,[['M',-36,-51],['L',-44,-55],['L',-36,-61],['L',-46,-66],['Q',-38,-78,-22,-83],['L',-30,-88],['Q',-19,-92,-5,-87],['L',-4,-96],['L',6,-89],['L',16,-101],['L',23,-89],['Q',39,-81,38,-58],['Q',26,-30,-1,-34],['L',-9,-28],['L',-18,-35],['L',-31,-31],['L',-27,-43],['Z']],-4,-65,53,pal);
  for(const [x,y,k] of [[-22,-85,-2.6],[-10,-89,-1.45]])leaf(c,x,y,k,30,12,['#bfeb55','#7bc728','#3b7c19','#285b11']);
  shape(c,[['M',-30,-74],['Q',-10,-92,9,-86],['L',15,-94],['L',21,-85],['L',29,-96],['Q',42,-81,30,-75],['Q',6,-81,-10,-62]],grad(c,-4,-79,36,pal),pal[3],2.1);
 }else{
  body(c,[['M',-39,-52],['C',-46,-77,-27,-93,-5,-94],['C',17,-96,36,-81,39,-60],['C',40,-39,24,-28,-2,-31],['C',-24,-30,-36,-39,-39,-52],['Z']],-5,-65,54,pal);
  if(goo){shape(c,[['M',-24,-87],['Q',-39,-113,-57,-98],['Q',-63,-92,-64,-80]],null,'#356e21',8);shape(c,[['M',-24,-87],['Q',-39,-113,-57,-98],['Q',-63,-92,-64,-80]],null,'#b9e94c',4);body(c,[['M',-64,-83],['Q',-83,-61,-69,-53],['Q',-54,-49,-53,-60],['Q',-52,-71,-64,-83],['Z']],-65,-63,23,['#dd8cf3','#8824a8','#44125f','#2b0f40']);body(c,[['M',-31,-38],['Q',-20,-28,-6,-33],['Q',2,-16,9,-30],['Q',24,-25,21,-43],['Z']],-8,-33,25,['#d18be4','#8425a4','#50136d','#351449']);}
 }
 highlight(c,[['M',-32,-59],['Q',-32,-80,-13,-86]],pal[0],4);
 if(electricity){whiteEye(c,-9,-69,10,13,t,'#22b787');whiteEye(c,13,-76,6,9,t,'#22b787');for(let k=0;k<5;k++)spark(c,Math.cos(k*T/5+t.time*1.2)*40-6,-63+Math.sin(k*T/5+t.time*1.2)*36,k*.73,.8,'#ddfff2');}
 else if(powered){whiteEye(c,-9,-66,9,12,t,'#315ec0');whiteEye(c,13,-72,5.6,8,t,'#315ec0');}
 else {blackEye(c,-10,-68,9,12,t,-.15);blackEye(c,11,-74,6.2,9,t,-.16);}
 if(primal)shape(c,[['M',-14,-53],['Q',-5,-47,3,-53]],null,'#487823',1.8);
 muzzle(c,44,shadow?-56:-62,15,22,pal,electricity?'#eaffff':powered?'#16245c':'#132514');
 if(electricity){for(let k=0;k<4;k++)spark(c,44+Math.cos(k*T/4+t.time)*22,-62+Math.sin(k*T/4+t.time)*23,k,.7,'#a0ffdd');}
 c.restore();
}
function dragon(c,p,t,a,b){
 const ice=p.id==='cold-snapdragon',thunder=p.id==='thunder-snapdragon';
 const face=ice?['#f8ffff','#d9e8fa','#9ebbd5','#426477']:thunder?['#e9ffff','#9ee9ff','#59bfdc','#326bab']:['#cce74a','#9cb920','#607516','#38490f'];
 const mane=ice?['#e1ffff','#8ddde2','#5eabc6','#387e93']:thunder?['#ddffff','#9adfff','#59b6ec','#3a6da8']:['#ffdd71','#f4a139','#bd6224','#784a20'];
 const base=ice?['#9fe9f4','#61bacb','#348aa3','#27596a']:thunder?['#adf4bc','#6abc95','#347c69','#225a58']:['#ffbc64','#d98028','#aa4e15','#653b1a'];
 leaf(c,-1,-2,Math.PI+.06,36,14,base);leaf(c,1,-1,-.14,39,14,base);
 shape(c,[['M',1,1],['L',-1,-19],['L',-32,-36],['L',-21,-70]],null,ice?'#285e78':thunder?'#2f6e5c':'#445a17',11);shape(c,[['M',1,0],['L',-1,-19],['L',-32,-36],['L',-21,-70]],null,ice?'#6cc0d8':thunder?'#8ac8ad':'#94ae30',6);
 for(let j=0;j<3;j++)leaf(c,-25,-36-j*10,2.9-j*.25,16,7,face);
 c.save();c.translate(0,b);c.rotate(-a*.075);
 if(thunder)glow(c,0,-65,61,'#58bbff');
 const frill=[['M',-28,-97],['L',-42,-106],['L',-40,-88],['L',-56,-94],['L',-48,-76],['L',-58,-71],['L',-43,-65],['L',-53,-52],['L',-36,-51],['L',-43,-38],['Q',-20,-38,-18,-55],['Z']];body(c,frill,-35,-72,48,mane);
 for(const [x,y] of [[-25,-95],[0,-101]])body(c,[['M',x-9,y+4],['Q',x-5,y-15,x-15,y-28],['Q',x+5,y-22,x+12,y+1],['Z']],x,y-7,28,ice?['#d0ffff','#74dbe4','#2dacc6','#27798a']:thunder?['#fff','#c8f8ff','#7bbee6','#376ba9']:['#fcffb0','#c7df46','#8aa622','#53641b']);
 const silhouette=ice?[['M',-36,-72],['Q',-35,-95,-16,-101],['L',-10,-106],['L',-4,-100],['L',11,-108],['L',9,-97],['Q',26,-99,38,-87],['L',46,-90],['L',43,-78],['L',50,-74],['L',43,-62],['Q',49,-32,22,-29],['Q',-17,-24,-35,-47],['L',-41,-47],['L',-35,-57],['Z']]:[['M',-37,-63],['C',-42,-83,-22,-103,3,-99],['C',27,-97,40,-86,41,-71],['Q',55,-64,42,-49],['Q',28,-26,2,-31],['Q',-27,-28,-37,-63],['Z']];
 body(c,silhouette,0,-70,57,face);
 // Distinct brow and eye; the head opens at the real attack event.
 ell(c,8,-67,15,12,ice?'#fbf4bd':thunder?'#fff':'#ffeb83',face[3],1.8);
 if(!thunder)ell(c,10,-67,3.3,8,ice?'#617b91':'#b35520');
 body(c,[['M',-16,-77],['Q',7,-93,39,-78],['Q',37,-67,22,-68],['Q',4,-76,-14,-67],['Z']],7,-78,36,face);
 const open=a*18;
 body(c,[['M',-15,-46],['Q',11,-58,34,-48],['Q',50,-64,55,-53],['L',52,-38],['Q',28,-22-open,-4,-31-open],['Q',-20,-36-open,-15,-46],['Z']],14,-40+open/2,48,face);
 shape(c,[['M',-13,-47],['Q',13,-57,40,-44],['L',41,-39-open*.55],['Q',11,-43-open*.65,-13,-47],['Z']],'#29342f',face[3],1.5);
 for(const [x,y,k] of [[0,-48,1],[17,-48,1],[30,-45,1]])poly(c,[[x-5,y],[x+2,y-9],[x+7,y]],'#fff2c1',face[3],1.1);
 body(c,[['M',38,-48],['Q',37,-65,51,-74],['Q',50,-57,58,-48],['Q',58,-39,46,-38],['Z']],49,-54,21,face);
 ell(c,48,-51,5,2.6,face[3],null,1,-.3);
 if(ice){for(const [x,y,a] of [[-20,-82,.15],[6,-92,.2],[21,-43,.1]])highlight(c,[['M',x-10,y],['Q',x-3,y+11,x+7,y+3]],'#fff9',2.3);}
 else if(thunder){for(let k=0;k<5;k++){const q=k*T/5+t.time*.8;spark(c,Math.cos(q)*47,-65+Math.sin(q)*40,q,.9,'#e7ffff');}line(c,[[-21,-80],[-12,-69],[-16,-55],[-1,-45]],'#d8faff',2);}
 else {ell(c,-11,-88,13,6,'#d5e96b70');ell(c,-21,-61,6,3,'#d0de5f80');}
 c.restore();
}
function moon(c,p,t,a,b){
 const deep=['#7ee163','#289a4c','#116641','#12483e'];leaf(c,-5,-1,Math.PI+.25,37,13,deep);leaf(c,7,0,-.25,37,13,deep);
 orb(c,0,-22,24,29,['#f5ff92','#badc45','#69a331','#315b29']);
 blackEye(c,-10,-23,5.5,7,t,.12);blackEye(c,11,-24,5.5,7,t,-.12);shape(c,[['M',-2,-14],['Q',4,-9,9,-15]],null,'#315326',1.8);
 leaf(c,-4,-44,Math.PI+.12,35,9,deep);leaf(c,3,-44,-.1,36,9,deep);leaf(c,0,-45,-2.5,26,9,deep);
 c.save();c.translate(0,-46+b*.5);const blue=['#b6faff','#71c6ff','#384de0','#2838a0'];
 for(const [x,dx,y,rot] of [[-15,-6,-47,-.2],[18,5,-47,.17],[0,0,-64,0]]){c.save();c.translate(x,0);c.rotate(rot);body(c,[['M',-12,0],['C',-28,-21,-24,-45,dx,y],['Q',21,-43,18,-18],['Q',15,6,-12,0],['Z']],0,-24,47,blue);highlight(c,[['M',-10,-4],['Q',-21,-30,dx-3,y+8]],'#d8f6ff99',2.3);c.restore();}
 if(a>0)glow(c,0,-34,43,'#99d9ff');
 c.restore();
}
function reed(c,p,t,a,b){
 const g=['#edff9e','#aed940','#559a22','#2e561c'];for(const [x,dir] of [[-3,-1],[5,1],[-5,-1],[1,1]]){c.save();c.translate(x,0);c.scale(dir,1);body(c,[['M',0,1],['Q',3,-31,19,-43],['Q',36,-49,38,-18],['Q',25,-33,17,-23],['Q',10,-13,0,1],['Z']],17,-23,33,g);c.restore();}
 shape(c,[['M',0,0],['Q',-3,-23,-11,-47],['Q',-12,-65,-16,-78]],null,'#47771e',5);
 c.save();c.translate(-8,-76+b);c.rotate(-.52+Math.sin(t.time*2)*.04*t.motion);
 glow(c,0,-14,44,'#2bffa0');
 body(c,[['M',-19,-18],['Q',-23,-39,-13,-49],['Q',-2,-52,10,-37],['Q',22,-23,21,-1],['Q',17,14,7,16],['Q',-12,11,-19,-18],['Z']],0,-16,38,['#ffffff','#effff7','#c2ffe4','#148751'],2.7);
 shape(c,[['M',-13,-42],['L',-4,-25],['Q',1,-17,6,-22],['L',-7,-44]],'#20f89b',null);
 ell(c,-6,-9,4.8,8,'#258c60');ell(c,10,-16,4,7,'#258c60');ell(c,-8,-12,1.8,3,'#fff');ell(c,8,-18,1.6,2.8,'#fff');
 shape(c,[['M',-12,-21],['Q',-6,-28,0,-23]],null,'#208750',2.5);
 if(a>0)for(let i=0;i<3;i++)spark(c,Math.cos(i*T/3)*28,-15+Math.sin(i*T/3)*32,i,.85,'#aaffdc');
 c.restore();
}
function spore(c,p,t,a,b){
 const cap=['#ffb4fb','#e752b5','#a02679','#4c173e'],spot=['#b28bff','#7636c9','#40148f','#39134a'];
 c.save();c.translate(0,b);c.scale(1+a*.025,1-a*.055);
 body(c,[['M',-21,3],['C',-26,-16,-15,-33,-18,-49],['L',22,-53],['C',20,-30,32,-9,20,3],['Q',1,10,-21,3],['Z']],2,-20,43,['#f7ddff','#c9a3f3','#906abf','#6a428b']);
 body(c,[['M',-48,-42],['C',-49,-72,-22,-100,4,-102],['C',32,-103,48,-89,52,-61],['Q',54,-44,37,-38],['Q',12,-34,0,-44],['Q',-28,-27,-48,-42],['Z']],-3,-72,67,cap);
 for(const [x,y,rx,ry] of [[-29,-68,9,15],[-11,-90,10,6],[2,-66,13,12],[24,-88,10,7],[41,-60,6,10]])ell(c,x,y,rx,ry,grad(c,x,y,rx+ry,spot),null);
 body(c,[['M',-45,-43],['Q',-25,-54,-15,-56],['Q',2,-58,10,-42],['Q',20,-61,38,-50],['L',43,-39],['Q',28,-34,17,-44],['Q',11,-24,0,-36],['Q',-21,-44,-45,-43],['Z']],4,-44,43,spot);
 blackEye(c,-1,-30,5.2,8,t,.2);blackEye(c,16,-32,4.5,7,t,-.15);shape(c,[['M',5,-15],['Q',9,-20,15,-16]],null,'#713477',2.4);
 c.save();c.translate(19,-87);c.rotate(-.61-a*.1);body(c,[['M',-13,-10],['Q',3,-16,18,-13],['L',29,-17],['L',29,17],['L',14,13],['Q',-3,19,-13,10],['Z']],7,0,35,cap);muzzle(c,30,0,11,18,cap,'#4e143f',0);c.restore();
 highlight(c,[['M',-40,-65],['Q',-27,-88,-11,-93]],'#ffd5fc91',3.3);
 c.restore();
}
export function drawR86Pvz2(c,p,time=0,reduced=false){
 if(!['spore-shroom','moonflower','lightning-reed','snapdragon','cold-snapdragon','thunder-snapdragon','electric-pea','shadow-pea','goo-pea'].includes(p?.id))return false;
 const a=clamp((p.attackFx||0)/.32),phase=((time+(p.age||0)*.07)%4.8+4.8)%4.8,t={time:reduced?0:time,motion:reduced?0:1,blink:reduced?0:clamp(1-Math.abs(phase-4.55)/.115)},b=reduced?0:Math.sin(time*2.2)*1.3;
 c.save();
 if(p.id==='spore-shroom')spore(c,p,t,a,b);
 else if(p.id==='moonflower')moon(c,p,t,a,b);
 else if(p.id==='lightning-reed')reed(c,p,t,a,b);
 else if(p.id.endsWith('snapdragon'))dragon(c,p,t,a,b);
 else peaBody(c,p,t,a,b,p.id);
 c.restore();return true;
}
export function drawR86Pvz2Round(c,b,time=0){
 const id=b.artPlantId;if(!['spore-shroom','goo-pea','electric-pea','thunder-snapdragon','shadow-pea'].includes(id))return false;
 const pal=id==='spore-shroom'?['#fbd5ff','#d686e6','#8741b9','#682c80']:id==='goo-pea'?['#da91f8','#9e46bb','#591c85','#3b104f']:id==='electric-pea'?['#ffffff','#b1ffe5','#35dba0','#1d9b72']:id==='thunder-snapdragon'?['#ffffff','#a8e9ff','#54a8ed','#3169a8']:['#d3f49b','#7ab34f','#503d83','#31204d'];
 c.save();const v=clamp(1-Math.abs(b.x-(b.originX??b.x))/100);c.translate(b.x+(b.r54Dx||0)*v,b.y+(b.r54Dy||0)*v);
 if(id==='electric-pea'||id==='thunder-snapdragon'){glow(c,0,0,24,pal[1]);for(let j=0;j<3;j++)spark(c,Math.cos(j*T/3+time*8)*12,Math.sin(j*T/3+time*8)*12,j,.55,'#edffff');}
 if(id==='goo-pea'){for(let i=1;i<3;i++)ell(c,-i*7,Math.sin(time*8+i)*4,5,3,'#8b39ad99');}
 orb(c,0,0,id==='spore-shroom'?10:11,id==='spore-shroom'?9:10,pal);
 if(id==='spore-shroom'){for(let j=0;j<3;j++)ell(c,Math.cos(j*T/3)*5,Math.sin(j*T/3)*5,2,2,'#7139ac');}
 ell(c,-3,-4,3,2,pal[0]);c.restore();return true;
}
const FUSION_IDS=['nut-chomper','xc-cherry-chomp-nut','doom-cherry','travel-nuclear-cherry','xc-nuclear-nut'];
export const isR86FusionArt=id=>FUSION_IDS.includes(id);
function walnut(c,p,t,a,pal,maw=false,leafBack=false){
 const damage=p.maxHp>0?1-p.hp/p.maxHp:0;
 if(leafBack){for(const [x,y,k] of [[-23,-29,-2.95],[-28,-47,-2.5],[-14,-76,-2.25],[16,-86,-.55]])leaf(c,x,y,k,33,11);}
 const bodyPath=[['M',-37,-15],['C',-46,-39,-43,-65,-27,-87],['Q',-15,-103,0,-96],['Q',14,-104,29,-87],['C',45,-70,48,-39,37,-18],['Q',29,4,3,5],['Q',-29,7,-37,-15],['Z']];
 body(c,bodyPath,-7,-57,68,pal,3);highlight(c,[['M',-29,-65],['Q',-34,-38,-24,-15]],pal[0]+'90',3);
 for(let k=0;k<31;k++){const q=k*2.4,r=Math.sqrt((k+.5)/31),x=Math.cos(q)*29*r,y=-43+Math.sin(q)*42*r;if(y<-35&&x>-23&&x<27)continue;shape(c,[['M',x-2,y],['Q',x,y+2,x+3,y]],null,pal[3]+'65',1.4);}
 if(maw){
  ell(c,-11,-65,9,10,'#fff5d7',pal[3],1.5);ell(c,15,-67,8,9,'#fff5d7',pal[3],1.5);ell(c,-8,-65,3,4,pal[3]);ell(c,18,-67,2.7,4,pal[3]);
  const open=10+27*a+(p.digestTimer>0?2.5*Math.sin(t.time*11)*t.motion:0);
  body(c,[['M',-29,-45],['Q',-10,-51,9,-46],['Q',27,-54,39,-43],['Q',35,-43+open,10,-43+open],['Q',-14,-38+open,-29,-45],['Z']],6,-42+open*.5,34,[pal[1],pal[2],pal[3],pal[3]],2.2);
  ell(c,7,-42+open*.35,25,Math.max(4,open*.32),'#261521');
  for(let j=0;j<5;j++){const x=-19+j*12;poly(c,[[x-4,-45],[x+1,-36],[x+6,-45]],'#fff6df','#7d6854',.9);if(open>13)poly(c,[[x-4,-43+open],[x+1,-50+open],[x+6,-43+open]],'#fff6df','#7d6854',.9);}
  if(p.digestTimer>0)ell(c,8,-36+open*.4,9,3,'#c984ad88');
 }else{for(const [x,y,rx] of [[-10,-65,10],[17,-67,9]]){ell(c,x,y,rx,rx+1,'#f7d48e',pal[3],2);ell(c,x+1,y,rx*.4,rx*.5,'#241c28');ell(c,x-1,y-3,2,2,'#fff');}line(c,[[-18,-77],[-1,-72]],pal[3],3);line(c,[[10,-74],[25,-79]],pal[3],3);shape(c,[['M',-7,-43],['Q',4,-52,15,-44]],null,pal[3],2.4);}
 if(damage>.33)line(c,[[29,-86],[18,-72],[24,-58],[13,-46]],pal[3],3);if(damage>.66)line(c,[[-35,-38],[-21,-29],[-28,-15],[-13,-4]],pal[3],3);
}
function cherry(c,p,t,pal,nuclear){
 const swell=1+.08*clamp(p.age/.8),f=pal;
 c.save();c.scale(swell,swell);
 shape(c,[['M',-26,-51],['Q',-37,-77,-5,-95],['Q',16,-92,24,-56]],null,'#604638',6);shape(c,[['M',-26,-51],['Q',-37,-77,-5,-95],['Q',16,-92,24,-56]],null,'#a28c65',2.3);
 leaf(c,-6,-93,-2.5,27,10);leaf(c,-2,-94,-.32,29,10);
 for(const [x,y,rx,ry] of [[-21,-29,26,30],[22,-34,28,31]]){
  body(c,[['M',x-rx,y-3],['C',x-rx-3,y-ry*.9,x-rx*.35,y-ry-4,x,y-ry+3],['C',x+rx*.5,y-ry-8,x+rx+3,y-ry*.48,x+rx,y+3],['C',x+rx-2,y+ry,x-rx*.65,y+ry+3,x-rx,y-3],['Z']],x-3,y-4,rx*1.55,f,2.7);
  highlight(c,[['M',x-rx*.64,y-6],['Q',x-rx*.5,y-ry*.65,x-4,y-ry*.74]],f[0],3);
  for(let j=0;j<9;j++){const q=j*2.4,rr=Math.sqrt((j+.5)/9),u=x+Math.cos(q)*rx*.74*rr,v=y+Math.sin(q)*ry*.65*rr;if(v<y+8)continue;ell(c,u,v,2.2,1.5,f[3]+'88');}
  ell(c,x-7,y-6,6.7,8,nuclear?'#e7e8a2':'#f4d79d',f[3],1.6);ell(c,x+8,y-7,5.8,7,nuclear?'#e7e8a2':'#f4d79d',f[3],1.6);
  ell(c,x-5,y-5,2.2,3,f[3]);ell(c,x+10,y-6,2.1,3,f[3]);line(c,[[x-14,y-16],[x-1,y-12]],f[3],3);line(c,[[x+4,y-12],[x+14,y-17]],f[3],3);shape(c,[['M',x-9,y+13],['Q',x,y+5,x+10,y+12]],null,f[3],2.4);
  if(nuclear)ell(c,x+rx*.59,y+8,3.5,2.4,'#b4db7f80');
 }
 c.restore();
}
export function drawR86FusionPlant(c,p,time=0,reduced=false){
 if(!isR86FusionArt(p?.id))return false;
 const t={time:reduced?0:time,motion:reduced?0:1},a=reduced?0:clamp((p.attackFx||0)/.3);
 c.save();
 if(p.id==='doom-cherry'||p.id==='travel-nuclear-cherry')cherry(c,p,t,p.id==='doom-cherry'?doom:nuke,p.id!=='doom-cherry');
 else if(p.id==='xc-nuclear-nut')walnut(c,p,t,a,nuke,false,false);
 else walnut(c,p,t,a,p.id==='xc-cherry-chomp-nut'?red:purple,true,p.id==='xc-cherry-chomp-nut');
 c.restore();return true;
}

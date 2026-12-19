// R2-3 original vector artwork for the named squash family and ice-electric fusions.
export const R2_3_SQUASH_IDS=Object.freeze(['squash','solar-squash','puff-squash','garlic-squash','squash-pumpkin','magnet-squash','melon-squash','squash-torch','doom-squash','v6-chomper-squash','v6-cherry-squash','fire-squash','v10-ice-squash','v10-three-squash','v10-fume-squash','v10-squash-pea','v10-squash-wall','v10-squash-hypno','v10-squash-spike','v10-squash-cactus','v10-squash-blover','v10-squash-star','v10-squash-cabbage','v10-squash-kernel','v10-squash-umbrella','v10-squash-marigold','travel-cat-squash']);
export const R2_3_IDS=Object.freeze([...R2_3_SQUASH_IDS,'ice-electric-pea','doom-thunder','shatter-ice-pea','thunder-mushroom','thunderstorm-mushroom','thunder-god-shatter','boomerang-umbrella']);
const ids=new Set(R2_3_IDS),TAU=Math.PI*2;
export const isR2_3Art=id=>ids.has(id);
const P={green:['#e2ef9f','#a0cd59','#5b8d37','#2c542b'],ice:['#f1fdff','#a7e1f4','#59a7ca','#295c80'],fire:['#ffe59a','#ff9b42','#d44629','#792c2b'],cherry:['#ffcfb6','#ef6b63','#b73544','#72263b'],doom:['#d6c0ed','#9278bc','#514071','#29233f'],nut:['#f7d6a4','#c69254','#875832','#54352b'],silver:['#f3f8eb','#b8c9c2','#7d9996','#465e63'],hypno:['#ffd9f3','#c7a1e8','#9165c4','#55365f']};
function grad(c,x,y,r,p){const g=c.createRadialGradient?.(x-r*.28,y-r*.38,0,x,y,r);if(!g?.addColorStop)return p[1];p.forEach((v,i)=>g.addColorStop(i/3,v));return g;}
function shape(c,fn,f,e,w=1.8){c.beginPath();fn(c);c.closePath();c.fillStyle=f;c.fill();if(e){c.strokeStyle=e;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,f,e=null,w=1.5,a=0){c.beginPath();c.ellipse(x,y,rx,ry,a,0,TAU);c.fillStyle=f;c.fill();if(e){c.strokeStyle=e;c.lineWidth=w;c.stroke();}}
function line(c,pts,col,w=2){c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke();}
function leaf(c,x,y,a,s=1,p=P.green){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);shape(c,k=>{k.moveTo(0,0);k.bezierCurveTo(12,-26,35,-26,51,-10);k.bezierCurveTo(35,9,17,11,0,0);},grad(c,25,-8,32,p),p[3]);line(c,[[3,0],[24,-9],[45,-11]],p[2]);for(const i of [15,25,35])line(c,[[i,-i*.22],[i+3,-i*.22-6]],p[0],.9);c.restore();}
function eye(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);oval(c,0,0,8,9,'#fff9dc','#4c482d');oval(c,2.8,1,3.9,5.4,'#273428');oval(c,1.4,-1.5,1.6,1.8,'#fff');c.restore();}
function star(c,x,y,r,col,edge){shape(c,k=>{for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,l=i%2?r*.48:r;const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;i?k.lineTo(X,Y):k.moveTo(X,Y);}},col,edge);}
function bolt(c,x,y,s=1,col='#e0ffff'){c.save();c.translate(x,y);c.scale(s,s);shape(c,k=>{k.moveTo(0,-18);k.lineTo(-11,2);k.lineTo(-2,2);k.lineTo(-6,18);k.lineTo(13,-7);k.lineTo(3,-7);k.lineTo(9,-18);},col,'#2966a2');c.restore();}
function crystal(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);shape(c,k=>{k.moveTo(0,-25);k.lineTo(13,-9);k.lineTo(7,15);k.lineTo(-8,12);k.lineTo(-13,-7);},grad(c,0,-5,28,P.ice),'#4e83b2');line(c,[[0,-25],[2,-3],[-8,12]],'#efffff');line(c,[[2,-3],[13,-9]],'#fff',1);c.restore();}
function squash(c,x,y,s,p,a,style=''){c.save();c.translate(x,y);c.scale(s*(1+a*.09),s*(1-a*.1));const e=p[3];
 shape(c,k=>{k.moveTo(-25,-2);k.bezierCurveTo(-48,-11,-48,-42,-31,-63);k.bezierCurveTo(-24,-72,-22,-88,-9,-93);k.bezierCurveTo(11,-100,25,-86,28,-66);k.bezierCurveTo(45,-50,45,-13,30,-4);k.bezierCurveTo(12,6,-11,5,-25,-2);},grad(c,-5,-48,59,p),e,2.8);
 shape(c,k=>{k.moveTo(-34,-23);k.bezierCurveTo(-45,-44,-26,-69,-17,-76);k.bezierCurveTo(-28,-58,-22,-29,-15,-13);k.quadraticCurveTo(-30,-15,-34,-23);},p[2]+'75',null);
 line(c,[[-23,-59],[-29,-43],[-26,-28]],p[0],2.7);line(c,[[25,-53],[30,-38],[28,-22]],p[2],2.4);oval(c,-13,-74,10,5,p[0],null,1,-.35);
 shape(c,k=>{k.moveTo(-9,-92);k.quadraticCurveTo(-8,-108,4,-108);k.quadraticCurveTo(15,-109,14,-99);k.lineTo(7,-99);k.quadraticCurveTo(6,-106,1,-98);k.lineTo(4,-92);},grad(c,0,-100,15,P.green),'#355129');
 leaf(c,1,-92,-.4,.55);eye(c,-12,-45,1.05);eye(c,11,-47,1);line(c,[[-25,-58],[-10,-52],[-4,-49]],e,4.8);line(c,[[4,-51],[14,-56],[23,-61]],e,4.8);
 shape(c,k=>{k.moveTo(-12,-22);k.quadraticCurveTo(-1,-35,15,-27);k.lineTo(17,-22);k.quadraticCurveTo(0,-25,-12,-22);},'#423327',e);
 if(style==='melon')for(const i of [-19,-4,13])line(c,[[i,-85],[i-4,-70],[i+1,-58]],'#346f38',3);
 if(style==='nut')for(const [a,b] of [[-26,-66],[25,-30],[-14,-10]])line(c,[[a-3,b-3],[a+3,b],[a-2,b+6]],'#78522c');
 if(style==='doom')for(const [a,b] of [[-27,-62],[26,-64],[-26,-21]])oval(c,a,b,5,4,'#b6a4dc','#473b62');c.restore();}
function pea(c,x,y,s,p){c.save();c.translate(x,y);c.scale(s,s);shape(c,k=>{k.moveTo(-15,13);k.bezierCurveTo(-32,-1,-25,-31,-7,-35);k.bezierCurveTo(8,-41,21,-29,24,-11);k.bezierCurveTo(37,-18,41,-11,41,0);k.bezierCurveTo(41,13,33,19,24,12);k.bezierCurveTo(9,24,-8,22,-15,13);},grad(c,0,-7,42,p),p[3],2.5);oval(c,35,0,10,13,p[1],p[3],2);oval(c,36,0,6,9,p[3]);eye(c,-2,-16,.85);line(c,[[-13,-24],[-1,-22]],p[3],3);c.restore();}
function mushroom(c,x,y,s,p){c.save();c.translate(x,y);c.scale(s,s);shape(c,k=>{k.moveTo(-20,0);k.quadraticCurveTo(-28,-25,-16,-46);k.lineTo(17,-46);k.quadraticCurveTo(29,-18,21,0);},grad(c,0,-24,34,['#fff1dc','#e3d2be','#a99bb3','#574a66']),'#473c58');shape(c,k=>{k.moveTo(-43,-40);k.bezierCurveTo(-46,-76,-22,-105,0,-108);k.bezierCurveTo(28,-106,49,-76,43,-40);k.quadraticCurveTo(0,-24,-43,-40);},grad(c,0,-75,49,p),p[3],2.5);oval(c,0,-42,39,9,p[2],p[3]);for(const x of [-23,20])oval(c,x,-73,7,5,p[0],null,1,-.4);eye(c,-10,-23,.8);eye(c,11,-24,.8);line(c,[[-21,-34],[-6,-28]],p[3],3);line(c,[[7,-29],[20,-35]],p[3],3);c.restore();}
function corn(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);oval(c,0,-17,12,26,'#efcd59','#77572e',2);for(let i=-3;i<=3;i++)for(let j=-1;j<=1;j++)oval(c,j*6,-17+i*6,3.2,3.3,'#ffeaa0','#bd913b',.7);leaf(c,-5,0,-1.9,.5);leaf(c,5,0,-1.1,.45);c.restore();}
function flower(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);for(let i=0;i<10;i++){const a=i*TAU/10;oval(c,Math.cos(a)*17,Math.sin(a)*17,8,12,'#fbd66b','#9a6c2d',1,a+Math.PI/2);}oval(c,0,0,13,13,'#a46a32','#684827');c.restore();}
function direct(c,p,q){const id=p.id,a=q.attack;c.save();c.translate(q.sway,-q.wind*8);c.scale(1+q.wind*.08,1-q.wind*.1);oval(c,0,4,43,8,'#294c293d');
 if(id==='doom-thunder'||id==='thunder-mushroom'||id==='thunderstorm-mushroom'){
  mushroom(c,0,0,id==='thunderstorm-mushroom'?1.12:1,P.doom);bolt(c,0,-76,id==='thunderstorm-mushroom'?1.65:1.24,'#fff18b');bolt(c,-29,-66,.46);bolt(c,30,-65,.46);
  if(id!=='doom-thunder'){for(let i=0;i<(id==='thunderstorm-mushroom'?8:4);i++){const a=i*Math.PI/(id==='thunderstorm-mushroom'?4:2);bolt(c,Math.cos(a)*43,-68+Math.sin(a)*22,.35,'#dffaff');}}
 }else if(id==='boomerang-umbrella'){
  leaf(c,-7,0,2.8,.85);leaf(c,8,0,-.3,.85);shape(c,k=>{k.moveTo(-36,-48);k.quadraticCurveTo(-30,-92,0,-96);k.quadraticCurveTo(31,-92,37,-48);k.quadraticCurveTo(0,-61,-36,-48);},grad(c,0,-70,55,['#f5ffd0','#a6cf5e','#548b3b','#315f35']),'#315f35',3);
  for(let i=0;i<5;i++)line(c,[[-30+i*15,-58],[-25+i*13,-79],[-15+i*8,-91]],'#eaffc0',2);
  mushroom(c,0,-2,.72,P.green);for(let i=0;i<2;i++){const x=i?25:-25;line(c,[[x,-67],[x+8,-90],[x+21,-94]],'#e6c15c',4);}
 }else if(id==='thunder-god-shatter'){
  // Original frost-thunder marksman: exposed stem, layered ice leaves, a faceted
  // shooting head and a forward-facing crystal muzzle (not a mushroom cap).
  const deep=['#ecffff','#92e7f8','#418dbd','#1e456d'],metal=['#f9ffff','#a6d7e9','#4f8bad','#204c76'];
  leaf(c,-3,0,2.95,.96,deep);leaf(c,5,0,-.32,.9,deep);
  leaf(c,-2,-2,3.55,.56,P.ice);leaf(c,4,-1,.25,.5,P.ice);
  shape(c,k=>{k.moveTo(-13,0);k.quadraticCurveTo(-15,-23,-8,-42);k.lineTo(10,-45);k.quadraticCurveTo(4,-18,10,0);},grad(c,-2,-21,30,deep),deep[3],2.4);
  line(c,[[-5,-1],[-7,-20],[-3,-39]],'#d8fcff',2.6);
  c.save();c.translate(-a*4,0);
  // Jagged crystalline crown, never a cap: pointed long crystals radiate backward.
  for(const [x,y,s,rot] of [[-29,-76,.79,-.58],[-17,-95,1,-.2],[1,-97,.94,.27],[19,-86,.67,.65]]){
   c.save();c.translate(x,y);c.rotate(rot);crystal(c,0,0,s);c.restore();
  }
  shape(c,k=>{k.moveTo(-29,-44);k.lineTo(-39,-62);k.quadraticCurveTo(-42,-76,-28,-88);k.lineTo(-8,-96);k.lineTo(13,-91);k.quadraticCurveTo(28,-84,30,-64);k.lineTo(26,-51);k.lineTo(15,-39);k.lineTo(-10,-33);k.quadraticCurveTo(-22,-34,-29,-44);},grad(c,-8,-68,44,deep),deep[3],2.7);
  shape(c,k=>{k.moveTo(-28,-83);k.lineTo(-10,-93);k.lineTo(2,-86);k.lineTo(-18,-65);k.lineTo(-32,-61);},'#c9f5ff',null);
  shape(c,k=>{k.moveTo(6,-92);k.lineTo(17,-87);k.lineTo(26,-65);k.lineTo(10,-70);},'#5eacd1','#3d84ae',1.1);
  eye(c,-10,-62,1.12);line(c,[[-23,-72],[-12,-69],[-3,-65]],'#173c61',4.1);
  // Long icy barrel, with an open luminous forward hole and a reinforced ice ring.
  shape(c,k=>{k.moveTo(9,-60);k.quadraticCurveTo(23,-62,40,-58);k.lineTo(50,-51);k.lineTo(50,-32);k.lineTo(36,-26);k.quadraticCurveTo(22,-29,13,-35);k.lineTo(7,-45);},grad(c,28,-45,32,metal),deep[3],2.7);
  line(c,[[16,-55],[32,-53],[43,-49]],'#efffff',2.7);
  shape(c,k=>{k.moveTo(38,-60);k.lineTo(50,-58);k.lineTo(58,-48);k.lineTo(58,-33);k.lineTo(49,-24);k.lineTo(38,-28);k.quadraticCurveTo(40,-43,38,-60);},grad(c,48,-42,24,metal),'#245879',2.6);
  oval(c,51,-42,7,14,'#133656','#c2f5ff',2.1);oval(c,52,-42,3.5,8,'#69dfff');
  if(a>0){oval(c,57,-42,7*a+2,8*a+2,'#d7ffff');line(c,[[60,-43],[67,-46],[72,-40]],'#fff5a1',2.5);}
  bolt(c,-26,-45,.57,'#fff3a0');bolt(c,12,-78,.58,'#fff3a0');bolt(c,-21,-94,.38,'#fff5ae');
  line(c,[[-33,-59],[-46,-72],[-43,-84],[-33,-91]],'#fbf1a4',2.2);
  line(c,[[16,-89],[29,-102],[35,-95],[43,-103]],'#ffffc5',2.1);
  c.restore();
 }else if(id==='ice-electric-pea'||id==='shatter-ice-pea'){
  leaf(c,-2,0,2.8,.8,P.ice);leaf(c,1,0,-.2,.75,P.ice);shape(c,k=>{k.moveTo(-10,0);k.quadraticCurveTo(-14,-27,-5,-50);k.lineTo(10,-51);k.quadraticCurveTo(4,-25,8,0);},grad(c,0,-24,32,P.ice),'#2a6385',2);pea(c,-8-a*4,-62,1.05,P.ice);bolt(c,-14,-77,.67);
  if(id==='shatter-ice-pea')for(const [x,y,s] of [[-31,-89,.85],[-8,-102,.9],[14,-87,.6],[-22,-29,.45]])crystal(c,x,y,s);else{bolt(c,-30,-65,.46,'#fff3a1');bolt(c,-15,-41,.46,'#fff3a1');}
 }else{
  const cherry=id.includes('cherry'),fire=id.includes('fire')||id==='squash-torch',ice=id.includes('ice'),doom=id.includes('doom'),nut=id.includes('wall')||id.includes('pumpkin'),silver=id.includes('marigold')||id.includes('magnet'),hypno=id.includes('hypno');
  const pal=cherry?P.cherry:fire?P.fire:ice?P.ice:doom?P.doom:nut?P.nut:silver?P.silver:hypno?P.hypno:P.green;
  leaf(c,-6,-1,2.92,.77);leaf(c,6,1,-.12,.75);
  if(id==='v10-three-squash'){for(const [x,y,s] of [[-28,-12,.64],[28,-12,.64],[0,0,.86]]){squash(c,x,y,s,pal,a);pea(c,x+13,y-34,s*.58,pal);}}
  else {
   if(id==='v10-squash-spike')for(let i=-3;i<=3;i++)shape(c,k=>{k.moveTo(i*13-7,1);k.lineTo(i*13,-18-Math.abs(i%2)*5);k.lineTo(i*13+7,1);},'#b7c58d','#3c653b');
   squash(c,0,0,id==='puff-squash'?.73:id==='v10-squash-spike'?.77:1,pal,a,id==='melon-squash'?'melon':nut?'nut':doom?'doom':'');
   if(id==='solar-squash'||id.includes('marigold'))flower(c,-26,-87,.73);
   if(cherry){for(const [x,y] of [[-16,-95],[12,-99]]){oval(c,x,y,12,11,grad(c,x,y,16,P.cherry),'#7d293a');line(c,[[x,y-9],[x+5,y-22]],'#4b7837',2.4);}if(id==='cherry-emperor-squash')for(let i=-2;i<=2;i++)shape(c,k=>{k.moveTo(i*12-5,-82);k.lineTo(i*12,-103-Math.abs(i)*3);k.lineTo(i*12+6,-82);},'#f56863','#792d33');}
   if(fire)for(const [x,y] of [[-28,-64],[28,-57],[-16,-84],[18,-83]])shape(c,k=>{k.moveTo(x-5,y+9);k.quadraticCurveTo(x-15,y-6,x+1,y-20);k.quadraticCurveTo(x-2,y-6,x+10,y-2);k.quadraticCurveTo(x+13,y+8,x-5,y+9);},'#ffcf5b','#b9422c');
   if(ice){crystal(c,-24,-78,.65);crystal(c,22,-77,.6);}
   if(['v10-squash-pea','v10-fume-squash','v10-squash-cactus'].includes(id))pea(c,25,-51,.69,pal);
   if(id==='v10-squash-cactus')for(const [x,y] of [[-34,-38],[-25,-68],[24,-72],[32,-36]])line(c,[[x,y],[x+(x<0?-8:8),y-5]],'#416d3a',2.4);
   if(id==='v6-chomper-squash'){shape(c,k=>{k.moveTo(8,-60);k.quadraticCurveTo(59,-53,38,-20);k.quadraticCurveTo(17,-16,8,-60);},'#5a3849','#2e3f27',2.5);for(const [x,y] of [[19,-55],[31,-50],[41,-43],[33,-23],[22,-28]])shape(c,k=>{k.moveTo(x-4,y);k.lineTo(x+5,y);k.lineTo(x+1,y+(y<-35?9:-9));},'#fff1ce','#957d64');}
   if(id==='v10-squash-blover')for(let i=0;i<3;i++)leaf(c,0,-96,i*TAU/3,.65);
   if(id==='v10-squash-star')star(c,27,-58,20,'#ffe480','#98722e');
   if(id==='v10-squash-kernel')corn(c,29,-46,.8);
   if(id==='v10-squash-cabbage'||id==='melon-squash'){oval(c,28,-57,17,17,grad(c,28,-57,20,P.green),'#356534');for(const a of [-9,0,9])line(c,[[28+a,-72],[28+a+3,-58],[28+a,-43]],'#639745');}
   if(id==='v10-squash-umbrella')for(const a of [-2.9,-2.3,-1.7,-1.05,-.45])leaf(c,0,-82,a,.78);
   if(id==='magnet-squash'){line(c,[[-26,-67],[-26,-92],[-13,-105],[14,-105],[27,-92],[27,-67]],'#485764',15);line(c,[[-26,-67],[-26,-79]],'#d3d9db',14);line(c,[[27,-67],[27,-79]],'#d3d9db',14);}
   if(id==='garlic-squash')for(const x of [-26,-13,0,13,26])oval(c,x,-5,11,14,'#e9d7b2','#aa9578');
   if(id==='squash-pumpkin')for(const x of [-29,-14,0,14,29])oval(c,x,-9,12,21,grad(c,x,-9,26,P.fire),'#9d4929');
   if(id==='travel-cat-squash')for(const x of [-23,23])shape(c,k=>{k.moveTo(x-11,-79);k.lineTo(x,-105);k.lineTo(x+13,-81);},'#b9db84','#456936');
   if(hypno)for(const [x,y] of [[-14,-45],[12,-47]]){oval(c,x,y,8,8,'#f4d7fa','#76539c');line(c,[[x+5,y],[x+1,y+5],[x-5,y+1],[x-2,y-4],[x+2,y-2],[x,y+1]],'#6d438e');}
  }
 }
 if(q.hurt>0){c.globalAlpha=.15*q.hurt;oval(c,0,-40,39,43,'#ffb3a8');}c.restore();
}
const cache=new Map(),LIMIT=64,W=150,H=154,X=75,Y=135,S=2,clamp=v=>Math.max(0,Math.min(1,v||0));
function canvas(){if(typeof OffscreenCanvas==='function')return new OffscreenCanvas(W*S,H*S);if(typeof document!=='undefined'){const a=document.createElement('canvas');a.width=W*S;a.height=H*S;return a;}return null;}
export function drawR2_3Plant(c,p,t=0,reduced=false){if(!isR2_3Art(p.id))return false;const quant=(v,n)=>Math.round(clamp(v)*n)/n,q={sway:reduced||p.sleeping?0:Math.round(Math.sin((p.age??t)*2.5)*2)/2,attack:reduced||p.sleeping?0:quant((p.attackFx||0)/.24,3),wind:reduced?0:quant((p.squashWindup||0)/.55,4),hurt:quant((p.hurtFx||0)/.26,2)};const key=p.id+JSON.stringify(q);let img=cache.get(key);if(!img){const cv=canvas(),cx=cv?.getContext?.('2d');if(cx){cx.scale(S,S);cx.translate(X,Y);direct(cx,p,q);if(cache.size>=LIMIT)cache.delete(cache.keys().next().value);cache.set(key,cv);img=cv;}}if(img)c.drawImage(img,-X,-Y,W,H);else direct(c,p,q);return true;}
export function drawR2_3Round(c,b){if(b.protectionBoomerang||b.protectionRay||b.artPlantId==='boomerang-umbrella'){c.save();c.translate(b.x,b.y);c.rotate(Math.atan2(b.vy||0,b.speed||1));shape(c,k=>{k.moveTo(-18,-3);k.quadraticCurveTo(-7,-22,5,-16);k.quadraticCurveTo(1,-8,11,-5);k.quadraticCurveTo(26,-12,25,1);k.quadraticCurveTo(10,3,5,17);k.quadraticCurveTo(-3,8,-7,3);k.quadraticCurveTo(-20,13,-23,2);k.quadraticCurveTo(-19,0,-18,-3);},grad(c,0,0,30,['#f5ffd0','#a6cf5e','#548b3b','#315f35']),'#315f35',2);c.restore();return true;}if(b.r23Kind==='thunder-shatter'){c.save();c.translate(b.x,b.y);oval(c,0,0,12,10,'#a8efff','#2e80b2',2);bolt(c,0,0,.58,'#fff18b');c.restore();return true;}if(b.visualKind==='manual-cob'){c.save();c.translate(b.x,b.y);c.rotate(-.28);corn(c,0,18,.7);c.restore();return true;}if(!b.r23Kind)return false;c.save();c.translate(b.x,b.y);if(b.r23Kind==='shatter'){crystal(c,0,0,b.r23Wait!==undefined?.75:.46);for(const a of [-1,1])line(c,[[0,0],[a*12,-4],[a*8,-9]],'#e7fcff');}else{oval(c,0,0,11,9,'#70c8ff55');oval(c,0,0,7,6,b.r23Kind==='ice-electric'?'#a5edff':'#ffe977','#3289ca');bolt(c,0,0,.55);}c.restore();return true;}

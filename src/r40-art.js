// Original R40 vector redraws; no downloaded sprite bytes. Each silhouette is
// assembled from separately posed organs. Timing is driven by simulation state.
import {r74ArtKit} from './r74-base-art.js';
const TAU=Math.PI*2,I='#29291d';
const P={leaf:['#d8ee80','#8cce35','#3e9924','#215421'],deep:['#b7dc66','#55a52c','#286a23','#1c4321'],pink:['#ffe0bd','#f79d8e','#dc5260','#8c3542'],red:['#ffad76','#ed5144','#ad1b22','#631d26'],fire:['#fff9b2','#ffcd42','#f27722','#b63a20'],gold:['#fff9c2','#ffd95b','#c99128','#79501c'],brown:['#d7aa62','#9b6439','#694121','#38271c'],cream:['#fffce8','#e5dbc5','#b9a78e','#7a6d55'],metal:['#a9b3a3','#646e60','#393f38','#202623'],purple:['#dfc8ef','#b296ca','#79618e','#423750'],greenblue:['#e7ffbc','#94c789','#4c9560','#2c6244'],emerald:['#e8ffc0','#a5e66c','#39a753','#1a6236']};
const clamp=x=>Math.max(0,Math.min(1,Number.isFinite(x)?x:0));
export const R40_CHERRIES=Object.freeze(['cherry-shooter','super-cherry','cherry-repeater','cherry-split','cherry-three','cherry-gatling','ultimate-cherry-shooter','xc-ultimate-cherry','xc-ultimate-cherry-gatling','xc-final-cherry','xc-final-cherry-gatling','xc-end-cherry','xc-end-cherry-gatling']);
export const R40_UMBRELLAS=Object.freeze(['umbrella','umbrella-nut','umbrella-cattail','melon-umbrella','doom-umbrella','garlic-umbrella','v6-chomper-umbrella','v6-cherry-umbrella','v6-potato-umbrella','pea-umbrella','v10-fume-umbrella','v10-squash-umbrella','travel-cabbage-umbrella','travel-super-umbrella','travel-emerald-umbrella','travel-light-umbrella','travel-pharos']);
export const R59_CHERRY_IDS=R40_CHERRIES;
const CH=new Set(R40_CHERRIES),U=new Set(R40_UMBRELLAS),G=new Set(['cherry-gatling','ultimate-cherry-shooter','xc-ultimate-cherry-gatling','xc-final-cherry-gatling','xc-end-cherry-gatling']);
const ids=new Set([...CH,...U,'travel-phoenix','travel-ash-three','travel-light-cactus']);
export const isR40Art=id=>ids.has(id);
export function r40Pose(p,t=0,reduced=false){const a=p.age??t;return {wave:reduced?0:Math.sin(a*2.65),blink:!reduced&&a%5.4>5.28,attack:clamp(p.attackFx/(G.has(p.id)&&p.id!=='cherry-emperor'?.09:.24)),barrel:Math.max(0,((p.shotsFired||1)-1)%4),hurt:clamp(p.hurtFx/.26),energy:p.r29Energy===undefined?1:clamp(p.r29Energy/2000),damage:clamp(1-(p.hp??1)/(p.maxHp||1))};}
function grad(c,x,y,r,p){const g=c.createRadialGradient(x-r*.29,y-r*.36,1,x,y,r);p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g;}
function shape(c,f,fill,edge=I,w=2.7){c.beginPath();f(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,f,edge=null,w=2){c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,TAU);c.fillStyle=f;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function curve(c,f,col,w=2){c.beginPath();f(c);c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke();}
function line(c,x,y,X,Y,col,w=2){curve(c,q=>{q.moveTo(x,y);q.lineTo(X,Y);},col,w);}
function leaf(c,x,y,a,l,w,p=P.leaf){c.save();c.translate(x,y);c.rotate(a);shape(c,q=>{q.moveTo(0,0);q.bezierCurveTo(l*.12,-w*.95,l*.42,-w*1.3,l*.73,-w*.75);q.quadraticCurveTo(l*.9,-w*.45,l,-w*.1);q.quadraticCurveTo(l*.88,w*.12,l*.8,w*.56);q.quadraticCurveTo(l*.47,w*.9,0,0);},grad(c,l*.48,-w*.28,l*.87,p),p[3],2.5);curve(c,q=>{q.moveTo(2,0);q.quadraticCurveTo(l*.48,-w*.24,l*.85,-w*.13);},p[0],1.5);for(let i=1;i<4;i++){const u=l*i*.2;line(c,u,-w*.12,u+l*.12,-w*.59,p[3]+'80',1);}c.restore();}
function roots(c){leaf(c,0,-2,3.02,46,17);leaf(c,0,-2,-.13,46,18);leaf(c,0,-2,-1.7,25,11,P.deep);}
function stem(c,x,y,X,Y,w=12,p=P.leaf){curve(c,q=>{q.moveTo(x,y);q.bezierCurveTo(x-6,y-18,X-9,Y+17,X,Y);},p[3],w+4);curve(c,q=>{q.moveTo(x,y);q.bezierCurveTo(x-6,y-18,X-9,Y+17,X,Y);},p[2],w);curve(c,q=>{q.moveTo(x-2,y-2);q.quadraticCurveTo(X-9,Y+12,X-2,Y);},p[1],Math.max(2,w*.22));}
function eye(c,x,y,rx,ry,z,angry=false,gold=false){oval(c,x,y,rx,z.blink?1.7:ry,gold?'#ffec9c':'#fffee8','#373023',2);if(!z.blink){oval(c,x+rx*.25,y,rx*.4,ry*.53,gold?'#427a29':'#292a20');oval(c,x+rx*.13,y-ry*.22,1.6,2.1,'#fff');}if(angry)curve(c,q=>{q.moveTo(x-rx-1,y-ry+2);q.lineTo(x+rx+1,y-ry*.56);},'#3d2520',2.7);}
function eyes(c,x,y,z,angry=false){eye(c,x-10,y,8,11,z,angry);eye(c,x+11,y-2,7.8,10,z,angry);}
function flame(c,x,y,h,w,angle=0){c.save();c.translate(x,y);c.rotate(angle);shape(c,q=>{q.moveTo(-w,2);q.bezierCurveTo(-w*1.45,-h*.3,-w*.15,-h*.6,-w*.48,-h);q.quadraticCurveTo(w*.45,-h*.82,w*.32,-h*.48);q.quadraticCurveTo(w*1.48,-h*.24,w,1);q.quadraticCurveTo(0,h*.2,-w,2);},grad(c,-w*.3,-h*.48,h,P.fire),'#a3421d',1.6);shape(c,q=>{q.moveTo(-w*.45,2);q.quadraticCurveTo(-w*.65,-h*.2,w*.08,-h*.58);q.quadraticCurveTo(w*.72,-h*.12,w*.45,2);},'#fff4a2',null);c.restore();}
function fruit(c,x,y,r,p=P.red,z=null){shape(c,q=>{q.moveTo(x-r,y-2);q.bezierCurveTo(x-r-2,y-r*.75,x-r*.3,y-r*1.15,x+2,y-r*.86);q.bezierCurveTo(x+r*.65,y-r*1.18,x+r*1.18,y-r*.3,x+r,y+4);q.bezierCurveTo(x+r*.75,y+r*1.05,x-r*.68,y+r*1.1,x-r,y-2);},grad(c,x-r*.27,y-r*.25,r*1.24,p),p[3],2.5);oval(c,x-r*.38,y-r*.42,r*.28,r*.14,'#fff0cdaa');curve(c,q=>{q.moveTo(x,y-r*.77);q.quadraticCurveTo(x-2,y-r*1.4,x+9,y-r*1.62);},'#4e7029',3.5);if(z){eyes(c,x,y-2,z,true);curve(c,q=>{q.moveTo(x-5,y+10);q.quadraticCurveTo(x+2,y+6,x+9,y+10);},'#693029',2);}}
// The same transforms are used for the gun nozzles and projectile visual origins.
const triple=[[-25,-52,.75],[1,-89,.86],[28,-34,.69]];
const single=[[0,-65,1]],double=[[-25,-50,.72],[9,-79,.88]],split=[[-27,-61,.77],[12,-68,.91]];
const ports=[[51,-13],[43,0],[61,0],[51,13],[58,-26]];
function heads(id){if(id==='travel-phoenix'||id==='travel-ash-three'||id==='cherry-three')return triple;if(id==='cherry-repeater')return double;if(id==='cherry-split')return split;return single;}
function helmet(c,ultimate,redHelmet=false){r74ArtKit.layer(c,'r75:helmet:'+ultimate+':'+redHelmet,g=>helmetBody(g,ultimate,redHelmet));}
function helmetBody(c,ultimate,redHelmet=false){const metal=redHelmet?['#ffd6bd','#ee5549','#a51f2f','#4b1421']:P.metal;shape(c,q=>{q.moveTo(-45,-8);q.bezierCurveTo(-58,-21,-49,-50,-31,-57);q.bezierCurveTo(-4,-73,20,-49,31,-30);q.lineTo(42,-29);q.quadraticCurveTo(36,-19,15,-16);q.quadraticCurveTo(-5,-10,-16,5);q.quadraticCurveTo(-34,18,-45,-8);},grad(c,-28,-39,66,metal),redHelmet?'#531925':'#22251f',3.5);oval(c,-35,-11,12,17,grad(c,-38,-18,24,metal),redHelmet?'#531925':'#25251f',2.6);curve(c,q=>{q.moveTo(-40,-45);q.quadraticCurveTo(-24,-61,-9,-56);},redHelmet?'#ffddceac':'#bcc4b178',2.8);
 // R59: separate curved crown plates, rolled brim and metal rivets.
 const trim=redHelmet?'#661b2a':'#303830',shine=redHelmet?'#ffb5a0':'#cbd4be';
 curve(c,q=>{q.moveTo(-46,-19);q.bezierCurveTo(-34,-32,-4,-35,24,-29);},trim,3.4);
 curve(c,q=>{q.moveTo(-44,-22);q.bezierCurveTo(-29,-36,-5,-38,23,-32);},shine,1.6);
 curve(c,q=>{q.moveTo(-27,-57);q.quadraticCurveTo(-8,-42,-6,-35);},trim,2);
 for(const [x,y] of [[-39,-23],[-24,-30],[12,-29],[27,-26]]){oval(c,x,y,2.6,2.7,trim);oval(c,x-.7,y-.9,1.05,1.1,shine);}
 curve(c,q=>{q.moveTo(-42,-7);q.quadraticCurveTo(-35,6,-28,1);},shine,1.5);for(let i=0;i<(ultimate?3:2);i++)curve(c,q=>{q.moveTo(-7+i*5,-49+i*7);q.lineTo(3+i*5,-55+i*7);q.lineTo(14+i*5,-48+i*7);},redHelmet?'#681a25':'#b93a32',3.6);curve(c,q=>{q.moveTo(-29,3);q.lineTo(-10,26);q.lineTo(6,29);},'#2b2e29',8);shape(c,q=>{q.moveTo(-18,11);q.lineTo(-8,18);q.lineTo(-14,26);q.lineTo(-25,19);},'#d6d9c6','#3c4238',2);}
function muzzle(c,z,gun,ultimate,emperor,all=false,mode='pink'){if(!gun){oval(c,42,0,10,20,grad(c,37,-7,22,mode==='green'?P.leaf:mode==='fire'?P.fire:mode==='ash'?P.brown:ultimate?P.red:P.pink),mode==='green'?'#345820':'#662b29',3);oval(c,45,0,5.7,12,'#602524','#b84a3b',1.4);return;}
 oval(c,39,0,11,29,grad(c,34,-8,33,P.red),'#51251f',3);
 const n=emperor?5:4;for(const i of [0,3,1,2,4].filter(i=>i<n)){const [x,y]=ports[i],kick=(all||i===z.barrel)?z.attack*4:0;c.save();c.translate(x-kick,y);shape(c,q=>{q.moveTo(31-x,-6);q.lineTo(0,-6);q.lineTo(0,6);q.lineTo(31-x,6);},grad(c,-10,-4,20,P.metal),'#2c2724',1.9);line(c,33-x,-4,-1,-4,'#c04736',2);line(c,33-x,3,-2,3,'#121c19',1.5);for(const band of [-8,-4]){if(band>31-x+2)line(c,band,-5,band,5,'#7c8474',1.3);}oval(c,0,0,5.6,7.1,grad(c,-2,-3,10,P.red),'#44221f',2);oval(c,1,0,3.2,4.7,'#241d1b');curve(c,q=>{q.moveTo(-3,-4);q.quadraticCurveTo(-5,0,-3,3);},'#f7ac83',1.1);if(kick>1.5){c.save();c.translate(8,0);flame(c,0,0,9+z.attack*10,5,Math.PI/2);c.restore();}c.restore();}}
function redSpike(c,x,y,a,l,w,p=P.red){c.save();c.translate(x,y);c.rotate(a);shape(c,q=>{q.moveTo(0,-w*.62);q.quadraticCurveTo(l*.22,-w*.72,l*.47,-w*.34);q.lineTo(l,0);q.lineTo(l*.42,w*.49);q.quadraticCurveTo(l*.2,w*.64,0,w*.62);},grad(c,l*.25,-w*.22,l,p),p[3],2.4);shape(c,q=>{q.moveTo(0,-w*.48);q.lineTo(l*.44,-w*.28);q.lineTo(l*.92,0);q.lineTo(l*.34,w*.09);},p[1],null);line(c,2,-1,l*.9,0,p[0],1.5);c.restore();}
// Full outward crown, behind the fruit so face and muzzle remain legible.
function endCrown(c){for(let i=0;i<14;i++){const a=Math.PI*2*i/14,rx=35,ry=29,x=Math.cos(a)*rx,y=Math.sin(a)*ry-3;redSpike(c,x,y,a,17+(i%3)*5,7+(i%2)*2,P.red);}}
function finalSpikes(c){c.save();c.translate(-8,-24);redSpike(c,-21,-25,-2.75,36,15,P.red);redSpike(c,-22,-29,-1.95,38,13,P.red);redSpike(c,-12,-30,-1.4,34,14,P.red);c.restore();}
function shooterHead(c,z,mode,gun=false,ultimate=false,emperor=false,redLeaves=false,spikes=false,hatLeaves=false,redHelmet=false,detailId=''){const ash=mode==='ash',fire=mode==='fire',pal=ash?['#c2b899','#827569','#4d433a','#302b25']:fire?P.fire:mode==='ripe'?P.red:mode==='green'?P.leaf:P.pink;const back=redLeaves?P.red:ash?P.brown:fire?P.fire:P.deep;
 if(detailId==='xc-end-cherry')endCrown(c);
 if(detailId==='xc-end-cherry-gatling')finalSpikes(c);
 if(fire){for(const [x,y,h,w,a] of [[-29,-8,43,14,-.62],[-24,-23,49,15,-.27],[-4,-29,40,16,.12],[15,-20,27,11,.42]])flame(c,x,y,h+z.wave*3+z.attack*4,w,a);}else if(!gun&&detailId!=='xc-end-cherry'){const blade=spikes?redSpike:leaf;blade(c,-21,-25,spikes?-2.75:-2.55,36,15,back);blade(c,-22,-29,spikes?-1.95:-1.65,38,13,back);if(mode==='ripe')blade(c,-12,-30,spikes?-1.4:-.84,34,14,back);}
 shape(c,q=>{q.moveTo(-40,2);q.bezierCurveTo(-48,-17,-29,-37,-8,-34);q.bezierCurveTo(13,-40,29,-28,37,-19);q.quadraticCurveTo(49,-19,48,-2);q.lineTo(44,19);q.bezierCurveTo(30,17,17,31,-5,32);q.bezierCurveTo(-27,32,-40,19,-40,2);},grad(c,-14,-12,59,pal),ash?'#403329':'#572d22',3.1);
 if(mode==='pink'){shape(c,q=>{q.moveTo(-38,4);q.bezierCurveTo(-25,-3,-18,15,-6,22);q.quadraticCurveTo(7,30,24,24);q.quadraticCurveTo(-18,45,-38,4);},grad(c,-21,14,38,P.deep),'#346226',1.9);}
 curve(c,q=>{q.moveTo(-29,-18);q.quadraticCurveTo(-19,-29,-7,-27);},pal[0]+'bb',3.2);
 if(CH.has(detailId)){
  // R75 independent fruit lobes, folded skin seam and inset muzzle collar.
  shape(c,q=>{q.moveTo(-39,-3);q.bezierCurveTo(-44,-18,-28,-34,-15,-29);q.bezierCurveTo(-24,-19,-22,-4,-13,13);q.quadraticCurveTo(-31,12,-39,-3);},grad(c,-30,-13,31,[pal[0],pal[1],pal[2]]),null);
  curve(c,q=>{q.moveTo(-36,-8);q.bezierCurveTo(-35,-19,-29,-24,-21,-25);},pal[0]+'cc',2);
  shape(c,q=>{q.moveTo(19,-18);q.quadraticCurveTo(28,-24,36,-17);q.lineTo(38,17);q.quadraticCurveTo(26,24,19,16);q.quadraticCurveTo(26,0,19,-18);},grad(c,26,-7,32,pal),pal[3],1.8);
  if(!gun){curve(c,q=>{q.moveTo(36,-15);q.quadraticCurveTo(28,0,36,14);},pal[0]+'aa',1.5);}
  // Fruit flesh is a separate lobe and jaw, not just a flat recolor.
  shape(c,q=>{q.moveTo(-34,13);q.bezierCurveTo(-21,29,9,32,28,19);q.quadraticCurveTo(9,22,-5,16);q.quadraticCurveTo(-19,10,-34,13);},grad(c,-11,20,35,[pal[1],pal[2],pal[3]]),null);
  curve(c,q=>{q.moveTo(-26,9);q.quadraticCurveTo(-34,1,-32,-9);},pal[0]+'a0',2);
  if(!gun){shape(c,q=>{q.moveTo(17,-17);q.quadraticCurveTo(27,-22,36,-16);q.lineTo(41,13);q.quadraticCurveTo(28,17,19,12);},grad(c,28,-6,24,pal),pal[3],1.7);curve(c,q=>{q.moveTo(29,-12);q.quadraticCurveTo(22,-1,29,10);},pal[0]+'88',1.4);}
  const brows=gun||mode==='ripe';if(brows){curve(c,q=>{q.moveTo(-19,-17);q.quadraticCurveTo(-12,-22,-3,-16);},'#612727',2.2);}
  if(spikes){for(const [x,y] of [[-28,-11],[-23,3]]){oval(c,x,y,2.5,2.2,'#fbb397');}}
 }
 if(gun){helmet(c,ultimate,redHelmet);if(hatLeaves){leaf(c,-23,-53,-2.55,31,12,P.red);leaf(c,-19,-55,-1.7,33,12,P.red);leaf(c,-13,-54,-.82,29,11,P.red);}}eye(c,-9,-6,8,11,z,fire||mode==='ripe'||gun,gun&&ultimate);eye(c,13,-12,7,9,z,fire||mode==='ripe'||gun,gun&&ultimate);if(ultimate)for(const [x,y] of [[-16,9],[-3,15],[9,10]])line(c,x,y,x+4,y+7,'#ffd77a',2.5);
 muzzle(c,z,gun,mode==='ripe'||fire,emperor,emperor,mode);
}
function shooter(c,p,z){const id=p.id,gun=G.has(id),ultimate=id==='ultimate-cherry-shooter'||id==='xc-ultimate-cherry-gatling'||id==='xc-final-cherry-gatling'||id==='xc-end-cherry-gatling'||id==='cherry-emperor',redHelmet=id==='xc-final-cherry-gatling'||id==='xc-end-cherry-gatling',hatLeaves=id==='xc-ultimate-cherry-gatling',spikes=id==='xc-final-cherry'||id==='xc-end-cherry',redLeaves=id==='xc-ultimate-cherry'||spikes,superCherry=id==='super-cherry'||redLeaves,mode=id==='travel-phoenix'?'fire':id==='travel-ash-three'?'ash':superCherry||ultimate?'ripe':'pink';const H=heads(id);if(CH.has(id))r74ArtKit.layer(c,'r75:shooter-roots',roots);else roots(c);for(const [x,y,k] of H)stem(c,0,-3,x,y+18,11*k,mode==='ash'?P.brown:P.deep);
 if(CH.has(id)){
  // Separate support leaves follow each stalk's own attack pose. Keep the roots green.
  leaf(c,-5,-10,2.85+z.wave*.04,34,10,P.deep);leaf(c,4,-11,-.35-z.wave*.035,34,10,P.leaf);
  if(H.length>1){for(let j=0;j<H.length;j++){const [x,y,k]=H[j],side=x<0?-1:1;leaf(c,x*.55,y*.42,side<0?2.9:-.32,23*k,8*k,P.deep);}}
  else{leaf(c,-1,-22,-2.75+z.wave*.055,23,9,P.deep);}
 }if(ultimate){stem(c,-1,-5,-44,-39,7,P.brown);c.save();c.translate(-43,-41);c.scale(.63,.63);if(id==='xc-end-cherry-gatling')finalSpikes(c);fruit(c,0,0,30,P.red,z);helmet(c,true,redHelmet);c.restore();}else if(superCherry){stem(c,-1,-5,-39,-40,7,P.deep);if(id==='xc-end-cherry'){c.save();c.translate(-40,-40);c.scale(.65,.65);endCrown(c);c.restore();}fruit(c,-40,-40,23,P.red,z);if(id!=='xc-end-cherry')(spikes?redSpike:leaf)(c,-40,-57,-2.4,23,12,redLeaves?P.red:P.leaf);}for(let j=0;j<H.length;j++){const [x,y,k]=H[j],dx=z.attack*(gun?0:4);c.save();c.translate(x-dx,y);c.scale(k,k);if(id==='cherry-split'&&j===0)c.scale(-1,1);shooterHead(c,z,mode,gun,ultimate,id==='cherry-emperor',redLeaves,spikes,hatLeaves,redHelmet,id);c.restore();}if(superCherry&&z.attack>.1){oval(c,49,-65,7*z.attack,7*z.attack,'#ffdd78','#ab4b2b',1.7);}}
function lantern(c,x,y,k,energy=1){c.save();c.translate(x,y);c.scale(k,k);const bright=energy>.05;shape(c,q=>{q.moveTo(-17,-26);q.lineTo(0,-39);q.lineTo(17,-26);q.lineTo(13,-3);q.lineTo(0,9);q.lineTo(-13,-3);},grad(c,-4,-16,34,bright?P.gold:P.brown),'#46331f',3);for(const d of [-1,1]){shape(c,q=>{q.moveTo(d*3,-27);q.lineTo(d*13,-23);q.lineTo(d*10,-5);q.lineTo(d*3,2);},bright?'#fff4a6':'#946b41','#59401f',1.3);}line(c,0,-31,0,6,'#48351f',3);oval(c,0,-18,4,7,bright?'#ffbd39':'#936844');curve(c,q=>{q.moveTo(-4,9);q.quadraticCurveTo(-17,17,-21,3);q.moveTo(4,9);q.quadraticCurveTo(17,17,21,3);},'#463321',2.5);c.restore();}
function cactus(c,p,z){roots(c);const k=z.attack,dy=z.wave*.7;for(const d of [-1,1]){c.save();c.translate(d*21,-27);c.rotate(d*(.26+k*.09));shape(c,q=>{q.moveTo(-11,13);q.bezierCurveTo(-18,2,-15,-19,-7,-28);q.bezierCurveTo(5,-41,20,-25,17,-9);q.lineTo(11,16);},grad(c,-4,-8,29,P.deep),'#355424',2.8);for(let i=0;i<3;i++)line(c,d*10,-2-i*9,d*18,-7-i*9,'#614c29',1.6);c.restore();}
 shape(c,q=>{q.moveTo(-24,-4);q.bezierCurveTo(-32,-30,-33,-72,-22,-96);q.bezierCurveTo(-15,-111,13,-115,24,-94);q.bezierCurveTo(35,-75,29,-22,25,-7);q.quadraticCurveTo(0,8,-24,-4);},grad(c,-10,-57,68,P.deep),'#325020',3);for(const x of [-12,12])curve(c,q=>{q.moveTo(x,-12);q.bezierCurveTo(x*1.5,-38,x*1.4,-82,x*.65,-95);},'#b4d65a',2);for(let i=0;i<5;i++){const y=-22-i*14;line(c,-25,y,-34,y-6,'#6b5025',2);line(c,25,y-3,34,y-9,'#6b5025',2);}
 eye(c,-9,-73,9,12,z);eye(c,10,-76,7,10,z);for(let i=0;i<5;i++){c.save();c.translate(-2,-103+dy);c.rotate(i*TAU/5);leaf(c,0,0,-Math.PI/2,17,7,P.gold);c.restore();}oval(c,-2,-104+dy,7,6,grad(c,-4,-106,10,P.gold),'#906624',1.8);
 // The lantern muzzle is amber, with ribs and a separate telescopic collar.
 c.save();c.translate(27-k*4,-61);shape(c,q=>{q.moveTo(-9,-14);q.lineTo(14,-18);q.lineTo(22,-7);q.lineTo(22,8);q.lineTo(13,18);q.lineTo(-9,13);},grad(c,7,-8,29,P.gold),'#67502b',3);for(const y of [-10,10])line(c,-5,y,17,y,'#795321',2.5);oval(c,22,0,9,14,grad(c,19,-4,17,P.gold),'#624320',2.5);oval(c,24,0,4,9,'#b77829','#ffe994',1.8);if(k>.1)oval(c,27,0,5+k*5,7*k,'#fff7a7','#fbd55b');c.restore();}
function shell(c,x,y,w,h,p,z,angry=false){shape(c,q=>{q.moveTo(x-w,y-h*.2);q.bezierCurveTo(x-w*1.3,y-h*.8,x-w*.7,y-h,x,y-h);q.bezierCurveTo(x+w*.9,y-h*1.05,x+w*1.12,y-h*.5,x+w,y-h*.15);q.quadraticCurveTo(x,y+h*.16,x-w,y-h*.2);},grad(c,x-w*.27,y-h*.55,h*.78,p),p[3],2.8);eyes(c,x,y-h*.55,z,angry);if(z.damage>.35)curve(c,q=>{q.moveTo(x+w*.78,y-h*.68);q.lineTo(x+w*.5,y-h*.46);q.lineTo(x+w*.7,y-h*.32);},p[3],2.5);curve(c,q=>{q.moveTo(x-7,y-h*.3);q.quadraticCurveTo(x,y-h*.24,x+8,y-h*.31);},p[3],2);}
// Perspective canopy: broad upper arch, separate drooping side panels and a
// shorter foreground lip. Distinct material profiles change silhouettes, not just color.
function canopyBlade(c,x,y,angle,l,w,p,kind){c.save();c.translate(x,y);c.rotate(angle);const crease=kind==='cabbage',thick=kind==='nut'||kind==='super',point=kind==='emerald';shape(c,q=>{q.moveTo(0,0);q.bezierCurveTo(l*.14,-w*.8,l*.48,-w*(thick?1.12:1.42),l*.78,-w*.75);if(crease){q.quadraticCurveTo(l*.92,-w*.8,l*.89,-w*.5);q.quadraticCurveTo(l*1.02,-w*.44,l*.96,-w*.22);q.lineTo(l,0);}else if(point)q.lineTo(l,-w*.06);else q.quadraticCurveTo(l*1.02,-w*.18,l,w*.36);q.bezierCurveTo(l*.87,w*.17,l*.78,w*.78,l*.52,w*.59);q.quadraticCurveTo(l*.24,w*.62,0,0);},grad(c,l*.36,-w*.4,l*.88,p),p[3],thick?3:2.7);curve(c,q=>{q.moveTo(1,0);q.bezierCurveTo(l*.3,-w*.25,l*.6,-w*.33,l*.92,w*.08);},p[0]+'aa',thick?2.5:1.8);if(crease||point)for(let i=1;i<4;i++){const u=i*l*.21;curve(c,q=>{q.moveTo(u,-w*.15);q.quadraticCurveTo(u+l*.12,-w*.36,u+l*.16,-w*.63);},p[3]+'80',1.5);}c.restore();}
function umbrellaCanopy(c,x,y,p,z,kind='leaf'){const a=z.attack; c.save();c.translate(x,y);const fan=1+a*.12;
 // Brown pharos petals have the documented tall pointed rear leaves and hanging lanterns.
 if(kind==='pharos'){
  for(const [ang,l,w] of [[-2.8,54,25],[-2.15,52,25],[-1.09,54,25],[-.38,53,24],[.35,43,23],[2.8,43,23]])canopyBlade(c,0,0,ang+z.wave*.022,l*fan,w,p,kind);
  for(const d of [-1,1]){c.save();c.translate(d*34,-6);c.rotate(d*.5);lantern(c,0,0,.47,z.energy);c.restore();}
  for(const [ang,l,w] of [[.55,48,26],[1.3,31,26],[2.47,47,26]])canopyBlade(c,0,1,ang+(ang-1.5)*a*.12,l*fan,w,p,kind);
  oval(c,0,-4,17+a*3,10,grad(c,-5,-8,23,z.energy>.05?P.gold:P.brown),'#8a5522',2.5);
  for(let i=0;i<3;i++){const xx=[-20,1,20][i],yy=[-25,-41,-29][i]-z.wave*2-a*4;oval(c,xx,yy,6+i*.8,6+i*.8,grad(c,xx-1,yy-1,12,z.energy>.05?P.gold:P.brown),'#755123',2);}
 }else{
  // Leaf umbrella sits like an overhead roof, never a flat front-facing rosette.
  const k=kind==='cabbage'?.83:kind==='nut'?1.10:kind==='super'?1.04:kind==='emerald'?1.04:1;
  const side=kind==='nut'?49:kind==='emerald'?57:55,top=kind==='cabbage'?37:kind==='super'?44:40;
  for(const [ang,l,w] of [[-2.88,side,20],[-2.28,top,22],[-1.57,top+5,22],[-.86,top,22],[-.24,side,20]])canopyBlade(c,0,0,ang+z.wave*.028,l*k*fan,w*k,p,kind);
  if(kind==='cabbage'){for(const [ang,l,w] of [[-2.76,33,16],[-1.94,29,17],[-1.1,33,17],[-.2,34,16]])canopyBlade(c,0,-1,ang,l*fan,w,P.leaf,kind);}
  // Foreground drapes only at the sides. Center lip is deliberately short,
  // so the character beneath remains visible in the real battle scale.
  for(const [ang,l,w] of [[2.71,51,19],[.38,51,19],[2.13,31,15],[.92,29,15]])canopyBlade(c,0,2,ang+(ang-1.5)*a*.11,l*k*fan,w*k,p,kind);
  if(kind==='emerald'){shape(c,q=>{q.moveTo(-15,-5);q.lineTo(0,-26);q.lineTo(15,-5);q.lineTo(0,8);},grad(c,-4,-13,23,P.emerald),'#226039',2.7);line(c,0,-23,-9,-6,'#e9ffcc',2.4);}
  else if(kind==='super'){for(const d of [-1,1]){oval(c,d*16,-4,8,11,grad(c,d*16-2,-8,14,P.gold),'#7e5420',2.2);line(c,d*16,-10,d*16,-1,'#fff7ab',1.8);}oval(c,0,-2,12,8,grad(c,-4,-6,16,P.gold),'#926527',2.5);}
  else{oval(c,0,-1,12+a*3,8,grad(c,-4,-5,17,p),p[3],2.3);}
  if(kind==='light'){oval(c,0,-13-z.wave*2-a*4,9,10,grad(c,-2,-16,15,z.energy>.05?P.gold:P.brown),'#755123',2);}
 }
 c.restore();}
function umbrella(c,p,z){const id=p.id,a=z.attack,light=id==='travel-light-umbrella',ph=id==='travel-pharos',gold=id==='travel-super-umbrella',em=id==='travel-emerald-umbrella',nut=id==='umbrella-nut',doom=id==='doom-umbrella',garlic=id==='garlic-umbrella',ch=id==='v6-cherry-umbrella',pot=id==='v6-potato-umbrella',melon=id==='melon-umbrella',fume=id==='v10-fume-umbrella',squash=id==='v10-squash-umbrella',chomp=id==='v6-chomper-umbrella',cat=id==='umbrella-cattail',pea=id==='pea-umbrella',cab=id==='travel-cabbage-umbrella';
 const cy=ph?-66:pot?-55:cat?-68:melon?-79:nut?-96:ch?-90:doom?-87:garlic?-87:cab?-87:gold||em?-93:-80;
 if(ph||light){stem(c,0,-22,0,cy,9,P.brown);lantern(c,0,-6,ph?1.37:1.15,z.energy);}
 else if(nut){shell(c,0,-3,33,83,P.brown,z,true);}
 else if(ch){for(const [x,y,r] of [[-19,-22,22],[18,-22,22],[-10,-58,22],[19,-55,20]])fruit(c,x,y,r,P.red,z);}
 else if(melon){shell(c,0,-4,38,66,P.deep,z);for(const d of [-1,1])curve(c,q=>{q.moveTo(d*26,-12);q.quadraticCurveTo(d*39,-42,d*17,-61);},'#214c24',5);}
 else if(garlic){shell(c,0,-4,37,71,P.cream,z,true);for(const x of [-22,23])curve(c,q=>{q.moveTo(x,-8);q.quadraticCurveTo(x*1.6,-30,x*.6,-61);},'#a8977c',2.5);}
 else if(pot){for(let i=0;i<5;i++)oval(c,-36+i*17,-2,12,6,'#947043','#604d2e',1.5);shell(c,0,-5,29,40,P.brown,z,true);stem(c,0,-33,0,cy,8,P.deep);}
 else if(doom||fume){shell(c,0,-5,25,56,doom?P.metal:P.purple,z,true);oval(c,0,-47,37,19,grad(c,-12,-54,40,doom?P.metal:P.purple),'#3e3042',2.8);if(doom){for(const d of [-1,1])shape(c,q=>{q.moveTo(d*31,-50);q.lineTo(d*28,-72);q.lineTo(d*8,-60);},'#594952','#33272e');}else{oval(c,34,-35,13,16,grad(c,29,-42,20,P.purple),'#533c64',2.5);oval(c,37,-35,6,9,'#4b3658');}}
 else if(squash){shell(c,0,-3,39,75,P.leaf,z,true);curve(c,q=>{q.moveTo(-31,-22);q.quadraticCurveTo(-34,-44,-20,-65);},'#80a23c',3);}
 else if(chomp){roots(c);stem(c,0,-3,-4,-46,10);c.save();c.translate(0,-42);c.rotate(a*.10);oval(c,1,0,39,26,grad(c,-8,-8,42,P.purple),'#4b3455',2.8);oval(c,16,7,29,12+a*7,'#432736','#6b3d65',2);for(let i=0;i<5;i++)shape(c,q=>{q.moveTo(-7+i*9,2);q.lineTo(-2+i*9,12+a*4);q.lineTo(2+i*9,2);},'#fff4c9','#6b4b40',1);eye(c,-13,-10,8,10,z,true);c.restore();}
 else if(cat){roots(c);shell(c,0,-5,30,47,P.pink,z);for(const d of [-1,1])shape(c,q=>{q.moveTo(d*27,-39);q.lineTo(d*31,-58);q.lineTo(d*10,-47);},grad(c,d*20,-48,24,P.pink),'#874859');leaf(c,-26,-19,2.3-a*.5,30,11,P.pink);}
 else if(pea){roots(c);stem(c,0,-3,-2,-42,10);c.save();c.translate(1-a*4,-38);c.scale(.72,.72);shooterHead(c,z,'green');c.restore();}
 else if(cab){roots(c);shell(c,0,-4,31,64,P.leaf,z);for(const d of [-1,1])leaf(c,d*9,-10,d<0?2.9:-.3,31,17,P.deep);}
 else if(gold||em){roots(c);const pal=gold?P.gold:P.emerald;shell(c,0,-3,35,76,pal,z,true);for(const d of [-1,1]){curve(c,q=>{q.moveTo(d*25,-7);q.bezierCurveTo(d*42,-22,d*34,-56,d*15,-69);},pal[3],2.8);leaf(c,d*23,-20,d<0?2.7:-.48,24,13,em?P.emerald:P.brown);}if(gold)oval(c,0,-23,8,4,'#fff1a0','#805722',1.7);}
 else{roots(c);stem(c,0,-3,0,cy,12);oval(c,0,-38,21,22,grad(c,-8,-45,29,P.leaf),'#385c25',2.6);eyes(c,0,-40,z);}
 const pal=ph?P.brown:light?P.deep:nut?P.brown:doom?P.metal:fume?P.purple:gold?P.gold:em?P.emerald:garlic?P.cream:P.leaf;
 umbrellaCanopy(c,0,cy,pal,z,ph?'pharos':light?'light':gold?'super':em?'emerald':cab?'cabbage':nut?'nut':'leaf');
 if(z.hurt>.15&&z.energy>0&&(light||ph)){c.save();c.globalAlpha=z.hurt*.7;curve(c,q=>{q.ellipse(0,cy,53+z.hurt*6,24+z.hurt*7,0,Math.PI,TAU);},'#fff1ad',3);c.restore();}}
export function drawR40Plant(c,p,t=0,reduced=false){if(!isR40Art(p?.id))return false;const z=r40Pose(p,t,reduced||!!p.sleeping);if(p.sleeping){z.attack=0;z.blink=false;}c.save();if(U.has(p.id))umbrella(c,p,z);else if(p.id==='travel-light-cactus')cactus(c,p,z);else shooter(c,p,z);c.restore();return true;}
// Cactus beam coordinates also serve the real projectile-to-muzzle transition.
export const R40_CACTUS_MUZZLE=Object.freeze([49,-61]);
export function r40Launch(p,B,row,targetRow,index,stack,origin,y,cx,cy){const id=p.id;if(!CH.has(id)&&id!=='travel-phoenix')return {};const H=heads(id),n=H.length,j=H===triple?Math.max(0,Math.min(2,targetRow-row+1)):id==='cherry-repeater'?Math.min(n-1,stack):n-1;const [x,Y,k]=H[j],gun=G.has(id),port=ports[(index??stack??0)%ports.length];const localX=x+(gun?port[0]-4:45-4)*k,localY=Y+(gun?port[1]:0)*k;const scale=B.rows===6?.8:.9;return {visualLaunchX:cx+localX*scale-origin,visualLaunchY:cy+.23*B.ch-(p.platform?8:0)+localY*scale-y};}
export function drawR40Round(c,b,t=0){if(b.hostile||b.reflectedPea||b.moneyCoin||b.projectileKind||(!CH.has(b.artPlantId)&&b.artPlantId!=='travel-phoenix'))return false;const fire=b.icon==='fire-pea'||b.icon==='charred-three'||b.icon==='blaze-pea';if(!fire&&!['cherry-pea','super-cherry','cherry-three','ultimate-cherry-shooter','cherry'].includes(b.icon))return false;const f=clamp(1-Math.abs(b.x-(b.originX??b.x))/85);c.save();c.translate(b.x+(b.visualLaunchX||0)*f,b.y+(b.visualLaunchY||0)*f);if(b.speed<0)c.scale(-1,1);if(['xc-final-cherry','xc-final-cherry-gatling','xc-end-cherry','xc-end-cherry-gatling'].includes(b.artPlantId)){const pose={blink:false,attack:0,hurt:0};c.rotate(Math.sin(t*14)*.16);// R59: a single joined double-fruit bomb (two intact bodies, shared stem).
 curve(c,q=>{q.moveTo(-11,-7);q.quadraticCurveTo(-13,-22,3,-25);q.moveTo(11,-7);q.quadraticCurveTo(15,-20,3,-25);},'#294923',5);
 curve(c,q=>{q.moveTo(-11,-7);q.quadraticCurveTo(-13,-22,3,-25);q.moveTo(11,-7);q.quadraticCurveTo(15,-20,3,-25);},'#87aa4c',2);
 leaf(c,3,-25,-.65,15,6,P.leaf);
 for(const [x,y] of [[-11,1],[11,2]]){shape(c,q=>{q.moveTo(x-13,y);q.bezierCurveTo(x-15,y-10,x-5,y-15,x,y-11);q.bezierCurveTo(x+8,y-16,x+15,y-9,x+13,y+3);q.bezierCurveTo(x+11,y+15,x-10,y+15,x-13,y);},grad(c,x-4,y-4,16,P.red),'#631d26',2);oval(c,x-5,y-5,3.4,1.8,'#fff0cd');eye(c,x+1,y-1,3.6,5.4,pose,true);curve(c,q=>{q.moveTo(x-3,y+6);q.quadraticCurveTo(x,y+3,x+5,y+6);},'#631d26',1.5);}
 oval(c,3,-25,2.2,2.2,'#a8c66c','#38612b',1);}else if(fire){flame(c,-5,0,25+Math.sin(t*26)*3,8,Math.PI/2);oval(c,3,0,10,8,grad(c,-2,-2,15,P.fire),'#a84924',2);}else{const ripe=['super-cherry','ultimate-cherry-shooter','xc-ultimate-cherry','xc-ultimate-cherry-gatling'].includes(b.artPlantId);fruit(c,0,0,ripe?12:9,ripe?P.red:P.pink);if(ripe){oval(c,-2,-3,3,2,'#fff8a4');line(c,-14,0,-25,0,'#f6bf6b88',2);}}c.restore();return true;}

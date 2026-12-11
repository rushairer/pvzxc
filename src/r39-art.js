// R39 targeted original vector redraws. Two portraits verified visually, two provisional.
// All functions are pure renderers; no original image bytes are bundled.
const T=Math.PI*2, ink='#30281e';
const colors={gold:['#fff9a5','#ffd93e','#ca8d10','#805216'],leaf:['#c8f07a','#69b82d','#32802b','#225121'],pink:['#fff3f5','#f7c7d9','#d28fae','#8c536f'],wood:['#c38b43','#975a2b','#63351e','#3b251a'],brown:['#ad7438','#82502d','#52301d','#32241d'],silver:['#faffff','#d4e1e5','#91a6ad','#4f626b'],cream:['#ffffff','#fff7e8','#efd2de','#b8829c']};
const ids=new Set(['travel-magic-cattail','travel-solar-emperor','travel-pharos','travel-money-torch']);
export const isR39Art=id=>ids.has(id);
const clamp=x=>Math.max(0,Math.min(1,x||0));
export function r39Pose(p,t=0,reduced=false){const a=p.age??t;return {wave:reduced?0:Math.sin(a*3),blink:!reduced&&a%5.7>5.58,attack:clamp(p.attackFx/.24),hurt:clamp(p.hurtFx/.26),charge:clamp(p.emperorCharge/3),energy:p.r29Energy===undefined?1:clamp(p.r29Energy/2000)};}
function grad(c,x,y,r,p){const g=c.createRadialGradient(x-r*.32,y-r*.39,1,x,y,r);p.forEach((v,i)=>g.addColorStop(i/(p.length-1),v));return g;}
function shape(c,f,fill,edge=ink,w=2.4){c.beginPath();f(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,f,e=null,w=1.6){c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,T);c.fillStyle=f;c.fill();if(e){c.strokeStyle=e;c.lineWidth=w;c.stroke();}}
function line(c,x,y,X,Y,f,w=2){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke();}
function leaf(c,x,y,a,l=39,w=18,p=colors.leaf){c.save();c.translate(x,y);c.rotate(a);shape(c,q=>{q.moveTo(0,0);q.bezierCurveTo(l*.15,-w,l*.58,-w*1.45,l,-w*.25);q.quadraticCurveTo(l*.69,w*.68,0,0);},grad(c,l*.48,-w*.4,l,p),p[3]);line(c,2,0,l*.83,-w*.27,p[0]+'b0',1.8);c.restore();}
function eye(c,x,y,rx,ry,blink=false){oval(c,x,y,rx,blink?2:ry,'#fffef0','#30291c',2.5);if(!blink)oval(c,x+rx*.22,y-ry*.06,1.8,2.2,'#443a26');}
function seed(c,x,y,k,z,child=false){c.save();c.translate(x,y);c.scale(k,k);const gold=['#fff9a5','#ffe34c','#e5ac19','#ae780d'];
 // Petals have a pointed rounded outline, not a ring of identical circles.
 for(let i=0;i<12;i++){c.save();c.rotate(i*T/12);const l=child?43:48;shape(c,q=>{q.moveTo(-8,-25);q.bezierCurveTo(-17,-34,-13,-l,-3,-l-4);q.quadraticCurveTo(13,-l-6,15,-36);q.lineTo(9,-24);},grad(c,-4,-l+7,25,gold),'#69461a',2.3);line(c,-2,-31,-3,-l+1,'#ffec7a',1.6);c.restore();}
 shape(c,q=>{q.moveTo(-30,12);q.bezierCurveTo(-43,-13,-35,-42,-16,-47);q.bezierCurveTo(-2,-53,13,-49,26,-33);q.bezierCurveTo(43,-16,42,18,29,35);q.bezierCurveTo(19,52,-15,52,-29,36);q.quadraticCurveTo(-38,25,-30,12);},grad(c,-14,-19,65,gold),'#6e4a1a',3.1);
 for(const [x,y] of [[-23,11],[-16,30],[19,28],[29,7],[-25,-25],[4,40]]){line(c,x,y,x+4,y+2,'#a67316',1.9);line(c,x,y-2,x+4,y-1,'#ffe873',1.5);}
 eye(c,-13,-13,child?12:14,child?13:15,z.blink);eye(c,16,-17,child?11:13,child?12:14,z.blink);c.beginPath();c.moveTo(-2,6);c.quadraticCurveTo(7,9,12,5);c.strokeStyle='#62421c';c.lineWidth=2.4;c.stroke();if(z.hurt>.1)line(c,-23,22,-17,32,'#936120',2);c.restore();}
function emperor(c,p,z){const damage=clamp(1-(p.hp??1)/(p.maxHp||1));c.save();c.translate(1,-108-z.charge*3);c.rotate(z.wave*.035-z.attack*.12);seed(c,0,0,.55,z,true);c.restore();seed(c,0,-41,.88,z);leaf(c,-1,-80,2.82,36,13);leaf(c,0,-80,-.18,37,14);leaf(c,0,-81,-2.15,22,12,colors.gold);if(damage>.35){line(c,-28,-26,-18,-14,'#85541b',2.8);if(damage>.68)line(c,26,-8,16,4,'#85541b',3);}if(z.charge>0){c.save();c.globalAlpha=.35+.5*z.charge;for(let i=0;i<5;i++){const a=i*T/5+z.wave*.4;oval(c,Math.cos(a)*48,-43+Math.sin(a)*32,3+z.charge*2,3+z.charge*2,'#fff89b','#e2a325');}c.restore();}}
function cat(c,p,z){const pink=colors.pink; // low, fluffy ground-living cat; no invented witch hat
 c.save();c.translate(-23,-22);c.rotate(-.25-z.attack*.42+z.wave*.1);shape(c,q=>{q.moveTo(0,11);q.bezierCurveTo(-34,12,-52,-10,-46,-33);q.bezierCurveTo(-42,-51,-17,-60,-8,-43);q.bezierCurveTo(-1,-30,-14,-21,-23,-25);q.bezierCurveTo(-26,-8,-8,-3,0,0);},grad(c,-28,-28,42,pink),'#77445d',2.8);shape(c,q=>{q.moveTo(-34,-40);q.quadraticCurveTo(-27,-56,-16,-47);q.lineTo(-11,-40);q.lineTo(-24,-35);},grad(c,-23,-43,18,colors.gold),'#865c22');c.restore();
 shape(c,q=>{q.moveTo(-39,-8);q.bezierCurveTo(-43,-29,-28,-44,-4,-40);q.bezierCurveTo(20,-46,42,-29,40,-12);q.quadraticCurveTo(28,8,-39,-8);},grad(c,-11,-26,46,pink),'#77445d',2.5);for(const x of [-24,23])oval(c,x,-5,15,8,grad(c,x-4,-8,19,pink),'#77445d',2);
 c.save();c.translate(7+z.attack*2,-45);c.rotate(z.wave*.025+z.attack*.04);
 shape(c,q=>{q.moveTo(-38,8);q.lineTo(-40,-29);q.quadraticCurveTo(-39,-38,-31,-32);q.lineTo(-15,-20);q.quadraticCurveTo(1,-25,17,-21);q.lineTo(34,-38);q.quadraticCurveTo(42,-38,41,-28);q.lineTo(41,6);q.bezierCurveTo(47,35,-42,39,-38,8);},grad(c,-13,-5,53,pink),'#74445b',3);
 for(const d of [-1,1])shape(c,q=>{q.moveTo(d*33,-29);q.lineTo(d*21,-19);q.lineTo(d*34,-9);},'#e28cae','#a55d80',1.6);
 shape(c,q=>{q.moveTo(-30,8);q.quadraticCurveTo(-24,-5,-9,-1);q.quadraticCurveTo(4,-10,17,-1);q.quadraticCurveTo(33,-3,36,12);q.quadraticCurveTo(24,30,-13,28);q.quadraticCurveTo(-31,25,-30,8);},grad(c,0,9,36,colors.cream),null);
 for(const d of [-1,1]){oval(c,d*16,-3,7.2,z.blink?1.5:10.4,'#3e2538','#78415d',1.2);if(!z.blink)oval(c,d*16-2,-7,2.4,3.1,'#fff');oval(c,d*26,10,6,3.1,'#e789aa88');for(let j=0;j<2;j++)line(c,d*25,9+j*4,d*36,7+j*8,'#a26681',1.2);}
 shape(c,q=>{q.moveTo(-5,9);q.quadraticCurveTo(1,5,7,9);q.lineTo(1,14);},'#d6749a','#9b4e74',1.5);c.beginPath();c.moveTo(-10,16);c.quadraticCurveTo(-5,23,1,14);c.quadraticCurveTo(8,23,14,16);c.strokeStyle='#71455b';c.lineWidth=1.8;c.stroke();
 // Small ribbon ornament at the ear; tail swings and glows during the real shot.
 shape(c,q=>{q.moveTo(12,-27);q.lineTo(4,-35);q.lineTo(2,-22);q.lineTo(12,-26);q.lineTo(23,-34);q.lineTo(23,-21);},grad(c,13,-28,15,pink),'#954d72',1.7);oval(c,13,-27,4,4,'#fff1a8','#926c28');c.restore();
 if(z.attack>.1){const x=-48-z.attack*6,y=-65-z.attack*5;c.save();c.globalAlpha=z.attack;oval(c,x,y,8,8,'#fcd4fa','#f5a8e7');for(let i=0;i<4;i++){const a=i*T/4;line(c,x+Math.cos(a)*9,y+Math.sin(a)*9,x+Math.cos(a)*15,y+Math.sin(a)*15,'#fff8ed',2.3);}c.restore();}}
function lantern(c,x,y,k,energy){c.save();c.translate(x,y);c.scale(k,k);const bright=energy>.05;shape(c,q=>{q.moveTo(-20,-37);q.lineTo(0,-49);q.lineTo(20,-37);q.lineTo(16,-9);q.lineTo(0,13);q.lineTo(-16,-9);},grad(c,-4,-19,36,bright?colors.gold:colors.brown),'#35271e',3.1);for(const d of [-1,1]){shape(c,q=>{q.moveTo(d*3,-36);q.lineTo(d*16,-31);q.lineTo(d*12,-10);q.lineTo(d*3,2);},bright?'#fff499':'#88653c','#5b3a24',1.5);line(c,d*3,-37,d*3,5,'#473126',2.5);}if(bright){oval(c,-7,-19,3,6,'#ffc33d');oval(c,8,-18,3,6,'#ffc33d');}line(c,-18,-36,18,-36,'#392b20',3);c.beginPath();c.moveTo(-4,11);c.quadraticCurveTo(-21,16,-23,5);c.moveTo(4,11);c.quadraticCurveTo(21,16,23,5);c.strokeStyle='#3b2b20';c.lineWidth=3;c.stroke();c.restore();}
function pharos(c,p,z){const e=z.energy,a=z.attack;lantern(c,0,-8,1.13,e); // actual golden lantern base
 // rear petals, individually hinged; broad downward pointed leaves in brown/gold.
 c.save();c.translate(0,-62);const p0=colors.brown;
 for(const [ang,len,w] of [[-2.45,53,21],[-1.78,57,23],[-1.08,56,23],[-.37,48,21],[.55,46,22],[2.58,50,24]])leaf(c,0,0,ang+z.wave*.027, len+a*5,w,p0);
 for(const d of [-1,1]){c.save();c.translate(d*30,-4);c.rotate(d*.46);lantern(c,0,0,.38,e);c.restore();}
 for(const [ang,len,w] of [[.78,43,24],[1.52,44,24],[2.34,43,24]])leaf(c,0,0,ang+z.wave*.025,len+a*7,w,p0);
 oval(c,0,-2,17+a*3,10,grad(c,-5,-6,23,e>.05?colors.gold:colors.brown),'#885421',2.2);
 for(let i=0;i<3;i++){const x=[-15,4,19][i],y=-18-i%2*14-z.wave*(i+1)*2-a*4;oval(c,x,y,5+i,5+i,grad(c,x-1,y-1,9,e>.05?colors.gold:colors.brown),'#825921',1.7);}
 if(a>.1&&e>.05){c.save();c.globalAlpha=.38*a;oval(c,0,-1,27,18,'#ffe36b');c.restore();}c.restore();}
function coin(c,x,y,r,p,tilt=1){oval(c,x,y,r*tilt,r,grad(c,x-3,y-4,r+4,p),p[3],2);oval(c,x,y,r*.68*tilt,r*.72,'#00000000',p[3],1.4);line(c,x,y-r*.47,x,y+r*.47,p[0],1.8);}
function torch(c,p,z){const wood=colors.wood;
 // Three connected stumps, separate cut surfaces, bark ridges and root feet.
 for(const [x,y,k] of [[-28,-5,.78],[28,-5,.78],[0,0,1]]){c.save();c.translate(x,y);c.scale(k,k);shape(c,q=>{q.moveTo(-23,-7);q.lineTo(-29,-53);q.quadraticCurveTo(-28,-63,0,-62);q.quadraticCurveTo(30,-63,29,-53);q.lineTo(23,-7);q.lineTo(35,0);q.lineTo(12,3);q.lineTo(4,-2);q.lineTo(-8,5);q.lineTo(-34,2);},grad(c,-10,-29,45,wood),'#48301c',2.8);oval(c,0,-55,29,11,grad(c,-6,-59,32,['#e9c385','#bc8a46','#795126','#53361e']),'#50331c',2.8);oval(c,0,-55,21,7,'#734621','#a7783d',1.6);for(const xx of [-18,0,18]){c.beginPath();c.moveTo(xx,-43);c.quadraticCurveTo(xx-6,-26,xx+2,-11);c.strokeStyle='#66401f';c.lineWidth=3;c.stroke();line(c,xx+3,-39,xx+5,-20,'#ce9350',1.4);}c.restore();}
 // Three magnetic coin flames: silver / gold / silver, respond only to conversion.
 for(const [i,x,y,r] of [[0,-30,-58,11],[1,0,-66,15],[2,30,-58,11]]){const pal=i===1?colors.gold:colors.silver;c.save();c.translate(x,y-z.attack*5);c.rotate(z.wave*.09);shape(c,q=>{q.moveTo(-r,-3);q.bezierCurveTo(-r*1.25,-17,-r*.4,-19,-r*.5,-34-z.attack*6);q.quadraticCurveTo(r*.5,-29,r*.35,-19);q.quadraticCurveTo(r*1.5,-12,r,0);},grad(c,-3,-13,34,pal),pal[3],1.8);coin(c,0,-13,r,pal,.65+.35*Math.abs(z.wave));if(z.attack>.1)oval(c,0,-27-z.attack*5,4,4,pal[0]);c.restore();}
 eye(c,-11,-33,7,5,z.blink);eye(c,11,-33,7,5,z.blink);line(c,-7,-21,9,-22,'#4d311c',2.2);}
export function drawR39Plant(c,p,t=0,reduced=false){if(!isR39Art(p?.id))return false;const z=r39Pose(p,t,reduced);c.save();if(p.id==='travel-solar-emperor')emperor(c,p,z);else if(p.id==='travel-magic-cattail')cat(c,p,z);else if(p.id==='travel-pharos')pharos(c,p,z);else torch(c,p,z);c.restore();return true;}
export function drawR39Round(c,b){if(b.visualKind!=='solar-emperor-roll')return false;c.save();c.translate(b.x,b.y);c.rotate(b.x*.045);seed(c,0,0,.64+clamp((b.charge||1)/3)*.25,{blink:false,hurt:0});c.restore();return true;}

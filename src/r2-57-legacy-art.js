// R2-57: original secondary artwork exclusively for the old procedural
// fallback route. Existing dedicated or raster artwork takes precedence.
// Roots, upper organs and two independent leaves use reusable 3x layers.
const TAU=Math.PI*2,INK='#31483b',MAX=36;
const cache=new Map(),newHeads=new Map(),knownLayers=new WeakSet();
// Separate, finite head cache keeps older plant layers resident on mixed boards.
const NEW_MAX=64;
const palettes={
 green:['#e2f6ad','#82bd5a','#306e4c'],
 ice:['#e8fdff','#81ced9','#3d7899'],
 fire:['#ffed9e','#d57a42','#914336'],
 gold:['#fff3b1','#d2a04a','#886337'],
 violet:['#f0daf7','#aa79bd','#5a446c'],
 sea:['#d2f2d8','#6eafa4','#326b68'],
 ash:['#d3cedd','#81758c','#453f5c'],
 red:['#ffddad','#dc7760','#963e4a'],
 amber:['#fff2c4','#cca06e','#825537'],
 silver:['#f0faf1','#9eafaa','#566979'],
 sand:['#ffe7b4','#c08a65','#77533e']
};
function gradient(c,x,y,r,p){const g=c.createRadialGradient(x-r*.3,y-r*.4,1,x,y,r);g.addColorStop(0,p[0]);g.addColorStop(.58,p[1]);g.addColorStop(1,p[2]);return g;}
function shape(c,fn,fill,edge=INK,w=2){c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,fill,edge=INK,w=1.6,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function line(c,points,color,w=2){c.beginPath();points.forEach((v,i)=>i?c.lineTo(...v):c.moveTo(...v));c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function curve(c,color,w,x,y,x1,y1,x2,y2,x3,y3){c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x1,y1,x2,y2,x3,y3);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.stroke();}
function eyes(c,x,y){for(const d of [-1,1]){oval(c,x+d*8,y,5.3,7.2,'#f5f2d3','#47624b',1);oval(c,x+d*8+1,y+1,2.3,3.1,'#26392d',null);oval(c,x+d*8,y-1,1,1.5,'#ffffff',null);}}
function leaf(c,p){shape(c,k=>{k.moveTo(0,0);k.bezierCurveTo(8,-18,28,-20,43,-5);k.bezierCurveTo(35,9,13,11,0,0);},gradient(c,17,-4,29,p),INK,1.9);curve(c,p[0],1.45,1,0,12,-3,28,-3,39,-5);for(let i=1;i<=3;i++)line(c,[[i*9,-2],[i*9+4,-8],[i*9+7,-10]],p[0],.85);}
function body(c,f,p){
 if(f==='sunpad'||f==='sea'){
  // The floating pad stays attached to the cell rather than following the cap.
  for(const d of [-1,1]){c.save();c.scale(d,1);shape(c,k=>{k.moveTo(0,-8);k.bezierCurveTo(15,-25,34,-25,45,-12);k.quadraticCurveTo(41,9,9,6);k.lineTo(0,-8);},gradient(c,17,-9,37,p),INK,2);line(c,[[2,-8],[21,-12],[37,-14]],p[0],1.3);c.restore();}
 }else{
  curve(c,INK,10,0,-4,-5,-20,5,-41,0,-58);
  curve(c,p[1],6,0,-4,-5,-20,5,-41,0,-58);
  curve(c,p[0],1.8,-2,-5,-6,-20,2,-42,-2,-56);
 }
}
function canopy(c,p){
 shape(c,k=>{k.moveTo(-48,0);k.bezierCurveTo(-47,-27,-26,-45,0,-42);k.bezierCurveTo(27,-47,45,-23,49,0);k.bezierCurveTo(30,-4,24,9,10,2);k.quadraticCurveTo(-5,9,-16,3);k.quadraticCurveTo(-32,10,-48,0);},gradient(c,0,-16,52,p),INK,2.6);
 for(const x of [-35,-20,0,20,35])curve(c,p[0],1.5,0,-39,x*.4,-27,x*.8,-11,x,0);
 oval(c,0,-38,5,4,p[0],p[2],1);oval(c,-12,12,14,13,gradient(c,-16,7,20,p),INK,1.5);eyes(c,-13,9);
}
function reed(c,p){
 shape(c,k=>{k.moveTo(-23,7);k.bezierCurveTo(-29,-17,-12,-29,3,-28);k.bezierCurveTo(19,-27,25,-11,20,4);k.quadraticCurveTo(4,22,-23,7);},gradient(c,-4,-12,32,p),INK,2.4);
 shape(c,k=>{k.moveTo(6,-20);k.quadraticCurveTo(22,-36,29,-30);k.lineTo(24,-17);k.quadraticCurveTo(12,-13,6,-20);},gradient(c,17,-25,19,p),INK,1.6);
 c.save();c.translate(21,-4);c.rotate(-.18);shape(c,k=>{k.moveTo(-9,-11);k.bezierCurveTo(9,-15,25,-12,32,-4);k.bezierCurveTo(31,5,9,12,-9,8);},gradient(c,6,-4,31,p),INK,2);
 for(let i=0;i<4;i++)line(c,[[i*7,-7],[i*7+2,6]],p[2],1.35);
 oval(c,30,-2,5.5,7.5,p[2],INK,1.4);oval(c,31,-2,2.6,4.4,'#293e31',null);c.restore();
 eyes(c,-8,-7);oval(c,-12,-18,8,3,'#ffffff66',null,0,-.4);
}
function lamp(c,p){
 shape(c,k=>{k.moveTo(-24,-22);k.quadraticCurveTo(-7,-38,19,-28);k.quadraticCurveTo(31,-22,29,9);k.quadraticCurveTo(27,23,0,25);k.quadraticCurveTo(-23,23,-28,7);k.quadraticCurveTo(-30,-8,-24,-22);},gradient(c,-9,-8,38,palettes.gold),INK,2.2);
 shape(c,k=>{k.moveTo(-17,-15);k.lineTo(16,-15);k.quadraticCurveTo(21,4,12,16);k.lineTo(-13,16);k.quadraticCurveTo(-22,1,-17,-15);},gradient(c,0,-4,22,['#fffee2','#e7e797','#77ad64']),'#6d874a',1.5);
 for(const x of [-19,19]){curve(c,p[2],4,x,-21,x-3,-8,x-3,9,x,19);curve(c,p[0],1.1,x-1,-20,x-3,-7,x-3,8,x-1,18);}
 oval(c,-6,-26,20,7,gradient(c,0,-28,24,p),INK,1.5);oval(c,0,-30,8,4,p[0],INK,1.2);eyes(c,0,1);
}
function mushroom(c,p,f){
 const wide=f==='gloom'?37:28;
 oval(c,0,15,16,21,gradient(c,-3,6,27,['#fff4d8','#c0bc9f','#716c6e']),INK,2);
 shape(c,k=>{k.moveTo(-wide,0);k.bezierCurveTo(-wide-2,-26,-18,-40,0,-39);k.bezierCurveTo(20,-42,wide+2,-25,wide,0);k.quadraticCurveTo(0,18,-wide,0);},gradient(c,-7,-21,wide+12,p),INK,2.5);
 oval(c,0,1,wide-2,7,p[2],INK,1.4);
 for(const [x,y] of [[-17,-19],[7,-29],[19,-12]])oval(c,x,y,5.3,3.1,p[0],p[2],.7,-.35);
 for(let i=-2;i<=2;i++)line(c,[[i*8,5],[i*8+2,1]],p[0],1);
 eyes(c,0,13);
 if(f==='gloom'){for(let i=0;i<6;i++){const a=i*TAU/6,x=Math.cos(a)*26,y=-11+Math.sin(a)*18;oval(c,x,y,6.8,6.2,p[2],p[0],1.3);oval(c,x-1,y,3,3,'#3e304f',null);}}
 else{oval(c,24,-12,8,11,gradient(c,21,-12,12,p),INK,1.5);oval(c,26,-12,4,6,p[2],INK,1);}
}
function magnet(c,p){
 const gold=palettes.gold;
 shape(c,k=>{k.moveTo(-29,-31);k.lineTo(-14,-31);k.lineTo(-13,-6);k.quadraticCurveTo(0,8,13,-6);k.lineTo(14,-31);k.lineTo(29,-31);k.lineTo(29,-4);k.quadraticCurveTo(26,23,0,25);k.quadraticCurveTo(-28,23,-29,-4);},gradient(c,-8,-9,42,gold),'#6c542e',2.5);
 for(const x of [-21,21]){oval(c,x,-30,9,4,'#fdf2b9','#977642',1);line(c,[[x-5,-23],[x-5,-9]],'#fff1ad',1.4);}
 eyes(c,0,11);
}
function sun(c){
 for(let i=0;i<12;i++){c.save();c.rotate(i*TAU/12);oval(c,0,-23,6,13,gradient(c,-2,-25,15,palettes.gold),'#8a622f',1.2);c.restore();}
 oval(c,0,0,20,20,gradient(c,-4,-4,24,['#fff1a2','#d5a24c','#906135']),'#876636',2);eyes(c,0,-3);
}
// R2-62 original fallback ornaments. All strokes and gradients are baked
// once into the 3x head layer; no paths need rebuilding on animation frames.
function starHead(c,p){
 const r=46,inner=23;
 shape(c,k=>{for(let i=0;i<10;i++){const a=-Math.PI/2+i*TAU/10,rad=i%2?inner:r;const x=Math.cos(a)*rad,y=Math.sin(a)*rad;i?k.lineTo(x,y):k.moveTo(x,y);}},gradient(c,-9,-8,49,p),INK,2.4);
 for(let i=0;i<5;i++){const a=-Math.PI/2+i*TAU/5; c.save();c.rotate(a+Math.PI/2);curve(c,p[0],1.7,0,-10,-8,-18,-7,-31,0,-38);oval(c,0,-29,3,5,p[0],p[2],.7);c.restore();}
 oval(c,0,-2,17,15,gradient(c,-5,-5,23,p),p[2],1);eyes(c,0,-6);curve(c,INK,1.7,-5,5,-2,8,2,8,5,5);
}
function cactusHead(c,p){
 for(const d of [-1,1]){c.save();c.scale(d,1);shape(c,k=>{k.moveTo(12,21);k.bezierCurveTo(34,22,43,3,39,-12);k.bezierCurveTo(37,-21,25,-20,25,-9);k.quadraticCurveTo(30,0,13,1);},gradient(c,24,-2,27,p),INK,2);for(let i=0;i<3;i++)line(c,[[31+i*2,-9+i*6],[36+i*3,-13+i*6]],p[2],1.3);c.restore();}
 shape(c,k=>{k.moveTo(-19,30);k.bezierCurveTo(-28,5,-32,-30,-11,-41);k.bezierCurveTo(27,-53,31,-17,22,25);k.quadraticCurveTo(0,38,-19,30);},gradient(c,-6,-9,48,p),INK,2.5);
 for(const x of [-15,0,15]){curve(c,p[2],1.5,x,-32,x*1.4,-10,x*.8,8,x*.75,28);for(let y=-22;y<=17;y+=13){line(c,[[x,y],[x-4,y-4]],p[0],1.2);line(c,[[x,y],[x+4,y+2]],p[2],1);}}
 oval(c,19,-1,12,10,gradient(c,14,-3,15,p),INK,2);oval(c,27,-1,4,7,p[2],INK,1);eyes(c,-6,-12);
}
function coilHead(c,p){
 const iron=['#eef5f0','#a6b7b4','#526976'];
 shape(c,k=>{k.moveTo(-34,-30);k.lineTo(-16,-30);k.lineTo(-15,-4);k.quadraticCurveTo(0,10,15,-4);k.lineTo(16,-30);k.lineTo(34,-30);k.lineTo(34,-5);k.bezierCurveTo(34,37,-34,37,-34,-5);},gradient(c,-9,-8,46,iron),'#43545c',2.8);
 for(const x of [-25,25]){oval(c,x,-29,10,5,gradient(c,x,-30,11,p),INK,1.6);for(let y=-19;y<3;y+=5)line(c,[[x-8,y],[x+8,y]],p[2],1.7);line(c,[[x-5,-23],[x-5,1]],'#f9fff9',1.3);}
 oval(c,0,20,17,13,gradient(c,-4,13,22,p),INK,1.5);eyes(c,0,15);
}
function cornHead(c,p){
 shape(c,k=>{k.moveTo(-30,30);k.bezierCurveTo(-42,4,-34,-22,-14,-42);k.bezierCurveTo(11,-47,38,-22,35,8);k.quadraticCurveTo(27,39,-30,30);},gradient(c,-7,-13,47,p),INK,2.2);
 for(let row=0;row<5;row++)for(let col=0;col<4;col++){const x=-18+col*11+(row%2?2:0),y=-29+row*11;oval(c,x,y,5.7,6.2,gradient(c,x-1,y-2,8,p),p[2],.9);}
 for(const d of [-1,1]){c.save();c.scale(d,1);shape(c,k=>{k.moveTo(1,35);k.bezierCurveTo(17,5,42,-9,43,-23);k.bezierCurveTo(49,9,34,35,1,35);},gradient(c,18,8,38,palettes.green),INK,1.7);curve(c,'#d8efae',1.2,7,30,23,16,32,0,40,-14);c.restore();}
 eyes(c,0,-8);oval(c,-4,6,4,2.8,p[2],null);
}
function fanHead(c,p){
 for(let i=0;i<3;i++){c.save();c.rotate(i*TAU/3);shape(c,k=>{k.moveTo(-6,3);k.bezierCurveTo(-36,-3,-36,-43,-10,-44);k.bezierCurveTo(22,-48,37,-21,22,-8);k.quadraticCurveTo(8,5,-6,3);},gradient(c,-6,-19,39,p),INK,2.2);curve(c,p[0],1.8,0,-2,-5,-13,-7,-25,-10,-38);for(let j=1;j<4;j++)line(c,[[-7,-j*9],[-20,-j*9-3]],p[0],1.0);c.restore();}
 oval(c,0,0,15,14,gradient(c,-3,-4,18,p),INK,2.1);eyes(c,0,-2);curve(c,INK,1.4,-5,5,-2,7,2,7,5,5);
}
function bloomHead(c,p){
 for(let i=0;i<12;i++){c.save();c.rotate(i*TAU/12);oval(c,0,-27,8,16,gradient(c,-3,-29,19,p),p[2],1.5);curve(c,p[0],1.2,0,-16,1,-24,-2,-32,0,-40);c.restore();}
 for(let i=0;i<10;i++){c.save();c.rotate((i+.5)*TAU/10);oval(c,0,-18,7,11,gradient(c,-2,-20,13,p),'#776445',1);c.restore();}
 oval(c,0,0,17,17,gradient(c,-4,-4,21,['#f9e7ae','#c79655','#78583f']),INK,1.8);eyes(c,0,-4);curve(c,'#65432f',1.5,-5,7,-1,11,3,9,6,6);
}
function cabbageHead(c,p){
 oval(c,0,0,39,35,gradient(c,-6,-10,46,p),INK,2.3);
 for(let i=0;i<5;i++){c.save();c.rotate(i*TAU/5);shape(c,k=>{k.moveTo(0,26);k.bezierCurveTo(-37,11,-37,-29,-4,-34);k.bezierCurveTo(18,-35,31,-3,0,26);},gradient(c,-9,-6,37,p),p[2],1.6);curve(c,p[0],1.4,0,22,-5,6,-9,-10,-4,-29);for(let j=0;j<3;j++)line(c,[[-6,-j*8],[j*3-15,-j*8-7]],p[0],.9);c.restore();}
 oval(c,0,4,20,19,gradient(c,-5,-4,26,p),p[2],1.8);eyes(c,0,-1);
}
function garlicHead(c,p){
 for(let i=-2;i<=2;i++){c.save();c.rotate(i*.25);oval(c,i*7,8,17,28,gradient(c,i*7-4,-4,34,p),INK,1.5);c.restore();}
 shape(c,k=>{k.moveTo(-13,-16);k.quadraticCurveTo(-2,-30,-6,-43);k.quadraticCurveTo(12,-36,13,-18);k.quadraticCurveTo(5,-10,-13,-16);},gradient(c,0,-27,23,palettes.green),INK,1.8);
 for(const x of [-21,-12,12,21])curve(c,p[0],1.3,x,-9,x-7,8,x-4,20,x*.65,30);
 eyes(c,0,-1);curve(c,INK,1.6,-6,10,-1,5,2,5,6,10);
}
const extraHeads={star:starHead,cactus:cactusHead,coil:coilHead,corn:cornHead,fan:fanHead,bloom:bloomHead,cabbage:cabbageHead,garlic:garlicHead};
// Explicit old fusion IDs: no wildcard can take over a new or HD plant.
const extraFamilies=new Map();
for(const [f,ids] of Object.entries({
 star:['garlic-star','v6-chomper-starfruit','v6-cherry-starfruit','v6-potato-starfruit'],
 cactus:['laser-cactus','cactus-nut','doom-cactus','v6-chomper-cactus','v6-cherry-cactus','v6-potato-cactus','cactus-kelp','garlic-cactus'],
 coil:['lantern-magnet','doom-magnet','solar-magnet','v6-wall-magnet','v6-chomper-magnet','v6-cherry-magnet','v6-potato-magnet','melon-magnet'],
 corn:['doom-kernel','v6-wall-kernel','v6-chomper-kernel','v6-cherry-kernel','v6-potato-kernel'],
 fan:['doom-blover','garlic-blover','v6-wall-blover','v6-chomper-blover','v6-cherry-blover','v6-potato-blover','melon-blover'],
 bloom:['doom-marigold','v6-wall-marigold','v6-chomper-marigold','v6-cherry-marigold','v6-potato-marigold','gold-cactus','gold-snowpea','melon-marigold'],
 cabbage:['doom-cabbage','v6-wall-cabbage','v6-chomper-cabbage','v6-cherry-cabbage','v6-potato-cabbage'],
 garlic:['doom-garlic','hypno-garlic','silver-garlic','v6-cherry-garlic']
}))for(const id of ids)extraFamilies.set(id,f);
export const r262LegacyIds=Object.freeze([...extraFamilies.keys()]);
function extraMaterial(id,f){
 if(id.includes('doom'))return 'ash';
 if(id.includes('cherry'))return 'red';
 if(id.includes('chomper')||id.includes('hypno'))return 'violet';
 if(id.includes('potato'))return 'sand';
 if(id.includes('wall')||id.includes('nut'))return 'amber';
 if(id.includes('silver')||id.includes('laser'))return 'silver';
 if(id.includes('snowpea'))return 'ice';
 if(id.includes('gold')||id.includes('solar')||f==='star'||f==='corn'||f==='bloom')return 'gold';
 if(f==='garlic')return 'amber';
 return 'green';
}
// Secondary fusion anatomy is baked into the same head image, not a fifth
// per-frame layer. Keep the visible main organ clear at the center.
function fusionOrgan(c,id){
 if(id.includes('cherry')){
  curve(c,'#426347',2.1,33,-24,37,-41,42,-43,47,-43);
  for(const [x,y] of [[34,-24],[45,-19]])oval(c,x,y,8,9,gradient(c,x-2,y-3,12,palettes.red),'#723944',1.3);
 }else if(id.includes('potato')){
  for(const [x,y] of [[36,17],[43,25]]){oval(c,x,y,9,7,gradient(c,x-2,y-2,12,palettes.sand),'#70513d',1.2);oval(c,x+2,y-1,1.3,1.4,'#745642',null);}
 }else if(id.includes('wall')||id.includes('nut')){
  shape(c,k=>{k.moveTo(34,8);k.quadraticCurveTo(42,1,49,8);k.lineTo(48,25);k.quadraticCurveTo(42,33,34,24);},gradient(c,39,13,17,palettes.amber),'#70513d',1.4);curve(c,'#f4d39c',1.2,39,9,37,15,38,21,40,24);
 }else if(id.includes('chomper')){
  shape(c,k=>{k.moveTo(31,8);k.quadraticCurveTo(48,4,50,15);k.quadraticCurveTo(49,28,31,24);k.quadraticCurveTo(38,16,31,8);},gradient(c,39,13,19,palettes.violet),'#56415c',1.5);for(let i=0;i<3;i++)shape(c,k=>{k.moveTo(35+i*4,13);k.lineTo(37+i*4,18);k.lineTo(39+i*4,13);},'#fff4d6',null);
 }else if(id.startsWith('melon-')){
  oval(c,40,18,12,13,gradient(c,36,13,17,palettes.green),INK,1.4);for(const x of [35,41,46])curve(c,'#396b49',1.8,x,7,x-3,13,x+2,22,x,29);
 }else if(id.includes('doom')){
  shape(c,k=>{k.moveTo(29,-29);k.lineTo(36,-43);k.lineTo(42,-32);k.lineTo(50,-37);k.lineTo(46,-18);k.quadraticCurveTo(36,-15,29,-29);},gradient(c,37,-31,22,palettes.ash),'#493d58',1.7);line(c,[[36,-30],[39,-23],[43,-28]],'#efc0db',1.4);
 }
}
const rootBounds=[112,76,56,67],headBounds=[116,108,58,54],leafBounds=[54,34,5,20];
// Bound memory independently of the number of plants or projectiles. Cache
// static parts, never time-varying full portraits.
function layer(c,key,bounds,paint,bank=cache,limit=MAX){
 if(typeof document==='undefined'||typeof document.createElement!=='function'||typeof c.drawImage!=='function'){paint(c);return;}
 let cv=bank.get(key);const [w,h,x,y]=bounds;
 if(cv){/* Static layers do not need per-frame LRU writes. */}
 else{cv=document.createElement('canvas');cv.width=w*3;cv.height=h*3;const g=cv.getContext('2d');if(!g){paint(c);return;}g.scale(3,3);g.translate(x,y);paint(g);if(bank.size>=limit)bank.delete(bank.keys().next().value);bank.set(key,cv);knownLayers.add(cv);}
 c.drawImage(cv,-x,-y,w,h);
}
export const r257CacheSize=()=>cache.size;
export const r262HeadCacheSize=()=>newHeads.size;
export function isR257LegacyLayer(image){return knownLayers.has(image);}
export function legacyDetailKind(id='',icon=''){
 // Limit the upgrade to the old classic fallback identities. The dispatcher
 // calls this only AFTER the existing dedicated-HD and raster paths.
 for(const value of [id,icon]){
  if(value==='sun-lilypad')return 'sunpad';
  if(['seashroom','sea-ice'].includes(value))return 'sea';
  if(value==='plantern')return 'lamp';
  if(value==='goldmagnet'||value==='goldmagnet-marigold')return 'magnet';
  if(value==='gloom'||value.startsWith('gloom-'))return 'gloom';
  if(value==='umbrella'||value.includes('umbrella'))return 'canopy';
  if(value==='cattail'||value.includes('cattail'))return 'reed';
 }
 return extraFamilies.get(id)||null;
}
function material(p,f){
 const name=(p.id||'')+' '+(p.icon||'');
 if(/ice|frost|winter/.test(name))return 'ice';
 if(/fire|flame|torch|blaze/.test(name))return 'fire';
 if(f==='gloom')return 'violet';
 if(f==='sea'||f==='sunpad')return 'sea';
 return 'green';
}
export function legacyDetailPose(p={},t=0,reduced=false){
 const time=Number.isFinite(p.age)?p.age:t,phase=time*2.6;
 const attack=Math.max(0,Math.min(1,(p.attackFx||0)/.24)),hurt=Math.max(0,Math.min(1,(p.hurtFx||0)/.26));
 const idle=reduced?0:Math.sin(phase),l=reduced?0:Math.sin(phase-.7),r=reduced?0:Math.sin(phase+.9);
 const flex=reduced?0:attack,rest=p.sleeping?.45:1;
 return {left:l*.11*rest-flex*.08,right:r*.11*rest+flex*.06,headX:idle*1.8*rest-attack*3.6,tilt:idle*.045*rest-attack*.065,headY:attack*1.4,hurt};
}
export function drawR257Legacy(c,p,t=0,reduced=false){
 const f=legacyDetailKind(p.id,p.icon);if(!f)return false;
 const extra=extraHeads[f],mat=material(p,f),pal=palettes[mat],q=legacyDetailPose(p,t,reduced);
 const floating=f==='sea'||f==='sunpad',height=floating?-29:f==='garlic'?-36:-58;
 if(f==='garlic'){c.save();c.scale(1,.62);}
 layer(c,'body:'+(floating?'pad':'stem')+':'+mat,rootBounds,g=>body(g,f,pal));
 if(f==='garlic')c.restore();
 if(!floating){
  for(const d of [-1,1]){
   c.save();c.translate(d*5,-8);c.scale(d,1);c.rotate(d===1?-.37+q.right:-.37+q.left);
   layer(c,'leaf:'+mat,leafBounds,g=>leaf(g,pal));c.restore();
  }
 }
 c.save();c.translate(q.headX,height+q.headY);c.rotate(q.tilt);
 if(extra){const key=extraMaterial(p.id,f);layer(c,'head:'+p.id+':'+key,headBounds,g=>{extra(g,palettes[key]);fusionOrgan(g,p.id);},newHeads,NEW_MAX);}
 else layer(c,'head:'+f+':'+mat,headBounds,g=>{
  if(f==='canopy')canopy(g,pal);else if(f==='reed')reed(g,pal);
  else if(f==='lamp')lamp(g,pal);else if(f==='magnet')magnet(g,pal);
  else if(f==='sunpad')sun(g);else mushroom(g,pal,f);
 });
 if(q.hurt>0)oval(c,0,0,f==='canopy'?26:18,15,'#ff975521',null);
 c.restore();return true;
}

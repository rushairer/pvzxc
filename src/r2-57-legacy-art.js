// R2-57: original secondary artwork exclusively for the old procedural
// fallback route. Existing dedicated or raster artwork takes precedence.
// Roots, upper organs and two independent leaves use reusable 3x layers.
const TAU=Math.PI*2,INK='#31483b',MAX=36;
const cache=new Map(),newHeads=new Map(),knownLayers=new WeakSet();
// Separate, finite head cache keeps older plant layers resident on mixed boards.
const NEW_MAX=64;
const r263Heads=new Map(),R263_MAX=72;
const r264Heads=new Map(),R264_MAX=64;
const r265Heads=new Map();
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
// R2-63: seven distinct original silhouette families for still-generic fusions.
// Each organ is rendered once at 3x, preserving the established drawing budget.
function stoveHead(c,p,id){
 const wood=['#e8c690','#ae7846','#6a493b'];
 shape(c,k=>{k.moveTo(-29,36);k.lineTo(-24,-7);k.quadraticCurveTo(-31,-22,-24,-28);k.lineTo(25,-28);k.quadraticCurveTo(33,-20,23,-7);k.lineTo(30,36);k.quadraticCurveTo(0,43,-29,36);},gradient(c,-8,8,45,wood),INK,2.3);
 for(const x of [-17,-9,11,20])curve(c,'#704f35',1.4,x,-9,x-7,3,x+5,17,x,30);
 oval(c,0,-27,26,10,gradient(c,-4,-30,30,wood),'#70503a',2);oval(c,0,-27,17,5,'#694b35',null);
 const flame=id.includes('polar')?palettes.ice:id.includes('hypno')?palettes.violet:palettes.fire;
 shape(c,k=>{k.moveTo(-18,-28);k.bezierCurveTo(-26,-41,-6,-45,-4,-52);k.quadraticCurveTo(7,-47,10,-39);k.quadraticCurveTo(17,-46,23,-40);k.quadraticCurveTo(33,-25,3,-22);k.quadraticCurveTo(-10,-23,-18,-28);},gradient(c,0,-31,29,flame),flame[2],1.4);
 oval(c,2,-29,8,8,flame[0],null);eyes(c,0,0);
}
function sporeHead(c,p,id){
 oval(c,-10,19,17,20,gradient(c,-14,13,25,['#f5e7c7','#b8ab91','#7e7369']),INK,1.9);
 shape(c,k=>{k.moveTo(-44,-2);k.bezierCurveTo(-45,-24,-28,-42,-8,-40);k.bezierCurveTo(19,-46,42,-29,38,-8);k.quadraticCurveTo(13,6,-44,-2);},gradient(c,-11,-23,49,p),INK,2.4);
 for(const [x,y,r] of [[-25,-13,6],[-16,-29,4],[1,-25,7],[17,-15,5]])oval(c,x,y,r,r*.56,p[0],p[2],.7,-.2);
 oval(c,23,4,22,15,gradient(c,18,-1,25,p),INK,2.1);oval(c,41,4,8,12,p[2],INK,1.5);oval(c,42,5,4,7,'#302d3d',null);eyes(c,-13,5);
 for(const x of [-31,-19,-7])line(c,[[x,-2],[x+3,3]],p[0],1.2);
}
function dreamHead(c,p,id){
 const ice=id.includes('ice'),cap=ice?palettes.ice:id.includes('doom')?palettes.ash:palettes.violet;
 oval(c,0,18,18,23,gradient(c,-6,11,28,['#fdf7df','#c9bea6','#807466']),INK,2);
 shape(c,k=>{k.moveTo(-39,1);k.bezierCurveTo(-34,-24,-24,-43,-5,-42);k.bezierCurveTo(14,-46,35,-29,40,1);k.quadraticCurveTo(11,13,-39,1);},gradient(c,-7,-20,47,cap),INK,2.3);
 for(let i=0;i<5;i++){const a=i*TAU/5,x=Math.cos(a)*23,y=-17+Math.sin(a)*13;oval(c,x,y,6,6,cap[0],cap[2],1);if(!ice){oval(c,x,y,3,3,cap[2],null);oval(c,x+1,y-1,1.2,1.3,'#fff5ea',null);}}
 if(ice)for(const x of [-24,-8,12,27]){line(c,[[x,-3],[x+3,7],[x+7,-2]],'#d9f9ff',2);}
 eyes(c,0,14);curve(c,INK,1.4,-4,26,-1,23,2,23,4,26);
}
function shellHead(c,p,id){
 const skin=id.includes('snowpea')?palettes.ice:id.includes('doom')?palettes.ash:palettes.fire;
 for(let i=-2;i<=2;i++)oval(c,i*13,3,19,27,gradient(c,i*13-5,-5,31,skin),'#734b3c',1.8);
 shape(c,k=>{k.moveTo(-9,-22);k.quadraticCurveTo(-5,-32,-10,-39);k.quadraticCurveTo(7,-42,10,-27);k.lineTo(7,-21);},gradient(c,0,-30,13,palettes.green),INK,1.7);
 for(const x of [-23,-10,12,25])curve(c,skin[0],1.25,x,-18,x-6,-7,x-5,10,x,23);
 eyes(c,0,-2);curve(c,'#754735',1.8,-8,11,-4,16,4,16,8,11);
}
function thornHead(c,p,id){
 shape(c,k=>{k.moveTo(-49,11);k.quadraticCurveTo(-43,-7,-31,-11);k.quadraticCurveTo(2,-22,38,-10);k.quadraticCurveTo(48,-2,49,11);k.quadraticCurveTo(0,23,-49,11);},gradient(c,-9,-2,50,p),INK,2.3);
 for(let i=0;i<7;i++){const x=-39+i*13,h=i%2?29:22;shape(c,k=>{k.moveTo(x-6,0);k.lineTo(x+2,-h);k.lineTo(x+7,0);},gradient(c,x,-h*.4,h,palettes.silver),p[2],1.3);line(c,[[x+1,-h+5],[x-1,-2]],'#edf5e9',1.1);}
 eyes(c,0,7);
}
function barrelHead(c,p,id){
 const steel=palettes.silver;
 oval(c,-19,16,24,20,gradient(c,-22,9,29,p),INK,2.1);eyes(c,-25,10);
 shape(c,k=>{k.moveTo(-31,-23);k.quadraticCurveTo(-18,-34,8,-25);k.lineTo(45,-19);k.lineTo(45,9);k.lineTo(-31,11);k.quadraticCurveTo(-41,-4,-31,-23);},gradient(c,-1,-13,49,p),INK,2.3);
 for(const x of [-17,-5,7,19,31]){line(c,[[x,-20],[x,6]],p[2],1.6);for(const y of [-12,-3])oval(c,x+4,y,3.5,3.6,p[0],p[2],.7);}
 oval(c,45,-5,9,16,gradient(c,43,-9,18,steel),'#40534c',2);oval(c,47,-5,5,10,'#35403c',null);oval(c,49,-5,2,5,p[2],null);
}
function trioHead(c,p,id){
 for(const [x,y,a] of [[-18,-24,-.3],[-19,25,.30],[8,0,0]]){c.save();c.translate(x,y);c.rotate(a);oval(c,-5,0,19,18,gradient(c,-8,-5,23,p),INK,1.8);shape(c,k=>{k.moveTo(1,-8);k.quadraticCurveTo(17,-11,24,-6);k.lineTo(24,6);k.quadraticCurveTo(14,12,1,8);},gradient(c,8,-5,22,p),INK,1.7);oval(c,24,0,5,8,p[2],INK,1.1);oval(c,25,0,2.5,4.5,'#303f35',null);oval(c,-7,-5,4,6,'#f5f2d3',INK,.8);oval(c,-6,-4,1.8,2.6,'#26392d',null);c.restore();}
}
const r263Art={stove:stoveHead,spore:sporeHead,dream:dreamHead,shell:shellHead,thorn:thornHead,barrel:barrelHead,trio:trioHead};
const r263Families=new Map();
for(const [f,ids] of Object.entries({
 stove:['torch-mine','torch-fume','hypno-torch','polar-torch','ember-torch','garlic-torch','v6-chomper-torch','blazing-repeater','blaze-cactus','super-torch'],
 spore:['lantern-fume','doom-fume','garlic-fume','v6-wall-fume','v6-chomper-fume','v6-cherry-fume','v6-potato-fume','v10-fume-cactus','v10-fume-blover','v10-fume-star','v10-fume-magnet','v10-fume-marigold'],
 dream:['doom-hypno','solar-hypno','solar-ice','v6-wall-hypno','v6-chomper-hypno','v6-chomper-ice-shroom','v6-cherry-hypno','v6-cherry-ice-shroom','v6-potato-hypno','v6-potato-ice-shroom','v10-ice-cactus','v10-ice-blover','v10-ice-marigold'],
 shell:['v6-wall-pumpkin','v6-chomper-pumpkin','v6-cherry-pumpkin','v6-potato-pumpkin','pumpkin-magnet','pumpkin-snowpea','pumpkin-repeater','pumpkin-gatling','pumpkin-sunshroom','pumpkin-marigold','pumpkin-gloom','pumpkin-doom','pumpkin-cactus','pumpkin-kernel'],
 thorn:['spike-torch','v6-wall-spikerock','v6-chomper-spikeweed','v6-cherry-spikeweed','v6-potato-spikeweed','v10-ice-spike','v10-fume-spike'],
 barrel:['cob-fire','cob-magnet','v6-wall-cobcannon','cob-cherry','cob-snowpea','cob-sun','cob-doom','cob-cactus'],
 trio:['three-torch','doom-three','garlic-three','v6-chomper-threepeater','v6-potato-threepeater']
}))for(const id of ids)r263Families.set(id,f);
export const r263LegacyIds=Object.freeze([...r263Families.keys()]);
export const r263HeadCacheSize=()=>r263Heads.size;
const groundFamily=f=>f==='shell'||f==='thorn';
export function r263OrganPose(p,f,t=0,reduced=false){
 const q=legacyDetailPose(p,t,reduced),a=reduced?0:Math.max(0,Math.min(1,(p.attackFx||0)/.24));
 const rigid=groundFamily(f),rest=p.sleeping?.4:1;
 return {...q,headX:rigid?q.headX*.22:q.headX,headY:rigid?q.headY*.3:q.headY,tilt:rigid?q.tilt*.3:q.tilt*rest-(f==='barrel'?a*.07:0),sx:1+(f==='spore'||f==='barrel'?a*.08:0),sy:1-(f==='spore'||f==='barrel'?a*.05:0)};
}
// R2-64: remaining original generic fusions, with individually identifiable
// bodies. No dedicated asset or prior upgraded route is replaced.
function podHead(c,p,id){
 const n=id.includes('gatling')?4:id.includes('repeater')||id.includes('split')?2:1;
 oval(c,-11,-4,28,31,gradient(c,-17,-12,40,p),INK,2.7);
 shape(c,k=>{k.moveTo(-15,-28);k.quadraticCurveTo(-31,-46,-45,-30);k.quadraticCurveTo(-37,-11,-15,-22);},gradient(c,-29,-32,24,palettes.green),INK,1.6);
 for(let i=0;i<n;i++){const yy=(i-(n-1)/2)*13,x=id.includes('split')&&i===1?-38:35,d=x<0?-1:1;c.save();c.translate(x,yy);c.scale(d,1);shape(c,k=>{k.moveTo(-32,-9);k.quadraticCurveTo(-15,-15,0,-10);k.lineTo(1,9);k.quadraticCurveTo(-12,15,-32,9);},gradient(c,-16,-4,33,p),INK,1.8);oval(c,0,0,9,12,gradient(c,-2,-4,15,p),INK,1.6);oval(c,2,0,4.8,7.5,p[2],null);c.restore();}
 eyes(c,-12,-9);oval(c,-23,-23,6,2.4,p[0],null,0,-.3);
}
function twinHead(c,p,id){
 for(const [x,y,r] of [[-24,-8,25],[23,8,25]]){c.save();c.translate(x,y);for(let i=0;i<10;i++){c.save();c.rotate(i*TAU/10);oval(c,0,-r*.73,6,10,gradient(c,-1,-r*.7,12,p),p[2],1.0);c.restore();}oval(c,0,0,16,17,gradient(c,-4,-6,22,['#fff0c3','#c89953','#80623e']),INK,1.7);eyes(c,0,-5);curve(c,'#73553a',1.5,-5,6,-1,9,2,10,5,6);c.restore();}
}
function frostFruit(c,p,id){
 const icy=/winter|snow|ice/.test(id),pal=icy?palettes.ice:p;
 oval(c,0,2,42,34,gradient(c,-9,-11,50,pal),INK,2.6);
 for(const x of [-26,-12,10,25])curve(c,pal[2],2.5,x,-28,x-12,-13,x+9,13,x,29);
 for(const x of [-29,-16,8,22])curve(c,pal[0],1.4,x,-22,x-6,-11,x+2,9,x,20);
 if(icy){for(const x of [-31,-16,0,16,32])shape(c,k=>{k.moveTo(x-5,-28);k.lineTo(x,-43-(x%3));k.lineTo(x+5,-28);},gradient(c,x,-32,15,palettes.ice),'#56899e',1.1);}
 else{shape(c,k=>{k.moveTo(-7,-29);k.quadraticCurveTo(1,-47,19,-38);k.quadraticCurveTo(15,-27,-7,-29);},gradient(c,6,-34,17,palettes.green),INK,1.5);}
 eyes(c,-3,0);curve(c,INK,1.8,-7,13,-3,16,4,16,7,12);
}
function pepperHead(c,p,id){
 const pal=id.includes('doom')?palettes.ash:palettes.red;
 shape(c,k=>{k.moveTo(-33,-22);k.bezierCurveTo(-21,-44,25,-31,33,-13);k.bezierCurveTo(50,12,18,33,-18,36);k.quadraticCurveTo(-31,38,-46,26);k.bezierCurveTo(-18,25,-22,0,-33,-22);},gradient(c,-5,-10,48,pal),INK,2.4);
 curve(c,pal[0],3,-23,-19,-8,-24,16,-15,23,-5);curve(c,pal[2],1.5,26,2,33,15,13,27,-15,31);
 shape(c,k=>{k.moveTo(-24,-28);k.quadraticCurveTo(-30,-46,-16,-48);k.quadraticCurveTo(-5,-42,-15,-31);k.lineTo(-7,-26);k.lineTo(-29,-24);},gradient(c,-20,-36,18,palettes.green),INK,1.6);eyes(c,-1,-5);
}
function burrowHead(c,p,id){
 const pal=id.includes('doom')?palettes.ash:palettes.sand;
 shape(c,k=>{k.moveTo(-44,14);k.quadraticCurveTo(-42,-9,-27,-20);k.bezierCurveTo(-14,-35,25,-34,37,-12);k.quadraticCurveTo(44,5,43,14);k.quadraticCurveTo(0,28,-44,14);},gradient(c,-9,-5,50,pal),INK,2.5);
 for(const [x,y] of [[-29,1],[-20,-12],[19,-15],[29,7],[-8,16],[12,18]])oval(c,x,y,3,2,pal[2],null,0,-.3);
 line(c,[[0,-23],[0,-38]],'#535c4c',5);oval(c,0,-40,10,6,gradient(c,-2,-42,12,palettes.red),INK,1.7);eyes(c,0,2);
}
function kelpHead(c,p,id){
 for(const [x,d] of [[-33,-1],[-15,-1],[14,1],[32,1]]){c.save();c.translate(x,17);shape(c,k=>{k.moveTo(0,5);k.bezierCurveTo(d*14,-16,-d*14,-34,d*6,-48);k.bezierCurveTo(d*15,-28,d*1,-12,d*10,5);},gradient(c,d*2,-17,46,palettes.sea),INK,1.7);curve(c,'#cee9c6',1.2,d*4,-42,d*10,-28,-d*8,-12,d*4,4);c.restore();}
 oval(c,0,14,24,19,gradient(c,-5,8,30,palettes.sea),INK,2);eyes(c,0,9);
 if(id.includes('lily')){oval(c,0,-10,19,10,gradient(c,-4,-13,24,palettes.ice),INK,1.6);for(let x=-9;x<=9;x+=9)line(c,[[x,-15],[x/2,-6]],'#effee5',1.2);}
}
function timidHead(c,p,id){
 const cap=id.includes('ice')?palettes.ice:palettes.violet;
 oval(c,-1,17,15,22,gradient(c,-2,5,26,['#fcf3de','#cfc0a4','#88776a']),INK,2.1);
 shape(c,k=>{k.moveTo(-36,-4);k.bezierCurveTo(-33,-41,-20,-47,1,-46);k.bezierCurveTo(24,-47,39,-29,35,-4);k.quadraticCurveTo(0,9,-36,-4);},gradient(c,-8,-24,46,cap),INK,2.4);
 for(const [x,y] of [[-20,-21],[0,-34],[22,-18]])oval(c,x,y,6,4,cap[0],cap[2],.8);oval(c,0,0,34,6,cap[2],INK,1.3);
 eyes(c,0,12);curve(c,INK,1.6,-5,25,-2,22,2,22,5,25);
}
function bastionHead(c,p,id){
 const pal=id.includes('doom')?palettes.ash:palettes.amber;
 shape(c,k=>{k.moveTo(-32,30);k.bezierCurveTo(-43,-3,-38,-34,-14,-45);k.bezierCurveTo(15,-58,40,-34,38,-2);k.quadraticCurveTo(43,23,29,33);k.quadraticCurveTo(0,40,-32,30);},gradient(c,-10,-15,52,pal),INK,2.7);
 for(const x of [-23,-11,12,24])curve(c,pal[2],1.5,x,-31,x*1.4,-12,x*.6,15,x,28);
 for(const [x,y] of [[-17,-20],[22,-14],[-25,10],[20,14]])oval(c,x,y,3,2,pal[2],null);
 eyes(c,0,-3);curve(c,INK,1.9,-6,14,-2,10,3,10,7,14);
}
const r264Art={pod:podHead,twin:twinHead,fruit:frostFruit,pepper:pepperHead,burrow:burrowHead,kelp:kelpHead,timid:timidHead,bastion:bastionHead};
const r264Families=new Map();
for(const [f,ids] of Object.entries({
 pod:['doom-pea','garlic-repeater','garlic-split','garlic-gatling','v6-wall-snowpea','pea-lily','pea-imitater','pea-wintermelon','pea-gloom','pea-goldmagnet','pea-blover','pea-cabbage','cherry-gatling'],
 twin:['doom-sun','silver-sun','twin-gold','solar-gatling','twin-star','twin-melon','twin-magnet'],
 fruit:['v6-wall-wintermelon','v6-chomper-wintermelon','v6-cherry-melon','v6-cherry-wintermelon','v6-potato-wintermelon','winter-star','winter-cactus','winter-gloom'],
 pepper:['doom-jalapeno','v6-chomper-jalapeno','v6-potato-jalapeno','v10-ice-jalapeno'],
 burrow:['pogo-mine','doom-potato','v6-potato-gravebuster','tangle-mine'],
 kelp:['v6-wall-tangle','v6-wall-lilypad','v6-potato-tangle','v6-potato-lilypad','water-seedling','water-big-mushroom','three-kelp','super-kelp','spike-kelp','land-tangle-spike','torch-kelp'],
 timid:['v6-wall-scaredy','v6-chomper-scaredy','v6-cherry-scaredy','v6-potato-scaredy','v10-ice-scaredy','v10-three-scaredy','brave-shroom'],
 bastion:['doom-wall','v6-wall-tallnut']
}))for(const id of ids)r264Families.set(id,f);
export const r264LegacyIds=Object.freeze([...r264Families.keys()]);
export const r264HeadCacheSize=()=>r264Heads.size;
const r264Ground=f=>f==='kelp'||f==='burrow'||f==='bastion';
export function r264OrganPose(p,f,t=0,reduced=false){const q=legacyDetailPose(p,t,reduced),attack=reduced?0:Math.max(0,Math.min(1,(p.attackFx||0)/.24)),still=r264Ground(f),sleep=p.sleeping?.42:1;return {...q,headX:still?q.headX*.24:q.headX,headY:still?q.headY*.3:q.headY-(f==='fruit'?attack*4:0),tilt:still?q.tilt*.32:q.tilt*sleep-(f==='fruit'?attack*.1:0),sx:1+(f==='pod'?attack*.08:0),sy:1-(f==='pod'?attack*.05:0)};}
// R2-65 final low-detail families: identity-specific composite anatomy,
// not a replacement of any already-dedicated or raster character.
function armoredThorns(c,p,id){
 thornHead(c,p,id);
 if(id!=='spikerock-upgrade'){oval(c,0,-12,24,19,gradient(c,-5,-21,30,palettes.green),INK,2);for(const x of [-13,0,13])curve(c,'#325e3f',2,x,-28,x-5,-21,x+5,-7,x,4);eyes(c,0,-14);}
}
function luminousShroom(c,p,id){
 const gold=palettes.gold;
 oval(c,0,14,16,22,gradient(c,-4,7,27,['#fff9d8','#d4c39b','#8a8065']),INK,1.9);
 shape(c,k=>{k.moveTo(-37,-1);k.bezierCurveTo(-33,-30,-19,-39,0,-40);k.bezierCurveTo(19,-42,35,-26,37,-1);k.quadraticCurveTo(0,11,-37,-1);},gradient(c,-8,-23,45,gold),INK,2.4);
 for(const [x,y] of [[-20,-17],[-7,-30],[9,-27],[24,-13]])oval(c,x,y,5,3,'#fff3bd',gold[2],.7);
 eyes(c,0,11);if(id==='sun-peashroom'){oval(c,28,-8,18,12,gradient(c,22,-12,24,palettes.green),INK,1.8);oval(c,43,-8,7,10,palettes.green[2],INK,1.3);oval(c,44,-8,3,6,'#253b31',null);}
}
function frostLight(c,p,id){
 dreamHead(c,p,id);if(id==='v10-ice-plantern'){oval(c,0,-22,18,21,gradient(c,-4,-30,27,['#fffdeb','#c9f0dd','#68b6bb']),'#4e7c8f',1.8);for(const x of [-13,13])curve(c,'#5c8d9f',1.5,x,-39,x-3,-28,x-3,-17,x,-6);oval(c,0,-22,8,11,'#edfef3',null);}
}
function arsenalTrio(c,p,id){
 const kind=id.endsWith('wall')?'wall':id.endsWith('fume')?'fume':id.endsWith('plantern')?'light':'cabbage';
 for(const [x,y,rot] of [[-20,-26,-.26],[-20,25,.25],[17,0,0]]){c.save();c.translate(x,y);c.rotate(rot);c.scale(.52,.52);
  if(kind==='wall'){bastionHead(c,p,id);oval(c,17,4,19,12,gradient(c,12,0,22,palettes.green),INK,2);oval(c,32,4,6,9,palettes.green[2],INK,1.6);}
  else if(kind==='fume')sporeHead(c,palettes.violet,id);else if(kind==='light')lamp(c,palettes.gold);else cabbageHead(c,palettes.green);
  c.restore();}
}
const r265Art={armorThorn:armoredThorns,lumishroom:luminousShroom,frostlight:frostLight,arsenal:arsenalTrio};
const r265Families=new Map();for(const [kind,ids] of Object.entries({armorThorn:['spikerock-upgrade','melon-spike','garg-piercer'],lumishroom:['gold-sun','sun-peashroom'],frostlight:['v10-ice-hypno','v10-ice-plantern'],arsenal:['v10-three-wall','v10-three-fume','v10-three-plantern','v10-three-cabbage']}))for(const id of ids)r265Families.set(id,kind);
export const r265LegacyIds=Object.freeze([...r265Families.keys()]);
export const r265HeadCacheSize=()=>r265Heads.size;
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
 return extraFamilies.get(id)||r263Families.get(id)||r264Families.get(id)||r265Families.get(id)||null;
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
 if(r263Art[f])return drawR263(c,p,f,t,reduced);
 if(r264Art[f])return drawR264(c,p,f,t,reduced);
 if(r265Art[f])return drawR265(c,p,f,t,reduced);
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

function drawR263(c,p,f,t,reduced){
 const q=r263OrganPose(p,f,t,reduced),mat=material(p,f),pal=palettes[mat],ground=groundFamily(f),height=ground?(f==='thorn'?-19:-32):-48;
 if(ground){layer(c,'body:pad:green',rootBounds,g=>body(g,'sunpad',palettes.green));}
 else{c.save();c.scale(1,.83);layer(c,'body:stem:'+mat,rootBounds,g=>body(g,f,pal));c.restore();
  for(const d of [-1,1]){c.save();c.translate(d*5,-8);c.scale(d,1);c.rotate(-.37+(d===1?q.right:q.left));layer(c,'leaf:'+mat,leafBounds,g=>leaf(g,pal));c.restore();}}
 c.save();c.translate(q.headX,height+q.headY);c.rotate(q.tilt);c.scale(q.sx,q.sy);
 const color=f==='spore'&&mat==='green'?'violet':f==='barrel'?'gold':extraMaterial(p.id,f);
 layer(c,'head:'+p.id,headBounds,g=>{r263Art[f](g,palettes[color],p.id);fusionOrgan(g,p.id);},r263Heads,R263_MAX);
 if(q.hurt>0)oval(c,0,0,21,13,'#ff975521',null);c.restore();return true;
}

function drawR264(c,p,f,t,reduced){
 const q=r264OrganPose(p,f,t,reduced),mat=material(p,f),pal=palettes[mat],ground=r264Ground(f),height=f==='kelp'?-30:f==='burrow'?-22:f==='bastion'?-37:-48;
 if(ground){layer(c,'body:pad:green',rootBounds,g=>body(g,'sunpad',palettes.green));}
 else{c.save();c.scale(1,.83);layer(c,'body:stem:'+mat,rootBounds,g=>body(g,f,pal));c.restore();for(const d of [-1,1]){c.save();c.translate(d*5,-8);c.scale(d,1);c.rotate(-.37+(d===1?q.right:q.left));layer(c,'leaf:'+mat,leafBounds,g=>leaf(g,pal));c.restore();}}
 c.save();c.translate(q.headX,height+q.headY);c.rotate(q.tilt);c.scale(q.sx,q.sy);
 const color=f==='twin'?(p.id.includes('silver')?'silver':p.id.includes('doom')?'ash':'gold'):extraMaterial(p.id,f);
 layer(c,'head:'+p.id,headBounds,g=>{r264Art[f](g,palettes[color],p.id);fusionOrgan(g,p.id);},r264Heads,R264_MAX);
 if(q.hurt>0)oval(c,0,0,21,13,'#ff975521',null);c.restore();return true;
}

function drawR265(c,p,f,t,reduced){
 const q=legacyDetailPose(p,t,reduced),mat=material(p,f),pal=palettes[mat],ground=f==='armorThorn',height=ground?-23:-48;
 if(ground)layer(c,'body:pad:green',rootBounds,g=>body(g,'sunpad',palettes.green));
 else{c.save();c.scale(1,.83);layer(c,'body:stem:'+mat,rootBounds,g=>body(g,f,pal));c.restore();for(const d of [-1,1]){c.save();c.translate(d*5,-8);c.scale(d,1);c.rotate(-.37+(d===1?q.right:q.left));layer(c,'leaf:'+mat,leafBounds,g=>leaf(g,pal));c.restore();}}
 c.save();c.translate(q.headX*(ground?.2:1),height+q.headY*(ground?.3:1));c.rotate(q.tilt*(ground?.3:1));
 layer(c,'head:'+p.id,headBounds,g=>r265Art[f](g,pal,p.id),r265Heads,16);
 if(q.hurt>0)oval(c,0,0,21,13,'#ff975521',null);c.restore();return true;
}

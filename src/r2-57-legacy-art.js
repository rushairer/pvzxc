// R2-57: original secondary artwork exclusively for the old procedural
// fallback route. Existing dedicated or raster artwork takes precedence.
// Roots, upper organs and two independent leaves use reusable 3x layers.
const TAU=Math.PI*2,INK='#31483b',MAX=36;
const cache=new Map();
const palettes={
 green:['#e2f6ad','#82bd5a','#306e4c'],
 ice:['#e8fdff','#81ced9','#3d7899'],
 fire:['#ffed9e','#d57a42','#914336'],
 gold:['#fff3b1','#d2a04a','#886337'],
 violet:['#f0daf7','#aa79bd','#5a446c'],
 sea:['#d2f2d8','#6eafa4','#326b68']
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
const rootBounds=[112,76,56,67],headBounds=[116,108,58,54],leafBounds=[54,34,5,20];
// Bound memory independently of the number of plants or projectiles. Cache
// static parts, never time-varying full portraits.
function layer(c,key,bounds,paint){
 if(typeof document==='undefined'||typeof document.createElement!=='function'||typeof c.drawImage!=='function'){paint(c);return;}
 let cv=cache.get(key);const [w,h,x,y]=bounds;
 if(cv){cache.delete(key);cache.set(key,cv);}
 else{cv=document.createElement('canvas');cv.width=w*3;cv.height=h*3;const g=cv.getContext('2d');if(!g){paint(c);return;}g.scale(3,3);g.translate(x,y);paint(g);if(cache.size>=MAX)cache.delete(cache.keys().next().value);cache.set(key,cv);}
 c.drawImage(cv,-x,-y,w,h);
}
export const r257CacheSize=()=>cache.size;
export function isR257LegacyLayer(image){for(const layer of cache.values())if(layer===image)return true;return false;}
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
 return null;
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
 const mat=material(p,f),pal=palettes[mat],q=legacyDetailPose(p,t,reduced);
 const floating=f==='sea'||f==='sunpad',height=floating?-29:-58;
 layer(c,'body:'+(floating?'pad':'stem')+':'+mat,rootBounds,g=>body(g,f,pal));
 if(!floating){
  for(const d of [-1,1]){
   c.save();c.translate(d*5,-8);c.scale(d,1);c.rotate(d===1?-.37+q.right:-.37+q.left);
   layer(c,'leaf:'+mat,leafBounds,g=>leaf(g,pal));c.restore();
  }
 }
 c.save();c.translate(q.headX,height+q.headY);c.rotate(q.tilt);
 layer(c,'head:'+f+':'+mat,headBounds,g=>{
  if(f==='canopy')canopy(g,pal);else if(f==='reed')reed(g,pal);
  else if(f==='lamp')lamp(g,pal);else if(f==='magnet')magnet(g,pal);
  else if(f==='sunpad')sun(g);else mushroom(g,pal,f);
 });
 if(q.hurt>0)oval(c,0,0,f==='canopy'?26:18,15,'#ff975521',null);
 c.restore();return true;
}

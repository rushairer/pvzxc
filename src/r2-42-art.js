// Original XC fusion designs, shared by battle and card portraits.
const TAU=Math.PI*2;
function oval(c,x,y,rx,ry,fill,edge='#273f34',w=2,angle=0){
 c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}
}
function gradient(c,x,y,r,light,dark){const g=c.createRadialGradient(x-r*.32,y-r*.38,1,x,y,r);g.addColorStop(0,light);g.addColorStop(1,dark);return g;}
function leaf(c,x,y,rotation,size=1){
 c.save();c.translate(x,y);c.rotate(rotation);c.scale(size,size);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-28,-26,-45,-7);c.quadraticCurveTo(-31,13,0,0);c.fillStyle='#79b950';c.fill();c.strokeStyle='#355f35';c.lineWidth=2;c.stroke();c.beginPath();c.moveTo(-3,-1);c.lineTo(-35,-7);c.strokeStyle='#b9df81';c.stroke();c.restore();
}
function melon(c,x,y,size=1){
 c.save();c.translate(x,y);c.scale(size,size);
 oval(c,0,0,26,23,gradient(c,0,0,27,'#b8dd66','#3c8b45'),'#2c633c',2.5);
 for(const xx of [-15,0,15]){c.beginPath();c.moveTo(xx*.5,-21);c.bezierCurveTo(xx-8,-6,xx+9,8,xx*.5,21);c.strokeStyle='#22644a';c.lineWidth=4;c.stroke();}
 oval(c,-10,-12,5,3,'#edf4a2',null);c.restore();
}
function dart(c,scale=1){c.save();c.scale(scale,scale);c.beginPath();c.moveTo(-25,-15);c.quadraticCurveTo(-10,-20,4,-6);c.quadraticCurveTo(19,-24,31,-16);c.quadraticCurveTo(22,0,7,8);c.quadraticCurveTo(-5,19,-25,-15);c.fillStyle='#edaa60';c.fill();c.strokeStyle='#583e31';c.lineWidth=2;c.stroke();c.beginPath();c.moveTo(-19,-12);c.quadraticCurveTo(-3,2,5,3);c.quadraticCurveTo(19,-6,26,-14);c.strokeStyle='#ffe3a1';c.stroke();c.restore();}

// R2-47: original hand-shaped botanical silhouettes and layered materials.
// All coordinates remain in the shared portrait / battlefield cell space.
const THEMES={
 long:{light:'#dacef5',mid:'#9272cb',shade:'#514277',edge:'#44365f',gold:'#ffdb93',metal:'#a66a43'},
 melon:{light:'#d5ee83',mid:'#80be52',shade:'#29684d',edge:'#244f39',gold:'#f6db9a',metal:'#ac702b'},
 ultimate:{light:'#e2f8ad',mid:'#449c73',shade:'#1e594b',edge:'#193d37',gold:'#fff1a6',metal:'#96702d'}
};
function shape(c,fill,stroke,width,trace){
 c.beginPath();trace(c);c.closePath();c.fillStyle=fill;c.fill();
 if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke();}
}
function line(c,color,w,trace){c.beginPath();trace(c);c.lineWidth=w;c.strokeStyle=color;c.stroke();}
function detailLeaf(c,x,y,angle,size,ultimate=false){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size);
 shape(c,gradient(c,-22,-9,43,ultimate?'#d5ef9a':'#bade77',ultimate?'#287c57':'#468849'),'#305e3d',2.4,p=>{p.moveTo(3,1);p.bezierCurveTo(-12,-19,-33,-27,-49,-12);p.bezierCurveTo(-38,7,-16,14,3,1);});
 line(c,'#e2ed9b',1.9,p=>{p.moveTo(0,0);p.quadraticCurveTo(-26,-4,-45,-12);});
 for(let i=0;i<3;i++){const x=-13-i*10,y=-2-i*2;line(c,'#71a354',1.05,p=>{p.moveTo(x,y);p.lineTo(x-5,y-7);p.moveTo(x,y);p.lineTo(x-5,y+7);});}
 c.restore();
}
function rootAndStem(c,T,supreme=false){
 detailLeaf(c,-8,0,-.22,1.02,supreme);detailLeaf(c,7,0,Math.PI+.22,1.02,supreme);
 detailLeaf(c,-4,-9,.9,.57,supreme);detailLeaf(c,4,-7,2.35,.6,supreme);
 shape(c,gradient(c,-4,-24,38,'#cde4a1','#35694b'),'#28523e',2.7,p=>{p.moveTo(-19,-7);p.bezierCurveTo(-23,-20,-11,-33,-11,-49);p.quadraticCurveTo(-4,-57,10,-48);p.bezierCurveTo(7,-32,19,-17,15,-7);p.quadraticCurveTo(-2,5,-19,-7);});
 line(c,'#e9f8b7',2.2,p=>{p.moveTo(-10,-12);p.quadraticCurveTo(-12,-26,-5,-39);});
 oval(c,-13,-5,5,2,'#f1f6c088',null);
}
function fruitBody(c,x,y,rx,ry,T,supreme){
 c.save();c.translate(x,y);
 oval(c,0,0,rx,ry,gradient(c,-6,-8,Math.max(rx,ry)+5,T.light,T.shade),T.edge,2.8);
 c.save();c.beginPath();c.ellipse(0,0,rx-1,ry-1,0,0,TAU);c.clip();
 // Irregular tapering rind stripes, with soft inner rims rather than flat bands.
 for(let i=-2;i<=2;i++){
  const a=i*rx*.42;
  shape(c,supreme?'#1e6b57':'#397b3b',null,0,p=>{p.moveTo(a*.48,-ry-2);p.bezierCurveTo(a-7,-ry*.47,a+6,ry*.31,a*.55,ry+3);p.lineTo(a*.55+5,ry+3);p.bezierCurveTo(a+13,ry*.21,a+2,-ry*.52,a*.48+5,-ry-2);});
  line(c,supreme?'#9bce82':'#a5cf6b',1.3,p=>{p.moveTo(a*.48+5,-ry);p.bezierCurveTo(a+2,-ry*.52,a+12,ry*.25,a*.55+5,ry);});
 }
 oval(c,-rx*.43,-ry*.52,rx*.42,ry*.19,'#f0ffbb70',null,-.56);
 oval(c,-rx*.55,-ry*.63,rx*.15,ry*.06,'#ffffdfb0',null,-.47);
 c.restore();
 line(c,supreme?'#d2eaa4':'#b6dc75',1.5,p=>{p.moveTo(-rx*.82,ry*.46);p.quadraticCurveTo(-rx*.49,ry*.9,0,ry*.98);});
 c.restore();
}
function eye(c,x,y,rx,ry,T,attack){
 oval(c,x,y,rx,ry,gradient(c,x-2,y-2,ry+2,'#fffff3','#e7e8b8'),T.edge,2.0,-.11);
 oval(c,x+rx*.25+attack*.5,y+1,rx*.44,ry*.64,'#21382c',null);
 oval(c,x+rx*.12,y-ry*.22,rx*.16,ry*.17,'#fff',null);
 oval(c,x+rx*.43,y+ry*.24,rx*.07,ry*.1,'#d6edae',null);
}
function craftedDart(c,T,size=1,supreme=false){
 c.save();c.scale(size,size);
 const silhouette=p=>{p.moveTo(-31,-12);p.bezierCurveTo(-20,-18,-7,-11,3,-2);p.bezierCurveTo(15,-14,24,-23,34,-21);p.bezierCurveTo(32,-7,18,12,7,15);p.bezierCurveTo(-8,18,-22,3,-31,-12);};
 shape(c,gradient(c,2,-6,37,T.gold,T.metal),supreme?'#635124':'#684730',2.5,silhouette);
 shape(c,supreme?'#3c9570':'#8b694e',null,0,p=>{p.moveTo(-28,-11);p.quadraticCurveTo(-12,0,5,9);p.quadraticCurveTo(19,6,31,-19);p.quadraticCurveTo(24,3,7,14);p.quadraticCurveTo(-9,15,-28,-11);});
 line(c,'#fff1b5',2.3,p=>{p.moveTo(-23,-11);p.quadraticCurveTo(-8,-3,4,5);p.quadraticCurveTo(17,-4,29,-17);});
 oval(c,6,9,4.7,3.6,supreme?'#dcf8a4':'#d4a771','#674e32',1.0);
 c.restore();
}
function detailedLauncher(c,T,x,y,attack,supreme=false){
 c.save();c.translate(x+attack*4,y);c.rotate(-attack*.055);
 shape(c,gradient(c,10,-7,29,T.light,T.shade),T.edge,2.5,p=>{p.moveTo(-10,-14);p.bezierCurveTo(1,-15,12,-7,26,-9);p.quadraticCurveTo(36,0,27,13);p.bezierCurveTo(10,17,-3,12,-10,9);p.quadraticCurveTo(-16,-3,-10,-14);});
 line(c,'#ffffd4a3',1.9,p=>{p.moveTo(-7,-9);p.quadraticCurveTo(6,-5,21,-6);});
 oval(c,27,1,10.8,14.5,gradient(c,24,-5,16,T.light,T.mid),T.edge,2.4);
 oval(c,29,1,6.8,9.8,gradient(c,29,-2,11,T.edge,'#142b23'),null);
 oval(c,27,-3,2.2,3.1,'#f7fbb775',null);
 if(supreme){line(c,T.gold,2.3,p=>{p.moveTo(17,-9);p.quadraticCurveTo(12,1,17,12);});oval(c,4,6,4,3.1,T.gold,T.edge,1.1);}
 if(attack>0)oval(c,31,1,3.5*attack,5*attack,'#fff4b6c0',null);
 c.restore();
}
function longBoomerangPortrait(c,attack){
 const T=THEMES.long;rootAndStem(c,T);
 c.save();c.translate(-attack*2,-0.5);
 // Elongated mushroom crown, inset highlights and underside gills.
 shape(c,gradient(c,-12,-78,50,'#eadbff','#6b4d9a'),T.edge,2.8,p=>{p.moveTo(-45,-64);p.bezierCurveTo(-49,-91,-29,-102,-4,-99);p.bezierCurveTo(20,-100,35,-82,31,-61);p.bezierCurveTo(15,-55,-23,-55,-45,-64);});
 shape(c,gradient(c,-10,-62,42,'#f4dcfd','#8269ad'),T.edge,2.0,p=>{p.moveTo(-44,-65);p.bezierCurveTo(-26,-51,9,-53,31,-62);p.quadraticCurveTo(31,-53,19,-48);p.bezierCurveTo(-2,-42,-35,-48,-44,-65);});
 for(let i=0;i<8;i++){const x=-35+i*8;line(c,'#ad93d0',1.0,p=>{p.moveTo(x,-59);p.quadraticCurveTo(x+3,-54,x+5,-51);});}
 for(const [x,y,rx,ry] of [[-31,-79,8,4],[-13,-90,9,4],[7,-87,5,3],[18,-74,4,3]])oval(c,x,y,rx,ry,'#f9dbffb5',null,-.25);
 // The face is visible below the raised crown and left of the long firing tube.
 oval(c,-10,-47,26,23,gradient(c,-16,-49,31,'#eadaf5','#9178b5'),T.edge,2.6);
 eye(c,-19,-47,8.2,11,T,attack);eye(c,-2,-49,7,10,T,attack);
 line(c,'#5c496c',2,p=>{p.moveTo(-26,-58);p.quadraticCurveTo(-20,-62,-14,-59);p.moveTo(-8,-60);p.quadraticCurveTo(-1,-64,4,-61);});
 oval(c,-25,-33,5,2.8,'#e8abd2',null);
 detailedLauncher(c,T,8,-39,attack);
 c.save();c.translate(12+attack*4,-80);c.rotate(-.12-attack*.48);craftedDart(c,T,.75);c.restore();
 c.restore();
}
function melonBoomerangPortrait(c,attack,supreme){
 const T=supreme?THEMES.ultimate:THEMES.melon;rootAndStem(c,T,supreme);
 c.save();c.translate(-attack*1.7,0);
 if(supreme){
  detailLeaf(c,-25,-59,-.85,.63,true);detailLeaf(c,15,-61,2.2,.62,true);
  // Twin outward swept rind crests create a broader, recognizable ultimate silhouette.
  shape(c,gradient(c,-39,-76,34,'#e7f5af','#398d6a'),T.edge,2.3,p=>{p.moveTo(-24,-72);p.quadraticCurveTo(-33,-93,-51,-89);p.quadraticCurveTo(-40,-76,-44,-55);p.quadraticCurveTo(-33,-52,-24,-61);});
  shape(c,gradient(c,25,-79,28,'#e5eb9c','#27765e'),T.edge,2.3,p=>{p.moveTo(15,-72);p.quadraticCurveTo(26,-92,44,-87);p.quadraticCurveTo(33,-75,35,-57);p.quadraticCurveTo(24,-54,15,-61);});
  line(c,T.gold,2.1,p=>{p.moveTo(-47,-86);p.quadraticCurveTo(-35,-77,-36,-64);p.moveTo(41,-84);p.quadraticCurveTo(29,-76,29,-64);});
  shape(c,gradient(c,-11,-70,51,'#f4e6a0','#528454'),T.edge,2.3,p=>{p.moveTo(-43,-66);p.quadraticCurveTo(-45,-84,-24,-89);p.lineTo(-7,-80);p.lineTo(14,-94);p.quadraticCurveTo(38,-87,36,-60);p.lineTo(21,-32);p.quadraticCurveTo(-7,-19,-37,-39);});
 }
 fruitBody(c,-7,-60,supreme?34:33,supreme?36:34,T,supreme);
 if(supreme){
  // Pale rind plating frames the lower jaw; gold trim and seed-scale rivets.
  shape(c,gradient(c,-9,-28,36,'#e7ef8a','#37886a'),T.edge,2.2,p=>{p.moveTo(-38,-53);p.quadraticCurveTo(-30,-34,-18,-31);p.quadraticCurveTo(4,-21,21,-39);p.lineTo(15,-27);p.quadraticCurveTo(-13,-15,-34,-32);p.closePath();});
  line(c,T.gold,1.8,p=>{p.moveTo(-35,-44);p.quadraticCurveTo(-25,-27,-7,-25);});
  for(const [x,y] of [[-28,-37],[-16,-28]])oval(c,x,y,2.4,3.8,'#fff1ae','#537344',.9,.6);
 }else{
  line(c,'#d7e68d',2,p=>{p.moveTo(-29,-34);p.quadraticCurveTo(-14,-26,1,-31);});
 }
 eye(c,-20,-62,8.4,11.8,T,attack);eye(c,-2,-65,7.6,10.6,T,attack);
 line(c,T.edge,2.4,p=>{p.moveTo(-27,-75);p.quadraticCurveTo(-23,-79,-15,-75);p.moveTo(-9,-77);p.quadraticCurveTo(-3,-81,4,-78);});
 oval(c,-24,-46,5,2.8,supreme?'#e9f3a7':'#c6dc7b',null);
 detailedLauncher(c,T,8,-45,attack,supreme);
 // Rotate the held blade in the shooting pose without covering the eyes.
 c.save();c.translate(supreme?4:8,supreme?-91:-86);c.rotate(-.16-attack*.57);craftedDart(c,T,supreme?.86:.73,supreme);c.restore();
 if(supreme){
  oval(c,-3,-91,6,5.5,gradient(c,-4,-93,7,'#fffbbb','#79ac65'),'#5e723e',1.5);
  line(c,'#e9f7bc',1.4,p=>{p.moveTo(-7,-93);p.lineTo(-3,-96);});
 }else{
  c.save();c.translate(-20,-89);c.rotate(.25);detailLeaf(c,0,0,0,.37,false);c.restore();
 }
 c.restore();
}

// Identical vector artwork, shared at 4x resolution across every colony.
const COLONY_CAPS=Object.freeze([[-30,-16,.62,0],[30,-17,.66,1],[-18,-37,.78,1],[22,-38,.76,0],[0,-61,1.04,0],[-37,-2,.58,1],[35,0,.57,0],[-12,-1,.85,0],[13,0,.82,1]]);
function colonyMouth(c,attack){oval(c,11+attack*3,-5,6,4,'#7b5d9c','#504464',1.4);}
function colonyVectors(c,attack,includeMouth){
 oval(c,0,-3,40,11,gradient(c,0,-4,43,'#d6ef9b','#416b5d'),'#34574c');
 for(const [dx,dy,k,green] of COLONY_CAPS){
  c.save();c.translate(dx,dy);c.scale(k,k);
  oval(c,0,-13,9,18,gradient(c,-2,-16,21,'#f8edfb','#a49aab'),'#5a586c',1.6);
  oval(c,0,-30,23,16,gradient(c,-3,-34,24,green?'#d6f298':'#f6caff',green?'#4b9c79':'#8150a6'),'#4b5369',2);
  oval(c,-8,-35,5,3,green?'#f6ffd6':'#ffeaff',null);
  oval(c,7,-29,3,2,green?'#def3ac':'#e5a9f5',null);
  if(k>1){
   oval(c,-6,-13,3.7,5,'#fff6e5',null);oval(c,5,-13,3.7,5,'#fff6e5',null);
   oval(c,-4.8,-12.8,1.8,3,'#3f304e',null);oval(c,6.2,-12.8,1.8,3,'#3f304e',null);
   if(includeMouth)colonyMouth(c,attack);
  }
  c.restore();
 }
}
let colonyPortraitCache=null;
function colonyPortrait(c,attack){
 // Semi-transparent drag previews must retain original per-shape blending.
 const transform=c.getTransform?.(),oversized=transform&&Math.max(Math.hypot(transform.a,transform.b),Math.hypot(transform.c,transform.d))>4;
 if(typeof document==='undefined'||typeof c.drawImage!=='function'||c.globalAlpha!==1||c.globalCompositeOperation!=='source-over'||oversized){colonyVectors(c,attack,true);return;}
 if(!colonyPortraitCache){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=576;
  const g=canvas.getContext?.('2d');if(!g){colonyVectors(c,attack,true);return;}
  g.scale(4,4);g.translate(64,116);g.lineJoin='round';g.lineCap='round';
  colonyVectors(g,0,false);colonyPortraitCache=canvas;
 }
 // The only animated detail is the central mouth. Its area is entirely
 // above the later foreground mushrooms, so the original layer order and
 // continuous attack displacement are preserved. Bob/shadow remain vector.
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 c.drawImage(colonyPortraitCache,-64,-116,128,144);
 c.translate(0,-61);c.scale(1.04,1.04);colonyMouth(c,attack);c.restore();
}

export const R2_42_IDS=Object.freeze(['small-mushroom-colony','melon-dart','long-fume','ultimate-dart-emperor','long-boomerang-shooter','ultimate-melon-dart']);
export function drawR2_42Plant(c,p,time=0,reduced=false){
 if(!R2_42_IDS.includes(p?.id))return false;
 const bob=reduced?0:Math.sin((p.age||time)*2.5)*1.8,attack=Math.max(0,Math.min(1,(p.attackFx||0)/.24));
 c.save();c.lineJoin='round';c.lineCap='round';oval(c,0,5,38,9,'#304b3344',null);c.translate(0,bob);
 if(p.id==='small-mushroom-colony'){
  colonyPortrait(c,attack);
 }else if(p.id==='long-boomerang-shooter'){
  longBoomerangPortrait(c,attack);
 }else if(p.id==='ultimate-melon-dart'){
  melonBoomerangPortrait(c,attack,true);
 }else if(p.id==='ultimate-dart-emperor'){
  // Single root, five curved wind vanes, and one charged central emitter.
  leaf(c,-6,-2,-.22,1.02);leaf(c,7,-2,Math.PI+.12,1.02);
  oval(c,-3,-29,12,29,gradient(c,-4,-30,31,'#bfdc87','#367b5c'),'#325549',2.5);
  c.save();c.translate(-4,-64);c.rotate(-.14-attack*.08);
  for(let i=0;i<5;i++){
   c.save();c.rotate(i*TAU/5-.3);c.beginPath();c.moveTo(5,-9);c.bezierCurveTo(20,-13,28,-40,7,-53);c.bezierCurveTo(9,-32,-16,-25,-13,-4);c.closePath();c.fillStyle=gradient(c,4,-29,35,'#f8e9a4','#6dba67');c.fill();c.strokeStyle='#426e4d';c.lineWidth=2.3;c.stroke();c.beginPath();c.moveTo(-5,-6);c.quadraticCurveTo(14,-21,7,-44);c.strokeStyle='#eef7b5';c.lineWidth=2;c.stroke();c.restore();
  }
  c.restore();
  oval(c,7,-64,25,27,gradient(c,6,-65,29,'#dcefa5','#458d65'),'#244e40',2.5);
  oval(c,-1,-71,6,9,'#fff5d4');oval(c,1,-71,2.5,5,'#1e322e',null);
  oval(c,15,-74,5.5,8,'#fff5d4');oval(c,17,-74,2.4,4.8,'#1e322e',null);
  c.save();c.translate(16+attack*3,-55);oval(c,12,0,20,12,gradient(c,10,0,24,'#f6e9a4','#a99151'),'#476047',2.4);
  oval(c,29,0,8.5,13,gradient(c,28,0,14,'#dff6b5','#6cab65'),'#365846',2.2);
  oval(c,31,0,4.4,8,'#245443',null);if(attack>0)oval(c,33,0,5*attack,8*attack,'#f3ffc2',null);c.restore();
 }else if(p.id==='melon-dart'){
  melonBoomerangPortrait(c,attack,false);
 }else{
  oval(c,-9,-10,28,17,gradient(c,-8,-11,30,'#e5c8ff','#8274a9'),'#5c477b');
  oval(c,-8,-32,23,36,gradient(c,-8,-36,40,'#f0d9ff','#a27bc1'),'#624b83');
  oval(c,-14,-79,37,31,gradient(c,-15,-81,40,'#dfb2ff','#704d9e'),'#4b3b70');
  for(const [xx,yy] of [[-37,-86],[-12,-99],[7,-83]])oval(c,xx,yy,7,5,'#f2d9ff',null);
  c.save();c.translate(5+attack*4,-58);
  oval(c,16,0,30,16,gradient(c,15,0,31,'#d4b9f3','#8060a9'),'#594475');
  oval(c,40,0,13,17,gradient(c,39,0,17,'#c4a1e9','#65478f'),'#41315e');
  oval(c,43,0,7,10,'#322247',null);oval(c,43,-3,4,3,'#e9cbff88',null);c.restore();
  oval(c,-21,-57,8,10,'#fff6de');oval(c,-18,-57,3,5,'#352643',null);
 }
 if(p.sleeping&&p.id==='long-fume'){c.fillStyle='#e8e6ff';c.font='bold 19px sans-serif';c.fillText('Z',30,-105);}
 c.restore();return true;
}
// Fixed local-space artwork: render once at 3x, then keep the exact per-shot
// transform and rotation. Neither the bullet count nor simulation is changed.
const roundSprites=new Map();
const ROUND_SIZE=48,ROUND_DENSITY=3;
function roundArtwork(c,key){
 const supreme=key.endsWith('-ultimate');
 if(key.startsWith('melon-'))fruitBody(c,0,0,11,10,supreme?THEMES.ultimate:THEMES.melon,supreme);
 else{const T=supreme?THEMES.ultimate:key==='blade-long'?THEMES.long:THEMES.melon;craftedDart(c,T,.55,supreme);if(supreme)oval(c,6,9,3.5,3.5,'#b3f0a3','#428351',1);}
}
function cachedRound(c,key){
 if(typeof document==='undefined'||typeof c.drawImage!=='function'){roundArtwork(c,key);return;}
 let sprite=roundSprites.get(key);
 if(!sprite){
  sprite=document.createElement('canvas');sprite.width=sprite.height=ROUND_SIZE*ROUND_DENSITY;
  const g=sprite.getContext?.('2d');if(!g){roundArtwork(c,key);return;}
  g.scale(ROUND_DENSITY,ROUND_DENSITY);g.translate(ROUND_SIZE/2,ROUND_SIZE/2);roundArtwork(g,key);roundSprites.set(key,sprite);
 }
 c.drawImage(sprite,-ROUND_SIZE/2,-ROUND_SIZE/2,ROUND_SIZE,ROUND_SIZE);
}
// All scattered melons of one family have exactly the same animation angle
// during a frame. Redraw the original vector at 3x once per time value, then
// blit every fruit without per-shot save/translate/rotate/restore. The 32px
// logical crop keeps more than 3px of transparent padding around the art.
const MELON_FRAME_SIZE=32,melonFrames=new Map();
function drawMelonFrame(c,key,x,y,time){
 if(typeof document==='undefined'||typeof c.drawImage!=='function')return false;
 let frame=melonFrames.get(key);
 if(!frame){const sprite=document.createElement('canvas');sprite.width=sprite.height=MELON_FRAME_SIZE*ROUND_DENSITY;
  const g=sprite.getContext?.('2d');if(!g)return false;frame={sprite,g,time:NaN};melonFrames.set(key,frame);}
 if(frame.time!==time){const g=frame.g,half=MELON_FRAME_SIZE*ROUND_DENSITY/2;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,frame.sprite.width,frame.sprite.height);
  g.setTransform(ROUND_DENSITY,0,0,ROUND_DENSITY,half,half);g.save();g.rotate(time*7);roundArtwork(g,key);g.restore();frame.time=time;
 }
 c.drawImage(frame.sprite,x-MELON_FRAME_SIZE/2,y-MELON_FRAME_SIZE/2,MELON_FRAME_SIZE,MELON_FRAME_SIZE);return true;
}
export function drawR2_42Round(c,b,time=0){
 if(!['melon-dart','long-boomerang-shooter','ultimate-melon-dart'].includes(b.artPlantId)||!b.boomerang&&!b.melonDartRound)return false;
 if(!b.boomerang&&drawMelonFrame(c,b.artPlantId==='ultimate-melon-dart'?'melon-ultimate':'melon-normal',b.x,b.y,time))return true;
 c.save();c.translate(b.x,b.y);
 if(b.boomerang){c.rotate(time*17*(b.boomerangReturn?-1:1));if(b.longBoomerang)c.scale(1.35,1.05);cachedRound(c,b.ultimateMelonDart?'blade-ultimate':b.longBoomerang?'blade-long':'blade-melon');}
 else{c.rotate(time*7);cachedRound(c,b.artPlantId==='ultimate-melon-dart'?'melon-ultimate':'melon-normal');}
 c.restore();return true;
}

export function drawUltimateDartWave(c,b,B,time=0,reduced=false){
 if(!b.ultimateDartWave)return false;
 const top=B.y+b.waveFirstRow*B.ch+5,bottom=B.y+(b.waveLastRow+1)*B.ch-5,height=bottom-top,mid=(top+bottom)/2;
 c.save();c.translate(b.x,mid);c.lineCap='round';c.lineJoin='round';
 c.globalAlpha=.22;c.fillStyle='#a6e79a';c.fillRect(-26,-height/2,52,height);
 c.globalAlpha=.8;
 for(const [dx,w,color] of [[-15,3,'#6bbf76'],[0,6,'#e0ffad'],[15,3,'#b4ef82']]){
  c.beginPath();c.moveTo(dx,-height/2);for(let k=1;k<=12;k++){const y=-height/2+k*height/12,swirl=reduced?0:Math.sin(time*3.4+k*.8)*5;c.lineTo(dx+swirl,y);}c.strokeStyle=color;c.lineWidth=w;c.stroke();
 }
 for(let r=b.waveFirstRow;r<=b.waveLastRow;r++){const dy=B.y+(r+.5)*B.ch-mid;oval(c,0,dy,15,5,'#f6ffd0',null);c.beginPath();c.moveTo(-22,dy+14);c.quadraticCurveTo(9,dy-16,20,dy+3);c.strokeStyle='#b9f2ae';c.lineWidth=2;c.stroke();}
 c.restore();return true;
}

import {lobberArmPose,sunflowerPartsPose,basePlantPartsPose} from './animation.js';
// Original vector redraws of three documented Fusion silhouettes.
// Reference images are used for visual comparison only, not embedded or traced.
const TAU=Math.PI*2;
export const REFERENCE_FUSION_IDS=Object.freeze(['solar-pea','pea-nut','twin-sun','melon-kernel','corn-taco','repeater','split-pea','gatling-pea','cherry-nut','pea-chomper','solar-nut','cherry-shooter','pea-mine','potato-nut']);
const outline='#354325';
function ellipse(c,x,y,rx,ry,fill,stroke=outline,width=2.4,angle=0){
 c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=fill;c.fill();
 if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
}
function radial(c,x,y,r,a,b,d){
 const g=c.createRadialGradient(x-r*.3,y-r*.35,1,x,y,r);
 g.addColorStop(0,a);g.addColorStop(.68,b);g.addColorStop(1,d);return g;
}
function line(c,points,color,width=2){
 c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);
 c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();
}
function stem(c,x,y){
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(x*.65,-23,x,y);
 c.strokeStyle='#2c602a';c.lineWidth=9;c.lineCap='round';c.stroke();
 c.strokeStyle='#76ad3d';c.lineWidth=4;c.stroke();
}
function leaf(c,x,y,side){
 c.save();c.translate(x,y);c.scale(side,1);
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(10,-23,36,-27,43,-8);
 c.bezierCurveTo(40,7,17,12,0,0);c.closePath();
 c.fillStyle=radial(c,19,-8,32,'#b4e86a','#62b838','#32832c');c.fill();
 c.strokeStyle='#285629';c.lineWidth=2.4;c.stroke();
 line(c,[[3,0],[20,-6],[34,-10]],'#387b2f',1.8);c.restore();
}
function roots(c){leaf(c,0,-4,-1);leaf(c,0,-3,1);}
function flower(c,x,y,size){
 c.save();c.translate(x,y);c.scale(size,size);
 for(let i=0;i<12;i++){
  const a=i*TAU/12;
  ellipse(c,Math.cos(a)*24,Math.sin(a)*24,7,12,'#f9cb3f','#835326',1.8,a-Math.PI/2);
 }
 ellipse(c,0,0,22,21,radial(c,0,0,25,'#e4ad60','#b87832','#8c5427'),'#734525',2);
 for(const ex of [-8,8]){
  ellipse(c,ex,-3,2.6,5,'#332a20',null);
  ellipse(c,ex-1,-5,1,1.6,'#fff2ca',null);
 }
 c.beginPath();c.moveTo(-10,7);c.quadraticCurveTo(0,16,11,6);
 c.strokeStyle='#6d4328';c.lineWidth=2.2;c.stroke();c.restore();
}
function muzzle(c,x,y,rx,ry,light,base,dark){
 ellipse(c,x,y,rx,ry,radial(c,x,y,ry*1.2,light,base,dark),'#57441e',2.4);
 ellipse(c,x+1,y,rx*.55,ry*.74,'#48371f','#8b6528',1.3);
 ellipse(c,x-2,y-ry*.64,rx*.33,2,'#fff0af',null);
}
function solarHead(c,x,y,attack){
 c.save();c.translate(x-attack*3,y);c.scale(1+attack*.055,1-attack*.035);
 // The gold cannon is a distinct organ, not a green pea sprite over a sunflower.
 c.beginPath();c.moveTo(-25,-7);c.bezierCurveTo(-32,-32,4,-40,25,-15);
 c.quadraticCurveTo(31,-13,37,-19);c.lineTo(39,15);
 c.quadraticCurveTo(28,9,24,16);c.bezierCurveTo(4,32,-27,22,-25,-7);c.closePath();
 c.fillStyle=radial(c,0,-4,42,'#fff49a','#eacb35','#a88a19');c.fill();
 c.strokeStyle='#62521e';c.lineWidth=2.5;c.stroke();
 ellipse(c,-10,-16,9,4,'#fff6bd',null,0,-.4);
 ellipse(c,7,-9,3.5,5.6,'#3a3921',null);
 ellipse(c,19,-13,2.8,4.5,'#3a3921',null);
 ellipse(c,6,-11,1.2,1.7,'#fff9dc',null);
 muzzle(c,39,0,9,19,'#fff5a0','#e2ad28','#9d721a');c.restore();
}
function solarPea(c,p,bob){
 // The reference chart shows ONE pea-shaped head surrounded by yellow
 // petals, not a sunflower next to a second separate pea head.
 const attack=Math.max(0,Math.min(1,(p.attackFx||0)/.24));
 stem(c,0,-62+bob);roots(c);
 c.save();c.translate(-5-attack*4,-65+bob);
 for(let i=0;i<12;i++){const a=i*TAU/12;ellipse(c,Math.cos(a)*29,Math.sin(a)*29,7,12,'#f8d13e','#8d6228',1.7,a-Math.PI/2);}
 ellipse(c,0,0,30,29,radial(c,-5,-3,35,'#e6f68b','#a5ce3e','#598a2b'),'#416025',2.5);
 ellipse(c,23,2,18,17,radial(c,20,0,25,'#d9f578','#94c53a','#56842d'),'#416025',2.2);
 ellipse(c,39,1,9,18,'#769e32','#375721',2.4);ellipse(c,40,1,4.7,12,'#344d23',null);
 ellipse(c,1,-9,3.4,5.3,'#263e21',null);ellipse(c,14,-8,3,4.8,'#263e21',null);
 ellipse(c,-12,-13,10,4,'#f2fbc377',null,0,-.4);c.restore();
}
function twinSun(c,p,bob){
 const a=sunflowerPartsPose(p),b=sunflowerPartsPose({...p,age:(p.age||0)+.55});
 stem(c,-23+a.stem,-58+bob);stem(c,21+b.stem,-81-bob*.35);roots(c);
 c.save();c.translate(-23+a.stem,-59+bob);c.rotate(a.head);flower(c,0,0,.82*a.petals);c.restore();
 c.save();c.translate(21+b.stem,-82-bob*.35);c.rotate(b.head);flower(c,0,0,.91*b.petals);c.restore();
}
function nutShooter(c,p,bob){
 // One shell with an integrated tan nozzle, no extra green pea head.
 const recoil=Math.max(0,Math.min(1,(p.attackFx||0)/.24));
 c.save();
 const g=radial(c,-2,-49,67,'#f8e29e','#c69b52','#8a5c2d');
 c.beginPath();c.moveTo(-40,-13);c.bezierCurveTo(-47,-44,-37,-89,-15,-104);
 c.bezierCurveTo(10,-120,31,-94,37,-71);c.bezierCurveTo(48,-39,37,-7,18,0);
 c.bezierCurveTo(-4,8,-30,4,-40,-13);c.closePath();
 c.fillStyle=g;c.fill();c.strokeStyle='#61452b';c.lineWidth=3;c.stroke();
 c.beginPath();c.moveTo(-18,-100);c.bezierCurveTo(-40,-65,-30,-24,-19,-3);
 c.strokeStyle='#906132';c.lineWidth=3;c.stroke();
 for(const [x,y] of [[-26,-60],[-22,-32],[-10,-17],[7,-43],[16,-13],[1,-96]]){
  c.beginPath();c.moveTo(x-5,y-3);c.quadraticCurveTo(x,y+4,x+5,y-1);
  c.strokeStyle='#a6793e';c.lineWidth=1.8;c.stroke();
 }
 // Neck and rim share the walnut material instead of a detached pea.
 c.beginPath();c.moveTo(18,-91);c.quadraticCurveTo(30,-87,43,-94);
 c.lineTo(45,-56);c.quadraticCurveTo(32,-66,20,-67);c.closePath();
 c.fillStyle=radial(c,28,-80,30,'#f7d991','#cc9b50','#96632c');c.fill();
 c.strokeStyle='#6b492a';c.lineWidth=2;c.stroke();
 ellipse(c,-6,-80,7.5,10,'#fff3cf','#8d653a',1.8,-.2);
 ellipse(c,10,-87,6,8,'#fff3cf','#8d653a',1.6,-.2);
 ellipse(c,-3,-80,2.4,4,'#342e24',null);
 ellipse(c,12,-87,2.1,3.5,'#342e24',null);
 c.save();c.translate(45-recoil*4,-75);c.scale(1+recoil*.08,1-recoil*.12);
 muzzle(c,0,0,10,20,'#ffe6a4','#ce9a50','#8b5e32');c.restore();
 // The walnut shooter is a shell with a nozzle, not a leaf-topped pea.
 const ratio=Number.isFinite(p.hp)&&p.maxHp>0?p.hp/p.maxHp:1;
 if(ratio<2/3)line(c,[[-26,-97],[-20,-80],[-28,-68],[-16,-55]],'#78502b',2.5);
 if(ratio<1/3)line(c,[[18,-5],[9,-20],[19,-32],[8,-43],[15,-60]],'#68452a',3);
 c.restore();
}
function cornMelon(c,p,bob){
 roots(c);
 c.save();c.translate(0,bob);
 // Long curved rear stalk and spoon swing separately from the low round head.
 const arm=lobberArmPose(p);
 c.save();c.translate(-17,-13);c.rotate(arm.angle);
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-9,-31,-17,-53);
 c.strokeStyle='#31592a';c.lineWidth=10;c.lineCap='round';c.stroke();
 c.strokeStyle='#87b944';c.lineWidth=5;c.stroke();
 ellipse(c,-20,-57,13,30,radial(c,-20,-57,32,'#fff2a1','#f5c83b','#b98221'),'#88651f',2.3,-.27);
 for(let j=0;j<7;j++)for(let i=-1;i<=1;i++)
  ellipse(c,-20+i*6+(j-3)*1.2,-76+j*6,3.5,4.2,(i+j)%3===0?'#fff0a0':'#efbb35','#a77c28',.6);
 leaf(c,-18,-28,-1);c.restore();
 // Single fused golden melon head, with corn texture and stern expression.
 ellipse(c,12,-31,34,29,radial(c,12,-31,39,'#fff3a1','#eec53f','#ac8225'),'#6c6425',2.6);
 for(let j=0;j<4;j++)for(let i=-2;i<=2;i++){
  const x=12+i*10,y=-48+j*9;
  if(i*i/6+(j-1.5)**2/3>1.1)continue;
  ellipse(c,x,y,5.1,4.7,(i+j)%2?'#fbd95c':'#f1bc36','#be922b',.9);
 }
 leaf(c,22,-4,1);leaf(c,-12,-4,-1);
 ellipse(c,8,-29,7,9,'#fff7d0','#775d26',1.4);
 ellipse(c,25,-30,6,8,'#fff7d0','#775d26',1.4);
 ellipse(c,10,-28,2.8,4.6,'#3a3320',null);
 ellipse(c,26,-29,2.6,4.3,'#3a3320',null);
 line(c,[[1,-40],[14,-34]],'#776025',3);
 line(c,[[20,-35],[32,-41]],'#776025',3);
 line(c,[[10,-13],[17,-16],[24,-13]],'#735321',2.4);
 c.restore();
}
// The Seed.1113 card shows a compact green cabbage head with yellow interior,
// curved stalk and a yellow payload at its rear. Independent original redraw.
function cornTaco(c,p,bob){
 roots(c);
 c.save();c.translate(0,bob);
 const arm=lobberArmPose(p);
 // Rear catapult arm is articulated separately from the body.
 c.save();c.translate(-7,-11);c.rotate(arm.angle);
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-12,-24,-6,-49,-32,-58);
 c.strokeStyle='#2b612d';c.lineWidth=8;c.lineCap='round';c.stroke();
 c.strokeStyle='#91bf41';c.lineWidth=3;c.stroke();
 ellipse(c,-35,-60,17,7,'#548833','#2d622a',2,-.2);
 if(arm.loaded){
  ellipse(c,-35,-69,15,11,radial(c,-35,-70,19,'#fff2a0','#e9c638','#ac7922'),'#8c6d20',2,-.2);
  for(let i=-1;i<=1;i++)ellipse(c,-35+i*7,-70,4,6,'#f8d951','#b48b2b',.7);
 }
 c.restore();
 // Broad rounded cabbage leaves envelop a single textured corn-colored face.
 ellipse(c,12,-27,34,32,radial(c,12,-27,43,'#b5df58','#68a832','#286d2a'),'#325b29',2.6);
 ellipse(c,13,-32,23,23,radial(c,13,-32,31,'#fff2a0','#e8bc37','#b18124'),'#777125',2);
 for(let j=0;j<3;j++)for(let i=-1;i<=1;i++)ellipse(c,12+i*9,-46+j*8,4.6,4.1,'#ffdf60','#b58c2b',.7);
 c.beginPath();c.moveTo(-21,-41);c.bezierCurveTo(-35,-16,-13,9,14,2);c.bezierCurveTo(38,7,51,-10,44,-36);c.bezierCurveTo(30,-18,13,-5,0,-16);c.bezierCurveTo(-13,-24,-13,-34,-21,-41);c.closePath();
 c.fillStyle=radial(c,9,-12,41,'#b8e15c','#64a73a','#33762c');c.fill();c.strokeStyle='#355e27';c.lineWidth=2.4;c.stroke();
 line(c,[[-19,-26],[-12,-10],[6,-1]],'#427c2e',2);
 line(c,[[41,-24],[29,-9],[17,-1]],'#427c2e',2);
 ellipse(c,7,-29,5.4,7.2,'#fff6c5','#735a23',1.1);
 ellipse(c,21,-30,5,7,'#fff6c5','#735a23',1.1);
 ellipse(c,9,-29,2.3,3.8,'#38301e',null);
 ellipse(c,23,-30,2.1,3.6,'#38301e',null);
 line(c,[[10,-18],[15,-20],[21,-18]],'#6e5424',2);
 c.restore();
}
// Independent original vectors, not a pile of source-plant portraits.
function peaFamily(c,p,bob){
 const attack=Math.max(0,Math.min(1,(p.attackFx||0)/.24));
 const split=p.id==='split-pea',gatling=p.id==='gatling-pea';
 stem(c,2,-53+bob);roots(c);
 function head(x,y,side,size){
  c.save();c.translate(x-side*attack*7,y);c.scale(side*size*(1+attack*.065),size*(1-attack*.05));
  ellipse(c,-6,-2,27,27,radial(c,-6,-2,32,'#dcf594','#8fca3b','#4d862b'),'#325529',2.6);
  ellipse(c,20,1,15,16,radial(c,20,1,20,'#d2ef78','#80b739','#4c8128'),'#325529',2);
  ellipse(c,32,1,7,17,'#4b802b','#2f5426',2);
  ellipse(c,33,1,3.5,12,'#244b20',null);
  for(const ex of [-3,10]){ellipse(c,ex,-9,3.4,5.5,'#283923',null);ellipse(c,ex-1,-11,1.2,1.8,'#fff8d1',null);}
  if(gatling){
   c.beginPath();c.moveTo(-33,-8);c.quadraticCurveTo(-30,-36,0,-33);c.quadraticCurveTo(24,-33,25,-14);c.lineTo(-31,-7);c.closePath();c.fillStyle='#557447';c.fill();c.strokeStyle='#304e2c';c.lineWidth=2.8;c.stroke();
   for(let k=0;k<4;k++){
    const by=-15+k*10,dx=(k===Math.floor(attack*4)%4?attack*5:0);
    ellipse(c,24-dx,by,18,5.1,'#547849','#304c2e',1.8);
    ellipse(c,41-dx,by,5,5.6,'#283e26','#304c2e',1.3);
   }
  }else if(!split){leaf(c,-21,-18,-1);leaf(c,-24,-7,-1);}
  c.restore();
 }
 if(split){head(-20,-53+bob,-1,.76);head(19,-65+bob,1,.82);}
 else head(0,-65+bob,1,gatling?.96:1);
}
// Original cherry-coated shell and independent leaf/face motion. The timing
// is an authored approximation, not measured original animation frames.
function cherryNut(c,p,time){
 const t=p.age??time,damage=1-(p.hp??4000)/(p.maxHp||4000);
 c.save();
 c.beginPath();c.moveTo(-43,-15);c.bezierCurveTo(-54,-54,-34,-108,-8,-116);
 c.bezierCurveTo(30,-125,47,-86,44,-42);c.bezierCurveTo(44,-9,23,4,-5,4);
 c.bezierCurveTo(-24,4,-37,-3,-43,-15);c.closePath();
 c.fillStyle=radial(c,-12,-81,83,'#ffb2a0','#ce4342','#79232d');c.fill();c.strokeStyle='#682b31';c.lineWidth=3;c.stroke();
 ellipse(c,-22,-84,9,17,'#ffc7a4',null,0,-.35);
 c.beginPath();c.moveTo(-1,-116);c.quadraticCurveTo(-14,-93,-13,-69);c.strokeStyle='#a12d35';c.lineWidth=2.5;c.stroke();
 c.save();c.translate(0,-112);c.rotate(Math.sin(t*2.1)*.12);
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-4,-20,15,-32);c.strokeStyle='#6a5032';c.lineWidth=5;c.stroke();leaf(c,2,-19,1);c.restore();
 const blink=t%5.3>5.12;
 for(const [x,y] of [[-15,-67],[15,-69]]){
  ellipse(c,x,y,8,blink?1.5:11,'#fff3c8','#713139',1.5);
  if(!blink){ellipse(c,x+2,y,3.2,5,'#39292d',null);ellipse(c,x+1,y-2,1.2,1.5,'#fff',null);}
 }
 c.beginPath();c.moveTo(-8,-43);c.quadraticCurveTo(2,-36,13,-45);c.strokeStyle='#6d3030';c.lineWidth=2.5;c.stroke();
 if(damage>.33)line(c,[[-43,-34],[-28,-40],[-33,-54],[-20,-57]],'#722735',3);
 if(damage>.66)line(c,[[36,-83],[23,-79],[31,-64],[19,-55],[25,-37]],'#722735',3);
 c.restore();
}
// Authored articulated mouth and fixed root; not extracted original frames.
function peaChomper(c,p,time){
 const t=p.age??time,chewing=p.digestTimer>0,attack=Math.min(1,(p.attackFx||0)/.24);
 const gape=chewing?(.12+.12*Math.sin(t*12)+attack*.32):.22+attack*.58;
 stem(c,0,-55);leaf(c,0,0,-1);leaf(c,0,0,1);
 c.save();c.translate(0,-59);c.rotate(Math.sin(t*2)*.05);
 ellipse(c,-11,-7,34,32,radial(c,-13,-12,42,'#c5ec76','#78b846','#315e35'),'#35512c',2.8);
 ellipse(c,11,5,30,19+gape*9,'#293a27','#354b2e',2.8);
 c.save();c.translate(-9,1);c.rotate(-gape);
 ellipse(c,19,-14,29,15,radial(c,19,-17,33,'#cce989','#84b84d','#487633'),'#354b2e',2.5);
 for(let i=0;i<4;i++){c.beginPath();c.moveTo(7+i*10,-6);c.lineTo(12+i*10,4);c.lineTo(16+i*10,-6);c.closePath();c.fillStyle='#fff4c9';c.fill();}
 c.restore();c.save();c.translate(-9,8);c.rotate(gape*.7);ellipse(c,19,12,28,13,'#689e44','#354b2e',2.5);
 for(let i=0;i<4;i++){c.beginPath();c.moveTo(8+i*10,7);c.lineTo(12+i*10,-2);c.lineTo(16+i*10,7);c.closePath();c.fillStyle='#fff4c9';c.fill();}c.restore();
 ellipse(c,-20,-18,5,7,'#203b27',null);ellipse(c,-21,-20,1.5,2,'#fff',null);leaf(c,-34,-2,-1);c.restore();
}
// Early-adventure originals with integrated organs, not material sprites.
function earlyFusion(c,p,bob){
 const recoil=Math.max(0,Math.min(1,(p.attackFx||0)/.24));
 if(p.id==='solar-nut'||p.id==='potato-nut'){
  const solar=p.id==='solar-nut';
  if(solar)for(let i=0;i<14;i++){const a=i*TAU/14;ellipse(c,Math.cos(a)*33,-47+Math.sin(a)*39,8,14,'#f2c540','#92652a',1.6,a-Math.PI/2);}
  else{ellipse(c,0,-6,46,15,'#8e6640','#5a462b',2);ellipse(c,-25,-12,18,9,'#b38d5c','#715536',1.4);}
  ellipse(c,0,-48,34,45,radial(c,-6,-53,49,solar?'#fff3a3':'#e8bd7e',solar?'#e4bc42':'#b98e51','#93632b'),'#795022',2.8);
  for(const x of [-11,11]){ellipse(c,x,-57,7,9,'#fff5dd','#8e6334',1.4);ellipse(c,x+2,-56,2.7,4,'#443727',null);}
  c.beginPath();c.moveTo(-8,-35);c.quadraticCurveTo(0,-31,8,-37);c.strokeStyle='#78502c';c.lineWidth=2;c.stroke();
  for(let i=0;i<7;i++)ellipse(c,-23+i*7,-20+(i%3)*3,2,1.5,'#90602d88',null);
  if(!solar){ellipse(c,0,-95,5,8,'#aab1ab','#6a7167',1.8);ellipse(c,0,-102,8,5,'#dfdfc2','#867451',1.6);}
 }else if(p.id==='cherry-shooter'){
  roots(c);stem(c,2,-58+bob);c.save();c.translate(-recoil*5,-63+bob);c.scale(1+recoil*.09,1-recoil*.06);
  ellipse(c,-11,0,30,30,radial(c,-14,-6,37,'#ffb491','#d9413d','#8d262d'),'#762c32',2.7);
  ellipse(c,14,1,24,20,radial(c,9,-5,30,'#ef8876','#d84139','#972d32'),'#762c32',2.4);
  muzzle(c,35,2,10,19,'#f3a288','#ce4c42','#8d2930');
  ellipse(c,-8,-10,4,6,'#fff6d6','#7f382d',1.2);ellipse(c,-6,-9,2,3,'#392c24',null);
  line(c,[[-17,-26],[-24,-41],[-9,-39]],'#45702b',3);leaf(c,-24,-39,-1);
  c.restore();
 }else{
  ellipse(c,0,-8,43,17,'#866240','#61482c',2);
  ellipse(c,0,-20,34,20,radial(c,-9,-20,40,'#efce8f','#c49a5e','#926a3b'),'#76512c',2.5);
  for(const [x,y] of [[-21,-12],[-6,-11],[15,-21],[22,-11]])ellipse(c,x,y,3,2,'#9b7548',null);
  stem(c,1,-33);c.save();c.translate(-recoil*4,-39+bob);
  ellipse(c,-8,0,20,18,radial(c,-10,-4,23,'#dfff95','#8abf41','#48792b'),'#355522',2.3);
  ellipse(c,15,1,15,12,'#8fbd42','#345724',2);ellipse(c,27,1,6,13,'#4e812c','#294c22',2);ellipse(c,28,1,3,8,'#244522',null);
  ellipse(c,-10,-6,3,4,'#283d20',null);c.restore();
 }
}
export function drawReferenceFusion(c,p,time=0){
 if(!REFERENCE_FUSION_IDS.includes(p?.id))return false;
 const bob=Math.sin((p.age??time)*2.2)*1.6;
 c.save();
 if(p.id==='solar-pea')solarPea(c,p,bob);
 else if(p.id==='pea-nut')nutShooter(c,p,bob);
 else if(p.id==='cherry-nut')cherryNut(c,p,time);
 else if(p.id==='pea-chomper')peaChomper(c,p,time);
 else if(p.id==='melon-kernel')cornMelon(c,p,bob);
 else if(p.id==='corn-taco')cornTaco(c,p,bob);
 else if(['repeater','split-pea','gatling-pea'].includes(p.id))peaFamily(c,p,bob);
 else if(p.id==='twin-sun')twinSun(c,p,bob);
 else earlyFusion(c,p,bob);
 c.restore();return true;
}

// Separate base-plant path: native vectors, fixed roots, independently posed organs.
export function drawArticulatedBase(c,p,time=0,reducedMotion=false){
 if(!['pea','sun'].includes(p?.id))return false;
 const pose=basePlantPartsPose(p,time,reducedMotion);
 const sun=p.id==='sun',height=sun?-61:-62;
 c.save();
 stem(c,pose.stemX,height);
 for(const [side,angle] of [[-1,pose.leafLeft],[1,pose.leafRight]]){
  c.save();c.translate(0,-3);c.rotate(angle);leaf(c,0,0,side);c.restore();
 }
 c.save();c.translate(pose.stemX+pose.headX,height);c.rotate(pose.headAngle);c.scale(pose.headScaleX,pose.headScaleY);
 if(sun){flower(c,0,0,pose.petalScale);}
 else{
  // Round head and hollow nozzle are distinct from the anchored stem.
  ellipse(c,-10,-3,29,29,radial(c,-12,-8,37,'#d6f495','#83c23c','#437b2a'),'#315429',2.7);
  ellipse(c,17,2,19,17,radial(c,17,0,24,'#d8f18a','#8dc244','#50812c'),'#325529',2.4);
  ellipse(c,33,2,8,17*pose.muzzleScale,'#54852d','#2c5223',2.4);
  ellipse(c,35,2,4,12*pose.muzzleScale,'#28491e',null);
  ellipse(c,-15,-12,4,6,'#253c24',null);ellipse(c,-16,-14,1.5,2,'#fff9d6',null);
  ellipse(c,1,-13,3.5,5.8,'#253c24',null);ellipse(c,0,-15,1.3,1.8,'#fff9d6',null);
  leaf(c,-32,-12,-1);
 }
 c.restore();c.restore();return true;
}

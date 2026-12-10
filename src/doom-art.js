// Original layered rendering, reference-inspired; no copied game artwork.
// Reference silhouette: dark cracked helmet, charcoal pea head, red eyes,
// and a compact four-barrel muzzle. Idle and recoil keyframes are provisional.
const TAU=Math.PI*2;
const clamp=(v)=>Math.max(0,Math.min(1,v));
function ellipse(c,x,y,rx,ry,color,edge=null,w=1.6,angle=0){
 c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=color;c.fill();
 if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}
}
function path(c,pts,color,w=1.8){c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function gradient(c,x,y,r,colors){const g=c.createRadialGradient(x-r*.35,y-r*.45,1,x,y,r);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function leaf(c,side){
 c.save();c.scale(side,1);
 c.beginPath();c.moveTo(-3,-7);c.bezierCurveTo(15,-23,37,-18,47,-3);c.bezierCurveTo(32,-6,33,8,21,6);c.quadraticCurveTo(9,5,-3,-7);c.closePath();
 c.fillStyle=gradient(c,21,-7,28,['#aca6a8','#656165','#37343a']);c.fill();c.strokeStyle='#302b30';c.lineWidth=2.7;c.stroke();path(c,[[1,-6],[16,-6],[29,-4]],'#4d484e',1.8);c.restore();
}
function base(c){
 path(c,[[0,-4],[-2,-24],[-6,-47]],'#392f36',13);
 path(c,[[-3,-6],[-5,-26],[-9,-47]],'#8e858a',4);
 leaf(c,-1);leaf(c,1);
 ellipse(c,0,-5,8,5,'#575055','#332d34',1.4);
}
function head(c){
 // Rounded dark face, not a star and not a green pea underneath a purple hat.
 ellipse(c,-9,-55,34,30,gradient(c,-9,-55,40,['#878184','#555256','#333036']),'#29262b',2.6);
 ellipse(c,16,-53,19,19,gradient(c,14,-53,24,['#777076','#4d454a','#302b30']),'#2c262b',2.2);
 // Military helmet, cracked into three broad ceramic plates.
 c.beginPath();c.moveTo(-48,-55);c.bezierCurveTo(-56,-82,-42,-113,-12,-117);c.bezierCurveTo(14,-122,39,-104,38,-83);c.quadraticCurveTo(45,-73,35,-66);c.quadraticCurveTo(11,-66,-4,-60);c.quadraticCurveTo(-31,-48,-48,-55);c.closePath();
 c.fillStyle=gradient(c,-10,-91,52,['#8a8587','#4a474b','#28262b']);c.fill();c.strokeStyle='#29262a';c.lineWidth=3;c.stroke();
 path(c,[[-46,-77],[-25,-83],[-16,-102],[-5,-115]],'#302b31',2.5);
 path(c,[[-25,-83],[-9,-75],[5,-83],[14,-78],[36,-84]],'#302b31',2.5);
 path(c,[[-8,-75],[-2,-91],[12,-99],[28,-96]],'#6e6267',1.2);
 path(c,[[-47,-58],[-27,-62],[-6,-67],[17,-69],[34,-71]],'#8d7778',2);
 ellipse(c,-28,-94,12,6,'#d4c5c12e',null,0,-.55);
 // Two inset red eyes, with thick black eyelids.
 for(const [x,y] of [[-18,-54],[-1,-58]]){
  ellipse(c,x,y,6.8,9,'#211e22',null,0,-.19);
  ellipse(c,x+1,y+1,3.4,4.8,'#a83435','#602c30',1);
  ellipse(c,x+1,y-1,1.5,2,'#ff9691');
 }
 path(c,[[-26,-65],[-16,-62]],'#2a2227',3);
 path(c,[[-8,-66],[4,-64]],'#2a2227',3);
 ellipse(c,-16,-39,3,2,'#262126');
 // Strap follows the lower cheek instead of floating near the head.
 path(c,[[-34,-59],[-25,-32],[-9,-26]],'#29262b',7);
 c.save();c.translate(-23,-38);c.rotate(-.28);c.fillStyle='#b8afb1';c.fillRect(-5,-5,10,10);c.fillStyle='#343036';c.fillRect(-2.5,-2.5,5,5);c.restore();
}
function barrel(c){
 // Four tubes in a 2x2 cluster, viewed from the right. Fixed rear receiver.
 ellipse(c,10,-53,16,23,gradient(c,10,-53,25,['#9a8c8c','#65565b','#302a30']),'#2c272d',2.6);
 for(const [x,y] of [[17,-62],[23,-62],[17,-45],[23,-45]]){
  c.beginPath();c.moveTo(x-4,y-7);c.lineTo(x+30,y-6);c.lineTo(x+30,y+6);c.lineTo(x-4,y+7);c.closePath();
  c.fillStyle=gradient(c,x+8,y,30,['#8b7b7f','#57484e','#302b30']);c.fill();c.strokeStyle='#29242a';c.lineWidth=1.7;c.stroke();
  path(c,[[x,y-4],[x+26,y-3]],'#a78b8b',1.15);
  ellipse(c,x+30,y,5.7,7,'#65535a','#2a2429',1.8);
  ellipse(c,x+31,y,3.2,4.5,'#251c23','#793a3f',.8);
 }
}
const layers=new Map();
function paintLayer(c,name,draw){
 // Cache static high-resolution layers, then transform only the moving organ.
 // In non-browser model tests the same drawing is rendered directly.
 if(typeof HTMLCanvasElement==='undefined'||typeof document==='undefined'||typeof c.drawImage!=='function'){draw(c);return;}
 let cached=layers.get(name);
 if(!cached){
  cached=document.createElement('canvas');cached.width=288;cached.height=288;
  const g=cached.getContext('2d');if(!g){draw(c);return;}g.scale(2,2);g.translate(72,130);draw(g);layers.set(name,cached);
 }
 c.drawImage(cached,-72,-130,144,144);
}
export function doomGatlingPose(p={},time=0,reduced=false){
 const t=Number.isFinite(p.age)?p.age:time;
 const attack=clamp((p.attackFx||0)/.36);
 const elapsed=(1-attack)*.36;
 const barrelIndex=Math.min(3,Math.floor(elapsed/.09));
 const kick=attack>0?Math.max(0,1-(elapsed% .09)/.055):0;
 return {headX:reduced?0:Math.sin(t*2.1)*1.7,headY:reduced?0:Math.sin(t*2.1+.6)*1.2,barrelIndex,kick:reduced?0:kick};
}
export function drawDoomGatling(c,p,time=0,reduced=false){
 if(p?.id!=='doom-gatling')return false;
 const pose=doomGatlingPose(p,time,reduced);
 c.save();paintLayer(c,'base',base);
 c.translate(pose.headX,pose.headY);
 paintLayer(c,'head',head);
 c.translate(-pose.kick*5,0);paintLayer(c,'barrel',barrel);
 c.restore();return true;
}
export function drawDoomShell(c,p){
 const large=p.visualKind==='doom-large',r=large?15:8.5;
 c.save();c.translate(p.x,p.y);c.scale(1.24,1);
 ellipse(c,0,0,r,r*.83,gradient(c,0,0,r+2,['#918285','#51454e','#29242c']),'#2b242a',1.8);
 path(c,[[-r*.5,-r*.62],[-r*.18,-r*.14],[-r*.34,r*.18],[r*.28,r*.55]],'#a34d50',large?2:1);
 ellipse(c,-r*.31,-r*.35,r*.27,r*.13,'#dac6c675');
 c.restore();
}

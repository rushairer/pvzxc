// Original five-headed pea plant, with one shared root and five joined stems.
// Independent vector art: the existing threepeater and its approved raster remain unchanged.
const TAU=Math.PI*2;
function oval(c,x,y,rx,ry,fill,edge=null,w=1.8,a=0){c.beginPath();c.ellipse(x,y,rx,ry,a,0,TAU);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function shade(c,x,y,r,colors){const g=c.createRadialGradient(x-r*.28,y-r*.35,1,x,y,r);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function rootLeaf(c,d){c.save();c.scale(d,1);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(15,-26,38,-24,45,-8);c.bezierCurveTo(36,9,12,9,0,0);c.closePath();c.fillStyle=shade(c,22,-7,31,['#b9df70','#6eae40','#346d29']);c.fill();c.strokeStyle='#315b27';c.lineWidth=2;c.stroke();c.beginPath();c.moveTo(3,-1);c.quadraticCurveTo(20,-7,38,-10);c.strokeStyle='#b8d979';c.lineWidth=1.5;c.stroke();c.restore();}
function head(c,x,y,s,attack){
 c.save();c.translate(x-attack*2,y);c.scale(s*(1+attack*.045),s*(1-attack*.025));
 oval(c,-6,0,23,23,shade(c,-8,-4,31,['#cfe88a','#8bc84b','#4c8b30']),'#395b28',2.5);
 // A connected neck and hollow, right-facing pea nozzle.
 oval(c,13,2,17,15,shade(c,11,-1,23,['#b9df69','#79b743','#4d8b31']),'#395b28',2.1);
 oval(c,27,2,7.6,13,'#76ac40','#3b632b',2);
 oval(c,27,2,4.5,9,'#30472a');
 oval(c,-11,-7,3.7,5.8,'#263724');oval(c,-12,-9,1.4,1.9,'#f3ffda');
 oval(c,-9,-16,7,3,'#d7efa7',null,0,-.35);
 c.restore();
}
export function drawFivepeater(c,p,t=0,reduced=false){
 if(p?.id!=='fivepeater')return false;
 const a=reduced?0:Math.max(0,Math.min(1,(p.attackFx||0)/.24)),bob=reduced?0:Math.sin((p.age??t)*2.4)*1.6;
 const heads=[[-34,-43+bob,.59],[-23,-70+bob,.67],[0,-99+bob,.78],[19,-70+bob,.67],[32,-43+bob,.59]];
 c.save();oval(c,0,4,39,9,'#385c2977');
 // All five heads connect to one body. Draw the forked stems before the heads.
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-2,-32,0,-99+bob);c.lineCap='round';c.strokeStyle='#345d2b';c.lineWidth=10;c.stroke();c.strokeStyle='#7fb648';c.lineWidth=4.5;c.stroke();
 for(const [i,[x,y]] of heads.entries()){if(i===2)continue;c.beginPath();c.moveTo(0,i===0||i===4?-21:-38);c.quadraticCurveTo(x*.65,-33+bob,x,y);c.strokeStyle='#345d2b';c.lineWidth=7;c.stroke();c.strokeStyle='#86bd52';c.lineWidth=3;c.stroke();}
 rootLeaf(c,-1);rootLeaf(c,1);
 for(const i of [0,4,1,3,2])head(c,...heads[i],a);
 if(p.sleeping){c.fillStyle='#d9f8ff';c.font='bold 19px system-ui';c.fillText('Z',35,-103);}
 c.restore();return true;
}

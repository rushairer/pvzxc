// R104 original art pass: only five explicit plant identities. Combat data and
// previous artwork modules remain untouched. Local bounded, 2x pose cache.
export const R104_IDS=Object.freeze(['fivepeater','ice-fivepeater','cherry-fivepeater','fivepeater-gatling','cherry-emperor-spike']);
const IDS=new Set(R104_IDS),TAU=Math.PI*2,W=136,H=162,S=2,X=68,Y=147;
const cache=new Map(),CACHE_LIMIT=40;
const clamp=v=>Math.max(0,Math.min(1,Number(v)||0));
export const R104_HEADS=Object.freeze([[-33,-40,.61],[-24,-75,.68],[1,-105,.83],[25,-73,.66],[34,-39,.60]].map(Object.freeze));
const palettes={
 fivepeater:{edge:'#28552c',dark:'#356f35',mid:'#76ad42',light:'#d5ec91',glint:'#f3fbc2',stem:['#c3e581','#6fa73e','#376d30'],rim:'#8cb951',hole:'#233c28'},
 'ice-fivepeater':{edge:'#275b78',dark:'#317f9f',mid:'#77c6e2',light:'#d9f9ff',glint:'#f5feff',stem:['#ccf1ee','#77b8c5','#39778d'],rim:'#93d9e9',hole:'#173d58'},
 'cherry-fivepeater':{edge:'#782936',dark:'#a62b42',mid:'#e45450',light:'#ffb29a',glint:'#ffe5c2',stem:['#d2e48a','#7aa444','#345e2f'],rim:'#ec8170',hole:'#551c32'},
 'fivepeater-gatling':{edge:'#284e31',dark:'#326b36',mid:'#80b74b',light:'#d2e991',glint:'#f3fac5',stem:['#c9de78','#6c9b41','#325a30'],rim:'#758a66',hole:'#23352a'}
};
function radial(c,x,y,r,colors){const g=c.createRadialGradient(x-r*.26,y-r*.28,0,x,y,r);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function linear(c,x,y,x2,y2,colors){const g=c.createLinearGradient(x,y,x2,y2);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function shape(c,fn,fill,edge=null,w=1.7){c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.stroke();}}
function oval(c,x,y,rx,ry,fill,edge=null,w=1.5,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}}
function stroke(c,fn,color,w=1.5){c.beginPath();fn(c);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function line(c,pts,color,w=1.5){stroke(c,q=>{q.moveTo(...pts[0]);for(const p of pts.slice(1))q.lineTo(...p);},color,w);}
function leaf(c,x,y,angle,size,colors,edge){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size);
 shape(c,q=>{q.moveTo(0,0);q.bezierCurveTo(8,-18,27,-26,47,-14);q.bezierCurveTo(45,-2,24,13,0,0);},radial(c,24,-6,35,colors),edge,2);
 stroke(c,q=>{q.moveTo(2,0);q.quadraticCurveTo(24,-8,43,-13);},colors[0],1.6);
 for(const u of [13,24,33])stroke(c,q=>{q.moveTo(u,-u*.28);q.quadraticCurveTo(u+2,-u*.28-4,u+2,-u*.28-8);},colors[1],1);
 c.restore();
}
function stalk(c,points,p,w){const draw=q=>{q.moveTo(...points[0]);q.bezierCurveTo(...points[1],...points[2],...points[3]);};stroke(c,draw,p.stem[2],w+2.5);stroke(c,draw,linear(c,-18,-60,20,-60,[p.stem[2],p.stem[1],p.stem[0],p.stem[1]]),w);stroke(c,draw,p.stem[0],Math.max(1.2,w*.19));}
function crystal(c,x,y,size,rot,p){c.save();c.translate(x,y);c.rotate(rot);c.scale(size,size);shape(c,q=>{q.moveTo(-6,5);q.lineTo(-7,-8);q.lineTo(0,-23);q.lineTo(8,-9);q.lineTo(8,4);},linear(c,-7,-13,9,0,['#e8fcff','#8bd8ed','#428bad']),p.edge,1.15);line(c,[[0,-21],[0,-3],[7,4]],'#e4fcff',1);c.restore();}
function cherry(c,x,y,size){c.save();c.translate(x,y);c.scale(size,size);stroke(c,q=>{q.moveTo(-7,-1);q.quadraticCurveTo(-6,-18,5,-23);q.quadraticCurveTo(17,-21,16,-5);},'#476b32',2.3);leaf(c,4,-22,-.65,.31,['#d3e68c','#89ad42','#497339'],'#375c2e');for(const [xx,yy,r] of [[-7,0,8],[12,1,9]]){oval(c,xx,yy,r,r*.93,radial(c,xx-1,yy-2,r+3,['#ffcab0','#ed504e','#91293d']),'#79283a',1.3);oval(c,xx-3,yy-3,2.7,1.65,'#ffdfc0',null,0,-.35);}c.restore();}
function muzzle(c,p,a){
 // Hollow rim with inner occlusion; stays part of the continuous head silhouette.
 oval(c,31,1,9.1,14.8,linear(c,26,-15,37,14,[p.light,p.rim,p.dark]),p.edge,1.9);
 oval(c,32,1,5.8,10.1,radial(c,30,-3,12,[p.hole,p.hole,p.edge]),p.edge,1.1);
 stroke(c,q=>{q.moveTo(27,-9);q.quadraticCurveTo(31,-13,35,-9);},p.glint,1.6);
 if(a>.65){oval(c,37,1,3.8,5.5,p.light,null);line(c,[[38,1],[43,1]],p.glint,1.5);}
}
function gatling(c,p,a){
 shape(c,q=>{q.moveTo(-23,-17);q.quadraticCurveTo(-27,-32,-9,-35);q.quadraticCurveTo(8,-39,16,-23);q.lineTo(14,-16);q.quadraticCurveTo(-3,-23,-23,-17);},linear(c,-20,-37,15,-16,['#b2c585','#738d52','#3d5a40']),'#2a4734',2);
 shape(c,q=>{q.moveTo(-23,-19);q.lineTo(18,-23);q.lineTo(22,-16);q.lineTo(-21,-12);},linear(c,0,-23,0,-12,['#c7d5a1','#6a805a','#405b43']),'#2e4d35',1.3);
 oval(c,-12,-24,3.4,3.4,'#dce4bd','#415d40',1);
 for(const yy of [-8,8])shape(c,q=>{q.moveTo(11,yy-6);q.lineTo(31,yy-6);q.quadraticCurveTo(38,yy,31,yy+6);q.lineTo(11,yy+6);},linear(c,11,yy-6,11,yy+6,['#c2cf9f','#82946c','#435a47']),p.edge,1.5);
 oval(c,32,1,12.3,18,linear(c,24,-17,40,17,['#d0d9b2','#839771','#415b47']),p.edge,2.1);
 const barrel=[[-4,-7],[4,-7],[-4,8],[4,8]];
 barrel.forEach(([dx,yy],i)=>{oval(c,32+dx,yy,3.45,4.5,'#334538','#bfcca8',.9);oval(c,32+dx,yy,2.05,2.8,a>.66&&i===Math.min(3,Math.floor((1-a)*12))?'#f4e0a3':'#192c23');});
}
function peaHead(c,x,y,size,id,p,a){
 c.save();c.translate(x-a*2.7,y+a*.9);c.scale(size*(1+a*.045),size*(1-a*.035));
 const ice=id==='ice-fivepeater',red=id==='cherry-fivepeater',gun=id==='fivepeater-gatling';
 // Integrated cheek and muzzle outline instead of overlapping circular parts.
 leaf(c,-21,6,2.83,.44,p.stem,p.edge);
 shape(c,q=>{q.moveTo(-29,-2);q.bezierCurveTo(-31,-24,-11,-30,4,-23);q.bezierCurveTo(11,-20,14,-11,20,-11);q.quadraticCurveTo(34,-13,36,1);q.quadraticCurveTo(35,14,20,15);q.bezierCurveTo(10,25,-16,28,-27,12);q.quadraticCurveTo(-30,6,-29,-2);},radial(c,-6,-2,40,[p.glint,p.light,p.mid,p.dark]),p.edge,2.45);
 shape(c,q=>{q.moveTo(-24,10);q.quadraticCurveTo(-5,25,18,13);q.quadraticCurveTo(12,24,-4,25);q.quadraticCurveTo(-20,24,-24,10);},p.dark,null);
 oval(c,-15,-17,9,3.5,p.glint,null,0,-.5);
 oval(c,-11,-8,5.1,7.4,'#f7f9da',p.edge,1);
 oval(c,-9.9,-7.7,3.5,5.9,'#1c3428');oval(c,-11,-10,1.4,1.8,'#fffcef');
 oval(c,2,-10,3.2,5.2,'#264230');oval(c,1.5,-12,1.05,1.45,p.glint);
 stroke(c,q=>{q.moveTo(-19,-18);q.quadraticCurveTo(-13,-21,-8,-17);},p.dark,1.8);
 oval(c,-15,5,4.7,2.8,p.light,null,0,-.1);
 if(ice){crystal(c,-24,-19,.64,-.43,p);crystal(c,-8,-25,.82,.06,p);crystal(c,7,-21,.55,.35,p);line(c,[[1,15],[7,10],[13,13]],'#c2f2f8',1.2);}
 if(red){cherry(c,2,-24,.77);oval(c,-12,8,4,2.6,'#ef9a85');}
 if(gun)gatling(c,p,a);else muzzle(c,p,a);
 c.restore();
}
export function r104Pose(p={},t=0,reduced=false){
 const sleeping=!!p.sleeping,attack=reduced||sleeping?0:Math.round(clamp((p.attackFx||0)/.24)*3)/3;
 const phase=reduced||sleeping||attack>0?0:Math.round(Math.sin((p.age??t)*2.4)*2)/2;
 const charge=p.id==='cherry-emperor-spike'?Math.min(3,Math.floor(clamp((p.spikeChargeTotal||0)/1000)*4)):0;
 return {attack,phase,charge,sleeping};
}
function five(c,id,pose){
 const p=palettes[id],bob=pose.phase*1.75,a=pose.attack;
 oval(c,0,5,45,8,'#26482d48');oval(c,0,5,32,5,'#253f2d25');
 leaf(c,-5,-4,3.03,.98,p.stem,p.stem[2]);leaf(c,4,-3,-.2,.91,p.stem,p.stem[2]);
 const heads=R104_HEADS.map(([x,y,s],i)=>[x+(i===2?0:pose.phase*.9),y+bob*(i===2?1:.8),s]);
 stalk(c,[[0,1],[-6,-32],[3,-69],[heads[2][0],heads[2][1]+10]],p,9.2);
 for(const i of [0,4,1,3]){const [x,y]=heads[i];const start=i===0||i===4?-19:-45;stalk(c,[[0,start],[x*.45,start-4],[x*.66,y+17],[x,y+10]],p,6.8);}
 leaf(c,0,-14,2.55,.63,p.stem,p.stem[2]);leaf(c,0,-17,-.65,.67,p.stem,p.stem[2]);
 for(const i of [0,4,1,3,2])peaHead(c,...heads[i],id,p,a);
 leaf(c,-1,-1,2.77,.70,p.stem,p.stem[2]);leaf(c,1,0,.05,.72,p.stem,p.stem[2]);
}
function spike(c,pose){
 const a=pose.attack,charge=pose.charge,edge='#6f263b',red=['#ffb09a','#dd4e51','#87283c'],gold=['#fff2a7','#e7b445','#946028'];
 oval(c,0,5,51,8,'#284a2a55');
 leaf(c,-12,-3,3.03,.85,['#bce07a','#649b43','#3b6a37'],'#2f5634');leaf(c,11,-3,-.15,.85,['#bce07a','#649b43','#3b6a37'],'#2f5634');
 shape(c,q=>{q.moveTo(-51,1);q.bezierCurveTo(-48,-19,-33,-25,-19,-28);q.quadraticCurveTo(0,-35,19,-28);q.bezierCurveTo(36,-27,49,-16,52,1);q.quadraticCurveTo(0,11,-51,1);},linear(c,0,-29,0,8,['#e98971','#b63b48','#76263d']),edge,2.5);
 // Tall dorsal row and shorter foreground row create real depth.
 for(let i=0;i<7;i++){const x=-39+i*13,hh=34+(i%2)*8+a*4;shape(c,q=>{q.moveTo(x-9,-11);q.quadraticCurveTo(x-5,-28,x+2,-hh);q.quadraticCurveTo(x+7,-24,x+10,-11);},linear(c,x-7,-28,x+7,-12,red),edge,1.7);line(c,[[x+2,-hh+4],[x-2,-18]],'#ffc2a4',1.4);}
 shape(c,q=>{q.moveTo(-38,-5);q.bezierCurveTo(-29,-25,-15,-33,0,-33);q.bezierCurveTo(18,-33,32,-24,38,-5);q.quadraticCurveTo(0,6,-38,-5);},radial(c,-10,-20,46,['#ffba9b','#ed6a5e','#b83d4a','#7f2a3e']),edge,2);
 for(const [x,y] of [[-15,-17],[14,-17]]){oval(c,x,y,7,9,'#fff3d2',edge,1.3);oval(c,x+2,y+.5,3.7,5.4,'#3a2632');oval(c,x+1,y-2,1.35,1.9,'#fffbe7');}
 line(c,[[-23,-26],[-13,-23]],edge,2.8);line(c,[[7,-23],[20,-27]],edge,2.8);
 stroke(c,q=>{q.moveTo(-8,-6);q.quadraticCurveTo(0,-3,9,-7);},edge,2);
 // Gold crown and cherry gemstone are retained; charge only changes their sheen.
 shape(c,q=>{q.moveTo(-19,-30);q.lineTo(-24,-55);q.lineTo(-10,-47);q.lineTo(0,-65);q.lineTo(10,-47);q.lineTo(24,-55);q.lineTo(19,-30);q.quadraticCurveTo(0,-25,-19,-30);},linear(c,-14,-59,16,-29,gold),'#895c29',2.2);
 shape(c,q=>{q.moveTo(-7,-44);q.lineTo(0,-52);q.lineTo(7,-44);q.lineTo(0,-36);},radial(c,0,-46,12,charge>=2?['#fff5ce','#ff937c','#c63a44']:['#ffb79e','#da4d50','#802a40']),'#7f303e',1.2);
 for(let i=0;i<3;i++)oval(c,-10+i*10,-32,2.6,1.9,i<charge?'#fff2ae':'#ac792f','#8e642b',.7);
 for(const x of [-34,-24,24,34]){shape(c,q=>{q.moveTo(x-8,0);q.lineTo(x,-19-a*3);q.lineTo(x+8,0);},linear(c,x-7,-13,x+8,1,red),edge,1.45);}
 if(a>.66){for(const x of [-30,30])line(c,[[x,-25],[x+(x<0?-8:8),-32]],'#ffd59e',2);}
}
function direct(c,id,pose){if(id==='cherry-emperor-spike')spike(c,pose);else five(c,id,pose);}
function sprite(id,pose){
 if(typeof document==='undefined'||typeof document.createElement!=='function')return null;
 const key=id+':'+pose.attack+':'+pose.phase+':'+pose.charge;
 if(cache.has(key)){const v=cache.get(key);cache.delete(key);cache.set(key,v);return v;}
 const canvas=document.createElement('canvas');canvas.width=W*S;canvas.height=H*S;const g=canvas.getContext('2d');if(!g)return null;
 g.scale(S,S);g.translate(X,Y);direct(g,id,pose);
 if(cache.size>=CACHE_LIMIT)cache.delete(cache.keys().next().value);cache.set(key,canvas);return canvas;
}
export const r104CacheSize=()=>cache.size;
export function drawR104Plant(c,p,t=0,reduced=false){
 if(!IDS.has(p?.id))return false;
 const pose=r104Pose(p,t,reduced);c.save();const img=sprite(p.id,pose);
 if(img){c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(img,-X,-Y,W,H);}else direct(c,p.id,pose);
 if(pose.sleeping){c.fillStyle='#e6fbff';c.font='bold 19px system-ui';c.fillText('Z',36,p.id==='cherry-emperor-spike'?-65:-105);}
 c.restore();return true;
}

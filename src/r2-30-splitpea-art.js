// R2-30: a single, readable Fusion-style Split Pea silhouette.
// The two heads are separate articulated organs: the forward muzzle aims right,
// the rear muzzle aims left. No PvZ2 sprite is used for this Fusion plant.
const TAU=Math.PI*2;
const clamp=n=>Math.max(0,Math.min(1,n||0));
function oval(c,x,y,rx,ry,fill,edge='#3b4a32',w=2,angle=0){
 c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=fill;c.fill();
 if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}
}
function curve(c,points,color,width=2){
 c.beginPath();c.moveTo(points[0][0],points[0][1]);
 for(let i=1;i<points.length;i++)c.quadraticCurveTo(points[i][0],points[i][1],points[i+1]?.[0]??points[i][0],points[i+1]?.[1]??points[i][1]);
 c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();
}
function leaf(c,x,y,angle,scale=1){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-7,-19,-29,-21,-39,-7);c.bezierCurveTo(-28,10,-10,13,0,0);c.closePath();
 const g=c.createLinearGradient(-30,-12,0,7);g.addColorStop(0,'#c5ed70');g.addColorStop(.58,'#72b744');g.addColorStop(1,'#326d35');
 c.fillStyle=g;c.fill();c.strokeStyle='#315d30';c.lineWidth=2.3;c.stroke();
 curve(c,[[0,0],[-15,-8],[-31,-9]],'#d7f28a',1.6);c.restore();
}
function head(c,dir,x,y,angle,recoil,phase,ice=false){
 c.save();c.translate(x,y);c.rotate(angle+dir*recoil*.055);c.scale(1+recoil*.06,1-recoil*.035);
 const g=c.createLinearGradient(-24,-17,25,15);
 g.addColorStop(0,ice?'#c7f4f8':'#b7e86b');g.addColorStop(.52,ice?'#72c6d5':'#69b849');g.addColorStop(1,ice?'#347e9e':'#34733b');
 // Pea head and cheek.
 oval(c,0,0,24,20,g,'#355b35',2.5,-dir*.08);
 // Long muzzle points in the actual firing direction.
 c.beginPath();c.moveTo(dir*9,-12);c.quadraticCurveTo(dir*27,-17,dir*34,-5);
 c.quadraticCurveTo(dir*39,7,dir*27,13);c.quadraticCurveTo(dir*14,17,dir*8,9);c.closePath();
 const m=c.createLinearGradient(0,-15,0,15);m.addColorStop(0,ice?'#c9f6fa':'#c6ed79');m.addColorStop(1,ice?'#4c9eb9':'#4c963e');
 c.fillStyle=m;c.fill();c.strokeStyle='#355b35';c.lineWidth=2.2;c.stroke();
 oval(c,dir*31,-1,5.4,7,ice?'#245d78':'#285d35','#25452e',1.5);
 // One eye per side of the head; asymmetric gaze makes the rear head read backwards.
 oval(c,-dir*4,-8,5.1,6.4,'#fff6d9','#51452f',1.2);
 oval(c,-dir*3,-7,2.2,3.2,'#272b24',null,0);
 oval(c,-dir*4.2,-9.3,1.1,1.4,'#ffffff',null,0);
 curve(c,[[-dir*13,5],[-dir*5,9],[dir*3,6]],'#35502d',1.5);
 // Crown leaf and two small collar leaves articulate with the head.
 leaf(c,-dir*2,-17,-.55*dir,.42);
 if(ice){
  for(const [dx,dy,h,a] of [[-14,-20,12,-.7],[2,-22,16,.1],[17,-16,11,.65]]){
   c.save();c.translate(dx,dy);c.rotate(a);
   c.beginPath();c.moveTo(-3,0);c.lineTo(-2,-h*.65);c.lineTo(0,-h);c.lineTo(4,-h*.4);c.lineTo(3,0);c.closePath();
   c.fillStyle='#a7f2ff';c.fill();c.strokeStyle='#397f9d';c.lineWidth=1.2;c.stroke();c.restore();
  }
 }
 c.restore();
}
export const R2_30_SPLIT_IDS=Object.freeze(['splitpea-base','split-pea']);
export const isR2_30SplitPea=id=>R2_30_SPLIT_IDS.includes(id);
export function drawR2_30SplitPea(c,p,time=0,reduced=false){
 if(!isR2_30SplitPea(p?.id))return false;
 const t=Number.isFinite(p.age)?p.age:time,phase=t*2.25;
 const idle=reduced?0:Math.sin(phase),sway=reduced?0:Math.sin(phase+.7)*.045;
 const recoil=clamp((p.attackFx||0)/.24);
 const hurt=clamp((p.hurtFx||0)/.26);
 c.save();c.lineCap='round';c.lineJoin='round';
 oval(c,0,5,34,7,'#243c3655',null,0);
 // One shared stalk forks into two independent necks.
 curve(c,[[0,2],[-2,-21],[-5,-48]],'#356f35',13);
 curve(c,[[0,1],[0,-20],[2,-45]],'#80bc4c',6);
 curve(c,[[-4,-36],[-17,-52],[-27,-58]],'#326c35',7);
 curve(c,[[1,-35],[17,-53],[26,-59]],'#326c35',7);
 leaf(c,-18,-24,-2.55+idle*.035,.85);
 leaf(c,18,-25,-.52-idle*.035,.88);
 leaf(c,-3,-12,-2.95-idle*.025,.62);
 // Rear head points left; front head points right. Each recoils in its own direction.
 head(c,-1,-23+idle*1.2,-61+Math.sin(phase+.4)*1.2,-sway,recoil*.85,phase);
 head(c,1,24-idle*1.1,-69+Math.sin(phase)*1.4,sway,recoil,phase);
 if(hurt&&!reduced){
  c.globalAlpha=.25*hurt;oval(c,0,-44,36,27,'#fff8dc',null,0);
 }
 c.restore();return true;
}

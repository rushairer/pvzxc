// R2-119 暗影家族专属矢量美术：五株植物、召唤物、光波、射线与冷却条。
// 所有绘制只读取植物/战场数据，不修改战斗状态；仅使用兼容测试桩的 Canvas API。
import {BEAM_MOONFLOWER,SUPER_MOONFLOWER,SUMMONER_MOONFLOWER,NIGHTCAP,SHADOW_SQUASH,R2_119_IDS,SHADOW_FAMILY_IDS,shadowStateExempt} from './r2-119-shadow-family.js';

const T=Math.PI*2;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const P={
  beam:['#f4d9ff','#a56ae8','#5a2f9b','#2a1650'],
  super:['#fff0ff','#e18cff','#8a3fd0','#3d1a68'],
  summoner:['#ffe6fb','#c07be6','#6b3aa5','#281345'],
  nightcap:['#dff7ff','#7f9de0','#3a3f86','#191b45'],
  squash:['#f2c8ff','#a75bd1','#5e2a8a','#2a123f']
};
const LEAF=['#c8b0ef','#6d5aa5','#3d356e','#26224a'];

function grad(c,x,y,r,p){
  const g=c.createRadialGradient(x-r*.3,y-r*.38,1,x,y,r);
  g.addColorStop(0,p[0]);g.addColorStop(.5,p[1]);g.addColorStop(1,p[2]);
  return g;
}
function shape(c,cmd,fill,edge=null,w=2.2){
  c.beginPath();
  for(const [op,...a] of cmd){
    if(op==='M')c.moveTo(...a);
    else if(op==='L')c.lineTo(...a);
    else if(op==='C')c.bezierCurveTo(...a);
    else if(op==='Q')c.quadraticCurveTo(...a);
    else if(op==='Z')c.closePath();
  }
  if(fill){c.fillStyle=fill;c.fill();}
  if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke();}
}
function ell(c,x,y,rx,ry,fill,edge=null,w=2,rot=0){
  c.beginPath();c.ellipse(x,y,rx,ry,rot,0,T);
  if(fill){c.fillStyle=fill;c.fill();}
  if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}
}
function line(c,pts,color,w=2,cap='round'){
  c.beginPath();
  pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));
  c.strokeStyle=color;c.lineWidth=w;c.lineCap=cap;c.lineJoin='round';c.stroke();
}
function glow(c,x,y,r,inner,outer){
  const g=c.createRadialGradient(x,y,1,x,y,r);
  g.addColorStop(0,inner);g.addColorStop(1,outer);
  ell(c,x,y,r,r,g);
}
function leaf(c,x,y,a,len=30,w=11,p=LEAF){
  c.save();c.translate(x,y);c.rotate(a);
  shape(c,[['M',-4,1],['C',len*.2,-w,len*.64,-w*1.05,len,0],['C',len*.62,w,len*.18,w*.66,-4,1],['Z']],grad(c,len*.42,-1,len*.8,p),p[3],2);
  line(c,[[-2,1],[len-4,0]],p[0]+'aa',1.3);
  for(let i=1;i<=3;i++){const q=i*len/5;line(c,[[q,0],[q+5,-w*.45]],p[3]+'70',1);line(c,[[q,0],[q+4,w*.32]],p[3]+'70',1);}
  c.restore();
}
function roots(c,p=LEAF){leaf(c,-4,1,Math.PI+.28,32,11,p);leaf(c,4,1,-.28,34,11,p);leaf(c,-4,-2,Math.PI+.62,24,9,p);leaf(c,3,-2,-.64,25,8,p);}
function stem(c,tx=-2,ty=-52,w=11,p=LEAF){
  shape(c,[['M',-w*.5,3],['Q',tx-w*.7,ty*.45,tx-w*.44,ty],['L',tx+w*.46,ty],['Q',tx+w*.85,ty*.46,w*.6,3],['Z']],grad(c,tx,ty*.5,Math.abs(ty)+5,p),p[3],2);
  line(c,[[-w*.18,0],[tx-1,ty+4]],p[0]+'88',1.7);
}
function eye(c,x,y,rx,ry,t,rot=0,rim='#c98cff',pupil='#2b1458',glowOn=false){
  c.save();c.translate(x,y);c.rotate(rot);
  if(t.blink>.86){line(c,[[-rx,0],[rx,0]],rim,2.4);}
  else{
    if(glowOn)glow(c,0,0,rx*2.3,'#e9b4ff70','#d17bff00');
    const h=ry*(1-t.blink*.62);
    ell(c,0,0,rx,h,grad(c,-1,-2,ry+4,['#ffffff','#f4e8ff','#c4b0e6']),'#241335',1.8);
    ell(c,rx*.22,h*.05,rx*.45,h*.58,pupil);
    ell(c,rx*.34,-h*.28,rx*.18,Math.max(1,h*.2),'#ffffff');
  }
  c.restore();
}
function crescent(c,x,y,r,color,rot=0){
  c.save();c.translate(x,y);c.rotate(rot);
  shape(c,[['M',0,-r],['C',r*.85,-r*.9,r*.95,r*.25,r*.15,r*.86],['C',r*.62,r*.4,r*.56,-r*.35,0,-r],['Z']],color);
  c.restore();
}
function orb(c,x,y,r,p,glowColor,glowOn=true){
  if(glowOn)glow(c,x,y,r*2.6,glowColor+'70',glowColor+'00');
  ell(c,x,y,r,r,grad(c,x-1,y-2,r*1.5,p),p[3],1.8);
  ell(c,x-r*.32,y-r*.34,r*.28,r*.24,'#ffffffb0');
}

function beamMoonflower(c,p,t,a,b){
  const pal=P.beam,power=clamp(p.beamCooldown>0?1-p.beamCooldown/10:1);
  roots(c,LEAF);stem(c,-2,-50,11,LEAF);
  leaf(c,-9,-19,Math.PI+.55,27,10,LEAF);leaf(c,7,-14,-.5,23,8,LEAF);
  c.save();c.translate(0,b);
  // Lunar flower head, slightly tilted toward the summoning side.
  const cy=-61;
  glow(c,0,cy,a>0?56:38,a>0?'#dba8ff66':'#b987ff24','#b987ff00');
  for(let i=0;i<11;i++){
    c.save();c.translate(0,cy);c.rotate(i*T/11+.08);
    const sway=1+.04*t.motion*Math.sin(t.time*2+i);
    c.scale(1,sway);
    shape(c,[['M',-6,-14],['C',-21,-31,-13,-47,1,-50],['C',15,-45,22,-28,8,-13],['Z']],grad(c,0,-31,30,['#b58cf0','#6c42b5','#39216b']),'#2c184f',1.9);
    c.restore();
  }
  for(let i=0;i<8;i++){
    c.save();c.translate(0,cy);c.rotate(i*T/8-.12);
    const sway=1+.03*t.motion*Math.sin(t.time*2.4+i);
    c.scale(1,sway);
    shape(c,[['M',-5,-12],['C',-15,-25,-9,-39,4,-42],['Q',18,-29,9,-12],['Z']],grad(c,0,-25,26,pal),pal[3],1.7);
    line(c,[[-3,-16],[-1,-34]],'#f4dcff99',1.5);
    c.restore();
  }
  ell(c,0,cy,20,21,grad(c,-4,cy-3,28,['#fff1ff','#c79bf1','#7c50b8']),'#3b2463',2.3);
  crescent(c,0,cy-2,9,'#fff6ff',-.25);
  eye(c,-7,cy+5,5.6,7.2,t,.02,'#a86be0','#3b1f67',a>0);
  eye(c,8,cy+5,5.6,7.2,t,-.02,'#a86be0','#3b1f67',a>0);
  shape(c,[['M',-4,cy+13],['Q',0,cy+16,4,cy+13]],null,'#5a3a82',1.6);
  // Three shadow-pea summon buds aligned on the right (upper / middle / lower).
  const pods=[[34,-88],[45,-55],[34,-24]];
  for(let i=0;i<pods.length;i++){
    const [px,py]=pods[i],pulse=.5+.5*Math.sin(t.time*3+i*1.7);
    c.save();c.translate(px,py);
    line(c,[[-9,7],[-16,4]],'#6d559e',3);
    orb(c,0,0,9+i%2,['#e3c7ff','#8e58d2','#4b2b86','#24123f'],'#c88bff',a>0||pulse>.72);
    ell(c,-3,-2,2.5,3.4,'#23143f');ell(c,2.6,-2,2.5,3.4,'#23143f');
    ell(c,-3.6,-3,1,1.2,'#fff');ell(c,2,-3,1,1.2,'#fff');
    if(a>0){line(c,[[9,-2],[20,-2]],'#f4d3ff',2.2);ell(c,20,-2,3+a*3,2.2+a*2,'#fbe7ff');}
    c.restore();
  }
  // Summoning sigil arcs under the buds.
  c.save();c.globalAlpha=.35+power*.25;
  ell(c,34,-55,27,42,null,'#d7a6ff',1.3);
  ell(c,34,-55,20,34,null,'#a36be2',1);
  c.restore();
  highlightMuzzle(c,45,-55,a,'#f2d6ff');
  c.restore();
}
function highlightMuzzle(c,x,y,a,color){
  if(!(a>0))return;
  glow(c,x,y,18+10*a,color+'99',color+'00');
  for(let i=0;i<3;i++){const q=(i-1)*6;line(c,[[x,y+q],[x+10+8*a,y+q*.5]],color,1.8);}
}

function superMoonflower(c,p,t,a,b){
  const pal=P.super,cy=-62;
  roots(c,['#e0c9ff','#8a68c0','#4c3a82','#2b2353']);stem(c,0,-51,12,['#dcc5ff','#8062b4','#47367c','#29204f']);
  leaf(c,-10,-19,Math.PI+.5,30,11,['#d7bfff','#7d5fb2','#453377','#29204e']);leaf(c,8,-14,-.46,27,9,['#d7bfff','#7d5fb2','#453377','#29204e']);
  c.save();c.translate(0,b);
  const pulse=.5+.5*Math.sin(t.time*2.1);
  glow(c,0,cy,70+a*22,'#e6a6ff55','#d27bff00');
  // Expanding 5x5 aura rings.
  c.save();c.globalAlpha=.28+clamp(p.waveCooldown>0?p.waveCooldown/10:0)*0;
  for(let k=0;k<2;k++){const rr=44+k*10+pulse*5;ell(c,0,cy,rr,rr*.62,null,k?'#e9bdff66':'#d48cff55',1.3);}
  c.restore();
  for(let i=0;i<14;i++){
    c.save();c.translate(0,cy);c.rotate(i*T/14+.04);
    c.scale(1,1+.035*t.motion*Math.sin(t.time*2+i));
    shape(c,[['M',-6,-16],['C',-22,-35,-14,-53,1,-57],['C',17,-51,25,-32,8,-15],['Z']],grad(c,0,-35,35,['#cda2ff','#7e4fc4','#432276']),'#2d184f',2);
    c.restore();
  }
  for(let i=0;i<10;i++){
    c.save();c.translate(0,cy);c.rotate(i*T/10-.1);
    c.scale(1,1+.028*t.motion*Math.sin(t.time*2.5+i));
    shape(c,[['M',-5,-13],['C',-17,-29,-10,-46,4,-49],['Q',21,-33,10,-13],['Z']],grad(c,0,-29,30,pal),pal[3],1.8);
    line(c,[[-3,-18],[-1,-40]],'#fff0ffbb',1.6);
    c.restore();
  }
  ell(c,0,cy,23,24,grad(c,-4,cy-3,33,['#fff7ff','#f2b8ff','#a54fd8']),'#4a2470',2.5);
  // Golden lunar core and crescent.
  glow(c,0,cy,19,'#fff3c5b0','#ffe4a000');
  ell(c,0,cy,13,14,grad(c,-3,cy-3,18,['#fffdf0','#ffe9a6','#e6ae48']),'#a5732c',1.8);
  crescent(c,-1,cy,8.5,'#fffbe8',.2);
  eye(c,-8,cy+5,6,7.5,t,.03,'#b066e6','#3a1d63',true);
  eye(c,8,cy+5,6,7.5,t,-.03,'#b066e6','#3a1d63',true);
  shape(c,[['M',-5,cy+14],['Q',0,cy+18,5,cy+14]],null,'#5e3b88',1.7);
  // Floating satellite stars.
  for(let i=0;i<5;i++){
    const q=i*T/5+t.time*.7,rr=40+Math.sin(t.time*2+i)*4;
    const sx=Math.cos(q)*rr,sy=cy+Math.sin(q)*rr*.72;
    glow(c,sx,sy,8,'#f4c8ff88','#f4c8ff00');
    shape(c,[['M',sx,sy-4.5],['L',sx+1.4,sy-1.4],['L',sx+4.5,sy],['L',sx+1.4,sy+1.4],['L',sx,sy+4.5],['L',sx-1.4,sy+1.4],['L',sx-4.5,sy],['L',sx-1.4,sy-1.4],['Z']],'#fff2ff');
  }
  if(a>0){
    glow(c,34,cy+6,26,'#f0c2ffaa','#e19bff00');
    shape(c,[['M',30,cy-12],['C',48,cy-8,51,cy+8,34,cy+18],['C',42,cy+5,42,cy-3,30,cy-12],['Z']],'#fbe8ff','#e3b4ff',1.6);
  }
  c.restore();
}

function summonerMoonflower(c,p,t,a,b){
  const pal=P.summoner,cy=-60;
  roots(c,['#d9c2f0','#7c64ae','#44356e','#281f47']);
  stem(c,-1,-49,11,['#d9c2f0','#7c64ae','#44356e','#281f47']);
  leaf(c,-9,-18,Math.PI+.55,27,10,['#d9c2f0','#7c64ae','#44356e','#281f47']);
  leaf(c,7,-13,-.5,24,8,['#d9c2f0','#7c64ae','#44356e','#281f47']);
  c.save();c.translate(0,b);
  glow(c,0,cy,58,a>0?68:42,'#d9a4ff55','#c27fff00');
  // Summoner's arcane circle behind the head.
  c.save();c.globalAlpha=.42;
  ell(c,0,cy,41,41,null,'#c68df2',1.4);
  ell(c,0,cy,34,34,null,'#8d5cc2',1);
  for(let i=0;i<8;i++){const q=i*T/8+t.time*.25;ell(c,Math.cos(q)*41,cy+Math.sin(q)*41,2.4,2.4,'#efd2ff');}
  c.restore();
  // Hooded outer petals.
  for(let i=0;i<9;i++){
    c.save();c.translate(0,cy);c.rotate(i*T/9+.15);
    shape(c,[['M',-7,-17],['C',-25,-34,-16,-53,1,-56],['C',18,-51,26,-33,9,-16],['Z']],grad(c,0,-35,34,['#8d63bd','#53377f','#2a1a47']),'#211338',2);
    c.restore();
  }
  for(let i=0;i<7;i++){
    c.save();c.translate(0,cy);c.rotate(i*T/7-.1);
    shape(c,[['M',-5,-13],['C',-16,-27,-10,-43,3,-46],['Q',19,-31,9,-13],['Z']],grad(c,0,-27,27,pal),pal[3],1.7);
    line(c,[[-3,-17],[-1,-37]],'#ffe8ff99',1.4);
    c.restore();
  }
  ell(c,0,cy,21,22,grad(c,-4,cy-3,29,['#fff0ff','#d59aee','#8b4cc0']),'#3c2163',2.3);
  // Golden circlet with three skill gems.
  shape(c,[['M',-22,cy-14],['Q',0,cy-25,22,cy-14],['L',20,cy-9],['Q',0,cy-18,-20,cy-9],['Z']],grad(c,0,cy-15,25,['#fff6c9','#e6b956','#9a6a25']),'#6d4a1e',1.5);
  const cds=[p.skill1Cd||0,p.skill2Cd||0,p.skill3Cd||0],max=[10,20,30],cols=['#c79bff','#8bd9ff','#ff9fd6'];
  for(let i=0;i<3;i++){
    const gx=(i-1)*12,ready=cds[i]<=1e-8;
    orb(c,gx,cy-15,3.6,ready?['#ffffff',cols[i],'#4b2d7a','#2a1748']:['#8a82a5','#514a6e','#2e2a45','#1e1b30'],cols[i],ready);
    if(cds[i]>0){c.save();c.globalAlpha=.55;ell(c,gx,cy-15,5.6,5.6,null,cols[i],1.2);c.restore();}
  }
  eye(c,-8,cy+4,5.6,7.2,t,.03,'#b177e6','#3c1d66',a>0);
  eye(c,8,cy+4,5.6,7.2,t,-.03,'#b177e6','#3c1d66',a>0);
  shape(c,[['M',-4,cy+12],['Q',0,cy+16,4,cy+12]],null,'#5c3b84',1.6);
  // Pending click pips.
  const clicks=p.summonerClicks||0;
  if(clicks>0){
    for(let i=0;i<3;i++){
      const px=(i-1)*10,on=i<clicks;
      glow(c,px,cy-39,7,on?'#ffd6f6aa':'#00000000','#ff9fd600');
      ell(c,px,cy-39,on?3.8:2.6,on?3.8:2.6,on?cols[i]:'#5c4b79',on?'#fff1ff':'#3a2d55',1.2);
    }
  }
  // Three floating summon orbs.
  const orbs=[[-34,-82],[37,-74],[-30,-28]];
  for(let i=0;i<orbs.length;i++){
    const [ox,oy]=orbs[i],q=t.time*1.8+i*2.1;
    const fx=ox+Math.cos(q)*3,fy=oy+Math.sin(q)*4;
    orb(c,fx,fy,6.2,['#f1d5ff','#9a62d0','#502b86','#26133f'],cols[i],clicks>i||a>0);
    if(clicks>i)line(c,[[fx,fy-10],[fx,fy-5]],cols[i],1.6);
  }
  c.restore();
}

function nightcap(c,p,t,a,b){
  const pal=P.nightcap,dark=(p.nightForm||0)>1e-8;
  const cool=(p.nightCooldown||0)>0;
  roots(c,['#b7a7e6','#5e579c','#343168','#201f45']);
  stem(c,-1,-44,12,['#c7c2ef','#6e6fb5','#373b7c','#1f2250']);
  // Shadowy ruff around the stalk.
  for(let i=0;i<5;i++){
    c.save();c.translate((i-2)*7,-13+i%2*3);c.rotate((i-2)*.22);
    shape(c,[['M',-6,3],['Q',-3,-11,5,-15],['Q',11,-6,6,4],['Z']],grad(c,0,-5,14,['#9a8ed6','#4f4c91','#282858']),'#1c1b44',1.4);
    c.restore();
  }
  c.save();c.translate(0,b);
  const cy=-58;
  if(dark){
    glow(c,0,cy,68,'#b46cff88','#8b3dff00');
    for(let i=0;i<7;i++){
      const q=i*T/7+t.time*1.4;
      const wx=Math.cos(q)*30,wy=cy+Math.sin(q)*28;
      shape(c,[['M',wx-5,wy+10],['Q',wx+Math.sin(t.time*5+i)*8,wy-6,wx+2,wy-19],['Q',wx+11,wy-3,wx+6,wy+11],['Z']],'#7f3ccf66');
    }
  }else if(cool){c.save();c.globalAlpha=.55;}
  // Wide nightcap dome.
  shape(c,[['M',-46,-54],['C',-48,-84,-25,-106,2,-107],['C',31,-108,49,-86,49,-58],['Q',48,-43,28,-40],['Q',7,-36,-12,-42],['Q',-33,-37,-46,-54],['Z']],grad(c,-4,-76,64,pal),'#141538',2.8);
  // Underside gills.
  shape(c,[['M',-45,-53],['Q',-23,-44,-10,-47],['Q',4,-43,21,-47],['Q',38,-43,47,-56],['Q',34,-33,3,-33],['Q',-31,-33,-45,-53],['Z']],grad(c,0,-41,42,['#8f87d8','#49448e','#242253']),'#16153a',1.8);
  for(let i=0;i<7;i++)line(c,[[(i-3)*10,-40],[(i-3)*8,-47]],'#211f4d',1.3);
  // Starry night spots.
  const spots=[[-27,-78,5.5],[-10,-93,4],[16,-88,5],[31,-72,3.6],[-34,-61,3.2],[4,-73,3]];
  for(const [sx,sy,sr] of spots){
    glow(c,sx,sy,sr*2.6,dark?'#f1b7ffaa':'#c9c4ff77','#b7a7ff00');
    ell(c,sx,sy,sr,sr*.86,dark?'#ffe6ff':'#cfd0ff','#4a4c98',1.1);
    ell(c,sx-sr*.25,sy-sr*.28,sr*.3,sr*.24,'#ffffffc0');
  }
  // Crescent mark and face on the cap.
  crescent(c,0,cy-18,10,dark?'#fff3ff':'#e9e6ff',-.15);
  glow(c,-11,cy,15,dark?'#f7b8ffcc':'#e8b9ff66','#e09aff00');
  glow(c,11,cy,15,dark?'#f7b8cc':'#e8b9ff66','#e09aff00');
  eye(c,-11,cy,7.4,9.4,t,.05,dark?'#f3b6ff':'#d2a6ff',dark?'#52168a':'#2b1a5e',dark);
  eye(c,11,cy,7.4,9.4,t,-.05,dark?'#f3b6ff':'#d2a6ff',dark?'#52168a':'#2b1a5e',dark);
  // Small glowing mouth / spout.
  if(a>0){glow(c,0,cy+16,14,'#e7b4ffaa','#c07bff00');ell(c,0,cy+16,5+a*3,4+a*2,'#f6dcff');}
  else shape(c,[['M',-5,cy+14],['Q',0,cy+18,5,cy+14]],null,'#3d3775',1.7);
  // Tiny cap tip.
  shape(c,[['M',-5,-104],['Q',0,-116,7,-106],['Q',2,-109,-5,-104],['Z']],'#b6a8ee','#2a2a60',1.2);
  if(cool)c.restore();
  c.restore();
}

function shadowSquash(c,p,t,a,b){
  const pal=P.squash,wind=clamp((p.squashWindup||0)/.55);
  roots(c,['#c7b0ef','#6a58a3','#3d346c','#25204a']);
  leaf(c,-16,-4,Math.PI+.18,33,13,['#c7b0ef','#6a58a3','#3d346c','#25204a']);
  leaf(c,16,-4,-.18,33,13,['#c7b0ef','#6a58a3','#3d346c','#25204a']);
  c.save();c.translate(0,b+wind*5);
  const squash=1+wind*.08,stretch=1-wind*.12;
  c.scale(squash,stretch);
  glow(c,0,-44,wind>0?58:38,wind>0?'#e2a4ff66':'#b67aff22','#b67aff00');
  // Shadow flame crown behind body.
  for(let i=0;i<5;i++){
    const q=i*T/5+t.time*1.1,fx=Math.cos(q)*27,fy=-44+Math.sin(q)*25;
    shape(c,[['M',fx-5,fy+10],['Q',fx+Math.sin(t.time*4+i)*7,fy-7,fx+1,fy-18],['Q',fx+9,fy-2,fx+5,fy+11],['Z']],'#8b47c95c');
  }
  // Heavy pear-shaped squash body.
  shape(c,[['M',-33,-22],['C',-47,-42,-43,-72,-23,-88],['Q',-10,-101,4,-94],['Q',20,-101,31,-86],['C',46,-67,43,-37,31,-18],['Q',15,2,-4,2],['Q',-23,3,-33,-22],['Z']],grad(c,-5,-50,62,pal),'#2a113f',2.8);
  // Ridges and highlight.
  shape(c,[['M',-30,-58],['Q',-17,-86,3,-90]],null,'#f6dcff99',3);
  shape(c,[['M',14,-78],['Q',32,-62,29,-38]],null,'#4d2175',3);
  shape(c,[['M',-24,-30],['Q',-8,-15,15,-19]],null,'#4d2175aa',2.2);
  // Angry brows and glowing eyes.
  shape(c,[['M',-23,-59],['L',-6,-51],['L',-8,-45],['L',-24,-51],['Z']],'#33154c');
  shape(c,[['M',23,-59],['L',6,-51],['L',8,-45],['L',24,-51],['Z']],'#33154c');
  eye(c,-14,-42,7.2,8.6,t,-.08,'#e7a5ff','#3f176e',wind>0);
  eye(c,14,-42,7.2,8.6,t,.08,'#e7a5ff','#3f176e',wind>0);
  // Jagged mouth.
  shape(c,[['M',-16,-21],['Q',0,-13,16,-21],['Q',8,-9,0,-7],['Q',-8,-9,-16,-21],['Z']],'#2b103f','#1d0b2e',1.6);
  for(let i=0;i<4;i++){const tx=-11+i*7;shape(c,[['M',tx-3,-20],['L',tx,-13],['L',tx+3,-20],['Z']],'#f3d9ff');}
  crescent(c,0,-72,6.5,'#fff0ff',-.2);
  c.restore();
}

export const isShadowFamilyArt=id=>R2_119_IDS.includes(id);

export function drawShadowFamilyPlant(c,p,time=0,reduced=false){
  if(!p||!isShadowFamilyArt(p.id))return false;
  const a=clamp((p.attackFx||0)/.32),phase=((time+(p.age||0)*.07)%4.8+4.8)%4.8;
  const t={time:reduced?0:time,motion:reduced?0:1,blink:reduced?0:clamp(1-Math.abs(phase-4.55)/.115)};
  const b=reduced?0:Math.sin(time*2.2)*1.4;
  c.save();
  if(p.id===BEAM_MOONFLOWER)beamMoonflower(c,p,t,a,b);
  else if(p.id===SUPER_MOONFLOWER)superMoonflower(c,p,t,a,b);
  else if(p.id===SUMMONER_MOONFLOWER)summonerMoonflower(c,p,t,a,b);
  else if(p.id===NIGHTCAP)nightcap(c,p,t,a,b);
  else if(p.id===SHADOW_SQUASH)shadowSquash(c,p,t,a,b);
  if(p.hurtFx>0){c.save();c.globalAlpha*=clamp(p.hurtFx*1.3);ell(c,0,-54,30,32,'#fff0ff44');c.restore();}
  c.restore();
  return true;
}

export function drawShadowFamilyRound(c,b,time=0){
  if(!b)return false;
  if(b.artPlantId===NIGHTCAP){
    c.save();c.translate(b.x,b.y);
    const pulse=.8+.2*Math.sin(time*8);
    c.globalAlpha*=.5;
    for(let i=1;i<=3;i++)ell(c,-i*9,Math.sin(time*6+i)*2,7-i,6-i,'#6e7fc744');
    c.globalAlpha/=.5;
    glow(c,0,0,20*pulse,'#9fb8ff99','#6c7dff00');
    ell(c,0,0,9.5,9.5,grad(c,-2,-3,13,['#f0f5ff','#7f9de0','#2f3675']),'#dce7ff',1.6);
    ell(c,0,0,5.2,5.2,'#141a3d');
    crescent(c,0,0,3.6,'#eef4ff',-.3);
    ell(c,-3.2,-3.6,1.8,1.4,'#ffffffb0');
    c.restore();return true;
  }
  if(b.shadowWave){
    c.save();c.translate(b.x,b.y);
    const pulse=.75+.25*Math.sin(time*7);
    c.globalAlpha*=.5;
    for(let i=1;i<=3;i++)ell(c,-i*13,0,16-i*2,17-i*2,null,'#a75bea',2);
    c.globalAlpha/=.5;
    glow(c,0,0,28,'#dc9bffaa','#b06bff00');
    shape(c,[['M',-16,-14],['C',4,-19,18,-10,17,0],['C',18,10,4,19,-16,14],['C',-7,7,-7,-7,-16,-14],['Z']],grad(c,0,0,24,['#fff1ff','#c681f5','#6b2fb0']),'#e4b2ff',1.8);
    shape(c,[['M',-8,-9],['C',2,-10,9,-5,10,0],['C',9,5,2,10,-8,9],['C',-3,4,-3,-4,-8,-9],['Z']],'#4c1f7a');
    ell(c,-2,-3,2.5,2.2,'#ffe6ff');ell(c,2,-3,2.5,2.2,'#ffe6ff');
    c.globalAlpha*=.6*pulse;ell(c,4,0,24,18,null,'#e2b0ff',1.2);c.globalAlpha/=.6*pulse;
    c.restore();return true;
  }
  if(b.nightBullet){
    c.save();c.translate(b.x,b.y);
    const pulse=.8+.2*Math.sin(time*9);
    c.globalAlpha*=.55;
    for(let i=1;i<=4;i++)ell(c,-i*11,Math.sin(time*8+i)*3,8-i,7-i,'#6d3aa844');
    c.globalAlpha/=.55;
    glow(c,0,0,22*pulse,'#d7a2ffb0','#a05bff00');
    ell(c,0,0,10.5,10.5,grad(c,-2,-3,14,['#fff2ff','#b87df0','#4b2485']),'#e8c2ff',1.7);
    ell(c,0,0,6,6,'#22103f');
    shape(c,[['M',0,-6],['L',1.8,-1.8],['L',6,0],['L',1.8,1.8],['L',0,6],['L',-1.8,1.8],['L',-6,0],['L',-1.8,-1.8],['Z']],'#f8e7ff');
    ell(c,-3.5,-4,2,1.5,'#ffffffa8');
    c.restore();return true;
  }
  return false;
}

export function drawShadowFamilyEffects(c,s,reduced=false){
  if(!s?.r53Fx?.length)return;
  for(const f of s.r53Fx){
    if(f.kind!=='shadow-ray')continue;
    const u=clamp(f.left/(f.duration||.32));
    c.save();
    c.globalAlpha*=clamp(f.left/.12);
    const dx=f.tx-f.x,dy=f.ty-f.y,len=Math.hypot(dx,dy)||1;
    const shrink=reduced?1:clamp(u*1.15);
    const ex=f.x+dx*shrink,ey=f.y+dy*shrink;
    const nx=-dy/len,ny=dx/len;
    // Layered violet beam with white-hot core.
    line(c,[[f.x,f.y],[ex,ey]],'#9a4be055',9);
    line(c,[[f.x,f.y],[ex,ey]],'#cf8cffaa',4.6);
    line(c,[[f.x,f.y],[ex,ey]],'#fff0ffdd',1.7);
    for(let i=0;i<3;i++){
      const q=(i+1)/4,tx=f.x+(ex-f.x)*q,ty=f.y+(ey-f.y)*q,w=3+Math.sin((f.left||0)*40+i)*1.5;
      line(c,[[tx-nx*w,ty-ny*w],[tx+nx*w,ty+ny*w]],'#e9b7ff88',1.3);
    }
    glow(c,ex,ey,12,'#f3d4ffbb','#d58fff00');
    c.restore();
  }
}

export function drawShadowFamilyAura(c,s,B){
  if(!s?.grid||!B)return;
  const cells=new Map();
  for(let r=0;r<B.rows;r++)for(let col=0;col<B.cols;col++){
    const p=s.grid[r]?.[col];if(p?.id!==SUPER_MOONFLOWER||p.hp<=0)continue;
    for(let rr=Math.max(0,r-2);rr<=Math.min(B.rows-1,r+2);rr++)for(let cc=Math.max(0,col-2);cc<=Math.min(B.cols-1,col+2);cc++){
      if(rr===r&&cc===col)continue;
      const key=rr*B.cols+cc;if(!cells.has(key))cells.set(key,{r:rr,c:cc,strong:false,powered:false});
      const q=s.grid[rr]?.[cc],e=cells.get(key);
      if(q&&q.hp>0&&SHADOW_FAMILY_IDS.includes(q.id)&&!shadowStateExempt(q.id)){e.strong=true;if(q.id==='shadow-pea')e.powered=true;}
    }
  }
  if(!cells.size)return;
  c.save();
  for(const e of cells.values()){
    const x=B.x+(e.c+.5)*B.cw,y=B.y+(e.r+.78)*B.ch;
    ell(c,x,y+6,B.cw*.42,B.ch*.18,e.strong?'#d394ff30':'#b689ef14',e.strong?'#e6b6ff9c':'#c3a4ef38',e.strong?2:1);
    if(e.strong)for(let i=0;i<3;i++){
      const q=i*T/3+s.t*.8;ell(c,x+Math.cos(q)*B.cw*.32,y+5+Math.sin(q)*B.ch*.11,2.2,2.2,'#f4dcff');
    }
  }
  c.restore();
}

export function drawShadowFamilySummons(c,s,B,t=0,reduced=false){
  const list=s?.shadowSummons;if(!Array.isArray(list)||!list.length)return;
  c.save();
  for(const u of list){
    if(!u)continue;
    if(u.kind==='beam-pea'||u.kind==='summoner-pea'){
      const x=u.x,y=u.y-35;
      const charging=(u.timer||0)<=.12;
      const bob=reduced?0:Math.sin(t*5+u.row)*2;
      c.save();c.translate(x,y+bob);
      c.globalAlpha=.35;ell(c,0,26,20,6,'#1c123a');c.globalAlpha/=.35;
      glow(c,0,0,charging?28:17,charging?'#e6b0ffaa':'#b37bff55','#b37bff00');
      // Temporary shadow pea body, similar language to the powered shadow-pea but lighter.
      shape(c,[['M',-20,3],['C',-23,-13,-13,-26,-1,-27],['C',12,-29,22,-17,21,-3],['C',20,11,9,19,-4,17],['Q',-15,14,-20,3],['Z']],grad(c,-2,-8,28,['#f0d6ff','#a66be0','#552b92']),'#2c1450',2);
      shape(c,[['M',-12,-20],['Q',-17,-36,-4,-38],['Q',1,-28,-2,-21],['Z']],grad(c,-4,-28,18,['#d9b6f4','#6d5aa8','#3a3069']),'#28204d',1.6);
      ell(c,-7,-6,4.4,5.6,'#23113f');ell(c,6,-6,4.4,5.6,'#23113f');
      ell(c,-8,-8,1.5,1.8,'#fff');ell(c,5,-8,1.5,1.8,'#fff');
      shape(c,[['M',-3,5],['Q',1,9,5,5]],null,'#4b2c7a',1.5);
      if(u.kind==='summoner-pea'){
        c.save();c.globalAlpha=.65;
        ell(c,0,0,24,25,null,'#d7a6ff',1.1);
        line(c,[[-29,0],[-22,0]],'#d7a6ff',1.2);line(c,[[22,0],[29,0]],'#d7a6ff',1.2);
        c.restore();
      }
      if(charging){ell(c,17,-6,4+2*Math.sin(t*12),3.6,'#f9e8ff');line(c,[[21,-6],[30,-6]],'#f3d6ff',2);}
      c.restore();
    }else if(u.kind==='shadow-squash-summon'){
      const x=u.x,y=u.y-35;
      c.save();c.translate(x,y);
      // Shadow trail.
      c.globalAlpha=.35;
      for(let i=1;i<=4;i++)ell(c,-i*10,Math.sin(t*6+i)*3,22-i*3,20-i*3,'#6b3aa055');
      c.globalAlpha/=.35;
      glow(c,0,0,42,'#e0a4ff66','#b06bff00');
      shape(c,[['M',-25,-8],['C',-34,-25,-27,-48,-11,-55],['Q',0,-62,12,-53],['C',28,-45,32,-23,24,-6],['Q',10,12,-4,10],['Q',-18,10,-25,-8],['Z']],grad(c,-4,-26,44,['#f2ccff','#a75bd1','#5c2989']),'#2a113f',2.3);
      shape(c,[['M',-17,-35],['L',-5,-30],['L',-7,-25],['L',-18,-29],['Z']],'#33154c');
      shape(c,[['M',17,-35],['L',5,-30],['L',7,-25],['L',18,-29],['Z']],'#33154c');
      ell(c,-10,-22,5.4,6.4,'#2a1247');ell(c,10,-22,5.4,6.4,'#2a1247');
      ell(c,-11,-24,1.8,2,'#fff');ell(c,9,-24,1.8,2,'#fff');
      shape(c,[['M',-11,-8],['Q',0,-2,11,-8],['Q',4,2,0,3],['Q',-4,2,-11,-8],['Z']],'#2b103f');
      crescent(c,0,-45,5,'#fff0ff',-.2);
      c.restore();
    }
  }
  c.restore();
}

function bar(c,x,y,w,h,frac,color,bg='#241a3d'){
  c.save();
  c.fillStyle=bg;c.fillRect(x,y,w,h);
  c.strokeStyle='#0e0920';c.lineWidth=1;c.strokeRect(x+.5,y+.5,w-1,h-1);
  const f=clamp(frac);
  if(f>0){c.fillStyle=color;c.fillRect(x+1,y+1,Math.max(0,(w-2)*f),h-2);}
  c.restore();
}

export function drawShadowFamilyCooldownBars(c,s,B,t=0){
  if(!s?.grid||!B)return;
  c.save();
  for(let r=0;r<B.rows;r++)for(let col=0;col<B.cols;col++){
    const p=s.grid[r]?.[col];if(!p||p.hp<=0)continue;
    const x=B.x+(col+.5)*B.cw,y=B.y+(r+.55)*B.ch-104;
    if(p.id===SUMMONER_MOONFLOWER){
      const defs=[['skill1Cd',10,'#c79bff'],['skill2Cd',20,'#8bd9ff'],['skill3Cd',30,'#ff9fd6']];
      const w=48,h=5,gap=7,total=defs.length*h+(defs.length-1)*gap;
      for(let i=0;i<defs.length;i++){
        const [key,max,colr]=defs[i],cd=Math.max(0,p[key]||0);
        const bx=x-w/2,by=y-total+i*(h+gap);
        bar(c,bx,by,w,h,cd<=1e-8?1:1-cd/max,colr);
        c.font='bold 7px sans-serif';c.textAlign='center';c.fillStyle=cd<=1e-8?colr:'#cfc4e6';
        c.fillText(String(i+1),bx-6,by+h-0.5);
      }
      const clicks=p.summonerClicks||0;
      if(clicks>0){
        for(let i=0;i<3;i++){
          const px=x+(i-1)*9,py=y-total-8;
          c.beginPath();c.arc(px,py,clicks>i?3.1:2.2,0,T);
          c.fillStyle=clicks>i?['#c79bff','#8bd9ff','#ff9fd6'][i]:'#3b2d5a';c.fill();
        }
      }
    }else if(p.id===BEAM_MOONFLOWER){
      const cd=Math.max(0,p.beamCooldown||0);
      bar(c,x-23,y,46,5,cd<=1e-8?1:1-cd/10,'#d9a4ff');
    }else if(p.id===SUPER_MOONFLOWER){
      const cd=Math.max(0,p.waveCooldown||0);
      bar(c,x-23,y,46,5,cd<=1e-8?1:1-cd/10,'#f0a4ff');
    }else if(p.id===NIGHTCAP){
      if((p.nightForm||0)>1e-8){
        bar(c,x-23,y,46,5,clamp(p.nightForm/5),'#f3b6ff');
      }else if((p.nightCooldown||0)>1e-8){
        bar(c,x-23,y,46,5,clamp(1-p.nightCooldown/30),'#8b7bc7');
      }
    }
  }
  c.restore();
}

import {getPlant} from './model.js';
const T=Math.PI*2;
const palettes={
 gold:['#fff6bd','#e7bd48','#8e5c22'],
 purple:['#f2d7ff','#a66cc9','#54336f'],
 green:['#d8ef9b','#76b44a','#355e2d'],
 nut:['#f7d9a0','#bd8b4d','#6d4727'],
 flower:['#fff6a3','#edb83f','#8a5726']
};
function oval(c,x,y,rx,ry,fill,stroke='#3a342c',w=2){c.beginPath();c.ellipse(x,y,rx,ry,0,0,T);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}}
function line(c,x,y,X,Y,col,w=3){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke();}
function petal(c,x,y,r,a,p){c.save();c.translate(x,y);c.rotate(a);oval(c,0,-r*.65,r*.23,r*.48,p,null);c.restore();}
function face(c,x,y,blink=false){for(const dx of [-8,8]){oval(c,x+dx,y,3,5,'#252b28',null);if(!blink)oval(c,x+dx-1,y-2,1.2,1.5,'#fff',null);}c.beginPath();c.arc(x,y+7,5,.15,Math.PI-.15);c.strokeStyle='#65423b';c.lineWidth=1.8;c.stroke();}
export const R2_116_IDS=Object.freeze(['gold-ball-pitcher','hypno-magnet','magnet-charm-shroom','super-gatling-scaredy','blood-nut','gardener-flower']);
export const isR2_116Art=id=>R2_116_IDS.includes(id);
export function drawR2_116Plant(c,p,t=0,reduced=false){
 const id=p.id,blink=!reduced&&(t%5.2>5.05),bob=reduced?0:Math.sin(t*2.6)*2;
 c.save();c.translate(0,bob);
 if(id==='gold-ball-pitcher'){
  line(c,-2,12,-3,42,'#477b36',7);oval(c,-3,37,21,8,'#6c9d43',null);
  oval(c,0,-20,34,30,'#e3a93d','#6f4b22',3);oval(c,-9,-28,20,15,'#f7d66e','#8a5c27',2);
  for(const [x,y] of [[-20,-30],[12,-39],[23,-13],[-16,-8]])oval(c,x,y,5,7,'#a2be55','#4e6c30',1.5);
  oval(c,26,-25,16,13,'#f7e2a0','#68471e',3);oval(c,31,-26,5,5,'#8b642e',null);
  face(c,-2,-13,blink);oval(c,1,17,18,12,'#b77b2d','#70491e',2);oval(c,1,17,11,7,'#ffe68a',null);
 }else if(id==='magnet-charm-shroom'||id==='hypno-magnet'){
  line(c,0,5,0,43,'#477b36',7);oval(c,0,39,23,8,'#6e9c45',null);
  oval(c,0,-12,31,24,'#a56bc5','#4b3261',3);oval(c,0,-28,38,20,'#d8a8e9','#4b3261',3);
  oval(c,-12,-30,8,9,'#f2d9ff','#704d83',1.5);oval(c,12,-30,8,9,'#f2d9ff','#704d83',1.5);
  face(c,0,-11,blink);
  c.strokeStyle='#f7d4ff';c.lineWidth=5;c.beginPath();c.arc(0,-57,24,Math.PI*1.05,Math.PI*1.95);c.stroke();
  line(c,-24,-57,-24,-43,'#d8dce8',6);line(c,24,-57,24,-43,'#d8dce8',6);
  oval(c,-24,-42,5,5,'#e7edf2',null);oval(c,24,-42,5,5,'#e7edf2',null);
 }else if(id==='super-gatling-scaredy'){
  line(c,0,9,0,42,'#548c3e',7);oval(c,0,39,24,8,'#7da74b',null);
  oval(c,0,-18,29,30,'#a9c86b','#435c34',3);oval(c,0,-38,30,23,'#d5e9a0','#435c34',3);
  oval(c,0,-37,19,13,'#91b95c','#49633a',2);face(c,0,-29,blink);
  for(let i=0;i<4;i++){const y=-9+i*9;line(c,18,y,35,y-2,'#b4c5aa',5);oval(c,36,y-2,5,4,'#f0e9c8','#435c34',1.3);}
  oval(c,-15,-50,6,8,'#fff8e8',null);oval(c,-13,-50,2,4,'#272d28',null);
  if(p.brotherUltimateTimer>0){for(let i=0;i<3;i++)line(c,34,-10+i*12,47,-15+i*12,'#b8ed65',3);}
 }else if(id==='blood-nut'){
  line(c,0,12,0,43,'#527c36',8);oval(c,0,40,25,9,'#719b43',null);
  oval(c,0,-17,38,39,'#a87942','#543b29',3);oval(c,-8,-29,25,19,'#e0b875','#684a2e',2);
  oval(c,11,-6,16,20,'#9d653c','#5e3e2a',2);face(c,0,-12,blink);
  for(const [x,y] of [[-21,-35],[24,-24],[-27,4]])line(c,x,y,x+5,y+9,'#f2e0b8',2);
  oval(c,24,-43,8,10,'#bb2f42','#642a34',1.5);oval(c,24,-45,3,4,'#ffb2b7',null);
  c.font='bold 10px sans-serif';c.textAlign='center';c.fillStyle='#fff0c5';c.fillText('10%',0,24);
 }else if(id==='gardener-flower'){
  line(c,0,12,0,45,'#4c8c3c',8);line(c,-2,30,-23,16,'#4c8c3c',5);line(c,2,34,23,20,'#4c8c3c',5);
  for(let i=0;i<12;i++)petal(c,0,-25,32,i*T/12,'#f5c84d');
  oval(c,0,-25,22,22,'#8b5c2b','#523c27',2.5);oval(c,0,-25,15,15,'#b67a37',null);face(c,0,-31,blink);
  // Gardener hat and tiny seed tray communicate the storage role.
  oval(c,0,-54,31,8,'#b37a45','#60432d',2);oval(c,0,-62,20,13,'#d8b07a','#60432d',2);
  line(c,-20,8,-20,24,'#6b8e49',3);line(c,20,8,20,24,'#6b8e49',3);
  oval(c,0,28,24,7,'#d6b47a','#65492e',2);oval(c,-12,25,5,4,'#8e6ac0',null);oval(c,0,25,5,4,'#c4a34a',null);oval(c,12,25,5,4,'#8bbd5b',null);
  const stored=p.gardenStorage||[];
  c.font='bold 10px sans-serif';c.textAlign='center';c.fillStyle='#fff';if(stored.length)c.fillText('卡槽 '+stored.length,0,48);else c.fillText('空卡槽',0,48);
  if(p.gardenPanelOpen){
   const left=-88,top=-112,width=176,height=112,pageSize=6,pages=Math.max(1,Math.ceil(stored.length/pageSize)),page=Math.max(0,Math.min(p.gardenPage||0,pages-1));
   c.save();c.globalAlpha=.97;c.fillStyle='#203a2d';c.fillRect(left,top,width,height);c.strokeStyle='#e6d39b';c.lineWidth=2;c.strokeRect(left,top,width,height);
   c.fillStyle='#fff3c9';c.font='bold 11px sans-serif';c.textAlign='left';c.fillText('体内特殊卡槽 · '+stored.length,left+7,top+14);
   c.fillStyle='#d8edc4';c.fillRect(left+5,top+20,115,18);c.fillStyle='#28432f';c.font='bold 10px sans-serif';c.fillText('模式：'+((p.gardenMode||'internal')==='internal'?'内部':'外部')+'（点此切换',left+9,top+33);
   c.fillStyle='#9c3f3f';c.fillRect(left+145,top+20,25,18);c.fillStyle='#fff';c.textAlign='center';c.fillText('×',left+157,top+33);
   for(let slot=0;slot<pageSize;slot++){
    const index=page*pageSize+slot,col=slot%3,row=Math.floor(slot/3),sx=left+6+col*55,sy=top+42+row*28,entry=stored[index];
    c.fillStyle=entry?'#f4e7c5':'#53675a';c.fillRect(sx,sy,51,24);c.strokeStyle=entry?'#b58b45':'#849487';c.lineWidth=1;c.strokeRect(sx,sy,51,24);
    if(entry){const name=getPlant(entry.id)?.name||entry.id;c.fillStyle='#2b3c2e';c.font='bold 9px sans-serif';c.textAlign='center';c.fillText(name.length>5?name.slice(0,5)+'…':name,sx+25.5,sy+15);}
    else{c.fillStyle='#aeb9af';c.font='9px sans-serif';c.textAlign='center';c.fillText('空',sx+25.5,sy+15);}
   }
   c.fillStyle='#fff0c8';c.font='9px sans-serif';c.textAlign='center';c.fillText((page+1)+' / '+pages,left+88,top+105);
   c.fillStyle=page>0?'#d9e8cf':'#68766b';c.fillRect(left+55,top+96,24,14);c.fillStyle='#263b2d';c.fillText('‹',left+67,top+107);
   c.fillStyle=page<pages-1?'#d9e8cf':'#68766b';c.fillRect(left+97,top+96,24,14);c.fillStyle='#263b2d';c.fillText('›',left+109,top+107);
   c.restore();
  }
 }
 c.restore();
}

// Original environment art. The gameplay grid remains authoritative.
// Reference: BWIKI Day / Night map dimensions and older public screenshots.
// Generated once into a cached background; no third-party texture.
function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h);}
function ellipse(c,x,y,rx,ry,color,a=0){c.beginPath();c.ellipse(x,y,rx,ry,a,0,Math.PI*2);c.fillStyle=color;c.fill();}
function stroke(c,x,y,xx,yy,color,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.stroke();}
function round(c,x,y,w,h,rad,fill,edge,width=1){c.beginPath();c.roundRect(x,y,w,h,rad);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke();}}
export function gardenBackground(c,B,night=false){
 const rand=rng(42629),W=1440,H=820,{x,y,w,h}=B;
 rect(c,0,0,W,H,night?'#142b32':'#627a35');
 const path=c.createLinearGradient(0,0,0,H);path.addColorStop(0,night?'#59686c':'#c5c1a0');path.addColorStop(1,night?'#354c50':'#a5a48a');
 rect(c,x+w+3,150,W-x-w-3,H-150,path);rect(c,x-66,150,64,H-150,night?'#59666b':'#bdb99c');
 for(let k=0;k<8;k++){const yy=150+k*92;stroke(c,x-66,yy,x-3,yy,night?'#35484e':'#8f8c76',2);stroke(c,x+w+9,yy+12,W,yy+12,night?'#34454c':'#93917d',2);}
 const lawn=c.createLinearGradient(x,y,x+w,y+h);
 lawn.addColorStop(0,night?'#436d4d':'#8eae42');lawn.addColorStop(.5,night?'#365c43':'#91af36');lawn.addColorStop(1,night?'#2a4a3a':'#779735');
 rect(c,x-3,y-8,w+6,h+16,lawn);
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
 for(let row=0;row<B.rows;row++)for(let col=0;col<B.cols;col++)if((row+col)%2===0)rect(c,x+col*B.cw,y+row*B.ch,B.cw,B.ch,night?'#96c28d14':'#d5d9581d');
 for(let i=0;i<540;i++){
  const px=x+rand()*w,py=y+rand()*h,rx=9+rand()*44,ry=5+rand()*22;
  const color=night?(i%3?'#142e302e':'#92bd7440'):(i%3?'#3d751b36':'#e1db6549');
  // Transform the entire radial gradient with its ellipse so the edge is
  // transparent in every direction; no cut-off translucent leaf shapes.
  c.save();c.translate(px,py);c.rotate(rand()-.5);c.scale(rx,ry);
  const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,color);g.addColorStop(.65,color.slice(0,7)+'16');g.addColorStop(1,color.slice(0,7)+'00');ellipse(c,0,0,1,1,g);c.restore();
 }
 for(let i=0;i<3500;i++){
  const px=x+rand()*w,py=y+rand()*h,z=.65+rand()*1.7;
  ellipse(c,px,py,z,z*.55,night?(i%3?'#91b67b22':'#172e2e28'):(i%3?'#d7d97a38':'#3d6f2328'));
 }
 for(let i=0;i<1700;i++){
  const px=x+rand()*w,py=y+rand()*h,len=2+rand()*5;
  stroke(c,px,py,px+(rand()-.5)*5,py-len,night?(i%3?'#68926240':'#19382d49'):(i%3?'#afc65b58':'#4e7d2860'),.65+rand()*.55);
 }
 for(let k=0;k<34;k++){const cx=x+rand()*w,cy=y+rand()*h;for(let j=0;j<8;j++){const px=cx+(rand()-.5)*23,py=cy+(rand()-.5)*18;ellipse(c,px,py,1.6,1.3,night?'#91a7ac80':'#f1ebcbb0');if(j%3===0)ellipse(c,px,py,1,1,night?'#c3d5b4':'#e2b85e');}}
 c.restore();
 if(B.terrain==='roof'){const clay=c.createLinearGradient(x,y,x,y+h);clay.addColorStop(0,'#b6a08b');clay.addColorStop(1,'#806c59');round(c,x-5,y-5,w+10,h+10,8,clay,'#59483d',3);for(let r=0;r<B.rows;r++)for(let col=0;col<B.cols;col++){const xx=x+col*B.cw,yy=y+r*B.ch;round(c,xx+2,yy+2,B.cw-4,B.ch-4,4,(r+col)%2?'#a8927d':'#b29c86','#806c59',1.4);stroke(c,xx+4,yy+5,xx+B.cw-4,yy+5,'#d4bc9f',1.3);}}
 else if(B.rows===6){const py=y+2*B.ch,ph=2*B.ch;round(c,x-5,py-5,w+10,ph+10,8,'#c7d6be','#768e77',2);const water=c.createLinearGradient(0,py,0,py+ph);water.addColorStop(0,'#76d7e4');water.addColorStop(.45,'#43b7cb');water.addColorStop(1,'#298aa7');rect(c,x,py,w,ph,water);for(let row=0;row<2;row++)for(let col=0;col<B.cols;col++)if((row+col)%2===0)rect(c,x+col*B.cw,py+row*B.ch,B.cw,B.ch,'#daf9ff14');for(let i=0;i<180;i++){const xx=x+rand()*(w-35),yy=py+8+rand()*(ph-16),len=10+rand()*24;stroke(c,xx,yy,xx+len,yy,'#d1faff44',1+rand());}stroke(c,x,py+B.ch,x+w,py+B.ch,'#b4e6df66',1);}
 rect(c,x-4,156,w+8,28,night?'#324c42':'#759a43');
 for(let i=0;i<Math.ceil(w/38);i++){const px=x+i*38;round(c,px,158,11,26,2,night?'#8d9482':'#e1d8b4',night?'#5a6e64':'#a59974',1);}
 rect(c,x-4,174,w+8,5,night?'#667e70':'#c4ba94');
 const facade=c.createLinearGradient(0,0,x-69,0);
 facade.addColorStop(0,night?'#423c49':'#9e776c');facade.addColorStop(.34,night?'#775a61':'#d7a78e');facade.addColorStop(.85,night?'#594c58':'#ba8d77');facade.addColorStop(1,night?'#353b45':'#8f6c60');
 rect(c,0,150,x-69,620,facade);
 rect(c,x-85,150,8,620,night?'#434752':'#a68171');
 rect(c,x-77,150,7,620,night?'#9c9990':'#e2c8aa');
 for(let j=0;j<15;j++){const yy=160+j*40;stroke(c,0,yy,x-69,yy,night?'#5e4b55':'#b08372',2);for(let k=0;k<3;k++){const xx=k*56+(j%2)*28;if(xx<x-69)stroke(c,xx,yy,xx,yy+40,night?'#5e4b55':'#b08372',1);}}
 round(c,9,202,79,125,7,night?'#3d5259':'#a66c49',night?'#b1ac9b':'#f1d1ae',5);
 round(c,18,215,61,102,3,night?'#3c6272':'#62899d',night?'#505e62':'#6e5142',3);
 stroke(c,48,216,48,315,night?'#9bafaf':'#d4ded6',4);stroke(c,20,266,77,266,night?'#9bafaf':'#d4ded6',4);
 round(c,10,385,82,247,5,night?'#4f444d':'#76533d',night?'#a09a8a':'#edd0a8',6);
 round(c,22,407,57,90,3,night?'#283b47':'#527e87',night?'#726a63':'#a57855',3);ellipse(c,75,530,4,4,night?'#c0a777':'#eac46c');
 rect(c,0,633,115,17,night?'#7b7777':'#b6aa93');rect(c,0,650,127,17,night?'#62676b':'#a89f89');rect(c,0,667,140,16,night?'#525b60':'#908d7c');
 const shadow=c.createLinearGradient(x-69,0,x+28,0);shadow.addColorStop(0,night?'#10242b88':'#27351c44');shadow.addColorStop(1,'#18251600');rect(c,x-69,y,97,h,shadow);
 rect(c,x-3,y+h+4,w+6,25,night?'#26483e':'#5e7f30');
 for(let i=0;i<100;i++){const px=x+rand()*w,py=y+h+8+rand()*17;ellipse(c,px,py,5+rand()*9,3+rand()*5,night?(i%2?'#48764b':'#305b46'):(i%2?'#92ad45':'#476e2e'),rand()-.5);}
}

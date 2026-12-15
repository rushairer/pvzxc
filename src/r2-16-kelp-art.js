// Dedicated low-growing Squash Kelp artwork. No shared renderer changes.
export const SQUASH_KELP='squash-kelp';
export function drawSquashKelp(c,p,time=0,reduced=false){
 if(p?.id!==SQUASH_KELP)return false;
 const sway=reduced?0:Math.sin((p.age??time)*3)*2.5, strike=Math.max(0,Math.min(1,(p.attackFx||0)/.24));
 const gradient=(x1,y1,x2,y2,stops)=>{const g=c.createLinearGradient(x1,y1,x2,y2);for(const [n,v] of stops)g.addColorStop(n,v);return g;};
 const path=(draw,fill,stroke='#244d32',w=1.8)=>{c.beginPath();draw(c);c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=w;c.stroke();};
 const oval=(x,y,rx,ry,fill,stroke)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.4;c.stroke();}};
 c.save();oval(0,4,42,8,'rgba(18,68,56,.28)');
 for(let i=0;i<8;i++){const j=i-3.5,x=j*8,h=28+(3.5-Math.abs(j))*8,tip=x+j*4+sway*(i%2?1:-1)+strike*j*3;
  path(q=>{q.moveTo(x-5,1);q.bezierCurveTo(x-12,-h*.4,tip-8,-h*.8,tip,-h);q.bezierCurveTo(tip+10,-h*.68,x+10,-h*.3,x+5,1);},gradient(x-9,-h,x+9,1,[[0,'#a6d65e'],[.35,'#43885d'],[1,'#194d41']]));
  c.beginPath();c.moveTo(x,-3);c.quadraticCurveTo(x+j*4,-h*.54,tip,-h+4);c.strokeStyle='#85ba69';c.lineWidth=1.1;c.stroke();}
 c.save();c.translate(sway*.4,-strike*3);c.scale(1+strike*.07,1-strike*.06);
 path(q=>{q.moveTo(-29,-8);q.bezierCurveTo(-39,-20,-32,-43,-20,-50);q.bezierCurveTo(-11,-62,13,-62,23,-49);q.bezierCurveTo(37,-37,37,-15,25,-8);q.bezierCurveTo(11,-3,-12,-3,-29,-8);},gradient(-28,-52,26,-6,[[0,'#d3e980'],[.25,'#9ac448'],[.65,'#719a36'],[1,'#48652a']]),'#394e23',2.3);
 path(q=>{q.moveTo(-7,-55);q.quadraticCurveTo(-16,-68,-6,-73);q.quadraticCurveTo(0,-75,5,-67);q.lineTo(9,-55);q.quadraticCurveTo(1,-51,-7,-55);},'#749a45','#35552b');
 oval(-17,-44,4,8,'rgba(255,255,194,.45)');
 oval(-11,-31,9,7,'#f7f2c9','#475229');oval(11,-31,9,7,'#f7f2c9','#475229');oval(-9,-30,3.5,4.7,'#293623');oval(9,-30,3.5,4.7,'#293623');
 c.beginPath();c.moveTo(-22,-43);c.lineTo(-1,-35);c.moveTo(22,-43);c.lineTo(1,-35);c.strokeStyle='#354923';c.lineWidth=3.4;c.stroke();
 c.beginPath();c.moveTo(-9,-15);c.quadraticCurveTo(0,-21,10,-15);c.strokeStyle='#405027';c.lineWidth=2.3;c.stroke();c.restore();
 // Three discrete leaf buds convey the remaining uses without altering the HP bar.
 for(let i=0;i<3;i++)oval((i-1)*10,1,3.2,2.7,i<(p.kelpCharges??3)?'#d5f58a':'#527061','#305141');
 c.restore();return true;
}

// Dedicated artwork for the new ordered fusion. No existing art routes changed.
export const SPICY_KELP='spicy-kelp';
export function drawSpicyKelp(c,p,time=0,reduced=false){
 if(p?.id!==SPICY_KELP)return false;
 const sway=reduced?0:Math.sin((p.age??time)*3)*2.4;
 const hurt=Math.min(1,Math.max(0,(p.hurtFx||0)/.26));
 const gradient=(x1,y1,x2,y2,stops)=>{const g=c.createLinearGradient(x1,y1,x2,y2);for(const [n,col] of stops)g.addColorStop(n,col);return g;};
 const path=(fn,fill,stroke='#69211b',width=1.8)=>{c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=width;c.stroke();};
 const ellipse=(x,y,rx,ry,fill,stroke)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.4;c.stroke();}};
 c.save();ellipse(0,3,40,8,'rgba(21,69,59,.3)');
 for(let i=0;i<7;i++){
  const j=i-3,x=j*7.5,tip=x+j*6+sway*(i%2?1:-1),h=28+(3-Math.abs(j))*7;
  path(q=>{q.moveTo(x-5,1);q.bezierCurveTo(x-12,-h*.4,tip-8,-h*.75,tip,-h);q.bezierCurveTo(tip+11,-h*.72,x+10,-h*.32,x+5,1);},gradient(x-7,-h,x+7,1,[[0,'#ffbc45'],[.24,'#e96924'],[.62,'#b43322'],[1,'#67291f']]));
  c.beginPath();c.moveTo(x,-3);c.quadraticCurveTo(x+j*4,-h*.55,tip,-h+4);c.strokeStyle='#f99946';c.lineWidth=1.1;c.stroke();
 }
 c.save();c.translate(sway*.4,0);
 path(q=>{q.moveTo(-20,-11);q.bezierCurveTo(-34,-28,-26,-54,-5,-57);q.bezierCurveTo(13,-63,27,-49,25,-32);q.bezierCurveTo(24,-15,7,-7,-5,-7);q.quadraticCurveTo(-15,-5,-20,-11);},gradient(-25,-53,24,-10,[[0,'#ffbc6a'],[.24,'#f54e28'],[.55,'#c5221d'],[1,'#7f1b24']]),'#711c21',2.4);
 path(q=>{q.moveTo(-10,-55);q.quadraticCurveTo(-12,-67,-2,-73);q.quadraticCurveTo(7,-69,3,-65);q.lineTo(5,-55);q.quadraticCurveTo(-3,-51,-10,-55);},gradient(-10,-70,5,-54,[[0,'#a9ce52'],[1,'#426e2b']]),'#354e24');
 ellipse(-13,-44,4,9,'rgba(255,221,151,.57)');
 ellipse(-8,-30,8,7,'#fff1cc','#7e241d');ellipse(10,-30,8,7,'#fff1cc','#7e241d');
 ellipse(-6,-29,3,4.5,hurt?'#fb8054':'#3b2020');ellipse(8,-29,3,4.5,hurt?'#fb8054':'#3b2020');
 c.beginPath();c.moveTo(-16,-40);c.lineTo(0,-34);c.moveTo(18,-40);c.lineTo(2,-34);c.strokeStyle='#671c20';c.lineWidth=3;c.stroke();
 c.beginPath();c.moveTo(-7,-17);c.quadraticCurveTo(0,-23,9,-18);c.strokeStyle='#681f25';c.lineWidth=2;c.stroke();
 c.restore();c.restore();return true;
}

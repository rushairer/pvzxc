// Independent vector artwork for the newly registered Doom Kelp only.
export const DOOM_KELP='doom-kelp';
export function drawDoomKelp(c,p,time=0,reduced=false){
 if(p?.id!==DOOM_KELP)return false;
 const sway=reduced?0:Math.sin((p.age??time)*2.6)*2.3;
 const hurt=Math.min(1,Math.max(0,(p.hurtFx||0)/.26));
 const ellipse=(x,y,rx,ry,fill,stroke=null,w=1.5)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}};
 const grad=(x1,y1,x2,y2,stops)=>{const g=c.createLinearGradient(x1,y1,x2,y2);for(const [n,col] of stops)g.addColorStop(n,col);return g;};
 const path=(draw,fill,stroke='#252832',w=2)=>{c.beginPath();draw(c);c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=w;c.stroke();};
 c.save();
 ellipse(0,2,37,9,'rgba(15,47,51,.32)');
 for(let i=0;i<5;i++){
  const x=(i-2)*11,outer=i-2,tip=x+outer*9+sway*(i%2?1:-1),h=36+(2-Math.abs(outer))*7;
  path(q=>{q.moveTo(x-7,-4);q.bezierCurveTo(x-12,-h*.42,tip-9,-h*.75,tip,-h);q.bezierCurveTo(tip+12,-h*.83,x+10,-h*.44,x+7,-4);},grad(x-10,-h,x+10,0,[[0,'#657d86'],[.35,'#44565e'],[1,'#222e35']]),'#223035');
  c.beginPath();c.moveTo(x,-5);c.quadraticCurveTo(x+outer*4,-h*.48,tip,-h+5);c.lineWidth=1.3;c.strokeStyle='#81959b';c.stroke();
 }
 path(q=>{q.moveTo(-19,-8);q.bezierCurveTo(-29,-19,-25,-32,-13,-36);q.bezierCurveTo(-2,-42,15,-38,22,-31);q.bezierCurveTo(29,-20,20,-8,13,-5);},grad(-21,-38,22,-5,[[0,'#78848d'],[.38,'#444c58'],[1,'#20252e']]),'#232631',2.2);
 // Doom-shroom-like dark cap, embedded among kelp fronds, with red eyes.
 path(q=>{q.moveTo(-31,-28);q.bezierCurveTo(-40,-35,-30,-58,-13,-62);q.bezierCurveTo(3,-70,25,-59,30,-47);q.bezierCurveTo(39,-31,26,-24,12,-28);q.bezierCurveTo(-2,-23,-18,-23,-31,-28);},grad(-25,-65,25,-25,[[0,'#696575'],[.28,'#454352'],[.72,'#282a35'],[1,'#1c2029']]),'#191e26',2.3);
 ellipse(-14,-49,8,4,'#777286');ellipse(7,-55,7,3,'#645d70');
 ellipse(-10,-21,7.5,6.5,'#e6c0c0','#37232b');ellipse(10,-21,7.5,6.5,'#e6c0c0','#37232b');
 ellipse(-9,-20,3.8,4.6,hurt?'#ffb2a4':'#cb393f');ellipse(11,-20,3.8,4.6,hurt?'#ffb2a4':'#cb393f');
 ellipse(-8.5,-20,1.5,2.9,'#291a24');ellipse(11.5,-20,1.5,2.9,'#291a24');
 c.beginPath();c.moveTo(-16,-28);c.lineTo(-4,-24);c.moveTo(4,-24);c.lineTo(16,-28);c.lineWidth=2.5;c.strokeStyle='#24232a';c.stroke();
 c.beginPath();c.moveTo(-6,-12);c.quadraticCurveTo(0,-16,6,-12);c.strokeStyle='#20232a';c.lineWidth=2;c.stroke();
 c.restore();return true;
}

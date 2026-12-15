// R2-17: only four visually inspected old generic melon combinations.
// Original drawing geometry; no changes to plant data or combat behavior.
export const R2_17_MELON_IDS=Object.freeze(['melon-pea','melon-fire','winter-torch','winter-corn']);
const ids=new Set(R2_17_MELON_IDS),TAU=Math.PI*2;
export const isR2_17MelonArt=id=>ids.has(id);
export function drawR2_17Melon(c,p,time=0,reduced=false){
 if(!isR2_17MelonArt(p?.id))return false;
 const ice=p.id.startsWith('winter-'),fire=p.id==='melon-fire'||p.id==='winter-torch',pea=p.id==='melon-pea',corn=p.id==='winter-corn';
 const shot=Math.max(0,Math.min(1,(p.attackFx||0)/.24)),hurt=Math.max(0,Math.min(1,(p.hurtFx||0)/.26));
 const sway=reduced?0:Math.sin((p.age??time)*2.6)*1.8;
 function grad(x1,y1,x2,y2,stops){const g=c.createLinearGradient(x1,y1,x2,y2);for(const [at,color] of stops)g.addColorStop(at,color);return g;}
 function path(fn,fill,stroke='#254e32',w=1.8){c.beginPath();fn(c);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}}
 function oval(x,y,rx,ry,fill,stroke,w=1.6){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}}
 const rind=ice?['#d9f9ff','#8bd1e9','#378db0','#205971']:fire?['#ffd67a','#f49747','#b84f29','#773323']:['#cdeb8d','#80bc4b','#43873a','#285a35'];
 const border=ice?'#214e68':fire?'#703e27':'#294b2b',stripe=ice?'#5ba3c9':fire?'#c45e32':'#387742';
 c.save();oval(0,4,47,10,'rgba(26,58,37,.34)');
 // Grounded broad leaves and sturdy lobber stem.
 for(const side of [-1,1]){path(q=>{q.moveTo(0,2);q.bezierCurveTo(side*19,-22,side*46,-23,side*50,-4);q.quadraticCurveTo(side*27,8,0,2);},grad(0,-21,0,7,[[0,'#b0db71'],[.55,'#619b45'],[1,'#315d37']]));c.beginPath();c.moveTo(0,1);c.quadraticCurveTo(side*25,-9,side*44,-4);c.strokeStyle='#b6d981';c.lineWidth=1.3;c.stroke();}
 path(q=>{q.moveTo(-13,0);q.bezierCurveTo(-16,-16,-9,-37,-5,-43);q.lineTo(9,-43);q.quadraticCurveTo(8,-16,15,0);},grad(-15,0,15,0,[[0,'#315e38'],[.5,'#9dca69'],[1,'#396b3a']]));
 // Fruit body, rind grooves and face; attack poses change the catapult angle.
 c.save();c.translate(-3+sway,-37);c.rotate(-shot*.16+sway*.009);c.scale(1+shot*.035,1-shot*.055);
 oval(0,0,39,33,grad(-30,-29,33,28,[[0,rind[0]],[.32,rind[1]],[.7,rind[2]],[1,rind[3]]]),border,2.5);
 for(const x of [-27,-13,13,27]){path(q=>{q.moveTo(x*.52,-29);q.bezierCurveTo(x*1.26,-13,x*1.36,15,x*.58,29);q.quadraticCurveTo(x*.98,9,x*.52,-29);},stripe,null);}
 oval(-15,-19,8,4,'rgba(255,255,255,.36)');
 for(const x of [7,23]){oval(x,-5,7.2,9,'#fff9db',border,1.5);oval(x+2,-4,3.2,5.1,'#263a31');oval(x+3,-6,1.1,1.7,'#fff');}
 c.beginPath();c.moveTo(9,12);c.quadraticCurveTo(17,16,25,10);c.strokeStyle=border;c.lineWidth=2;c.stroke();
 if(pea){ // A distinct forward pea muzzle grows from the rind, rather than a generic pea body.
  path(q=>{q.moveTo(21,-24);q.bezierCurveTo(31,-34,52,-32,56,-17);q.bezierCurveTo(59,-4,40,1,27,-8);},grad(23,-31,53,-5,[[0,'#d7f09b'],[.5,'#7fbd4d'],[1,'#36743c']]));oval(53,-17,10,12,'#315a30','#24472b',2.2);oval(54,-17,5.6,7.7,'#172e25');
 }else{ // Visible sling, fruit projectile and material-specific payload.
  c.save();c.translate(-9,-19);c.rotate(-.32-shot*.62);
  path(q=>{q.moveTo(-8,0);q.lineTo(-17,-31);q.quadraticCurveTo(0,-39,17,-31);q.lineTo(9,0);},grad(-17,-31,15,0,[[0,'#c7a371'],[.45,'#88664c'],[1,'#4d4036']]),'#4c3d30',2);
  c.translate(0,-34-shot*8);
  if(corn){oval(0,0,15,14,'#d6eff7','#317e9d',2);for(let row=-1;row<=1;row++)for(let col=-1;col<=1;col++)oval(col*6,row*6,3.8,3.5,grad(-3,-3,3,4,[[0,'#fff9b9'],[1,'#e5ad32']]),'#ab7f31',.6);path(q=>{q.moveTo(-12,-9);q.lineTo(7,-13);q.lineTo(12,-6);q.lineTo(-8,-2);},'#ffe887','#b89131',1);}
  else{oval(0,0,16,14,grad(-12,-12,12,12,[[0,ice?'#e6fbff':'#ffe48b'],[.5,ice?'#75c6e0':'#f48b3b'],[1,ice?'#337c9b':'#aa3d25']]),border,1.8);for(const x of [-7,7]){c.beginPath();c.moveTo(x*.5,-12);c.quadraticCurveTo(x*1.6,0,x*.5,12);c.strokeStyle=stripe;c.lineWidth=2.2;c.stroke();}}
  if(fire){const flicker=reduced?0:Math.sin((p.age??time)*10)*2;path(q=>{q.moveTo(-13,-3);q.quadraticCurveTo(-23,-17,-10,-25);q.quadraticCurveTo(-13,-14,-5,-18);q.quadraticCurveTo(0,-34-flicker,7,-28);q.quadraticCurveTo(6,-17,13,-15);q.quadraticCurveTo(19,-8,13,-2);},grad(0,-32,0,0,[[0,'#fff0a0'],[.5,'#ffb22e'],[1,'#e24b27']]),'#b64d27',1.2);}
  c.restore();
 }
 if(hurt){oval(0,0,36,30,`rgba(255,110,83,${hurt*.29})`);}
 c.restore();
 if(p.sleeping){c.fillStyle='#dcf5ff';c.font='900 18px sans-serif';c.fillText('Z',36,-91);c.font='900 13px sans-serif';c.fillText('z',47,-105);}
 c.restore();return true;
}
